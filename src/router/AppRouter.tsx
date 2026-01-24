import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import FlightsMonitoreoPage from "../pages/FlightsMonitoreoPage";
import { Navbar }from "../components/Navbar";
import { Footer } from "../components/Footer";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/flights" element={<FlightsMonitoreoPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
