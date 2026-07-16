import { motion } from "framer-motion";
import { FaCode, FaGraduationCap, FaLaptopCode } from "react-icons/fa";

function About() {
  const cards = [
    {
      icon: <FaGraduationCap />,
      title: "Education",
      text: "B.E. Computer Science Engineering\nUniversity College of Engineering\nOsmania University\nCGPA: 8.5",
    },
    {
      icon: <FaLaptopCode />,
      title: "Full Stack Development",
      text: "Building responsive MERN stack applications with clean UI, scalable backend, REST APIs and modern development practices.",
    },
    {
      icon: <FaCode />,
      title: "Problem Solving",
      text: "Solved 109+ LeetCode problems using Java while strengthening Data Structures and Algorithms.",
    },
  ];

  return (
    <section
      id="about"
      className="bg-slate-900 py-24"
    >
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-5xl font-bold text-white">
            About <span className="text-blue-500">Me</span>
          </h2>

          <div className="w-24 h-1 bg-blue-500 mx-auto mt-4 rounded-full"></div>

          <p className="text-gray-400 max-w-3xl mx-auto mt-8 text-lg leading-8">
            I'm <span className="text-white font-semibold">Guguloth Suchithra</span>,
            a Computer Science Engineering student passionate about building
            modern web applications. I enjoy transforming ideas into responsive,
            scalable, and user-friendly software using Java and the MERN Stack.
            Alongside development, I regularly practice Data Structures &
            Algorithms to strengthen my problem-solving skills.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mt-20">

          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-slate-800 border border-slate-700 rounded-2xl p-8 hover:border-blue-500 hover:-translate-y-3 transition duration-300"
            >
              <div className="text-5xl text-blue-500 mb-6">
                {card.icon}
              </div>

              <h3 className="text-2xl font-bold text-white mb-4">
                {card.title}
              </h3>

              <p className="text-gray-400 whitespace-pre-line leading-8">
                {card.text}
              </p>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default About;