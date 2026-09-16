import type { Metadata } from 'next';
import { Manrope, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import './mobile.css';
const manrope=Manrope({subsets:['latin'],variable:'--font-manrope',display:'swap'});
const mono=IBM_Plex_Mono({subsets:['latin'],weight:['400','500'],variable:'--font-mono',display:'swap'});
const siteUrl=process.env.NEXT_PUBLIC_SITE_URL;
export const metadata:Metadata={metadataBase:new URL(siteUrl || 'http://localhost:3000'),...(siteUrl?{alternates:{canonical:'/'}}:{}),title:'João Magrini — AI Engineer & Full Stack Software Engineer',description:'Sites e landing pages para negócios, agentes de IA, automações e aplicações completas. Conheça os projetos de João Magrini, AI Engineer e Full Stack Software Engineer.',openGraph:{title:'João Magrini — Da ideia à produção.',description:'AI Engineering, agentes de IA, automações e produtos digitais.',locale:'pt_BR',type:'website'},twitter:{card:'summary_large_image'},robots:{index:true,follow:true}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="pt-BR"><body className={`${manrope.variable} ${mono.variable}`}>{children}</body></html>}
