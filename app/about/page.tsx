'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { GlassCard } from '@/components/effects/GlassCard';
import {
    Users, Heart, Activity, Globe,
    Brain, MapPin, Shield, FileText,
    Mail, Phone, Linkedin, Twitter, Github,
    Award, Stethoscope, Lock, Zap
} from 'lucide-react';
import MedicareBentoSection from '@/components/home/MedicareBentoSection';





const futureEnhancements = [
    {
        badge: "01",
        title: "Emergency Alert System",
        description: "Real-time Email/SMS notifications for high-risk diagnoses and priority queues bypassing rate limits for critical alerts."
    },
    {
        badge: "02",
        title: "Advanced AI",
        description: "Medical history context, chronic condition tracking, voice input, and multi-language support (Hindi, Gujarati)."
    },
    {
        badge: "03",
        title: "Mobile Experience",
        description: "Progressive Web App (PWA) with offline mode, push notifications, and Apple Health / Google Fit sync."
    },
    {
        badge: "04",
        title: "Provider Integration",
        description: "Dedicated doctor portal, appointment booking, telemedicine video consultations, and EHR integration."
    },
    {
        badge: "v3.0",
        title: "Planned for v3.0",
        description: "Real-time chat with professionals, AI medication interaction checker, and mental health assessment module."
    }
];

