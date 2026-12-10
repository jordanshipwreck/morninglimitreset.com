// Chapter-aware player: click a chapter to seek, slide follows playback, #t=SECONDS deep links.
(function(){
  function fmt(s){s=Math.floor(s);var h=Math.floor(s/3600),m=Math.floor(s%3600/60),r=s%60;return (h?h+':'+String(m).padStart(2,'0'):m)+':'+String(r).padStart(2,'0');}
  document.querySelectorAll('[data-player]').forEach(function(root){
    var audio=root.querySelector('audio');
    var items=[].slice.call(root.querySelectorAll('li[data-t]'));
    var slide=root.querySelector('[data-slide]');
    var cap=root.querySelector('[data-slide-cap]');
    if(!audio||!items.length)return;
    var cur=-1;
    function setActive(i){
      if(i===cur)return;cur=i;
      items.forEach(function(li,k){li.classList.toggle('active',k===i);});
      var li=items[i];if(!li)return;
      var img=li.getAttribute('data-img');
      if(slide&&img){
        slide.src=img;slide.alt='Slide: '+li.getAttribute('data-title');
        if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
          slide.classList.remove('is-swapping');void slide.offsetWidth;slide.classList.add('is-swapping');
        }
      }
      if(cap)cap.textContent=li.getAttribute('data-title');
      if('mediaSession' in navigator&&window.MediaMetadata){
        navigator.mediaSession.metadata=new MediaMetadata({title:li.getAttribute('data-title'),artist:'Morning Limit Reset',album:root.getAttribute('data-ep-title')||'Morning Limit Reset',artwork:[{src:(img||root.getAttribute('data-cover')),sizes:'1400x1400',type:'image/jpeg'}]});
      }
    }
    function indexAt(t){var k=0;for(var i=0;i<items.length;i++){if(parseFloat(items[i].getAttribute('data-t'))<=t+0.05)k=i;}return k;}
    function seek(t,play){
      function go(){audio.currentTime=t;if(play){var p=audio.play();if(p&&p.catch)p.catch(function(){});}}
      if(audio.readyState>=1)go();else{audio.addEventListener('loadedmetadata',go,{once:true});audio.load();}
      setActive(indexAt(t));
    }
    items.forEach(function(li){
      var b=li.querySelector('button.ch');
      if(b)b.addEventListener('click',function(){seek(parseFloat(li.getAttribute('data-t')),true);});
    });
    audio.addEventListener('timeupdate',function(){setActive(indexAt(audio.currentTime));});
    audio.addEventListener('seeked',function(){setActive(indexAt(audio.currentTime));});
    if('mediaSession' in navigator){
      try{
        navigator.mediaSession.setActionHandler('nexttrack',function(){var i=Math.min(items.length-1,indexAt(audio.currentTime)+1);seek(parseFloat(items[i].getAttribute('data-t')),true);});
        navigator.mediaSession.setActionHandler('previoustrack',function(){var i=indexAt(audio.currentTime);var t=audio.currentTime-parseFloat(items[i].getAttribute('data-t'));if(t<3&&i>0)i--;seek(parseFloat(items[i].getAttribute('data-t')),true);});
      }catch(e){}
    }
    setActive(0);
    var m=/[#&]t=(\d+(?:\.\d+)?)/.exec(location.hash);
    if(m&&root.hasAttribute('data-deeplink'))seek(parseFloat(m[1]),false);
  });
})();
