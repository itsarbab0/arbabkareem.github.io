import { Github, Linkedin, Youtube, Trophy, Code, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="glass-card py-8 px-4 mt-20">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">
            © 2025 Arbab Kareem. All rights reserved.
          </p>

          <div className="flex flex-wrap gap-3 justify-center md:justify-end">
            <a 
              href="https://github.com/itsarbab0" 
              target="_blank" 
              rel="noopener noreferrer"
              className="glass-card p-2 hover:bg-accent/10 transition-all magnetic-hover"
              title="GitHub"
            >
              <Github size={18} />
            </a>
            <a 
              href="https://www.linkedin.com/in/arbabkareem" 
              target="_blank" 
              rel="noopener noreferrer"
              className="glass-card p-2 hover:bg-accent/10 transition-all magnetic-hover"
              title="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a 
              href="https://www.youtube.com/@Satisfylabs1" 
              target="_blank" 
              rel="noopener noreferrer"
              className="glass-card p-2 hover:bg-accent/10 transition-all magnetic-hover"
              title="Satisfylabs1 YouTube"
            >
              <Youtube size={18} />
            </a>
            <a 
              href="https://www.youtube.com/@theNarrator147" 
              target="_blank" 
              rel="noopener noreferrer"
              className="glass-card p-2 hover:bg-accent/10 transition-all magnetic-hover"
              title="theNarrator147 YouTube"
            >
              <Youtube size={18} />
            </a>
            <a 
              href="https://www.kaggle.com/arbabkareem" 
              target="_blank" 
              rel="noopener noreferrer"
              className="glass-card p-2 hover:bg-accent/10 transition-all magnetic-hover"
              title="Kaggle"
            >
              <Trophy size={18} />
            </a>
            <a 
              href="https://leetcode.com/u/Arbabkareem/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="glass-card p-2 hover:bg-accent/10 transition-all magnetic-hover"
              title="LeetCode"
            >
              <Code size={18} />
            </a>
            <a 
              href="https://www.instagram.com/arbab_kareem/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="glass-card p-2 hover:bg-accent/10 transition-all magnetic-hover"
              title="Instagram"
            >
              <Instagram size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
