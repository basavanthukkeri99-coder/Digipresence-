
document.addEventListener('DOMContentLoaded',function(){
  // ---- intro splash + sound ----
  var sp = document.getElementById('splash');
  var snd = document.getElementById('introSound');
  if (sp) {
    var played = false;
    var tryPlay = function () {
      if (played || !snd) return;
      played = true;
      snd.volume = 0.55;
      var pr = snd.play();
      if (pr && pr.catch) pr.catch(function () { played = false; });
    };
    tryPlay();
    // browsers block autoplay: first tap/scroll unlocks it
    var unlock = function () { tryPlay(); window.removeEventListener('pointerdown', unlock); window.removeEventListener('scroll', unlock); };
    window.addEventListener('pointerdown', unlock);
    window.addEventListener('scroll', unlock);
    setTimeout(function () { sp.classList.add('done'); }, 2500);
    setTimeout(function () { if (sp.parentNode) sp.parentNode.removeChild(sp); }, 3200);
  }


  // ---- request form: send on WhatsApp instead of a broken POST ----
  var form = document.getElementById('serviceForm');
  if (form) {
    var WA_NUM = '917483439261';
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var get = function (n) { var el = form.querySelector('[name="' + n + '"]'); return el ? String(el.value || '').trim() : ''; };
      var name = get('name'), shop = get('shop'), phone = get('phone');
      if (!name || !shop || !phone) {
        alert('Please fill your name, shop name and mobile number.');
        return;
      }
      var picked = [];
      form.querySelectorAll('input[name="services"]:checked').forEach(function (c) { picked.push(c.value); });
      var lines = [
        'New service request — DigiPresence',
        '',
        'Name: ' + name,
        'Shop: ' + shop,
        'Mobile: ' + phone,
        'Area: ' + (get('city') || '-'),
        'Plan: ' + (get('plan') || '-'),
        'Best time to call: ' + (get('callback') || '-'),
        'Services: ' + (picked.length ? picked.join(', ') : 'not sure'),
        'Notes: ' + (get('message') || '-')
      ];
      var text = lines.join('\n');
      var wa = 'https://wa.me/' + WA_NUM + '?text=' + encodeURIComponent(text);
      var mail = 'mailto:basavanthukker99@gmail.com?subject=' +
                 encodeURIComponent('Service request — ' + shop) +
                 '&body=' + encodeURIComponent(text);

      var box = document.getElementById('formSuccess');
      var head = box ? box.querySelector('h2') : null;
      if (head) head.textContent = 'Request ready, ' + name.split(' ')[0];
      var a1 = document.getElementById('waSend'), a2 = document.getElementById('mailSend');
      if (a1) a1.href = wa;
      if (a2) a2.href = mail;
      if (box) {
        form.querySelectorAll('.field, .checks, button[type=submit], .check, .note, .alert, h2, p').forEach(function (n) { n.style.display = 'none'; });
        box.hidden = false;
        box.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      try { window.open(wa, '_blank'); } catch (err) {}
    });
  }

  // ---- dropdowns: make sure the native picker opens on tap ----
  document.querySelectorAll('select').forEach(function (sel) {
    sel.style.touchAction = 'manipulation';
    sel.addEventListener('pointerdown', function () {
      sel.focus();
      if (typeof sel.showPicker === 'function') {
        try { sel.showPicker(); } catch (e) {}
      }
    });
  });

  var b=document.querySelector('.burger');
  if(b){b.addEventListener('click',function(){document.querySelector('.nav ul').classList.toggle('open');});}
  // prefill service from ?service= on the request page
  var sel=document.getElementById('servicesBox');
  if(sel){
    var want=(new URLSearchParams(location.search).get('service')||'').toLowerCase();
    if(want){document.querySelectorAll('#servicesBox input[type=checkbox]').forEach(function(c){
      if(c.value.toLowerCase().indexOf(want)>-1){c.checked=true;}
    });}
  }
});
