import Home from './pages/Home'
import { library } from '@fortawesome/fontawesome-svg-core';
import { fab } from '@fortawesome/free-brands-svg-icons';
import { fas } from '@fortawesome/free-solid-svg-icons';
import { far } from '@fortawesome/free-regular-svg-icons';
import { AnimationProvider } from './contexts/AnimationContext';
import Navbar from './comoponents/Navbar';
import Footer from './comoponents/Footer';
function App() {

  return (
    <AnimationProvider>
      <Navbar />
      <Home />
      <Footer />
    </AnimationProvider>
  )
}

export default App

library.add(fab, fas, far)