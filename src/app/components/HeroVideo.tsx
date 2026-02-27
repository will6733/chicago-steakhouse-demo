import React from 'react';
import Link from 'next/link';

export default function HeroVideo() {
    return (
        <section className="relative w-full h-[92vh] min-h-[640px] flex items-center justify-center overflow-hidden bg-black">
            {/* Fallback & Video */}
            <div className="absolute inset-0 z-0">
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    poster="/images/hero-poster.jpg"
                    className="w-full h-full object-cover"
                >
                    <source src="/videos/kitchen.mp4" type="video/mp4" />
                </video>
            </div>

            {/* Overlays */}
            {/* 1) Black opacity overlay (~70%) */}
            <div className="absolute inset-0 z-0 bg-black/70" />

            {/* 2) Top-to-bottom gradient overlay */}
            <div className="absolute inset-0 z-0 bg-gradient-to-b from-black/80 via-transparent to-black/90" />

            {/* 3) Radial/vignette overlay for luxury feel */}
            <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]" />

            {/* 4) Subtle film grain (mix-blend-overlay) */}
            <div
                className="absolute inset-0 z-0 opacity-10 mix-blend-overlay pointer-events-none"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                }}
            />

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center justify-center w-full max-w-5xl px-6 mx-auto text-center mt-12 md:mt-20">
                <div className="flex flex-col items-center mb-6">
                    <h2 className="font-serif text-2xl md:text-4xl text-white tracking-widest uppercase mb-3 drop-shadow-md">
                        Bob&apos;s Steak and Chop
                    </h2>
                    <div className="w-12 h-px bg-forest mb-3"></div>
                    <p className="text-xs font-semibold tracking-[0.2em] text-white/80 uppercase">
                        San Antonio • Established Tradition
                    </p>
                </div>

                <h1 className="mb-6 font-serif text-5xl font-light tracking-tight text-white md:text-7xl lg:text-8xl drop-shadow-lg">
                    Prime cuts. <span className="block md:inline">Quiet confidence.</span>
                </h1>

                <p className="max-w-2xl mb-10 text-lg leading-relaxed text-white/90 md:text-xl drop-shadow-md font-sans">
                    A classic steakhouse experience — elevated service, exceptional wine, and a dining room built for the moments that matter.
                </p>

                <div className="flex flex-col items-center gap-4 mb-6 sm:flex-row sm:gap-6">
                    <a
                        href="https://www.opentable.com/bobs-steak-and-chop-house-san-antonio"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto px-8 py-4 text-sm font-medium tracking-wide text-white uppercase transition-all duration-300 bg-forest rounded-sm hover:bg-[#0e4e3b] focus:ring-2 focus:ring-forest focus:ring-offset-2 focus:ring-offset-black cursor-pointer"
                    >
                        Reserve a Table
                    </a>
                    <Link
                        href="#menu"
                        className="w-full sm:w-auto px-8 py-4 text-sm font-medium tracking-wide text-white uppercase transition-all duration-300 border border-white/30 rounded-sm bg-white/5 hover:bg-white/10 hover:border-white/50 backdrop-blur-sm focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black"
                    >
                        View Menu
                    </Link>
                </div>

                <p className="mb-16 text-sm text-white/70 font-sans tracking-wide">
                    Mon–Sat • 4:30pm–10:00pm
                </p>
            </div>

            {/* Micro-detail Grid at bottom */}
            <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black via-black/90 to-transparent pt-12 pb-8">
                <div className="z-20 grid max-w-6xl grid-cols-2 gap-y-6 gap-x-4 px-6 mx-auto md:grid-cols-4 md:gap-x-8 text-center divide-x-0 md:divide-x divide-white/10">
                    <div className="flex flex-col items-center px-4">
                        <span className="mb-1 text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase">Known for</span>
                        <span className="text-sm font-medium text-white/90">USDA Prime & classics</span>
                    </div>
                    <div className="flex flex-col items-center px-4">
                        <span className="mb-1 text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase">Wine</span>
                        <span className="text-sm font-medium text-white/90">Award-winning list</span>
                    </div>
                    <div className="flex flex-col items-center px-4">
                        <span className="mb-1 text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase">Events</span>
                        <span className="text-sm font-medium text-white/90">Private dining</span>
                    </div>
                    <div className="flex flex-col items-center px-4">
                        <span className="mb-1 text-[10px] font-bold tracking-[0.2em] text-white/50 uppercase">Vibe</span>
                        <span className="text-sm font-medium text-white/90">Dark, refined, timeless</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
