import { ArrowRight, ArrowUpRight, BadgeCheck, Box, Check, ChevronRight, CircleCheck, Headphones, MapPin, MessageCircle, Play, ShieldCheck, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { rates, services } from "../data";
import GallerySlider from "../Components/GallerySlider";

const strengths = [
    ["Competitive pricing", "Clear options for the route, speed and cargo type you need.", BadgeCheck],
    ["Safe & secure handling", "Professional coordination from collection through delivery.", ShieldCheck],
    ["Shipment updates", "Stay informed as your cargo moves through each important stage.", MapPin],
    ["Responsive support", "Direct help from a team that understands cross-border logistics.", Headphones],
];

function SectionTitle({ eyebrow, title, body, light = false }) {
    return <div className="max-w-2xl" data-reveal><p className={`eyebrow ${light ? "text-white/55" : ""}`}>{eyebrow}</p><h2 className={`section-title mt-4 ${light ? "text-white" : "text-brand-navy"}`}>{title}</h2>{body && <p className={`mt-5 text-base leading-8 ${light ? "text-white/60" : "text-slate-600"}`}>{body}</p>}</div>;
}

export default function Home() {
    return (
        <main>
            <section className="hero-section overflow-hidden">
                <div className="hero-orb hero-orb--one" aria-hidden="true" /><div className="hero-orb hero-orb--two" aria-hidden="true" />
                <div className="site-container relative z-10 grid min-h-[calc(100svh-110px)] items-center gap-10 py-14 lg:grid-cols-[.9fr_1.1fr] lg:gap-14 lg:py-16">
                    <div className="max-w-xl" data-reveal>
                        <div className="inline-flex items-center gap-2 rounded-full border border-brand-red/15 bg-red-50 px-3 py-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-brand-red sm:text-xs"><Sparkles size={14} /> China <span>⇄</span> Nepal <span>⇄</span> Europe</div>
                        <h1 className="hero-title mt-6 text-brand-navy">Your cargo,<br /><span className="text-brand-red">moved with certainty.</span></h1>
                        <p className="mt-6 max-w-lg text-base leading-8 text-slate-600 sm:text-lg">Air, sea, rail and road freight—with sourcing, customs clearance and door-to-door support managed by one accountable logistics team.</p>
                        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                            <a className="button-primary justify-center sm:justify-start" href="https://wa.me/9779761793977?text=Hello%20NSK%20Express%2C%20I%20would%20like%20a%20freight%20quote." target="_blank" rel="noreferrer">Get my freight quote <ArrowUpRight size={18} /></a>
                            <Link className="button-secondary justify-center sm:justify-start" to="/services">Explore services <ArrowRight size={17} /></Link>
                        </div>
                        <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-3 text-xs font-semibold text-slate-600 sm:flex sm:flex-wrap sm:gap-5">
                            <span className="trust-tick"><Check size={14} /> Direct support</span><span className="trust-tick"><Check size={14} /> Clear rates</span><span className="trust-tick"><Check size={14} /> End-to-end care</span>
                        </div>
                    </div>
                    <div className="relative" data-reveal>
                        <div className="hero-media">
                            <img src="/assets/nsk-corridor-cover.jpg" alt="NSK Express China, Nepal and Europe logistics services by ship, truck, rail and air" fetchPriority="high" />
                            <div className="hero-media__fade" />
                            <div className="hero-media__label"><span className="grid h-10 w-10 place-items-center rounded-full bg-white text-brand-red shadow-lg"><Box size={19} /></span><span><strong className="block text-sm text-brand-navy">Complete logistics care</strong><small className="text-[11px] text-slate-500">From supplier to final delivery</small></span></div>
                        </div>
                        <div className="absolute -bottom-4 -right-2 hidden rounded-2xl border border-white/60 bg-white/90 px-5 py-4 shadow-2xl backdrop-blur sm:block lg:-right-5"><p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-slate-400">Fast air option</p><p className="mt-1 font-display text-xl font-extrabold text-brand-navy">3–5 days</p></div>
                    </div>
                </div>
            </section>

            <section className="bg-brand-navy py-5 text-white"><div className="site-container flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-white/55"><CircleCheck size={17} className="text-brand-red" /> One team. Every route. Every detail.</p><div className="flex items-center gap-3 text-sm font-bold sm:gap-6"><span>China</span><ChevronRight size={15} className="text-brand-red" /><span>Nepal</span><ChevronRight size={15} className="text-brand-red" /><span>Europe</span></div></div></section>

            <section className="section-space bg-brand-navy pt-10 sm:pt-14">
                <div className="site-container">
                    <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between" data-reveal><div><p className="eyebrow text-white/50">Inside the network</p><h2 className="mt-3 max-w-3xl font-display text-3xl font-extrabold tracking-[-0.05em] text-white sm:text-5xl">Moving trade forward, one connection at a time.</h2></div><p className="max-w-sm text-sm leading-7 text-white/55">A closer look at the routes, terminals and teams behind dependable international cargo movement.</p></div>
                    <GallerySlider />
                </div>
            </section>

            <section className="section-space bg-white">
                <div className="site-container">
                    <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between"><SectionTitle eyebrow="Everything under one roof" title="Logistics built around your business." body="Choose one service or let NSK coordinate the whole journey—from sourcing and documentation to final delivery." /><Link className="text-link" to="/services">View all services <ArrowUpRight size={16} /></Link></div>
                    <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {services.slice(0, 8).map(({ title, short, icon: Icon }, index) => <article className="service-card group" data-reveal key={title} style={{ "--delay": `${index * 55}ms` }}><div className="service-icon"><Icon size={22} strokeWidth={1.8} /></div><p className="mt-7 text-[10px] font-extrabold uppercase tracking-[0.16em] text-brand-red">{short}</p><h3 className="mt-2 font-display text-xl font-extrabold tracking-[-0.04em] text-brand-navy">{title}</h3><ChevronRight className="mt-6 text-slate-300 transition group-hover:translate-x-1 group-hover:text-brand-red" size={18} /></article>)}
                    </div>
                </div>
            </section>

            <section className="section-space bg-surface-blue">
                <div className="site-container">
                    <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between"><SectionTitle eyebrow="Indicative freight rates" title="Plan with a clearer starting point." body="Straightforward rate guidance for the most requested China–Kathmandu freight options." /><Link className="text-link" to="/rates">See full rate details <ArrowUpRight size={16} /></Link></div>
                    <div className="mt-10 grid gap-4 lg:grid-cols-3">
                        {rates.map(({ mode, transit, note, items, icon: Icon }) => <article className="rate-card" data-reveal key={mode}><div className="flex items-start justify-between gap-4"><div className="flex items-center gap-3"><span className="service-icon service-icon--small"><Icon size={20} /></span><div><h3 className="font-display text-xl font-extrabold text-brand-navy">By {mode}</h3><p className="mt-1 text-xs text-slate-500">{note}</p></div></div><div className="text-right"><strong className="block text-lg text-brand-red">{transit}</strong><span className="text-[9px] font-bold uppercase tracking-widest text-slate-400">Transit</span></div></div><div className="mt-6 divide-y divide-slate-100 border-t border-slate-100">{items.map((item) => <div className="flex items-end justify-between gap-3 py-4" key={item.label}><div><strong className="block text-sm text-brand-navy">{item.label}</strong><span className="text-[11px] text-slate-400">{item.detail}</span></div><p className="shrink-0 text-right"><strong className="text-lg text-brand-red">{item.price}</strong><span className="block text-[10px] font-bold text-slate-500">{item.unit}</span></p></div>)}</div></article>)}
                    </div>
                    <p className="mt-5 text-xs leading-6 text-slate-500">Rates are indicative and subject to shipment details, confirmation and the current exchange rate.</p>
                </div>
            </section>

            <section className="section-space video-story-section text-white">
                <div className="site-container">
                    <div className="grid items-end gap-7 lg:grid-cols-[1fr_.7fr]"><SectionTitle light eyebrow="See NSK in motion" title="Real logistics. Real movement." body="Watch how NSK connects products, markets and businesses through practical logistics support." /><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">{["Multimodal freight options", "Support from sourcing to delivery", "Customs and document assistance"].map((item) => <p className="flex items-center gap-3 text-sm text-white/70" key={item}><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white/10 text-brand-red"><Check size={13} /></span>{item}</p>)}</div></div>
                    <div className="video-shell mt-9" data-reveal>
                        <video controls playsInline preload="metadata" poster="/assets/nsk-corridor-cover.jpg" aria-label="NSK Express company logistics video"><source src="/assets/nsk-express-story.mp4" type="video/mp4" />Your browser does not support embedded video.</video>
                        <div className="video-badge"><span className="video-badge__pulse" /> NSK Express · Company story</div>
                    </div>
                    <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"><p className="text-xs leading-6 text-white/45">Use the player controls for sound, playback and full-screen viewing.</p><a className="inline-flex items-center gap-2 text-sm font-bold text-white hover:text-brand-red" href="https://www.facebook.com/share/1BB2e9kNHw/?mibextid=wwXIfr" target="_blank" rel="noreferrer"><Play size={16} fill="currentColor" /> Follow NSK Express on Facebook <ArrowUpRight size={15} /></a></div>
                </div>
            </section>

            <section className="section-space bg-white">
                <div className="site-container">
                    <div className="mx-auto max-w-2xl text-center"><SectionTitle eyebrow="Why businesses choose NSK" title="Confidence at every handoff." body="A clear, human logistics experience designed to reduce uncertainty and keep your business moving." /></div>
                    <div className="mt-10 grid gap-px overflow-hidden rounded-[28px] border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">{strengths.map(([title, body, Icon]) => <article className="bg-white p-7 sm:p-8" data-reveal key={title}><Icon className="text-brand-red" size={25} strokeWidth={1.8} /><h3 className="mt-8 font-display text-lg font-extrabold text-brand-navy">{title}</h3><p className="mt-3 text-sm leading-6 text-slate-500">{body}</p></article>)}</div>
                </div>
            </section>

            <section className="pb-20 sm:pb-24"><div className="site-container"><div className="cta-panel" data-reveal><div><p className="eyebrow text-white/55">Ready when you are</p><h2 className="mt-4 max-w-2xl font-display text-3xl font-extrabold tracking-[-0.05em] text-white sm:text-5xl">Tell us what you’re shipping. We’ll map the way forward.</h2></div><a className="button-light shrink-0 justify-center" href="https://wa.me/9779761793977?text=Hello%20NSK%20Express%2C%20I%20need%20help%20planning%20a%20shipment." target="_blank" rel="noreferrer"><MessageCircle size={18} /> Chat on WhatsApp</a></div></div></section>
        </main>
    );
}
