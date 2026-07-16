import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaPaperPlane,
} from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" className="bg-slate-900 py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-5xl font-bold text-white">
            Get In <span className="text-blue-500">Touch</span>
          </h2>

          <div className="w-24 h-1 bg-blue-500 mx-auto mt-5 rounded-full"></div>

          <p className="text-gray-400 mt-8 max-w-2xl mx-auto">
            I'm always open to discussing internships, projects, or
            opportunities. Feel free to reach out.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 mt-20">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .6 }}
            viewport={{ once: true }}
          >

            <div className="space-y-8">

              <div className="flex items-center gap-5 bg-slate-800 p-6 rounded-2xl border border-slate-700 hover:border-blue-500 transition">

                <div className="w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center text-2xl">
                  <FaEnvelope />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-white">
                    Email
                  </h3>

                  <p className="text-gray-400">
                    suchitraguguloth0@gmail.com
                  </p>
                </div>

              </div>

              <div className="flex items-center gap-5 bg-slate-800 p-6 rounded-2xl border border-slate-700 hover:border-blue-500 transition">

                <div className="w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center text-2xl">
                  <FaPhone />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-white">
                    Phone
                  </h3>

                  <p className="text-gray-400">
                    +91 9014843440
                  </p>
                </div>

              </div>

              <div className="flex items-center gap-5 bg-slate-800 p-6 rounded-2xl border border-slate-700 hover:border-blue-500 transition">

                <div className="w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center text-2xl">
                  <FaMapMarkerAlt />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-white">
                    Location
                  </h3>

                  <p className="text-gray-400">
                    Hyderabad, Telangana
                  </p>
                </div>

              </div>

            </div>

            {/* Social Links */}

            <div className="flex gap-5 mt-10">

              <a
                href="https://github.com/suchitraguguloth0"
                target="_blank"
                rel="noreferrer"
                className="w-14 h-14 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-2xl hover:bg-blue-600 transition"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/suchitra-guguloth-8b1881355"
                target="_blank"
                rel="noreferrer"
                className="w-14 h-14 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-2xl hover:bg-blue-600 transition"
              >
                <FaLinkedin />
              </a>

            </div>

          </motion.div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .6 }}
            viewport={{ once: true }}
          >

            <form className="bg-slate-800 border border-slate-700 rounded-3xl p-8">

              <input
                type="text"
                placeholder="Your Name"
                className="w-full mb-5 bg-slate-900 border border-slate-700 rounded-xl px-5 py-4 text-white outline-none focus:border-blue-500"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full mb-5 bg-slate-900 border border-slate-700 rounded-xl px-5 py-4 text-white outline-none focus:border-blue-500"
              />

              <input
                type="text"
                placeholder="Subject"
                className="w-full mb-5 bg-slate-900 border border-slate-700 rounded-xl px-5 py-4 text-white outline-none focus:border-blue-500"
              />

              <textarea
                rows="6"
                placeholder="Your Message"
                className="w-full mb-6 bg-slate-900 border border-slate-700 rounded-xl px-5 py-4 text-white outline-none focus:border-blue-500"
              ></textarea>

              <button
                className="w-full bg-blue-600 hover:bg-blue-700 py-4 rounded-xl font-semibold flex justify-center items-center gap-3 transition"
              >
                <FaPaperPlane />
                Send Message
              </button>

            </form>

          </motion.div>

        </div>

      </div>
    </section>
  );
}

export default Contact;