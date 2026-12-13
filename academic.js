function academicApp(data,key='index',language=0,standalone=false,art="landscape.jpg"){
const tabs={index:['首页','Home'],research:['研究','Research'],projects:['项目','Projects'],publications:['论文','Publications'],teaching:['教学授课','Teaching'],students:['学生与成果','Students'],writing:['科研写作','Writing'],recruitment:['招生','Join Us']}
const t=(z,e)=>language&&e?e:z
const esc=v=>String(v??'').replace(/[<>&"']/g,k=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[k]))
const safe=Object.fromEntries(Object.entries(data).map(([k,rows])=>[k,rows.map(r=>r.map(esc))]))
const {profile:[p],news,topics,projects,papers,writing,cases,recruiting:[info],awards,education,journals}=safe
const lang=(a,n=0)=>t(a[n],a[n+1])
const links=k=>standalone?'#'+k:k+'.html'
const name=p[1]+' · '+p[0],email='mailto:'+p[10],orcid='https://orcid.org/'+p[11]
const go=(url,label,c='')=>`<a class="${c}" href="${url}"${url.startsWith('https://')?' target="_blank" rel="noopener noreferrer"':''}>${label}</a>`
const list=a=>`<ul class="points">${a.map(x=>`<li>${x}</li>`).join('')}</ul>`
const tag=s=>`<span class="tag">${s}</span>`
const head=(label,title,desc='')=>`<div class="intro frame"><div>${tag(label)}<h1>${title}</h1>${desc?`<p>${desc}</p>`:''}</div></div>`
const sec=(id,label,title,body)=>`<section class="panel" id="${id}">${tag(label)}<h2>${title}</h2>${body}</section>`
const toc=(body,items)=>`<div class="columns"><div>${body}</div><aside class="toc">${tag(t('本页目录','On this page'))}${items.map(([id,s])=>go((standalone?'#'+key+'/':'#')+id,s)).join('')}</aside></div>`
const icon=`<svg aria-hidden="true" viewBox="0 0 56 56" class="logo"><path d="M10 4Q29 2 46 5Q53 6 52 16L51 44Q50 54 40 52L13 52Q4 52 4 42L3 14Q3 5 10 4Z" fill="#fff2c0" stroke="#443d39" stroke-width="2.3"/><circle cx="37" cy="17" r="7" fill="#ffb644"/><path d="M5 36L18 26L29 36L39 28L50 36V44Q50 51 41 51H12Q5 51 5 44Z" fill="#91c7f8"/><path d="M6 43Q21 36 32 43L50 40V45Q50 51 42 51H13Q7 51 6 47Z" fill="#5e92e7"/><g stroke="#183d68" fill="none" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 22L20 41M21 22L19 10L22 17Z M21 22L10 26L15 22Z M21 22L29 31L26 24Z"/><circle cx="21" cy="22" r="2" fill="#fff"/></g></svg>`
function header(){
 return `<header><div class="wrap navline">${go(links('index'),icon+`<span>${p[1]}</span>`,'brand')}<nav id="nav" aria-label="${t('主导航','Main navigation')}">${Object.entries(tabs).map(([k,a])=>`<a href="${links(k)}" ${key===k?'aria-current="page"':''}>${lang(a)}</a>`).join('')}</nav><div class="switch"><button data-lang="0" aria-pressed="${!language}">中</button><button data-lang="1" aria-pressed="${!!language}">EN</button></div><button id="menu" aria-controls="nav" aria-label="${t('菜单','Menu')}" aria-expanded="false">☰</button></div></header>`
}
function footer(){
 return `<footer><div class="wrap"><div class="footrow"><div><strong>${name}</strong><p>${t('机器学习、智能优化与统计预测。欢迎学术交流与学生咨询。','Machine learning, intelligent optimization and statistical forecasting. Academic and student inquiries are welcome.')}</p></div><div class="actions">${go(email,'Email')}${go(orcid,'ORCID')}${go(p[13],t('学院官网','School'))}</div></div><div class="footrow bottom"><span>© 2026 ${p[1]}</span><span>${t('最后更新：2026 年 12 月','Last updated: December 2026')}</span></div></div></footer>`
}
const doi=a=>'https://doi.org/'+a[3]
const roles=[['第二作者、通讯作者','Second & corresponding author'],['第一作者','First author'],['第二作者','Second author'],['第三作者','Third author'],['第四作者','Fourth author'],['第五作者','Fifth author'],['第三作者、通讯作者','Third & corresponding author']]
function cover(a){
 const item=({p0:['电力负荷','Power demand',0],p1:['环境规制','Emissions trading',1],p2:['天然气价格','Natural gas',2],p3:['碳价预测','Carbon prices',1],p4:['旅游需求','Tourism demand',3],p5:['可再生能源','Renewable energy',0],p6:['投资组合','Portfolio choice',1],p7:['区间预测','Prediction intervals',3],p8:['空气质量','Air quality',2],p9:['光伏功率','Solar power',0],p10:['风电功率','Wind power',0],p11:['光伏发电','Solar power',0],p12:['污染物浓度','Air pollution',2]})[a[11]]||['统计预测','Forecasting',3]
 const type=item[2],ink=['#275794','#26705b','#954c45','#594699'][type]
 const motifs=[
 '<path d="M15 77Q46 59 72 74T150 72 M48 32L46 71M48 32L43 6L50 20Z M48 32L23 41L35 32Z M48 32L65 52L59 35Z M106 47L105 77M106 47L104 27L108 39Z M106 47L87 53L96 46Z M106 47L119 62L116 50Z"/><circle cx="134" cy="18" r="10" fill="#f4c966" stroke="none"/>',
 '<path d="M14 71H153M22 71V43H48V71M65 71V32H91V71M108 71V22H134V71M15 35L48 20L84 23L140 6M131 4L140 6L136 14"/>',
 '<path d="M12 65C12 45 30 16 59 30C80 -5 129 6 129 38Q154 38 153 64ZM21 54H69Q94 54 85 39Q78 31 71 40M58 75H116Q133 75 119 57Q112 52 104 58"/>',
 '<path d="M70 37L100 9L125 19L154 7V54L125 66L100 51L70 57Z" fill="currentColor" opacity=".18" stroke="none"/><path d="M8 59L27 43L48 50L70 46L100 31L125 41L154 29"/><path stroke-dasharray="4 4" d="M70 37L100 9L125 19L154 7 M70 57L100 51L125 66L154 54 M70 10V77"/>'
 ]
 return `<div aria-hidden="true" class="art a${type}" style="color:${ink}"><svg viewBox="0 0 166 85" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${motifs[type]}</svg><span>${lang(item)}</span></div>`
}
function paper(a,full=false){
 const authors=a[5].split(p[1]).join('<strong>'+p[1]+(['0','6'].includes(a[4])?'*':'')+'</strong>')
 const h=full?'h2':'h3'
 return `<article class="paper" ${full?`data-yr="${a[0]}"`:''}><b class="number">${a[0]}</b><div><${h}>${a[1]}</${h}>${authors?`<p>${authors}</p>`:''}<p><i>${a[2]}</i> ${a[6]}</p><div class="actions"><span class="role">${lang(roles[Number(a[4])]||['作者','Author'])}</span>${a[3]?go(doi(a),'DOI ↗','small'):''}</div></div>${full?cover(a):''}</article>`
}
function home(){
 const items=news.map(a=>{
  const paper=papers.find(x=>x[11]===a[3])
  const where=paper&&paper[3]?doi(paper):Object.hasOwn(tabs,a[3].slice(1))?links(a[3].slice(1)):''
  return `<li><time>${a[0]}</time><span>${where?go(where,lang(a,1)):lang(a,1)}</span></li>`
 }).join('')
 const sectionTitle=(label,title,subtitle,url,more)=>`<div class="row"><div>${tag(label)}<h2>${title}</h2>${subtitle?`<p>${subtitle}</p>`:''}</div>${url?go(links(url),more,'more'):''}</div>`
 return `<section class="frame hero"><div class="identity"><h1>${p[1]} <span>${p[0]}</span></h1><p class="job">${lang(p,2)} · ${go(p[13],lang(p,6))}</p><p class="uni">${go(p[12],p[5]+' · '+p[4])}</p><p class="bio">${lang(p,8)}</p><div class="actions">${go(email,t('邮件联系','Email me'),'btn blue')}${go(orcid,'ORCID','btn')}</div></div><button class="portrait" id="picture" aria-label="${t('查看完整插画','View full illustration')}"><img src="${art}" alt="${t('眺望湖畔风电场的研究者','A researcher overlooking a wind farm')}"></button></section>
 <section class="band wrap">${sectionTitle(t('动态','Updates'),t('近期消息','Recent news'))}<div class="news"><div class="scroll" tabindex="0"><ol>${items}</ol></div><aside class="callout">${tag(t('招生信息','Open positions'))}<h3>${t('硕士研究生招生','Master’s admissions')}</h3><p>${t('欢迎对机器学习、智能优化和统计预测感兴趣的同学来信交流。','Students interested in machine learning, intelligent optimization and forecasting are welcome to get in touch.')}</p>${go(links('recruitment'),t('查看招生说明','View details'),'btn')}</aside></div></section>
 <section class="band wrap">${sectionTitle(t('研究版图','Research map'),t('从数据质量恢复到预测与决策','From data quality to forecasts and decisions'),t('利用多源时空数据，研究电力、能源市场和旅游需求中的预测与优化问题。','Spatiotemporal forecasting and optimization for power systems, energy markets and tourism.'),'research',t('查看全部研究方向','Explore all research'))}<div class="three">${topics.slice(0,3).map((a,i)=>`<article class="topic"><span class="number">0${i+1}</span><h3>${go(links('research')+(standalone?'/':'#')+'topic'+i,lang(a,1))}</h3><p>${lang(a,3)}</p></article>`).join('')}</div></section>
 <section class="band wrap">${sectionTitle(t('代表性工作','Selected work'),t('近期论文','Recent publications'),'','publications',t('完整论文列表','Full publication list'))}<div class="papers">${(papers.some(a=>a[9]==='1')?papers.filter(a=>a[9]==='1'):papers).slice(0,3).map(a=>paper(a)).join('')}</div></section>`
}
function research(){
 const short=[t('统计预测','Forecasting'),t('智能优化','Optimization'),t('交叉应用','Applications')]
 const sub=[
 [t('多区域电力负荷预测','Multi-zone electricity demand'),t('旅游需求区间预测','Tourism demand intervals'),t('预测区间校准与不确定性评估','Interval calibration and uncertainty')],
 [t('多尺度时空图学习','Multiscale spatiotemporal graph learning'),t('多目标优化与模型集成','Multi-objective optimization and ensembling'),t('异常数据修复与特征筛选','Outlier repair and feature selection')],
 [t('风电与光伏出力预测','Wind and solar power forecasting'),t('天然气价格与碳价建模','Natural gas and carbon price modeling'),t('环境规制与股权风险定价','Environmental regulation and equity risk pricing')]]
 const principle=t('研究理念','Research principles')
 return head(t('研究','Research'),t('研究方向','Research interests'),t('关注多源时空数据的质量、预测结果的可靠性，以及预测如何服务于实际决策。','Data quality, reliable forecasts and their use in real decisions.'))+toc(topics.map((a,i)=>sec('topic'+i,String(i+1).padStart(2,'0')+' · '+(short[i]||lang(a,1)),lang(a,1),`<p>${lang(a,3)}</p>${list(sub[i]||[])} `)).join('')+sec('principles',principle,t('面向真实问题，重视可复现性','Real-world problems and reproducible research'),`<p>${t('做一次负荷预测，先要说明站在什么时间、能看到哪些数据、需要提前多久做出判断。比较模型时，固定预测时点和测试区间，记录数据处理、参数选择与误差计算方法，让其他人可以复核每一个结果。','A load forecast needs a clearly defined forecast origin, available observations and lead time. We compare methods on identical test periods and document preprocessing, parameter selection and evaluation so each result can be checked.')}</p>`),[...topics.map((a,i)=>['topic'+i,short[i]||lang(a,1)]),['principles',principle]])
}
function grants(){
 const groups=[['hosted',t('主持','Lead'),t('主持项目','Projects led')],['participated',t('参与','Contributor'),t('参与项目','Contributing projects')]]
 return head(t('科研工作','Research activities'),t('科研项目','Research projects'),t('按主持和参与分类列出承担的科研项目。','Funded research projects grouped by role.'))+toc(groups.map(([id,s,n],i)=>sec(id,s,n,projects.filter(a=>a[5]===(i?'0':'1')).map(a=>`<article class="grant"><span class="role">${s}</span><div><h3>${lang(a,1)}</h3><p>${lang(a,3)} · ${a[0]}</p></div></article>`).join(''))).join(''),groups.map(([id,,n])=>[id,n]))
}
function publications(){
 const yrs=[...new Set(papers.map(a=>a[0]))].sort().reverse()
 const stats=[[papers.length,t('代表性论文','Selected papers')],[yrs.length?yrs.at(-1)+'–'+yrs[0]:'—',t('收录年份','Years covered')],[papers.filter(a=>['1','0','6'].includes(a[4])).length,t('第一或通讯作者','First or corresponding')],[new Set(papers.map(a=>a[2])).size,t('代表性期刊','Journals')]]
 return head(t('学术成果','Academic output'),t('代表性论文','Publications'),t('按发表年份排列，通讯作者以 * 标注。点击 DOI 可查看论文的正式出版页面。','Papers by year. An asterisk marks corresponding authorship. DOI links lead to the published articles.'))+`<div class="inner"><div class="stats">${stats.map(([v,s])=>`<div><b>${v}</b><span>${s}</span></div>`).join('')}</div><p class="note"><strong>${t('论文类别说明','Publication notes')}</strong>　${t('涵盖电力与可再生能源、旅游需求、环境与金融等方向。论文卡片标明本人署名身份，右侧配图概括研究主题。','The papers cover power systems, tourism, environmental issues and finance. Each entry notes my author role and illustrates the topic.')}</p><div class="actions filters">${['',...yrs].map(y=>`<button class="btn" data-year="${y}" aria-pressed="${!y}">${y||t('全部','All')}</button>`).join('')}</div><div class="papers">${papers.map(a=>paper(a,true)).join('')}</div></div>`
}
function teaching(){
 return head(t('人才培养','Education'),t('教学授课','Teaching'),t('从实际问题出发，学习如何提出假设、建立模型、求解并检验结果。','From real questions to assumptions, models, solutions and validation.'))+`<div class="inner">${sec('courses',t('讲授课程','Courses'),t('主要课程','Courses taught'),`<div class="courses">${cases.map((a,i)=>`<details ${!i?'open':''}><summary>${lang(a,1)}</summary><p>${lang(a,3)}</p>${a[5]?`<h3>${t('课堂讨论','Discussion')}</h3><p>${lang(a,5)}</p>`:''}</details>`).join('')}</div>`)}</div>`
}
function students(){
 const culture=t('团队文化','Group culture'),people=t('学生团队','Students'),competitions=t('学科竞赛','Competitions')
 const results=awards.filter(a=>a[3]==='1')
 return head(t('团队','Team'),t('学生与成果','Students and achievements'),t('学生培养、建模实践与学科竞赛成果。','Student training, modeling practice and competition results.'))+toc(
 sec('culture',culture,t('科研与实践协同成长','Growing through research and practice'),`<p>${t('从一个可以检验的问题开始。小组成员可以分别负责数据、模型和实验，再交换代码复核结果，共同完成报告。','Start with a testable question. Share the data, modeling and evaluation tasks, then exchange code to check results before writing together.')}</p><div class="note"><strong>${t('课题组论文投稿优先级','Publication preference')}</strong><p>${t('选刊时先看论文的问题和方法是否适合期刊的读者，再结合同行评议要求、数据共享政策和发表周期作出选择。','Choose a journal for its readership and fit with the research, then consider peer review, data policies and publication timelines.')}</p></div><p class="quote">${lang(info,4)}</p>`)+
 sec('people',t('学生','Students'),people,`<div class="pair"><article><h3>${t('硕士学生','Master’s students')}</h3><p>${t('围绕预测模型、优化算法和实际应用开展专题研究。','Research projects in forecasting, optimization and applications.')}</p></article><article><h3>${t('本科学生','Undergraduate students')}</h3><p>${t('从数学建模、数据分析与竞赛实践开始。','Start with mathematical modeling, data analysis and competitions.')}</p></article></div>`)+
 sec('competitions',t('指导成果','Supervision'),competitions,[...new Set(results.map(a=>a[0]))].map(y=>`<h3>${tag(y)}</h3>`+list(results.filter(a=>a[0]===y).map(a=>lang(a,1)))).join('')),
 [['culture',culture],['people',people],['competitions',competitions]])
}
function notes(){
 const methods=t('写作方法','Writing methods'),growth=t('科研与成长经验','Research and personal development')
 return head(t('学习与分享','Learning and sharing'),t('科研写作与经验学习','Research writing and experience'),t('整理科研写作方法、研究经验和学习笔记。','Methods, practical lessons and notes from research.'))+toc(sec('research-writing',t('科研写作','Research writing'),methods,writing.map(a=>`<h3>${lang(a)}</h3><p>${lang(a,2)}</p><p class="quote">${lang(a,4)}</p>`).join(''))+sec('learning-notes',t('经验学习','Lessons learned'),growth,`<p>${t('复现文献时，可以先选择一组最小实验。保存数据版本、训练与测试日期、随机种子和评价脚本。若结果不同，先核对时间对齐和评价口径，再逐项改变模型设置。','Start a replication with one small experiment. Keep the dataset version, split dates, random seeds and evaluation script. Check time alignment and metrics before changing model settings one at a time.')}</p>`),[['research-writing',methods],['learning-notes',growth]])
}
function join(){
 const steps=[[t('邮件联系','Email'),t('介绍学习背景，说明感兴趣的研究问题。','Introduce your background and the question you wish to explore.')],[t('提交材料','Materials'),t('可附个人简历、项目报告或代码链接。','You may include a CV, project report or code link.')],[t('交流与考核','Discussion'),t('讨论已有工作、研究方法和后续计划。正式考核以学校通知为准。','Discuss prior work and next steps. Official assessment follows university rules.')],[t('确定方向','Research plan'),t('录取后结合研究兴趣和可用数据，确定选题与阶段目标。','After admission, agree on a topic and milestones based on interests and available data.')]]
 return head(t('招生与实习','Admissions and internships'),t('加入我们','Join us'),t('欢迎对数学建模、机器学习和统计预测感兴趣的同学联系我。','Get in touch if you are interested in mathematical modeling, machine learning or forecasting.'))+`<div class="inner">
 <aside class="callout">${tag(t('当前名额','Open positions'))}<h2>${t('招收硕士研究生','Master’s admissions')}</h2><p>${lang(info)}</p><div class="actions">${go(email,t('发送邮件','Send email'),'btn')}${go(p[13],t('学院官网','School website'),'btn')}</div></aside>`+
 sec('mentoring',t('育人理念与职业规划','Mentoring and career planning'),t('为什么读书，为什么做科研','Why study and do research?'),`<p>${t('在一项预测任务中，你需要判断哪些信息可以使用，如何检验自己的假设，以及模型在什么情况下会失效。把这些问题说清楚，是做研究、读研深造和从事数据分析工作都需要的能力。','Which observations are available? How would you test an assumption? When might a model fail? Answering these questions is useful in academic research and in applied data science.')}</p><p>${lang(info,2)}</p>`)+
 sec('tracks',t('培养方向','Training tracks'),t('两类学生培养路径','Two training paths'),`<div class="pair">${[['Undergraduate',t('本科生科研实习','Undergraduate research'),[t('结合数学建模课程学习 Python 和数据处理','Learn Python and data preparation through modeling'),t('复现一个基准模型，分析预测误差','Reproduce a baseline and study its errors'),t('整理代码与实验报告','Document code and experiments')]],['Master',t('硕士研究生培养','Master’s research'),[t('阅读文献，确定可研究的问题','Review the literature and define a research question'),t('设计对比实验，检验模型的适用范围','Design comparative experiments and test model limitations'),t('撰写论文并报告研究结果','Write and present research findings')]]].map(([e,title,a])=>`<article>${tag(e)}<h3>${title}</h3>${list(a)}</article>`).join('')}</div>`)+
 sec('training',t('培养内容','Skills'),t('你将系统训练什么','What you will learn'),list([t('研究方向规划与文献检索','Research planning and literature search'),t('数据处理与编程实践','Data preparation and programming'),t('问题定义、数学建模与实验设计','Problem formulation, modeling and experimental design'),t('论文写作、修改与投稿','Academic writing, revision and submission'),t('学科竞赛与团队协作','Competitions and collaborative work')]))+
 sec('process',t('申请流程','Application process'),t('从联系到入组','From first contact to joining'),steps.map(([x,y],i)=>`<div class="step"><b>${i+1}</b><strong>${x}</strong><span>${y}</span></div>`).join(''))+
 sec('philosophy',t('指导理念','Supervision'),t('一起努力，也尊重每个人的节奏','Working together at an individual pace'),`<h3>${t('我的指导风格','My approach')}</h3><p>${t('把课题分解成可以逐步检验的小问题。讨论时，既关注结果，也关注选择这种方法的理由。','Break a project into questions that can be tested individually. Discuss results and the reasons behind methodological decisions.')}</p><h3>${t('对学生的支持与期望','Support and expectations')}</h3><p>${t('欢迎带着不理想的结果来讨论。保留完整的实验记录，说明已经尝试过的方法和仍有疑问的地方。','Unexpected results are worth discussing. Keep complete records and explain what you have tried and what remains uncertain.')}</p><div class="actions">${go(email,t('邮件联系','Contact me'),'btn blue')}${go(links('research'),t('研究方向','Research'),'btn')}</div>`)+`</div>`
}
const views={index:home,research,projects:grants,publications,teaching,students,writing:notes,recruitment:join}
if(!Object.hasOwn(views,key))key='index'
return {title:(key==='index'?'':lang(tabs[key])+' | ')+name,html:header()+`<main id="main">${views[key]()}</main>`+footer()}
}
function mount(){
 const root=document.querySelector('#app')
 const standalone=!!document.getElementById('inlineData')
 const asset=standalone?document.getElementById('inlineData').dataset.art:'landscape.jpg'
 let data=JSON.parse(document.getElementById('source').textContent),language=0,filter=''
 const saved=()=>{try{return localStorage.getItem('zhou-language')==='en'?1:0}catch{return 0}}
 language=saved()
 const aliases={home:'index',education:'index',awards:'index',service:'index',cv:'index',resume:'index',admin:'index'}
 function route(){
  const [id,part]=location.hash.slice(1).split('/')
  let key=standalone?id:document.body.dataset.page
  if(!standalone&&key==='index'&&['research','projects','publications','teaching','students','writing','recruitment'].includes(id)){
   location.replace(id+'.html');return
  }
  if(Object.hasOwn(aliases,key)||!key)key='index'
  const view=academicApp(data,key,language,standalone,asset)
  document.documentElement.lang=language?'en':'zh-CN'
  document.title=view.title;root.innerHTML=view.html;applyYear()
  const anchor=standalone?part:id
  if(anchor)document.getElementById(anchor)?.scrollIntoView()
 }
 function applyYear(){
  for(let x of document.querySelectorAll('[data-yr]'))x.hidden=!!filter&&filter!==x.dataset.yr
  for(let x of document.querySelectorAll('[data-year]'))x.setAttribute('aria-pressed',String(filter===x.dataset.year))
 }
 const dialog=document.querySelector('dialog')
 root.addEventListener('click',e=>{
  const n=e.target.closest('a,button');if(!n)return
  if(n.id==='menu'){n.setAttribute('aria-expanded',String(document.getElementById('nav').classList.toggle('open')));return}
  document.getElementById('nav').classList.remove('open')
  document.getElementById('menu').setAttribute('aria-expanded','false')
  if(n.hasAttribute('data-lang')){
   language=Number(n.dataset.lang);try{localStorage.setItem('zhou-language',language?'en':'zh')}catch{};route()
  }else if(n.hasAttribute('data-year')){filter=n.dataset.year;applyYear()}
  else if(n.id==='picture'){dialog.querySelector('img').src=asset;dialog.showModal()}
  else if(standalone&&n.tagName==='A'&&n.getAttribute('href')?.startsWith('#')&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){
   e.preventDefault()
   if(n.hash!==location.hash)location.hash=n.hash
   else if(n.hash.includes('/'))route()
   else window.scrollTo(0,0)
  }
 })
 dialog.onclick=()=>dialog.close()
 window.addEventListener('hashchange',()=>{filter='';if(standalone&&!location.hash.includes('/'))window.scrollTo(0,0);route()})
 route()
 if(!standalone&&location.protocol!=='file:')fetch('./profile.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error();return r.json()}).then(next=>{
   if(JSON.stringify(next)===JSON.stringify(data))return
   const old=data
   try{
    if(![12,13].every(i=>/^https:\/\//.test(next.profile[0][i])))return
    data=next;route()
   }catch{data=old;route()}
 }).catch(()=>{})
}
mount()
