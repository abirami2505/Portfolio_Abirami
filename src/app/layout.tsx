import type {Metadata} from "next";import localFont from "next/font/local";import "./globals.css";import {site} from "@/data/portfolio";
const body=localFont({src:"../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",variable:"--body"});
const display=localFont({src:"../../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2",variable:"--display"});
const title="Abirami K | Data Analytics, AI & Machine Learning Portfolio";
const description="Explore Abirami K's portfolio featuring projects in data analytics, artificial intelligence, machine learning, natural language processing, and application development.";
const og={title:"Abirami K — Personal Portfolio",description:"Exploring data, building intelligent systems, and creating practical technology solutions."};
export const metadata:Metadata={metadataBase:new URL(site.url),title,description,alternates:{canonical:"/"},openGraph:{...og,type:"website",url:site.url},twitter:{card:"summary_large_image",...og}};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en" className={`${body.variable} ${display.variable}`}><body>{children}</body></html>}
