import { Heart, Instagram, Mail, Phone } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">Hiago Lemes</h3>
            <p className="text-gray-400">
              Engenheiro especialista em Design de Interiores,
              transformando espaços em experiências únicas.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Links Rápidos</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() =>
                    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="text-gray-400 hover:text-emerald-400 transition-colors"
                >
                  Sobre
                </button>
              </li>
              <li>
                <button
                  onClick={() =>
                    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="text-gray-400 hover:text-emerald-400 transition-colors"
                >
                  Serviços
                </button>
              </li>
              <li>
                <button
                  onClick={() =>
                    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="text-gray-400 hover:text-emerald-400 transition-colors"
                >
                  Portfólio
                </button>
              </li>
              <li>
                <button
                  onClick={() =>
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="text-gray-400 hover:text-emerald-400 transition-colors"
                >
                  Contato
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contato</h4>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-center gap-2">
                <Mail size={16} />
                contato@hiagolemes.com.br
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} />
                (17) 99713-5030
              </li>
              <li className="flex items-center gap-2">
                <Instagram size={16} />
                <a
                  href="https://www.instagram.com/eng.hiagolemes?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-400 transition-colors"
                >
                  @eng.hiagolemes
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-400 flex items-center justify-center gap-2">
            {currentYear} Hiago Lemes. Desenvolvido com <Heart size={16} className="text-red-500 fill-current" />
          </p>
        </div>
      </div>
    </footer>
  );
}
