import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from './components/Navbar'; // 1. Importa el Navbar aquí

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Portafolio de Javier Alas', // Puedes cambiar esto
  description: 'Portafolio personal creado con Next.js',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      {/* 2. Mueve las clases de fondo al <body> */}
      <body className={`${inter.className} min-h-screen bg-white text-gray-900`}>
        <Navbar /> {/* 3. Añade el Navbar aquí */}
        {children} {/* children contendrá tu página de inicio o de contacto */}
      </body>
    </html>
  );
}