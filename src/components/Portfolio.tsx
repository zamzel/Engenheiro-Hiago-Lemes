import { useState } from 'react';
import { X } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Living Moderno',
    category: 'Residencial',
    image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Ambiente integrado com design contemporâneo, priorizando conforto e funcionalidade.',
  },
  {
    id: 2,
    title: 'Escritório Corporativo',
    category: 'Comercial',
    image: '/portfolio/commercial/screenshot_1.png',
    description: 'Espaço de trabalho moderno e produtivo, com identidade visual marcante.',
  },
  {
    id: 3,
    title: 'Quarto Master',
    category: 'Residencial',
    image: 'https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Suíte elegante e aconchegante com tons neutros e iluminação planejada.',
  },
  {
    id: 4,
    title: 'Cozinha Gourmet',
    category: 'Residencial',
    image: 'https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Cozinha funcional e sofisticada, perfeita para quem ama cozinhar e receber.',
  },
  {
    id: 5,
    title: 'Projeto Comercial Premium',
    category: 'Comercial',
    image: '/portfolio/commercial/screenshot_2.png',
    description: 'Ambiente comercial sofisticado com design diferenciado e funcionalidade.',
  },
  {
    id: 6,
    title: 'Home Office',
    category: 'Residencial',
    image: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Escritório residencial produtivo e inspirador com design minimalista.',
  },
  {
    id: 7,
    title: 'Projeto Comercial Excellence',
    category: 'Comercial',
    image: '/portfolio/commercial/screenshot_3.png',
    description: 'Design comercial moderno com estratégia visual impactante.',
  },
  {
    id: 8,
    title: 'Projeto Comercial Prestige',
    category: 'Comercial',
    image: '/portfolio/commercial/screenshot_4.png',
    description: 'Solução comercial completa com acabamento de qualidade premium.',
  },
];

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const [filter, setFilter] = useState('Todos');

  const categories = ['Todos', 'Residencial', 'Comercial'];
  const filteredProjects = filter === 'Todos'
    ? projects
    : projects.filter(p => p.category === filter);

  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Portfólio
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Conheça alguns dos projetos que transformaram espaços e superaram expectativas
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  filter === category
                    ? 'bg-emerald-700 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer aspect-square"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <span className="inline-block px-3 py-1 bg-emerald-600 rounded-full text-sm mb-2">
                    {project.category}
                  </span>
                  <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                  <p className="text-sm text-gray-200">{project.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {selectedProject && (
          <div
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedProject(null)}
          >
            <div
              className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-10 bg-white rounded-full p-2 hover:bg-gray-100 transition-colors"
              >
                <X size={24} />
              </button>
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-96 object-cover"
              />
              <div className="p-8">
                <span className="inline-block px-3 py-1 bg-emerald-600 text-white rounded-full text-sm mb-4">
                  {selectedProject.category}
                </span>
                <h3 className="text-3xl font-bold text-gray-900 mb-4">
                  {selectedProject.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {selectedProject.description}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
