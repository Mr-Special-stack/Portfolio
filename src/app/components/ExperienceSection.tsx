import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Trophy, Award } from "lucide-react";
import { motion } from "motion/react";

export function ExperienceSection() {
  const hackathons = [
    {
      title: "GenCode X",
      organization: "JIMS Engineering Management Technical Campus",
      period: "2026",
      location: "On-site",
      description: "Participated in GenCode X hackathon at JIMS Engineering Management Technical Campus. Collaborated with team members to develop innovative solutions, working on problem-solving, coding challenges, and presenting technical implementations under time constraints.",
      certificate: true
    },
    {
      title: "Smart India Hackathon (SIH) 2025",
      organization: "Smart India Hackathon",
      period: "Nov 2025",
      location: "On-site",
      description: "Selected in the internal round with an AI-based Farmer Query Support and Advisory System. Contributed to problem analysis, solution architecture, and technical planning for a real-world agricultural challenge.",
      certificate: true
    }
  ];

  const certifications = [
    { name: "GenCode X Hackathon", issuer: "JIMS Engineering Management Technical Campus" },
    { name: "Smart India Hackathon (SIH) 2025", issuer: "Smart India Hackathon" },
    { name: "Python Programming", issuer: "Relevant Platform" },
    { name: "Data Analytics & Visualization", issuer: "Job Simulation" }
  ];

  return (
    <section id="experience" className="py-12 sm:py-16 lg:py-24 xl:py-32 bg-muted/30 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          className="absolute top-0 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl"
          animate={{
            y: [0, 100, 0],
            x: [0, 50, 0],
            scale: [1, 1.3, 1]
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-0 right-1/4 w-64 h-64 bg-accent/5 rounded-full blur-3xl"
          animate={{
            y: [0, -100, 0],
            x: [0, -50, 0],
            scale: [1.3, 1, 1.3]
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          className="text-center mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-tight mb-3 sm:mb-4">Experience</h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            My journey through hackathons and technical achievements
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto mb-12 sm:mb-16">
          <motion.h3
            className="text-xl sm:text-2xl mb-6 sm:mb-8 flex items-center gap-2 sm:gap-3"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <Trophy className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
            Hackathons
          </motion.h3>

          <div className="space-y-4 sm:space-y-6 relative">
            {/* Timeline line */}
            <motion.div
              className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-primary/50 to-transparent hidden md:block"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 1 }}
              style={{ transformOrigin: "top" }}
            />

            {hackathons.map((hackathon, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ scale: 1.03, x: 15 }}
                className="relative"
              >
                {/* Timeline dot */}
                <motion.div
                  className="absolute -left-3 top-6 w-6 h-6 rounded-full bg-primary border-4 border-background hidden md:block"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: false, amount: 0.3 }}
                  transition={{ duration: 0.3, delay: index * 0.2 + 0.3 }}
                  whileHover={{ scale: 1.5 }}
                />

                <Card className="p-4 sm:p-6 hover:shadow-xl transition-all duration-300 md:ml-8 relative overflow-hidden group">
                {/* Animated background gradient on hover */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100"
                  transition={{ duration: 0.3 }}
                />
                <div className="flex flex-col md:flex-row md:items-start gap-4">
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
                      <div>
                        <h4 className="text-base sm:text-lg lg:text-xl mb-1">{hackathon.title}</h4>
                        <p className="text-sm text-muted-foreground mb-1">{hackathon.organization}</p>
                      </div>
                      <Badge variant="outline">{hackathon.period}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      <span className="inline-flex items-center gap-1">
                        📍 {hackathon.location}
                      </span>
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {hackathon.description}
                    </p>
                  </div>
                </div>
              </Card>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <Card className="p-4 sm:p-6 lg:p-8 max-w-5xl mx-auto">
          <h3 className="text-xl sm:text-2xl mb-4 sm:mb-6 flex items-center gap-2 sm:gap-3">
            <Award className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
            Certifications
          </h3>
          <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
            {certifications.map((cert, index) => (
              <div key={index} className="flex items-start gap-2 sm:gap-3 p-3 sm:p-4 rounded-lg bg-muted/50">
                <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-primary font-bold text-xs sm:text-sm">✓</span>
                </div>
                <div>
                  <p className="text-sm sm:text-base font-medium">{cert.name}</p>
                  <p className="text-xs sm:text-sm text-muted-foreground">{cert.issuer}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
        </motion.div>
      </div>
    </section>
  );
}
