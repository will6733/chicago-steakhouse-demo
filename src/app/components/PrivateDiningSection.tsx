"use client";

import React, { useState } from 'react';
import LayoutsModal from './LayoutsModal';

type FormState = 'idle' | 'submitting' | 'success' | 'error';

export default function PrivateDiningSection() {
    const [formState, setFormState] = useState<FormState>('idle');
    const [errorMessage, setErrorMessage] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);

    const webhookUrl = process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL;

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!webhookUrl) return;

        setFormState('submitting');
        setErrorMessage('');

        const formData = new FormData(e.currentTarget);
        const data = {
            source: "bobs-private-dining",
            fullName: formData.get('fullName'),
            email: formData.get('email'),
            preferredDate: formData.get('preferredDate'),
            partySize: Number(formData.get('partySize')),
            notes: formData.get('notes'),
            submittedAt: new Date().toISOString(),
            page: "home"
        };

        try {
            const response = await fetch(webhookUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                throw new Error('Webhook error');
            }

            setFormState('success');
        } catch (error) {
            console.error(error);
            setFormState('error');
            setErrorMessage('Something went wrong. Please try again.');
        }
    };

    return (
        <section className="py-24 md:py-32 px-6 flex flex-col items-center justify-center bg-[#050505] text-white selection:bg-forest selection:text-white border-t border-white/5">
            <div className="w-full max-w-7xl mx-auto flex flex-col items-center">

                {/* Header */}
                <div className="text-center mb-16 md:mb-24">
                    <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-white/50 uppercase">
                        An unforgettable setting for the moments that matter.
                    </p>
                    <h2 className="mb-6 font-serif text-3xl font-light tracking-tight text-white md:text-5xl drop-shadow-lg">
                        Private Dining & Banquet Reservations
                    </h2>
                    <div className="w-16 h-px bg-forest mx-auto mb-8 opacity-80"></div>
                    <p className="max-w-2xl mx-auto text-sm md:text-base leading-relaxed text-white/70 font-sans">
                        Whether you&apos;re planning a corporate dinner, milestone celebration, rehearsal dinner, or private gathering, our team will curate an experience tailored to your guests. From customized menus to refined wine pairings and attentive service, every detail is thoughtfully executed.
                    </p>
                </div>

                <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">

                    {/* Left CTA Side */}
                    <div className="flex flex-col items-start justify-center h-full">
                        <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-white/50 uppercase">
                            Private Dining
                        </p>
                        <h3 className="mb-4 font-serif text-3xl font-light tracking-tight text-white md:text-5xl drop-shadow-lg">
                            Room Layouts & Capacities
                        </h3>
                        <p className="text-base text-white/60 leading-relaxed font-sans mb-10 max-w-md">
                            View configurations for our private dining spaces.
                        </p>

                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="w-full md:w-auto px-8 py-4 text-sm font-medium tracking-wide text-white uppercase transition-all duration-300 border border-white/20 rounded-sm bg-transparent hover:bg-white/5 hover:border-white/50 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black"
                        >
                            View Private Dining Room Layouts
                        </button>
                        <span className="text-xs text-white/40 mt-4 font-sans tracking-wide text-center md:text-left w-full md:w-auto">
                            Room configurations and capacities
                        </span>
                    </div>

                    {/* Form Side */}
                    <div className="flex flex-col bg-[#0a0a0a] p-8 md:p-12 rounded-xl border border-white/5 shadow-2xl relative overflow-hidden">
                        <div className="absolute inset-0 z-0 opacity-[0.02] mix-blend-overlay pointer-events-none"
                            style={{
                                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                            }}
                        />

                        <div className="relative z-10 w-full flex flex-col">
                            {formState === 'success' ? (
                                <div className="flex flex-col items-center justify-center py-16 text-center animate-in fade-in zoom-in-95 duration-500">
                                    <div className="w-16 h-16 rounded-full bg-forest/20 flex items-center justify-center mb-6">
                                        <svg className="w-8 h-8 text-forest" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <h3 className="font-serif text-3xl mb-4 text-white">Inquiry Received</h3>
                                    <p className="text-white/60 text-sm leading-relaxed max-w-sm">
                                        Thank you for your interest. Our private dining team will review your request and contact you shortly to confirm details.
                                    </p>
                                    <button
                                        onClick={() => setFormState('idle')}
                                        className="mt-8 text-xs font-semibold tracking-widest text-forest uppercase border-b border-forest/30 pb-1 hover:text-white hover:border-white transition-colors"
                                    >
                                        Submit Another Inquiry
                                    </button>
                                </div>
                            ) : (
                                <>
                                    <div className="mb-8">
                                        <h3 className="font-serif text-2xl tracking-wide text-white mb-2">Request an Event</h3>
                                        <p className="text-white/50 text-sm">
                                            Share a few details below and we&apos;ll be in touch shortly.
                                        </p>
                                    </div>

                                    {!webhookUrl && (
                                        <div className="mb-6 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-md text-yellow-500/90 text-xs tracking-wide">
                                            Setup Required: Set <code className="font-mono bg-yellow-500/20 px-1 rounded">NEXT_PUBLIC_N8N_WEBHOOK_URL</code> in your .env.local to enable submissions.
                                        </div>
                                    )}

                                    {formState === 'error' && (
                                        <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-md text-red-500/90 text-sm tracking-wide text-center">
                                            {errorMessage}
                                        </div>
                                    )}

                                    <form onSubmit={handleSubmit} className="flex flex-col space-y-6">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="flex flex-col space-y-2">
                                                <label htmlFor="fullName" className="text-xs font-semibold tracking-widest text-white/50 uppercase">
                                                    Full Name
                                                </label>
                                                <input
                                                    id="fullName"
                                                    name="fullName"
                                                    type="text"
                                                    required
                                                    disabled={!webhookUrl || formState === 'submitting'}
                                                    className="w-full bg-black/50 border border-white/15 rounded-sm px-4 py-3 text-white text-sm focus:outline-none focus:ring-1 focus:ring-forest focus:border-forest transition-colors placeholder:text-white/20"
                                                    placeholder="Jane Doe"
                                                />
                                            </div>
                                            <div className="flex flex-col space-y-2">
                                                <label htmlFor="email" className="text-xs font-semibold tracking-widest text-white/50 uppercase">
                                                    Email Address
                                                </label>
                                                <input
                                                    id="email"
                                                    name="email"
                                                    type="email"
                                                    required
                                                    disabled={!webhookUrl || formState === 'submitting'}
                                                    className="w-full bg-black/50 border border-white/15 rounded-sm px-4 py-3 text-white text-sm focus:outline-none focus:ring-1 focus:ring-forest focus:border-forest transition-colors placeholder:text-white/20"
                                                    placeholder="jane@example.com"
                                                />
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="flex flex-col space-y-2">
                                                <label htmlFor="preferredDate" className="text-xs font-semibold tracking-widest text-white/50 uppercase">
                                                    Preferred Date
                                                </label>
                                                <input
                                                    id="preferredDate"
                                                    name="preferredDate"
                                                    type="date"
                                                    required
                                                    disabled={!webhookUrl || formState === 'submitting'}
                                                    className="w-full bg-black/50 border border-white/15 rounded-sm px-4 py-3 text-white text-sm focus:outline-none focus:ring-1 focus:ring-forest focus:border-forest transition-colors placeholder:text-white/20 [&::-webkit-calendar-picker-indicator]:invert"
                                                />
                                            </div>
                                            <div className="flex flex-col space-y-2">
                                                <label htmlFor="partySize" className="text-xs font-semibold tracking-widest text-white/50 uppercase">
                                                    Party Size
                                                </label>
                                                <input
                                                    id="partySize"
                                                    name="partySize"
                                                    type="number"
                                                    min="2"
                                                    max="200"
                                                    required
                                                    disabled={!webhookUrl || formState === 'submitting'}
                                                    className="w-full bg-black/50 border border-white/15 rounded-sm px-4 py-3 text-white text-sm focus:outline-none focus:ring-1 focus:ring-forest focus:border-forest transition-colors placeholder:text-white/20"
                                                    placeholder="12"
                                                />
                                            </div>
                                        </div>

                                        <div className="flex flex-col space-y-2">
                                            <label htmlFor="notes" className="text-xs font-semibold tracking-widest text-white/50 uppercase">
                                                Event Details (Optional)
                                            </label>
                                            <textarea
                                                id="notes"
                                                name="notes"
                                                rows={4}
                                                disabled={!webhookUrl || formState === 'submitting'}
                                                className="w-full bg-black/50 border border-white/15 rounded-sm px-4 py-3 text-white text-sm focus:outline-none focus:ring-1 focus:ring-forest focus:border-forest transition-colors placeholder:text-white/20 resize-none"
                                                placeholder="Tell us about the occasion..."
                                            />
                                        </div>

                                        <div className="pt-4 flex flex-col items-center">
                                            <button
                                                type="submit"
                                                disabled={!webhookUrl || formState === 'submitting'}
                                                className="w-full py-4 text-sm font-medium tracking-wide text-white uppercase transition-all duration-300 bg-forest rounded-sm hover:bg-[#0e4e3b] focus:ring-2 focus:ring-forest focus:ring-offset-2 focus:ring-offset-[#0a0a0a] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                                            >
                                                {formState === 'submitting' ? (
                                                    <svg className="w-5 h-5 animate-spin text-white" fill="none" viewBox="0 0 24 24">
                                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                    </svg>
                                                ) : (
                                                    "Request Private Dining"
                                                )}
                                            </button>
                                            <p className="text-white/30 text-[10px] uppercase tracking-widest mt-4">
                                                Our events team will follow up to confirm details.
                                            </p>
                                        </div>
                                    </form>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <LayoutsModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </section>
    );
}
