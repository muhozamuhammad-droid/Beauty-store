import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Heart, ShieldCheck, Zap } from 'lucide-react';

export default function About() {
    return (
        <div className="page-transition">
            {/* Hero */}
            <section className="py-24 px-6 text-center glow-gradient">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="max-w-4xl mx-auto"
                >
                    <span className="text-primary-500 font-bold tracking-[0.3em] uppercase text-sm mb-6 block">Our Story</span>
                    <h1 className="font-display text-5xl md:text-8xl font-semibold text-stone-900 mb-8 leading-tight tracking-tighter">
                        Confidence is your <br />
                        <span className="italic text-primary-400">Natural Era.</span>
                    </h1>
                </motion.div>
            </section>

            {/* Narrative */}
            <section className="py-24 px-6 bg-white overflow-hidden">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                    <div className="relative">
                        <motion.div
                            initial={{ opacity: 0, rotate: -5 }}
                            whileInView={{ opacity: 1, rotate: 0 }}
                            viewport={{ once: true }}
                            className="aspect-[4/5] bg-primary-100 rounded-[80px] overflow-hidden"
                        >
                            <img 
                                src="https://picsum.photos/seed/about/800/1000" 
                                alt="" 
                                className="w-full h-full object-cover"
                                referrerPolicy="no-referrer"
                            />
                        </motion.div>
                        <div className="absolute -bottom-10 -right-10 w-48 h-48 premium-card p-10 flex flex-col items-center justify-center text-center shadow-xl">
                            <h3 className="text-4xl font-display font-bold text-primary-500">100%</h3>
                            <p className="text-xs font-bold text-stone-400 uppercase tracking-widest">Natural Blend</p>
                        </div>
                    </div>

                    <div>
                        <h2 className="font-display text-4xl font-semibold mb-8 text-stone-900 leading-tight">Founded on the belief that beauty shouldn't be a mask.</h2>
                        <div className="space-y-6 text-stone-600 text-lg leading-loose">
                            <p>
                                GlowEra was born in 2024 out of a simple frustration: why was "premium" skincare always so heavy, complicated, and overpriced? We wanted something different. Something airy. Something that felt like a breath of fresh air for your skin.
                            </p>
                            <p>
                                We spent two years working with leading dermatologists and botanists to create the perfect "Glow Complex"—a unique blend of plant-based actives that actually deliver clinical results without the harsh chemicals.
                            </p>
                            <p className="font-semibold text-stone-900">
                                Today, we're more than a brand. We're a community of over 100,000 women who are choosing to glow their own way.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="py-24 px-6 bg-stone-900 text-white">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-20">
                        <h2 className="font-display text-4xl md:text-6xl font-semibold">Our Values</h2>
                        <div className="w-24 h-1 bg-primary-400 mx-auto mt-8" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {[
                            { icon: Heart, title: "Radical Empowerment", desc: "We design products that make you feel like the best version of yourself, not a different version." },
                            { icon: ShieldCheck, title: "Clean Science", desc: "Every ingredient is scrutinized. If it's not good for you or the planet, it's not in our bottles." },
                            { icon: Zap, title: "Effortless Efficacy", desc: "Beauty shouldn't take hours. Our multi-tasking formulas get you out the door in minutes." },
                        ].map((value, i) => (
                            <div key={i} className="bg-white/5 border border-white/10 p-12 rounded-[48px] hover:bg-white/10 transition-colors">
                                <value.icon className="w-10 h-10 text-primary-400 mb-8" />
                                <h3 className="font-display text-2xl font-semibold mb-6">{value.title}</h3>
                                <p className="text-stone-400 leading-relaxed text-lg">{value.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

             {/* Team/Mission Statement */}
             <section className="py-24 px-6 text-center max-w-4xl mx-auto">
                <Sparkles className="w-12 h-12 text-primary-400 mx-auto mb-10" />
                <h2 className="font-display text-4xl font-semibold mb-8 italic">"Our mission is simple: to be the last beauty brand you'll ever need to buy. Because once you find your true glow, you never want to hide it again."</h2>
                <div className="flex items-center justify-center gap-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-full" />
                    <div className="text-left">
                        <p className="font-bold text-stone-900">Sarah Glowington</p>
                        <p className="text-xs text-stone-400 uppercase tracking-widest">Founder & CEO</p>
                    </div>
                </div>
            </section>
        </div>
    );
}
