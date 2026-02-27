import React from 'react';
import Link from 'next/link';

export default function LocationSection() {
    return (
        <section className="py-24 md:py-32 px-6 bg-[#080808] text-white border-t border-white/5 selection:bg-forest selection:text-white">
            <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row gap-12 lg:gap-16 items-center">

                {/* Left Side: Contact Details */}
                <div className="w-full md:w-[40%] flex flex-col items-start text-left">
                    <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-white/50 uppercase">
                        Visit Us
                    </p>
                    <h2 className="mb-6 font-serif text-3xl font-light tracking-tight text-white md:text-5xl drop-shadow-lg">
                        Location
                    </h2>
                    <div className="w-16 h-px bg-forest mb-8 opacity-80"></div>

                    <div className="flex flex-col space-y-8 text-white/80 font-sans text-sm md:text-base leading-relaxed">
                        <div>
                            <h3 className="font-serif text-xl tracking-wide text-white/95 mb-2">
                                Bob&apos;s Steak &amp; Chop House &mdash; San Antonio
                            </h3>
                            <address className="not-italic text-white/60 mb-4">
                                5815 Rim Pass<br />
                                San Antonio, TX 78257
                            </address>
                            <div>
                                <p className="font-medium text-white/95 mb-1 text-xs uppercase tracking-widest">Hours</p>
                                <p className="text-white/60">Mon - Sat / 4:30 pm - 10:00 pm</p>
                            </div>
                        </div>

                        <div>
                            <p className="font-medium text-white/95 mb-1 text-xs uppercase tracking-widest">Phone</p>
                            <a href="tel:2102222627" className="text-white/60 hover:text-white transition-colors">
                                (210) 222-2627
                            </a>
                        </div>
                    </div>

                    <a
                        href="https://www.google.com/maps?q=5815+Rim+Pass,+San+Antonio,+TX+78257"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-10 px-8 py-4 text-sm font-medium tracking-wide text-white uppercase transition-all duration-300 border border-white/20 rounded-sm bg-transparent hover:bg-white/5 hover:border-white/50 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black"
                    >
                        Get Directions
                    </a>
                </div>

                {/* Right Side: Embedded Map */}
                <div className="w-full md:w-[60%] flex justify-center md:justify-end">
                    <div className="relative w-full max-w-3xl rounded-xl overflow-hidden border border-white/10 shadow-2xl bg-zinc-900 group">

                        {/* Fallback pattern underneath */}
                        <div className="absolute inset-0 z-0 opacity-[0.05] mix-blend-overlay pointer-events-none"
                            style={{
                                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                            }}
                        />

                        {/* Interactive map iframe */}
                        <iframe
                            src="https://www.google.com/maps?q=5815+Rim+Pass,+San+Antonio,+TX+78257&output=embed"
                            title="Map to Bob’s Steak & Chop House San Antonio"
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            allowFullScreen
                            className="relative z-10 w-full border-0 h-[360px] md:h-[450px] grayscale contrast-125 opacity-90 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000"
                        />
                    </div>
                </div>

            </div>
        </section>
    );
}
