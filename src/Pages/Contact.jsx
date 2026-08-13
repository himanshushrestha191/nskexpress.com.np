import { useState } from "react";
import { ArrowUpRight, Building2, CheckCircle2, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";

const contactMethods = [[Phone, "Call the office", "+977 9714550152", "tel:+9779714550152"], [MessageCircle, "WhatsApp", "+977 9761793977", "https://wa.me/9779761793977"], [Mail, "Email", "nskexpress.global@gmail.com", "mailto:nskexpress.global@gmail.com"]];

export default function Contact() {
    const [sent, setSent] = useState(false);

    const handleSubmit = (event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const message = ["Hello NSK Express, I would like a freight quotation.", `Name: ${data.get("name")}`, `Phone: ${data.get("phone")}`, `Route: ${data.get("route")}`, `Service: ${data.get("service")}`, `Cargo details: ${data.get("message")}`].join("\n");
        window.open(`https://wa.me/9779761793977?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
        setSent(true);
    };

    return (
        <main>
            <section className="page-hero"><div className="site-container py-16 lg:py-24" data-reveal><p className="eyebrow">Contact NSK Express</p><h1 className="page-title mt-5 max-w-5xl text-brand-navy">Let’s plan the <span className="text-brand-red">right route.</span></h1><p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">Share a few shipment details. Your message will open securely in WhatsApp so you can speak directly with our Kathmandu team.</p></div></section>
            <section className="section-space bg-white pt-4 sm:pt-10">
                <div className="site-container grid gap-8 lg:grid-cols-[.75fr_1.25fr] lg:gap-12">
                    <aside className="space-y-4" data-reveal>
                        {contactMethods.map(([Icon, label, value, href]) => <a className="contact-card group" href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined} key={label}><span className="service-icon service-icon--small"><Icon size={19} /></span><span className="min-w-0"><small className="block text-[10px] font-extrabold uppercase tracking-[0.14em] text-slate-400">{label}</small><strong className="mt-1 block break-all text-sm text-brand-navy sm:text-base">{value}</strong></span><ArrowUpRight className="ml-auto shrink-0 text-slate-300 transition group-hover:text-brand-red" size={17} /></a>)}
                        <div className="rounded-[24px] bg-brand-navy p-6 text-white"><Building2 size={22} className="text-brand-red" /><p className="mt-5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-white/40">Kathmandu office</p><p className="mt-2 font-display text-xl font-extrabold">Kathmandu, Nepal</p><p className="mt-2 text-sm text-white/55">P.O. Box 13485 · Office: +977 1 5362666</p></div>
                    </aside>
                    <form className="quote-form" onSubmit={handleSubmit} data-reveal>
                        <div className="flex items-start justify-between gap-5"><div><p className="eyebrow">Quick quote request</p><h2 className="mt-3 font-display text-2xl font-extrabold text-brand-navy sm:text-3xl">Tell us about your cargo.</h2></div><span className="hidden h-11 w-11 place-items-center rounded-full bg-red-50 text-brand-red sm:grid"><Send size={19} /></span></div>
                        {sent && <div className="mt-6 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800" role="status"><CheckCircle2 className="mt-0.5 shrink-0" size={18} /><p><strong>Quote message prepared.</strong><br />Continue in the WhatsApp window to send it to NSK Express.</p></div>}
                        <div className="mt-7 grid gap-5 sm:grid-cols-2">
                            <label className="form-field">Full name<input name="name" type="text" autoComplete="name" placeholder="Your name" required /></label>
                            <label className="form-field">Phone / WhatsApp<input name="phone" type="tel" autoComplete="tel" placeholder="Your contact number" required /></label>
                            <label className="form-field">Route<select name="route" defaultValue="China → Nepal"><option>China → Nepal</option><option>Nepal → China</option><option>Nepal → Europe</option><option>Europe → Nepal</option><option>Other route</option></select></label>
                            <label className="form-field">Preferred service<select name="service" defaultValue="Please recommend"><option>Please recommend</option><option>Import / Export Services</option><option>International Payments</option><option>VAT / Tax Support</option><option>Reload / Top Up Service</option><option>Supplier Sourcing</option><option>Europe Cargo</option><option>Customs Clearance</option><option>Air Freight</option><option>Sea Freight</option><option>Road Transport</option><option>Rail Freight</option><option>Door-to-Door Delivery</option></select></label>
                        </div>
                        <label className="form-field mt-5">Cargo details<textarea name="message" rows="5" placeholder="What are you shipping? Add weight, volume, pickup city and preferred timing if known." required /></label>
                        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"><p className="text-xs leading-5 text-slate-400">No data is stored on this website. You review the message before sending it in WhatsApp.</p><button className="button-primary shrink-0 justify-center" type="submit">Continue to WhatsApp <ArrowUpRight size={17} /></button></div>
                    </form>
                </div>
            </section>
            <section className="bg-surface-blue py-12 sm:py-16"><div className="site-container overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm" data-reveal><div className="flex items-center gap-3 border-b border-slate-100 p-5 sm:p-6"><MapPin size={20} className="text-brand-red" /><div><h2 className="font-display text-lg font-extrabold text-brand-navy">Find us in Kathmandu</h2><p className="text-xs text-slate-500">NSK Express Logistics Pvt Ltd</p></div></div><iframe className="h-[320px] w-full border-0 sm:h-[400px]" title="Map showing Kathmandu, Nepal" src="https://www.google.com/maps?q=Kathmandu%2C%20Nepal&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div></section>
        </main>
    );
}
