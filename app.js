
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
