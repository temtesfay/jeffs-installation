// Makes the /admin login sturdier on phones, and explains failures on screen.
// Decap keeps its login check in sessionStorage, which is lost if the Google step returns in another
// tab. This keeps a 10-minute copy in localStorage, restored only when it matches the returning login.
(function () {
  var KEYS = ['decap-cms-auth', 'decap-cms-pkce-verifier-code']
  var BACKUP = 'jeff-login-backup'
  var STARTED = 'jeff-login-started'
  var MAX_AGE = 10 * 60 * 1000

  function read(key) {
    try {
      var v = JSON.parse(localStorage.getItem(key))
      return v && Date.now() - v.at < MAX_AGE ? v : null
    } catch (e) { return null }
  }
  function write(key, v) {
    try { v.at = Date.now(); localStorage.setItem(key, JSON.stringify(v)) } catch (e) {}
  }
  function remove(key) { try { localStorage.removeItem(key) } catch (e) {} }
  function nonceOf(json) { try { return JSON.parse(json).nonce || null } catch (e) { return null } }

  var params = new URLSearchParams(location.search)
  var returned = params.has('code') || params.has('error')
  var started = read(STARTED)
  var problem = null
  var lastError = ''

  if (returned) {
    var backup = read(BACKUP)
    var state = nonceOf(params.get('state')) || nonceOf((params.get('state') || '').replace(/\\"/g, '"'))
    var here = null
    try { here = nonceOf(sessionStorage.getItem(KEYS[0])) } catch (e) {}
    if (!here || here !== state) {
      if (backup && state && nonceOf(backup[KEYS[0]]) === state) {
        KEYS.forEach(function (k) { if (backup[k]) sessionStorage.setItem(k, backup[k]) })
      } else {
        problem = 'A: login came back in a different tab or browser'
      }
    }
    if (params.has('error')) problem = 'B: ' + (params.get('error_description') || params.get('error'))
    remove(BACKUP)
  } else if (started) {
    problem = 'C: came back without finishing the login'
  }
  remove(STARTED)

  // Copy Decap's login check as it is saved, when Login is tapped
  var setItem = Storage.prototype.setItem
  Storage.prototype.setItem = function (key, value) {
    setItem.call(this, key, value)
    if (this === window.sessionStorage && KEYS.indexOf(key) !== -1) {
      var copy = read(BACKUP) || {}
      copy[key] = value
      write(BACKUP, copy)
      write(STARTED, {})
    }
  }

  var consoleError = console.error
  console.error = function (e) {
    if (e instanceof Error && e.message) lastError = e.message
    consoleError.apply(console, arguments)
  }

  function onLoginPage() {
    return !location.hash.match(/collections/) && Array.prototype.some.call(document.querySelectorAll('button'), function (b) {
      return /^\s*login\s*$/i.test(b.textContent)
    })
  }
  function browserName() {
    var ua = navigator.userAgent
    var device = /iPhone|iPad/.test(ua) ? 'iPhone' : /Android/.test(ua) ? 'Android' : 'Computer'
    var app = /FBA|Instagram|GSA\/|Line\//.test(ua) ? 'in-app browser' : /CriOS|Chrome/.test(ua) ? 'Chrome' : /Safari/.test(ua) ? 'Safari' : 'other browser'
    return device + ', ' + app
  }
  function show(reason) {
    if (document.getElementById('login-help')) return
    var box = document.createElement('div')
    box.id = 'login-help'
    box.setAttribute('role', 'alert')
    box.style.cssText = 'position:fixed;top:12px;left:12px;right:12px;max-width:460px;margin:0 auto;z-index:99999;background:#fff;color:#0d1b2a;border:2px solid #c9973a;border-radius:8px;padding:14px 16px;font:15px/1.45 -apple-system,system-ui,sans-serif;box-shadow:0 4px 18px rgba(0,0,0,.15)'
    var add = function (tag, text, css) { var el = document.createElement(tag); el.textContent = text; el.style.cssText = css; box.appendChild(el) }
    add('strong', 'Login didn\u2019t finish', 'display:block;margin-bottom:4px')
    add('div', 'Open this page in a normal Safari or Chrome tab (not Private, not inside another app), tap Login, then tap Google. If this shows again, send Tem a screenshot.', '')
    add('div', 'Reason: ' + reason + ' (' + browserName() + ')', 'margin-top:8px;font-size:13px;color:#5b6877;overflow-wrap:anywhere')
    document.body.appendChild(box)
  }

  if (returned || started) {
    // Give a slow connection time to finish before calling it a failure
    var waited = 0
    var timer = setInterval(function () {
      waited += 1
      if (/collections/.test(location.hash)) { clearInterval(timer); return }
      if (onLoginPage() && (problem || lastError || waited >= 15) && waited >= 2) {
        clearInterval(timer)
        show(lastError ? 'D: ' + lastError : problem || 'E: login did not complete')
      }
      if (waited > 40) clearInterval(timer)
    }, 1000)
  }
})()
