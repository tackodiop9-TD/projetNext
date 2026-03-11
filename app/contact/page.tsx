export default function Contact() {
  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Contactez-nous</h1>

      <form className="space-y-4">

        <div>
          <label className="block font-medium">Nom</label>
          <input
            type="text"
            placeholder="Votre nom"
            className="w-full border rounded-lg p-2"
          />
        </div>

        <div>
          <label className="block font-medium">Email</label>
          <input
            type="email"
            placeholder="Votre email"
            className="w-full border rounded-lg p-2"
          />
        </div>

        <div>
          <label className="block font-medium">Téléphone</label>
          <input
            type="tel"
            placeholder="Votre numéro"
            className="w-full border rounded-lg p-2"
          />
        </div>

        <div>
          <label className="block font-medium">Adresse</label>
          <input
            type="text"
            placeholder="Votre adresse"
            className="w-full border rounded-lg p-2"
          />
        </div>

        <div>
          <label className="block font-medium">Message</label>
          <textarea
            placeholder="Votre message"
            className="w-full border rounded-lg p-2"
            rows={4}
          ></textarea>
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
        >
          Envoyer
        </button>

      </form>
    </div>
  );
}