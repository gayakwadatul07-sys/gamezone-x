import type { Metadata } from 'next';
import './globals.css';
import ServiceWorkerRegister from '@/components/ServiceWorkerRegister';
export const metadata: Metadata={title:'GAMEZONE X GLOBAL | Every Game. One World.',description:'Discover 25+ games, guides, esports resources and global gaming updates.',applicationName:'GAMEZONE X GLOBAL',manifest:'/manifest.webmanifest',keywords:['gaming','games','esports','game guides','BGMI','Minecraft','Valorant']};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><ServiceWorkerRegister/>{children}</body></html>;}
