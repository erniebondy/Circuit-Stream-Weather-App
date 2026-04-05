import Typography from "@mui/material/Typography";
import WeatherData from "./WeatherData";

function Today() {

    return (
        <>
        <Typography variant="h4">Today</Typography>
        <WeatherData forecastOption="today"/>
        </>
    );
}

export default Today;