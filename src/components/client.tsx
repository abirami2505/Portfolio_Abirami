"use client";
import {useEffect,useRef,useState} from "react";
import gsap from "gsap";import {ScrollTrigger} from "gsap/ScrollTrigger";import Lenis from "lenis";
import {Menu,X} from "lucide-react";
const links=["home","about","skills","projects","experience","contact"];
export function Nav(){
 const [open,setOpen]=useState(false),[solid,setSolid]=useState(false),[active,setActive]=useState("home");
 useEffect(()=>{const s=()=>{setSolid(scrollY>24);let a="home";links.forEach(id=>{const e=document.getElementById(id);if(e&&e.getBoundingClientRect().top<innerHeight*.4)a=id});setActive(a)};
  const k=(e:KeyboardEvent)=>e.key==="Escape"&&setOpen(false);s();addEventListener("scroll",s,{passive:true});addEventListener("keydown",k);
  return()=>{removeEventListener("scroll",s);removeEventListener("keydown",k)}},[]);
 return <header className={`nav ${solid||open?"solid":""}`}><nav aria-label="Main" className="wrap bar">
  <a href="#home" className="mark">AK</a>
  <ul id="menu">{links.map(l=><li key={l}><a href={`#${l}`} aria-current={active===l?"true":undefined} className={l==="contact"?"btn":""} onClick={()=>setOpen(false)}>{l[0].toUpperCase()+l.slice(1)}</a></li>)}</ul>
 </nav></header>}
export function Motion(){
 useEffect(()=>{gsap.registerPlugin(ScrollTrigger);const mm=gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)",()=>{
   gsap.from("[data-hero]",{opacity:0,y:20,filter:"blur(6px)",duration:.8,stagger:.12,ease:"power3.out",clearProps:"all"});
   gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach(el=>gsap.from(el,{opacity:0,y:20,duration:.7,ease:"power3.out",scrollTrigger:{trigger:el,start:"top 90%",once:true}}));
  });
  mm.add("(prefers-reduced-motion: no-preference) and (pointer: fine)",()=>{
   const l=new Lenis({anchors:{offset:-80}});l.on("scroll",ScrollTrigger.update);
   const t=(s:number)=>l.raf(s*1000);gsap.ticker.add(t);
   return()=>{gsap.ticker.remove(t);l.destroy()}});
  return()=>mm.revert()},[]);
 return null}
export function Particles(){
 const ref=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{const c=ref.current!,x=c.getContext("2d");if(!x||matchMedia("(prefers-reduced-motion: reduce)").matches||(navigator.hardwareConcurrency||8)<4)return;
  let w=0,h=0,id=0,seen=true;const size=()=>{const d=Math.min(devicePixelRatio,1.5);w=c.clientWidth;h=c.clientHeight;c.width=w*d;c.height=h*d;x.setTransform(d,0,0,d,0,0)};size();
  const pts=Array.from({length:innerWidth<640?70:170},(_,i)=>({u:Math.random(),o:Math.random()-.5,s:.000008+Math.random()*.000018,b:i%3}));
  const draw=(t:number)=>{x.clearRect(0,0,w,h);const prev:number[][]=[[],[],[]];
   pts.slice().sort((a,b)=>((a.u+t*a.s)%1)-((b.u+t*b.s)%1)).forEach(p=>{const u=(p.u+t*p.s)%1,px=u*w;
    // three waves hug the edges, leaving the centre readable
    const py=h*[.14,.82,.93][p.b]+Math.sin(u*7+t*.00025+p.b*2)*h*.08+p.o*h*.14;
    const col=["128,85,255","66,123,255","255,107,129"][p.b];const q=prev[p.b];
    if(q.length&&Math.hypot(px-q[0],py-q[1])<110){x.strokeStyle=`rgba(${col},.18)`;x.beginPath();x.moveTo(q[0],q[1]);x.lineTo(px,py);x.stroke()}
    x.fillStyle=`rgba(${col},${.45+Math.abs(p.o)})`;x.beginPath();x.arc(px,py,1+Math.abs(p.o)*2.5,0,7);x.fill();prev[p.b]=[px,py]});
   id=seen&&!document.hidden?requestAnimationFrame(draw):0};
  const go=()=>{if(!id&&seen&&!document.hidden)id=requestAnimationFrame(draw)};
  const io=new IntersectionObserver(([e])=>{seen=e.isIntersecting;go()});io.observe(c);
  addEventListener("resize",size);document.addEventListener("visibilitychange",go);go();
  return()=>{cancelAnimationFrame(id);io.disconnect();removeEventListener("resize",size);document.removeEventListener("visibilitychange",go)}},[]);
 return <canvas ref={ref} aria-hidden className="canvas"/>}
export function CopyEmail({email}:{email:string}){
 const [msg,set]=useState("");
 return <><button className="btn ghost" onClick={async()=>{try{await navigator.clipboard.writeText(email);set("Email copied")}catch{set(`Couldn’t copy. Email: ${email}`)}}}>Copy email</button><span aria-live="polite" className="muted">{msg}</span></>}

export function Cursor(){
 useEffect(()=>{if(!matchMedia("(pointer: fine)").matches)return;
  const el=document.createElement("div");el.className="cur";el.style.opacity="0";document.body.appendChild(el);document.documentElement.classList.add("nocur");
  const mv=(e:MouseEvent)=>{el.style.opacity="1";el.style.transform=`translate(${e.clientX}px,${e.clientY}px) translate(-50%,-50%)`;el.classList.toggle("big",!!(e.target as HTMLElement).closest?.("a,button,input,textarea,.project,.rule"))};
  const dn=(e:MouseEvent)=>{el.classList.add("press");const r=document.createElement("span");r.className="ripple";r.style.left=e.clientX+"px";r.style.top=e.clientY+"px";document.body.appendChild(r);r.onanimationend=()=>r.remove()};
  const up=()=>el.classList.remove("press");
  addEventListener("mousemove",mv);addEventListener("mousedown",dn);addEventListener("mouseup",up);
  return()=>{removeEventListener("mousemove",mv);removeEventListener("mousedown",dn);removeEventListener("mouseup",up);el.remove();document.documentElement.classList.remove("nocur")}},[]);
 return null}
export function ContactForm({email}:{email:string}){
 const [f,set]=useState({name:"",mail:"",msg:""});
 const on=(k:string)=>(e:React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement>)=>set({...f,[k]:e.target.value});
 return <form className="form" onSubmit={e=>{e.preventDefault();location.href=`mailto:${email}?subject=${encodeURIComponent("Portfolio Enquiry from "+f.name)}&body=${encodeURIComponent(`${f.msg}\n\nName: ${f.name}\nEmail: ${f.mail}`)}`}}>
  <label>Name<input required value={f.name} onChange={on("name")} placeholder="Your name" autoComplete="name"/></label>
  <label>Mail id<input required type="email" value={f.mail} onChange={on("mail")} placeholder="you@example.com" autoComplete="email"/></label>
  <label>Message<textarea required rows={5} value={f.msg} onChange={on("msg")} placeholder="Write your message here"/></label>
  <button className="btn" type="submit">Send Message</button><p className="muted small">Opens your email app with the message ready to send.</p></form>}
