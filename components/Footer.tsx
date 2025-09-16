import { motion } from 'motion/react';
import { ArrowUp, Heart } from 'lucide-react';
import { Button } from './ui/button';
import { siteContent } from '../data/content';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-border">
      <div className="container mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-4 gap-12">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-foreground">
                Ready to build something <span className="text-[#00C6FF]">amazing</span>?
              </h3>
              <p className="text-muted-foreground max-w-md">
                Whether you need evidence-led marketing strategy, academic research collaboration, 
                or a full-time marketing strategist — I'm here to help turn your vision into measurable results.
              </p>
              
              <div className="flex flex-wrap gap-3 pt-2">
                <Button
                  onClick={() => scrollToSection('#contact')}
                  className="bg-[#00C6FF] hover:bg-[#00C6FF]/90 text-black"
                >
                  Let's work together
                </Button>
                <Button
                  variant="outline"
                  onClick={() => scrollToSection('#about')}
                  className="border-border hover:border-[#00C6FF]/30"
                >
                  Learn more about me
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <nav className="space-y-3">
              {[
                { label: 'Home', href: '#home' },
                { label: 'About Me', href: '#about' },
                { label: 'My Creds', href: '#creds' },
                { label: 'My Gigs', href: '#gigs' },
                { label: 'Get in Touch', href: '#contact' },
              ].map((link, index) => (
                <button
                  key={index}
                  onClick={() => scrollToSection(link.href)}
                  className="block text-sm text-muted-foreground hover:text-[#00C6FF] transition-colors text-left"
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </motion.div>

          {/* Connect */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold text-foreground mb-4">Connect</h4>
            <div className="space-y-3">
              <a
                href={siteContent.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-sm text-muted-foreground hover:text-[#00C6FF] transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={`mailto:${siteContent.contact.email}`}
                className="block text-sm text-muted-foreground hover:text-[#00C6FF] transition-colors"
              >
                Email
              </a>
              <a
                href={siteContent.contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-sm text-muted-foreground hover:text-[#00C6FF] transition-colors"
              >
                WhatsApp
              </a>
            </div>

            <div className="mt-6 p-4 bg-muted/50 rounded-lg">
              <p className="text-xs text-muted-foreground mb-2">
                <strong>Currently available:</strong>
              </p>
              <p className="text-xs text-muted-foreground">
                {siteContent.contact.availability_note}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="border-t border-border pt-8 mt-12"
        >
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-4 text-sm text-muted-foreground">
              <span>{siteContent.footer.copyright}</span>
              <span className="hidden md:block">•</span>
              <span className="flex items-center space-x-1">
                {siteContent.footer.quirky_rights}
                <Heart className="h-3 w-3 text-red-500 ml-1" />
              </span>
            </div>

            <Button
              variant="ghost"
              size="sm"
              onClick={scrollToTop}
              className="text-muted-foreground hover:text-[#00C6FF] p-2"
              aria-label="Back to top"
            >
              <ArrowUp className="h-4 w-4" />
            </Button>
          </div>

          <div className="mt-6 text-center">
            <p className="text-xs text-muted-foreground">
              This site uses minimal JavaScript and respects your privacy. 
              No tracking, no cookies, no nonsense — just good old-fashioned web development.
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}