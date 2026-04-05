import { Link, Outlet } from "react-router-dom";
import LocationData from "./LocationData";
import { LocationProvider } from "../LocationContext";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import MatLink from '@mui/material/Link';
import Box from '@mui/material/Box';

function Home() {

    const linkStyle = {
        margin: "0 10px"
    };

    return (
        <Container>
            <Typography variant="h3">Home</Typography>
            <Box sx={{boxShadow: 2, padding: "5px", margin: "10px 0"}}>
                <Typography variant="h6">
                    <Link style={linkStyle} to={"/"} >Today</Link>{" "}
                    <Link style={linkStyle} to={"/FutureForecast"} >Future Forecast</Link>{" "}
                </Typography>
            </Box>
            <LocationProvider>
                <LocationData />
                <Outlet />
            </LocationProvider>
        </Container>
    );
}

export default Home;