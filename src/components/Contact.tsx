import { Phone, MapPin } from 'lucide-react';

export default function Contact() {
  const handleWhatsAppClick = () => {
    window.open('https://api.whatsapp.com/send/?phone=5517997135030&text&type=phone_number&app_absent=0', '_blank');
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Vamos Conversar?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Entre em contato e vamos transformar seu espaço em algo extraordinário
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Informações de Contato
            </h3>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-emerald-100 p-3 rounded-lg">
                  <Phone className="text-emerald-700" size={24} />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Telefone</p>
                  <a
                    href="https://api.whatsapp.com/send/?phone=5517997135030&text&type=phone_number&app_absent=0"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 hover:text-emerald-700 transition-colors"
                  >
                    (17) 99713-5030
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-emerald-100 p-3 rounded-lg">
                  <MapPin className="text-emerald-700" size={24} />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Localização</p>
                  <p className="text-gray-600">Rua Fernando de Noronha, 320</p>
                  <p className="text-gray-600">Santa Fé do Sul, SP 15775000</p>
                </div>
              </div>
            </div>

            <div className="mt-8 p-6 bg-emerald-50 rounded-xl">
              <p className="text-gray-700 leading-relaxed">
                Estou pronto para ouvir suas ideias e transformá-las em realidade.
                Seja para um projeto residencial ou comercial, vamos criar juntos
                o espaço dos seus sonhos.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-emerald-50 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Entre em Contato
              </h3>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Entre em contato via WhatsApp.
                Estou disponível para discutir seu projeto e transformar suas ideias em realidade.
              </p>

              <button
                onClick={handleWhatsAppClick}
                className="w-full px-8 py-4 bg-green-600 text-white rounded-lg font-semibold text-lg hover:bg-green-700 transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
              >
                <Phone size={20} />
                Falar no WhatsApp
              </button>
            </div>

            <div className="bg-gray-50 p-8 rounded-2xl">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Horário de Atendimento
              </h3>
              <div className="space-y-2 text-gray-700">
                <p><strong>Segunda a Sexta:</strong> 9h às 18h</p>
                <p><strong>Sábado:</strong> 9h às 13h</p>
                <p><strong>Domingo:</strong> Fechado</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
