/**
 * PWA・オフライン対応管理モジュール (Ver.0.5.2)
 * ---------------------------------------------------------
 * ・Service Worker の安全な登録（file:// 起動時はスキップしてエラー回避）
 * ・ホーム画面追加プロンプト（beforeinstallprompt）の管理
 * ・オンライン / オフライン状態の監視
 * ・スタンドアロン起動・iOS 判定
 */
(function (global) {
  'use strict';

  var app = global.BokiApp = global.BokiApp || {};
  var APP_VERSION = '0.5.2';

  var state = {
    swStatus: 'checking', // 'ready' | 'local' | 'unsupported' | 'error'
    online: typeof navigator.onLine === 'boolean' ? navigator.onLine : true,
    deferredPrompt: null,
    installed: false
  };

  var listeners = [];

  function notify() {
    for (var i = 0; i < listeners.length; i++) {
      try {
        listeners[i](getInfo());
      } catch (e) {
        // リスナー例外は握りつぶして継続
      }
    }
  }

  function isStandalone() {
    return (
      (global.matchMedia && global.matchMedia('(display-mode: standalone)').matches) ||
      global.navigator.standalone === true
    );
  }

  function isIOS() {
    var ua = global.navigator.userAgent || '';
    return /iPhone|iPad|iPod/i.test(ua) || (ua.indexOf('Macintosh') !== -1 && 'ontouchend' in document);
  }

  function getInfo() {
    return {
      version: APP_VERSION,
      swStatus: state.swStatus,
      online: state.online,
      canInstallPrompt: Boolean(state.deferredPrompt) && !isStandalone(),
      standalone: isStandalone() || state.installed,
      isIOS: isIOS()
    };
  }

  function onChange(fn) {
    if (typeof fn === 'function') {
      listeners.push(fn);
    }
  }

  function promptInstall() {
    if (!state.deferredPrompt) {
      return Promise.resolve({ outcome: 'unavailable' });
    }
    var promptEvent = state.deferredPrompt;
    state.deferredPrompt = null;
    promptEvent.prompt();
    return promptEvent.userChoice.then(function (choice) {
      if (choice && choice.outcome === 'accepted') {
        state.installed = true;
      }
      notify();
      return choice || { outcome: 'dismissed' };
    }).catch(function () {
      notify();
      return { outcome: 'error' };
    });
  }

  function registerServiceWorker() {
    var protocol = global.location && global.location.protocol;
    if (protocol !== 'http:' && protocol !== 'https:') {
      state.swStatus = 'local';
      notify();
      return;
    }
    if (!('serviceWorker' in navigator)) {
      state.swStatus = 'unsupported';
      notify();
      return;
    }

    navigator.serviceWorker.register('./sw.js', { scope: './' }).then(function (registration) {
      if (registration.active || registration.installing || registration.waiting) {
        state.swStatus = 'ready';
      }
      notify();
      return navigator.serviceWorker.ready;
    }).then(function () {
      state.swStatus = 'ready';
      notify();
    }).catch(function () {
      state.swStatus = 'error';
      notify();
    });
  }

  function init() {
    global.addEventListener('online', function () {
      state.online = true;
      notify();
    });

    global.addEventListener('offline', function () {
      state.online = false;
      notify();
    });

    global.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault();
      state.deferredPrompt = e;
      notify();
    });

    global.addEventListener('appinstalled', function () {
      state.deferredPrompt = null;
      state.installed = true;
      notify();
    });

    if (document.readyState === 'complete') {
      registerServiceWorker();
    } else {
      global.addEventListener('load', registerServiceWorker);
    }
  }

  app.pwa = {
    init: init,
    getInfo: getInfo,
    onChange: onChange,
    promptInstall: promptInstall
  };
})(window);
