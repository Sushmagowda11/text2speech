import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-blue-800 text-white px-6 py-4 shadow-lg">
      <div className="flex justify-between items-center">
        {/* Logo */}
        <div className="font-extrabold text-2xl">Text2Voice</div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8">
          <li><a href="#home" className="text-lg hover:text-yellow-300">Home</a></li>
          <li><a href="#features" className="text-lg hover:text-yellow-300">Features</a></li>
          <li><a href="#pricing" className="text-lg hover:text-yellow-300">Pricing</a></li>
          <li><a href="#contact" className="text-lg hover:text-yellow-300">Contact</a></li>
        </ul>

        {/* Buttons (desktop only) */}
        <div className="hidden md:flex gap-3">
          <button className="px-4 py-2 border border-white rounded hover:bg-white hover:text-blue-800">
            Login
          </button>
          <button className="px-4 py-2 bg-red-500 rounded hover:bg-red-600">
            Sign Up
          </button>
        </div>

        {/* Hamburger Icon (mobile only) */}
        <button
          className="md:hidden flex items-center"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-4 space-y-3">
          <a href="#home" className="block text-lg hover:text-yellow-300">Home</a>
          <a href="#features" className="block text-lg hover:text-yellow-300">Features</a>
          <a href="#pricing" className="block text-lg hover:text-yellow-300">Pricing</a>
          <a href="#contact" className="block text-lg hover:text-yellow-300">Contact</a>

          <div className="flex gap-3 mt-4">
            <button className="px-4 py-2 border border-white rounded hover:bg-white hover:text-blue-800 w-full">
              Login
            </button>
            <button className="px-4 py-2 bg-red-500 rounded hover:bg-red-600 w-full">
              Sign Up
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
