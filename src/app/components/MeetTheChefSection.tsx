import React from 'react';

export default function MeetTheChefSection() {
    return (
        <section className="py-16 md:py-24 px-6 bg-[#0a0a0a] text-white selection:bg-forest selection:text-white border-t border-white/5">
            <div className="w-full max-w-4xl mx-auto flex flex-col items-center text-center">
                <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-white/50 uppercase">
                    Executive Chef
                </p>
                <h2 className="mb-6 font-serif text-3xl font-light tracking-tight text-white md:text-5xl drop-shadow-lg">
                    Meet the Chef
                </h2>
                <div className="w-16 h-px bg-forest mb-12 opacity-80"></div>

                <p className="mb-6 text-base md:text-lg leading-relaxed text-white/80 font-sans tracking-wide text-left md:text-center">
                    &ldquo;Derek Lomax is a highly experienced chef with over three decades of experience in the restaurant industry. He is a graduate of Angelo State University, where he earned a BBA in Business Administration. This unique combination of culinary expertise and business acumen has made him a well-rounded and successful chef.
                </p>
                <p className="mb-8 text-base md:text-lg leading-relaxed text-white/80 font-sans tracking-wide text-left md:text-center">
                    Chef Derek has worked in various settings, including casual dining, fine dining, corporate cafeterias and hospitals. He has served a diverse range of cuisines from American to Asian, and has the experience of serving a group of 10 to a group of 1,000 plus people. His extensive experience in the industry has given him a keen understanding of what customers want and how to meet their needs, no matter the size of the group. This adaptability and versatility have made him an asset in any kitchen he works in.&rdquo;
                </p>
            </div>
        </section>
    );
}
