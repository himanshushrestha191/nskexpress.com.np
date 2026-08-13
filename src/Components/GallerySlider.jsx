import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";

const slides = [
    { src: "/assets/gallery/china-europe-rail-launch.png", eyebrow: "New trade routes", title: "Rail connections that open new markets.", body: "Modern China–Europe corridors create dependable alternatives for international cargo." },
    { src: "/assets/gallery/rail-container-terminal.png", eyebrow: "Freight coordination", title: "From terminal to destination, every handoff matters.", body: "Container planning and multimodal coordination keep high-volume shipments moving." },
    { src: "/assets/gallery/cross-border-freight-train.png", eyebrow: "Cross-border rail", title: "Built for scale. Planned for reliability.", body: "Long-haul rail solutions balance cost, capacity and dependable overland movement." },
    { src: "/assets/gallery/nsk-multimodal-network.png", eyebrow: "One connected network", title: "Air, rail and road—working as one journey.", body: "NSK brings the right transport modes together around your timing and cargo." },
    { src: "/assets/gallery/cargo-handling-team.png", eyebrow: "On-ground handling", title: "Care you can see at every stage.", body: "Professional cargo handling helps protect goods through collection, loading and delivery." },
];

export default function GallerySlider() {
    const [active, setActive] = useState(0);
    const [playing, setPlaying] = useState(true);
    const goTo = useCallback((index) => setActive((index + slides.length) % slides.length), []);

    useEffect(() => {
        if (!playing || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
        const timer = window.setInterval(() => setActive((index) => (index + 1) % slides.length), 3000);
        return () => window.clearInterval(timer);
    }, [playing]);

    return (
        <section className="gallery-section" aria-roledescription="carousel" aria-label="NSK Express logistics gallery">
            <div className="gallery-stage">
                {slides.map((slide, index) => (
                    <figure className={`gallery-slide ${index === active ? "gallery-slide--active" : ""}`} aria-hidden={index !== active} key={slide.src}>
                        <img src={slide.src} alt={index === active ? slide.title : ""} loading={index < 2 ? "eager" : "lazy"} />
                        <div className="gallery-shade" />
                        <figcaption className="gallery-caption">
                            <p className="eyebrow text-red-300">{slide.eyebrow}</p>
                            <h2>{slide.title}</h2>
                            <p>{slide.body}</p>
                        </figcaption>
                    </figure>
                ))}
                <div className="gallery-counter"><strong>0{active + 1}</strong><span>/</span><span>0{slides.length}</span></div>
                <div className="gallery-controls">
                    <button type="button" onClick={() => goTo(active - 1)} aria-label="Previous gallery image"><ArrowLeft size={18} /></button>
                    <button type="button" onClick={() => setPlaying((value) => !value)} aria-label={playing ? "Pause gallery" : "Play gallery"}>{playing ? <Pause size={17} /> : <Play size={17} />}</button>
                    <button type="button" onClick={() => goTo(active + 1)} aria-label="Next gallery image"><ArrowRight size={18} /></button>
                </div>
            </div>
            <div className="gallery-progress" aria-hidden="true">{slides.map((slide, index) => <button className={index === active ? "is-active" : ""} key={slide.src} type="button" tabIndex="-1" onClick={() => goTo(index)}><span style={{ animationPlayState: playing ? "running" : "paused" }} /></button>)}</div>
        </section>
    );
}
