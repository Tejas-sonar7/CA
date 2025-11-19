import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { ServicePage } from "./components/ServicePage";
import AllServices from "./components/AllServices";
import { useParams } from "react-router-dom";
import {Footer} from "./components/Footer";

import Home from "./pages/Home";
import  AboutSection from "./pages/About";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/services" element={<AllServices />} />

        <Route path="/services/:id" element={<DynamicServicePage />} />

        <Route path="/about" element={< AboutSection />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

function DynamicServicePage() {
  const { id } = useParams();
  return <ServicePage id={id!} />;
}
