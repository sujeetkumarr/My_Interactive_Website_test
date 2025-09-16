import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MessageCircle, Linkedin, Calendar, MapPin, Send } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { toast } from 'sonner@2.0.3';
import { siteContent } from '../data/content';

interface ContactProps {
  onShowCVModal: () => void;
}

export function Contact({ onShowCVModal }: ContactProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    reason: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast.success('Message sent successfully! I\'ll get back to you within 24 hours.');
    setFormData({ name: '', email: '', reason: '', message: '' });
    setIsSubmitting(false);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const contactMethods = [
    {
      icon: Mail,
      label: 'Email',
      value: siteContent.contact.email,
      href: `mailto:${siteContent.contact.email}`,
      description: 'Best for detailed inquiries'
    },
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      value: siteContent.contact.phone,
      href: siteContent.contact.whatsapp,
      description: 'Quick questions & scheduling'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'in/sujeetkumarkadam',
      href: siteContent.contact.linkedin,
      description: 'Professional networking'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: siteContent.contact.phone,
      href: `tel:${siteContent.contact.phone}`,
      description: 'Direct calls (India timezone)'
    }
  ];

  return (
    <section id="contact" className="py-24 bg-muted/20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Ping Me
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ready to discuss your next marketing challenge? Whether it's strategy consulting, 
            research collaboration, or full-time opportunities — let's connect.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {/* Contact Methods */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-4">
                Get in Touch
              </h3>
              
              <div className="space-y-4">
                {contactMethods.map((method, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Button
                      variant="ghost"
                      asChild
                      className="w-full justify-start h-auto p-4 hover:bg-[#00C6FF]/10 hover:border-[#00C6FF]/30 border border-transparent transition-all"
                    >
                      <a
                        href={method.href}
                        target={method.label === 'Email' ? undefined : '_blank'}
                        rel={method.label === 'Email' ? undefined : 'noopener noreferrer'}
                        className="flex items-start space-x-4"
                      >
                        <method.icon className="h-5 w-5 text-[#00C6FF] mt-0.5" />
                        <div className="text-left">
                          <div className="font-medium text-foreground">
                            {method.label}
                          </div>
                          <div className="text-sm text-muted-foreground mb-1">
                            {method.value}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {method.description}
                          </div>
                        </div>
                      </a>
                    </Button>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Availability */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <Card className="border-[#00C6FF]/30 bg-card/50">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center space-x-2 text-lg">
                    <Calendar className="h-5 w-5 text-[#00C6FF]" />
                    <span>Availability</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                      Available
                    </Badge>
                    <span className="text-sm text-foreground">
                      {siteContent.contact.availability_note.split(' — ')[0]}
                    </span>
                  </div>
                  
                  <div className="flex items-start space-x-2">
                    <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                    <div className="text-sm text-muted-foreground">
                      {siteContent.contact.availability_note.split(' — ')[1]}
                    </div>
                  </div>

                  <Button
                    onClick={onShowCVModal}
                    variant="outline"
                    size="sm"
                    className="w-full border-[#00C6FF] text-[#00C6FF] hover:bg-[#00C6FF] hover:text-black"
                  >
                    Download CV
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Send a Message</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Prefer a direct message? Fill out the form below and I'll respond within 24 hours.
                </p>
              </CardHeader>
              
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Name *</Label>
                      <Input
                        id="name"
                        placeholder="Your full name"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        required
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="your.email@company.com"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="reason">What brings you here? *</Label>
                    <Select
                      value={formData.reason}
                      onValueChange={(value) => handleInputChange('reason', value)}
                      required
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select a reason" />
                      </SelectTrigger>
                      <SelectContent>
                        {siteContent.contact.reasons.map((reason, index) => (
                          <SelectItem key={index} value={reason}>
                            {reason}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      placeholder="Tell me about your project, role, or how I can help..."
                      value={formData.message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      rows={6}
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#00C6FF] hover:bg-[#00C6FF]/90 text-black"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                        <span>Sending...</span>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-2">
                        <Send className="h-4 w-4" />
                        <span>Send Message</span>
                      </div>
                    )}
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    By submitting this form, you agree to receive email responses. 
                    I respect your privacy and won't share your information.
                  </p>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}