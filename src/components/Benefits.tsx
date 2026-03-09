import React from 'react';
import { Video, Smartphone, Wrench, Users, Gift, Award } from 'lucide-react';

const Benefits: React.FC = () => {
  const benefits = [
    {
      icon: Video,
      title: "📺 Tutoriels Vidéo Étape par Étape",
      description: "Apprenez à crocheter des chaussons pour bébé Amigurumi, même si vous n'avez aucune expérience."
    },
    {
      icon: Smartphone,
      title: "📱 Accès Immédiat + App Mobile",
      description: "Apprenez où et quand vous voulez."
    },
    {
      icon: Wrench,
      title: "🧶 Matériel Simple",
      description: "Vous n'aurez besoin que de choses simples — Fil, aiguille et rembourrage."
    },
    {
      icon: Users,
      title: "💡 Parfait pour les Débutants",
      description: "Nul besoin de savoir crocheter. Idéal pour tous les âges, très facile à apprendre."
    },
    {
      icon: Gift,
      title: "🎁 4 Bonus Exclusifs",
      description: "Liste des fournisseurs, tarification, comment prendre de superbes photos et comment tout emballer avec élégance."
    },
    {
      icon: Award,
      title: "👶 Techniques de Crochet",
      description: "Apprenez à fabriquer des chaussons pour bébé Amigurumi avec des détails fins comme un professionnel."
    }
  ];

  return (
    <section className="py-12 px-4 bg-gray-50">
      <div className="container mx-auto max-w-6xl">
        <h3 className="text-3xl md:text-4xl font-black text-center text-gray-800 mb-10 leading-tight">
          Résumé de tout ce que vous allez recevoir
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon;
            return (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl hover:scale-105 transition-all duration-300 text-center"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="bg-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <IconComponent className="w-8 h-8 text-white" />
                </div>

                <h4 className="text-xl font-bold text-gray-800 mb-4 text-center">
                  {benefit.title}
                </h4>

                <p className="text-gray-600 leading-relaxed text-center">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Benefits;