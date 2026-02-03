import * as React from 'react';
import { Facebook, Twitter, Linkedin, Instagram, MapPin, Phone, Mail } from "lucide-react";

const Footer = () => {
    return (
        <footer className="mt-8 mb-4">
            <div className="bg-brand text-brand-foreground p-8 md:p-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand Section */}
                    <div className="space-y-6">
                        <div className="flex items-center gap-2">
                            <div className="flex h-10 w-10 items-center justify-center rounded bg-brand-foreground text-brand font-bold text-lg">SF</div>
                            <span className="text-xl font-bold">Service Foods</span>
                        </div>
                        <p className="text-brand-foreground/80 text-sm leading-relaxed max-w-xs">
                            Your corporate intranet portal for seamless communication and collaboration.
                        </p>
                        <div className="flex gap-3">
                            {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                                <a
                                    key={i}
                                    href="#"
                                    className="h-9 w-9 flex items-center justify-center rounded bg-brand-foreground/10 hover:bg-brand-foreground/20 transition-colors"
                                >
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold mb-6">Quick Links</h4>
                        <ul className="space-y-4">
                            {['About Us', 'News & Updates', 'Events', 'Employee Directory', 'Policies'].map((link) => (
                                <li key={link}>
                                    <a href="#" className="text-brand-foreground/80 hover:text-white transition-colors text-sm">
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h4 className="text-lg font-bold mb-6">Resources</h4>
                        <ul className="space-y-4">
                            {['FAQs', 'Knowledge Base', 'Submit Feedback', 'Quick Links', 'Video Library'].map((link) => (
                                <li key={link}>
                                    <a href="#" className="text-brand-foreground/80 hover:text-white transition-colors text-sm">
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-lg font-bold mb-6">Contact</h4>
                        <ul className="space-y-4">
                            <li className="flex gap-3 items-start text-sm">
                                <MapPin size={18} className="mt-0.5 shrink-0" />
                                <span className="text-brand-foreground/80">
                                    123 Business Avenue<br />
                                    New York, NY 10001
                                </span>
                            </li>
                            <li className="flex gap-3 items-center text-sm">
                                <Phone size={18} className="shrink-0" />
                                <a href="tel:+15551234567" className="text-brand-foreground/80 hover:text-white transition-colors">
                                    +1 (555) 123-4567
                                </a>
                            </li>
                            <li className="flex gap-3 items-center text-sm">
                                <Mail size={18} className="shrink-0" />
                                <a href="mailto:info@samplework.com" className="text-brand-foreground/80 hover:text-white transition-colors">
                                    info@samplework.com
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
