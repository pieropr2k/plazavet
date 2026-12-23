import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import PhoneBand from './components/PhoneBand.jsx';
import Services from './components/Services.jsx';
import Packages from './components/Packages.jsx';
import Plans from './components/Plans.jsx';
import Gallery from './components/Gallery.jsx';
import About from './components/About.jsx';
import Differentiators from './components/Differentiators.jsx';
import Tips from './components/Tips.jsx';
import Reviews from './components/Reviews.jsx';
import FinalCta from './components/FinalCta.jsx';
import Location from './components/Location.jsx';
import Footer from './components/Footer.jsx';
import Fab from './components/Fab.jsx';

export default function App() {
  return (
    <>
      <Header />
      <main id="inicio">
        <Hero />
        <PhoneBand />
        <Services />
        <Packages />
        <Plans />
        <Gallery />
        <About />
        <Differentiators />
        <Tips />
        <Reviews />
        <FinalCta />
        <Location />
      </main>
      <Footer />
      <Fab />
    </>
  );
}
