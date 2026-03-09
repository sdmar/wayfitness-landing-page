import React from 'react';
import { motion } from 'motion/react';
import { NeumorphicCard, NeumorphicButton } from './UI';
import { MapPin, Phone, Clock, CreditCard, Smartphone } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <section id="contato" className="py-24 bg-[#f0f0f0]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-4"
          >
            Visite-nos ou Entre em Contato
          </motion.h2>
          <div className="w-24 h-1 bg-blue-700 mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <NeumorphicCard className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="neu-button p-3 rounded-xl text-blue-700">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Endereço</h4>
                  <p className="text-gray-600">Av. Epaminondas, 570 - Centro, Manaus - AM, 69010-090</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="neu-button p-3 rounded-xl text-blue-700">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Telefone</h4>
                  <p className="text-gray-600">(092) 3233-5086</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="neu-button p-3 rounded-xl text-blue-700">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Horário de Atendimento</h4>
                  <p className="text-gray-600">Segunda a Sexta: 06:00–22:00</p>
                  <p className="text-gray-600">Sábado: 09:00–13:00</p>
                </div>
              </div>
            </NeumorphicCard>

            <NeumorphicCard>
              <h4 className="font-bold text-lg mb-4 flex items-center gap-2">
                <CreditCard size={20} className="text-blue-700" />
                Pagamentos Aceitos
              </h4>
              <div className="flex flex-wrap gap-4">
                <div className="neu-button px-4 py-2 rounded-xl flex items-center gap-2 text-sm font-medium">
                  <CreditCard size={16} /> Cartão de Crédito
                </div>
                <div className="neu-button px-4 py-2 rounded-xl flex items-center gap-2 text-sm font-medium">
                  <CreditCard size={16} /> Cartão de Débito
                </div>
                <div className="neu-button px-4 py-2 rounded-xl flex items-center gap-2 text-sm font-medium">
                  <Smartphone size={16} /> NFC / Mobile
                </div>
              </div>
            </NeumorphicCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <NeumorphicCard className="h-full">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-sm font-semibold mb-2 ml-2">Nome Completo</label>
                  <input 
                    type="text" 
                    className="w-full neu-pressed px-6 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all"
                    placeholder="Seu nome"
                    aria-label="Nome Completo"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 ml-2">E-mail</label>
                  <input 
                    type="email" 
                    className="w-full neu-pressed px-6 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all"
                    placeholder="seu@email.com"
                    aria-label="E-mail"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 ml-2">Mensagem</label>
                  <textarea 
                    rows={4}
                    className="w-full neu-pressed px-6 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all"
                    placeholder="Como podemos ajudar?"
                    aria-label="Mensagem"
                  ></textarea>
                </div>
                <NeumorphicButton className="w-full py-4">
                  Enviar Mensagem
                </NeumorphicButton>
              </form>
            </NeumorphicCard>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 neu-flat p-4 rounded-[2rem]"
        >
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3983.923861213456!2d-60.0267246!3d-3.1148418!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x926c050a4f5f5f5f%3A0x5f5f5f5f5f5f5f5f!2sAv.%20Epaminondas%2C%20570%20-%20Centro%2C%20Manaus%20-%20AM%2C%2069010-090!5e0!3m2!1spt-BR!2sbr!4v1710000000000!5m2!1spt-BR!2sbr" 
            width="100%" 
            height="450" 
            style={{ border: 0, borderRadius: '1.5rem' }} 
            allowFullScreen 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Localização WayFitness"
          ></iframe>
        </motion.div>
      </div>
    </section>
  );
};
