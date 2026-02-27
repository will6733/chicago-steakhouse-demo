import React from 'react';
import Link from 'next/link';
import { menuData, menuMeta } from '../data/menu';

export const metadata = {
    title: 'Menu | Bob\'s Steak & Chop House',
    description: 'View the complete, luxury menu for Bob\'s Steak & Chop House in San Antonio. Prime cuts, exceptional seafood, and award-winning wine.',
}

export default function MenuPage() {
    return (
        <main className="min-h-screen bg-[#0a0a0a] text-white selection:bg-forest selection:text-white pt-32 pb-24 px-6 md:px-12">
            <div className="w-full max-w-4xl mx-auto flex flex-col items-center">

                {/* Navigation / Back */}
                <div className="w-full flex justify-between items-center mb-16">
                    <Link
                        href="/"
                        className="text-xs uppercase tracking-widest text-white/50 hover:text-white transition-colors flex items-center gap-2"
                    >
                        &larr; Back to Home
                    </Link>
                    <a
                        href="https://www.opentable.com/bobs-steak-and-chop-house-san-antonio"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold tracking-widest text-forest uppercase hover:text-[#0e4e3b] transition-colors"
                    >
                        Reserve a Table
                    </a>
                </div>

                {/* Page Header */}
                <div className="text-center mb-24">
                    <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-white/50 uppercase">
                        {menuMeta.source}
                    </p>
                    <h1 className="mb-8 font-serif text-5xl md:text-7xl font-light tracking-tight text-white drop-shadow-lg">
                        Our Menu
                    </h1>
                    <div className="w-24 h-px bg-forest mx-auto mb-8 opacity-80"></div>
                    <p className="text-white/60 tracking-wide text-sm max-w-lg mx-auto leading-relaxed">
                        Every dish is crafted with quiet confidence. Explore our selection of USDA Prime steaks, fresh seafood, and signature sides.
                    </p>
                </div>

                {/* Menu Sections List */}
                <div className="w-full flex flex-col gap-24 md:gap-32 mb-32">
                    {menuData.map((section) => (
                        <section key={section.title} className="flex flex-col w-full">
                            {/* Section Header */}
                            <div className="mb-10 text-center md:text-left border-b border-white/10 pb-6">
                                <h2 className="font-serif text-3xl md:text-4xl tracking-wide text-white/95 mb-3">
                                    {section.title}
                                </h2>
                                {section.subtitle && (
                                    <p className="text-sm tracking-widest uppercase text-white/50 mb-4">
                                        {section.subtitle}
                                    </p>
                                )}
                                {section.note && (
                                    <p className="text-sm font-sans tracking-wide text-forest/90 italic">
                                        {section.note}
                                    </p>
                                )}
                            </div>

                            {/* Items List */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
                                {section.items.map((item) => (
                                    <article key={item.name} className="flex flex-col">
                                        <div className="flex justify-between items-baseline gap-4 border-b border-white/5 pb-2 mb-2">
                                            <h3 className="font-medium text-lg tracking-wide text-white/95">
                                                {item.name}
                                            </h3>
                                            {item.price && (
                                                <span className="text-forest font-mono text-base tracking-wide shrink-0">
                                                    {item.price}
                                                </span>
                                            )}
                                        </div>

                                        {item.description && (
                                            <p className="text-white/60 text-sm leading-relaxed mb-3">
                                                {item.description}
                                            </p>
                                        )}

                                        {item.note && (
                                            <p className="text-white/40 text-xs italic mb-3">
                                                {item.note}
                                            </p>
                                        )}

                                        {/* Render Variants (like different sizes) */}
                                        {item.variants && item.variants.length > 0 && (
                                            <ul className="flex flex-col gap-1 mt-1">
                                                {item.variants.map((variant, idx) => (
                                                    <li key={idx} className="flex justify-between items-center text-sm">
                                                        <span className="text-white/60">{variant.size}</span>
                                                        <span className="text-forest/90 font-mono tracking-wide">
                                                            {variant.price}
                                                        </span>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </article>
                                ))}
                            </div>
                        </section>
                    ))}
                </div>

                {/* Footer Meta & Back to top */}
                <div className="w-full flex flex-col items-center pt-16 border-t border-white/10">
                    <p className="text-xs text-white/40 font-sans tracking-wide text-center mb-2">
                        {menuMeta.disclaimer}
                    </p>
                    <p className="text-xs text-white/30 font-sans tracking-widest uppercase mb-12 text-center">
                        Updated {menuMeta.lastUpdated}
                    </p>

                    <Link
                        href="#"
                        className="text-[10px] uppercase tracking-[0.3em] font-medium text-white/40 hover:text-white transition-colors"
                    >
                        &uarr; Back to Top
                    </Link>
                </div>

            </div>
        </main>
    );
}
