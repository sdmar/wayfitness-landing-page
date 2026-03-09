import React from 'react';
import { motion } from 'motion/react';
import { NeumorphicCard } from './UI';
import { CheckCircle2 } from 'lucide-react';

export const About: React.FC = () => {
  const values = [
    { title: 'Missão', desc: 'Promover saúde e qualidade de vida através de um atendimento humanizado e infraestrutura de ponta.' },
    { title: 'Visão', desc: 'Ser a rede de academias referência em bem-estar e resultados sustentáveis em toda a região de Manaus.' },
    { title: 'Valores', desc: 'Ética, compromisso com o aluno, inovação constante e paixão pelo movimento.' },
  ];

  const amenities = [
    'Banheiros Modernos',
    'Vestiários Equipados',
    'Área de Convivência',
    'Estacionamento Seguro',
    'Climatização Central',
    'Equipamentos de Última Geração',
  ];

  return (
    <section id="sobre" className="py-24 bg-[#f0f0f0]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-4"
          >
            Bem-vindo à WayFitness: Sua Jornada para a Saúde Começa Aqui
          </motion.h2>
          <div className="w-24 h-1 bg-blue-700 mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-lg text-gray-700 leading-relaxed">
              Fundada com o propósito de transformar vidas, a Academias WayFitness não é apenas um lugar para treinar, mas uma comunidade focada no seu crescimento pessoal e físico. Acreditamos que a saúde é o maior patrimônio de um ser humano.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Nossa unidade no Centro de Manaus oferece um ambiente acolhedor, seguro e motivador, onde cada aluno é tratado com exclusividade. Seja você um iniciante ou um atleta experiente, temos as ferramentas certas para o seu sucesso.
            </p>
            
            <div className="grid grid-cols-2 gap-4 pt-4">
              {amenities.map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="text-blue-700" size={20} />
                  <span className="font-medium text-gray-600">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="neu-flat p-2 rounded-3xl transform -rotate-2">
              <img 
                src="https://sdmnoticias.sdmar.store/wp-content/uploads/2026/03/Captura-de-tela-2026-03-08-052600.png" 
                alt="Treino na WayFitness" 
                className="rounded-2xl w-full h-full object-cover"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="neu-flat p-2 rounded-3xl transform translate-y-8 rotate-2">
              <img 
                src="https://sdmnoticias.sdmar.store/wp-content/uploads/2026/03/Captura-de-tela-2026-03-08-052641.png" 
                alt="Equipamentos WayFitness" 
                className="rounded-2xl w-full h-full object-cover"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {values.map((val, idx) => (
            <motion.div
              key={val.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
            >
              <NeumorphicCard className="h-full text-center">
                <h3 className="text-2xl font-bold mb-4 text-blue-800">{val.title}</h3>
                <p className="text-gray-600">{val.desc}</p>
              </NeumorphicCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
