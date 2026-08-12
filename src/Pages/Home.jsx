import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import "../Styles/Home.css";

const DEFAULT_LOCATION = {
    latitude: 27.7172,
    longitude: 85.324,
    name: "Kathmandu",
    admin1: "Bagmati Province",
    country: "Nepal",
};

const CITY_OPTIONS = [
    DEFAULT_LOCATION,
    { latitude: 51.5072, longitude: -0.1276, name: "London", admin1: "England", country: "United Kingdom" },
    { latitude: 40.7128, longitude: -74.006, name: "New York", admin1: "New York", country: "United States" },
    { latitude: 35.6762, longitude: 139.6503, name: "Tokyo", admin1: "Tokyo", country: "Japan" },
    { latitude: -33.8688, longitude: 151.2093, name: "Sydney", admin1: "New South Wales", country: "Australia" },
    { latitude: 25.2048, longitude: 55.2708, name: "Dubai", admin1: "Dubai", country: "United Arab Emirates" },
];

const WEATHER_CODES = {
    0: ["Clear sky", "clear"],
    1: ["Mostly clear", "partly"],
    2: ["Partly cloudy", "partly"],
    3: ["Overcast", "cloud"],
    45: ["Foggy", "fog"],
    48: ["Rime fog", "fog"],
    51: ["Light drizzle", "rain"],
    53: ["Drizzle", "rain"],
    55: ["Heavy drizzle", "rain"],
    56: ["Freezing drizzle", "rain"],
    57: ["Heavy freezing drizzle", "rain"],
    61: ["Light rain", "rain"],
    63: ["Moderate rain", "rain"],
    65: ["Heavy rain", "rain"],
    66: ["Freezing rain", "rain"],
    67: ["Heavy freezing rain", "rain"],
    71: ["Light snow", "snow"],
    73: ["Snowfall", "snow"],
    75: ["Heavy snow", "snow"],
    77: ["Snow grains", "snow"],
    80: ["Light showers", "rain"],
    81: ["Rain showers", "rain"],
    82: ["Heavy showers", "rain"],
    85: ["Snow showers", "snow"],
    86: ["Heavy snow showers", "snow"],
    95: ["Thunderstorm", "storm"],
    96: ["Storm with hail", "storm"],
    99: ["Severe storm with hail", "storm"],
};

function getWeatherInfo(code, isDay = 1) {
    const [label, baseKind] = WEATHER_CODES[code] || ["Changing conditions", "cloud"];
    if (!isDay && baseKind === "clear") return { label: "Clear night", kind: "night" };
    if (!isDay && baseKind === "partly") return { label: "Partly cloudy", kind: "night-cloud" };
    return { label, kind: baseKind };
}

function WeatherIcon({ code, isDay = 1, size = "medium", label }) {
    const weather = getWeatherInfo(code, isDay);
    return (
        <span
            className={`weather-icon weather-icon--${weather.kind} weather-icon--${size}`}
            role="img"
            aria-label={label || weather.label}
        >
            <i className="weather-icon__sun" />
            <i className="weather-icon__moon" />
            <i className="weather-icon__cloud" />
            <span className="weather-icon__drops"><b /><b /><b /></span>
            <span className="weather-icon__snow"><b>•</b><b>•</b><b>•</b></span>
            <i className="weather-icon__bolt" />
            <span className="weather-icon__fog"><b /><b /><b /></span>
        </span>
    );
}

function formatLocal(timestamp, offset, options) {
    if (timestamp === undefined || timestamp === null) return "—";
    return new Intl.DateTimeFormat("en-US", { timeZone: "UTC", ...options })
        .format(new Date((timestamp + offset) * 1000));
}

function formatHour(timestamp, offset) {
    return formatLocal(timestamp, offset, { hour: "numeric" });
}

function formatTemp(value) {
    return Number.isFinite(value) ? `${Math.round(value)}°` : "—";
}

function compassDirection(degrees) {
    const points = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
    return points[Math.round((degrees || 0) / 45) % 8];
}

function uvLabel(value) {
    if (value < 3) return "Low";
    if (value < 6) return "Moderate";
    if (value < 8) return "High";
    if (value < 11) return "Very high";
    return "Extreme";
}

function locationSubtitle(location) {
    return [location.admin1, location.country].filter(Boolean).join(", ");
}