export default function AboutPage() {
    return (
        <div className="min-h-screen pt-24 pb-12 px-4 md:px-8">
            <div className="container mx-auto max-w-7xl space-y-16">

                {/* Hero Section */}
                <section className="text-center space-y-6">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-block px-4 py-1.5 rounded-full bg-medical-blue/10 border border-medical-blue/20 text-medical-blue text-sm font-medium mb-4"
                    >
                        EST. 2026
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-bold font-display text-gradient"
                    >
                        Revolutionizing Healthcare
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-lg text-muted-foreground max-w-2xl mx-auto"
                    >
                        Bridging the gap between advanced AI technology and compassionate human care.
                    </motion.p>
                </section>

                {/* Platform in Action - Bento Grid */}
                <section>
                    <div className="flex items-center justify-center gap-4 mb-8">
                        <div className="h-px w-12 bg-white/20" />
                        <h2 className="text-3xl font-bold text-center">Platform in Action</h2>
                        <div className="h-px w-12 bg-white/20" />
                    </div>
                    <MedicareBentoSection />
                </section>

                {/* Mission & Impact (Aligned with Home Page) */}
                <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <GlassCard className="p-8 h-full flex flex-col justify-center">
                        <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
                        <p className="text-muted-foreground leading-relaxed text-lg mb-8">
                            We are on a mission to democratize healthcare. By leveraging the power of 2026's most advanced Generative AI, we provide hospital-grade preliminary diagnosis accessible to anyone with an internet connection.
                        </p>
                        <div className="flex items-center gap-4 text-sm font-medium text-medical-blue">
                            <Globe className="w-5 h-5" />
                            <span>Serving patients globally</span>
                        </div>
                    </GlassCard>

                    <div className="grid grid-cols-2 gap-4">
                        <GlassCard className="p-6 flex flex-col items-center justify-center text-center bg-medical-blue/5 border-medical-blue/20">
                            <h3 className="text-4xl font-bold text-white mb-2">50k+</h3>
                            <p className="text-sm text-muted-foreground">Lives Impacted</p>
                        </GlassCard>
                        <GlassCard className="p-6 flex flex-col items-center justify-center text-center bg-purple-500/5 border-purple-500/20">
                            <h3 className="text-4xl font-bold text-white mb-2">98%</h3>
                            <p className="text-sm text-muted-foreground">Diagnostic Accuracy</p>
                        </GlassCard>
                        <GlassCard className="p-6 flex flex-col items-center justify-center text-center bg-green-500/5 border-green-500/20">
                            <h3 className="text-4xl font-bold text-white mb-2">100+</h3>
                            <p className="text-sm text-muted-foreground">Partner Hospitals</p>
                        </GlassCard>
                        <GlassCard className="p-6 flex flex-col items-center justify-center text-center bg-cyan-500/5 border-cyan-500/20">
                            <h3 className="text-4xl font-bold text-white mb-2">24/7</h3>
                            <p className="text-sm text-muted-foreground">AI Availability</p>
                        </GlassCard>
                    </div>
                </section>

                {/* Technology Deep Dive */}
                <section>
                    <GlassCard className="p-8 md:p-12 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-medical-blue/10 rounded-full blur-3xl -mr-32 -mt-32" />
                        <div className="relative z-10">
                            <h2 className="text-3xl font-bold mb-8 text-center">Powered by 2026 AI Architecture</h2>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                <div className="space-y-4">
                                    <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400">
                                        <Brain className="w-6 h-6" />
                                    </div>
                                    <h3 className="text-xl font-bold">Neural Processing</h3>
                                    <p className="text-muted-foreground text-sm">Our 4th Gen models process 500+ symptom data points simultaneously for precision analysis.</p>
                                </div>
                                <div className="space-y-4">
                                    <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-400">
                                        <Shield className="w-6 h-6" />
                                    </div>
                                    <h3 className="text-xl font-bold">Zero-Knowledge Privacy</h3>
                                    <p className="text-muted-foreground text-sm">Your medical data is encrypted instantly. We cannot read your records—only you can.</p>
                                </div>
                                <div className="space-y-4">
                                    <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center text-green-400">
                                        <Activity className="w-6 h-6" />
                                    </div>
                                    <h3 className="text-xl font-bold">Real-Time Vitals</h3>
                                    <p className="text-muted-foreground text-sm">Integration with 2026 smart wearables for continuous health monitoring.</p>
                                </div>
                            </div>
                        </div>
                    </GlassCard>
                </section>

                {/* Future Enhancements */}
                <section>
                    <div className="flex items-center justify-center gap-4 mb-12">
                        <div className="h-px w-12 bg-white/20" />
                        <h2 className="text-3xl font-bold text-center">Future Enhancements</h2>
                        <div className="h-px w-12 bg-white/20" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                        {futureEnhancements.map((item, index) => (
                            <GlassCard key={index} className={`p-6 relative overflow-hidden group hover:border-medical-blue/40 transition-all cursor-default ${index === futureEnhancements.length - 1 ? 'md:col-span-2 md:w-1/2 md:mx-auto' : ''}`}>
                                <div className="relative z-10 flex gap-4">
                                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-white/5 flex items-center justify-center font-bold text-xs text-medical-blue border border-white/10 mt-1">
                                        {item.badge}
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold mb-2 group-hover:text-medical-blue transition-colors">{item.title}</h3>
                                        <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                                    </div>
                                </div>
                            </GlassCard>
                        ))}
                    </div>
                </section>

                {/* Team Section */}
                <section>
                    <h2 className="text-3xl font-bold text-center mb-12">Meet The Team</h2>
                    <p className="text-center text-muted-foreground">Team profiles currently being updated.</p>
                </section>

                {/* Contact Section */}
                <section className="text-center pb-8">
                    <h2 className="text-3xl font-bold mb-12">Get in Touch</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                        <GlassCard className="p-8 flex flex-col items-center gap-4 hover:bg-white/5 transition-colors">
                            <Mail className="w-8 h-8 text-medical-blue" />
                            <div>
                                <h3 className="font-bold mb-1">Email</h3>
                                <p className="text-muted-foreground text-sm">MediCare@gmail.com</p>
                            </div>
                        </GlassCard>
                        <GlassCard className="p-8 flex flex-col items-center gap-4 hover:bg-white/5 transition-colors">
                            <Phone className="w-8 h-8 text-medical-green" />
                            <div>
                                <h3 className="font-bold mb-1">Phone</h3>
                                <p className="text-muted-foreground text-sm">+91 1234567890</p>
                            </div>
                        </GlassCard>
                        <GlassCard className="p-8 flex flex-col items-center gap-4 hover:bg-white/5 transition-colors">
                            <MapPin className="w-8 h-8 text-medical-purple" />
                            <div>
                                <h3 className="font-bold mb-1">HQ Address</h3>
                                <p className="text-muted-foreground text-sm">Sector-15, L.D.R.P, Gandhinagar<br />Gujarat, India</p>
                            </div>
                        </GlassCard>
                    </div>
                </section>

            </div>
        </div>
    );
}
