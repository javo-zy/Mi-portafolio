import Image from 'next/image';

// --- Datos de los proyectos ---
// Puedes modificar esto fácilmente cuando tengas más proyectos
const projects = [
  { 
    title: 'JAMBO APP', 
    subtitle: 'ExpoTech', 
    logoSrc: '/logo-jambo.png' // Asume que los logos están en /public
  },
  { 
    title: 'ResiSearch', 
    subtitle: 'Hackathon', 
    logoSrc: '/logo-resisearch.png' 
  },
  { 
    title: 'CHAMBI', 
    subtitle: 'Expo', 
    logoSrc: '/logo-chambi.png' 
  },
];

// --- Componente interno para la tarjeta de proyecto ---
// Un componente reutilizable solo para este archivo
const ProjectCard = ({ title, subtitle, logoSrc }) => (
  <div className="border border-gray-300 rounded-xl p-8 text-center shadow-sm bg-gray-50 hover:shadow-md transition-shadow">
    <Image
      src={logoSrc}
      alt={`${title} logo`}
      width={180}
      height={90}
      className="mx-auto mb-6 object-contain h-[90px]" // h-[90px] asegura altura uniforme
    />
    <h3 className="text-2xl font-semibold mb-1">{title}</h3>
    <p className="text-gray-500">{subtitle}</p>
  </div>
);


// --- Componente principal de Proyectos ---
export default function Projects() {
  return (
    // Añadimos el ID aquí para el anclaje del Navbar
    <section id="portfolio" className="container mx-auto px-4 py-16">
      
      {/* Título con línea divisoria */}
      <div className="relative text-center mb-12">
        <div className="absolute inset-0 flex items-center" aria-hidden="true">
          <div className="w-3/4 mx-auto border-t border-gray-300" />
        </div>
        <h2 className="relative inline-block bg-white px-6 text-xl text-gray-600">
          Some of my latest work
        </h2>
      </div>

      {/* Grid de Proyectos */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {/* Mapeamos los datos de los proyectos a las tarjetas */}
        {projects.map((p) => (
          <ProjectCard key={p.title} {...p} />
        ))}
      </div>
    </section>
  );
}