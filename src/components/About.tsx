import { Award, Target, Heart } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/image.png"
                alt="Hiago Lemes"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-emerald-700 text-white p-6 rounded-xl shadow-xl">
              <p className="text-4xl font-bold">10+</p>
              <p className="text-sm">Anos de experiência</p>
            </div>
          </div>

          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Quem Sou Eu
            </h2>

            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Sou <strong>Hiago Lemes</strong>, engenheiro com especialização em Design de Interiores,
              apaixonado por transformar espaços em ambientes únicos e funcionais que refletem
              a personalidade e necessidades de cada cliente.
            </p>

            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Minha formação em engenharia me permite unir técnica e estética, garantindo
              que cada projeto não seja apenas belo, mas também seguro, funcional e viável.
              Acredito que um bom design vai além da aparência: ele melhora a qualidade de vida.
            </p>

            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              Com experiência no desenvolvimento de projetos residenciais e comerciais,
              meu compromisso é com a <strong>qualidade</strong>, <strong>inovação</strong> e,
              principalmente, a <strong>satisfação do cliente</strong>.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="flex flex-col items-center text-center p-4 bg-gray-50 rounded-xl">
                <Award className="text-emerald-700 mb-3" size={32} />
                <h3 className="font-semibold text-gray-900">Excelência</h3>
                <p className="text-sm text-gray-600 mt-1">Compromisso com qualidade</p>
              </div>

              <div className="flex flex-col items-center text-center p-4 bg-gray-50 rounded-xl">
                <Target className="text-emerald-700 mb-3" size={32} />
                <h3 className="font-semibold text-gray-900">Precisão</h3>
                <p className="text-sm text-gray-600 mt-1">Visão técnica e detalhista</p>
              </div>

              <div className="flex flex-col items-center text-center p-4 bg-gray-50 rounded-xl">
                <Heart className="text-emerald-700 mb-3" size={32} />
                <h3 className="font-semibold text-gray-900">Paixão</h3>
                <p className="text-sm text-gray-600 mt-1">Dedicação em cada projeto</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
