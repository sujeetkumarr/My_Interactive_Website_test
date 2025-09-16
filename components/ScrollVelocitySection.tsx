import { motion } from 'motion/react';
import ScrollVelocity from './ScrollVelocity';
import { siteContent } from '../data/content';

export function ScrollVelocitySection() {
  // Prepare skill text for scroll velocity
  const allSkills = siteContent.skills.categories.flatMap(category => 
    category.items.map(item => item.name)
  );

  // Create multiple text streams for variety
  const skillTexts = [
    allSkills.slice(0, Math.ceil(allSkills.length / 3)).join(' • '),
    allSkills.slice(Math.ceil(allSkills.length / 3), Math.ceil(allSkills.length * 2 / 3)).join(' • '),
    allSkills.slice(Math.ceil(allSkills.length * 2 / 3)).join(' • ')
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-background to-card border-y border-border/50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          {/* Main Skills Stream */}
          <ScrollVelocity
            texts={skillTexts}
            velocity={80}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-accent font-mono tracking-tight"
            parallaxClassName="py-6 overflow-hidden"
            scrollerClassName="flex whitespace-nowrap gap-8"
            damping={35}
            stiffness={400}
            numCopies={6}
            velocityMapping={{ input: [0, 1000], output: [0, 4] }}
          />

          {/* Secondary Stream - Different Direction */}
          <ScrollVelocity
            texts={[
              'CREATIVE • STRATEGIC • DATA-DRIVEN • RESULTS-FOCUSED • INNOVATIVE • COLLABORATIVE',
              'MARKETING • BRANDING • AUTOMATION • ANALYTICS • OPTIMIZATION • GROWTH',
              'DIGITAL • PERFORMANCE • CONTENT • CAMPAIGNS • INSIGHTS • SOLUTIONS'
            ]}
            velocity={-60}
            className="text-2xl md:text-3xl lg:text-4xl font-medium text-accent-secondary/80 font-mono tracking-wide"
            parallaxClassName="py-4 overflow-hidden"
            scrollerClassName="flex whitespace-nowrap gap-12"
            damping={40}
            stiffness={350}
            numCopies={5}
            velocityMapping={{ input: [0, 1000], output: [0, -3] }}
          />

          {/* Tertiary Stream - Subtle */}
          <ScrollVelocity
            texts={[
              '//living_at_the_intersection_of_branding_strategy_and_culture//',
              '//transforming_marketing_chaos_into_strategic_success//',
              '//bridging_creativity_with_data_driven_insights//'
            ]}
            velocity={40}
            className="text-lg md:text-xl lg:text-2xl font-light text-muted-foreground/60 font-mono"
            parallaxClassName="py-3 overflow-hidden"
            scrollerClassName="flex whitespace-nowrap gap-16"
            damping={25}
            stiffness={300}
            numCopies={4}
            velocityMapping={{ input: [0, 1000], output: [0, 2] }}
          />
        </motion.div>
      </div>
    </section>
  );
}