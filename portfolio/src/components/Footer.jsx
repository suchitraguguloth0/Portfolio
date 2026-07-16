import { FaGithub, FaLinkedin, FaArrowUp } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800">

      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="grid md:grid-cols-3 gap-10">

          {/* Logo */}

          <div>
            <h2 className="text-3xl font-bold text-white">
              Suchithra<span className="text-blue-500">.</span>
            </h2>

            <p className="text-gray-400 mt-4 leading-7">
              Computer Science Engineering student passionate about
              Java Full Stack Development and building scalable
              web applications.
            </p>
          </div>

          {/* Quick Links */}

          <div>

            <h3 className="text-xl font-semibold text-white mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3">

              <li>
                <a href="#home" className="text-gray-400 hover:text-blue-500 transition">
                  Home
                </a>
              </li>

              <li>
                <a href="#about" className="text-gray-400 hover:text-blue-500 transition">
                  About
                </a>
              </li>

              <li>
                <a href="#skills" className="text-gray-400 hover:text-blue-500 transition">
                  Skills
                </a>
              </li>

              <li>
                <a href="#projects" className="text-gray-400 hover:text-blue-500 transition">
                  Projects
                </a>
              </li>

              <li>
                <a href="#education" className="text-gray-400 hover:text-blue-500 transition">
                  Education
                </a>
              </li>

              <li>
                <a href="#contact" className="text-gray-400 hover:text-blue-500 transition">
                  Contact
                </a>
              </li>

            </ul>

          </div>

          {/* Social */}

          <div>

            <h3 className="text-xl font-semibold text-white mb-5">
              Connect
            </h3>

            <div className="flex gap-5">

              <a
                href="https://github.com/suchitraguguloth0"
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center hover:bg-blue-600 transition"
              >
                <FaGithub size={20} />
              </a>

              <a
                href="https://www.linkedin.com/in/suchitra-guguloth-8b1881355"
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center hover:bg-blue-600 transition"
              >
                <FaLinkedin size={20} />
              </a>

            </div>

            <a
              href="#home"
              className="inline-flex items-center gap-2 mt-8 text-blue-500 hover:text-blue-400 transition"
            >
              <FaArrowUp />
              Back to Top
            </a>

          </div>

        </div>

        {/* Bottom */}

        <div className="border-t border-slate-800 mt-12 pt-6 text-center">

          <p className="text-gray-500">
            © {new Date().getFullYear()} Guguloth Suchithra. All Rights Reserved.
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;