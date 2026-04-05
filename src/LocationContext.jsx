import { createContext, useState } from "react";

export const LocationContext = createContext();

export function LocationProvider({children}) {
    const [locations, setLocations] = useState(null);
    const [city, setCity] = useState(null);
    const [weatherData, setWeatherData] = useState(null);

    return (
        <LocationContext.Provider value={{locations, setLocations, city, setCity, weatherData, setWeatherData}}>
            {children}
        </LocationContext.Provider>
    );
}