// components/Header.js
import { useState } from "react";

import Link from "next/link";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed top-0 left-0 w-full flex justify-between items-center bg-red-900 p-4 z-50">
      {/* Gov.com */}
      <div className="flex items-center bg-blue-400 space-x-2">
        <span className="text-white text-base font-bold">gov.com</span>
      </div>

      {/* Dropdown */}
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center text-gray-100 hover:text-gray-200 text-base"
        >
          Soy cliente
          <svg
            className="w-4 h-4 ml-1"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19 9l-7 7-7-7"
            ></path>
          </svg>
        </button>

        {/* Menú desplegable */}
        {isOpen && (
          <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg overflow-hidden z-50">
            <Link
              href="#"
              className="block px-4 py-2 text-gray-800 hover:bg-gray-100"
            >
              Opción 1
            </Link>
            <Link
              href="#"
              className="block px-4 py-2 text-gray-800 hover:bg-gray-100"
            >
              Opción 2
            </Link>
            <Link
              href="#"
              className="block px-4 py-2 text-gray-800 hover:bg-gray-100"
            >
              Opción 3
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
