export default function TTSCard() {
  return (
    <section className="bg-gray-50 max-w-4xl mx-auto mt-[-4rem] shadow-lg rounded-lg p-8">
      <h2 className="text-2xl font-bold mb-4">Text-to-Speech Converter</h2>
      <p className="text-gray-600 mb-6">
        Select your preferred language and voice, then type or paste your text below to hear it spoken out loud.
      </p>

      <div className="grid grid-cols-2 gap-6 mb-6">
        <div>
          <label className="block mb-2 text-gray-700">Language</label>
          <select className="w-full border p-2 rounded">
            <option>English (US)</option>
            <option>English (UK)</option>
            <option>Spanish</option>
            <option>French</option>
          </select>
        </div>

        <div>
          <label className="block mb-2 text-gray-700">Voice</label>
          <select className="w-full border p-2 rounded">
            <option>Male</option>
            <option>Female</option>
          </select>
        </div>
      </div>

      <textarea
        className="w-full border p-3 rounded"
        rows="5"
        placeholder="Type your text here..."
      />

      <button className="mt-4 px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700">
        Convert to Speech
      </button>
    </section>
  );
}
