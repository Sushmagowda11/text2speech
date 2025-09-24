export default function Footer() {
  return (
    <footer className="bg-blue-800 text-white relative mt-20">
      {/* Wave Effect */}
      <div className="absolute -top-10 left-0 w-full overflow-hidden leading-none">
        <svg
          className="relative block w-full h-10"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          viewBox="0 0 1200 120"
        >
          <path
            d="M321.39 56.44c58-10.79 114-30.16 172-41.09C560.55 5.9 621-1.28 680.09 2.17c85.77 4.72 168.38 27.72 252.69 39.75 82.09 11.7 168.14 11.25 250.3-1.52V120H0V27.35c92.1 14.29 184.2 28.59 277.25 39.09 14.82 1.69 29.55 3.13 44.14-10z"
            fill="white"
          ></path>
        </svg>
      </div>

      {/* Footer Content */}
      <div className="max-w-6xl mx-auto px-6 pt-16 pb-10 grid md:grid-cols-3 gap-10 relative z-10">
        {/* Column 1 */}
        <div>
          <h3 className="text-xl font-bold mb-3">Text2Voice</h3>
          <p className="text-gray-200 text-sm">
            Convert your text into natural-sounding speech in seconds. Perfect
            for videos, e-learning, and podcasts.
          </p>
        </div>

        {/* Column 2 */}
        <div>
          <h4 className="text-lg font-semibold mb-3">Support</h4>
          <ul className="space-y-2 text-gray-200 text-sm">
            <li><a href="#faq" className="hover:underline">FAQ</a></li>
            <li><a href="#docs" className="hover:underline">Documentation</a></li>
            <li><a href="#contact" className="hover:underline">Contact</a></li>
          </ul>
        </div>

        {/* Column 3 */}
        <div>
          <h4 className="text-lg font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-gray-200 text-sm">
            <li><a href="#signin" className="hover:underline">Sign In</a></li>
            <li><a href="#signup" className="hover:underline">Sign Up</a></li>
            <li><a href="#privacy" className="hover:underline">Privacy Policy</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-blue-700 text-center py-4 text-sm text-gray-300">
        © {new Date().getFullYear()} Text2Voice. All rights reserved.
      </div>
    </footer>
  );
}
