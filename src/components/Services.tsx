import { Home, Building2, Ruler, Hammer, Lightbulb, Maximize2 } from 'lucide-react';

const services = [
  {
    icon: Home,
    title: 'Design de Interiores Residencial',
    description: 'Projetos completos para residências, criando ambientes acolhedores, funcionais e que refletem seu estilo de vida.',
  },
  {
    icon: Building2,
    title: 'Design de Interiores Comercial',
    description: 'Ambientes corporativos que transmitem profissionalismo e identidade da marca, otimizando produtividade.',
  },
  {
    icon: Ruler,
    title: 'Projetos Executivos',
    description: 'Documentação técnica detalhada com plantas, especificações e detalhamentos para execução perfeita.',
  },
  {
    icon: Hammer,
    title: 'Acompanhamento de Obras',
    description: 'Supervisão técnica durante a execução, garantindo que o projeto seja implementado conforme planejado.',
  },
  {
    icon: Lightbulb,
    title: 'Consultoria em Interiores',
    description: 'Orientação especializada para escolha de materiais, cores, mobiliário e soluções de design.',
  },
  {
    icon: Maximize2,
    title: 'Otimização de Espaços',
    description: 'Soluções inteligentes para aproveitar ao máximo cada metro quadrado, com funcionalidade e estética.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Como Posso Ajudar
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Soluções completas em Design de Interiores para transformar seus espaços
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="bg-emerald-100 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                  <Icon className="text-emerald-700" size={32} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
