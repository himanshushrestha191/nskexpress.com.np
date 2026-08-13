import { Banknote, ClipboardCheck, Container, Factory, Globe2, House, Plane, ReceiptText, Ship, Smartphone, TrainFront, Truck } from "lucide-react";

export const services = [
    { title: "Import / Export Services", short: "End-to-end freight", description: "Coordinated import and export movement across China, Nepal and beyond—from pickup to final delivery.", icon: Container },
    { title: "International Payments", short: "Cross-border support", description: "Secure transaction guidance and payment coordination to help international trade move with confidence.", icon: Banknote },
    { title: "VAT / Tax Support", short: "Compliance assistance", description: "Practical help with commercial documentation, VAT requirements and tax-related shipment records.", icon: ReceiptText },
    { title: "Reload / Top Up Service", short: "Fast assistance", description: "Quick, convenient mobile recharge and top-up support for customers managing business across borders.", icon: Smartphone },
    { title: "Supplier Sourcing", short: "Verified China & Asia", description: "Find dependable factories and suppliers, compare options and coordinate goods before shipping begins.", icon: Factory },
    { title: "Europe Cargo", short: "Nepal ⇄ Europe", description: "Supported cargo connections between Nepal and European markets through suitable air and multimodal routes.", icon: Globe2 },
    { title: "Customs Clearance", short: "Fast & compliant", description: "Accurate paperwork and border-processing support designed to reduce delays and avoid costly surprises.", icon: ClipboardCheck },
    { title: "Air Freight", short: "Fast & urgent", description: "Priority air cargo for time-sensitive goods with faster 3–5 day estimated transit.", icon: Plane },
    { title: "Sea Freight", short: "FCL & LCL", description: "Cost-efficient full-container and shared-container solutions for planned international shipments.", icon: Ship },
    { title: "Rail Freight", short: "Efficient overland", description: "Balanced speed and cost for suitable cross-border cargo routes and consolidated loads.", icon: TrainFront },
    { title: "Road Transport", short: "Cross-border delivery", description: "Reliable road freight coordination from warehouse collection through final destination handling.", icon: Truck },
    { title: "Door-to-Door Delivery", short: "Warehouse to your door", description: "One coordinated journey from a China warehouse to your business or delivery address in Nepal.", icon: House },
];

export const rates = [
    { mode: "Air", icon: Plane, transit: "3–5 days", note: "Best for urgent and compact shipments", items: [{ label: "China → Nepal", detail: "Per kg · air freight", price: "NPR 484", unit: "/ kg" }, { label: "Nepal → China", detail: "Per kg · air freight", price: "NPR 940", unit: "/ kg" }] },
    { mode: "Road", icon: Truck, transit: "~25 days", note: "Flexible cross-border general cargo", items: [{ label: "General cargo", detail: "All goods · volume based", price: "NPR 21,000", unit: "/ CBM" }] },
    { mode: "Sea", icon: Ship, transit: "~45 days", note: "Value-focused high-volume shipping", items: [{ label: "Normal / general cargo", detail: "Standard goods · volume based", price: "NPR 19,500", unit: "/ CBM" }, { label: "Cosmetics / restricted items", detail: "Special handling category", price: "NPR 21,000", unit: "/ CBM" }] },
];
