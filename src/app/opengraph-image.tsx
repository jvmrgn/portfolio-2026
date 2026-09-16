import { ImageResponse } from 'next/og';
export const alt='João Magrini — AI Engineer & Full Stack Software Engineer';
export const size={width:1200,height:630};
export const contentType='image/png';
export default function Image(){return new ImageResponse(<div style={{display:'flex',flexDirection:'column',justifyContent:'space-between',width:'100%',height:'100%',padding:70,background:'#f8f9f5',color:'#222c23',fontFamily:'sans-serif'}}><div style={{display:'flex',fontSize:26}}>João Magrini <span style={{color:'#327c3b',marginLeft:10}}>↗</span></div><div style={{fontSize:76,letterSpacing:-4,lineHeight:1.1,display:'flex',flexDirection:'column'}}><span>Eu transformo ideias</span><span>em produtos que funcionam.</span></div><div style={{display:'flex',fontSize:22,color:'#657759'}}>AI ENGINEERING · FULL STACK · SAAS & AUTOMATION</div></div>,size)}
