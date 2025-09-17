import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Introduction from './components/Introduction';
import Equipment from './components/Equipment';
import Tactics from './components/Tactics';
import Community from './components/Community';
import BeginnerGuide from './components/BeginnerGuide';
import Gallery from './components/Gallery';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <Navigation />
      <main>
        <Hero />
        <Introduction />
        <Equipment />
        <Tactics />
        <Community />
        <BeginnerGuide />
        <Gallery />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}