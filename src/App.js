import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TTSCard from "./components/TTSCard";
import HowItWorks from "./components/HowItWorks";
import Features from "./components/Features";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer"; // 👈 add

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <TTSCard />
      <HowItWorks />
      <Features />
      <Testimonials />
      <Footer /> {/* 👈 add footer at bottom */}
    </div>
  );
}

export default App;
