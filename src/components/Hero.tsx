import React from 'react';
import { motion } from 'motion/react';
import { NeumorphicButton } from './UI';

export const Hero: React.FC = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Neumorphic Background Elements */}
      <div className="absolute top-[-10%] right-[-5%] w-96 h-96 rounded-full neu-flat-sm opacity-50 blur-3xl -z-10" />
      <div className="absolute bottom-[10%] left-[-5%] w-80 h-80 rounded-full neu-pressed opacity-30 blur-2xl -z-10" />

      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Transforme Sua Vida com a <span className="text-blue-700">Academias WayFitness</span>
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-lg">
            Seu caminho para saúde e bem-estar em Manaus. Infraestrutura moderna, profissionais qualificados e o ambiente ideal para você superar seus limites.
          </p>
          <div className="flex flex-wrap gap-4">
            <NeumorphicButton onClick={() => document.getElementById('contato')?.scrollIntoView()}>
              Conheça Nossos Planos
            </NeumorphicButton>
            <NeumorphicButton variant="secondary" onClick={() => document.getElementById('sobre')?.scrollIntoView()}>
              Saiba Mais
            </NeumorphicButton>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="neu-flat p-4 rounded-[3rem] rotate-3 hover:rotate-0 transition-transform duration-500">
            <img 
              src="https://sdmnoticias.sdmar.store/wp-content/uploads/2026/03/Captura-de-tela-2026-03-08-052641.png" 
              alt="Ambiente WayFitness" 
              className="rounded-[2.5rem] w-full h-auto shadow-2xl"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Floating Badge */}
          <div className="absolute -bottom-6 -left-6 neu-flat p-6 rounded-3xl animate-bounce">
            <span className="text-3xl font-bold block">10+</span>
            <span className="text-xs uppercase tracking-widest font-semibold text-gray-500">Anos de Excelência</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
