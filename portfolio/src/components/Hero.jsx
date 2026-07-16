import { FaGithub, FaLinkedin, FaArrowRight } from "react-icons/fa";
import { motion } from "framer-motion";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-slate-950 flex items-center"
    >
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-blue-500 font-semibold text-lg">
            👋 Hello, I'm
          </p>

          <h1 className="text-5xl lg:text-7xl font-extrabold text-white mt-3 leading-tight">
            Guguloth
            <br />
            <span className="text-blue-500">
              Suchithra
            </span>
          </h1>

          <h2 className="mt-6 text-2xl lg:text-3xl font-semibold text-gray-300">
            Java Full Stack Developer
          </h2>

          <p className="mt-6 text-gray-400 leading-8 max-w-xl">
            Computer Science Engineering student passionate about
            building scalable web applications using Java,
            React.js, Node.js, Express.js and MongoDB.
            I enjoy solving real-world problems through clean,
            efficient and user-friendly software.
          </p>

          <div className="flex flex-wrap gap-5 mt-10">

            <a
              href="#projects"
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-7 py-3 rounded-xl font-semibold transition"
            >
              View Projects
              <FaArrowRight />
            </a>

            <a
              href="/resume.pdf"
              className="border border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white px-7 py-3 rounded-xl font-semibold transition"
            >
              Download Resume
            </a>

          </div>

          <div className="flex gap-6 mt-10 text-3xl">

            <a
              href="https://github.com/suchitraguguloth0"
              target="_blank"
              rel="noreferrer"
              className="hover:text-blue-500 transition"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/suchitra-guguloth-8b1881355"
              target="_blank"
              rel="noreferrer"
              className="hover:text-blue-500 transition"
            >
              <FaLinkedin />
            </a>

          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >

          <div className="relative">

            {/* Glow Effect */}
            <div className="absolute inset-0 rounded-full bg-blue-600 blur-3xl opacity-25"></div>

            {/* Profile Image */}
            <img
              src="/avatar.png"
              alt="Suchithra"
              className="relative w-80 h-80 lg:w-[420px] lg:h-[420px] rounded-full border-4 border-blue-500 object-cover shadow-2xl"
            />

          </div>

        </motion.div>

      </div>
    </section>
  );
}

export default Hero;