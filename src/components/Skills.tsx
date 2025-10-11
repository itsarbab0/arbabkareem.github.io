import { Code, Database, GitBranch, Container, Brain, Globe, Bot, Video, Image, Sparkles, Clapperboard, Layers } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const Skills = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);
  const skills = [
    { name: 'Python', level: 90, icon: Code },
    { name: 'N8N', level: 90, icon: Bot },
    { name: 'Google Flow (Veo 3)', level: 85, icon: Video },
    { name: 'Kling AI & Custom Training', level: 88, icon: Clapperboard },
    { name: 'Nano Bana', level: 82, icon: Image },
    { name: 'Google Whisk', level: 83, icon: Sparkles },
    { name: 'SQL', level: 85, icon: Database },
    { name: 'Git', level: 90, icon: GitBranch },
    { name: 'Docker', level: 80, icon: Container },
    { name: 'Machine Learning', level: 88, icon: Brain },
    { name: 'Full-Stack Dev', level: 87, icon: Globe },
  ];

  return (
    <section id="skills" className="min-h-screen flex items-center py-20 px-4">
      <div
        ref={ref}
        className={`container mx-auto transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="text-center mb-16">
          <p className="text-accent text-sm font-semibold mb-2 uppercase tracking-wider">Skills</p>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Technical Expertise
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Proficient in cutting-edge technologies and frameworks for AI, ML, and software development.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {skills.map((skill, index) => (
            <div 
              key={index}
              className={`glass-card p-6 hover-lift hover-glow-pulse transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-accent to-secondary flex items-center justify-center">
                  <skill.icon size={24} className="text-background" />
                </div>
                <h3 className="text-xl font-bold text-foreground">{skill.name}</h3>
              </div>
              
              <div className="space-y-2">
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-accent to-secondary transition-all duration-1000"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
                <p className="text-accent text-sm font-semibold text-right">{skill.level}%</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
