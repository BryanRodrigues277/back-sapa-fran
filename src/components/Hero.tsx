import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="pt-20 pb-8 px-4 text-center bg-white">
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 leading-tight text-center">
          Attendez ! Ne partez pas tout de suite...
        </h1>

        <h2 className="text-xl md:text-2xl font-medium text-gray-600 mb-6 text-center">
          Nous avons une offre <span className="text-red-600 font-semibold">spéciale</span> pour vous !
        </h2>

        <div className="bg-white p-8 rounded-2xl border-2 border-red-200 max-w-3xl mx-auto shadow-lg">
          <div className="text-center mb-4">
            <span className="text-4xl">👶</span>
          </div>
          <p className="text-base md:text-lg text-gray-700 leading-relaxed text-center">
            Nous avons remarqué que vous portez un <strong>intérêt aux chaussons pour bébé Amigurumi</strong>, et nous avons préparé une <strong>dernière remise de 50%</strong> pour vous, afin que vous ne manquiez pas cette opportunité de fabriquer vous-même d'adorables petits chaussons crochetés !
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;