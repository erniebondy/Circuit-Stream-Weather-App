import { useState, useContext, useEffect, Fragment} from "react";
import { getLocationData, getWeatherData } from "../scripts/index";
import { LocationContext } from "../LocationContext"
import { TextField, Button, RadioGroup, Radio, FormControlLabel, FormControl } from "@mui/material";

function LocationData() {

    const {locations, setLocations, city, setCity, setWeatherData} = useContext(LocationContext);
    const [cityName, setCityName] = useState("");

    useEffect(() => {
        if (city) {
            getWeatherData(city.lon, city.lat).then((value) => {
                setWeatherData(value);
            });
        }
    }, [city])

    async function displayLocationData(event) {
        const index = event.target.value;
        const selCity = locations[index];
        setCity(selCity);
    }
    
    async function handleSetLocation() {
        if (!cityName)
            return;
        setLocations(null);
        setLocations(await getLocationData(cityName));
    }

    return (
        <div id="location">
            <TextField id="city-name" label="City Name..." variant="standard" 
                onChange={(event) => {
                    const {value} = event.target;
                    if (value)
                        setCityName(value.trim());
                }}
                onKeyDown={(event) => { 
                    if (event.key === "Enter") 
                        handleSetLocation();
                }}
            />
            <Button variant="outlined" onClick={handleSetLocation}>Look up city</Button>
            {(locations) &&
                <RadioGroup id="specific-city" name="specific-city">
                    {locations.map((item, index)=> {
                        const id = `item-${index}`;
                        return (
                            <FormControlLabel 
                                key={index} 
                                value={index} 
                                control={<Radio />} 
                                label={`${item.name}, ${item.state} (${item.country})`}
                                onChange={displayLocationData}
                            />
                        );
                    })}
                </RadioGroup>
            }
        </div>
    );
}

export default LocationData;
