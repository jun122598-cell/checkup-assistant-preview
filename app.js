const $=s=>document.querySelector(s), app=$('#app'), stream=$('#stream'), input=$('#input'),menu=$('#menu'),aside=$('aside')
const paths={
 plus:'M12 4v16M4 12h16',x:'M5 5l14 14M5 19L19 5',history:'M3 5v5h5M3 10a9 9 0 1 1 1 7M12 7v5l3 2',expand:'M14 4h6v6m0-6-6 6M4 14v6h6m-6 0 6-6',shrink:'M20 10h-6V4m0 6 6-6M4 14h6v6m0-6-6 6',panel:'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2M9 3v18',shuffle:'M4 10a8 8 0 0 1 14-3l2 2M20 4v5h-5M20 14a8 8 0 0 1-14 3l-2-2M4 20v-5h5',book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',pulse:'M2 12h5l3-9 4 18 3-9h5',file:'M14 2H6q-2 0-2 2v16q0 2 2 2h12q2 0 2-2V8l-6-6v6h6M8 12h8M8 16h6',right:'M9 5l7 7-7 7',down:'M5 9l7 7 7-7',mic:'M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0ZM5 10v1a7 7 0 0 0 14 0v-1M12 18v4',clip:'M20 11 11 20a5.5 5.5 0 0 1-8-8l9-9a4 4 0 0 1 6 6l-9 9a2 2 0 0 1-3-3l9-9',send:'M12 20V4m-7 7 7-7 7 7',copy:'M10 9h9q2 0 2 2v8q0 2-2 2h-9q-2 0-2-2v-8q0-2 2-2M4 15H3V5q0-2 2-2h9v2',check:'M4 12l5 5L20 6',table:'M3 4h18v16H3ZM3 10h18M3 15h18M10 10v10'}
function icon(k,n=20){return '<svg width="'+n+'" height="'+n+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[k]+'"/></svg>'}
document.querySelectorAll('[data-i]').forEach(b=>b.insertAdjacentHTML('afterbegin',icon(b.dataset.i,b.dataset.act==='change'?16:21)))
document.querySelectorAll('[title]').forEach(b=>b.setAttribute('aria-label',b.title))
$('#waves').innerHTML='<defs><linearGradient id="ice"><stop stop-color="#77a9ff"/><stop offset=".45" stop-color="#fff"/><stop offset="1" stop-color="#57bafe"/></linearGradient></defs>'+Array.from({length:24},(_,i)=>'<path d="M-30 '+(57+i*3.7)+' C110 '+(53+i*5.4)+' 115 '+(191-i*2.1)+' 270 97 S446 '+(38+i*4.2)+' 575 '+(87+i*2.8)+'" stroke="url(#ice)" stroke-width="1" opacity=".25" fill="none"/>').join('')
const qs=['血红蛋白偏低，怎么查判定依据？','总检结论有哪些书写规范？','帮我提取病历中的关键信息','体检报告提交前要核对哪些项目？','在哪里查看体检质控规范？','把病历信息整理成表格']
const data=[
['如何查找判定依据','请先核对报告中标注的参考范围，再查看对应的判定规范。',['在检验报告中找到「血红蛋白」一项。','核对检测单位和该报告所列的参考范围。','查看本机构当前生效的判定条款，交由专业人员复核。'],'检验指标查询指引','示例路径为「检验报告 → 项目详情 → 参考范围」。这里展示查询路径，不提供个人诊断。',4],
['总检结论书写要点','可按「检查发现、复核说明、后续建议」三部分整理。',['检查发现写清项目名称，与原始报告保持一致。','对待核实的内容单独标记，避免与已确认的发现混排。','提交前核对报告版本和审核状态。'],'总检文书书写示例','本示例仅展示文书结构。实际字段、顺序和签署要求请以机构正式制度为准。',3],
['病历关键信息','已按字段整理这份虚构示例，待核实的项目已单独标出。',[['记录类型','年度体检','登记信息'],['检查项目','血常规','检验项目单'],['资料状态','待补充复核记录','审核记录']],'示例病历 · 体检记录','资料仅包含虚构的登记、检验和审核字段。未调用任何真实病历。',5],
['报告提交前核对清单','建议依次核对资料、结论和签署状态。',[['资料','检查项目齐全','对照登记清单'],['结论','对应原始记录','核对报告版本'],['签署','复核状态完整','检查审核记录']],'报告复核清单示例','示例清单列出资料、结论和签署三个方面。实际以本机构的提交要求为准。',1],
['查找现行规范','可在资料库中按业务主题和文件名称查找。',['选择「质控规范库」。','按项目或文件名称检索，确认发布机构和生效日期。','打开文件原文，核对适用范围及版本。'],'规范库使用说明','示例说明用于展示查询步骤，暂未接入单位内部资料库。',1],
['病历信息汇总表','已将示例记录整理成表格，便于逐项核对。',[['体检类型','年度体检','登记信息'],['体检项目','常规检查','项目清单'],['报告状态','待复核','报告记录'],['补充材料','未填写','附件清单']],'示例病历 · 资料清单','所有内容均为虚构，仅用于检查表格显示和阅读效果。',3]]
const libs=['质控规范库','操作手册','全部资料'], threads=[1,3,5].map(i=>({turns:[{i,q:qs[i],lib:0}],old:true}));let active=null,lib=0,group=0,toastTimer
const esc=t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const big=()=>app.classList.contains('full')
function notice(s){clearTimeout(toastTimer);$('#toast').textContent=s;$('#toast').hidden=false;toastTimer=setTimeout(()=>$('#toast').hidden=true,2600)}
function examples(){$('#examples').innerHTML=qs.slice(group,group+3).map((q,j)=>'<button class="example" data-act="ask" data-key="'+(group+j)+'"><span class="ico">'+icon(['pulse','book','file'][j],24)+'</span>'+q+icon('right',18)+'</button>').join('')}
function library(){ $('#library').innerHTML=icon('book',18)+libs[lib]+icon('down',14);menu.innerHTML='<b>选择查询范围</b>'+libs.map((l,i)=>'<button data-act="choose" data-key="'+i+'">'+l+(i===lib?icon('check',17):'')+'</button>').join('')}
function panels(on){aside.hidden=!on;$('#veil').hidden=!on;document.querySelector('[data-act=history]').classList.toggle('on',on);if(on)list()}
function list(){
 let s=$('#search').value.trim(),out=''
 for(let old of [false,true]){let a=threads.filter(t=>t.old===old&&t.turns.some(v=>v.q.includes(s)));if(a.length)out+='<small>'+(old?'历史示例':'本次访问')+'</small>'+a.map(t=>'<button class="'+(t===active?'on':'')+'" data-act="switch" data-key="'+threads.indexOf(t)+'">'+icon('file',17)+'<span>'+esc(t.turns[0].q)+'</span></button>').join('')}
 $('#list').innerHTML=out||'<small>没有匹配的对话</small>'}
function changeSize(on){let btn=$('[data-act=size]');app.removeAttribute('style');app.classList.toggle('full',on);btn.title=on?'还原小窗':'全屏';btn.setAttribute('aria-label',btn.title);btn.innerHTML=icon(on?'shrink':'expand');panels(on&&innerWidth>=920);document.querySelectorAll('.moreTable').forEach(el=>el.innerHTML=icon(on?'shrink':'expand',17)+(on?'还原小窗':'全屏查看完整表格'))}
function draw(){
 app.classList.toggle('home',!active);$('#welcome').hidden=!!active;$('#threads').hidden=!active;list()
 $('#threads').innerHTML=active?active.turns.map(({q,i,lib:l},n)=>{
 let d=data[i],html=''
 if(!d)html='<p>当前预览只提供示例问答。您可以选择下方的问题，体验完整的回答和资料核对过程。</p>'+qs.slice(0,3).map((q,k)=>'<button class="related" data-act="ask" data-key="'+k+'">'+q+icon('right',16)+'</button><br>').join('')
 else{
 let [title,intro,items,ref,des,next]=d,grid=Array.isArray(items[0])
 html='<div class="answer"><h3>'+title+'</h3><p>'+intro+'</p>'+(grid?'<table><thead><tr><th>项目</th><th>内容</th><th>核对来源</th></tr></thead><tbody>'+items.map(row=>'<tr>'+row.map(t=>'<td>'+t+'</td>').join('')+'</tr>').join('')+'</tbody></table><button data-act="size" class="related moreTable">'+icon(big()?'shrink':'expand',17)+(big()?'还原小窗':'全屏查看完整表格')+'</button>':'<ol>'+items.map(it=>'<li>'+it+'</li>').join('')+'</ol>')+'</div><details><summary>'+icon('book',18)+'查看依据 · '+ref+icon('down',16)+'</summary><p>'+des+'</p><small>查询范围 · '+libs[l]+'　示例资料</small></details><div class="ops"><button data-act="copy">'+icon('copy',17)+'复制</button><button data-act="redo" data-key="'+n+'">'+icon('shuffle',17)+'重新回答</button></div><button class="related" data-act="ask" data-key="'+next+'">'+qs[next]+icon('right',16)+'</button>'
 }
 return '<article class="turn"><div class="ask">'+esc(q)+'</div><div class="by"><img alt="" src="assistant.svg">体检智能助手</div>'+html+'</article>'}).join(''):''
 if(active){let last=$('#threads').lastElementChild;stream.scrollTop+=last.getBoundingClientRect().top-stream.getBoundingClientRect().top}else stream.scrollTop=0
}
function setText(v){input.value=v;$('.submit').disabled=!v.trim()}
function ask(i,q=qs[i]){
 if(!active){active={turns:[],old:false};threads.unshift(active)}
 active.turns.push({i,q,lib});active.old=false;threads.splice(threads.indexOf(active),1);threads.unshift(active);setText('');draw()
}
function infer(s){let idx=qs.indexOf(s);if(idx>=0)return idx;return [/血红|指标|血常规/,/书写|结论/,/病历|提取/,/提交|检查|核对/,/规范|查询|手册/,/表格|列表/].findIndex(re=>re.test(s))}
function send(){let q=input.value.trim();if(q)ask(infer(q),q)}
function pop(v){menu.hidden=!v;$('#library').setAttribute('aria-expanded',String(v))}
document.addEventListener('click',async e=>{
 let b=e.target.closest('[data-act]'),a=b?.dataset.act,k=Number(b?.dataset.key)
 if(a!=='library')pop(false)
 switch(a){
 case'change':group=3-group;examples();break
 case'new':case'switch':active=a==='switch'?threads[k]:null;setText('');if(!big()||innerWidth<920)panels(false);draw();break
 case'ask':ask(k);break
 case'type':{let v=document.body.classList.toggle('big');b.classList.toggle('on',v);b.innerHTML='字<small>'+(v?'−':'+')+'</small>';b.title=v?'恢复标准字号':'放大字号';b.setAttribute('aria-label',b.title);notice(v?'已切换为大字':'已恢复标准字号');break}
 case'history':panels(aside.hidden);break
 case'size':changeSize(!big());break
 case'library':pop(menu.hidden);break
 case'choose':lib=k;library();break
 case'close':app.hidden=true;$('#launch').hidden=false;break
 case'open':app.hidden=false;b.hidden=true;break
 case'send':send();break
 case'mic':setText('总检结论有哪些书写规范？');notice('语音输入示例，未开启麦克风');break
 case'sample':setText('帮我提取示例病历中的关键信息');notice('已使用虚构的示例病历，无需上传文件');break
 case'redo':{const turn=active.turns[k];turn.lib=lib;let ans=b.closest('article').querySelector('.answer');ans.animate([{opacity:.18},{opacity:1}],{duration:450});b.closest('article').querySelector('details small').textContent='查询范围 · '+libs[lib]+'　示例资料';notice('已重新整理示例回答');break}
 case'copy':{let t=b.closest('article').querySelector('.answer').innerText.replace(/全屏查看完整表格|还原小窗/g,'');let a=document.createElement('textarea');a.value=t;a.style='position:fixed;left:-9999px';document.body.append(a);a.select();let done=false;try{done=document.execCommand('copy')}catch{}a.remove();notice(done?'回答已复制':'请选中正文手动复制');break}
 }
})
$('#search').oninput=list
input.oninput=()=>$('.submit').disabled=!input.value.trim()
input.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();send()}}
document.onkeydown=e=>{if(e.key==='Escape'){if(!menu.hidden)pop(false);else if(!aside.hidden&&(!big()||innerWidth<920))panels(false);else if(big())changeSize(false);else if(!aside.hidden)panels(false)}}
let drag=null
$('header').onpointerdown=e=>{if(big()||innerWidth<=560||e.target.closest('button'))return;let r=app.getBoundingClientRect();drag=[e.clientX-r.left,e.clientY-r.top];$('header').setPointerCapture(e.pointerId)}
$('header').onpointermove=e=>{if(!drag)return;app.style.transform='none';app.style.left=Math.max(0,Math.min(innerWidth-app.offsetWidth,e.clientX-drag[0]))+'px';app.style.top=Math.max(0,Math.min(innerHeight-app.offsetHeight,e.clientY-drag[1]))+'px'}
$('header').onlostpointercapture=()=>drag=null
window.onresize=()=>{app.removeAttribute('style');if(big())panels(innerWidth>=920)}
examples();library();$('.submit').insertAdjacentHTML('afterbegin',icon('send',17))
if(location.hash==='#full'||location.hash==='#table')changeSize(true)
if(location.hash==='#table')ask(3);else if(location.hash==='#answer')ask(1);else draw()
