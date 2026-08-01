import Navbar from "./sections/Navbar";
import Hero from "./sections/Hero";
import AboutProject from "./sections/AboutProject";
import AboutJordan from "./sections/AboutJordan";
import JordanMap from "./sections/JordanMap";

import Landmarks from "./sections/Landmarks";
import ServiceIdeas from "./sections/ServiceIdeas";
import Footer from "./sections/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <AboutProject />
      <AboutJordan />
      <JordanMap />

      <Landmarks />
      <ServiceIdeas />
      <Footer />
    </>
  );
}

export default App;