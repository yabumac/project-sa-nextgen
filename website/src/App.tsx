import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { VisionSection } from './components/VisionSection';
import { ConceptGallery } from './components/ConceptGallery';
import { RoadmapSection } from './components/RoadmapSection';
import { RolesSection } from './components/RolesSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <Navbar />
      <main id="main">
        <Hero />
        <VisionSection />
        <ConceptGallery />
        <RoadmapSection />
        <RolesSection />
      </main>
      <Footer />
    </div>
  );
}
