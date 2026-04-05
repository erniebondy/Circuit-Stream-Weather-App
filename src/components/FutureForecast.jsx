import WeatherData from "./WeatherData";
import Typography from "@mui/material/Typography";

function FutureForecast() {
    
    return (
        <>
        <Typography variant="h4">Future Forecast</Typography>
        <WeatherData forecastOption="all"/>
        </>
    );
}

export default FutureForecast;