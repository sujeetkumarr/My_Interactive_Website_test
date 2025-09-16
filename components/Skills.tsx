import { useState } from 'react';
import { motion } from 'motion/react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { siteContent } from '../data/content';


export function Skills() {
  const [selectedSkill, setSelectedSkill] = useState<{
    name: string;
    example: string;
    category: string;
  } | null>(null);

  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);



  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {siteContent.skills.title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A comprehensive set of tools and methodologies for building data-driven marketing strategies.
          </p>
        </motion.div>



        {/* Detailed Skills Grid */}
        <div className="max-w-5xl mx-auto space-y-12">
          {siteContent.skills.categories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle className="text-xl text-foreground">
                    {category.name}
                  </CardTitle>
                </CardHeader>
                
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                    {category.items.map((skill, skillIndex) => (
                      <Dialog key={skillIndex}>
                        <DialogTrigger
                          className="border bg-background text-foreground hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50 h-auto p-3 justify-start text-left hover:border-[#00C6FF]/50 hover:bg-[#00C6FF]/5 transition-all duration-200 group inline-flex items-center rounded-md cursor-pointer w-full"
                          onMouseEnter={() => setHoveredSkill(skill.name)}
                          onMouseLeave={() => setHoveredSkill(null)}
                          onClick={() => setSelectedSkill({
                            name: skill.name,
                            example: skill.example,
                            category: category.name
                          })}
                        >
                          <div className="w-full">
                            <div className="font-medium text-sm group-hover:text-[#00C6FF] transition-colors">
                              {skill.name}
                            </div>
                            
                            {/* Hover tooltip */}
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ 
                                opacity: hoveredSkill === skill.name ? 1 : 0,
                                height: hoveredSkill === skill.name ? 'auto' : 0
                              }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden"
                            >
                              <div className="text-xs text-muted-foreground mt-1 pt-1 border-t border-border/30">
                                {skill.example}
                              </div>
                            </motion.div>
                          </div>
                        </DialogTrigger>

                        <DialogContent className="max-w-md">
                          <DialogHeader>
                            <DialogTitle className="flex items-center space-x-2">
                              <span>{skill.name}</span>
                              <Badge variant="outline" className="text-xs">
                                {category.name}
                              </Badge>
                            </DialogTitle>
                          </DialogHeader>
                          
                          <div className="space-y-4">
                            <div>
                              <h4 className="font-medium text-sm text-foreground mb-2">
                                Primary Use Case
                              </h4>
                              <p className="text-sm text-muted-foreground">
                                {skill.example}
                              </p>
                            </div>

                            {/* Additional examples based on skill name */}
                            <div>
                              <h4 className="font-medium text-sm text-foreground mb-2">
                                Experience Level
                              </h4>
                              <div className="flex items-center space-x-2">
                                <div className="flex space-x-1">
                                  {[1, 2, 3, 4, 5].map((level) => (
                                    <div
                                      key={level}
                                      className={`w-2 h-2 rounded-full ${
                                        level <= getSkillLevel(skill.name)
                                          ? 'bg-[#00C6FF]'
                                          : 'bg-muted'
                                      }`}
                                    />
                                  ))}
                                </div>
                                <span className="text-xs text-muted-foreground">
                                  {getSkillLevelText(skill.name)}
                                </span>
                              </div>
                            </div>

                            <div>
                              <h4 className="font-medium text-sm text-foreground mb-2">
                                Recent Application
                              </h4>
                              <p className="text-sm text-muted-foreground">
                                {getRecentApplication(skill.name)}
                              </p>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Reduced Motion Version */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-muted/50 rounded-lg p-6 max-w-2xl mx-auto">
            <p className="text-sm text-muted-foreground">
              <strong>Accessibility note:</strong> All interactions work with keyboard navigation. 
              Use Tab to navigate skills, Enter to open details, and Escape to close.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Helper functions for skill details
function getSkillLevel(skillName: string): number {
  const levels: Record<string, number> = {
    'Google Ads': 5,
    'Google Analytics 4': 5,
    'Meta Ads': 4,
    'CRO': 4,
    'Mailchimp': 4,
    'HubSpot': 3,
    'N8N/MAKE': 3,
    'SPSS': 4,
    'Tableau': 3,
    'Excel (Advanced)': 5,
    'Python (basic)': 2,
    'Figma': 4,
    'Canva': 5,
    'SEO Content': 4,
  };
  return levels[skillName] || 3;
}

function getSkillLevelText(skillName: string): string {
  const level = getSkillLevel(skillName);
  const labels = ['Beginner', 'Basic', 'Intermediate', 'Advanced', 'Expert'];
  return labels[level - 1] || 'Intermediate';
}

function getRecentApplication(skillName: string): string {
  const applications: Record<string, string> = {
    'Google Ads': 'Managed $20K+ budget for Tetramind Asia, achieving 520% ROI through strategic bidding and audience targeting.',
    'Google Analytics 4': 'Built custom conversion tracking dashboards for G\'day Broadcast Agency, improving client reporting accuracy.',
    'Meta Ads': 'Coordinated social media campaigns resulting in +50% reach for broadcast agency clients.',
    'CRO': 'A/B tested landing pages and email campaigns, increasing CTR by +22% for multiple clients.',
    'Mailchimp': 'Designed automated email sequences for client retention and upselling programs.',
    'HubSpot': 'Implemented lifecycle automation workflows integrating CRM data with marketing campaigns.',
    'N8N/MAKE': 'Created workflow automations for job tracking and content distribution processes.',
    'SPSS': 'Analyzed 10k+ commuter datasets for EY Sweeney transport strategic recommendations.',
    'Tableau': 'Created interactive dashboards for marketing performance visualization and reporting.',
    'Excel (Advanced)': 'Built forecasting models and pivot analysis for campaign budget optimization.',
    'Python (basic)': 'Used for data cleaning and basic automation scripts in research projects.',
    'Figma': 'Created rapid wireframes for client projects and marketing material design handoffs.',
    'Canva': 'Designed marketing collaterals and social media content for various client campaigns.',
    'SEO Content': 'Wrote About Us page for Suganda Skincare, contributing to +155% organic reach growth.',
  };
  return applications[skillName] || 'Applied in recent client projects and academic work.';
}