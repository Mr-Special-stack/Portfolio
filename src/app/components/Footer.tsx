import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { Github, Linkedin, Mail, Heart } from "lucide-react";

export function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="border-t bg-muted/50">
      <div className="container mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div className="sm:col-span-2 lg:col-span-2">
            <div className="flex items-center space-x-2 mb-3 sm:mb-4">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
                <span className="text-primary-foreground text-sm font-bold">RT</span>
              </div>
              <span className="font-semibold">Rishav Toppo</span>
            </div>
            <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6 max-w-md">
              FrontEnd Developer, UI/UX Designer & Python Programmer. Crafting seamless digital experiences
              with clean code and delightful interfaces.
            </p>
            <div className="flex items-center gap-3">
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
          </div>

          <div>
            <h4 className="text-sm sm:text-base font-medium mb-3 sm:mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><button onClick={() => scrollToSection('about')} className="hover:text-foreground transition-colors">About</button></li>
              <li><button onClick={() => scrollToSection('skills')} className="hover:text-foreground transition-colors">Skills</button></li>
              <li><button onClick={() => scrollToSection('projects')} className="hover:text-foreground transition-colors">Projects</button></li>
              <li><button onClick={() => scrollToSection('experience')} className="hover:text-foreground transition-colors">Experience</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm sm:text-base font-medium mb-3 sm:mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="mailto:ranchiuser2390@gmail.com" className="hover:text-foreground transition-colors">Email Me</a></li>
              <li><a href="https://linkedin.com/in/rishav-toppo-766250353" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">LinkedIn</a></li>
              <li><a href="https://github.com/Mr-Special-stack" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">GitHub</a></li>
              <li><button onClick={() => scrollToSection('contact')} className="hover:text-foreground transition-colors">Get in Touch</button></li>
            </ul>
          </div>
        </div>

        <Separator className="my-6 sm:my-8" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs sm:text-sm text-muted-foreground text-center md:text-left flex items-center gap-2">
            © 2026 Rishav Toppo. Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> using React & Tailwind CSS
          </p>
          <div className="flex space-x-4 sm:space-x-6 text-xs sm:text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms</a>
            <a href="#" className="hover:text-foreground transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}