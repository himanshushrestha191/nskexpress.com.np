import { ArrowUpRight, Camera, Globe2, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <footer className="bg-brand-navy text-white">
            <div className="site-container py-14 sm:py-16">
                <div className="grid gap-10 border-b border-white/10 pb-12 lg:grid-cols-[1.3fr_.8fr_.9fr] lg:gap-16">
                    <div>
                        <Link className="flex items-center gap-3" to="/">
                            <img className="h-14 w-14 rounded-full border border-white/15 bg-white object-cover" src="/assets/nsk-logo.jpg" alt="" />
                            <span><strong className="font-display text-xl font-extrabold tracking-[-0.04em]">NSK <span className="text-brand-red">EXPRESS</span></strong><span className="mt-1 block text-[9px] font-bold uppercase tracking-[0.2em] text-white/50">Logistics Pvt Ltd</span></span>
                        </Link>
                        <p className="mt-5 max-w-md text-sm leading-7 text-white/60">Fast, safe and reliable cargo movement across China, Nepal and Europe—with one team coordinating every important step.</p>
                        <p className="mt-5 font-display text-sm font-bold uppercase tracking-[0.14em] text-white">Your trust. <span className="text-brand-red">Our responsibility.</span></p>
                    </div>
                    <div>
                        <p className="footer-title">Explore</p>
                        <div className="mt-5 grid gap-3 text-sm text-white/60">
                            <Link className="footer-link" to="/services">Our services</Link><Link className="footer-link" to="/rates">Freight rates</Link><Link className="footer-link" to="/about">About NSK</Link><Link className="footer-link" to="/contact">Contact us</Link>
                        </div>
                    </div>
                    <div>
                        <p className="footer-title">Kathmandu office</p>
                        <div className="mt-5 grid gap-4 text-sm text-white/60">
                            <a className="footer-contact" href="tel:+9779714550152"><Phone size={16} /> +977 9714550152</a>
                            <a className="footer-contact" href="https://wa.me/9779761793977" target="_blank" rel="noreferrer"><MessageCircle size={16} /> +977 9761793977</a>
                            <a className="footer-contact break-all" href="mailto:nskexpress.global@gmail.com"><Mail size={16} /> nskexpress.global@gmail.com</a>
                            <span className="footer-contact"><MapPin size={16} /> Kathmandu, Nepal · P.O. Box 13485</span>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col gap-5 pt-6 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
                    <p>© {new Date().getFullYear()} NSK Express Logistics Pvt Ltd. All rights reserved.</p>
                    <div className="flex items-center gap-3">
                        <a className="social-button" href="https://www.facebook.com/share/1BB2e9kNHw/?mibextid=wwXIfr" target="_blank" rel="noreferrer" aria-label="NSK Express on Facebook"><Globe2 size={16} /></a>
                        <a className="social-button" href="https://www.instagram.com/nskexpress" target="_blank" rel="noreferrer" aria-label="NSK Express on Instagram"><Camera size={16} /></a>
                        <a className="inline-flex items-center gap-1 font-semibold text-white/70 hover:text-white" href="https://nskexpress.com.np" target="_blank" rel="noreferrer">nskexpress.com.np <ArrowUpRight size={13} /></a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
