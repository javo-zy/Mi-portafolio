import Image from 'next/image';
import Link from 'next/link'; // 1. Importa Link
import { FaTwitter, FaLinkedin, FaFacebook, FaInstagram } from 'react-icons/fa';

export default function Navbar() {
  return (
    <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
      {/* 2. Logo ahora enlaza a la raíz (homepage) */}
      <Link href="/" className="w-10 h-10">
        <Image src="/images/rubik.png" alt="Logo" width={40} height={40} />
      </Link>

      {/* 3. Links de Navegación actualizados */}
      <div className="hidden md:flex gap-8 font-medium">
        <Link href="/#about" className="hover:text-gray-500">about</Link>
        <Link href="/#studies" className="hover:text-gray-500">studies</Link>
        {/* Asumiendo que "latest work" es tu portafolio */}
        <Link href="/#portfolio" className="hover:text-gray-500">portafolio</Link>
        {/* Este es el link a la nueva página */}
        <Link href="/contact" className="hover:text-gray-500">contact</Link>
      </div>

      {/* Íconos Sociales (estos siguen siendo <a> porque son enlaces externos) */}
      <div className="flex gap-5 text-xl">
        <a href="#" aria-label="Twitter" className="hover:text-gray-500"><FaTwitter /></a>
        <a href="#" aria-label="LinkedIn" className="hover:text-gray-500"><FaLinkedin /></a>
        <a href="#" aria-label="Facebook" className="hover:text-gray-500"><FaFacebook /></a>
        <a href="#" aria-label="Instagram" className="hover:text-gray-500"><FaInstagram /></a>
      </div>
    </nav>
  );
}