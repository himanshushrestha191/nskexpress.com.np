export default function TransportScene() {
    return (
        <div className="transport-scene" role="img" aria-label="Animated airplane, freight train and cargo truck moving along international transport routes">
            <img className="transport-backdrop" src="/assets/transport-models/china-nepal-europe-background.webp" alt="" />
            <div className="transport-backdrop-shade" /><div className="transport-glow transport-glow--one" /><div className="transport-glow transport-glow--two" />
            <div className="transport-map" aria-hidden="true"><span>CHINA</span><i /><span>NEPAL</span><i /><span>EUROPE</span></div>
            <div className="air-lane" aria-hidden="true"><span className="air-trail" /><div className="vehicle vehicle--plane"><span className="vehicle-halo" /><img className="vehicle-model" src="/assets/transport-models/cargo-plane.webp" alt="" /><span className="vehicle-brand vehicle-brand--plane"><img src="/assets/nsk-logo.jpg" alt="" /><strong>NSK</strong></span><b>Priority air</b></div></div>
            <div className="rail-deck" aria-hidden="true"><span className="rail-line rail-line--one" /><span className="rail-line rail-line--two" /><span className="rail-sleepers" /><div className="vehicle vehicle--train"><img className="vehicle-model" src="/assets/transport-models/freight-train-v2.webp" alt="" /><span className="vehicle-brand vehicle-brand--train"><img src="/assets/nsk-logo.jpg" alt="" /><strong>NSK</strong></span><b>Cross-border rail</b></div></div>
            <div className="road-deck" aria-hidden="true"><span className="road-line" /><div className="vehicle vehicle--truck"><img className="vehicle-model" src="/assets/transport-models/cargo-truck-v2.webp" alt="" /><span className="vehicle-brand vehicle-brand--truck"><img src="/assets/nsk-logo.jpg" alt="" /><strong>NSK EXPRESS</strong></span><span className="vehicle-shadow" /><b>Door-to-door road</b></div></div>
            <div className="transport-stat transport-stat--top"><small>ONE NETWORK</small><strong>3 transport modes</strong></div>
            <div className="transport-stat transport-stat--bottom"><span className="live-dot" /><small>ROUTES ACTIVE</small></div>
        </div>
    );
}
