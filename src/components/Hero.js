export default function Hero() {
  return (
    <section className="bg-blue-800 text-white text-center py-20">
      <h1 className="text-4xl font-bold">Convert Text to Speech Online</h1>
      <p className="mt-4 text-lg max-w-2xl mx-auto">
        Generate lifelike voiceovers in seconds. Choose your language, style, and voice —
        perfect for videos, podcasts, and presentations.
      </p>

      <div className="mt-6 flex justify-center">
        <input
          type="email"
          placeholder="Enter your email"
          className="px-4 py-3 w-80 rounded-l-md text-gray-800"
        />
        <button className="px-6 py-3 bg-red-500 rounded-r-md hover:bg-red-600">
          Get Started
        </button>
      </div>
    </section>
  );
}
