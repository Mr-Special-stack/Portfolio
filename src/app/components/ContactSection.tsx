import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Mail, Github, Linkedin, MapPin } from "lucide-react";
import { motion } from "motion/react";

export function ContactSection() {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "ranchiuser2390@gmail.com",
      link: "mailto:ranchiuser2390@gmail.com"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "India",
      link: null
    }
  ];

  const socialLinks = [
    {
      icon: Linkedin,
      label: "LinkedIn",
      handle: "/in/rishav-toppo-766250353",
      link: "https://linkedin.com/in/rishav-toppo-766250353",
      color: "hover:text-blue-600"
    },
    {
      icon: Github,
      label: "GitHub",
      handle: "@Mr-Special-stack",
      link: "https://github.com/Mr-Special-stack",
      color: "hover:text-foreground"
    }
  ];

  return (
    <section id="contact" className="py-12 sm:py-16 lg:py-24 xl:py-32 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          className="absolute top-1/3 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, 40, 0],
            y: [0, -40, 0]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"
          animate={{
            scale: [1.3, 1, 1.3],
            x: [0, -40, 0],
            y: [0, 40, 0]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />

        {/* Floating particles */}
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-primary/20 rounded-full"
            initial={{
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
              y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 600),
            }}
            animate={{
              y: [null, Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 600)],
              opacity: [0, 0.6, 0],
              scale: [0, 2, 0]
            }}
            transition={{
              duration: 4 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          className="text-center mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-tight mb-3 sm:mb-4">Get In Touch</h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            I'm always open to discussing new opportunities, collaborations, or just having a chat about tech and markets
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8 mb-8 sm:mb-12">
            <motion.div
              initial={{ opacity: 0, x: -30, rotateY: -15 }}
              whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              whileHover={{ scale: 1.02, rotateY: 3 }}
              style={{ transformStyle: "preserve-3d" }}
            >
              <Card className="p-4 sm:p-6 lg:p-8 relative overflow-hidden group">
              {/* Animated border glow */}
              <motion.div
                className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-10 pointer-events-none"
                style={{
                  background: 'linear-gradient(90deg, transparent, var(--primary), transparent)',
                  backgroundSize: '200% 100%'
                }}
                animate={{
                  backgroundPosition: ['200% 0', '-200% 0']
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />
              <h3 className="text-xl sm:text-2xl mb-4 sm:mb-6 relative z-10">Contact Information</h3>
              <div className="space-y-4 sm:space-y-6 relative z-10">
                {contactInfo.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div key={index} className="flex items-start gap-3 sm:gap-4">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">{item.label}</p>
                        {item.link ? (
                          <a
                            href={item.link}
                            className="hover:text-primary transition-colors"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p>{item.value}</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t relative z-10">
                <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4">
                  Prefer email? Send me a message and I'll get back to you within 24 hours.
                </p>
                <Button className="w-full" asChild>
                  <a href="mailto:ranchiuser2390@gmail.com">
                    <Mail className="w-4 h-4 mr-2" />
                    Send Email
                  </a>
                </Button>
              </div>
            </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30, rotateY: 15 }}
              whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              whileHover={{ scale: 1.02, rotateY: -3 }}
              style={{ transformStyle: "preserve-3d" }}
            >
              <Card className="p-4 sm:p-6 lg:p-8 relative overflow-hidden group">
              {/* Pulse effect */}
              <motion.div
                className="absolute inset-0 bg-primary/5 rounded-lg"
                animate={{
                  scale: [1, 1.05, 1],
                  opacity: [0, 0.3, 0]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              <h3 className="text-xl sm:text-2xl mb-4 sm:mb-6 relative z-10">Find Me Online</h3>
              <div className="space-y-3 sm:space-y-4 relative z-10">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <motion.a
                      key={index}
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-lg border hover:border-primary transition-all group relative overflow-hidden"
                      whileHover={{ x: 10, scale: 1.03 }}
                      transition={{ duration: 0.2 }}
                    >
                      {/* Hover background effect */}
                      <motion.div
                        className="absolute inset-0 bg-primary/5"
                        initial={{ x: "-100%" }}
                        whileHover={{ x: 0 }}
                        transition={{ duration: 0.3 }}
                      />

                      <motion.div
                        className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-muted flex items-center justify-center flex-shrink-0 group-hover:bg-primary/10 transition-colors relative z-10"
                        whileHover={{
                          scale: 1.2
                        }}
                        transition={{ duration: 0.5 }}
                      >
                        <Icon className={`w-5 h-5 sm:w-6 sm:h-6 text-muted-foreground group-hover:text-primary transition-colors`} />
                      </motion.div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm sm:text-base font-medium mb-1">{social.label}</p>
                        <p className="text-xs sm:text-sm text-muted-foreground truncate">{social.handle}</p>
                      </div>
                      <motion.div
                        className="text-muted-foreground group-hover:text-primary transition-colors relative z-10"
                        animate={{ x: [0, 5, 0] }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      >
                        →
                      </motion.div>
                    </motion.a>
                  );
                })}
              </div>

              <div className="mt-6 sm:mt-8 p-3 sm:p-4 rounded-lg bg-muted/50 relative z-10">
                <p className="text-xs sm:text-sm text-muted-foreground">
                  💼 Open to freelance projects, internships, and full-time opportunities in frontend development roles.
                </p>
              </div>
            </Card>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
            whileHover={{ scale: 1.03, y: -5 }}
          >
            <Card className="p-6 sm:p-8 text-center bg-gradient-to-br from-primary/5 to-secondary/5 relative overflow-hidden group">
            {/* Animated gradient background */}
            <motion.div
              className="absolute inset-0 opacity-0 group-hover:opacity-100"
              style={{
                background: 'radial-gradient(circle at center, var(--primary)/10, transparent)'
              }}
              animate={{
                scale: [1, 1.2, 1]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />

            {/* Floating sparkles */}
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-primary rounded-full"
                initial={{
                  x: `${20 + i * 15}%`,
                  y: `${30 + i * 10}%`,
                  opacity: 0
                }}
                animate={{
                  y: [null, `${10 + i * 10}%`, null],
                  opacity: [0, 1, 0],
                  scale: [0, 1.5, 0]
                }}
                transition={{
                  duration: 2 + i * 0.3,
                  repeat: Infinity,
                  delay: i * 0.4,
                  ease: "easeInOut"
                }}
              />
            ))}
            <h3 className="text-lg sm:text-xl lg:text-2xl mb-3 sm:mb-4 relative z-10">Let's Build Something Amazing Together</h3>
            <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6 max-w-2xl mx-auto relative z-10">
              Whether you need a stunning web application, UI/UX design, or technical development expertise, I'm here to help turn your ideas into reality.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center relative z-10">
              <Button size="lg" asChild>
                <a href="mailto:ranchiuser2390@gmail.com">
                  <Mail className="w-5 h-5 mr-2" />
                  Get in Touch
                </a>
              </Button>
            </div>
          </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
