import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Programmes from './pages/Programmes';
import Gallery from './pages/Gallery';
import GetInvolved from './pages/GetInvolved';

const titles = {
  '/': 'FutureMend Initiative',
  '/about': 'About | FutureMend Initiative',
  '/programmes': 'Programmes & Events | FutureMend Initiative',
  '/gallery': 'Gallery | FutureMend Initiative',
  '/get-involved': 'Get Involved | FutureMend Initiative',
};

function RouteEffects() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = titles[pathname] || 'FutureMend Initiative';
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <RouteEffects />
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/programmes" element={<Programmes />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/get-involved" element={<GetInvolved />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
