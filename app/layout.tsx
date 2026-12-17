import type { Metadata } from 'next';
import Link from 'next/link';
import ScrollControls from './scroll-controls';
import './globals.css';
import './scroll-controls.css';
import './theme.css';
import './responsive-width.css';
export const metadata: Metadata = {title:{default:'Yoon Portfolio | Systems & Data',template:'%s | Yoon Portfolio'},description:'Financial systems engineering, data platforms and technical research.'};
export default function RootLayout({children}:{children:React.ReactNode}){
return <html lang="ko"><body><header className="site-header"><div className="shell nav"><Link href="/" className="brand"><span>Yoon<span className="brand-sub"> Portfolio</span></span></Link><nav aria-label="Main navigation"><Link href="/#experience">Experience</Link><Link href="/#research">Research & Labs</Link><Link href="/board">Board</Link><Link href="/#about">About</Link></nav></div></header><ScrollControls/>{children}<footer><div className="shell footer-inner"><span>Yoon Portfolio © 2026</span><span>Designing Data Platforms. Delivering Business Value.</span></div></footer></body></html>;
}