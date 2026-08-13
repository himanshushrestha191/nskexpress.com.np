import { Plane, TrainFront, Truck } from "lucide-react";

export default function TransportScene() {
    return (
        <div className="transport-scene" role="img" aria-label="Animated airplane, freight train and cargo truck moving along international transport routes">
            <div className="transport-glow transport-glow--one" /><div className="transport-glow transport-glow--two" />
            <div className="transport-map" aria-hidden="true"><span>CHINA</span><i /><span>NEPAL</span><i /><span>EUROPE</span></div>
            <div className="air-lane" aria-hidden="true"><span className="air-trail" /><div className="vehicle vehicle--plane"><span className="vehicle-halo" /><Plane size={54} strokeWidth={1.45} /><b>Priority air</b></div></div>
            <div className="rail-deck" aria-hidden="true"><span className="rail-line rail-line--one" /><span className="rail-line rail-line--two" /><span className="rail-sleepers" /><div className="vehicle vehicle--train"><span className="train-engine"><TrainFront size={30} /></span><span className="train-car" /><span className="train-car" /><span className="train-car" /><b>Cross-border rail</b></div></div>
            <div className="road-deck" aria-hidden="true"><span className="road-line" /><div className="vehicle vehicle--truck"><span className="truck-body"><Truck size={38} /></span><span className="vehicle-shadow" /><b>Door-to-door road</b></div></div>
            <div className="transport-stat transport-stat--top"><small>ONE NETWORK</small><strong>3 transport modes</strong></div>
            <div className="transport-stat transport-stat--bottom"><span className="live-dot" /><small>ROUTES ACTIVE</small></div>
        </div>
    );
}
