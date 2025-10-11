import { Award, ExternalLink, Medal, Trophy, BadgeCheck } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Button } from './ui/button';

const Certifications = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);

  const certifications = [
    {
      icon: Award,
      title: 'Develop Gen AI Apps with Gemini and Streamlit',
      issuer: 'Google Cloud Skills Boost',
      date: '2024',
      description: 'Developed generative AI applications using Gemini API and Streamlit framework for interactive AI-powered solutions',
      badgeUrl: 'https://www.cloudskillsboost.google/public_profiles/03da9ee1-f573-4444-8e79-751ab7bbd202/badges/17610071',
      credentialUrl: 'https://www.cloudskillsboost.google/public_profiles/03da9ee1-f573-4444-8e79-751ab7bbd202/badges/17610071',
    },
    {
      icon: Medal,
      title: 'Build Real World AI Applications with Gemini and Imagen',
      issuer: 'Google Cloud Skills Boost',
      date: '2024',
      description: 'Built production-ready AI applications leveraging Google Gemini and Imagen for real-world use cases',
      badgeUrl: 'https://www.cloudskillsboost.google/public_profiles/03da9ee1-f573-4444-8e79-751ab7bbd202/badges/17134989',
      credentialUrl: 'https://www.cloudskillsboost.google/public_profiles/03da9ee1-f573-4444-8e79-751ab7bbd202/badges/17134989',
    },
    {
      icon: Trophy,
      title: 'Prompt Design in Vertex AI',
      issuer: 'Google Cloud Skills Boost',
      date: '2024',
      description: 'Mastered prompt engineering techniques and best practices for Vertex AI to optimize generative AI model outputs',
      badgeUrl: 'https://www.cloudskillsboost.google/public_profiles/03da9ee1-f573-4444-8e79-751ab7bbd202/badges/17105780',
      credentialUrl: 'https://www.cloudskillsboost.google/public_profiles/03da9ee1-f573-4444-8e79-751ab7bbd202/badges/17105780',
    },
  ];

  const achievements = [
    {
      title: "Dean's Honors List",
      organization: 'FAST NUCES',
      description: 'Academic excellence recognition',
    },
    {
      title: 'Best Officer at SOFTEC',
      organization: 'FAST NUCES',
      description: 'Leadership and community initiative',
    },
    {
      title: 'Peer Tutor',
      organization: 'FAST NUCES',
      description: 'Helping fellow students succeed',
    },
  ];

  return (
    <section id="certifications" className="min-h-screen flex items-center py-20 px-4">
      <div
        ref={ref}
        className={`container mx-auto transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="text-center mb-16">
          <p className="text-accent text-sm font-semibold mb-2 uppercase tracking-wider">Credentials</p>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Certifications & Achievements
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Professional certifications and recognitions demonstrating expertise and commitment to excellence.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold text-foreground mb-8 text-center">
            <span className="text-accent">Google Cloud Skills Boost</span> Certifications
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className={`glass-card p-6 hover-lift hover-glow-pulse transition-all duration-700 group ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 0.1}s` }}
              >
                <div className="mb-4">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-accent to-secondary flex items-center justify-center group-hover:animate-glow mb-4">
                    <cert.icon size={32} className="text-background" />
                  </div>
                  <h4 className="text-lg font-bold text-foreground mb-1">{cert.title}</h4>
                  <p className="text-accent text-sm font-semibold mb-1">{cert.issuer}</p>
                  <p className="text-muted-foreground text-xs mb-3">{cert.date}</p>
                </div>

                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {cert.description}
                </p>

                <Button
                  variant="glass"
                  size="sm"
                  className="w-full project-btn font-medium"
                  onClick={() => window.open(cert.credentialUrl, '_blank')}
                >
                  <ExternalLink size={14} className="mr-2" />
                  View Credential
                </Button>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements Section */}
        <div>
          <h3 className="text-2xl font-bold text-foreground mb-8 text-center">
            Academic <span className="text-accent">Achievements</span>
          </h3>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className={`glass-card p-6 text-center hover-lift hover-glow-pulse transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${(certifications.length + index) * 0.1}s` }}
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-secondary flex items-center justify-center mx-auto mb-4">
                  <Trophy size={24} className="text-background" />
                </div>
                <h4 className="text-lg font-bold text-foreground mb-2">{achievement.title}</h4>
                <p className="text-accent text-sm font-semibold mb-2">{achievement.organization}</p>
                <p className="text-muted-foreground text-sm">{achievement.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
