# Skycast Weather App

Skycast is a responsive, client-side React weather application. It uses React Router for the Home, About, and Contact views; Open-Meteo for current and forecast weather; and browser Local Storage to remember the selected temperature unit.

## API choice

The app uses the public [Open-Meteo Forecast API](https://open-meteo.com/en/docs) and its geocoding endpoint. Open-Meteo supplies JSON weather data without requiring an API key, which makes classroom setup simple. The homepage requests temperature, humidity, conditions, wind, visibility, precipitation, UV, sunrise, sunset, hourly data, and a seven-day forecast.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To create and inspect a production build, run:

```bash
npm run build
npm run preview
```

## Environment variables

No API key or `.env` file is required for the current Open-Meteo integration.

## Main features

- Three routes: `/`, `/about`, and `/contact`
- Shared navigation with React Router `NavLink`
- Six-city controlled selector plus city search and device location
- Asynchronous weather fetching with loading, refresh, and error states
- Celsius/Fahrenheit preference stored under `skycast-unit`
- Accessible contact form with paired labels and inputs
- Responsive layouts for desktop, tablet, and mobile screens

## Public repository

https://github.com/himanshushrestha191/weatherapp
