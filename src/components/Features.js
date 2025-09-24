export default function Features() {
  const features = [
    {
      icon: "🎙️",
      title: "Natural Voices",
      desc: "Generate speech that sounds human-like with multiple voice options.",
    },
    {
      icon: "🌍",
      title: "Multi-Language Support",
      desc: "Convert text to speech in various languages and accents.",
    },
    {
      icon: "⚡",
      title: "Fast Conversion",
      desc: "Instantly transform your text into high-quality audio.",
    },
    {
      icon: "📂",
      title: "Download Audio",
      desc: "Save your generated audio files for offline use.",
    },
    {
      icon: "💻",
      title: "Cross-Platform",
      desc: "Works smoothly on desktop, tablet, and mobile devices.",
    },
    {
      icon: "🎧",
      title: "Perfect for Creators",
      desc: "Ideal for videos, podcasts, e-learning, and more.",
    },
  ];

  return (
    <section className="bg-white py-20">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12">
          Powerful Features
        </h2>
        <div className="grid md:grid-cols-3 gap-10">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-lg shadow-md p-8 hover:shadow-xl transition"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-2 text-gray-800">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
