import { Fragment, useContext, useEffect, useState } from "react";
import { LocationContext } from "../LocationContext";
import { getWeatherData } from "../scripts/index";
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";

function WeatherData(args) {

    // const styles {
    //     weatherData: {
    //         Card
    //     }
    // };

    const {forecastOption} = args;
    const {weatherData, city} = useContext(LocationContext);

    return (
        <Container id="weatherData" style={{display: "flex"}}>
            {(weatherData) && weatherData.map((weatherItem, wiIdx) => {
                if (forecastOption === "today" && wiIdx > 0)
                    return;
                return (
                    <Card key={wiIdx} className="weather-data">
                        <CardContent>
                            <Typography>{`${getDayName(weatherItem.dt)} ${weatherItem.main.temp} °C`}</Typography>
                            <Typography variant="body2">{`Feels like ${weatherItem.main.feels_like} °C`}</Typography>
                            <Typography variant="body2">{`Low/High ${weatherItem.main.temp_min}/${weatherItem.main.temp_max} °C`}</Typography>
                            {weatherItem.weather.map((value) => {
                                return (
                                    <p key={value.id}>
                                        <Typography variant="caption">{toProperString(value.description)}</Typography>
                                        <img src={`https://openweathermap.org/payload/api/media/file/${value.icon}.png`} alt="Weather Icon" width="50px" />
                                    </p>
                                );
                            })}
                        </CardContent>
                    </Card>
                )
            })}
        </Container>
    );

    function getDayName(dt) {
        return new Date(dt * 1000).toDateString().substring(0, 3);
    }

    function formatDate(dt) {
        return new Date(dt * 1000).toLocaleTimeString({}, {hour12: false})
    }

    function toProperString(str) {
        return str[0].toUpperCase() + str.slice(1);
    }
}

export default WeatherData;