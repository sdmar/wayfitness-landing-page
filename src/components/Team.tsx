import React from 'react';
import { motion } from 'motion/react';
import { NeumorphicCard } from './UI';
import { Instagram, Linkedin } from 'lucide-react';

export const Team: React.FC = () => {
  const team = [
    {
      name: 'Ricardo Silva',
      role: 'Coordenador Técnico',
      bio: 'Especialista em Fisiologia do Exercício com 15 anos de experiência.',
      img: 'https://picsum.photos/seed/coach1/400/400',
    },
    {
      name: 'Juliana Costa',
      role: 'Instrutora de Coletivas',
      bio: 'Referência em ritmos e treinamento funcional de alta intensidade.',
      img: 'https://picsum.photos/seed/coach2/400/400',
    },
    {
      name: 'Marcos Oliveira',
      role: 'Personal Trainer',
      bio: 'Focado em reabilitação física e fortalecimento muscular.',
      img: 'https://picsum.photos/seed/coach3/400/400',
    },
    {
      name: 'Fernanda Lima',
      role: 'Nutricionista Esportiva',
      bio: 'Especialista em dietas para performance e emagrecimento saudável.',
      img: 'https://picsum.photos/seed/coach4/400/400',
    },
  ];

  return (
    <section id="equipe" className="py-24 bg-[#f0f0f0]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-4"
          >
            Profissionais Dedicados ao Seu Sucesso
          </motion.h2>
          <div className="w-24 h-1 bg-blue-700 mx-auto rounded-full" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, idx) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
            >
              <NeumorphicCard className="text-center p-4">
                <div className="neu-pressed p-2 rounded-2xl mb-6 inline-block">
                  <img 
                    src={member.img} 
                    alt={member.name} 
                    className="w-48 h-48 rounded-xl object-cover"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                <p className="text-blue-700 font-semibold text-sm mb-4">{member.role}</p>
                <p className="text-gray-600 text-sm mb-6">{member.bio}</p>
                <div className="flex justify-center gap-4">
                  <a href="#" className="neu-button p-2 rounded-lg text-gray-500 hover:text-blue-600">
                    <Instagram size={18} />
                  </a>
                  <a href="#" className="neu-button p-2 rounded-lg text-gray-500 hover:text-blue-600">
                    <Linkedin size={18} />
                  </a>
                </div>
              </NeumorphicCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
