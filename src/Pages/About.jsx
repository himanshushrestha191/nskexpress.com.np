import "../Styles/Home.css";

export default function About() {
    return (
        <main className="content-page">
            <section className="content-hero">
                <p className="eyebrow">About Skycast</p>
                <h1>Weather that helps you decide what to do next.</h1>
                <p>Skycast turns live forecast data into a calm, readable view of the hours and days ahead—without ads, noise, or a login.</p>
            </section>
            <section className="value-grid">
                <article><span>01</span><h2>Live conditions</h2><p>Current observations and forecasts refresh directly from global weather models.</p></article>
                <article><span>02</span><h2>Useful context</h2><p>Rain timing, feels-like temperature, UV, wind, and visibility are surfaced when they matter.</p></article>
                <article><span>03</span><h2>Built for anywhere</h2><p>Search locations worldwide, use your device location, and switch between Celsius and Fahrenheit.</p></article>
            </section>
            <section className="source-note">
                <div className="source-orbit" aria-hidden="true"><span /></div>
                <div><p className="eyebrow">The data</p><h2>Transparent by design</h2><p>Forecasts are provided by Open-Meteo and can change as new observations become available. Always follow official local guidance during severe weather.</p></div>
            </section>
        </main>
    );
}
