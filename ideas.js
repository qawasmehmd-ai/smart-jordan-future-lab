'use strict';
const ideas=window.SMART_IDEAS;
const $=s=>document.querySelector(s), grid=$('#ideaGrid'),tabs=$('#issueTabs');
const requestedRaw=new URLSearchParams(location.search).get('idea');
const requestedIdea=requestedRaw!==null&&/^\d+$/.test(requestedRaw)&&Number(requestedRaw)<ideas.length?Number(requestedRaw):-1;
let selected=requestedIdea>=0?ideas[requestedIdea].issue:'Water', active=null, step=0, timer=null;
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
tabs.innerHTML=window.PROJECTS.map(p=>p.topic).map(x=>'<button data-issue="'+escape(x)+'">'+escape(x)+'</button>').join('');
function render(){tabs.querySelectorAll('button').forEach(b=>b.classList.toggle('active',b.dataset.issue===selected));grid.innerHTML=ideas.map((x,i)=>selected!=='All'&&x.issue!==selected?'':`<article class="idea ${i===requestedIdea?'requested':''}"><img src="${window.STANDALONE_IMAGES?.[i]||'photo-'+String(i+1).padStart(2,'0')+'.jpg'}" alt="Photorealistic preview of the ${escape(x.title)} model" loading="lazy"><span class="tag">${String(x.number).padStart(2,'0')} · ${escape(x.issue)} · IDEA ${i%3+1}</span><h2>${escape(x.title)}</h2><p><b>Problem:</b> ${escape(x.problem)}</p><p><b>Smart solution:</b> ${escape(x.solution)}</p><details><summary>Materials, build and fair test</summary><p><b>Materials:</b> ${escape(x.materials)}</p><ol>${x.steps.map(s=>'<li>'+escape(s)+'</li>').join('')}</ol><p><b>Test:</b> ${escape(x.test)}</p><p><b>Record:</b> ${escape(x.measure)}</p><p><b>Limitation:</b> ${escape(x.limit)}</p></details><button class="watch" data-play="${i}">▶ Watch full experiment video</button></article>`).join('')}
tabs.onclick=e=>{const b=e.target.closest('[data-issue]');if(b){selected=b.dataset.issue;render()}};
grid.onclick=e=>{const b=e.target.closest('[data-play]');if(b)start(+b.dataset.play)};
const dialog=$('#lesson'),screen=$('#lessonScreen'),caption=$('#lessonCaption'),progress=$('#lessonProgress');
function stages(x){return [['THE ISSUE',x.problem],['THE SMART IDEA',x.solution],['MATERIALS',x.materials],...x.steps.map((s,i)=>['BUILD STEP '+(i+1),s]),['FAIR TEST',x.test],['MEASURE',x.measure],['THINK AGAIN',x.limit]]}
function show(){const x=ideas[active],all=stages(x),s=all[step];screen.innerHTML='<span>'+escape(x.issue.toUpperCase())+' / IDEA '+(active%3+1)+'</span><h2>'+escape(s[0])+'</h2><p>'+escape(s[1])+'</p><div class="moving-model" aria-hidden="true"><i></i><i></i><i></i></div>';caption.textContent=x.title+' · '+(step+1)+' of '+all.length;progress.style.width=((step+1)/all.length*100)+'%';speechSynthesis.cancel();const utterance=new SpeechSynthesisUtterance(s[0]+'. '+s[1]);utterance.lang='en-US';utterance.rate=.9;speechSynthesis.speak(utterance);clearTimeout(timer);timer=setTimeout(()=>{if(step<all.length-1){step++;show()}else $('#lessonPlay').textContent='Replay'},Math.max(6500,Math.min(18000,s[1].length*75)))}
function start(i){active=i;step=0;$('#lessonPlay').textContent='Pause';dialog.showModal();show()}
$('#lessonClose').onclick=()=>{clearTimeout(timer);speechSynthesis.cancel();dialog.close()};
$('#lessonNext').onclick=()=>{if(step<stages(ideas[active]).length-1){step++;show()}};
$('#lessonPrev').onclick=()=>{if(step>0){step--;show()}};
$('#lessonPlay').onclick=()=>{if($('#lessonPlay').textContent==='Pause'){clearTimeout(timer);speechSynthesis.pause();$('#lessonPlay').textContent='Resume'}else if($('#lessonPlay').textContent==='Replay'){step=0;$('#lessonPlay').textContent='Pause';show()}else{speechSynthesis.resume();$('#lessonPlay').textContent='Pause';show()}};
dialog.addEventListener('close',()=>{clearTimeout(timer);speechSynthesis.cancel()});
render();
if(requestedIdea>=0)requestAnimationFrame(()=>document.querySelector('.requested')?.scrollIntoView({block:'start'}));


