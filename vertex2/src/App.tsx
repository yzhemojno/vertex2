import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Countries from "./components/Countries";
import Services from "./components/Services";
import WhyUs from "./components/WhyUs";
import Process from "./components/Process";
import FAQ from "./components/FAQ";
import Contacts from "./components/Contacts";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";

export default function App() {
  return (
    <div className="min-h-screen bg-[#0b1930] font-sans text-slate-900 antialiased">
      <Header />
      <main>
        <Hero />
        <About />
        <Countries />
        <Services />
        <WhyUs />
        <Process />
        <FAQ />
        <Contacts />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
