import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">

          <Link href="/" className="block">
            <Image
              src="/images/image logo.png"
              alt="Logo Homedeco"
              width={250}
              height={150}
              className="h-20 w-auto object-contain"
              priority
            />
          </Link>

          <nav className="hidden md:block">
            <ul className="flex items-center gap-6 text-sm">

              <li>
                <Link href="/" className="bg-blue-600 text-white px-6 py-2 rounded-lg">
                  Accueil
                </Link>
              </li>

              <li>
                <Link href="/meubles" className="bg-blue-600 text-white px-6 py-2 rounded-lg">
                  Nos meubles
                </Link>
              </li>

              <li>
                <Link href="/apropos" className="bg-blue-600 text-white px-6 py-2 rounded-lg">
                  À propos
                </Link>
              </li>

              <li>
                <Link href="/contact" className="bg-blue-600 text-white px-6 py-2 rounded-lg">
                  Contact
                </Link>
              </li>

            </ul>
          </nav>

        </div>
      </div>
    </header>
  );
}