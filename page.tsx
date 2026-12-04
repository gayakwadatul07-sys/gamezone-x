import Link from 'next/link';
import { notFound } from 'next/navigation';
import { GAMES } from '@/data/gamesData';
export function generateStaticParams(){return GAMES.map(game=>({slug:game.slug}));}
export default async function GamePage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params; const game=GAMES.find(g=>g.slug===slug); if(!game) notFound();
 return <main className="gamePage"><Link href="/">← Back to GAMEZONE X GLOBAL</Link><article className="detailCard"><span className="tag">{game.genre} • {game.platform}</span><h1>{game.title}</h1><p>{game.summary}</p><section className="panel"><span className="tag">GAME GUIDE</span><h2>{game.guideTitle}</h2><p>{game.guideTip}</p></section><p className="disclaimer">Guide content is general information. Check official game resources for current details.</p></article></main>;
}
