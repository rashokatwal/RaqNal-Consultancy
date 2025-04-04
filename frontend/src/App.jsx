import { BrowserRouter as Router, Route, Routes, useLocation, Navigate, Outlet } from "react-router-dom";
import { AnimationProvider } from './contexts/AnimationContext';
import { NavigationProvider } from './contexts/NavigationContext';
import { library } from '@fortawesome/fontawesome-svg-core';
import { fab } from '@fortawesome/free-brands-svg-icons';
import { fas } from '@fortawesome/free-solid-svg-icons';
import { far } from '@fortawesome/free-regular-svg-icons';
import Navbar from './comoponents/Navbar';
import Footer from './comoponents/Footer';
import Home from './pages/Home';
import Colleges from './pages/Colleges';
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import ScrollToTop from "./comoponents/ScrollToTop";
function App() {

  return (
    <Router>
        <ScrollToTop />
        <AnimationProvider>
          <NavigationProvider>
            <Navbar />
              <Routes>
                <Route exact path="/" element={<Home />} />
                <Route exact path="/colleges" element={<Colleges />} />
                <Route exact path="/services" element={<Services />} />
                <Route exact path="/contact" element={<Contact />} />
              </Routes>
            <Footer />
          </NavigationProvider>
        </AnimationProvider>
    </Router>
  )
}

export default App

library.add(fab, fas, far)