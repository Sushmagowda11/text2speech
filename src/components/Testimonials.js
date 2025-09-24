export default function Testimonials() {
  const testimonials = [
    {
      name: "Alex Johnson",
      role: "Content Creator",
      feedback:
        "This tool has saved me hours of recording time. The voices sound so real!",
    },
    {
      name: "Maria Lopez",
      role: "Teacher",
      feedback:
        "I use it for my e-learning videos. It’s clear, natural, and very easy to use.",
    },
    {
      name: "David Kim",
      role: "Podcaster",
      feedback:
        "Perfect for my podcast intros. The customization options are amazing!",
    },
  ];

  return (
    <section className="bg-gray-100 py-20">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12">
          What Our Users Say
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="bg-white shadow-md rounded-lg p-6 hover:shadow-xl transition"
            >
              <p className="text-gray-600 italic mb-4">“{t.feedback}”</p>
              <h3 className="font-semibold text-gray-800">{t.name}</h3>
              <p className="text-sm text-gray-500">{t.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
