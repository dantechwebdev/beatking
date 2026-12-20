(function(){
  var PLAY='<svg class="pl" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg>',
      PAUSE='<svg class="pa" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h4v16H6zm8 0h4v16h-4z"/></svg>';
  var players=[].slice.call(document.querySelectorAll('.player'));
  function fmt(s){s=Math.max(0,Math.floor(s||0));return Math.floor(s/60)+':'+('0'+s%60).slice(-2)}
  players.forEach(function(p){
    var a=p.querySelector('audio'),row=p.querySelector('.row'),time=p.querySelector('.time');
    var peaks=p.dataset.peaks.split(',').map(Number);
    var btn=document.createElement('button');
    btn.className='play';btn.type='button';btn.setAttribute('aria-label','Play '+p.querySelector('h3').textContent);btn.innerHTML=PLAY+PAUSE;
    var wave=document.createElement('div');wave.className='wave';
    var bars=peaks.map(function(v){var i=document.createElement('i');i.style.height=Math.max(8,Math.round(v*100))+'%';wave.appendChild(i);return i});
    var seek=document.createElement('input');seek.type='range';seek.min=0;seek.max=1000;seek.value=0;
    seek.setAttribute('aria-label','Seek '+p.querySelector('h3').textContent);wave.appendChild(seek);
    row.appendChild(btn);row.appendChild(wave);
    function paint(){
      var d=a.duration||0,f=d?a.currentTime/d:0,n=Math.round(f*bars.length);
      bars.forEach(function(b,i){b.className=i<n?'d':''});
      seek.value=Math.round(f*1000);
      time.textContent=fmt(a.currentTime)+' / '+fmt(d);
    }
    btn.addEventListener('click',function(){
      if(a.paused){players.forEach(function(o){var oa=o.querySelector('audio');if(oa!==a)oa.pause()});a.play()}else a.pause();
    });
    a.addEventListener('play',function(){p.classList.add('on');btn.setAttribute('aria-label','Pause '+p.querySelector('h3').textContent)});
    a.addEventListener('pause',function(){p.classList.remove('on');btn.setAttribute('aria-label','Play '+p.querySelector('h3').textContent)});
    a.addEventListener('ended',function(){a.currentTime=0;paint()});
    a.addEventListener('timeupdate',paint);a.addEventListener('loadedmetadata',paint);
    seek.addEventListener('input',function(){if(a.duration){a.currentTime=a.duration*seek.value/1000;paint()}});
    paint();
  });
  var dlg=document.getElementById('art');
  document.getElementById('openArt').addEventListener('click',function(){dlg.showModal()});
  dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close()});
})();
