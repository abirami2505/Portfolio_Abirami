import Image from "next/image";
import {Github,Linkedin,Mail,Phone,MapPin} from "lucide-react";
import {site,skills,projects,jobs,education,certifications,achievements,type Project} from "@/data/portfolio";
import {Nav,Motion,Particles,ContactForm,Cursor} from "@/components/client";
const ext={target:"_blank",rel:"noopener noreferrer"};
const Chips=({items}:{items:string[]})=><ul className="chips">{items.map(i=><li key={i}>{i}</li>)}</ul>;
const Head=({n,label,title,text}:{n:string;label:string;title:string;text?:string})=><div className="head" data-reveal><p className="eyebrow">{n} / {label}</p><h2>{title}</h2>{text&&<p className="muted">{text}</p>}</div>;
const Social=()=><div className="row"><a className="icon" href={site.github} {...ext} aria-label="GitHub"><Github/></a><a className="icon" href={site.linkedin} {...ext} aria-label="LinkedIn"><Linkedin/></a><a className="icon" href={`mailto:${site.email}`} aria-label="Email"><Mail/></a></div>;
function Card({p,i}:{p:Project;i:number}){return <article className={`project ${i<3?"feature":""}`} data-reveal>
 <div className="art" style={{"--c":p.art} as React.CSSProperties}>{p.image?<Image src={p.image} alt={`${p.name} screenshot`} unoptimized={p.image.endsWith(".svg")} fill sizes="(min-width:1024px) 50vw, 100vw"/>:<><svg viewBox="0 0 400 240" aria-hidden preserveAspectRatio="none">{[0,1,2,3,4,5].map(k=><path key={k} d={`M0 ${60+k*26} C ${90+i*20} ${k*18}, ${230-i*15} ${240-k*14}, 400 ${50+k*25+i*6}`}/>)}</svg><span>Project preview placeholder</span></>}</div>
 <div><p className="eyebrow">0{i+1} · {p.category}</p><h3>{p.title??p.name}</h3><p>{p.value}</p><ul className="points">{p.points.map(x=><li key={x}>{x}</li>)}</ul><Chips items={p.stack}/>
 <div className="row">{p.repo&&<a className="btn ghost" href={p.repo} {...ext}>View repository</a>}{p.demo&&<a className="btn" href={p.demo} {...ext}>Live demo</a>}</div></div></article>}
export default function Page(){
 const ld={"@context":"https://schema.org","@type":"Person",name:site.name,email:site.email,telephone:site.phone,url:site.url,sameAs:[site.github,site.linkedin]};
 return <><a href="#main" className="skip">Skip to main content</a><Nav/><Motion/><Cursor/>
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(ld)}}/>
 <main id="main">
 <section id="home" className="hero"><Particles/><div className="wrap herostack">
  <h1 className="name" data-hero>Abirami K</h1>
  <p className="sub" data-hero>B.Tech Artificial Intelligence and Data Science</p>
  {site.photo&&<div className="hphoto" data-hero><Image src={site.photo} alt="Abirami K" width={320} height={389} priority/></div>}
  <p className="tag" data-hero>Building intelligent solutions through data, AI, and technology.</p>
  <div className="row mid" data-hero><a className="btn" href="#projects">Explore Projects</a>{site.resume&&<a className="btn ghost" href={site.resume} download>Download Resume</a>}</div>
  <div className="row mid" data-hero><span className="muted">Follow me!!</span><Social/></div></div></section>
 <section id="about" className="wrap split about"><div><Head n="01" label="About me" title="Curiosity drives what I build."/>{site.photo?<Image src={site.photo} alt="Abirami K" width={240} height={240} className="photo"/>:<div className="mono" aria-hidden>AK</div>}</div>
  <div data-reveal><p>I enjoy discovering patterns in data and turning ideas into practical solutions. My journey in Artificial Intelligence and Data Science has shaped my interest in analytical thinking, problem-solving, and building technology-driven applications.</p>
  <p>I enjoy experimenting with machine learning and treat every project as a chance to learn and solve real-world problems.</p>
  <Chips items={["Data Analytics","Artificial Intelligence","Application Development"]}/></div></section>
 <section id="skills" className="wrap"><Head n="02" label="Technical toolkit" title="Technical skills." text="A growing technical toolkit for exploring data, developing intelligent systems, and building practical applications."/>
  <div className="grid3">{skills.map(([g,s])=><div key={g} className="rule" data-reveal><h3>{g}</h3><Chips items={s}/></div>)}</div></section>
 <section id="projects" className="wrap"><Head n="03" label="Selected work" title="Ideas turned into applications." text="A collection of projects exploring artificial intelligence, machine learning, data-driven problem-solving, and application development."/>
  {projects.slice(0,3).map((p,i)=><Card key={p.name} p={p} i={i}/>)}<div className="grid2">{projects.slice(3).map((p,i)=><Card key={p.name} p={p} i={i+3}/>)}</div></section>
 <section id="experience" className="wrap"><Head n="04" label="Experience" title="Learning through real-world work." text="Practical experience across application development, interface design, and data analysis."/>
  <ol className="timeline">{jobs.map(j=><li key={j.org} data-reveal><p className="muted">{j.dates}</p><h3>{j.role}</h3><p>{j.org}</p><ul className="points">{j.points.map(x=><li key={x}>{x}</li>)}</ul><Chips items={j.tech}/>{j.cert&&<a href={j.cert} {...ext}>View certificate</a>}</li>)}</ol></section>
 <section id="education" className="wrap"><Head n="05" label="Education" title="The foundation behind my work."/>
  {education.map(([d,s,y,r])=><div key={d} className="rule" data-reveal><h3>{d}</h3><p>{s}</p><p className="muted">{y} · {r}</p></div>)}</section>
 <section id="achievements" className="wrap"><Head n="06" label="Recognition" title="Learning, building, and challenging myself."/>
  <div className="split"><div><h3>Certifications</h3>{certifications.map(([c,by,f])=><div key={c} className="rule" data-reveal><p>{c}</p>{by&&<p className="muted">{by}</p>}{f&&<a href={f} {...ext}>View certificate</a>}</div>)}</div>
  <div><h3>Achievements</h3>{achievements.map(([t,p,d],i)=><div key={t} className={`rule ${i?"":"award"}`} data-reveal><h3>{t}</h3><p>{p}</p><p className="muted">{d}</p></div>)}</div></div></section>
 <section id="contact" className="contact"><div className="wrap" data-reveal><div className="center"><h2>Get in Touch</h2><p className="lead muted"><strong className="collab">Let&apos;s collaborate!!</strong> I am always open to discussing exciting projects and new opportunities.</p></div>
  <div className="split cgrid"><div><ul className="info"><li><Mail/><a href={`mailto:${site.email}`}>{site.email}</a></li><li><Phone/><a href="tel:+917358468006">{site.phone}</a></li><li><MapPin/><span>{site.location}</span></li></ul><Social/></div>
  <ContactForm email={site.email}/></div></div></section>
 </main>
 <footer className="wrap foot"><strong>Abirami K.</strong><p className="muted">Designed with curiosity. Built with purpose.</p><Social/><a href="#home">Back to Top</a><small className="muted">© {new Date().getFullYear()} Abirami K</small></footer></>}
