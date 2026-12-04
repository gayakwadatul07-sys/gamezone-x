'use client';
import { useEffect, useState } from 'react';
type Item = { title: string; link: string; date: string; source: string };
const endpoint = process.env.NEXT_PUBLIC_RSS_PROXY_URL;
export default function LiveNews() {
 const [items,setItems]=useState<Item[]>([]); const [state,setState]=useState<'loading'|'ready'|'empty'|'error'>('loading');
 useEffect(()=>{ if(!endpoint){setState('empty');return;} let alive=true; fetch(endpoint,{headers:{accept:'application/json'}}).then(r=>{if(!r.ok)throw new Error('Feed request failed');return r.json();}).then(data=>{if(!alive)return;const rows=Array.isArray(data.items)?data.items:[];setItems(rows);setState(rows.length?'ready':'empty');}).catch(()=>alive&&setState('error')); return()=>{alive=false;}; },[]);
 if(!endpoint) return <div className="panel"><span className="tag">LIVE RSS SETUP</span><h3>Connect the free RSS feed worker</h3><p>Deploy the included <code>functions/rss-proxy.js</code> Cloudflare Worker, then set <code>NEXT_PUBLIC_RSS_PROXY_URL</code> to its HTTPS <code>/news</code> endpoint and rebuild the site.</p><a href="https://www.gamesindustry.biz/" target="_blank" rel="noreferrer">GamesIndustry.biz ↗</a><br/><a href="https://www.pcgamer.com/" target="_blank" rel="noreferrer">PC Gamer ↗</a></div>;
 return <div className="featureGrid">{state==='loading'&&<p className="panel">Loading gaming headlines…</p>}{state==='error'&&<p className="panel">News feed is temporarily unavailable. Try again later.</p>}{state==='empty'&&<p className="panel">No headlines are available right now.</p>}{items.map((item,i)=><article className="panel" key={item.link||i}><span className="tag">{item.source}</span><h3>{item.title}</h3><p>{item.date ? new Date(item.date).toLocaleString() : 'Latest update'}</p><a href={item.link} target="_blank" rel="noreferrer">Read original story ↗</a></article>)}</div>;
}
