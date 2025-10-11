import { ExternalLink, Github, Bot, MessageSquare, Eye, Camera, Globe, Code, Database, Gamepad2 } from 'lucide-react';
import { Button } from './ui/button';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const Portfolio = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);
  const projects = [
    {
      icon: MessageSquare,
      title: 'Medical Chatbot using RAG',
      technologies: 'Python • RAG • NLP • Vector Embeddings',
      description: 'A healthcare chatbot using Retrieval Augmented Generation (RAG) to deliver accurate, source-backed medical information.',
      github: 'https://github.com/itsarbab0/MADICAL-CHATBOT-USING-RAG',
    },
    {
      icon: Eye,
      title: 'Sign Language Detection',
      technologies: 'Python • TensorFlow • OpenCV • Computer Vision',
      description: 'A real-time model to detect and interpret sign language, facilitating communication for the hearing-impaired.',
      github: 'https://github.com/itsarbab0/SIGN-LANGUAGE-INTERPRETER',
    },
    {
      icon: Camera,
      title: 'Object Detection (YOLOv8)',
      technologies: 'Python • YOLO • Computer Vision • Deep Learning',
      description: 'Advanced object detection system using YOLOv8 for real-time identification and tracking of multiple objects.',
      github: 'https://github.com/itsarbab0/YOLOV8-OBJECT-DETECTION',
    },
    {
      icon: Bot,
      title: 'CHOTU AI Assistant',
      technologies: 'Python • AI • NLP • Voice Recognition',
      description: 'An intelligent AI assistant similar to JARVIS, capable of understanding voice commands and performing automated tasks.',
      github: 'https://github.com/itsarbab0/CHOTU-AI-Assistant',
    },
    {
      icon: Globe,
      title: 'DevSearch (Django)',
      technologies: 'Django • PostgreSQL • JavaScript • REST API',
      description: 'A developer networking platform featuring project showcases and global talent discovery to foster professional connections.',
      github: 'https://github.com/itsarbab0/Dev-Search',
    },
    {
      icon: Gamepad2,
      title: 'AI Tic Tac Toe',
      technologies: 'Python • AI • Minimax Algorithm • Game Theory',
      description: 'An advanced Tic Tac Toe game with AI opponent using minimax algorithm for optimal gameplay decisions.',
      github: 'https://github.com/itsarbab0/AI-TicTacToe-Advanced',
    },
    {
      icon: Code,
      title: 'LeetCode Solutions',
      technologies: 'Python • Algorithms • Data Structures • Problem Solving',
      description: 'Daily problem-solving practice showcasing algorithmic thinking and data structure implementations.',
      github: 'https://github.com/itsarbab0/Daily-LeetQue',
    },
    {
      icon: Database,
      title: 'Gari Gators (DBMS)',
      technologies: 'SQL • Database Design • PostgreSQL • Backend',
      description: 'A comprehensive database management system project for vehicle management and tracking.',
      github: 'https://github.com/itsarbab0/Gari-Gator-DBMS-Database-Project',
    },
  ];

  return (
    <section id="portfolio" className="min-h-screen flex items-center py-20 px-4">
      <div
        ref={ref}
        className={`container mx-auto transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="text-center mb-16">
          <p className="text-accent text-sm font-semibold mb-2 uppercase tracking-wider">Portfolio</p>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Featured Projects
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Showcasing innovative solutions in AI, ML, and software development that demonstrate technical expertise and creativity.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <div 
              key={index}
              className={`glass-card overflow-hidden hover-lift hover-glow-pulse transition-all duration-700 group ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <div className="h-32 bg-gradient-to-br from-accent to-secondary flex items-center justify-center group-hover:animate-glow">
                <project.icon size={48} className="text-background" />
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-foreground">
                  {project.title}
                </h3>
                
                <p className="text-accent text-xs font-semibold mb-3">
                  {project.technologies}
                </p>
                
                <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex gap-3">
                  <Button 
                    variant="glass" 
                    size="sm"
                    className="project-btn font-medium"
                    onClick={() => window.open(project.github, '_blank')}
                  >
                    <Github size={16} className="mr-2 group-hover:rotate-12 transition-transform duration-300" />
                    GitHub
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
