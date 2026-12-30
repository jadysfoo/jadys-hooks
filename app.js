'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s))
const icons={
 logo:'M6 3h12v18l-6-4-6 4z', book:'M3 4h6l3 2 3-2h6v16h-6l-3 2-3-2H3zM12 6v16',
 lang:'M3 6h12M9 3v3M5 9c2 4 4 6 8 8M12 6C11 12 7 16 3 18M13 21l4-11 4 11M15 17h4',
 sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
 moon:'M20.5 14.4A9 9 0 0 1 9.6 3.5a9 9 0 1 0 10.9 10.9z',search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',
 dice:'M3 6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z M7.5 7.5h.4m8.6 9h.4m-9.4 0h.4m8.6-9h.4M12 12h.4',
 down:'M6 9l6 6 6-6',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z', list:'M3 5h2m4 0h12M3 12h2m4 0h12M3 19h2m4 0h12',
 copy:'M9 9h12v12H9zM5 15H3V3h12v2',edit:'M16 4l4 4M4 20l5-1L21 7l-4-4L5 15zM13 21h8',
 close:'M6 6l12 12M6 18L18 6',spark:'M10 3Q10 12 2 13q8 1 8 9 1-8 9-9-8-1-9-10zM19 2v6m-3-3h6',
 pain:'M12 2a10 10 0 1 0 .01 0M12 7v6m0 4h.1',result:'M4 20V10m6 10V6m6 14v-6M2 4l6-2m4 8 9-8m-6 0h6v6',
 num:'M10 3L6 21M18 3l-4 18M4 9h17M3 15h17',flip:'M3 8q9-11 18 0m0-5v6h-6M21 16q-9 11-18 0m0 5v-6h6',
 diff:'M12 3v18M4 6h4v12H4zM16 6h4v12h-4z',ask:'M12 2a10 10 0 1 0 .01 0M9 9a3 3 0 1 1 4 3q-1 .5-1 2M12 17h.1',
 start:'M3 18l6-6 4 4 8-10M15 6h6v6',warn:'M12 3 1 21h22zM12 10v4m0 3h.1',bolt:'M14 2 4 14h7l-1 8 10-13h-7z',gift:'M3 8h18v5H3zm2 5v8h14v-8M12 8v13M12 8C1 9 6-4 12 8 18-4 23 9 12 8'}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[k]+'"/></svg>'
