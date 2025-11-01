import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Testimonials from './components/Testimonials';

export default function Home() {
  return (
    // El fondo blanco se aplica aquí, por eso el Navbar se ve blanco
    <main className="min-h-screen bg-white text-gray-900">
      <Navbar />
      <Hero />
      <Projects />
      <Testimonials />
    </main>
  );
}