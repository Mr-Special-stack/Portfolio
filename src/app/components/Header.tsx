import { Button } from "./ui/button";
import { Menu, Github, Linkedin, Mail } from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <motion.header
      className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto flex h-14 sm:h-16 items-center justify-between px-4 sm:px-6">
        <div className="flex items-center space-x-8">
          <motion.button
            onClick={() => scrollToSection('hero')}
            className="flex items-center space-x-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
              <span className="text-primary-foreground text-sm font-bold">RT</span>
            </div>
            <span className="font-semibold text-sm sm:text-base">Rishav Toppo</span>
          </motion.button>
          <nav className="hidden md:flex items-center space-x-4 lg:space-x-6">
            <button onClick={() => scrollToSection('about')} className="text-sm lg:text-base text-muted-foreground hover:text-foreground transition-colors">
              About
            </button>
            <button onClick={() => scrollToSection('skills')} className="text-sm lg:text-base text-muted-foreground hover:text-foreground transition-colors">
              Skills
            </button>
            <button onClick={() => scrollToSection('projects')} className="text-muted-foreground hover:text-foreground transition-colors">
              Projects
            </button>
            <button onClick={() => scrollToSection('experience')} className="text-muted-foreground hover:text-foreground transition-colors">
              Experience
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-muted-foreground hover:text-foreground transition-colors">
              Contact
            </button>
          </nav>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="icon" asChild className="hidden md:inline-flex">
            <a href="https://linkedin.com/in/rishav-toppo-766250353" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <Linkedin className="h-5 w-5" />
            </a>
          </Button>
          <Button variant="ghost" size="icon" asChild className="hidden md:inline-flex">
            <a href="https://github.com/Mr-Special-stack" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <Github className="h-5 w-5" />
            </a>
          </Button>
          <Button variant="ghost" size="icon" asChild className="hidden md:inline-flex">
            <a href="mailto:ranchiuser2390@gmail.com" aria-label="Email">
              <Mail className="h-5 w-5" />
            </a>
          </Button>
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
      {isMenuOpen && (
        <div className="md:hidden border-t bg-background">
          <nav className="container mx-auto px-4 py-4 flex flex-col space-y-3">
            <button onClick={() => scrollToSection('about')} className="text-left text-muted-foreground hover:text-foreground transition-colors">
              About
            </button>
            <button onClick={() => scrollToSection('skills')} className="text-left text-muted-foreground hover:text-foreground transition-colors">
              Skills
            </button>
            <button onClick={() => scrollToSection('projects')} className="text-left text-muted-foreground hover:text-foreground transition-colors">
              Projects
            </button>
            <button onClick={() => scrollToSection('experience')} className="text-left text-muted-foreground hover:text-foreground transition-colors">
              Experience
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-left text-muted-foreground hover:text-foreground transition-colors">
              Contact
            </button>
            <div className="flex items-center space-x-2 pt-2">
              <Button variant="ghost" size="icon" asChild>
                <a href="https://linkedin.com/in/rishav-toppo-766250353" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <Linkedin className="h-5 w-5" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="https://github.com/Mr-Special-stack" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <Github className="h-5 w-5" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="mailto:ranchiuser2390@gmail.com" aria-label="Email">
                  <Mail className="h-5 w-5" />
                </a>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </motion.header>
  );
}