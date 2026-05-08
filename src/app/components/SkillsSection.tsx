import { Badge } from "./ui/badge";
import { Card } from "./ui/card";
import { Code2, Palette, Terminal, Database, Wrench, Users } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const skills = [
    {
      icon: Code2,
      title: "Frontend Development",
      items: [
        "HTML5, CSS3, Tailwind CSS",
        "JavaScript, React JS",
        "Responsive and user-centric interfaces"
      ]
    },
    {
      icon: Terminal,
      title: "Programming Languages",
      items: [
        "C, C++, Java, Python",
        "DSA (Data Structures & Algorithms)",
        "Problem solving and logical thinking"
      ]
    },
    {
      icon: Wrench,
      title: "Tools & Platforms",
      items: [
        "Git & GitHub",
        "VS Code, Jupyter Notebook",
        "MS Office",
        "Figma"
      ]
    },
    {
      icon: Database,
      title: "Data & Analytics",
      items: [
        "Data Analytics & Visualization (Job Simulation)",
        "Data Modeling",
        "Cloud Platform (Job Simulation)"
      ]
    },
    {
      icon: Palette,
      title: "UI / UX Design",
      items: [
        "Design Tools: Figma, Adobe XD, Photoshop, Canva",
        "UI: Visual Design, Responsive Design, Typography, Color Theory",
        "UX: Wireframing, User Flows, Prototyping, Usability Testing"
      ]
    },
    {
      icon: Users,
      title: "Soft Skills",
      items: [
        "Teamwork, Communication, Time Management",
        "Project Planning",
        "Project Management"
      ]
    }
  ];

  const technologies = [
    "HTML5",
    "CSS3",
    "JavaScript",
    "React JS",
    "Tailwind CSS",
    "Python",
    "Java",
    "C/C++",
    "Git",
    "GitHub",
    "Figma",
    "Adobe XD",
    "Photoshop",
    "Canva",
    "VS Code",
    "Jupyter Notebook",
    "DBMS",
    "Operating Systems",
    "Computer Networks",
    "Software Engineering"
  ];

  return (
    <motion.section
      ref={sectionRef}
      id="skills"
      className="py-12 sm:py-16 lg:py-24 xl:py-32 bg-muted/30 relative overflow-hidden"
      style={{ scale, opacity }}
    >
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          className="text-center mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-tight mb-3 sm:mb-4">Skills</h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            A comprehensive skill set spanning development, design, and problem-solving
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <Card className="p-4 sm:p-6 hover:shadow-lg transition-shadow h-full relative overflow-hidden group">
                {/* Animated background gradient */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100"
                  transition={{ duration: 0.3 }}
                />

                <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4 relative z-10">
                  <motion.div
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0"
                    whileHover={{
                      rotate: [0, -10, 10, -10, 0],
                      scale: 1.2
                    }}
                    transition={{ duration: 0.5 }}
                  >
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                  </motion.div>
                  <h3 className="text-base sm:text-lg lg:text-xl">{skill.title}</h3>
                </div>
                <ul className="space-y-1.5 sm:space-y-2 relative z-10">
                  {skill.items.map((item, i) => (
                    <motion.li
                      key={i}
                      className="text-xs sm:text-sm text-muted-foreground flex items-start gap-2"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: false, amount: 0.5 }}
                      transition={{ duration: 0.3, delay: i * 0.1 }}
                    >
                      <motion.span
                        className="text-primary mt-1"
                        animate={{
                          scale: [1, 1.3, 1],
                          opacity: [0.7, 1, 0.7]
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: i * 0.2
                        }}
                      >
                        •
                      </motion.span>
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </Card>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <Card className="p-4 sm:p-6 lg:p-8 relative overflow-hidden">
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-secondary/5"
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "linear"
            }}
            style={{ backgroundSize: '200% 100%' }}
          />

          <h3 className="text-lg sm:text-xl lg:text-2xl mb-4 sm:mb-6 text-center relative z-10">Technologies & Tools</h3>
          <div className="flex flex-wrap gap-2 sm:gap-3 justify-center relative z-10">
            {technologies.map((tech, i) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: false, amount: 0.5 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                whileHover={{
                  scale: 1.2,
                  y: -5,
                  rotate: [0, -5, 5, 0]
                }}
              >
                <Badge variant="secondary" className="px-2 py-1 sm:px-3 sm:py-1.5 lg:px-4 lg:py-2 text-xs sm:text-sm cursor-default">
                  {tech}
                </Badge>
              </motion.div>
            ))}
          </div>
        </Card>
        </motion.div>

        {/* Decorative background elements */}
        <motion.div
          className="absolute top-1/4 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl"
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>
    </motion.section>
  );
}
