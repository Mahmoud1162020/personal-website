import {renderToStaticMarkup} from 'react-dom/server'
import {work, fields, Pair, Project} from './work'
declare function require(id:string):any
const {writeFileSync,readFileSync}=require('node:fs')
// Invalidate cached assets when their contents change on GitHub Pages.
const asset = (path:string) => path + '?v=' + require('node:crypto').createHash('sha256').update(readFileSync(path)).digest('hex').slice(0,10)
const tech = readFileSync('assets/tech.svg','utf8').replace('<svg ','<svg style="position:absolute;width:0;height:0" aria-hidden="true" ')
const github='https://github.com/Mahmoud1162020'
const email='mahmoudalsaffar322@gmail.com'
const name:Pair=['Mahmood Muwaffaq','محمود موفق']
const title='Mahmood Muwaffaq — AI, Software & Industrial Automation'
const base='https://mahmoud1162020.github.io/personal-website/'
function t(en:string,ar:string){return <><span lang="en">{en}</span><span lang="ar">{ar}</span></>}
const paths={
  northeast:'M5 19 19 5M6 5h13v13',down:'M12 3v18m-7-7 7 7 7-7',up:'M12 21V3m-7 7 7-7 7 7',
  back:'M21 12H3m7-7-7 7 7 7',globe:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0M2.5 12h19M12 2.5c-5.5 4.5-5.5 14.5 0 19 5.5-4.5 5.5-14.5 0-19Z',
  menu:'M2 8h20M2 16h20',close:'M5 5l14 14M5 19 19 5',pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  git:'M9 22v-3.2c-3.8 1.2-3.8-2-5.6-2.6M15 22v-3.9a3.6 3.6 0 0 0-1-2.6c3.4-.4 7-1.6 7-7 0-1.45-.5-2.6-1.4-3.6.3-1 .2-2.2-.1-3.3-1.5 0-3 .9-4 1.6a13 13 0 0 0-7 0c-1-.7-2.5-1.6-4-1.6-.3 1.1-.4 2.3-.1 3.3A5.1 5.1 0 0 0 3 8.5c0 5.4 3.6 6.6 7 7a3.6 3.6 0 0 0-1 2.6v1',
  copy:'M8 8h13v13H8ZM16 5V3H3v13h2',plus:'M12 4v16M4 12h16'
}
function icon(key:keyof typeof paths){return <svg className={'ico '+key} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[key]}/></svg>}
function Header({home}:{home:boolean}){
  let root=home?'':'index.html'
  return <header><div className="wrap bar">
    <a className="brand" href={home?'#top':root}><img src={asset('assets/mm.svg')} alt="" width="48" height="32"/>{t(...name)}</a>
    <nav id="nav"><a href={root+'#projects'}>{t('Work','الأعمال')}</a><a href={root+'#expertise'}>{t('Expertise','الخبرات')}</a><a href={root+'#about'}>{t('About','نبذة عني')}</a><a className="mobile-contact" href="#contact">{t("Contact","اتصل بي")}</a></nav>
    <div className="actions"><button id="locale">{icon('globe')}{t('العربية','English')}</button><a className="btn dark" href="#contact">{t("Let’s talk","لنتحدث")}{icon('northeast')}</a>
    <button id="toggle" aria-expanded="false" aria-controls="nav">{icon('menu')}{icon('close')}<span className="sr">{t('Menu','القائمة')}</span></button></div>
  </div></header>
}
function Robot(){
 return <div className="drawing" dir="ltr" aria-hidden="true">
   <svg className="draft" viewBox="0 0 600 540" fill="none" stroke="currentColor">
    <g strokeWidth=".85"><circle cx="315" cy="266" r="224" strokeDasharray="4 6"/><circle cx="315" cy="266" r="190" opacity=".26"/>
    <path d="M25 266H580M315 4V520" strokeDasharray="7 9" opacity=".58"/>
    <ellipse cx="400" cy="473" rx="186" ry="33" strokeDasharray="5 5"/>
    <ellipse cx="400" cy="473" rx="163" ry="25" opacity=".52"/></g>
    <path strokeWidth="1.5" d="M66 63h14m-7-7v14m480 371h14m-7-7v14M40 400h14m-7-7v14M543 96h14m-7-7v14"/>
   </svg>
   <img className="robot" src="assets/arm.webp" alt="" fetchPriority="high" width="1254" height="1254"/>
   <svg className="labels" viewBox="0 0 600 540" fill="none">
     <path stroke="currentColor" d="M306 151 237 82H126M430 338l-96 68H211" strokeWidth="1.1"/>
     {[[306,151],[430,338]].map(([x,y])=><g key={x}><circle cx={x} cy={y} r="10" stroke="currentColor" opacity=".6"/><circle cx={x} cy={y} r="5" fill="currentColor" stroke="white" strokeWidth="2"/></g>)}
     <text x="126" y="72">MOTION CONTROL</text><text x="211" y="396">SERVO DRIVE</text>
   </svg>
 </div>
}
function Home(){return <>
 <section className="hero"><div className="wrap stage">
   <div className="intro">
    <div className="label">{t('Computer Engineer','مهندس حاسوب')}</div>
    <h1><span lang="en">Mahmood<br/>Muwaffaq<i>.</i></span><span lang="ar">محمود<br/>موفق<i>.</i></span></h1>
    <p>{t('I build custom AI agents for businesses, develop web, mobile and desktop apps, and automate industrial machinery.','أطوّر وكلاء ذكاء اصطناعي حسب احتياجات كل شركة، وأبني تطبيقات الويب والموبايل وسطح المكتب، وأعمل على أتمتة المكائن الصناعية.')}</p>
    <div className="buttons"><a href="#projects" className="btn blue">{t('View projects','تصفّح المشاريع')}{icon('down')}</a><a className="btn light" href={github}>{icon('git')}GitHub</a></div>
    <div className="location">{icon('pin')}{t('Mosul, Iraq','الموصل، العراق')}</div>
   </div><Robot/>
 </div></section>
 <div className="tools" id="Skills"><div className="wrap logos" dir="ltr">
 <div dangerouslySetInnerHTML={{__html:tech}} hidden/>
 {['React','TypeScript','Node.js','Python','Raspberry Pi','MongoDB'].map(n=><div key={n}><svg aria-hidden="true" viewBox="0 0 128 128"><use href={'#'+n.toLowerCase().replace(/[. ]/g,'')}/></svg>{n}</div>)}
 </div></div>
 <section id="projects" className="wrap block">
 <div className="label">{t('Portfolio','معرض الأعمال')}</div>
 <div className="section-head"><h2>{t('Selected work','مشاريع مختارة')}<i>.</i></h2>
 <div className="filters">{Object.entries({all:['All','الكل'] as Pair,...fields}).map(([k,v])=><button data-filter={k} key={k} aria-pressed={k==='all'}>{t(v[0],v[1])}</button>)}</div></div>
 <div className="grid">{work.map((p,i)=><a key={p.path} className="card" data-field={p.field} href={p.path+'.html'}>
   <div className="preview"><Visual p={p} small/><span className="index">{String(i+1).padStart(2,'0')}</span></div>
   <div className="card-title"><h3>{t(...p.title)}</h3>{icon('northeast')}</div>
   <p>{t(...p.description)}</p><Tags p={p}/></a>)}</div>
 </section>
 <Expertise/><About/></>}
