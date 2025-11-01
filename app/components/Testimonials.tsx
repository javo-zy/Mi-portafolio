import Image from 'next/image';

export default function Testimonials() {
  return (
    <section className="container mx-auto px-4 py-16">
      {/* Título con línea divisoria */}
      <div className="relative text-center mb-8">
        <div className="absolute inset-0 flex items-center" aria-hidden="true">
          <div className="w-3/4 mx-auto border-t border-gray-300" />
        </div>
        <h2 className="relative inline-block bg-white px-6 text-xl text-gray-600">
          Testimonials
        </h2>
      </div>
      
      <p className="text-center text-lg text-gray-600 mb-10">
        People I've worked with have said some nice things...
      </p>

      {/* Testimonio */}
      <div className="max-w-2xl mx-auto text-center">
        <Image
          src="/images/angie.png" 
          alt="Avatar de testimonio"
          width={80}
          height={80}
          className="rounded-full mx-auto mb-5"
        />
        <blockquote className="text-gray-700 italic text-lg leading-relaxed">
          "Javier Alas is committed to his work and proactive in his
          activities. He always strives to do his job in the best way
          possible and makes an effort to understand things that he finds
          difficult."
        </blockquote>
      </div>
    </section>
  );
}