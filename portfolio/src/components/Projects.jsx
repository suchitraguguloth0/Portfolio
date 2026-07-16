import { motion } from "framer-motion";
import {
  FaGithub,
  FaExternalLinkAlt,
} from "react-icons/fa";

const projects = [
  {
    title: "Job Portal",
    image: "/jobportal.png",

    description:
      "A full-stack MERN application that connects job seekers with recruiters. Users can register, search jobs, post jobs, and manage applications through a modern dashboard.",

    tech: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "Tailwind",
    ],

    github: "https://github.com/suchitraguguloth0/MERN-Job_Portal.git",

    live:  "https://inquisitive-cheesecake-e2d0c2.netlify.app",
  },

  {
    title: "Task Tracker",

    image: "/tasktracker.png",

    description:
      "A responsive task management application with complete CRUD operations. Users can create, update, delete and organize daily tasks efficiently.",

    tech: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
    ],

    github: "https://github.com/suchitraguguloth0/MERN_Stack_Task_Tracker.git",

    live: "https://majestic-pudding-12c110.netlify.app/",
  },
];

function Projects() {
  return (
    <section
      id="projects"
      className="bg-slate-900 py-24"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .7 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-5xl font-bold text-white">
            Featured
            <span className="text-blue-500">
              {" "}Projects
            </span>
          </h2>

          <div className="w-24 h-1 bg-blue-500 rounded-full mx-auto mt-5"></div>

          <p className="text-gray-400 mt-8 max-w-2xl mx-auto">
            Some of the projects I've developed while learning
            Full Stack Web Development.
          </p>

        </motion.div>

        {/* Cards */}

        <div className="space-y-14 mt-20">

          {projects.map((project, index) => (

            <motion.div
              key={project.title}

              initial={{
                opacity:0,
                y:50
              }}

              whileInView={{
                opacity:1,
                y:0
              }}

              transition={{
                duration:.6
              }}

              viewport={{
                once:true
              }}

              className={`grid lg:grid-cols-2 gap-10 items-center
              ${
                index % 2 === 1
                  ? "lg:[&>*:first-child]:order-2"
                  : ""
              }`}
            >

              {/* Image */}

              <div>

                <img
                  src={project.image}
                  alt={project.title}
                  className="rounded-2xl border border-slate-700 shadow-2xl hover:scale-105 transition duration-500"
                />

              </div>

              {/* Content */}

              <div>

                <h3 className="text-4xl font-bold text-white">
                  {project.title}
                </h3>

                <p className="text-gray-400 mt-6 leading-8">
                  {project.description}
                </p>

                {/* Tech */}

                <div className="flex flex-wrap gap-3 mt-8">

                  {project.tech.map((tech)=>(
                    <span
                      key={tech}
                      className="bg-slate-800 border border-slate-700 px-4 py-2 rounded-full text-blue-400"
                    >
                      {tech}
                    </span>
                  ))}

                </div>

                {/* Buttons */}

                <div className="flex gap-5 mt-10">

                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl transition"
                  >
                    <FaGithub />
                    GitHub
                  </a>

                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 border border-blue-500 hover:bg-blue-500 px-6 py-3 rounded-xl transition"
                  >
                    <FaExternalLinkAlt />
                    Live Demo
                  </a>

                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;