import Hero from "../components/Hero";
import QuoteOptions from "../components/QuoteOptions";
import About from "../components/About";
import Contact from "../components/Contact";
import { motion } from "framer-motion";

const Home = () => {
  return (
    <div className="font-sans bg-gray-50 text-gray-900">
      {/* Hero */}
      <Hero />

      {/* Quote Options */}
      <QuoteOptions />

      {/* About */}
      <About />

      {/* Contact */}
      <Contact />

      {/* Services Section */}
      <section className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800">
            Take the Burden Off Your Plate
          </h2>
          <p className="mb-4 leading-relaxed text-gray-600">
            Handling it all on your own can feel overwhelming. Managing workers’
            comp coverage, facilitating payroll, and making sure your Truck is
            covered requires time, manpower, and the right set of skills.
            Staying compliant is a burden that often becomes overwhelming when
            you don’t have a trusted partner to rely on.
          </p>
          <p className="mb-6 leading-relaxed text-gray-600">
            We exist to take care of that administrative burden so that you can
            get back to business and thrive. Here is how we get you covered and
            compliant:
          </p>
          <ul className="space-y-3 mb-6">
            <li className="flex items-start">
              <span className="text-green-600 font-bold mr-2">✔</span>
              Complete a short form so our team can start your quote
            </li>
            <li className="flex items-start">
              <span className="text-green-600 font-bold mr-2">✔</span>
              Your dedicated account executive will walk you through our
              approach, provide pricing, and answer your questions.
            </li>
            <li className="flex items-start">
              <span className="text-green-600 font-bold mr-2">✔</span>
              Get back to work confident that you have a trusted partner to
              guide you through the complexities of workers’ compensation
              coverage and payroll administration.
            </li>
          </ul>
          <a href="/contact">
  <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-200 shadow-md">
    GET A QUOTE
  </button>
</a>

        </div>

        {/* Powered By Section */}
        <div className="flex flex-col items-center justify-center py-10 bg-gray-50">
          {/* Title */}
          <h3 className="text-lg font-semibold text-gray-700 mb-4 tracking-wide uppercase">
            Powered By
          </h3>

          {/* Animated Logo */}
          <motion.img
            src="https://www.faraoninsurance.com/uploads/1/4/5/1/145152349/editor/southeast.png?1689627948"
            alt="Southeast Insurance"
            className="rounded-xl shadow-lg max-w-[220px] h-auto border border-gray-200 bg-white p-3"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            whileHover={{ scale: 1.08, rotate: 1 }}
            whileTap={{ scale: 0.96 }}
          />
        </div>
      </section>
    </div>
  );
};

export default Home;
