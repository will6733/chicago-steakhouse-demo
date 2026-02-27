import React from 'react';
import Link from 'next/link';
import { menuData, menuMeta } from '../data/menu';

export default function MenuPreview() {
    // Grab up to 4 categories for the preview
    const previewCategories = menuData.slice(0, 4);

    return (
        <section id="menu" className="py-24 md:py-32 px-6 flex flex-col items-center justify-center bg-[#0a0a0a] border-t border-white/5 text-white">
            <div className="w-full max-w-6xl mx-auto flex flex-col items-center">

                {/* Header */}
                <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-white/50 uppercase">
                    Curated Offerings
                </p>
                <h2 className="mb-6 font-serif text-3xl font-light tracking-tight text-white md:text-5xl drop-shadow-lg text-center">
                    A preview of our menu.
                </h2>
                <div className="w-16 h-px bg-forest mb-12 opacity-80"></div>

                {/* Grid Preview */}
                <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-x-12 md:gap-y-16 mb-16">
                    {previewCategories.map((category) => (
                        <div key={category.title} className="flex flex-col">
                            <h3 className="font-serif text-xl md:text-2xl mb-4 pb-2 border-b border-white/10 text-white/90">
                                {category.title}
                            </h3>

                            <ul className="flex flex-col gap-5">
                                {category.items.slice(0, 3).map((item) => (
                                    <li key={item.name} className="flex flex-col">
                                        <div className="flex justify-between items-baseline gap-4">
                                            <span className="font-medium text-white/90 tracking-wide text-sm md:text-base">
                                                {item.name}
                                            </span>
                                            {item.price ? (
                                                <span className="text-forest/80 font-mono text-sm shrink-0">
                                                    {item.price}
                                                </span>
                                            ) : (
                                                item.variants && item.variants.length > 0 && (
                                                    <span className="text-forest/80 font-mono text-sm shrink-0">
                                                        from {item.variants[0].price}
                                                    </span>
                                                )
                                            )}
                                        </div>

                                        {item.description && (
                                            <span className="text-white/50 text-xs mt-1 leading-relaxed">
                                                {item.description}
                                            </span>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Action & Footer */}
                <div className="flex flex-col items-center">
                    <Link
                        href="/menu"
                        className="px-8 py-4 text-sm font-medium tracking-wide text-white uppercase transition-all duration-300 border border-white/20 rounded-sm bg-transparent hover:bg-white/5 hover:border-white/50 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black mb-6"
                    >
                        View Full Menu
                    </Link>
                    <p className="text-xs text-white/40 font-sans text-center">
                        {menuMeta.disclaimer} • Updated {menuMeta.lastUpdated}
                    </p>
                </div>

            </div>
        </section>
    );
}
