import React from 'react';
import { Instagram, Facebook, MessageCircle } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#f0f0f0] pt-20 pb-10 border-t border-black/5">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <img 
              src="https://sdmnoticias.sdmar.store/wp-content/uploads/2026/03/ChatGPT-Image-8-de-mar.-de-2026-05_11_12.png" 
              alt="WayFitness Logo" 
              className="h-16 w-auto mb-6"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
            <p className="text-gray-600 text-sm leading-relaxed">
              Sua melhor experiência em saúde e bem-estar no coração de Manaus. Transformando vidas através do movimento.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Navegação</h4>
            <ul className="space-y-4 text-sm text-gray-600">
              <li><a href="#inicio" className="hover:text-blue-700 transition-colors">Início</a></li>
              <li><a href="#sobre" className="hover:text-blue-700 transition-colors">Sobre Nós</a></li>
              <li><a href="#servicos" className="hover:text-blue-700 transition-colors">Serviços</a></li>
              <li><a href="#contato" className="hover:text-blue-700 transition-colors">Localização</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Suporte</h4>
            <ul className="space-y-4 text-sm text-gray-600">
              <li><a href="#contato" className="hover:text-blue-700 transition-colors">Contato</a></li>
              <li><a href="#" className="hover:text-blue-700 transition-colors">Política de Privacidade</a></li>
              <li><a href="#" className="hover:text-blue-700 transition-colors">Termos de Uso</a></li>
              <li><a href="#" className="hover:text-blue-700 transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Redes Sociais</h4>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/lojawayfitness_/" target="_blank" rel="noopener noreferrer" className="neu-button p-3 rounded-xl text-gray-600 hover:text-pink-600" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="neu-button p-3 rounded-xl text-gray-600 hover:text-blue-600" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="#" className="neu-button p-3 rounded-xl text-gray-600 hover:text-green-600" aria-label="WhatsApp">
                <MessageCircle size={20} />
              </a>
            </div>
            <div className="mt-8">
              <p className="text-sm font-bold mb-2">Fale Conosco</p>
              <p className="text-sm text-gray-600">(092) 3233-5086</p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-black/5 text-center">
          <p className="text-xs text-gray-500">
            © {currentYear} Academias WayFitness. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};
