'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // Linklerimiz (Ana Sayfadaki bölümlere ve İletişim sayfasına gider)
    const navLinks = [
        { name: 'Hakkımızda', href: '/#hakkimizda' },
        { name: 'Çekirdekler', href: '/#cekirdek-menu' },
        { name: 'İletişim', href: '/iletisim' },
    ];

    return (
        <header className="flex items-center justify-between px-6 md:px-12 py-5 bg-kivu text-kivu-cream sticky top-0 z-[100] shadow-xl rounded-b-[2rem]">

            {/* LOGO (Ana Sayfaya Gider) */}
            <Link href="/" className="text-3xl font-black tracking-tighter text-kivu-vibrant group">
                KIVU<span className="text-white group-hover:text-kivu-vibrant transition-colors">.</span>
            </Link>

            {/* --- MASAÜSTÜ MENÜ --- */}
            <nav className="hidden md:flex gap-10 items-center font-bold text-sm tracking-widest uppercase">
                {navLinks.map((link) => (
                    <Link
                        key={link.name}
                        href={link.href}
                        className="hover:text-kivu-vibrant transition-all duration-300 relative group"
                    >
                        {link.name}
                        <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-kivu-vibrant transition-all duration-300 group-hover:w-full"></span>
                    </Link>
                ))}

                {/* QR MENÜ BUTONU (Kesinlikle /menu sayfasına gider) */}
                <Link
                    href="/menu"
                    className="px-8 py-3 bg-kivu-vibrant text-white rounded-full hover:scale-105 active:scale-95 transition-all shadow-lg shadow-orange-900/30 font-black tracking-widest"
                >
                    QR MENÜ
                </Link>
            </nav>

            {/* --- MOBİL MENÜ AÇMA BUTONU --- */}
            <button
                className="md:hidden text-white p-2 hover:bg-white/10 rounded-xl transition-colors"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Menü"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"} />
                </svg>
            </button>

            {/* --- MOBİL NAVİGASYON (Açılır Panel) --- */}
            {isMobileMenuOpen && (
                <div className="absolute top-[100%] left-0 w-full bg-kivu p-8 flex flex-col gap-6 md:hidden shadow-2xl rounded-b-[2.5rem] border-t border-white/5">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="text-2xl font-black tracking-widest uppercase text-center py-2 hover:text-kivu-vibrant transition-colors"
                        >
                            {link.name}
                        </Link>
                    ))}

                    {/* MOBİL QR MENÜ BUTONU (Kesinlikle /menu sayfasına gider) */}
                    <Link
                        href="/menu"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="w-full py-5 bg-kivu-vibrant text-white text-center font-black rounded-2xl shadow-xl uppercase tracking-[0.2em]"
                    >
                        QR MENÜYÜ AÇ
                    </Link>
                </div>
            )}
        </header>
    );
}