import Image from "next/image";
import React from "react";

export default function Home() {
  return (
    <div>
      
      <div className="relative h-[600px] w-full">
        <Image
          src="/images/imacc.png"
          alt="Décoration intérieure"
          fill
          className="object-cover"
          style={{ objectPosition: 'center' }}
          priority
        />
        <div className="absolute inset-0 bg-black/30"></div>
        
    
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Votre intérieur réinventé
            </h1>
            <p className="text-xl mb-8 max-w-2xl">
              Des solutions de décoration sur mesure pour chaque espace
            </p>
            <a 
              href="/projets" 
              className="inline-block bg-white text-gray-900 px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition"
            >
              Découvrir
            </a>
          </div>
        </div>
      </div>

      
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Pourquoi nous choisir ?
          </h2>
          
        </div>
      </section>
    </div>
  );
}