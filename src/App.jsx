import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, XCircle } from "lucide-react";

export default function FibreIndustries() {
  const [formStatus, setFormStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    const response = await fetch("https://formspree.io/f/mzzapvje", {
      method: "POST",
      body: formData,
      headers: { Accept: "application/json" },
    });

    if (response.ok) {
      setFormStatus("success");
      e.target.reset();
    } else {
      setFormStatus("error");
    }
  };

  return (
    <div className="font-sans text-gray-800">
      {/* Header */}
      <header className="bg-white shadow-md fixed top-0 w-full z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          <img src="/FibreIndustriesCMYKmit Claim-01.svg" alt="Fibre Industries Logo" className="h-12" />
          <nav className="space-x-6 font-medium">
            <a href="#leistungen" className="hover:text-green-600">Leistungen</a>
            <a href="#karriere" className="hover:text-green-600">Karriere</a>
            <a href="#kontakt" className="hover:text-green-600">Kontakt</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="h-screen flex items-center justify-center bg-gray-50 text-center px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <h1 className="text-4xl md:text-6xl font-bold text-green-700 mb-6">
            Fibre Industries GmbH
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto">
            Ihr Partner für Kabelleitungstiefbau & Glasfasermontage (NE3). Gemeinsam gestalten wir die digitale Zukunft.
          </p>
        </motion.div>
      </section>

      {/* Leistungen */}
      <section id="leistungen" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-12">Unsere Leistungen</h2>
          <div className="grid md:grid-cols-3 gap-10">
            <motion.div whileHover={{ scale: 1.05 }} className="p-6 rounded-2xl shadow-lg">
              <h3 className="text-xl font-semibold mb-2">Kabelleitungstiefbau</h3>
              <p>Präzise Bauausführung für zuverlässige Infrastruktur im Glasfaserausbau.</p>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} className="p-6 rounded-2xl shadow-lg">
              <h3 className="text-xl font-semibold mb-2">Glasfasermontage NE3</h3>
              <p>Fachgerechte Montage und Spleißen von Glasfaserleitungen.</p>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} className="p-6 rounded-2xl shadow-lg">
              <h3 className="text-xl font-semibold mb-2">Projektmanagement</h3>
              <p>Effiziente Steuerung von FTTH-Projekten für Kommunen und Unternehmen.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Karriere */}
      <section id="karriere" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-12">Karriere bei Fibre Industries</h2>
          <p className="mb-8 max-w-3xl mx-auto">
            Wir suchen engagierte Mitarbeiter für den Glasfaserausbau. Werde Teil eines starken Teams und gestalte mit uns die digitale Infrastruktur von morgen.
          </p>
          <ul className="grid md:grid-cols-2 gap-6 text-left max-w-3xl mx-auto">
            <li className="p-4 bg-white shadow rounded-xl">Glasfasermonteur (m/w/d)</li>
            <li className="p-4 bg-white shadow rounded-xl">Tiefbaumitarbeiter (m/w/d)</li>
            <li className="p-4 bg-white shadow rounded-xl">Bagger-Fahrer (m/w/d)</li>
            <li className="p-4 bg-white shadow rounded-xl">LKW-Fahrer (m/w/d)</li>
            <li className="p-4 bg-white shadow rounded-xl">Asphaltierer (m/w/d)</li>
            <li className="p-4 bg-white shadow rounded-xl">Projektleiter FTTH (m/w/d)</li>
          </ul>
        </div>
      </section>

      {/* Kontakt */}
      <section id="kontakt" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-8 text-center">Kontakt & Bewerbung</h2>

          {formStatus === "success" && (
            <div className="flex items-center bg-green-100 text-green-700 p-4 mb-6 rounded-xl shadow">
              <CheckCircle className="mr-2" /> Vielen Dank! Ihre Nachricht wurde erfolgreich gesendet.
            </div>
          )}
          {formStatus === "error" && (
            <div className="flex items-center bg-red-100 text-red-700 p-4 mb-6 rounded-xl shadow">
              <XCircle className="mr-2" /> Es gab ein Problem beim Senden. Bitte versuchen Sie es erneut.
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <input type="text" name="name" placeholder="Ihr Name" required className="w-full p-3 border rounded-xl" />
            <input type="email" name="email" placeholder="Ihre E-Mail" required className="w-full p-3 border rounded-xl" />
            <textarea name="message" placeholder="Ihre Nachricht oder Bewerbung" required className="w-full p-3 border rounded-xl h-32"></textarea>
            <button type="submit" className="bg-green-600 text-white px-6 py-3 rounded-xl shadow hover:bg-green-700">
              Nachricht senden
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-6 text-center">
        <p>© {new Date().getFullYear()} Fibre Industries GmbH · Müncherlbach 42, 91560 Heilsbronn</p>
        <div className="mt-2 space-x-4">
          <a href="/impressum" className="underline">Impressum</a>
          <a href="/datenschutz" className="underline">Datenschutz</a>
        </div>
      </footer>
    </div>
  );
}