function Tags({p}:{p:Project}){return <div className="tags">{p.stack.map(s=><bdi key={s}>{s}</bdi>)}</div>}
function Visual({p,small=false}:{p:Project,small?:boolean}){
 if(p.mark!==undefined)return <div className={'brand-panel mark'+p.mark}><div className="brand-window"><div className="window-top" dir="ltr"><span/><span/><span/></div><img loading={small?'lazy':'eager'} src={'assets/mark-'+p.mark+'.webp'} alt=""/></div></div>
 if(p.cover!==undefined)return <img src={'assets/cover-'+p.cover+'.webp'} loading={small?'lazy':'eager'} alt=""/>
 if(p.screen)return <div className={'screen '+p.path}>{[p.screen,...(p.path==='pharmacy'?p.extra||[]:[])].map(img=><img loading="lazy" key={img} src={'images/'+img} alt=""/>)}</div>
 return <video muted={small} playsInline preload="metadata" controls={!small} src={'images/'+p.video+'#t=0.5'}/>
}
const skills:[Pair,Pair][]=[
 [['Custom AI agents','وكلاء ذكاء اصطناعي حسب الطلب'],['I build AI agents for companies in any industry. I tailor each agent to your team’s tools, procedures and approval rules. For example, an agent can read invoices, enter the details into your ERP system and flag discrepancies for your team to review.','أطوّر وكلاء ذكاء اصطناعي للشركات في جميع القطاعات. أخصّص كل وكيل ليتوافق مع برامج شركتكم وإجراءات العمل وصلاحيات الموافقة. مثلاً، يمكن للوكيل قراءة الفواتير وإدخال بياناتها في نظام إدارة موارد الشركة وتنبيه فريقكم إلى أي اختلافات لمراجعتها.']],
 [['Industrial automation','الأتمتة الصناعية'],['I program PLCs, build HMI screens and synchronize drives, servos and encoders for production lines.','أبرمج المتحكمات وشاشات التشغيل وأنسّق عمل مغيرات السرعة والسيرفو والإنكودر على خطوط الإنتاج.']],
 [['Web & mobile development','تطوير الويب والموبايل'],['I build customer-facing apps and internal tools with React, React Native, Node.js and SQL or MongoDB databases.','أطوّر تطبيقات العملاء وأدوات إدارة الأعمال باستخدام رياكت ورياكت نيتف ونود وقواعد البيانات العلائقية أو مونغو دي بي.']],
 [['Industrial IoT','إنترنت الأشياء الصناعي'],['I connect field equipment to dashboards for remote monitoring and control using MQTT and Modbus.','أربط المعدات بلوحات المتابعة والمراقبة والتحكم عن بُعد باستخدام بروتوكولات MQTT وModbus.']],
 [['Machine vision','الرؤية الحاسوبية'],['I build camera systems that identify products, inspect dimensions and count items on moving conveyors.','أطوّر أنظمة كاميرات للتعرّف على المنتجات وفحص أبعادها وعدّ القطع على النواقل المتحركة.']],
 [['Embedded systems','الأنظمة المدمجة'],['I integrate Raspberry Pi and ESP32 boards with sensors, motors and custom software.','أدمج وحدات راسبيري باي وESP32 مع الحساسات والمحركات والبرمجيات المخصصة.']],
 [['CNC maintenance','صيانة مكائن CNC'],['I diagnose machine faults, repair feedback systems and upgrade motion controls on CNC equipment.','أشخّص أعطال المكائن وأُصلح أنظمة التغذية الراجعة وأحدّث أنظمة التحكم بالحركة في مكائن CNC.']]
]
function Expertise(){return <section id="expertise"><div className="wrap block split"><div><div className="label">{t('Services','الخدمات')}</div><h2>{t('Expertise','خبراتي')}<i>.</i></h2></div>
<div>{skills.map(([a,b],i)=><details key={i} open={!i}><summary><small>0{i+1}</small>{t(...a)}{icon('plus')}</summary><p>{t(...b)}</p></details>)}</div></div></section>}
function About(){return <section id="about" className="wrap block split"><div><div className="label">{t('About me','نبذة عني')}</div><h2>{t('My background','مسيرتي')}<i>.</i></h2></div>
<div className="bio"><p>{t('I’m Mahmood Muwaffaq, a computer engineer based in Mosul, Iraq. My work often starts with a machine and a question. How can an operator see what’s happening and control it more easily?','أنا محمود موفق، مهندس حاسوب من الموصل في العراق. غالباً ما يبدأ عملي أمام ماكينة بسؤال بسيط. كيف يمكن للمشغّل أن يفهم ما يحدث ويتحكم به بسهولة أكبر؟')}</p>
<p>{t('I work across electronics and software, from the signal leaving a sensor to the screen an operator uses. My projects include factory systems in Iraq and Türkiye and web applications for clients in France.','أعمل في الإلكترونيات والبرمجيات، من الإشارة التي يرسلها الحساس إلى الشاشة التي يستخدمها المشغّل. تشمل أعمالي أنظمة صناعية في العراق وتركيا وتطبيقات ويب لعملاء في فرنسا.')}</p>
<strong>{t('BSc in Computer Engineering · 2006','بكالوريوس هندسة الحاسوب · ٢٠٠٦')}</strong></div></section>}
function Case({p}:{p:Project}){
 let next=work[(work.indexOf(p)+1)%work.length]
 return <article className="wrap block study"><a className="back" href="index.html#projects">{icon('back')}{t('All projects','كل المشاريع')}</a>
 <div className="label">{t(...fields[p.field])}</div>
 <h1>{t(...p.title)}<i>.</i></h1><p className="lead">{t(...p.description)}</p><Tags p={p}/>
 <div className="casebody"><div><h2>{p.field==='web'?t('Website design','تصميم الموقع'):t('How it works','آلية العمل')}</h2><p>{t(...p.story)}</p>
 {p.url&&<a href={p.url} className="btn light">{t('Visit website','زيارة الموقع')}{icon('northeast')}</a>}
 {p.repo&&<a className="btn light" href={github+'/'+p.repo}>{icon('git')}{t('Source code','الكود المصدري')}</a>}</div>
 <div><figure><Visual p={p}/>{p.cover!==undefined&&<figcaption>{t('Illustrative rendering','صورة توضيحية')}</figcaption>}</figure>
 {p.cover!==undefined&&p.video&&<video controls playsInline preload="metadata" src={'images/'+p.video}/>}
 {p.extra&&p.path!=='pharmacy'&&p.extra.map(x=>x.endsWith('mp4')?<video key={x} controls playsInline preload="metadata" src={'images/'+x}/>:<img key={x} className="mobile-shot" src={'images/'+x} alt="Prixmap"/>)}</div></div>
 <a className="next" href={next.path+'.html'}>{t('Next project','المشروع التالي')} · {t(...next.title)}{icon('northeast')}</a></article>
}
function Footer(){return <footer id="contact"><div className="wrap block"><div className="label">{t('Contact','تواصل معي')}</div>
 <h2>{t('Let’s work together','لنعمل معاً')}<i>.</i></h2>
 <div className="mail"><a href={'mailto:'+email}>{email}{icon('northeast')}</a><button id="copy">{icon('copy')}<span className="sr">{t('Copy email','نسخ البريد الإلكتروني')}</span></button></div>
 <div role="status" id="status"></div>
 <div className="bottom"><span>© {t(...name)}</span><a href={github}>GitHub {icon('northeast')}</a><a href="https://www.linkedin.com/in/mahmood-albayadh-3a232620b">LinkedIn {icon('northeast')}</a><a href="#top">{t('Back to top','للأعلى')}{icon('up')}</a></div>
 </div></footer>}
