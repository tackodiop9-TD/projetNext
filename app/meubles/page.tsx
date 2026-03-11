import Image from "next/image";

export default function Meubles() {
  return (
    <div className="max-w-6xl mx-auto p-8">

      <h1 className="text-4xl font-bold text-center mb-10">
        Nos Meubles
      </h1>

      <div className="grid md:grid-cols-3 gap-8">

        {/* Salon */}
        <div className="bg-white shadow-lg rounded-lg overflow-hidden">
          <Image
            src="/images/imagesal1.jpg"
            alt="Salon"
            width={400}
            height={300}
            className="w-full h-60 object-cover"
          />
          <h2 className="text-xl font-semibold text-center p-4">
            Salon
          </h2>
        </div>

        {/* Chambre */}
        <div className="bg-white shadow-lg rounded-lg overflow-hidden">
          <Image
            src="/images/imagenextCHAMBRE1.jpg"
            alt="Chambre à coucher"
            width={400}
            height={300}
            className="w-full h-60 object-cover"
          />
          <h2 className="text-xl font-semibold text-center p-4">
            Chambre à coucher
          </h2>
        </div>

        {/* Table */}
        <div className="bg-white shadow-lg rounded-lg overflow-hidden">
          <Image
            src="/images/imagenext1.jpg"
            alt="Table à manger"
            width={400}
            height={300}
            className="w-full h-60 object-cover"
          />
          <h2 className="text-xl font-semibold text-center p-4">
            Table à manger
          </h2>
        </div>

      </div>

    </div>
  );
}