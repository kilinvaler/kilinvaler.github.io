// Видео на главной: показываем те, что подходят языку посетителя (lang:'*' — для всех).
// Новое видео — добавить строку в VIDS. Когда видео станет много, можно показывать по очереди, как статью недели.
(function(){try{
var VIDS=[
 {id:'8__XW4NO_Gs',lang:'ru',title:'Куда уходят деньги — и как тратить с умом'},
 {id:'C5k0AtQh2fs',lang:'ru',title:'Как перестать откладывать дела на потом'},
 {id:'oS5LJz5KvjM',lang:'ru',title:'Как всё успевать и не выгорать'},
 {id:'VYSbb4TQuWE',lang:'ru',title:'Почему вас не понимают — и как это исправить'},
 {id:'lmorCf_TS_U',lang:'el',title:'Πώς να σταματήσετε να αναβάλλετε'},
 {id:'B3BmYbqdmB0',lang:'el',title:'Πώς να τα προλαβαίνετε όλα'},
 {id:'AfiazJkO40k',lang:'el',title:'Γιατί δεν σας καταλαβαίνουν — και πώς να το διορθώσετε'},
 {id:'mR4DLdTGbnA',lang:'*',title:'Plan & Budget'}
];
var HEAD={en:'Videos',ru:'Видео',el:'Βίντεο',uk:'Відео',bg:'Видео',de:'Videos',fr:'Vidéos',es:'Vídeos',it:'Video',pt:'Vídeos',pl:'Wideo',tr:'Videolar',nl:"Video's",ro:'Videoclipuri',cs:'Videa',id:'Video',sv:'Videor'};
var pref=(navigator.languages||[navigator.language||'en']).map(function(x){return (x||'').slice(0,2).toLowerCase();});
var L='en';for(var i=0;i<pref.length;i++){if(HEAD[pref[i]]){L=pref[i];break;}}
var list=VIDS.filter(function(v){return v.lang===L;}).concat(VIDS.filter(function(v){return v.lang==='*';}));
var box=document.getElementById('vids');if(!box||!list.length)return;
var h=document.createElement('h2');h.className='sec';h.textContent=HEAD[L];box.appendChild(h);
var grid=document.createElement('div');grid.className='vgrid';box.appendChild(grid);
list.forEach(function(v){
 var c=document.createElement('div');c.className='vcard';
 c.innerHTML='<div class="vbox"><img loading="lazy" alt="" src="https://i.ytimg.com/vi/'+v.id+'/hqdefault.jpg"><button class="play" aria-label="Play">▶</button></div><h3></h3>';
 c.querySelector('h3').textContent=v.title;
 var b=c.querySelector('.vbox');
 b.addEventListener('click',function(){if(b.querySelector('iframe'))return;
  b.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+v.id+'?rel=0&autoplay=1" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>';
  b.querySelector('iframe').title=v.title;});
 grid.appendChild(c);
});
box.hidden=false;
}catch(e){}})();
