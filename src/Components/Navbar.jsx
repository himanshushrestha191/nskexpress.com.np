import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, MessageCircle, Phone, X } from "lucide-react";

const navItems = [["Home", "/"], ["Services", "/services"], ["Freight rates", "/rates"], ["About", "/about"], ["Contact", "/contact"]];

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => setMenuOpen(false), [location.pathname]);
    useEffect(() => {
        document.body.classList.toggle("menu-open", menuOpen);
        return () => document.body.classList.remove("menu-open");
    }, [menuOpen]);

    return (
        <>
            <div className="hidden bg-brand-navy text-white lg:block">
                <div className="site-container flex h-9 items-center justify-between text-[11px] font-semibold tracking-wide text-white/70">
                    <p>China <span className="mx-2 text-brand-red">⇄</span> Nepal <span className="mx-2 text-brand-red">⇄</span> Europe</p>
                    <div className="flex items-center gap-5">
                        <a className="top-link" href="tel:+9779714550152"><Phone size={13} /> +977 9714550152</a>
                        <a className="top-link" href="mailto:nskexpress.global@gmail.com">nskexpress.global@gmail.com</a>
                    </div>
                </div>
            </div>

            <header className="site-header">
                <nav className="site-container flex h-[74px] items-center justify-between" aria-label="Main navigation">
                    <Link className="group flex min-w-0 items-center gap-3" to="/" aria-label="NSK Express home">
                        <img className="h-12 w-12 rounded-full border border-slate-200 bg-white object-cover shadow-sm transition group-hover:scale-105" src="/assets/nsk-logo.jpg" alt="NSK Express logo" />
                        <span className="min-w-0 leading-none">
                            <strong className="block truncate font-display text-lg font-extrabold tracking-[-0.05em] text-brand-navy sm:text-xl">NSK <span className="text-brand-red">EXPRESS</span></strong>
                            <span className="mt-1 block text-[8px] font-bold uppercase tracking-[0.2em] text-slate-500 sm:text-[9px]">Logistics Pvt Ltd</span>
                        </span>
                    </Link>

                    <div className="hidden items-center gap-1 lg:flex">
                        {navItems.map(([label, to]) => <NavLink key={to} className={({ isActive }) => `nav-link ${isActive ? "nav-link--active" : ""}`} to={to} end={to === "/"}>{label}</NavLink>)}
                    </div>

                    <a className="button-primary hidden xl:inline-flex" href="https://wa.me/9779761793977?text=Hello%20NSK%20Express%2C%20I%20would%20like%20a%20freight%20quote." target="_blank" rel="noreferrer">Get a quote <ArrowUpRight size={16} /></a>

                    <button className="grid h-11 w-11 place-items-center rounded-xl border border-slate-200 bg-white text-brand-navy shadow-sm lg:hidden" type="button" aria-expanded={menuOpen} aria-controls="mobile-menu" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen((value) => !value)}>
                        {menuOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </nav>

                <div id="mobile-menu" className={`mobile-menu lg:hidden ${menuOpen ? "mobile-menu--open" : ""}`}>
                    <div className="site-container py-4">
                        <div className="grid gap-1">
                            {navItems.map(([label, to]) => <NavLink key={to} className={({ isActive }) => `mobile-nav-link ${isActive ? "mobile-nav-link--active" : ""}`} to={to} end={to === "/"}>{label}<ArrowUpRight size={16} /></NavLink>)}
                        </div>
                        <div className="mt-4 grid grid-cols-2 gap-2">
                            <a className="button-secondary justify-center" href="tel:+9779714550152"><Phone size={16} /> Call us</a>
                            <a className="button-primary justify-center" href="https://wa.me/9779761793977" target="_blank" rel="noreferrer"><MessageCircle size={16} /> WhatsApp</a>
                        </div>
                    </div>
                </div>
            </header>
        </>
    );
}