const cats=[
['痛点型','Pain point','pain','ffe8e5','b63e32','先说出读者常遇到的麻烦，让人认出自己的处境。下一句给一个现在就能做的动作。','Name a frustration the reader recognizes. Follow with one action they can take right now.'],
['结果型','Results','result','e1f4e6','216846','先让人看见目标，再解释你怎么做到。展示真实成品或截图，交代前提。','Show what success looks like, then explain the steps. Include a real example and the constraints.'],
['清单型','Lists','num','fff1ce','94540a','数字告诉读者要花多少精力。正文按顺序讲完，每一条都配一个可执行的动作。','A number sets expectations. Cover every item in order and give readers one action per item.'],
['反常识型','Contrarian','flip','f0e8ff','7140a3','挑战一种具体习惯，给出反例，也说明它在什么情况下依然适用。','Challenge a specific habit. Offer a counterexample and explain when the original advice still works.'],
['对比型','Contrast','diff','e2edff','2659a8','并排展示两个版本，用同一标准比较。点出读者可以模仿的那处改动。','Compare both versions against the same criterion. Point to the change your reader can reproduce.'],
['好奇心型','Curiosity','ask','f8e5f4','993675','给读者一个可以猜的问题，接着揭晓关键线索。别把答案拖到最后。','Let readers make a guess and give them a clue immediately. Answer the question early.'],
['低门槛型','Beginner','start','e2f5f2','166b61','讲清能从哪里开始，给出最小练习。需要的材料和条件也要说清。','Offer a small first exercise and list the materials or skills someone actually needs.'],
['避坑型','Mistakes','warn','ffebdb','a54c12','给出判断错误的信号，再教读者如何验证和修正。避免把个别经验说成定律。','Give readers a telltale sign, a way to verify it and a fix. Mention the limits of your advice.'],
['效率型','Time savers','bolt','e7eafb','494899','写出重复劳动发生在哪里，展示简化后的步骤。时间数字只用实测结果。','Locate the repetitive work and demonstrate a shorter process. Only quote times you have measured.'],
['资源型','Resources','gift','e8f1d9','476521','说明资料能解决什么问题，附上可用的资料和使用示例。发布前检查链接与权限。','Explain what the resource solves. Include the resource and a worked example. Check access before sharing.']]
const fields={T:['主题','topic'],A:['任务','action'],B:['遇到的问题','problem'],C:['新办法','new approach'],D:['目标','goal'],E:['具体对象','item'],F:['实用资料','resource'],G:['老办法','old approach'],N:['数量','number'],H:['效果 A','get result A'],I:['效果 B','get result B']}
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem('jh.'+k))??d}catch{return d}}
const put=(k,v)=>{try{localStorage.setItem('jh.'+k,JSON.stringify(v));return true}catch{return false}}
let L=get('lang',0),dark=get('dark',false),saved=new Set(get('saved',[])),cat=-1,topic=-1,page=1,fav=false,list=get('list',false),filtered=[],timer,active=null
const tr=(zh,en)=>L?en:zh, label=(elm,t)=>{elm.title=t;elm.setAttribute('aria-label',t)}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const slot=/\{([A-Z])\}/g
const keys=x=>Array.from(x.pattern[L].matchAll(slot),m=>m[1])
const name=(x,k)=>L&&k==='F'&&x.pattern[1].includes('an {F}')?'asset':x.category===5&&x.id===126&&k==='E'?tr('菜品','dish'):fields[k][L]
const placeholder=(x,k)=>tr('【'+name(x,k)+'】','['+name(x,k)+']')
function format(x,values={},rich=false){
 let str=x.pattern[L].replace(slot,(_,k)=>rich?'<mark>'+name(x,k)+'</mark>':(values[k]||placeholder(x,k)))
 if(rich)return str
 if(L)return str.replace(/(^|[.?!] )([a-z])/g,(_,p,c)=>p+c.toUpperCase())
 return str.replace(/([\u4e00-\u9fff])([a-zA-Z0-9])/g,'$1 $2').replace(/([a-zA-Z0-9])([\u4e00-\u9fff])/g,'$1 $2')
}
const samples=x=>Object.fromEntries(keys(x).map(k=>[k,x.example[k][L]]))
const badge=x=>{let a=cats[x.category];return '<span class="tag" style="--chip:#'+a[3]+';--label:#'+a[4]+'">'+icon(a[2])+a[L]+'</span><span class="number">#'+String(x.id).padStart(3,'0')+'</span>'}
function notify(s){let a=$('#toast');($('#modal').open?$('#panel'):document.body).append(a);a.textContent=s;clearTimeout(timer);timer=setTimeout(()=>a.textContent='',2100)}
async function copy(s,source){
 try{await navigator.clipboard.writeText(s)}catch{
 let el=document.createElement('textarea');el.value=s;($('#modal').open?$('#panel'):document.body).append(el);el.select();let ok=false;try{ok=document.execCommand('copy')}catch{}el.remove();if(!ok){prompt(tr('请手动复制','Copy manually'),s);return}}
 if(source && source.isConnected && $('#modal').open && firstCopyInvite())return
 notify(tr('已复制到剪贴板','Copied to clipboard'))
}
function drawTheme(){
 document.documentElement.classList.toggle('dark',dark)
 $('#theme').innerHTML=icon(dark?'sun':'moon');label($('#theme'),dark?tr('浅色模式','Light mode'):tr('深色模式','Dark mode'))
}
function nav(){
 $('#home').textContent=tr('模板库','Library')
 $('#favorites').innerHTML=icon('logo')+tr('我的收藏','Saved')+(saved.size?'<span class="saved-count">'+saved.size+'</span>':'')
 $('#guide').innerHTML='<span class="guide-full">'+tr('使用指南','How to use')+'</span><span class="guide-short">'+tr('指南','Guide')+'</span>'
 $('#favorites').classList.toggle('on',fav);$('#home').classList.toggle('on',!fav)
}
function setup(){
 document.documentElement.lang=tr('zh-CN','en')
 document.title=tr('Jadys Hooks · 250 个中英文文案钩子模板','Jadys Hooks · 250 bilingual writing hooks')
 $('#lang').innerHTML=icon('lang')+tr('EN','中文')
 label($('#lang'),tr('Switch to English','切换至中文'))
 $('#hero').innerHTML=tr('写好<span>第一句话</span>','Write a <span>better hook</span>')
 $('#summary').textContent=tr('250 个文案钩子模板，帮你写出让人想读下去的开头。','250 writing templates for opening lines that keep people reading.')
 $('#glass').innerHTML=icon('search')
 $('#search').placeholder=tr('搜索模板、关键词或案例…','Search hooks or topics…')
 label($('#search'),tr('搜索模板','Search templates'))
 $('#surprise').innerHTML=icon('dice')+'<span>'+tr('随机灵感','Surprise me')+'</span>'
 label($('#surprise'),tr('随机灵感','Surprise me'))
 $('#topic').innerHTML=[tr('全部话题','All topics'),...topics.map(x=>x[L])].map((s,i)=>'<option value="'+(i-1)+'">'+s+'</option>').join('')
 $('#topic').value=topic;label($('#topic'),tr('筛选话题','Filter by topic'))
 $('#down').innerHTML=icon('down')
 $('#tiles').innerHTML=icon('grid');$('#list').innerHTML=icon('list')
 label($('#tiles'),tr('卡片视图','Grid view'));label($('#list'),tr('列表视图','List view'))
 $('#foot').textContent=tr('示例用于写作练习，发布时请换成真实经历。','Examples are illustrative. Use your own facts when publishing.')
 setSocialLinks();drawTheme();draw()
}
const priority=[1,101,51,126,26,76,151,176,201,226]
const ordered=[...priority.map(id=>hooks[id-1]),...Array.from({length:240},(_,i)=>hooks[i%10*25+1+Math.floor(i/10)])]
function draw(){
 nav()
 $('#cats').innerHTML=[tr('全部','All'),...cats.map(a=>a[L])].map((t,i)=>'<button data-cat="'+(i-1)+'" aria-pressed="'+(cat===i-1)+'" class="'+(cat===i-1?'on':'')+'">'+t+'</button>').join('')
 $('#views').children[0].classList.toggle('on',!list);$('#views').children[1].classList.toggle('on',list)
 let q=$('#search').value.trim().toLowerCase().split(/\s+/)
 filtered=ordered.filter(x=>(!fav||saved.has(x.id))&&(cat<0||cat===x.category)&&(topic<0||topic===x.topic)&&q.every(w=>[...topics[x.topic],...cats[x.category].slice(0,2),format(x),format(x,samples(x)),...Object.values(x.example).flat(),'#'+String(x.id).padStart(3,'0')].join(' ').toLowerCase().includes(w)))
 let max=Math.ceil(filtered.length/12)
 page=Math.max(1,Math.min(page,max))
 $('#heading').textContent=fav?tr('我的收藏','Saved'):cat===-1?tr('全部模板','All templates'):cats[cat][L]
 $('#count').textContent=filtered.length+tr(' 个',filtered.length===1?' hook':' hooks')
 $('#surprise').disabled=!filtered.length
 $('#cards').classList.toggle('list',list)
 $('#cards').innerHTML=filtered.slice((page-1)*12,page*12).map(x=>'<article data-id="'+x.id+'"><div class="row">'+badge(x)+'<button class="square save" data-save="'+x.id+'">'+icon('logo')+'</button></div><div><h3>'+format(x,{},true)+'</h3><p class="example"><b>'+tr('例','Ex')+'</b>'+esc(format(x,samples(x)))+'</p></div><div class="actions"><button class="copy">'+icon('copy')+tr('复制模板','Copy template')+'</button><button class="yellow use">'+icon('edit')+tr('填空使用','Use hook')+'</button></div></article>').join('')||'<div class="blank"><h2>'+tr(fav&&!saved.size?'还没有收藏':'没有匹配的模板',fav&&!saved.size?'No saved hooks yet':'No matching hooks')+'</h2><p>'+tr('试试更换关键词，或点击卡片上的书签收藏模板。','Try another keyword or bookmark a template to save it.')+'</p><button class="yellow" id="reset">'+tr('浏览全部模板','Browse library')+'</button></div>'
 syncSaves()
 let out=''
 if(max>1){
 const btn=(i,s)=>'<button data-page="'+i+'" '+(i===page?'class="on" aria-current="page"':i<1||i>max?'disabled':'')+'>'+s+'</button>'
 out+=btn(page-1,'‹')
 for(let i=1;i<=max;i++)if(i===1||i===max||Math.abs(i-page)<=1)out+=btn(i,i);else if(i===page-2||i===page+2)out+='<span>…</span>'
 out+=btn(page+1,'›')}
 $('#pager').innerHTML=out
}
function syncSaves(){
 $$('[data-save]').forEach(b=>{let yes=saved.has(+b.dataset.save);b.classList.toggle('on',yes);b.setAttribute('aria-pressed',yes);label(b,yes?tr('取消收藏','Unsave'):tr('收藏模板','Save hook'))})
}
function save(id){
 if(saved.has(id))saved.delete(id);else saved.add(id)
 let stored=put('saved',[...saved]);if(fav)draw();else{nav();syncSaves()}
 notify(!stored?tr('仅本次有效，浏览器存储不可用','Session only. Browser storage unavailable.'):saved.has(id)?tr('已收藏','Saved'):tr('已取消收藏','Removed from saved'))
}

