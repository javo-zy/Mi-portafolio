import Image from 'next/image';
import { FaTwitter, FaLinkedin, FaFacebook, FaInstagram } from 'react-icons/fa';

export default function Navbar() {
  return (
    <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
      <div className="w-10 h-10">
        <Image src="/images/rubik.png" alt="Logo" width={40} height={40} />
      </div>

      <div className="hidden md:flex gap-8 font-medium">
        <a href="#about" className="hover:text-gray-500">about</a>
        <a href="#studies" className="hover:text-gray-500">studies</a>
        <a href="#portfolio" className="hover:text-gray-500">portafolio</a>
        <a href="#contact" className="hover:text-gray-500">contact</a>
      </div>

      <div className="flex gap-5 text-xl">
        <a href="#" aria-label="Twitter" className="hover:text-gray-500"><FaTwitter /></a>
        <a href="#" aria-label="LinkedIn" className="hover:text-gray-500"><FaLinkedin /></a>
        <a href="#" aria-label="Facebook" className="hover:text-gray-500"><FaFacebook /></a>
        <a href="#" aria-label="Instagram" className="hover:text-gray-500"><FaInstagram /></a>
      </div>
    </nav>
  );
}