function page(p?:Project,resume=false){
 const home=!p&&!resume, file=p?p.path+'.html':resume?'resume.html':'index.html'
 const heading=home?title:(p?p.title[0]:'About')+' — '+name[0]
 const desc=p?p.description[0]:'Computer engineer in Mosul, Iraq. Mahmood Muwaffaq builds custom AI agents for businesses, develops apps and automates industrial machinery.'
 const content=<html lang="en" dir="ltr"><head>
 <meta charSet="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/>
 <title>{heading}</title><meta name="description" content={desc}/><link rel="canonical" href={base+(home?'':file)}/>
 <meta property="og:title" content={heading}/><meta property="og:description" content={desc}/><meta property="og:image" content={base+'assets/'+(p?.cover!==undefined?'cover-'+p.cover+'.webp':'arm.webp')}/>
 <link rel="icon" href={asset('assets/mm.svg')}/><link rel="stylesheet" href={asset('portfolio.css')}/>
 <script src={asset('portfolio.js')} defer></script>
 </head><body id="top"><a className="skip" href="#main">{t('Skip to content','انتقل للمحتوى')}</a><Header home={home}/><main id="main">
 {p?<Case p={p}/>:resume?<><h1 className="sr">{t(...name)}</h1><About/><Expertise/></>:<Home/>}</main><Footer/></body></html>
 writeFileSync(file,'<!doctype html>\n'+renderToStaticMarkup(content)+'\n')
}
page()
page(undefined,true)
work.forEach(p=>page(p))
