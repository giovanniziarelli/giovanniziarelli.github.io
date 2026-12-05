(function(){
  var id=document.body.dataset.id;
  var titolo=(window.TITOLI&&window.TITOLI[id])||("Audio "+id);
  document.getElementById("titolo").textContent=titolo;
  document.title=titolo;
  var src="/audio/"+id+".mp3";
  var audio=document.getElementById("audio"), btn=document.getElementById("play"), msg=document.getElementById("msg");
  fetch(src,{method:"HEAD"}).then(function(r){
    if(!r.ok) throw 0;
    audio.src=src;
    msg.textContent="Tocca per ascoltare";
    btn.hidden=false;
    audio.play().then(function(){btn.textContent="❚❚";msg.textContent="";}).catch(function(){});
  }).catch(function(){msg.textContent="Audio in arrivo. Riprova più tardi.";});
  btn.onclick=function(){ if(audio.paused){audio.play();}else{audio.pause();} };
  audio.onplay=function(){btn.textContent="❚❚";msg.textContent="";};
  audio.onpause=function(){btn.textContent="▶";};
})();