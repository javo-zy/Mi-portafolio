import Image from 'next/image';

export default function Hero() {
  return (
    <section className="container mx-auto px-4 pt-10 pb-16">
      <div className="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-10">
        <h1 className="text-6xl lg:text-8xl font-extrabold order-2 md:order-1">
          JAVIER
        </h1>
        
        <div className="flex-shrink-0 order-1 md:order-2">
          <Image
            src="/images/javier.png" 
            alt="Foto de Javier Alas"
            width={350} 
            height={450}
            className="object-contain"
            priority 
          />
        </div>
        <h1 className="text-6xl lg:text-8xl font-extrabold order-3">
          ALAS
        </h1>
      </div>
    </section>
  );
}