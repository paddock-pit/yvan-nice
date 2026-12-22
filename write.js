(()=>{const q=new URLSearchParams(location.search),ed=q.get('edit'),nw=q.get('new'),say=m=>parent.postMessage(m,location.origin);let on=0,n=0;
const t=setInterval(()=>{if(++n>150){clearInterval(t);say({wr:'end'});return}
if(document.body.classList.contains('loading')||document.querySelector('#tb-login')?.textContent!=='LOGOUT')return;
const b=document.createElement('button');b.hidden=true;b.dataset[ed?'edit':'write']=ed||nw;document.body.append(b);b.click();b.remove();
const w=document.querySelector('.wr');if(!w)return;
if(ed&&w.querySelector('[data-wt=gal]')){w.remove();return}
clearInterval(t);if(ed)w.querySelector('[data-wt=post]').textContent='고치기';on=1;setTimeout(()=>say({wr:'on'}),120);
new MutationObserver(()=>{if(on&&!document.querySelector('.wr')){on=0;const m=location.hash.match(/^#\/p\/(.+)$/);setTimeout(()=>say({wr:'end',id:m?decodeURIComponent(m[1]):null}),500)}}).observe(document.body,{childList:true})},200)})();
