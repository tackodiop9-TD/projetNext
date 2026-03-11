export default function Apropos() {
  return (
    <div className="max-w-6xl mx-auto p-8">

      <h1 className="text-4xl font-bold text-center mb-6">
        À propos de Homedeco
      </h1>

      <p className="text-lg text-gray-600 text-center mb-10">
        Homedeco est une entreprise spécialisée dans la vente de meubles
        modernes et élégants pour rendre votre maison confortable et unique.
      </p>

      <div className="grid md:grid-cols-2 gap-8">

        <div className="bg-gray-100 p-6 rounded-lg shadow">
          <h2 className="text-2xl font-semibold mb-3">Notre mission</h2>
          <p className="text-gray-600">
            Notre mission est d’offrir des meubles de qualité qui allient
            confort, design moderne et durabilité pour embellir votre maison.
          </p>
        </div>

        <div className="bg-gray-100 p-6 rounded-lg shadow">
          <h2 className="text-2xl font-semibold mb-3">Pourquoi nous choisir ?</h2>
          <ul className="list-disc ml-5 text-gray-600">
            <li>Meubles modernes et élégants</li>
            <li>Matériaux de haute qualité</li>
            <li>Prix accessibles</li>
            <li>Service client disponible</li>
          </ul>
        </div>

      </div>

    </div>
  );
}