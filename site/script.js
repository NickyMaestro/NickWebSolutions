// Nick Web Solutions - script.js
(function () {
  'use strict';

  var WA = 'https://wa.me/254740263610?text=';
  var fmt = function (n) { return 'KES ' + n.toLocaleString('en-KE'); };
  var $ = function (id) { return document.getElementById(id); };

  // Mobile menu
  var menuBtn = $('menuBtn');
  var menu = $('mobileMenu');
  function setMenu(open) {
    menu.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  menuBtn.addEventListener('click', function () { setMenu(menu.hidden); });
  menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  window.matchMedia('(min-width: 860px)').addEventListener('change', function () { setMenu(false); });

  // Price calculator
  var form = $('calcForm');
  function selectedPackage() { return form.querySelector('input[name="pkg"]:checked'); }
  function selectedExtras() { return Array.prototype.slice.call(form.querySelectorAll('input[type="checkbox"]:checked')); }

  function calc() {
    var pkg = selectedPackage();
    var extras = selectedExtras();
    var total = parseInt(pkg.value, 10);
    extras.forEach(function (x) { total += parseInt(x.value, 10); });
    var deposit = Math.round(total / 2);
    var text = 'You get: ' + pkg.dataset.name;
    if (extras.length) text += ' + ' + extras.map(function (x) { return x.dataset.name; }).join(', ');
    text += '. Ready in ' + pkg.dataset.time + '.';
    $('total').textContent = fmt(total);
    $('deposit').textContent = fmt(deposit);
    $('summary').textContent = text;
    return { total: total, deposit: deposit, text: text, name: pkg.dataset.name };
  }
  form.addEventListener('change', calc);

  // "Choose" buttons in the package cards
  document.querySelectorAll('[data-pick]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var radio = form.querySelector('input[name="pkg"][value="' + btn.dataset.pick + '"]');
      if (radio) { radio.checked = true; calc(); }
      $('calculator').scrollIntoView({ behavior: 'smooth' });
    });
  });

  $('orderBtn').addEventListener('click', function () {
    var c = calc();
    var msg = 'Hi Nick Web Solutions! I want to order: ' + c.text +
      ' Total is ' + fmt(c.total) + ' (deposit ' + fmt(c.deposit) + '). Please start my project.';
    window.open(WA + encodeURIComponent(msg), '_blank', 'noopener');
  });

  // Contact form -> WhatsApp
  var contact = $('contactForm');
  var err = $('formError');
  contact.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = $('bizName').value.trim();
    var type = $('bizType').value;
    var note = $('bizMsg').value.trim();
    err.hidden = true;
    if (!name) { err.textContent = 'Enter your business name.'; err.hidden = false; $('bizName').focus(); return; }
    if (!type) { err.textContent = 'Choose what you sell.'; err.hidden = false; $('bizType').focus(); return; }
    var text = 'Hi Nick! My business is ' + name + ' (' + type + '). ' + (note || 'I want a website.') + ' What is the price?';
    window.open(WA + encodeURIComponent(text), '_blank', 'noopener');
  });

  calc();
})();
