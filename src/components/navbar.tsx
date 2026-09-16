'use client';
import { useEffect, useRef, useState } from 'react';
import { profile } from '@/data/portfolio';
const links = [['Projetos','projetos'],['Experiência','experiencia'],['Stack','stack'],['Sobre','sobre'],['Contato','contato']];
export function Navbar() {
 const [open,setOpen] = useState(false); const [scrolled,setScrolled] = useState(false); const toggle = useRef<HTMLButtonElement>(null);
 useEffect(()=>{const scroll=()=>setScrolled(window.scrollY>24);scroll();window.addEventListener('scroll',scroll,{passive:true});return()=>window.removeEventListener('scroll',scroll)},[]);
 return <header className={`header ${scrolled?'scrolled':''}`} onKeyDown={e=>{if(e.key==='Escape'){setOpen(false);toggle.current?.focus()}}}><div className="container navbar"><a href="#inicio" className="signature" aria-label="João Magrini — início"><span className="monogram">jm<span>↗</span></span>João Magrini<span className="signature-dot">.</span></a><button ref={toggle} className="menu-toggle" aria-expanded={open} aria-controls="navigation" onClick={()=>setOpen(!open)}>{open?'Fechar −':'Menu +'}</button><nav id="navigation" aria-label="Navegação principal" className={open?'nav-links is-open':'nav-links'}>{links.map(([name,id])=><a key={id} href={`#${id}`} onClick={()=>setOpen(false)}>{name}</a>)}</nav><a className="nav-contact" href={profile.whatsapp} target="_blank" rel="noreferrer">Falar comigo <span>↗</span></a></div></header>
}
