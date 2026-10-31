import Link from 'next/link';
import {monsieurLaDoulaise} from '@/app/ui/fonts';

export default function Navbar() {
    return (
        <header
            className="fixed top-0 left-0 right-0 h-12 bg-black border-b border-white/20 z-50 flex items-center px-4">
            <div className="flex items-center justify-between w-full max-w-7xl mx-auto">{}
                <Link href="/" className={`${monsieurLaDoulaise.className} text-white text-2xl tracking-wide`}>
                    Coffee Tier List
                </Link>
                {}
                <nav className="flex items-center gap-4 text-sm text-neutral-400">
                    <a
                        href="https://github.com/Nik974/coffee-tier-list"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub repository"
                        className="p-2 -mr-2 opacity-60 hover:opacity-100 transition-opacity"
                    >
                        <img src="/git.svg" alt="" className="size-5 shrink-0 invert" />
                    </a>
                </nav>
            </div>
        </header>
    );
}