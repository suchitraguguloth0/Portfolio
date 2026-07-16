import { motion } from "framer-motion";
import {
  FaGraduationCap,
  FaUniversity,
  FaCode,
} from "react-icons/fa";

const timeline = [
  {
    year: "2024",
    icon: <FaUniversity />,
    title: "Bachelor of Engineering",
    subtitle: "University College of Engineering",
    description:
      "Started B.E. in Computer Science Engineering at Osmania University.",
  },
  {
    year: "Present",
    icon: <FaGraduationCap />,
    title: "Computer Science Engineering",
    subtitle: "CGPA: 8.5",
    description:
      "Learning Java, Data Structures & Algorithms, React.js, Node.js, Express.js, MongoDB and Full Stack Development.",
  },
  {
    year: "2028",
    icon: <FaGraduationCap />,
    title: "Expected Graduation",
    subtitle: "Osmania University",
    description:
      "Focused on becoming a Java Full Stack Developer and building scalable web applications.",
  },
];

function Education() {
  return (
    <section id="education" className="bg-slate-950 py-24">
      <div className="max-w-6xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-5xl font-bold">
            Education
            <span className="text-blue-500"> & Journey</span>
          </h2>

          <div className="w-24 h-1 bg-blue-500 rounded-full mx-auto mt-5"></div>

          <p className="text-gray-400 mt-8">
            My academic journey and continuous learning in software development.
          </p>
        </motion.div>

        <div className="relative mt-20">

          {/* Timeline Line */}
          <div className="absolute left-5 top-0 bottom-0 w-1 bg-blue-500 hidden md:block"></div>

          <div className="space-y-12">

            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="flex gap-8"
              >
                {/* Icon */}
                <div className="hidden md:flex w-10 h-10 rounded-full bg-blue-600 items-center justify-center text-white z-10">
                  {item.icon}
                </div>

                {/* Card */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 flex-1 hover:border-blue-500 transition">

                  <span className="text-blue-400 font-semibold">
                    {item.year}
                  </span>

                  <h3 className="text-2xl font-bold mt-2">
                    {item.title}
                  </h3>

                  <h4 className="text-gray-300 mt-2">
                    {item.subtitle}
                  </h4>

                  <p className="text-gray-400 mt-4 leading-7">
                    {item.description}
                  </p>

                </div>

              </motion.div>
            ))}

          </div>

        </div>

        {/* LeetCode Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-10 text-center shadow-xl">

            <FaCode className="text-6xl mx-auto mb-6" />

            <h3 className="text-3xl font-bold">
              Coding Journey
            </h3>

            <p className="mt-5 text-lg">
              Solved <strong>109+ LeetCode Problems</strong> while improving
              Data Structures, Algorithms and Java programming skills.
            </p>

            <a
              href="https://leetcode.com/u/suchithracodedaily/"
              target="_blank"
              rel="noreferrer"
              className="inline-block mt-8 bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:scale-105 transition"
            >
              View LeetCode Profile
            </a>

          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default Education;