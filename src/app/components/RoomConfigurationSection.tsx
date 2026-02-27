"use client";

import React, { useState } from 'react';

const ROOM_DIAGRAMS = [
    {
        name: "Mexico Room",
        url: "https://symphony.cdn.tambourine.com/bobs-steak-chop-house/media/mexico-room-1-653bdb8fea788.webp"
    },
    {
        name: "Golf Room",
        url: "https://symphony.cdn.tambourine.com/bobs-steak-chop-house/media/golf-room-1-653bdb8236af1.webp"
    },
    {
        name: "Capitol Room",
        url: "https://symphony.cdn.tambourine.com/bobs-steak-chop-house/media/capitol-room-1-653bdb65f06b0.webp"
    }
];

export default function RoomConfigurationSection() {
    const [currentIndex, setCurrentIndex] = useState(0);

    const handlePrev = () => {
        setCurrentIndex((prev) => (prev === 0 ? ROOM_DIAGRAMS.length - 1 : prev - 1));
    };

    const handleNext = () => {
        setCurrentIndex((prev) => (prev === ROOM_DIAGRAMS.length - 1 ? 0 : prev + 1));
    };

    return (
        <section className="py-24 md:py-32 px-6 bg-[#0c0c0c] text-white border-t border-white/5 selection:bg-forest selection:text-white">
            <div className="w-full max-w-6xl mx-auto flex flex-col items-center">
                <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-white/50 uppercase text-center">
                    Private Dining
                </p>
                <h2 className="mb-6 font-serif text-3xl font-light tracking-tight text-white md:text-5xl drop-shadow-lg text-center">
                    Room Configuration
                </h2>
                <div className="w-16 h-px bg-forest mb-12 opacity-80"></div>

                {/* Primary Floor Plan Layout */}
                <div className="w-full mb-16 relative flex flex-col items-center">
                    <h3 className="font-serif text-xl tracking-wide text-white/95 mb-6">
                        Floor Plan Layout
                    </h3>
                    <div className="relative w-full max-w-4xl aspect-[16/9] md:aspect-[21/9] bg-zinc-900 border border-white/10 rounded-sm overflow-hidden shadow-2xl flex items-center justify-center group">
                        <div className="absolute inset-0 z-0 opacity-[0.05] mix-blend-overlay pointer-events-none"
                            style={{
                                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                            }}
                        />

                        {/* Fallback Warning */}
                        <div className="absolute z-10 text-center px-6 text-white/40 flex flex-col items-center">
                            <svg className="w-8 h-8 mb-3 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                            <span className="text-sm font-sans tracking-wide mt-2">
                                Add floor plan JPEG at public/images/floorplan-san-antonio.jpg
                            </span>
                        </div>

                        {/* Actual Image */}
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src="/images/floorplan-san-antonio.jpg"
                            alt="Floor Plan Layout"
                            className="object-cover md:object-contain w-full h-full relative z-20"
                            onError={(e) => {
                                (e.target as HTMLImageElement).style.display = 'none';
                            }}
                        />
                    </div>
                </div>

                {/* Room Diagrams Carousel */}
                <div className="w-full flex flex-col items-center">
                    <h3 className="font-serif text-xl tracking-wide text-white/95 mb-6">
                        Individual Room Diagrams
                    </h3>

                    <div className="relative w-full max-w-3xl aspect-[4/3] md:aspect-[16/9] bg-zinc-900 border border-white/10 rounded-sm overflow-hidden shadow-2xl flex items-center justify-center group">
                        <div className="absolute inset-0 z-0 opacity-[0.05] mix-blend-overlay pointer-events-none"
                            style={{
                                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                            }}
                        />

                        {/* Image */}
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={ROOM_DIAGRAMS[currentIndex].url}
                            alt={ROOM_DIAGRAMS[currentIndex].name}
                            className="object-contain w-full h-full p-4 relative z-20 transition-opacity duration-300"
                        />

                        {/* Prev/Next Overlays */}
                        <button
                            onClick={handlePrev}
                            className="absolute left-4 top-1/2 -translate-y-1/2 z-30 bg-black/50 hover:bg-forest/80 text-white w-10 h-10 flex items-center justify-center rounded-sm backdrop-blur-sm transition-colors border border-white/10"
                            aria-label="Previous room diagram"
                        >
                            &larr;
                        </button>

                        <button
                            onClick={handleNext}
                            className="absolute right-4 top-1/2 -translate-y-1/2 z-30 bg-black/50 hover:bg-forest/80 text-white w-10 h-10 flex items-center justify-center rounded-sm backdrop-blur-sm transition-colors border border-white/10"
                            aria-label="Next room diagram"
                        >
                            &rarr;
                        </button>
                    </div>

                    {/* Captions and Dots */}
                    <div className="mt-6 flex flex-col items-center">
                        <p className="font-serif text-lg text-white/90 mb-4 tracking-wide">
                            {ROOM_DIAGRAMS[currentIndex].name}
                        </p>

                        <div className="flex gap-3">
                            {ROOM_DIAGRAMS.map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setCurrentIndex(idx)}
                                    className={`w-2 h-2 rounded-full transition-all duration-300 ${idx === currentIndex
                                            ? 'bg-forest scale-125'
                                            : 'bg-white/20 hover:bg-white/40'
                                        }`}
                                    aria-label={`Go to ${ROOM_DIAGRAMS[idx].name}`}
                                />
                            ))}
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
