
(function(){
var d=document,b=d.body,root=b.dataset.root||"";
function $(s){return d.querySelector(s)}
var menu=$("#menu");if(menu)menu.onclick=function(){b.classList.toggle("nav-open")};
var th=$("#theme");if(th)th.onclick=function(){var el=d.documentElement,cur=el.dataset.theme||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"),n=cur==="dark"?"light":"dark";el.dataset.theme=n;try{localStorage.setItem("theme",n)}catch(e){}};
d.querySelectorAll("div.code .copy").forEach(function(btn){btn.onclick=function(){var t=btn.parentNode.querySelector("code").innerText;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){btn.textContent="Copied"},function(){btn.textContent="Ctrl+C"});setTimeout(function(){btn.textContent="Copy"},1500)}});
var q=$("#q"),res=$("#results"),idx=window.SEARCH_INDEX;
if(q&&res&&idx){
function esc(s){return s.replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function run(){
var raw=q.value.trim().toLowerCase();if(!raw){res.hidden=true;return}
var toks=raw.split(/\s+/),hits=[];
idx.forEach(function(e){
var t=e.t.toLowerCase(),x=e.l||(e.l=e.x.toLowerCase()),s=0;
for(var i=0;i<toks.length;i++){var a=t.indexOf(toks[i])>=0,c=x.indexOf(toks[i])>=0;if(!a&&!c)return;s+=(a?10:0)+(c?1:0)}
hits.push([s,e])});
hits.sort(function(a,b){return b[0]-a[0]});
res.innerHTML=hits.length?hits.slice(0,20).map(function(h){var e=h[1],p=e.l.indexOf(toks[0]),sn=p>=0?e.x.substr(Math.max(0,p-50),140):e.x.substr(0,120);return'<a href="'+root+e.u+'"><b>'+esc(e.t)+'</b><span>'+esc(sn)+'</span></a>'}).join(""):"<p>No results</p>";
res.hidden=false}
q.addEventListener("input",run);
d.addEventListener("keydown",function(ev){if(ev.key==="/"&&d.activeElement!==q&&!/input|textarea/i.test(d.activeElement.tagName)){ev.preventDefault();q.focus()}else if(ev.key==="Escape"){res.hidden=true;q.blur()}});
d.addEventListener("click",function(ev){if(!res.contains(ev.target)&&ev.target!==q)res.hidden=true});
}
})();
