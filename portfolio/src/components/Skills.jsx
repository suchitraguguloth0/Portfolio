import { motion } from "framer-motion";
import {
  FaJava,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
} from "react-icons/fa";

import {
  SiExpress,
  SiMongodb,
  SiMysql,
  SiTailwindcss,
  
} from "react-icons/si";

const skills = [
  {
    icon: <FaJava />,
    title: "Java",
    desc: "Object Oriented Programming & DSA",
  },
  {
    icon: <FaJsSquare />,
    title: "JavaScript",
    desc: "ES6+, DOM, Async Programming",
  },
  {
    icon: <FaReact />,
    title: "React.js",
    desc: "Reusable Components & Hooks",
  },
  {
    icon: <FaNodeJs />,
    title: "Node.js",
    desc: "Backend Development & APIs",
  },
  {
    icon: <SiExpress />,
    title: "Express.js",
    desc: "REST API Development",
  },
  {
    icon: <SiMongodb />,
    title: "MongoDB",
    desc: "NoSQL Database",
  },
  {
    icon: <SiMysql />,
    title: "MySQL",
    desc: "Relational Database",
  },
  {
    icon: <FaHtml5 />,
    title: "HTML5",
    desc: "Semantic Web Structure",
  },
  {
    icon: <FaCss3Alt />,
    title: "CSS3",
    desc: "Responsive UI Design",
  },
  {
    icon: <SiTailwindcss />,
    title: "Tailwind CSS",
    desc: "Utility First CSS",
  },
  {
    icon: <FaGitAlt />,
    title: "Git",
    desc: "Version Control",
  },
  {
    icon: <FaGithub />,
    title: "GitHub",
    desc: "Code Hosting",
  },
  
];

function Skills() {
  return (
    <section
      id="skills"
      className="bg-slate-950 py-24"
    >
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-5xl font-bold text-white">
            My <span className="text-blue-500">Skills</span>
          </h2>

          <div className="w-24 h-1 bg-blue-500 mx-auto mt-4 rounded-full"></div>

          <p className="text-gray-400 mt-8 max-w-2xl mx-auto">
            Technologies and tools I use to develop modern,
            responsive and scalable web applications.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">

          {skills.map((skill, index) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.05,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -10,
                scale: 1.04,
              }}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center hover:border-blue-500 transition-all duration-300"
            >
              <div className="text-6xl text-blue-500 flex justify-center mb-6">
                {skill.icon}
              </div>

              <h3 className="text-2xl font-semibold text-white">
                {skill.title}
              </h3>

              <p className="text-gray-400 mt-4 text-sm leading-7">
                {skill.desc}
              </p>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Skills;