const API_KEY = "e5984b98a00b082cbc29744bba5dc1cd";

export async function getLocationData(cityName) {
    const limit = 0;
    const req = `http://api.openweathermap.org/geo/1.0/direct?q=${cityName}&limit=${limit}&appid=${API_KEY}`;
    const rsp = await fetch(req);
    const data = await rsp.json();
    return data;
}

export async function getWeatherData(longitude, latitude) {
    const req = `https://api.openweathermap.org/data/2.5/forecast?lat=${latitude}&lon=${longitude}&units=metric&appid=${API_KEY}`
    const rsp = await fetch(req);
    const data = await rsp.json();

    // Filter out extra time stamps
    const filtered = {};
    for (const wi of data.list) {
        const dateStr = wi.dt_txt.substring(0, wi.dt_txt.indexOf(" "));
        
        if (!Object.keys(filtered).includes(dateStr))
            filtered[dateStr] = wi
    }
    console.log(Object.values(filtered));

    return Object.values(filtered);
}