function show(s,title){
 let d=$('#modal');document.body.append($('#toast'));$('#toast').textContent=''
 $('#panel').innerHTML=s
 d.setAttribute('aria-label',title)
 if(!d.open)d.showModal()
 d.scrollTop=0
 $('#close').onclick=()=>d.close()
}
const closeBtn=()=>'<button class="square" id="close" aria-label="'+tr('关闭','Close')+'">'+icon('close')+'</button>'
const drafts=new Map()
function openHook(x){
 active=x
 const data=drafts.get(x.id+'-'+L)||{},v=data.v||{},sample=samples(x),a=cats[x.category],subject=topics[x.topic][L]
 show('<div class="row">'+badge(x)+'<button class="square save" data-save="'+x.id+'">'+icon('logo')+'</button>'+closeBtn()+'</div><h3>'+format(x,{},true)+'</h3><div class="compare"><p><b>'+tr('原句','Before')+'</b><span>'+tr('今天和大家聊聊','Let’s talk about ')+(/^[A-Z]/.test(subject)&&!L?' ':'')+subject+tr('。','.')+'</span></p><p><b>'+tr('改写','After')+'</b><span>'+esc(format(x,sample))+'</span></p></div><p class="note">'+a[5+L]+'</p><div class="head"><h4>'+tr('换成你的内容','Make it yours')+'</h4><button id="try">'+tr('填入示例','Use example')+'</button></div><div class="fields">'+keys(x).map(k=>'<label>'+name(x,k)+'<input data-key="'+k+'" value="'+esc(v[k]||'')+'" placeholder="'+esc(sample[k])+'" maxlength="240"></label>').join('')+'</div><div class="head"><h4><label for="output">'+tr('你的开头','Your hook')+'</label></h4><button id="rebuild">'+tr('重新套用','Rebuild')+'</button></div><textarea id="output" rows="3"></textarea><div class="row"><button id="share">'+tr('复制链接','Copy link')+'</button><button id="ai">'+icon('spark')+tr('复制 AI 提示词','Copy AI prompt')+'</button><div class="spacer"></div><button class="yellow" id="take">'+icon('copy')+tr('复制文案','Copy text')+'</button></div><p class="note">'+tr('编辑后的文案会保留。修改填空后，点「重新套用」可覆盖手改内容。','Manual edits stay in place. Choose Rebuild to replace them with the current fields.')+'</p>',tr('填空使用','Use hook'))
 syncSaves();$('#panel .save').onclick=()=>save(x.id)
 const out=$('#output'),inputs=$$('input[data-key]'),remember=()=>drafts.set(x.id+'-'+L,{v,text:out.value,custom:out.value!==format(x,v)})
 out.value=data.text??format(x,v)
 inputs.forEach(inp=>inp.oninput=()=>{let custom=out.value!==format(x,v);v[inp.dataset.key]=inp.value.trim();if(!custom)out.value=format(x,v);remember()})
 out.oninput=remember
 $('#try').onclick=()=>{if((Object.values(v).some(Boolean)||out.value!==format(x,v))&&!confirm(tr('用示例替换这份草稿？','Replace your draft with the example?')))return;inputs.forEach(b=>{let k=b.dataset.key;b.value=v[k]=sample[k]});out.value=format(x,v);remember()}
 $('#rebuild').onclick=()=>{out.value=format(x,v);remember()}
 $('#take').onclick=e=>{
  if(!out.value.trim()){out.focus();return}
  copy(out.value,e.currentTarget)
 }
 $('#share').onclick=()=>copy(location.href.split('#')[0]+'#hook-'+x.id+(L?'-en':'-zh'))
 $('#ai').onclick=()=>copy(tr('请用「'+a[0]+'」为这段内容写 3 个自然的中文开头，每个再接一句具体的正文。参考句式：'+format(x)+'。我的草稿：'+out.value+'\n'+a[5]+' 不虚构经历、数据或效果。方括号中的内容如未填写，请先向我确认。','Write three natural opening lines in English using the '+a[1]+' approach. Follow each with one concrete sentence. Pattern: '+format(x)+' Draft: '+out.value+'\n'+a[6]+' Don’t invent results, numbers or personal experience. Ask about any missing bracketed details first.'))
}
function reset(f=false){fav=f;page=1;cat=topic=-1;$('#topic').value=-1;$('#search').value='';draw();window.scrollTo(0,0)}
$('#cards').onclick=e=>{
 let b=e.target.closest('article')
 if(!b){if(e.target.id==='reset')reset();return}
 let x=hooks[b.dataset.id-1]
 if(e.target.closest('.save'))save(x.id)
 else if(e.target.closest('.copy'))copy(format(x))
 else openHook(x)
}
$('#cats').onclick=e=>{let b=e.target.closest('button');if(!b)return;cat=+b.dataset.cat;page=1;draw()}
$('#home').onclick=()=>reset()
$('#favorites').onclick=()=>reset(true)
$('#lang').onclick=()=>{L=1-L;put('lang',L);setup()}
$('#theme').onclick=()=>{dark=!dark;put('dark',dark);drawTheme()}
$('#topic').onchange=e=>{topic=+e.target.value;page=1;draw()}
$('#search').oninput=()=>{page=1;draw()}
$('#tiles').onclick=$('#list').onclick=e=>{list=e.currentTarget.id==='list';put('list',list);draw()}
$('#pager').onclick=e=>{if(e.target.dataset.page){page=+e.target.dataset.page;draw();$('.meta').scrollIntoView({block:'start'})}}
$('#surprise').onclick=()=>{let pool=filtered.filter(x=>x!==active);if(!pool.length)pool=filtered;if(pool.length)openHook(pool[Math.floor(Math.random()*pool.length)])}
$('#guide').onclick=()=>show('<div class="head"><h2>'+tr('使用指南','How to use')+'</h2>'+closeBtn()+'</div>'+[
 ['1. 选一句','1. Pick a hook','按写法、话题或关键词筛选。想比较同一个话题的十种写法，先选「全部」，再从「全部话题」里挑一个。','Choose a style or search by keyword. To see all ten approaches for one subject, choose All and then a topic.'],
 ['2. 用自己的话填空','2. Fill the blanks','点「填空使用」，对照改写示例，把黄色标记的部分换成你的内容。可继续编辑成稿，复制后再发布。','Choose Use hook. Replace the highlighted words with your details. Edit the result and copy it.'],
 ['3. 接着写正文','3. Follow through','第一句说了什么，下一句就给出线索。数字要真实，承诺的资料要能打开。例句仅供练习，不代表实际效果。','Follow the hook with a concrete detail. Check every number and link. These examples are for practice.'],
 ['4. 想让 AI 帮忙？','4. Want a second opinion?','点「复制 AI 提示词」后自行粘贴到 Muse 或 ChatGPT。本站不调用 AI，也不会上传输入的文案。','Copy the prompt and paste it into your own AI assistant. This site does not call AI or upload your writing.'],
 ['收藏和草稿','Bookmarks and drafts','收藏只保存在当前浏览器。草稿在刷新后会清空，请及时复制。按 / 可快速搜索，按 Esc 关闭窗口。','Bookmarks stay in this browser. Copy drafts before refreshing. Press / to search or Esc to close.']
 ].map(r=>'<h4>'+r[L]+'</h4><p class="note">'+r[L+2]+'</p>').join(''),tr('使用指南','How to use'))
