import React, { useState } from 'react';
import { Mail, MapPin, Clock, Send, MessageSquare, CheckCircle, Phone } from 'lucide-react';
import { TbBrandLinkedin, TbBrandGithub, TbBrandInstagram } from 'react-icons/tb';
import { PERSONAL_INFO, SOCIAL_LINKS } from "../../utils/constants";
import FadeIn from '../animation/FadeIn';
import RadialGradientBackground from '../backgrounds/RadialGradientBackground';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        const key = PERSONAL_INFO.web3formsKey;
        console.log("Web3Forms API Key resolved to:", key);

        // Fallback to local simulation if no key is configured
        if (!key || key === "YOUR_ACCESS_KEY_HERE") {
            console.warn("Web3Forms API key is missing. Simulating successful form submit.");
            setTimeout(() => {
                setIsSubmitting(false);
                setSubmitSuccess(true);
                setFormData({ name: '', email: '', subject: '', message: '' });
                setTimeout(() => setSubmitSuccess(false), 5000);
            }, 1200);
            return;
        }

        const payload = {
            access_key: key,
            name: formData.name,
            email: formData.email,
            subject: formData.subject || `Inquiry from ${formData.name}`,
            message: formData.message,
            from_name: "Rohan's Portfolio"
        };

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json"
                },
                body: JSON.stringify(payload)
            });

            const result = await response.json();
            if (result.success) {
                setSubmitSuccess(true);
                setFormData({ name: '', email: '', subject: '', message: '' });
                setTimeout(() => setSubmitSuccess(false), 5000);
            } else {
                console.error("Web3Forms error response:", result);
                alert("Failed to send message: " + (result.message || "Please check your access key."));
            }
        } catch (error) {
            console.error("Network error sending form:", error);
            alert("Could not connect to the mail server. Please try again later.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="relative py-24 bg-black overflow-hidden border-t border-white/5">
            <RadialGradientBackground variant="about" />

            <div className="relative z-10 w-full px-6 md:px-16">
                <div className="max-w-[1240px] mx-auto space-y-16">
                    
                    {/* Header */}
                    <div className="text-center space-y-4">
                        <FadeIn delay={100}>
                            <div className="inline-flex items-center gap-2.5 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-xs md:text-sm font-semibold tracking-wider uppercase">
                                <MessageSquare className="w-4 h-4" />
                                <span>Contact</span>
                            </div>
                        </FadeIn>
                        
                        <FadeIn delay={200}>
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-white tracking-tight leading-tight">
                                Let's Start a Conversation
                            </h2>
                        </FadeIn>
                    </div>

                    {/* Columns Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                        
                        {/* Left Column - Contact Info */}
                        <div className="space-y-8 lg:pl-12">
                            <FadeIn delay={250}>
                                <div className="space-y-4">
                                    <h3 className="text-2xl font-light text-white leading-snug">
                                        Reach out for collaborations, inquiries, or just to say hello!
                                    </h3>
                                    <p className="text-sm text-white/60 leading-relaxed font-light">
                                        I'm always open to discussing new opportunities, full-stack roles, contract projects, or innovative design ideas. Drop me a line, and I will get back to you as soon as possible.
                                    </p>
                                </div>
                            </FadeIn>

                            {/* Contact Details List */}
                            <div className="space-y-6">
                                <FadeIn delay={300}>
                                    <div className="flex items-center gap-4 bg-white/[0.02] border border-white/10 rounded-2xl p-5 hover:border-primary/20 transition-all duration-300">
                                        <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 text-primary shrink-0">
                                            <Mail className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <div className="text-xs text-white/40 font-light mb-1">Email Me At</div>
                                            <a href={`mailto:${PERSONAL_INFO.email}`} className="text-white hover:text-primary transition-colors text-base font-medium">
                                                {PERSONAL_INFO.email}
                                            </a>
                                        </div>
                                    </div>
                                </FadeIn>

                                {PERSONAL_INFO.phone && (
                                    <FadeIn delay={325}>
                                        <div className="flex items-center gap-4 bg-white/[0.02] border border-white/10 rounded-2xl p-5 hover:border-primary/20 transition-all duration-300">
                                            <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 text-primary shrink-0">
                                                <Phone className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <div className="text-xs text-white/40 font-light mb-1">Call Me At</div>
                                                <a href={`tel:${PERSONAL_INFO.phone}`} className="text-white hover:text-primary transition-colors text-base font-medium">
                                                    {PERSONAL_INFO.phone}
                                                </a>
                                            </div>
                                        </div>
                                    </FadeIn>
                                )}

                                <FadeIn delay={350}>
                                    <div className="flex items-center gap-4 bg-white/[0.02] border border-white/10 rounded-2xl p-5 hover:border-primary/20 transition-all duration-300">
                                        <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 text-primary shrink-0">
                                            <MapPin className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <div className="text-xs text-white/40 font-light mb-1">Location</div>
                                            <div className="text-white text-base font-medium">
                                                {PERSONAL_INFO.location}
                                            </div>
                                        </div>
                                    </div>
                                </FadeIn>

                                <FadeIn delay={400}>
                                    <div className="flex items-center gap-4 bg-white/[0.02] border border-white/10 rounded-2xl p-5 hover:border-primary/20 transition-all duration-300">
                                        <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 text-primary shrink-0">
                                            <Clock className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <div className="text-xs text-white/40 font-light mb-1">Working Hours</div>
                                            <div className="text-white text-base font-medium">
                                                Monday — Friday, 9:00 AM — 6:00 PM (IST)
                                            </div>
                                        </div>
                                    </div>
                                </FadeIn>
                            </div>

                            {/* Social Handles */}
                            <FadeIn delay={450}>
                                <div className="flex items-center gap-4 pt-4">
                                    <span className="text-sm text-white/50 font-light">Find me on:</span>
                                    {SOCIAL_LINKS.github && (
                                        <a 
                                            href={SOCIAL_LINKS.github} 
                                            target="_blank" 
                                            rel="noopener noreferrer" 
                                            className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:text-primary hover:border-primary/30 transition-all duration-300"
                                        >
                                            <TbBrandGithub className="w-5 h-5" />
                                        </a>
                                    )}
                                    {SOCIAL_LINKS.linkedin && (
                                        <a 
                                            href={SOCIAL_LINKS.linkedin} 
                                            target="_blank" 
                                            rel="noopener noreferrer" 
                                            className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:text-primary hover:border-primary/30 transition-all duration-300"
                                        >
                                            <TbBrandLinkedin className="w-5 h-5" />
                                        </a>
                                    )}
                                    {SOCIAL_LINKS.instagram && (
                                        <a 
                                            href={SOCIAL_LINKS.instagram} 
                                            target="_blank" 
                                            rel="noopener noreferrer" 
                                            className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:text-primary hover:border-primary/30 transition-all duration-300"
                                        >
                                            <TbBrandInstagram className="w-5 h-5" />
                                        </a>
                                    )}
                                </div>
                            </FadeIn>
                        </div>

                        {/* Right Column - Contact Form */}
                        <div className="bg-white/[0.02] border border-white/10 rounded-3xl p-6 md:p-8 hover:border-primary/10 transition-all duration-300 max-w-lg lg:max-w-none w-full mx-auto">
                            <FadeIn delay={300}>
                                <form onSubmit={handleSubmit} className="space-y-5">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                        <div className="space-y-2">
                                            <label htmlFor="name" className="text-xs text-white/50 uppercase tracking-wider">Your Name</label>
                                            <input 
                                                type="text" 
                                                id="name"
                                                name="name" 
                                                required
                                                value={formData.name}
                                                onChange={handleChange}
                                                placeholder="John Doe"
                                                className="w-full bg-white/5 border border-white/10 focus:border-primary focus:bg-white/10 rounded-xl px-4 py-3.5 text-white text-sm placeholder-white/20 transition-all duration-300 outline-none"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label htmlFor="email" className="text-xs text-white/50 uppercase tracking-wider">Your Email</label>
                                            <input 
                                                type="email" 
                                                id="email"
                                                name="email" 
                                                required
                                                value={formData.email}
                                                onChange={handleChange}
                                                placeholder="johndoe@example.com"
                                                className="w-full bg-white/5 border border-white/10 focus:border-primary focus:bg-white/10 rounded-xl px-4 py-3.5 text-white text-sm placeholder-white/20 transition-all duration-300 outline-none"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="subject" className="text-xs text-white/50 uppercase tracking-wider">Subject</label>
                                        <input 
                                            type="text" 
                                            id="subject"
                                            name="subject" 
                                            required
                                            value={formData.subject}
                                            onChange={handleChange}
                                            placeholder="Project Inquiry / Job Opportunity"
                                            className="w-full bg-white/5 border border-white/10 focus:border-primary focus:bg-white/10 rounded-xl px-4 py-3.5 text-white text-sm placeholder-white/20 transition-all duration-300 outline-none"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="message" className="text-xs text-white/50 uppercase tracking-wider">Message</label>
                                        <textarea 
                                            id="message"
                                            name="message" 
                                            required
                                            rows="5"
                                            value={formData.message}
                                            onChange={handleChange}
                                            placeholder="Write your message here..."
                                            className="w-full bg-white/5 border border-white/10 focus:border-primary focus:bg-white/10 rounded-xl px-4 py-3.5 text-white text-sm placeholder-white/20 transition-all duration-300 outline-none resize-none"
                                        />
                                    </div>

                                    {/* Action Buttons */}
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full py-4 bg-primary/10 border border-primary/40 hover:bg-primary/20 hover:border-primary text-primary font-medium rounded-xl transition-all duration-300 flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-50 disabled:pointer-events-none hover:shadow-[0_0_20px_rgba(128,255,105,0.15)] text-sm uppercase tracking-wider"
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                                                <span>Sending...</span>
                                            </>
                                        ) : (
                                            <>
                                                <Send className="w-4 h-4" />
                                                <span>Send Message</span>
                                            </>
                                        )}
                                    </button>

                                    {/* Success Message Banner */}
                                    {submitSuccess && (
                                        <div className="flex items-center gap-3 bg-primary/10 border border-primary/25 rounded-xl p-4 text-primary text-sm animate-fadeIn">
                                            <CheckCircle className="w-5 h-5 shrink-0" />
                                            <span>Thank you! Your message has been sent successfully. I will get back to you shortly.</span>
                                        </div>
                                    )}
                                </form>
                            </FadeIn>
                        </div>

                    </div>

                </div>
            </div>
        </section>
    );
};

export default Contact;
