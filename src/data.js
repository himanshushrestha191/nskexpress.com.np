import { ClipboardCheck, Container, Factory, House, Plane, Ship, TrainFront, Truck } from "lucide-react";

export const services = [
    { title: "Cargo shipping", short: "All cargo types", description: "Flexible cargo movement from China to Nepal and onward to Europe, planned around your shipment.", icon: Container },
    { title: "Sea freight", short: "FCL & LCL", description: "Cost-efficient full-container and shared-container solutions for planned international shipments.", icon: Ship },
    { title: "Air freight", short: "Fast & urgent", description: "Priority air cargo for time-sensitive goods with faster 3–5 day estimated transit.", icon: Plane },
    { title: "Rail freight", short: "Efficient overland", description: "Balanced speed and cost for suitable cross-border cargo routes and consolidated loads.", icon: TrainFront },
    { title: "Road transport", short: "Cross-border delivery", description: "Reliable road freight coordination from warehouse collection through final destination handling.", icon: Truck },
    { title: "Customs clearance", short: "Smooth documentation", description: "Import documentation and customs support designed to keep shipments moving with fewer surprises.", icon: ClipboardCheck },
    { title: "China sourcing", short: "Trusted suppliers", description: "Support finding reliable manufacturers and coordinating goods before international movement begins.", icon: Factory },
    { title: "Door-to-door", short: "Warehouse to your door", description: "One coordinated journey from a China warehouse to your business or delivery address in Nepal.", icon: House },
];

export const rates = [
    { mode: "Air", icon: Plane, transit: "3–5 days", note: "Best for urgent and compact shipments", items: [{ label: "China → Nepal", detail: "Per kg · air freight", price: "NPR 484", unit: "/ kg" }, { label: "Nepal → China", detail: "Per kg · air freight", price: "NPR 940", unit: "/ kg" }] },
    { mode: "Road", icon: Truck, transit: "~25 days", note: "Flexible cross-border general cargo", items: [{ label: "General cargo", detail: "All goods · volume based", price: "NPR 21,000", unit: "/ CBM" }] },
    { mode: "Sea", icon: Ship, transit: "~45 days", note: "Value-focused high-volume shipping", items: [{ label: "Normal / general cargo", detail: "Standard goods · volume based", price: "NPR 19,500", unit: "/ CBM" }, { label: "Cosmetics / restricted items", detail: "Special handling category", price: "NPR 21,000", unit: "/ CBM" }] },
];
