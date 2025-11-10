export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <div className="max-w-2xl mx-auto text-center">
        <h1 className="text-4xl font-bold mb-4 text-gray-900">Hablemos</h1>
        <p className="text-lg text-gray-600 mb-12">
          ¿Tienes un proyecto en mente o solo quieres saludar? 
          Completa el formulario y me pondré en contacto contigo.
        </p>
      </div>

      {/* 👇 ¡AQUÍ ESTÁ LA ACTUALIZACIÓN!
        Añadimos 'action' y 'method' al formulario.
      */}
      <form 
        action="https://formspree.io/f/mgvrwlyy"
        method="POST"
        className="max-w-xl mx-auto bg-white p-8 rounded-lg shadow-md"
      >
        <div className="mb-6">
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
            Nombre
          </label>
          <input
            type="text"
            id="name"
            name="name" // 'name' es crucial para Formspree
            className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-3 border text-gray-900"
            placeholder="Tu Nombre"
            required
          />
        </div>
        
        <div className="mb-6">
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email" // 'name="email"' es crucial
            className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-3 border text-gray-900"
            placeholder="tu@email.com"
            required
          />
        </div>

        <div className="mb-6">
          <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
            Mensaje
          </label>
          <textarea
            id="message"
            name="message" // 'name' es crucial
            rows={5}
            className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-3 border text-gray-900"
            placeholder="Escribe tu mensaje aquí..."
            required
          ></textarea>
        </div>

        <div className="text-center">
          <button
            type="submit"
            className="inline-flex justify-center rounded-md border border-transparent bg-gray-900 py-3 px-8 text-sm font-medium text-white shadow-sm hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
          >
            Enviar Mensaje
          </button>
        </div>
      </form>
    </main>
  );
}