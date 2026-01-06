/* ---------------- IMPORTS ---------------- */
import { Phone, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import { BrowserRouter, Routes, Route, Link, useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

/* ---------------- HEADER ---------------- */
function Header() {
  return (
    <header className="bg-slate-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold tracking-wide text-cyan-400">VECTRA AUTO SPARES</h1>
        <nav className="flex gap-6 text-sm">
          <Link to="/" className="hover:text-cyan-400">Home</Link>
          <a href="#contact" className="hover:text-cyan-400">Contact</a>
        </nav>
      </div>
    </header>
  );
}

/* ---------------- HERO BANNER ---------------- */
function HeroBanner() {
  const banners = [
    { title: "Reliability You Can Trust", subtitle: "Consistent performance with every spare part we manufacture" },
    { title: "Uncompromised Quality", subtitle: "Strict quality checks and precision engineering" },
    { title: "Built for Durability", subtitle: "Long-lasting components designed for tough conditions" },
    { title: "Engineering Excellence", subtitle: "Manufactured with modern machinery and expertise" },
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bg-gradient-to-r from-indigo-700 via-blue-600 to-cyan-500 text-white">
      <div className="max-w-7xl mx-auto px-6 py-24 text-center">
        <motion.h1
          key={banners[current].title}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold mb-4"
        >
          {banners[current].title}
        </motion.h1>
        <motion.p
          key={banners[current].subtitle}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-lg max-w-2xl mx-auto"
        >
          {banners[current].subtitle}
        </motion.p>
      </div>
    </section>
  );
}

/* ---------------- ABOUT US ---------------- */
function AboutUs() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20 bg-white rounded-2xl shadow-lg mt-16">
      <h2 className="text-3xl font-semibold text-indigo-700 mb-6">About Us</h2>
      <p className="text-gray-700 text-lg leading-relaxed">
        Vectra Auto Spares is a leading manufacturer of high-quality automobile components. We specialize in producing reliable, durable, and precision-engineered parts for various vehicle types. Our commitment to excellence and customer satisfaction has made us a trusted partner for workshops, OEMs, and automotive enthusiasts.
      </p>
      <p className="text-gray-700 text-lg leading-relaxed mt-4">
        With years of experience and modern manufacturing facilities, we ensure every product meets the highest quality standards. Our vision is to innovate and deliver spares that enhance vehicle performance and longevity.
      </p>
    </section>
  );
}

/* ---------------- PRODUCT DATA ---------------- */
const products = [
  { name: "Transmission Gear", image: "/images/gear.jpg", desc: "High-precision transmission gear", category: "Transmission Gear Box" },
  { name: "Spur Gear", image: "/images/gear2.jpg", desc: "Durable spur gear", category: "Spur Gear" },
  { name: "Drive Shaft", image: "/images/shaft.jpg", desc: "High strength drive shaft", category: "Shafts" },
  { name: "Hex Bolt", image: "/images/fastener.jpg", desc: "Industrial grade fastener bolt", category: "Fasteners" },
];

/* ---------------- CATEGORY PAGE ---------------- */
function CategoryPage() {
  const { categoryName } = useParams();
  const navigate = useNavigate();
  const filteredProducts = products.filter(p => p.category === categoryName);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-sky-50 to-emerald-50 relative">
      <Header />

      {/* Back Button (smaller and lower) */}
      <button
        onClick={() => navigate(-1)}
        className="fixed top-20 left-4 bg-indigo-600 text-white px-3 py-1.5 rounded-lg shadow-lg flex items-center gap-2 hover:bg-indigo-700 z-50 text-sm"
      >
        <ArrowLeft className="w-3 h-3" /> Back
      </button>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-semibold mb-10 text-indigo-700">{categoryName}</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredProducts.map((prod) => (
            <motion.div
              key={prod.name}
              whileHover={{ scale: 1.05 }}
              className="rounded-2xl p-6 bg-white shadow-lg cursor-pointer flex flex-col items-center"
            >
              <img src={prod.image} alt={prod.name} className="h-32 w-32 object-cover rounded-full mb-4 shadow-lg" />
              <h3 className="text-xl font-bold text-center">{prod.name}</h3>
              <p className="opacity-90 mt-2 text-center">{prod.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

/* ---------------- APP ROOT ---------------- */
function App() {
  const categories = [...new Set(products.map((p) => p.category))];

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={
          <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-sky-50 to-emerald-50">
            <Header />
            <HeroBanner />
            <AboutUs />

            <section className="max-w-7xl mx-auto px-6 py-16">
              <h2 className="text-3xl font-semibold mb-10 text-indigo-700">Product Categories</h2>
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                {categories.map((cat) => {
                  const prod = products.find(p => p.category === cat);
                  return (
                    <Link key={cat} to={`/category/${cat}`}>
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="rounded-2xl p-6 bg-gradient-to-r from-indigo-600 to-cyan-500 text-white shadow-xl cursor-pointer flex flex-col items-center"
                      >
                        {prod && (
                          <img src={prod.image} alt={cat} className="h-32 w-32 object-cover rounded-full mb-4 shadow-lg" />
                        )}
                        <h3 className="text-xl font-bold text-center">{cat}</h3>
                        <p className="opacity-90 mt-2 text-center">View products</p>
                      </motion.div>
                    </Link>
                  );
                })}
              </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="bg-white py-20">
              <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-3xl font-semibold text-indigo-700 mb-4">Contact Us</h2>
                  <p className="text-gray-600 mb-6">
                    Reach out to us for product enquiries, bulk orders, or dealership opportunities.
                  </p>
                  <div className="flex items-center gap-3 text-gray-700">
                    <Phone className="text-indigo-600" />
                    <span>+91 98765 43210</span>
                  </div>
                  <p className="mt-4 text-gray-600">Email: info@vectraautospares.com</p>
                </div>

                <div className="bg-gradient-to-r from-indigo-600 to-cyan-500 p-8 rounded-2xl text-white shadow-xl">
                  <h3 className="text-xl font-semibold mb-4">Why Choose Us?</h3>
                  <ul className="space-y-3 text-sm">
                    <li>✔ ISO standard manufacturing</li>
                    <li>✔ Trusted by workshops & OEMs</li>
                    <li>✔ Timely delivery & quality assurance</li>
                  </ul>
                </div>
              </div>
            </section>

            <footer className="bg-slate-900 text-gray-400 py-8 text-center">
              © 2025 Vectra Auto Spares. All rights reserved.
            </footer>
          </div>
        } />
        <Route path="/category/:categoryName" element={<CategoryPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
