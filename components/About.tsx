import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import DomeGallery from './DomeGallery';

// Personal images
import portraitTraditional from 'figma:asset/1b84435a2650fdba67776cfe5cbf34931d7a6c2f.png';
import portraitProfessional from 'figma:asset/bccc63f8666a01ca1f4d873e436f2f8e7f4ce7e6.png';
import portraitCasual from 'figma:asset/3924095c87f6dd8f1f16961aa20482dbf7ff90d5.png';

export function About() {
  const timeline = [
    {
      year: "2025",
      title: "Exchange at Erasmus University",
      description: "AI in Strategy Consulting, Brand Development, Entrepreneurial Lab",
      highlight: true
    },
    {
      year: "2024",
      title: "Academic Excellence Recognition",
      description: "Dean's List, Scholarship recipient, Leadership in student organizations"
    },
    {
      year: "2023-24",
      title: "Strategic Marketing Consultant",
      description: "Led multi-client campaigns, developed data-driven strategies across industries"
    },
    {
      year: "2023",
      title: "Research Expedition - Colombia",
      description: "Reached Alliance fieldwork in post-conflict communities"
    },
    {
      year: "2022-23",
      title: "Marketing Operations Leadership",
      description: "Agency coordination, campaign optimization, stakeholder management"
    }
  ];

  return (
    <section id="about" className="py-24 bg-gradient-to-b from-background to-card grid-overlay-fine">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            About Me
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto font-light leading-relaxed">
            A marketing strategist who bridges <span className="text-accent font-medium">data</span> and 
            <span className="text-accent-secondary font-medium"> creativity</span>, with experience across three continents 
            and a passion for evidence-led campaigns that drive real <span className="text-accent-tertiary font-medium">growth</span>.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Interactive Photo Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-center mb-6"
            >
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-3"
                  style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                My Journey
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Interactive <span className="text-accent-secondary font-medium">3D gallery</span> of moments from across three continents
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
              className="h-96 md:h-[500px] lg:h-[600px] rounded-2xl overflow-hidden bg-gradient-to-br from-card to-secondary/20 border border-border/50 shadow-2xl"
            >
              <DomeGallery
                images={[
                  // Your personal images
                  {
                    src: portraitTraditional,
                    alt: 'Sujeet in traditional Indian attire - celebrating cultural heritage'
                  },
                  {
                    src: portraitProfessional,
                    alt: 'Professional headshot - strategic marketing consultant'
                  },
                  {
                    src: portraitCasual,
                    alt: 'Casual portrait - authentic moment with warm lighting'
                  },
                  // Placeholder images (replace these with more personal photos)
                  {
                    src: 'https://images.unsplash.com/photo-1568983268695-74a04650c8b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25mZXJlbmNlJTIwcHJlc2VudGF0aW9uJTIwYnVzaW5lc3N8ZW58MXx8fHwxNzU3MDgyMTkyfDA&ixlib=rb-4.1.0&q=80&w=400',
                    alt: 'Conference presentations and speaking engagements'
                  },
                  {
                    src: 'https://images.unsplash.com/photo-1656836476760-77c0d09257ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxyZXNlYXJjaCUyMGZpZWxkJTIwd29ya3xlbnwxfHx8fDE3NTcwOTcyMDF8MA&ixlib=rb-4.1.0&q=80&w=400',
                    alt: 'Field research in Colombia with Reach Alliance'
                  },
                  {
                    src: 'https://images.unsplash.com/photo-1715807998380-dc4a84402358?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxncmFkdWF0aW9uJTIwY2VyZW1vbnklMjBhY2FkZW1pY3xlbnwxfHx8fDE3NTcxMTY5OTF8MA&ixlib=rb-4.1.0&q=80&w=400',
                    alt: 'Academic graduation and milestones'
                  },
                  {
                    src: 'https://images.unsplash.com/photo-1724018305000-616597f21304?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHR0cmF2ZWwlMjBzdHVkeSUyMGFicm9hZHxlbnwxfHx8fDE3NTcxNzY5MjZ8MA&ixlib=rb-4.1.0&q=80&w=400',
                    alt: 'International travel and study abroad experiences'
                  },
                  {
                    src: 'https://images.unsplash.com/photo-1675716921224-e087a0cca69a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxuZXR3b3JraW5nJTIwYnVzaW5lc3MlMjBldmVudHxlbnwxfHx8fDE3NTcxNzY5MzB8MA&ixlib=rb-4.1.0&q=80&w=400',
                    alt: 'Professional networking and business events'
                  },
                  {
                    src: 'https://images.unsplash.com/photo-1732437334226-e96e72272bc4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxzdGFydHVwJTIwbWVldGluZyUyMGNvbGxhYm9yYXRpb258ZW58MXx8fHwxNzU3MTc2OTM0fDA&ixlib=rb-4.1.0&q=80&w=400',
                    alt: 'Startup meetings and collaborative projects'
                  },
                  {
                    src: 'https://images.unsplash.com/photo-1667918135450-e8f2c1abd480?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxhY2hpZXZlbWVudCUyMGF3YXJkJTIwcmVjb2duaXRpb258ZW58MXx8fHwxNzU3MTM0NzU1fDA&ixlib=rb-4.1.0&q=80&w=400',
                    alt: 'Achievement awards and professional recognition'
                  },
                  {
                    src: 'https://images.unsplash.com/photo-1731983568664-9c1d8a87e7a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxsaWJyYXJ5JTIwc3R1ZHklMjBhY2FkZW1pYyUyMHdvcmt8ZW58MXx8fHwxNzU3MTc2OTQxfDA&ixlib=rb-4.1.0&q=80&w=400',
                    alt: 'Library study sessions and academic work'
                  },
                  {
                    src: 'https://images.unsplash.com/photo-1659080927204-de39f5fdfb02?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxtZW50b3JzaGlwJTIwZ3VpZGFuY2UlMjBjYXJlZXJ8ZW58MXx8fHwxNzU3MTc2OTQ2fDA&ixlib=rb-4.1.0&q=80&w=400',
                    alt: 'Mentorship and career guidance sessions'
                  },
                ]}
                fit={0.7}
                minRadius={400}
                maxRadius={800}
                overlayBlurColor="rgba(10,10,10,0.8)"
                grayscale={false}
                imageBorderRadius="24px"
                openedImageBorderRadius="32px"
                openedImageWidth="500px"
                openedImageHeight="500px"
                dragSensitivity={15}
                segments={30}
              />
            </motion.div>
          </motion.div>

          {/* Timeline & Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-6"
                  style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Career Timeline
              </h3>
              <div className="space-y-6">
                {timeline.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className={`relative pl-8 border-l-2 ${
                      item.highlight 
                        ? 'border-accent' 
                        : 'border-border'
                    }`}
                  >
                    <div className={`absolute w-4 h-4 rounded-full -left-2 top-1 ${
                      item.highlight 
                        ? 'bg-accent shadow-lg shadow-accent/50' 
                        : 'bg-muted'
                    }`} />
                    <div className="pb-4">
                      <div className="flex items-center gap-3 mb-2">
                        <span className={`text-sm font-mono px-2 py-1 rounded ${
                          item.highlight 
                            ? 'bg-accent/20 text-accent' 
                            : 'bg-muted text-muted-foreground'
                        }`}>
                          {item.year}
                        </span>
                      </div>
                      <h4 className="font-semibold text-foreground mb-2">
                        {item.title}
                      </h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-card to-secondary/10 rounded-xl p-6 border border-border/50"
            >
              <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <span className="w-2 h-2 bg-accent rounded-full"></span>
                Current Focus
              </h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Pursuing advanced studies in AI strategy consulting at Erasmus University while 
                building expertise in <span className="text-accent-secondary font-medium">data-driven marketing automation</span> and 
                <span className="text-accent-tertiary font-medium"> cross-cultural brand development</span>.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-card to-secondary/10 rounded-xl p-6 border border-border/50"
            >
              <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <span className="w-2 h-2 bg-accent-secondary rounded-full"></span>
                Looking Ahead
              </h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Eligible for Dutch Orientation-Year visa, open to consulting projects, 
                full-time opportunities, and research collaborations across Europe and beyond.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}