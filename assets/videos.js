// Видео на главной: показываем те, что подходят языку посетителя (lang:'*' — для всех).
// Новое видео — добавить строку в VIDS. Когда видео станет много, можно показывать по очереди, как статью недели.
(function(){try{
var VIDS=[
 {id:'-wSxshw8shk',lang:'ru',title:'Как всё успевать и не выгорать'},
 {id:'mR4DLdTGbnA',lang:'*',title:'Plan & Budget'}
];
var HEAD={en:'Videos',ru:'Видео',el:'Βίντεο',uk:'Відео',bg:'Видео',de:'Videos',fr:'Vidéos',es:'Vídeos',it:'Video',pt:'Vídeos',pl:'Wideo',tr:'Videolar',nl:"Video's",ro:'Videoclipuri',cs:'Videa',id:'Video',sv:'Videor'};
var pref=(navigator.languages||[navigator.language||'en']).map(function(x){return (x||'').slice(0,2).toLowerCase();});
var L='en';for(var i=0;i<pref.length;i++){if(HEAD[pref[i]]){L=pref[i];break;}}
var list=VIDS.filter(function(v){return v.lang===L;}).concat(VIDS.filter(function(v){return v.lang==='*';}));
var box=document.getElementById('vids');if(!box||!list.length)return;
var h=document.createElement('h2');h.textContent=HEAD[L];box.appendChild(h);
list.forEach(function(v){
 var s=document.createElement('section');s.className='video';
 s.innerHTML='<div class="vbox"><iframe src="https://www.youtube-nocookie.com/embed/'+v.id+'?rel=0" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>';
 s.querySelector('iframe').title=v.title;box.appendChild(s);
});
box.hidden=false;
}catch(e){}})();
