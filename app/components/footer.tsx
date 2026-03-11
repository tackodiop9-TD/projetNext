import React from "react";
import Image from "next/image";

export default function Footer() {
    return (
        <footer className="bg-gray-100 black:bg-gray-900">
            <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:pt-24">
                <div className="absolute end-4 top-4 sm:end-6 sm:top-6 lg:end-8 lg:top-8">
                    <a className="inline-block rounded-full bg-teal-500 p-2 text-white shadow transition hover:bg-teal-600 sm:p-3 lg:p-4" href="#">
                        <span className="sr-only">Back to top</span>
                        <svg xmlns="http://www.w3.org/2000/svg" className="size-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z" clipRule="evenodd" />
                        </svg>
                    </a>
                </div>

                <div className="lg:flex lg:items-end lg:justify-between">
                    <div>
                        <div className="flex justify-center text-teal-600 lg:justify-start">
                            <img src="/images/image logo.png" alt="Logo" className="h-40 w-auto" />
                        </div>

                        <p className="mx-auto mt-6 max-w-md text-center leading-relaxed text-gray-500 dark:text-gray-400 lg:text-left">
                            Création d'espaces uniques qui reflètent votre personnalité et votre style de vie.
                        </p>
                    </div>

                    <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4 lg:col-span-3 lg:mt-0">
                        <div className="text-center lg:text-left">
                            <p className="text-lg font-medium text-gray-900 dark:text-white">Services</p>
                            <ul className="mt-8 space-y-4 text-sm">
                                <li><a className="text-gray-700 transition hover:text-gray-700/75 dark:text-gray-300" href="#"> Conception sur mesure </a></li>
                                <li><a className="text-gray-700 transition hover:text-gray-700/75 dark:text-gray-300" href="#"> Décoration résidentielle </a></li>
                                <li><a className="text-gray-700 transition hover:text-gray-700/75 dark:text-gray-300" href="#"> Consultation en ligne </a></li>
                                <li><a className="text-gray-700 transition hover:text-gray-700/75 dark:text-gray-300" href="#"> Relooking express </a></li>
                            </ul>
                        </div>

                        <div className="text-center lg:text-left">
                            <p className="text-lg font-medium text-gray-900 dark:text-white">Contact</p>
                            <ul className="mt-8 space-y-4 text-sm">
                                <li><a className="text-gray-700 transition hover:text-gray-700/75 dark:text-gray-300" href="#"> contact@decointerieur-bytacko.sn </a></li>
                                <li><a className="text-gray-700 transition hover:text-gray-700/75 dark:text-gray-300" href="#"> +33 824 37 34 </a></li>
                                <li><a className="text-gray-700 transition hover:text-gray-700/75 dark:text-gray-300" href="#"> Dakar, Sénégal </a></li>
                            </ul>
                        </div>

                        <div className="text-center lg:text-left">
                            <p className="text-lg font-medium text-gray-900 dark:text-white">Suivez-moi</p>
                            <ul className="mt-8 space-y-4 text-sm">
                                <li><a className="text-gray-700 transition hover:text-gray-700/75 dark:text-gray-300" href="#"> Instagram </a></li>
                                <li><a className="text-gray-700 transition hover:text-gray-700/75 dark:text-gray-300" href="#"> Pinterest </a></li>
                                <li><a className="text-gray-700 transition hover:text-gray-700/75 dark:text-gray-300" href="#"> Facebook </a></li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="mt-12 border-t border-gray-200 pt-8 dark:border-gray-800">
                    <div className="text-center sm:flex sm:justify-between sm:text-left">
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            <span className="block sm:inline">Tous droits réservés.</span>
                            <a className="inline-block text-teal-600 underline transition hover:text-teal-600/75 dark:text-teal-500" href="#"> Conditions d'utilisation </a>
                            &
                            <a className="inline-block text-teal-600 underline transition hover:text-teal-600/75 dark:text-teal-500" href="#"> Politique de confidentialité </a>
                        </p>
                        <p className="mt-4 text-sm text-gray-500 dark:text-gray-400 sm:order-first sm:mt-0">
                            &copy; 2026 DécoIntérieur by TACKO.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}