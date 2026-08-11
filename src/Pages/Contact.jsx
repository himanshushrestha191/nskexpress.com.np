import { useState } from "react";
import "../Styles/Home.css";

export default function Contact() {
    const [sent, setSent] = useState(false);

    const handleSubmit = (event) => {
        event.preventDefault();
        setSent(true);
        event.currentTarget.reset();
    };

    return (
        <main className="content-page feedback-layout">
            <section className="feedback-intro">
                <p className="eyebrow">Share feedback</p>
                <h1>Help make every forecast clearer.</h1>
                <p>Found something confusing, have a feature idea, or noticed weather that doesn’t match what you see outside? Tell us about it.</p>
                <div className="feedback-promise"><span aria-hidden="true">✓</span><p><strong>Thoughtful by default</strong><br />Your message is only used to improve the experience.</p></div>
            </section>

            <form className="feedback-form" onSubmit={handleSubmit}>
                {sent && <div className="success-message" role="status"><span>✓</span><p><strong>Thanks for the forecast check.</strong><br />Your feedback has been noted.</p></div>}
                <div className="field-row">
                    <label htmlFor="name">Name<input id="name" name="name" type="text" placeholder="Your name" required /></label>
                    <label htmlFor="email">Email<input id="email" name="email" type="email" placeholder="you@example.com" required /></label>
                </div>
                <label htmlFor="topic">What is this about?
                    <select id="topic" name="topic" defaultValue="idea">
                        <option value="idea">Feature idea</option>
                        <option value="forecast">Forecast accuracy</option>
                        <option value="accessibility">Accessibility</option>
                        <option value="other">Something else</option>
                    </select>
                </label>
                <label htmlFor="message">Message<textarea id="message" name="message" rows="6" placeholder="Tell us what happened or what would make Skycast more useful…" required /></label>
                <button className="primary-button" type="submit">Send feedback <span aria-hidden="true">→</span></button>
                <p className="form-note">Demo form — no personal information is sent or stored.</p>
            </form>
        </main>
    );
}
