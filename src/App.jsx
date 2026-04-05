import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./components/Home"
import Today from "./components/Today"
import FutureForecast from "./components/FutureForecast"
import "./App.css"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />}>
          <Route path="/" element={<Today />} />
          <Route path="FutureForecast" element={<FutureForecast />}/>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
