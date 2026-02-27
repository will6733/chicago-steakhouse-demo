"use client";

import React, { useEffect, useState } from 'react';

interface LayoutsModalProps {
    isOpen: boolean;
    onClose: () => void;
}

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

export default function LayoutsModal({ isOpen, onClose }: LayoutsModalProps) {
    const [currentIndex, setCurrentIndex] = useState(0);

    // Lock body scroll and handle ESC key
    useEffect(() => {
        if (!isOpen) return;

        const originalStyle = window.getComputedStyle(document.body).overflow;
        document.body.style.overflow = 'hidden';

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = originalStyle;
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const handlePrev = () => {
        setCurrentIndex((prev) => (prev === 0 ? ROOM_DIAGRAMS.length - 1 : prev - 1));
    };

    const handleNext = () => {
        setCurrentIndex((prev) => (prev === ROOM_DIAGRAMS.length - 1 ? 0 : prev + 1));
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            ></div>

            {/* Modal Content */}
            <div className="relative w-full max-w-4xl bg-zinc-900 border border-white/10 rounded-sm shadow-2xl flex flex-col overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-200">
                {/* Header */}
                <div className="flex justify-between items-center p-4 border-b border-white/10 bg-[#0a0a0a]">
                    <h2 className="font-serif text-xl tracking-wide text-white/95">
                        Private Dining Room Layouts
                    </h2>
                    <button
                        onClick={onClose}
                        className="text-white/50 hover:text-white transition-colors p-1"
                        aria-label="Close modal"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Viewer */}
                <div className="relative w-full aspect-[4/3] md:aspect-[16/9] bg-[#050505] flex items-center justify-center group overflow-hidden">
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
                        className="object-contain w-full h-full p-4 md:p-8 relative z-20 transition-opacity duration-300"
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

                {/* Footer */}
                <div className="p-4 bg-[#0a0a0a] border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="font-serif text-lg text-white/90 tracking-wide">
                        {ROOM_DIAGRAMS[currentIndex].name}
                    </p>
                    <p className="text-xs text-white/40 uppercase tracking-widest">
                        Layouts subject to change.
                    </p>
                </div>
            </div>
        </div>
    );
}
