import {ImageResponse} from "next/og";
export const size={width:1200,height:630};export const contentType="image/png";export const alt="Abirami K portfolio";
export default function OG(){return new ImageResponse(<div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",justifyContent:"center",padding:90,background:"#08090D",color:"#F5F5F7"}}><div style={{fontSize:110}}>Abirami K</div><div style={{fontSize:36,color:"#8055FF"}}>Data Analytics · Machine Learning · AI Applications</div></div>,size)}
