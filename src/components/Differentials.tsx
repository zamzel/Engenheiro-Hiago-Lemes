import { Users, Palette, Clock, CheckCircle, Leaf } from 'lucide-react';

const differentials = [
  {
    icon: Users,
    title: 'Atendimento Personalizado',
    description: 'Cada cliente é único. Escuto suas necessidades e adapto as soluções ao seu perfil e estilo de vida.',
  },
  {
    icon: Palette,
    title: 'Projetos Sob Medida',
    description: 'Nenhum projeto é igual ao outro. Crio ambientes exclusivos que refletem sua personalidade.',
  },
  {
    icon: CheckCircle,
    title: 'Visão Técnica + Estética',
    description: 'Formação em engenharia garante projetos seguros, viáveis e esteticamente impecáveis.',
  },
  {
    icon: Clock,
    title: 'Cumprimento de Prazos',
    description: 'Planejamento rigoroso e gestão eficiente para entregar seu projeto no prazo acordado.',
  },
  {
    icon: Leaf,
    title: 'Soluções Sustentáveis',
    description: 'Compromisso com o meio ambiente através de materiais sustentáveis e soluções conscientes.',
  },
];

export default function Differentials() {
  return (
    <section className="py-20 bg-gradient-to-br from-emerald-900 to-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Meus Diferenciais
          </h2>
          <p className="text-xl text-emerald-200 max-w-2xl mx-auto">
            O que me torna a escolha certa para seu projeto
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {differentials.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl hover:bg-white/20 transition-all duration-300"
              >
                <Icon className="text-emerald-400 mb-4" size={40} />
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-300 leading-relaxed">{item.description}</p>
              </div>
            );
          })}

          <div className="bg-emerald-600 p-8 rounded-2xl flex flex-col justify-center items-center text-center">
            <p className="text-6xl font-bold mb-2">100%</p>
            <p className="text-xl font-semibold mb-2">Satisfação</p>
            <p className="text-emerald-100">Clientes satisfeitos com resultados que superam expectativas</p>
          </div>
        </div>
      </div>
    </section>
  );
}
