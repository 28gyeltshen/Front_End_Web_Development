(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var behavior = reduce ? 'auto' : 'smooth';

  /* Storage helpers (demo accounts live in this browser only) */
  function load(k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }

  $('#year').textContent = new Date().getFullYear();

  /* Hide broken images so the gradient placeholder shows */
  $$('img').forEach(function (img) {
    var hide = function () { img.style.visibility = 'hidden'; };
    img.addEventListener('error', hide);
    if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) hide();
  });

  /* Navbar background on scroll */
  var nav = $('#nav');
  function onScroll() { nav.classList.toggle('scrolled', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* Close mobile menu after choosing a link */
  var menu = $('#menu');
  $$('.nav-link, .navbar .btn-accent', nav).forEach(function (a) {
    a.addEventListener('click', function () {
      if (menu.classList.contains('show') && window.bootstrap) bootstrap.Collapse.getOrCreateInstance(menu).hide();
    });
  });

  /* Scroll reveal */
  var reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var ro = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { ro.observe(el); });
  } else { reveals.forEach(function (el) { el.classList.add('in'); }); }

  /* Active nav link */
  var links = $$('.navbar-nav .nav-link');
  if ('IntersectionObserver' in window) {
    var so = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) links.forEach(function (l) { l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['home', 'vehicles', 'services', 'about', 'why', 'contact'].forEach(function (id) { var s = document.getElementById(id); if (s) so.observe(s); });
  }

  /* Counters */
  function count(el) {
    var t = parseInt(el.dataset.count, 10), suf = el.dataset.suffix || '', start = null;
    if (reduce) { el.textContent = t.toLocaleString() + suf; return; }
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / 1800, 1);
      el.textContent = Math.round(t * (1 - Math.pow(1 - p, 3))).toLocaleString() + suf;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window) {
    var co = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { count(e.target); co.unobserve(e.target); } });
    }, { threshold: 0.6 });
    $$('[data-count]').forEach(function (c) { co.observe(c); });
  } else { $$('[data-count]').forEach(count); }

  /* Shared helpers */
  var vehicleSel = $('#vehicle');
  function setInterest(v) {
    Array.prototype.some.call(vehicleSel.options, function (o) { if (o.text === v) { vehicleSel.value = o.value; return true; } });
  }
  function modal(id) { return bootstrap.Modal.getOrCreateInstance(document.getElementById(id)); }
  var PHONE = /^(?:\+?975[\s-]?)?(?:17|77)\d{6}$/;
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  $$('[data-interest]').forEach(function (el) {
    el.addEventListener('click', function () { setInterest(el.dataset.interest); });
  });

  /* Vehicle details modal */
  var currentVehicle = '';
  $$('.vcard .btn-view').forEach(function (b) {
    b.addEventListener('click', function () {
      var card = b.closest('.vcard'), img = $('img', card);
      currentVehicle = $('h3', card).textContent;
      $('#vTitle').textContent = currentVehicle;
      $('#vType').textContent = $('.badge', card).textContent;
      $('#vDesc').textContent = $('p', card).textContent;
      $('#vPrice').textContent = $('.price', card).textContent;
      $('#vImg').src = img.src; $('#vImg').alt = img.alt;
      modal('vehModal').show();
    });
  });
  $('#vEnq').addEventListener('click', function () {
    setInterest(currentVehicle);
    modal('vehModal').hide();
    $('#contact').scrollIntoView({ behavior: behavior });
  });

  /* ---------- Customer accounts (demo, browser-only) ---------- */
  var DZ = ['Bumthang','Chhukha','Dagana','Gasa','Haa','Lhuentse','Mongar','Paro','Pemagatshel','Punakha','Samdrup Jongkhar','Samtse','Sarpang','Thimphu','Trashigang','Trashiyangtse','Trongsa','Tsirang','Wangdue Phodrang','Zhemgang'];
  DZ.forEach(function (d) { var o = document.createElement('option'); o.textContent = d; $('#p-dz').appendChild(o); });

  async function hash(pw, salt) {
    if (window.crypto && crypto.subtle) {
      var buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(salt + ':' + pw));
      return Array.prototype.map.call(new Uint8Array(buf), function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
    }
    var h = 5381, s = salt + pw;
    for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
    return 'f' + (h >>> 0).toString(16);
  }
  function newSalt() { return Math.random().toString(36).slice(2) + Date.now().toString(36); }
  function users() { return load('ove_users', {}); }
  function current() { var e = localStorage.getItem('ove_session'); return e ? users()[e] || null : null; }
  function setSession(email) { try { if (email) localStorage.setItem('ove_session', email); else localStorage.removeItem('ove_session'); } catch (e) {} }

  var loginBtnHTML = $('#authArea').innerHTML;
  function renderAuth() {
    var u = current(), area = $('#authArea'), hint = $('#loginHint');
    if (u) {
      area.innerHTML = '<div class="dropdown"><button class="btn btn-outline-light btn-login dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false"><i class="bi bi-person-circle me-1"></i><span id="uName"></span></button><ul class="dropdown-menu dropdown-menu-end"><li><button class="dropdown-item" id="openProf" type="button">My Profile</button></li><li><button class="dropdown-item" id="doLogout" type="button">Logout</button></li></ul></div>';
      $('#uName').textContent = u.name.split(' ')[0];
      $('#openProf').addEventListener('click', openProfile);
      $('#doLogout').addEventListener('click', function () { setSession(null); renderAuth(); });
      $('#name').value = u.name; $('#email').value = u.email; $('#phone').value = u.phone;
      hint.hidden = true;
    } else {
      area.innerHTML = loginBtnHTML;
      hint.hidden = false;
    }
  }

  var lForm = $('#tab-login'), rForm = $('#tab-reg');
  lForm.addEventListener('submit', async function (e) {
    e.preventDefault();
    var email = $('#l-email').value.trim().toLowerCase(), pw = $('#l-pass').value, u = users()[email], err = $('#l-err');
    if (!email || !pw) { err.textContent = 'Enter your email and password.'; return; }
    if (!u || (await hash(pw, u.salt)) !== u.hash) { err.textContent = 'Email or password is incorrect.'; return; }
    err.textContent = ''; setSession(email); lForm.reset(); modal('authModal').hide(); renderAuth();
  });
  rForm.addEventListener('submit', async function (e) {
    e.preventDefault();
    var name = $('#r-name').value.trim(), email = $('#r-email').value.trim().toLowerCase(), phone = $('#r-phone').value.trim(), pw = $('#r-pass').value, err = $('#r-err'), all = users();
    if (name.length < 2) { err.textContent = 'Enter your full name.'; return; }
    if (!EMAIL.test(email)) { err.textContent = 'Enter a valid email address.'; return; }
    if (!PHONE.test(phone)) { err.textContent = 'Enter a Bhutanese mobile number starting with 17 or 77 (8 digits).'; return; }
    if (pw.length < 8) { err.textContent = 'Password must be at least 8 characters.'; return; }
    if (all[email]) { err.textContent = 'An account with this email already exists. Please log in.'; return; }
    var salt = newSalt();
    all[email] = { name: name, email: email, phone: phone, dz: '', addr: '', salt: salt, hash: await hash(pw, salt), enq: [] };
    if (!save('ove_users', all)) { err.textContent = 'Could not save your account. Check that browser storage is enabled.'; return; }
    err.textContent = ''; setSession(email); rForm.reset(); modal('authModal').hide(); renderAuth();
  });

  function renderEnq(u) {
    var ul = $('#enqList'); ul.innerHTML = '';
    if (!u.enq.length) { var li = document.createElement('li'); li.className = 'list-group-item small'; li.textContent = 'No enquiries yet. Send one from the contact form.'; ul.appendChild(li); return; }
    u.enq.slice().reverse().forEach(function (q) {
      var li = document.createElement('li'); li.className = 'list-group-item small';
      var b = document.createElement('strong'); b.textContent = q.vehicle;
      var d = document.createElement('div'); d.className = 'text-body-secondary'; d.textContent = q.date;
      var m = document.createElement('div'); m.textContent = q.message.length > 90 ? q.message.slice(0, 90) + '...' : q.message;
      li.appendChild(b); li.appendChild(d); li.appendChild(m); ul.appendChild(li);
    });
  }
  function openProfile() {
    var u = current(); if (!u) return;
    $('#p-email').value = u.email; $('#p-name').value = u.name; $('#p-phone').value = u.phone; $('#p-dz').value = u.dz; $('#p-addr').value = u.addr;
    $('#p-err').textContent = ''; $('#p-ok').textContent = '';
    renderEnq(u); modal('profileModal').show();
  }
  $('#profForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var all = users(), u = current(), err = $('#p-err'); if (!u) return;
    var name = $('#p-name').value.trim(), phone = $('#p-phone').value.trim();
    $('#p-ok').textContent = '';
    if (name.length < 2) { err.textContent = 'Enter your full name.'; return; }
    if (!PHONE.test(phone)) { err.textContent = 'Enter a Bhutanese mobile number starting with 17 or 77 (8 digits).'; return; }
    err.textContent = '';
    u.name = name; u.phone = phone; u.dz = $('#p-dz').value; u.addr = $('#p-addr').value.trim();
    all[u.email] = u; save('ove_users', all); renderAuth();
    $('#p-ok').textContent = 'Profile saved.';
  });

  /* ---------- Contact form ---------- */
  var form = $('#form'), success = $('#success');
  var rules = {
    name: function (v) { return v.trim().length >= 2 ? '' : 'Enter your full name (at least 2 characters).'; },
    email: function (v) { return EMAIL.test(v.trim()) ? '' : 'Enter a valid email address.'; },
    phone: function (v) { return PHONE.test(v.trim()) ? '' : 'Enter a mobile number starting with 17 or 77 (8 digits).'; },
    vehicle: function (v) { return v ? '' : 'Choose a vehicle or service.'; },
    message: function (v) { return v.trim().length >= 10 ? '' : 'Write a message of at least 10 characters.'; }
  };
  function check(n) {
    var input = $('#' + n), msg = rules[n](input.value);
    $('#e-' + n).textContent = msg;
    input.classList.toggle('invalid-field', !!msg);
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    return !msg;
  }
  Object.keys(rules).forEach(function (n) {
    var el = $('#' + n);
    el.addEventListener('blur', function () { check(n); });
    el.addEventListener('input', function () { if (el.classList.contains('invalid-field')) check(n); });
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var bad = Object.keys(rules).filter(function (n) { return !check(n); });
    if (bad.length) { $('#' + bad[0]).focus(); return; }
    var u = current();
    if (u) {
      var all = users();
      all[u.email].enq.push({ date: new Date().toLocaleDateString('en-GB'), vehicle: vehicleSel.value, message: $('#message').value.trim() });
      save('ove_users', all);
    }
    $('#success-text').textContent = 'Thank you, ' + $('#name').value.trim().split(' ')[0] + '. Our team will contact you within one business day.';
    form.hidden = true; success.hidden = false; success.setAttribute('tabindex', '-1'); success.focus();
    form.reset(); renderAuth();
  });
  $('#again').addEventListener('click', function () { success.hidden = true; form.hidden = false; $('#message').focus(); });

  renderAuth();
})();
