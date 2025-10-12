import { Github, Linkedin, Rocket, Download, Youtube, Trophy, Code, Instagram } from 'lucide-react';
import { Button } from './ui/button';
import { useTypingEffect } from '@/hooks/useTypingEffect';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const Hero = () => {
  const { ref, isVisible } = useScrollAnimation(0.1);
  
  const commands = [
    { text: 'git commit -m "Building the Future with AI"', delay: 2000 },
    { text: 'npm run deploy', delay: 1500 },
    { text: '✓ Generating AI Ads...', delay: 1200 },
    { text: '✓ Building AI Solutions...', delay: 1200 },
    { text: '✓ Training ML models...', delay: 1200 },
    { text: '✓ Deploying applications...', delay: 2000 },
  ];
  
  const terminalText = useTypingEffect(commands, 60);

  const handleDownloadCV = () => {
    window.open('https://docs.google.com/document/d/1xZk_9e8Bg6v4M9QwREEzNNilWyr9ZiqV/edit?usp=drive_link&ouid=116832196147046865481&rtpof=true&sd=true', '_blank');
  };

  const handleHireMe = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 pb-10 px-4">
      <div
        ref={ref}
        className={`container mx-auto grid md:grid-cols-2 gap-12 items-center transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0 stagger-children' : 'opacity-0 translate-y-10'
        }`}
      >
        {/* Left Column */}
        <div className="space-y-6">
          <div className="flex items-center gap-2 text-accent text-sm font-medium animate-float">
            <Rocket size={20} className="animate-glow" />
            <span>Hello, I'm</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary hover:scale-105 transition-transform duration-300">
            Arbab Kareem
          </h1>
          
            <p className="text-xl md:text-2xl text-foreground/80 font-medium">
            Generative AI Media Creator | ML Engineer | Full-Stack Developer | AI Agent Developer
            </p>
          
          <p className="text-muted-foreground max-w-xl leading-relaxed">
            A Computer Science Final Year student at FAST NUCES, passionate about building intelligent, 
            scalable applications with Generative AI and Machine Learning to solve real-world problems.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <Button 
              onClick={handleHireMe}
              variant="neon"
              size="xl"
              className="hire-me-btn font-semibold tracking-wide"
            >
              <Rocket className="mr-2 animate-pulse" size={20} />
              Hire Me
            </Button>
            <Button 
              onClick={handleDownloadCV}
              variant="outline"
              size="xl"
              className="cv-download-btn font-semibold tracking-wide rounded-full border-2 border-accent/50 bg-gradient-to-r from-accent/10 to-secondary/10 hover:from-accent/20 hover:to-secondary/20 text-accent hover:border-accent/80"
            >
              <Download className="mr-2 group-hover:animate-bounce" size={20} />
              Download CV
            </Button>
          </div>

          <div className="flex flex-wrap gap-3 pt-4">
            <a 
              href="https://github.com/itsarbab0" 
              target="_blank" 
              rel="noopener noreferrer"
              className="glass-card p-3 hover:bg-accent/10 transition-all magnetic-hover"
              title="GitHub"
            >
              <Github size={20} />
            </a>
            <a 
              href="https://www.linkedin.com/in/arbabkareem" 
              target="_blank" 
              rel="noopener noreferrer"
              className="glass-card p-3 hover:bg-accent/10 transition-all magnetic-hover"
              title="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a 
              href="https://www.youtube.com/@Satisfylabs1" 
              target="_blank" 
              rel="noopener noreferrer"
              className="glass-card p-3 hover:bg-accent/10 transition-all magnetic-hover"
              title="Satisfylabs1 YouTube"
            >
              <Youtube size={20} />
            </a>
            <a 
              href="https://www.youtube.com/@theNarrator147" 
              target="_blank" 
              rel="noopener noreferrer"
              className="glass-card p-3 hover:bg-accent/10 transition-all magnetic-hover"
              title="theNarrator147 YouTube"
            >
              <Youtube size={20} />
            </a>
            <a 
              href="https://www.kaggle.com/arbabkareem" 
              target="_blank" 
              rel="noopener noreferrer"
              className="glass-card p-3 hover:bg-accent/10 transition-all magnetic-hover"
              title="Kaggle"
            >
              <Trophy size={20} />
            </a>
            <a 
              href="https://leetcode.com/u/Arbabkareem/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="glass-card p-3 hover:bg-accent/10 transition-all magnetic-hover"
              title="LeetCode"
            >
              <Code size={20} />
            </a>
            <a 
              href="https://www.instagram.com/arbab_kareem/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="glass-card p-3 hover:bg-accent/10 transition-all magnetic-hover"
              title="Instagram"
            >
              <Instagram size={20} />
            </a>
          </div>
        </div>

        {/* Right Column - Terminal */}
        <div className="space-y-8">
          <div className="glass-card p-6 animate-float hover-glow-pulse">
            <div className="flex gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <div className="font-mono text-sm min-h-[120px]">
              <div className="text-accent mb-2">arbab@ai-engineer:~$</div>
              <div className="text-foreground cursor-blink">&gt; {terminalText}</div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="glass-card p-4 text-center hover-lift hover-glow-pulse">
              <h3 className="text-3xl font-bold gradient-text mb-1">25+</h3>
              <p className="text-muted-foreground text-sm">GitHub Repos</p>
            </div>
            <div className="glass-card p-4 text-center hover-lift hover-glow-pulse">
              <h3 className="text-3xl font-bold gradient-text mb-1">15+</h3>
              <p className="text-muted-foreground text-sm">Projects Completed</p>
            </div>
            <div className="glass-card p-4 text-center hover-lift hover-glow-pulse">
              <h3 className="text-3xl font-bold gradient-text mb-1">1.5+</h3>
              <p className="text-muted-foreground text-sm">Years of Experience</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
