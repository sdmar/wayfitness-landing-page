import React from 'react';
import { motion } from 'motion/react';
import { NeumorphicCard } from './UI';
import { Star, Quote } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const testimonials = [
    {
      name: 'Samarony Batista',
      text: 'A WayFitness mudou minha rotina. O atendimento é excelente e os equipamentos são de primeira linha.',
      img: 'https://lh3.googleusercontent.com/a-/ALV-UjU1VVa9IGmx0FqLeVyqjXYHp0xOz_N6Tm3keEXfdZUcMfeHSLDG5w=w29-h29-p-rp-mo-ba4-br100',
    },
    {
      name: 'Cristovao Neto',
      text: 'Melhor academia do Centro de Manaus. Ambiente climatizado e profissionais que realmente se importam.',
      img: 'https://lh3.googleusercontent.com/a-/ALV-UjXbr2c0bybvjX5tivtcRhcS_ibOw855X5qxlEVTC8d_1qnEiO1F=w29-h29-p-rp-mo-ba3-br100',
    },
    {
      name: 'Mateus Lucas',
      text: 'Os planos são justos e a variedade de aulas coletivas é o diferencial. Recomendo muito!',
      img: 'https://lh3.googleusercontent.com/a/ACg8ocIxjDxIN0uWadqIoLV-Zf8P_NAAAJYhil9HFCZb9SyJXxRTOQ=w29-h29-p-rp-mo-ba3-br100',
    },
    {
      name: 'Moisés Martins',
      text: 'Treino aqui há 2 anos e os resultados são visíveis. O acompanhamento dos instrutores é nota 10.',
      img: 'https://lh3.googleusercontent.com/a-/ALV-UjWAzWDatSEVj-oK_B33fIABpU2u-tL19qR_1NAqnM-Omq9ETClL5Q=w29-h29-p-rp-mo-ba5-br100',
    },
    {
      name: 'Karla Leite',
      text: 'Amo as aulas de FitDance! A energia é contagiante e o espaço é super organizado.',
      img: 'https://lh3.googleusercontent.com/a-/ALV-UjXziQgbZO_Z8CJc8plAd-4jV0ribKSfFVAb00Xo20G6S4ziO3NKBQ=w29-h29-p-rp-mo-ba3-br100',
    },
    {
      name: 'Victor Leandro',
      text: 'Infraestrutura impecável. É motivador treinar em um lugar tão bem cuidado e moderno.',
      img: 'https://lh3.googleusercontent.com/a-/ALV-UjVeix2biDd1L9hxM-B5KlS8DKB6XZrxcOK2Vr0xHe9iLnQ8bSllpA=w29-h29-p-rp-mo-ba3-br100',
    },
  ];

  return (
    <section id="testemunhos" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-4"
          >
            O Que Nossos Alunos Dizem
          </motion.h2>
          <div className="w-24 h-1 bg-blue-700 mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((test, idx) => (
            <motion.div
              key={test.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
            >
              <NeumorphicCard className="relative pt-12">
                <div className="absolute top-6 right-6 text-blue-100">
                  <Quote size={48} />
                </div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="neu-pressed p-1 rounded-full">
                    <img 
                      src={test.img} 
                      alt={test.name} 
                      className="w-14 h-14 rounded-full object-cover"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold">{test.name}</h4>
                    <div className="flex text-yellow-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} fill="currentColor" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 italic leading-relaxed">"{test.text}"</p>
              </NeumorphicCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
