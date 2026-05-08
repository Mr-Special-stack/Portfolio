import { Code2, TrendingUp, Award, Users } from "lucide-react";
import { Card } from "./ui/card";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <motion.section
      ref={sectionRef}
      id="about"
      className="py-12 sm:py-16 lg:py-24 xl:py-32"
      style={{ opacity }}
    >
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          className="text-center mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-tight mb-3 sm:mb-4">About Me</h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            A unique blend of technical expertise and financial acumen
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-xl sm:text-2xl md:text-3xl mb-4 sm:mb-6">
              About <span className="text-primary">Me</span>
            </h3>
            <p className="text-sm sm:text-base text-muted-foreground mb-3 sm:mb-4">
              I am a <span className="text-primary">B.Tech Computer Science student at GGSIPU</span> with a strong focus on
              <span className="text-primary"> Frontend Development</span>, building modern, responsive, and user-centric web applications. I enjoy transforming ideas into clean and interactive interfaces that deliver seamless user experiences.
            </p>
            <p className="text-sm sm:text-base text-muted-foreground mb-3 sm:mb-4">
              My technical skill set includes <span className="text-primary">Java (OOP)</span>, <span className="text-primary">Python</span>, and core computer science fundamentals such as
              <span className="text-primary"> Operating Systems</span>, <span className="text-primary">DBMS</span>, <span className="text-primary">Computer Networks</span>, and
              <span className="text-primary"> Software Engineering</span>. I focus on writing structured, efficient code while applying strong problem-solving and logical thinking skills.
            </p>
            <p className="text-sm sm:text-base text-muted-foreground mb-3 sm:mb-4">
              Alongside academics, I actively participate in <span className="text-primary">hackathons and technical events</span>, where I collaborate in teams to design solutions, develop prototypes, and solve real-world problems. These experiences have strengthened my
              <span className="text-primary"> teamwork</span>, <span className="text-primary">adaptability</span>, and practical development approach.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-2 gap-3 sm:gap-4"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <motion.div whileHover={{ scale: 1.05, y: -5, rotateY: 5 }} transition={{ duration: 0.3 }}>
              <Card className="p-4 sm:p-6 hover:shadow-lg transition-shadow relative overflow-hidden group">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent opacity-0 group-hover:opacity-100 pointer-events-none"
                  transition={{ duration: 0.3 }}
                />
                <motion.div
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center mb-3 sm:mb-4 relative z-10"
                  style={{ backgroundColor: 'hsl(var(--primary) / 0.1)' }}
                  whileHover={{ rotate: 360, scale: 1.2 }}
                  transition={{ duration: 0.5 }}
                >
                  <Code2 className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: 'hsl(var(--primary))' }} />
                </motion.div>
                <h4 className="text-sm sm:text-base font-semibold mb-1 sm:mb-2 relative z-10">B.Tech</h4>
                <p className="text-xs sm:text-sm text-muted-foreground relative z-10">Computer Science, GGSIPU</p>
              </Card>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05, y: -5, rotateY: 5 }} transition={{ duration: 0.3 }}>
              <Card className="p-4 sm:p-6 hover:shadow-lg transition-shadow relative overflow-hidden group">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-secondary/10 to-transparent opacity-0 group-hover:opacity-100 pointer-events-none"
                  transition={{ duration: 0.3 }}
                />
                <motion.div
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center mb-3 sm:mb-4 relative z-10"
                  style={{ backgroundColor: 'hsl(var(--secondary) / 0.1)' }}
                  whileHover={{ rotate: 360, scale: 1.2 }}
                  transition={{ duration: 0.5 }}
                >
                  <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: 'hsl(var(--secondary))' }} />
                </motion.div>
                <h4 className="text-sm sm:text-base font-semibold mb-1 sm:mb-2 relative z-10">10+</h4>
                <p className="text-xs sm:text-sm text-muted-foreground relative z-10">Projects Completed</p>
              </Card>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05, y: -5, rotateY: 5 }} transition={{ duration: 0.3 }}>
              <Card className="p-4 sm:p-6 hover:shadow-lg transition-shadow relative overflow-hidden group">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-accent/10 to-transparent opacity-0 group-hover:opacity-100 pointer-events-none"
                  transition={{ duration: 0.3 }}
                />
                <motion.div
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center mb-3 sm:mb-4 relative z-10"
                  style={{ backgroundColor: 'hsl(var(--accent) / 0.1)' }}
                  whileHover={{ rotate: 360, scale: 1.2 }}
                  transition={{ duration: 0.5 }}
                >
                  <Award className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: 'hsl(var(--accent))' }} />
                </motion.div>
                <h4 className="text-sm sm:text-base font-semibold mb-1 sm:mb-2 relative z-10">2+</h4>
                <p className="text-xs sm:text-sm text-muted-foreground relative z-10">Hackathons</p>
              </Card>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05, y: -5, rotateY: 5 }} transition={{ duration: 0.3 }}>
              <Card className="p-4 sm:p-6 hover:shadow-lg transition-shadow relative overflow-hidden group">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent opacity-0 group-hover:opacity-100 pointer-events-none"
                  transition={{ duration: 0.3 }}
                />
                <motion.div
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center mb-3 sm:mb-4 relative z-10"
                  style={{ backgroundColor: 'hsl(var(--primary) / 0.1)' }}
                  whileHover={{ rotate: 360, scale: 1.2 }}
                  transition={{ duration: 0.5 }}
                >
                  <Users className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: 'hsl(var(--primary))' }} />
                </motion.div>
                <h4 className="text-sm sm:text-base font-semibold mb-1 sm:mb-2 relative z-10">Frontend</h4>
                <p className="text-xs sm:text-sm text-muted-foreground relative z-10">Specialist</p>
              </Card>
            </motion.div>
          </motion.div>
        </div>

        {/* Decorative parallax elements */}
        <motion.div
          className="absolute top-20 right-10 w-20 h-20 bg-primary/5 rounded-full blur-xl"
          style={{ y }}
        />
        <motion.div
          className="absolute bottom-20 left-10 w-32 h-32 bg-secondary/5 rounded-full blur-xl"
          style={{ y: useTransform(scrollYProgress, [0, 1], [-50, 50]) }}
        />
      </div>
    </motion.section>
  );
}
