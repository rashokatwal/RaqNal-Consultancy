import { BrowserRouter as Router, Route, Routes, useLocation, Navigate, Outlet, BrowserRouter } from "react-router-dom";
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
import { AnimatePresence } from "framer-motion";
import CollegeDetails from "./pages/CollegeDetails";
import Login from "./pages/Login";

const MainLayout = () => {
  const location = useLocation();
  const dontShowFooterAndNavbar = ["/login"];
  
  return (
    <>
      <ScrollToTop />
      <AnimationProvider>
        <NavigationProvider>
          {!dontShowFooterAndNavbar.includes(location.pathname) && <Navbar />}
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Home />} />
              <Route path="/colleges" element={<Colleges />} />
              <Route path="/services" element={<Services />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/college/:name" element={<CollegeDetails />} />
              <Route path="/login" element={<Login />} />
            </Routes>
          </AnimatePresence>
          {!dontShowFooterAndNavbar.includes(location.pathname) && <Footer />}
        </NavigationProvider>
      </AnimationProvider>
    </>
  );
}

function App() {

  return (
    <BrowserRouter>
      <MainLayout />
    </BrowserRouter>
  );
}

export default App

library.add(fab, fas, far)