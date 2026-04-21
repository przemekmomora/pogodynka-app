"use client";

import { useEffect, useState } from "react";

const WMO_CODES: Record<number, { label: string; icon: string }> = {
  0:  { label: "Clear sky",        icon: "☀️" },
  1:  { label: "Mainly clear",     icon: "🌤️" },
  2:  { label: "Partly cloudy",    icon: "⛅" },
  3:  { label: "Overcast",         icon: "☁️" },
  45: { label: "Foggy",            icon: "🌫️" },
  48: { label: "Icy fog",          icon: "🌫️" },
  51: { label: "Light drizzle",    icon: "🌦️" },
  53: { label: "Drizzle",          icon: "🌦️" },
  55: { label: "Heavy drizzle",    icon: "🌧️" },
  61: { label: "Light rain",       icon: "🌧️" },
  63: { label: "Rain",             icon: "🌧️" },
  65: { label: "Heavy rain",       icon: "🌧️" },
  71: { label: "Light snow",       icon: "🌨️" },
  73: { label: "Snow",             icon: "❄️" },
  75: { label: "Heavy snow",       icon: "❄️" },
  80: { label: "Rain showers",     icon: "🌦️" },
  81: { label: "Rain showers",     icon: "🌧️" },
  82: { label: "Violent showers",  icon: "⛈️" },
  95: { label: "Thunderstorm",     icon: "⛈️" },
  99: { label: "Thunderstorm",     icon: "⛈️" },
};

type WeatherData = {
  temperature: number;
  weathercode: number;
};

export default function WeatherWidget() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=51.2465&longitude=22.5684&current_weather=true"
    )
      .then((r) => r.json())
      .then((data) => {
        setWeather({
          temperature: Math.round(data.current_weather.temperature),
          weathercode: data.current_weather.weathercode,
        });
      })
      .catch(() => setError(true));
  }, []);

  const condition = weather ? (WMO_CODES[weather.weathercode] ?? { label: "Unknown", icon: "🌡️" }) : null;

  return (
    <div className="relative w-[340px] h-[380px] rounded-[40px] overflow-hidden shadow-2xl select-none">
      {/* City background */}
      <img
        src="/lublin.jpg"
        alt="Lublin"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/70" />

      {/* Content */}
      <div className="relative h-full flex flex-col justify-between p-8 text-white">
        {/* Top — city name */}
        <div>
          <p className="text-xl font-medium tracking-wide opacity-90">Lublin</p>
          <p className="text-sm opacity-60 tracking-wider uppercase">Poland</p>
        </div>

        {/* Bottom — temp + condition */}
        <div className="flex items-end justify-between">
          {error ? (
            <p className="text-lg opacity-70">Unavailable</p>
          ) : !weather ? (
            <p className="text-5xl font-thin opacity-40 animate-pulse">--°</p>
          ) : (
            <>
              <p className="text-8xl font-thin leading-none tracking-tighter">
                {weather.temperature}°
              </p>
              <div className="text-right mb-2">
                <p className="text-4xl">{condition?.icon}</p>
                <p className="text-sm opacity-70 mt-1">{condition?.label}</p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