$('#modal').onclick=e=>{if(e.target===$('#modal'))$('#modal').close()}
$('#modal').onclose=()=>{if(location.hash.startsWith('#hook-'))history.replaceState(null,'',location.href.split('#')[0]);document.body.append($('#toast'));$('#toast').textContent=''}
document.onkeydown=e=>{if(!$('#welcome').open&&!$('#modal').open&&e.key==='/'&&!e.metaKey&&!e.ctrlKey&&e.target!==$('#search')){e.preventDefault();$('#search').focus()}}

// Voluntary support. No credentials, tracking or draft text are sent to X.
const supportSheet=$('#welcome')
const profileURL='https://x.com/JadysFoo'
const projectURL='https://jadysfoo.github.io/jadys-hooks/'
const xMark='<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 2H22l-7.4 8.5L23.3 22h-6.8l-5.3-7-6.1 7H2l7.7-8.8L1.4 2h7l4.8 6.4zm-1.3 18h1.9L7.3 3.9H5.2z"/></svg>'
const shareMark='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="12" r="3"/><circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.5 6.8-4m-6.8 7 6.8 4"/></svg>'
const temporaryKey='jh.supportSkipped'
let noInvites=get('noInvites',false), copiedOnce=get('copyInviteSeen',false)
function skipped(){
 try{return sessionStorage.getItem(temporaryKey)==='yes'}catch{return false}
}
function setSocialLinks(){
 const intro=tr('写推文时，第一句不知道怎么开头？试试 Jadys Hooks。250 个中英文钩子模板，附改写示例，还能直接填空。','Stuck on the first line? Try Jadys Hooks. Explore 250 free templates in English and Chinese with examples you can adapt.')
 // Keep the project address inside the editable post on every client.
 const shareURL='https://x.com/intent/tweet?text='+encodeURIComponent(intro+'\n\n'+projectURL)
 $('#nav-share').innerHTML=shareMark
 label($('#nav-share'),tr('分享到 X','Share on X'))
 $('#nav-share').href=$('#share-link').href=shareURL
 $('#nav-profile').innerHTML=xMark+'<span>@JadysFoo</span>'
 label($('#nav-profile'),'X @JadysFoo')
 $('#nav-profile').href=$('#follow-handle').href=$('#follow-link').href=profileURL
}
function setSupportLabels(){
 $('#welcome-title').textContent=tr('喜欢 Jadys Hooks 吗？','Enjoying Jadys Hooks?')
 $('#welcome-desc').textContent=tr('250 个中英文钩子模板，永久免费使用。如果这个项目对你有帮助，可以通过以下方式支持我。','All 250 bilingual templates are free to use, always. If you find them helpful, here are two ways to support my work.')
 $('#follow-caption').textContent=tr('关注我的 X','Follow me on X')
 $('#share-title').innerHTML='<b>02</b>'+tr('分享这个项目','Share this project')
 $('#follow-detail').textContent=tr('持续获取免费工具、AI 实战案例和开源项目。','Get free tools, practical AI examples and open-source projects.')
 $('#share-detail').textContent=tr('让更多内容创作者发现这个免费工具。','Help other creators find this free tool.')
 $('#follow-link').innerHTML=xMark+tr('关注作者','Follow Jadys')
 $('#share-link').innerHTML=shareMark+tr('分享到 X','Share on X')
 $('#begin').textContent=tr('开始使用 Jadys Hooks','Start using Jadys Hooks')
 $('#skip').textContent=tr('暂时跳过','Skip for now')
 $('#hide-support').textContent=tr('不再提示','Don’t show again')
 $('#support-lang').innerHTML=$('#lang').innerHTML
 label($('#support-lang'),$('#lang').title)
 $('#support-theme').innerHTML=$('#theme').innerHTML
 label($('#support-theme'),$('#theme').title)
 $('#support-close').innerHTML=icon('close')
 label($('#support-close'),tr('关闭','Close'))
}
function firstCopyInvite(){
 if(noInvites||copiedOnce||get('noInvites',false)||get('copyInviteSeen',false))return false
 clearTimeout(timer);$('#toast').textContent=''
 copiedOnce=true
 put('copyInviteSeen',true)
 const box=document.createElement('aside')
 box.className='copy-invite'
 box.innerHTML='<div role="status"><strong>'+tr('文案已复制成功！','Your hook is copied!')+'</strong><p>'+tr('如果这个工具帮到了你，欢迎关注我的 X。我会持续分享自己开发的免费工具和 AI 实战案例。','If this helped, follow me on X for free tools I build and practical AI examples.')+'</p></div><div class="invite-actions"><a class="social-link follow" target="_blank" rel="noopener noreferrer" href="'+profileURL+'">'+xMark+tr('关注 Jadys','Follow Jadys')+'</a><button>'+tr('继续使用','Keep writing')+'</button></div>'
 $('#panel').append(box)
 box.querySelector('button').onclick=()=>{box.remove();$('#take').focus({preventScroll:true})}
 box.scrollIntoView({block:'nearest'})
 return true
}
function sharedHook(){
 const target=location.hash.match(/^#hook-(\d+)-(en|zh)$/)
 if(!target||!hooks[Number(target[1])-1])return null
 return {item:hooks[Number(target[1])-1],lang:target[2]==='en'?1:0}
}
function linkedHook(){
 const target=sharedHook()
 if(!target||supportSheet.open)return
 L=target.lang;setup();openHook(target.item)
}
function leaveSheet(mode){
 if(mode==='never'){
  noInvites=true
  if(!put('noInvites',true))notify(tr('浏览器无法保存偏好，本页内不再提示。','Storage unavailable. Hidden for this page only.'))
 }
 if(mode==='begin')put('welcomeDone',true)
 try{sessionStorage.setItem(temporaryKey,'yes')}catch{}
 supportSheet.close()
 const target=sharedHook()
 if(target)openHook(target.item)
}
$('#support-lang').onclick=()=>{L=1-L;put('lang',L);setup();setSupportLabels()}
$('#support-theme').onclick=()=>{dark=!dark;put('dark',dark);drawTheme();setSupportLabels()}
$('#begin').onclick=()=>leaveSheet('begin')
$('#hide-support').onclick=()=>leaveSheet('never')
$('#skip').onclick=$('#support-close').onclick=()=>leaveSheet('skip')
supportSheet.oncancel=e=>{e.preventDefault();leaveSheet('skip')}
supportSheet.onclick=e=>{if(e.target===supportSheet && e.clientY<supportSheet.getBoundingClientRect().top)leaveSheet('skip')}
window.addEventListener('hashchange',linkedHook)
const initialHook=sharedHook()
if(initialHook)L=initialHook.lang
setup()
if(!noInvites&&!get('welcomeDone',false)&&!skipped()){
 setSupportLabels()
 supportSheet.showModal()
}else if(initialHook)openHook(initialHook.item)
