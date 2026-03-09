import React from 'react';
import { motion } from 'motion/react';
import { NeumorphicCard } from './UI';
import { Dumbbell, Users, UserCheck, Activity, Apple } from 'lucide-react';

export const Services: React.FC = () => {
  const services = [
    {
      title: 'Musculação',
      desc: 'Treinos personalizados com equipamentos de ponta para hipertrofia e condicionamento.',
      icon: <Dumbbell size={32} />,
    },
    {
      title: 'Aulas Coletivas',
      desc: 'Zumba, FitDance, HIIT e muito mais para queimar calorias com diversão.',
      icon: <Users size={32} />,
    },
    {
      title: 'Personal Trainer',
      desc: 'Acompanhamento exclusivo para acelerar seus resultados com segurança.',
      icon: <UserCheck size={32} />,
    },
    {
      title: 'Avaliação Física',
      desc: 'Análise detalhada da sua composição corporal para traçar as melhores estratégias.',
      icon: <Activity size={32} />,
    },
    {
      title: 'Nutrição',
      desc: 'Orientação alimentar focada em performance e saúde integral.',
      icon: <Apple size={32} />,
    },
  ];

  return (
    <section id="servicos" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-4"
          >
            Serviços Personalizados para o Seu Objetivo
          </motion.h2>
          <div className="w-24 h-1 bg-blue-700 mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
            >
              <NeumorphicCard className="h-full group hover:neu-pressed transition-all duration-300">
                <div className="w-16 h-16 neu-flat rounded-2xl flex items-center justify-center mb-6 text-blue-700 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-600">{service.desc}</p>
              </NeumorphicCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
