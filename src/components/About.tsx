import { Download } from 'lucide-react';
import { Button } from './ui/button';
import arbabPhoto from '@/assets/arbab-photo.jpg';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const About = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);
  const handleDownloadCV = () => {
    window.open('https://docs.google.com/document/d/1xZk_9e8Bg6v4M9QwREEzNNilWyr9ZiqV/edit?usp=drive_link&ouid=116832196147046865481&rtpof=true&sd=true', '_blank');
  };

  return (
    <section id="about" className="min-h-screen flex items-center py-20 px-4">
      <div
        ref={ref}
        className={`container mx-auto transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="text-center mb-12">
          <p className="text-accent text-sm font-semibold mb-2 uppercase tracking-wider">About Me</p>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Building the Future with AI
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Left Column - Photo */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-accent to-secondary rounded-3xl blur-xl opacity-50"></div>
              <img 
                src={arbabPhoto}
                alt="Arbab Kareem"
                className="relative rounded-3xl w-full max-w-md object-cover shadow-2xl border-2 border-accent/20"
              />
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-6">
            <h3 className="text-3xl font-bold gradient-text mb-4">Arbab Kareem</h3>
            <p className="text-xl text-accent font-semibold">
              AI Agent Developer | ML Engineer | Generative AI Media Creator
            </p>

            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                I am a passionate Computer Science student at <span className="text-accent font-semibold">FAST NUCES</span>, 
                specializing in <span className="text-accent">AI media creation</span>, AI agents, computer vision, and web development. My journey into technology has been 
                driven by a desire to create intelligent solutions that make a real impact.
              </p>
              
              <p>
                My work spans designing and deploying autonomous AI agents using <span className="text-accent">N8N</span> and 
                generative AI models, crafting <span className="text-accent">AI media pipelines</span> that generate and refine visuals, building end-to-end machine learning systems with <span className="text-accent">YOLO</span> and 
                <span className="text-accent"> DeepSORT</span>, and crafting robust full-stack applications using modern frameworks 
                like <span className="text-accent">MERN</span> and <span className="text-accent">Django</span>.
              </p>
              
              <p>
                I've earned recognition for my academic excellence, including being on the <span className="text-accent font-semibold">Dean's Honors List</span>, 
                and for my leadership in community initiatives like serving as <span className="text-accent font-semibold">Best Officer at SOFTEC</span> and 
                working as a <span className="text-accent font-semibold">Peer Tutor</span> to help fellow students succeed.
              </p>
              
              <p>
                I believe in continuous learning and innovation, constantly exploring cutting-edge technologies to bridge 
                the gap between complex data and actionable insights. My goal is to contribute to projects that push the 
                boundaries of what's possible with AI and software engineering.
              </p>
            </div>

            <Button 
              onClick={handleDownloadCV}
              variant="neon"
              size="xl"
              className="hire-me-btn font-semibold tracking-wide mt-6"
            >
              <Download className="mr-2 group-hover:animate-bounce" size={20} />
              Download CV
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
