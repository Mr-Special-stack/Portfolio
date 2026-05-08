import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Github, Code2, Music, TrendingUp, Map, FileCode } from "lucide-react";
import { motion } from "motion/react";

export function ProjectsSection() {
  const projects = [
    {
      title: "Gold Drawdown",
      category: "Financial Analysis",
      description: "Technical analysis tool for gold market drawdown patterns and trading strategies with interactive visualizations.",
      technologies: ["JavaScript", "Chart.js", "Data Analysis"],
      icon: TrendingUp,
      color: "primary",
      githubLink: "https://github.com/Mr-Special-stack/Gold_Drawdown"
    },
    {
      title: "SIH2025",
      category: "Hackathon Project",
      description: "Smart India Hackathon 2025 project - AI-based Farmer Query Support and Advisory System for agricultural problem-solving.",
      technologies: ["TypeScript", "React", "AI/ML"],
      icon: Code2,
      color: "secondary",
      githubLink: "https://github.com/Mr-Special-stack/SIH2025"
    },
    {
      title: "Jharkhand Civic Reporting",
      category: "Web Application",
      description: "Civic issue reporting platform for Jharkhand region enabling citizens to report and track local civic problems.",
      technologies: ["TypeScript", "React", "Web Development"],
      icon: Map,
      color: "primary",
      githubLink: "https://github.com/Mr-Special-stack/Jharkhand_Civic_Reporting"
    },
    {
      title: "Music Recommendation UI",
      category: "Frontend Project",
      description: "User interface for music recommendation system with personalized playlist generation and discovery features.",
      technologies: ["HTML", "CSS", "JavaScript"],
      icon: Music,
      color: "accent",
      githubLink: "https://github.com/Mr-Special-stack/Music_RecommendationUI"
    },
    {
      title: "Music Player",
      category: "Web Application",
      description: "Interactive web-based music player with playlist management, audio controls, and modern user interface.",
      technologies: ["HTML", "CSS", "JavaScript"],
      icon: Music,
      color: "secondary",
      githubLink: "https://github.com/Mr-Special-stack/Music-Player"
    },
    {
      title: "Projects",
      category: "Portfolio Repository",
      description: "Collection of various development projects and code samples showcasing different technologies and implementations.",
      technologies: ["Various"],
      icon: FileCode,
      color: "primary",
      githubLink: "https://github.com/Mr-Special-stack/Projects"
    }
  ];

  return (
    <section id="projects" className="py-12 sm:py-16 lg:py-24 xl:py-32 relative overflow-hidden">
      {/* Background animated gradient */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
          animate={{
            x: [0, -50, 0],
            y: [0, 50, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-1/4 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"
          animate={{
            x: [0, 50, 0],
            y: [0, -50, 0],
            scale: [1.2, 1, 1.2]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          className="text-center mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-tight mb-3 sm:mb-4">Portfolio</h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            My projects spanning web development, financial analysis, and hackathon solutions
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30, rotateX: -15 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{
                  scale: 1.05,
                  y: -10,
                  rotateY: 5,
                  transition: { duration: 0.3 }
                }}
                style={{ transformStyle: "preserve-3d" }}
              >
                <Card className="p-4 sm:p-6 hover:shadow-xl transition-all duration-300 group flex flex-col h-full relative overflow-hidden">
                {/* Shimmer effect on hover */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/10 to-transparent"
                  initial={{ x: -200 }}
                  whileHover={{ x: 200 }}
                  transition={{ duration: 0.6 }}
                />

                <div className="mb-3 sm:mb-4 flex-1 relative z-10">
                  <motion.div
                    className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg flex items-center justify-center mb-3 sm:mb-4 transition-transform relative"
                    style={{ backgroundColor: `hsl(var(--${project.color}) / 0.1)` }}
                    whileHover={{
                      scale: 1.2,
                      rotate: 360
                    }}
                    transition={{ duration: 0.5 }}
                  >
                    <Icon className="w-6 h-6 sm:w-7 sm:h-7" style={{ color: `hsl(var(--${project.color}))` }} />

                    {/* Glow effect */}
                    <motion.div
                      className="absolute inset-0 rounded-lg blur-md opacity-0 group-hover:opacity-50"
                      style={{ background: `hsl(var(--${project.color}))` }}
                    />
                  </motion.div>
                  <Badge variant="outline" className="mb-2 sm:mb-3 text-xs">
                    {project.category}
                  </Badge>
                  <h3 className="text-base sm:text-lg lg:text-xl mb-2 sm:mb-3">{project.title}</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4">
                    {project.description}
                  </p>
                </div>

                <div className="mb-3 sm:mb-4 relative z-10">
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2 relative z-10">
                  <Button variant="outline" size="sm" className="flex-1 text-xs sm:text-sm" asChild>
                    <a href={project.githubLink} target="_blank" rel="noopener noreferrer">
                      <Github className="w-4 h-4 mr-1" />
                      View Code
                    </a>
                  </Button>
                </div>
              </Card>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <Button variant="outline" size="lg" asChild>
            <a href="https://github.com/Mr-Special-stack" target="_blank" rel="noopener noreferrer">
              <Github className="w-5 h-5 mr-2" />
              View All Projects on GitHub
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
