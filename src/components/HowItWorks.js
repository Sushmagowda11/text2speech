export default function HowItWorks() {
  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
          How It Works
        </h2>
        <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
          Convert text to lifelike speech in just a few steps. No technical
          skills required — it’s quick, simple, and free to get started!
        </p>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-10">
          {/* Step 1 */}
          <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition">
            <div className="text-blue-600 text-4xl font-extrabold mb-4">1</div>
            <h3 className="text-xl font-semibold mb-2">Enter Your Text</h3>
            <p className="text-gray-600">
              Type or paste your content into the text box. You can use any
              language supported by the converter.
            </p>
          </div>

          {/* Step 2 */}
          <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition">
            <div className="text-blue-600 text-4xl font-extrabold mb-4">2</div>
            <h3 className="text-xl font-semibold mb-2">Choose Voice & Language</h3>
            <p className="text-gray-600">
              Select from multiple voices and languages to make your speech
              sound natural and engaging.
            </p>
          </div>

          {/* Step 3 */}
          <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition">
            <div className="text-blue-600 text-4xl font-extrabold mb-4">3</div>
            <h3 className="text-xl font-semibold mb-2">Listen or Download</h3>
            <p className="text-gray-600">
              Click convert to generate speech instantly. Play it online or
              download it for later use.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
