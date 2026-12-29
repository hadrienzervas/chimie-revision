(function(){
var $=function(s){return document.querySelector(s)},all=function(s){return [].slice.call(document.querySelectorAll(s))};
function get(k){try{return localStorage.getItem(k)}catch(e){return null}}function set(k,v){try{v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}}
var r=document.documentElement,tb=$('#theme');function dark(){return r.dataset.theme?r.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches}
function lab(){tb.textContent=dark()?'Mode clair':'Mode sombre'}lab();tb.onclick=function(){r.dataset.theme=dark()?'light':'dark';set('theme',r.dataset.theme);lab()};
var m=$('#menu'),s=$('#side');function op(o){s.classList.toggle('open',o);m.setAttribute('aria-expanded',o);m.textContent=o?'Fermer':'Chapitres'}m.onclick=function(){op(!s.classList.contains('open'))};s.addEventListener('click',function(e){if(e.target.closest('a'))op(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape')op(false)});
function count(c){var n=0;for(var i=1;i<=10;i++)if(get('q'+c+'-'+i))n++;return n}
function prog(){var p=$('.prog');if(!p)return;var n=all('.q input:checked').length;p.style.setProperty('--w',n*10+'%');p.firstChild.textContent=n+' sur 10 réussi'+(n>1?'s':'')}
all('[data-q]').forEach(function(b){b.checked=!!get('q'+b.dataset.q);b.onchange=function(){set('q'+b.dataset.q,b.checked?'1':null);prog()}});prog();
all('[data-p]').forEach(function(e){var n=count(e.dataset.p);if(n)e.textContent=n+'/10'});
window.addEventListener('beforeprint',function(){all('details').forEach(function(d){d.open=true})});
var t=$('#t');if(t){var left=10800,end=0,iv=0,go=$('#go');function show(){var h=Math.floor(left/3600),mi=Math.floor(left%3600/60),se=left%60;t.textContent=h+':'+('0'+mi).slice(-2)+':'+('0'+se).slice(-2)}
function stop(){clearInterval(iv);iv=0;go.textContent=left<10800?'Reprendre le chrono':'Démarrer le chrono'}
go.onclick=function(){if(iv)return stop();if(!left)left=10800;end=Date.now()+left*1000;go.textContent='Mettre en pause';iv=setInterval(function(){left=Math.max(0,Math.round((end-Date.now())/1000));show();if(!left){stop();go.textContent='Temps écoulé'}},250)};
$('#rz').onclick=function(){left=10800;stop();show()}}
var cv=$('#cv');if(cv){var Ka=Math.pow(10,-3.8),C=.1;
function pH(n){var b=n/100,lo=0,hi=14;for(var i=0;i<60;i++){var p=(lo+hi)/2,h=Math.pow(10,-p),f=h+b-1e-14/h-C*Ka/(Ka+h);if(f>0)lo=p;else hi=p}return lo}
var X=function(n){return 50+n*27.5},Y=function(p){return 290-p*19.3},o='';for(var p=0;p<=14;p+=2)o+='<path class="gr" d="M50 '+Y(p)+'H600"/><text x="40" y="'+(Y(p)+5)+'" text-anchor="end">'+p+'</text>';for(var n=0;n<=20;n+=5)o+='<text x="'+X(n)+'" y="312" text-anchor="middle">'+n+'</text>';
var d='';for(n=0;n<=20.001;n+=.05)d+=(d?'L':'M')+X(n).toFixed(1)+' '+Y(pH(n)).toFixed(1);
o+='<text x="56" y="16" class="b">pH</text><text x="600" y="328" text-anchor="end" class="m">mmol de NaOH</text><path class="cu" d="'+d+'"/><path class="gr" stroke-dasharray="5 4" d="M'+X(10)+' 20V290"/><text x="'+(X(10)+8)+'" y="36" class="b">équivalence</text><circle id="pt" r="9" class="cx"/>';cv.innerHTML=o;
var nv=$('#nv');function up(){var n=+nv.value,p=pH(n),m=n<.05?'Acide faible seul.':n<9.95?(Math.abs(n-5)<.06?'Demi-équivalence : autant d’acide que de base conjuguée, pH = pKa.':'Tampon : HCOOH et HCOO⁻ coexistent.'):n<10.05?'Équivalence : il ne reste que la base faible HCOO⁻, pH au-dessus de 7.':'OH⁻ en excès : la base forte fixe le pH.';$('#pt').setAttribute('cx',X(n));$('#pt').setAttribute('cy',Y(p));$('#cvt').textContent=n.toFixed(1).replace('.',',')+' mmol, pH = '+p.toFixed(1).replace('.',',')+'. '+m}nv.oninput=up;up()}
})();