function Home() {
    const [location, setLocation] = useState(DEFAULT_LOCATION);
    const [unit, setUnit] = useState(() => localStorage.getItem("skycast-unit") || "celsius");
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState("");
    const [query, setQuery] = useState("");
    const [suggestions, setSuggestions] = useState([]);
    const [searching, setSearching] = useState(false);
    const [locating, setLocating] = useState(false);
    const [refreshKey, setRefreshKey] = useState(0);
    const searchRef = useRef(null);

    useEffect(() => {
        localStorage.setItem("skycast-unit", unit);
    }, [unit]);

    const fetchWeather = useCallback(async (signal) => {
        if (weather) setRefreshing(true);
        else setLoading(true);
        setError("");

        const temperatureUnit = unit === "fahrenheit" ? "fahrenheit" : "celsius";
        const windUnit = unit === "fahrenheit" ? "mph" : "kmh";
        const params = new URLSearchParams({
            latitude: location.latitude,
            longitude: location.longitude,
            current: [
                "temperature_2m", "relative_humidity_2m", "apparent_temperature", "is_day",
                "precipitation", "weather_code", "cloud_cover", "surface_pressure",
                "wind_speed_10m", "wind_direction_10m", "wind_gusts_10m", "visibility",
            ].join(","),
            hourly: [
                "temperature_2m", "precipitation_probability", "weather_code",
                "wind_speed_10m", "visibility",
            ].join(","),
            daily: [
                "weather_code", "temperature_2m_max", "temperature_2m_min", "sunrise", "sunset",
                "precipitation_probability_max", "uv_index_max", "wind_speed_10m_max",
            ].join(","),
            temperature_unit: temperatureUnit,
            wind_speed_unit: windUnit,
            timezone: "auto",
            timeformat: "unixtime",
            forecast_days: "7",
        });

        try {
            const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`, { signal });
            if (!response.ok) throw new Error("Weather service unavailable");
            const data = await response.json();
            setWeather(data);
        } catch (requestError) {
            if (requestError.name !== "AbortError") {
                setError("We couldn’t update the forecast. Check your connection and try again.");
            }
        } finally {
            if (!signal.aborted) {
                setLoading(false);
                setRefreshing(false);
            }
        }
    }, [location, unit, weather]);

    useEffect(() => {
        const controller = new AbortController();
        fetchWeather(controller.signal);
        return () => controller.abort();
        // refreshKey intentionally provides a manual refresh trigger.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [location, unit, refreshKey]);

    useEffect(() => {
        const trimmedQuery = query.trim();
        if (trimmedQuery.length < 2) {
            setSuggestions([]);
            setSearching(false);
            return undefined;
        }

        const controller = new AbortController();
        const timer = setTimeout(async () => {
            setSearching(true);
            try {
                const response = await fetch(
                    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(trimmedQuery)}&count=6&language=en&format=json`,
                    { signal: controller.signal },
                );
                if (!response.ok) throw new Error("Search unavailable");
                const data = await response.json();
                setSuggestions(data.results || []);
            } catch (requestError) {
                if (requestError.name !== "AbortError") setSuggestions([]);
            } finally {
                if (!controller.signal.aborted) setSearching(false);
            }
        }, 320);

        return () => {
            clearTimeout(timer);
            controller.abort();
        };
    }, [query]);

    const selectLocation = (place) => {
        setLocation({
            latitude: place.latitude,
            longitude: place.longitude,
            name: place.name,
            admin1: place.admin1 || place.admin2 || "",
            country: place.country || "",
        });
        setQuery("");
        setSuggestions([]);
        searchRef.current?.blur();
    };

    const handleSearchSubmit = (event) => {
        event.preventDefault();
        if (suggestions[0]) selectLocation(suggestions[0]);
    };

    const handleCityChange = (event) => {
        const nextLocation = CITY_OPTIONS.find((city) => city.name === event.target.value);
        if (nextLocation) setLocation(nextLocation);
    };

    const useCurrentLocation = () => {
        if (!navigator.geolocation) {
            setError("Location services aren’t supported here. Search for your city instead.");
            return;
        }

        setLocating(true);
        setError("");
        navigator.geolocation.getCurrentPosition(
            (position) => {
                setLocation({
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude,
                    name: "Current location",
                    admin1: "Live from your device",
                    country: "",
                });
                setLocating(false);
            },
            () => {
                setError("Location access was unavailable. Search for your city instead.");
                setLocating(false);
            },
            { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 },
        );
    };

    const derived = useMemo(() => {
        if (!weather) return null;
        const { current, hourly, daily, utc_offset_seconds: offset = 0 } = weather;
        const start = Math.max(0, hourly.time.findIndex((time) => time >= current.time));
        const hours = hourly.time.slice(start, start + 12).map((time, index) => ({
            time,
            temperature: hourly.temperature_2m[start + index],
            precipitation: hourly.precipitation_probability[start + index],
            code: hourly.weather_code[start + index],
            wind: hourly.wind_speed_10m[start + index],
        }));
        const days = daily.time.map((time, index) => ({
            time,
            code: daily.weather_code[index],
            high: daily.temperature_2m_max[index],
            low: daily.temperature_2m_min[index],
            precipitation: daily.precipitation_probability_max[index],
            uv: daily.uv_index_max[index],
            wind: daily.wind_speed_10m_max[index],
            sunrise: daily.sunrise[index],
            sunset: daily.sunset[index],
        }));
        const upcomingWetHour = hours.slice(1, 9).find((hour) => hour.precipitation >= 40);
        const weatherInfo = getWeatherInfo(current.weather_code, current.is_day);
        return { current, hours, days, offset, upcomingWetHour, weatherInfo };
    }, [weather]);

    useEffect(() => {
        if (!derived) return undefined;
        document.documentElement.dataset.weather = derived.weatherInfo.kind;
        return () => delete document.documentElement.dataset.weather;
    }, [derived]);

    if (loading && !weather) {
        return <WeatherSkeleton />;
    }

    if (!weather || !derived) {
        return (
            <main className="weather-page">
                <section className="empty-state">
                    <span className="empty-state__icon" aria-hidden="true">!</span>
                    <h1>Forecast temporarily unavailable</h1>
                    <p>{error || "We couldn’t load weather data right now."}</p>
                    <button className="primary-button" onClick={() => setRefreshKey((key) => key + 1)}>Try again</button>
                </section>
            </main>
        );
    }

    const { current, hours, days, offset, upcomingWetHour, weatherInfo } = derived;
    const today = days[0];
    const temperatureSymbol = unit === "fahrenheit" ? "F" : "C";
    const windSymbol = unit === "fahrenheit" ? "mph" : "km/h";
    const visibility = unit === "fahrenheit"
        ? `${(current.visibility / 1609.344).toFixed(1)} mi`
        : `${(current.visibility / 1000).toFixed(1)} km`;
    const sunProgress = Math.max(0, Math.min(100,
        ((current.time - today.sunrise) / Math.max(1, today.sunset - today.sunrise)) * 100,
    ));

    return (
        <main className="weather-page">
            <section className="weather-toolbar" aria-label="Weather controls">
                <label className="city-picker">
                    <span>City</span>
                    <select value={CITY_OPTIONS.some((city) => city.name === location.name) ? location.name : ""} onChange={handleCityChange}>
                        {!CITY_OPTIONS.some((city) => city.name === location.name) && <option value="">Current search</option>}
                        {CITY_OPTIONS.map((city) => (
                            <option key={city.name} value={city.name}>{city.name}, {city.country}</option>
                        ))}
                    </select>
                </label>
                <form className="location-search" onSubmit={handleSearchSubmit} role="search">
                    <span className="search-glyph" aria-hidden="true" />
                    <input
                        ref={searchRef}
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        onKeyDown={(event) => {
                            if (event.key === "Escape") {
                                setQuery("");
                                setSuggestions([]);
                                event.currentTarget.blur();
                            }
                        }}
                        placeholder="Search city or airport…"
                        aria-label="Search for a city or airport"
                        aria-expanded={Boolean(query.length >= 2)}
                        aria-controls="location-suggestions"
                        autoComplete="off"
                    />
                    {searching && <span className="search-spinner" aria-label="Searching" />}
                    {query.length >= 2 && (
                        <div className="search-results" id="location-suggestions">
                            {suggestions.length > 0 ? suggestions.map((place) => (
                                <button type="button" key={`${place.id}-${place.latitude}`} onClick={() => selectLocation(place)}>
                                    <span className="result-pin" aria-hidden="true" />
                                    <span>
                                        <strong>{place.name}</strong>
                                        <small>{[place.admin1, place.country].filter(Boolean).join(", ")}</small>
                                    </span>
                                </button>
                            )) : !searching && (
                                <p className="no-results">No matching places found</p>
                            )}
                        </div>
                    )}
                </form>

                <button className="location-button" type="button" onClick={useCurrentLocation} disabled={locating}>
                    <span className="location-glyph" aria-hidden="true" />
                    {locating ? "Locating…" : "Use my location"}
                </button>

                <div className="unit-toggle" aria-label="Temperature unit">
                    <button className={unit === "celsius" ? "active" : ""} onClick={() => setUnit("celsius")} aria-pressed={unit === "celsius"}>°C</button>
                    <button className={unit === "fahrenheit" ? "active" : ""} onClick={() => setUnit("fahrenheit")} aria-pressed={unit === "fahrenheit"}>°F</button>
                </div>
            </section>

            {error && (
                <div className="inline-alert" role="status">
                    <span aria-hidden="true">!</span>
                    <p>{error}</p>
                    <button onClick={() => setRefreshKey((key) => key + 1)}>Retry</button>
                </div>
            )}

            <section className={`current-card current-card--${weatherInfo.kind}`}>
                <div className="current-card__glow" aria-hidden="true" />
                <div className="current-heading">
                    <p className="eyebrow">Your forecast</p>
                    <h1>{location.name}</h1>
                    <p className="location-meta">
                        <span className="pin-dot" aria-hidden="true" />
                        {locationSubtitle(location) || "Weather near you"}
                    </p>
                    <div className="observation-status">
                        <span aria-hidden="true" />
                        Updated {formatLocal(current.time, offset, { hour: "numeric", minute: "2-digit" })}
                        <button className={refreshing ? "is-refreshing" : ""} onClick={() => setRefreshKey((key) => key + 1)} aria-label="Refresh forecast" disabled={refreshing}>↻</button>
                    </div>
                </div>

                <div className="current-condition">
                    <WeatherIcon code={current.weather_code} isDay={current.is_day} size="hero" />
                    <div>
                        <div className="temperature" aria-label={`${Math.round(current.temperature_2m)} degrees ${temperatureSymbol === "C" ? "Celsius" : "Fahrenheit"}`}>
                            {Math.round(current.temperature_2m)}<sup>°</sup>
                        </div>
                        <h2>{weatherInfo.label}</h2>
                        <p>Feels like {formatTemp(current.apparent_temperature)}</p>
                    </div>
                </div>

                <div className="today-range">
                    <div><span>High</span><strong>{formatTemp(today.high)}</strong></div>
                    <div className="range-line"><span style={{ width: `${Math.max(20, sunProgress)}%` }} /></div>
                    <div><span>Low</span><strong>{formatTemp(today.low)}</strong></div>
                </div>

                <div className="sun-cycle">
                    <div className="sun-cycle__labels">
                        <span><small>Sunrise</small>{formatLocal(today.sunrise, offset, { hour: "numeric", minute: "2-digit" })}</span>
                        <span><small>Sunset</small>{formatLocal(today.sunset, offset, { hour: "numeric", minute: "2-digit" })}</span>
                    </div>
                    <div className="sun-track"><span style={{ left: `${sunProgress}%` }} aria-hidden="true" /></div>
                </div>
            </section>

            <section className="outlook-strip">
                <div className="outlook-copy">
                    <span className="outlook-badge" aria-hidden="true">{upcomingWetHour ? "↓" : "✓"}</span>
                    <div>
                        <p className="eyebrow">Today’s outlook</p>
                        <h2>{upcomingWetHour
                            ? `Rain is possible around ${formatHour(upcomingWetHour.time, offset)}`
                            : "Comfortable conditions for the next several hours"}</h2>
                        <p>{upcomingWetHour
                            ? `${upcomingWetHour.precipitation}% chance of precipitation. Keep a light layer or umbrella nearby.`
                            : `A ${today.precipitation}% peak rain chance today, with winds up to ${Math.round(today.wind)} ${windSymbol}.`}</p>
                    </div>
                </div>
                <div className="outlook-facts">
                    <div><span>Feels like</span><strong>{formatTemp(current.apparent_temperature)}</strong></div>
                    <div><span>Rain chance</span><strong>{today.precipitation}%</strong></div>
                    <div><span>UV index</span><strong>{Math.round(today.uv)} · {uvLabel(today.uv)}</strong></div>
                </div>
            </section>

            <section className="panel hourly-panel">
                <div className="section-heading">
                    <div>
                        <p className="eyebrow">Next 12 hours</p>
                        <h2>Hourly forecast</h2>
                    </div>
                    <p>{formatLocal(current.time, offset, { weekday: "long", month: "long", day: "numeric" })}</p>
                </div>
                <div className="hourly-scroll" tabIndex="0" aria-label="Scrollable hourly forecast">
                    {hours.map((hour, index) => (
                        <article className={`hour-card ${index === 0 ? "is-now" : ""}`} key={hour.time}>
                            <span>{index === 0 ? "Now" : formatHour(hour.time, offset)}</span>
                            <WeatherIcon code={hour.code} isDay={hour.time >= today.sunrise && hour.time < today.sunset ? 1 : 0} size="small" />
                            <strong>{formatTemp(hour.temperature)}</strong>
                            <small><i aria-hidden="true">↓</i>{hour.precipitation}%</small>
                        </article>
                    ))}
                </div>
            </section>

            <div className="forecast-grid">
                <section className="panel forecast-panel">
                    <div className="section-heading">
                        <div>
                            <p className="eyebrow">Plan your week</p>
                            <h2>7-day forecast</h2>
                        </div>
                    </div>
                    <div className="daily-list">
                        {days.map((day, index) => {
                            const info = getWeatherInfo(day.code);
                            const width = Math.max(16, Math.min(100, ((day.high - day.low) / 20) * 100));
                            return (
                                <article className="day-row" key={day.time}>
                                    <div className="day-name">
                                        <strong>{index === 0 ? "Today" : formatLocal(day.time, offset, { weekday: "short" })}</strong>
                                        <span>{info.label}</span>
                                    </div>
                                    <WeatherIcon code={day.code} size="small" />
                                    <span className="rain-value"><i aria-hidden="true">↓</i>{day.precipitation}%</span>
                                    <div className="day-temperatures">
                                        <span>{formatTemp(day.low)}</span>
                                        <div><i style={{ width: `${width}%` }} /></div>
                                        <strong>{formatTemp(day.high)}</strong>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </section>

                <section className="panel details-panel">
                    <div className="section-heading">
                        <div>
                            <p className="eyebrow">Right now</p>
                            <h2>Weather details</h2>
                        </div>
                    </div>
                    <div className="details-grid">
                        <Metric icon="~" label="Wind" value={`${Math.round(current.wind_speed_10m)} ${windSymbol}`} note={`${compassDirection(current.wind_direction_10m)} · Gusts ${Math.round(current.wind_gusts_10m)}`} />
                        <Metric icon="•" label="Humidity" value={`${current.relative_humidity_2m}%`} note={current.relative_humidity_2m > 70 ? "Feels humid" : "Comfortable"} />
                        <Metric icon="◎" label="Visibility" value={visibility} note={current.visibility < 5000 ? "Reduced" : "Clear view"} />
                        <Metric icon="↧" label="Pressure" value={`${Math.round(current.surface_pressure)} hPa`} note="Surface pressure" />
                        <Metric icon="☼" label="UV index" value={`${Math.round(today.uv)}`} note={uvLabel(today.uv)} />
                        <Metric icon="☁" label="Cloud cover" value={`${current.cloud_cover}%`} note={current.cloud_cover > 70 ? "Mostly cloudy" : "Some clouds"} />
                    </div>
                </section>
            </div>

            <footer className="weather-footer">
                <p>Live forecast data from Open-Meteo</p>
                <p>{location.latitude.toFixed(2)}°, {location.longitude.toFixed(2)}° · {weather.timezone_abbreviation}</p>
            </footer>
        </main>
    );
}

function Metric({ icon, label, value, note }) {
    return (
        <article className="metric-card">
            <span className="metric-icon" aria-hidden="true">{icon}</span>
            <div><p>{label}</p><strong>{value}</strong><small>{note}</small></div>
        </article>
    );
}

function WeatherSkeleton() {
    return (
        <main className="weather-page weather-loading" aria-busy="true" aria-label="Loading live weather">
            <section className="weather-toolbar skeleton-toolbar"><span /><span /><span /></section>
            <section className="current-card skeleton-hero">
                <div><i /><i /><i /></div><b /><div><i /><i /></div>
            </section>
            <section className="panel skeleton-panel"><i /><div>{Array.from({ length: 7 }).map((_, index) => <span key={index} />)}</div></section>
            <p className="loading-label">Reading the sky over Kathmandu…</p>
        </main>
    );
}

export default Home;
