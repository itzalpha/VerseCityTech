document.documentElement.classList.add('js');
const toggle=document.querySelector('.mobile-toggle');
const nav=document.querySelector('.desktop-nav');
if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('is-open');toggle.setAttribute('aria-expanded',String(open));});}
const search=document.getElementById('search');
if(search){
 const cards=Array.from(document.querySelectorAll('#posts .post-card'));
 const filters=Array.from(document.querySelectorAll('.filter'));
 const none=document.getElementById('no-results');
 const count=document.getElementById('result-count');
 let category='All articles';
 function apply(){const terms=search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);let visible=0;
  cards.forEach(card=>{const matchCategory=category==='All articles'||card.dataset.category===category;const haystack=(card.textContent+' '+(card.dataset.search||'')).toLowerCase();const match=matchCategory&&terms.every(t=>haystack.includes(t));card.hidden=!match;if(match)visible++;});
  count.textContent=visible+' '+(visible===1?'article':'articles');none.hidden=visible!==0;
 }
 search.addEventListener('input',apply);
 filters.forEach(b=>b.addEventListener('click',()=>{category=b.dataset.category;filters.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));apply();}));
 apply();
}
const share=document.getElementById('share');
if(share){share.hidden=false;share.addEventListener('click',async()=>{const status=document.getElementById('share-status');const url=document.querySelector('link[rel="canonical"]').href;try{await navigator.clipboard.writeText(url);status.textContent='Article link copied.';}catch(e){window.prompt('Copy the article link:',url);}});}
