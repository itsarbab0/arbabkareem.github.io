import { Bot, Brain, Code2, Sparkles, Video, Image, Wand2, Clapperboard, Layers } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const Services = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);

  const services = [
    {
      icon: Bot,
      title: 'AI Agent Developer',
      description: 'Designing and deploying autonomous AI agents using N8N and generative AI models to automate complex business workflows, from content creation to data retrieval.',
    },
    {
      icon: Brain,
      title: 'Machine Learning Engineer',
      description: 'Building and deploying end-to-end machine learning models for computer vision and NLP. Experienced in object detection (YOLO), multi-object tracking (DeepSORT), and RAG architecture.',
    },
    {
      icon: Video,
      title: 'AI Video Generation (Veo 3)',
      description: 'Creating stunning AI-generated videos using Google Flow powered by Veo 3. From concept to final video, I deliver high-quality visual content for marketing, entertainment, and educational purposes.',
    },
    {
      icon: Clapperboard,
      title: 'Kling AI & Custom Face Training',
      description: 'Expert in Kling AI for advanced video generation with custom training capabilities. Train AI models on your videos to generate personalized content featuring your face, creating authentic and engaging video content at scale.',
    },
    {
      icon: Image,
      title: 'AI Image Processing & Generation',
      description: 'Expert in Google Nano Bana for advanced image editing, merging, and generation. Transform your visual content with AI-powered enhancement, restoration, and creative manipulation.',
    },
    {
      icon: Wand2,
      title: 'Visual Content Creation (Whisk)',
      description: 'Utilizing Google Whisk to generate compelling images and create dynamic visuals with Veo 3 preview. Perfect for brands looking to create unique, AI-powered visual narratives.',
    },
    {
      icon: Code2,
      title: 'Full-Stack Developer',
      description: 'Crafting responsive and scalable web applications using modern technology stacks, including MERN and Django, to deliver robust and user-friendly experiences.',
    },
    {
      icon: Sparkles,
      title: 'Generative AI Content Creator',
      description: 'Specializing in the development of compelling AI-generated advertisements. I leverage cutting-edge video and image synthesis models to create high-impact marketing content that captures audience attention and drives results.',
    },
  ];

  return (
    <section id="services" className="min-h-screen flex items-center py-20 px-4">
      <div
        ref={ref}
        className={`container mx-auto transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="text-center mb-16">
          <p className="text-accent text-sm font-semibold mb-2 uppercase tracking-wider">Services</p>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            What I Do
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Transforming ideas into intelligent solutions through cutting-edge technology and innovative approaches.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <div 
              key={index}
              className={`glass-card p-8 hover-lift hover-glow-pulse transition-all duration-700 group ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <div className="mb-6 relative">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-accent to-secondary flex items-center justify-center group-hover:animate-glow">
                  <service.icon size={32} className="text-background" />
                </div>
              </div>
              
              <h3 className="text-2xl font-bold mb-4 text-foreground">
                {service.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
