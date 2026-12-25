import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProgressTracker } from './components/ProgressTracker';
import { RemakeComparison } from './components/RemakeComparison';
import { VisionSection } from './components/VisionSection';
import { ConceptGallery } from './components/ConceptGallery';
import { RoadmapSection } from './components/RoadmapSection';
import { ContributorRace } from './components/ContributorRace';
import { RolesSection } from './components/RolesSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <Navbar />
      <main id="main">
        <Hero />
        <ProgressTracker />
        <RemakeComparison />
        <VisionSection />
        <ConceptGallery />
        <RoadmapSection />
        <ContributorRace />
        <RolesSection />
      </main>
      <Footer />
    </div>
  );
}
