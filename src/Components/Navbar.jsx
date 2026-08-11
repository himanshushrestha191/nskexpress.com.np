import { NavLink } from "react-router-dom";
import "../Styles/Navbar.css";

export default function Navbar() {
    return (
        <header className="site-header">
            <nav className="navbar" aria-label="Main navigation">
                <NavLink className="brand" to="/" aria-label="Skycast weather home">
                    <span className="brand-mark" aria-hidden="true">
                        <span />
                    </span>
                    <span>Skycast</span>
                </NavLink>

                <div className="nav-links">
                    <NavLink to="/" end>Forecast</NavLink>
                    <NavLink to="/about">About</NavLink>
                    <NavLink to="/contact">Feedback</NavLink>
                </div>

                <div className="live-status" aria-label="Live weather data">
                    <span aria-hidden="true" />
                    Live weather
                </div>
            </nav>
        </header>
    );
}
