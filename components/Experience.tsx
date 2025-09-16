import { useState } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Calendar, MapPin, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from './ui/sheet';
import { siteContent } from '../data/content';

export function Experience() {
  const [selectedRole, setSelectedRole] = useState<typeof siteContent.experience.roles[0] | null>(null);

  const getTypeColor = (type: string) => {
    switch (type.toLowerCase()) {
      case 'full-time':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'contract':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'casual (15 hrs/week)':
      case 'casual':
        return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      case 'internship':
        return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
      default:
        return 'bg-muted text-muted-foreground border-border';
    }
  };

  const groupedRoles = siteContent.experience.roles.reduce((acc, role) => {
    const type = role.type.includes('Casual') ? 'Casual' : role.type;
    if (!acc[type]) acc[type] = [];
    acc[type].push(role);
    return acc;
  }, {} as Record<string, typeof siteContent.experience.roles>);

  const typeOrder = ['Full-time', 'Casual', 'Contract', 'Internship'];

  return (
    <section id="gigs" className="py-24 bg-muted/20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            My Gigs
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From startup consultancy to enterprise research, I've helped organizations across 
            industries build data-driven marketing strategies that deliver measurable results.
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          {typeOrder.map((type) => {
            const roles = groupedRoles[type];
            if (!roles) return null;

            return (
              <motion.div
                key={type}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="mb-12"
              >
                <div className="flex items-center space-x-3 mb-6">
                  <h3 className="text-xl font-semibold text-foreground">{type}</h3>
                  <Badge variant="outline" className={getTypeColor(type)}>
                    {roles.length} role{roles.length > 1 ? 's' : ''}
                  </Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {roles.map((role, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <Card className="group hover:border-[#00C6FF]/30 transition-all duration-300 h-full">
                        <CardHeader className="pb-3">
                          <div className="flex items-start justify-between mb-2">
                            <Badge variant="outline" className={getTypeColor(role.type)}>
                              {role.type}
                            </Badge>
                          </div>
                          
                          <CardTitle className="text-lg group-hover:text-[#00C6FF] transition-colors">
                            {role.role}
                          </CardTitle>
                          
                          <div className="space-y-1 text-sm text-muted-foreground">
                            <div className="flex items-center space-x-2">
                              <span className="font-medium text-foreground">{role.company}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <MapPin className="h-3 w-3" />
                              <span>{role.location}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Calendar className="h-3 w-3" />
                              <span>{role.dates}</span>
                            </div>
                          </div>
                        </CardHeader>

                        <CardContent className="space-y-4">
                          <div>
                            <p className="text-sm font-medium text-foreground mb-2">Key Metrics</p>
                            <div className="flex flex-wrap gap-2">
                              {role.metrics.slice(0, 2).map((metric, mIndex) => (
                                <Badge
                                  key={mIndex}
                                  variant="secondary"
                                  className="text-xs bg-[#00C6FF]/20 text-[#00C6FF] border-0"
                                >
                                  {metric}
                                </Badge>
                              ))}
                              {role.metrics.length > 2 && (
                                <Badge variant="outline" className="text-xs">
                                  +{role.metrics.length - 2} more
                                </Badge>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center justify-between pt-2">
                            <Sheet>
                              <SheetTrigger
                                className="text-[#00C6FF] hover:bg-[#00C6FF]/10 p-0 bg-transparent border-none cursor-pointer text-sm font-medium inline-flex items-center transition-colors hover:bg-accent hover:text-accent-foreground"
                                onClick={() => setSelectedRole(role)}
                              >
                                <span className="mr-2">View details</span>
                                <ChevronRight className="h-3 w-3" />
                              </SheetTrigger>
                              
                              <SheetContent className="w-full max-w-2xl">
                                <SheetHeader>
                                  <SheetTitle className="text-left">
                                    {selectedRole?.role} at {selectedRole?.company}
                                  </SheetTitle>
                                </SheetHeader>
                                
                                {selectedRole && (
                                  <div className="mt-6 space-y-6">
                                    <div className="grid grid-cols-2 gap-4 text-sm">
                                      <div>
                                        <p className="text-muted-foreground">Location</p>
                                        <p className="font-medium">{selectedRole.location}</p>
                                      </div>
                                      <div>
                                        <p className="text-muted-foreground">Duration</p>
                                        <p className="font-medium">{selectedRole.dates}</p>
                                      </div>
                                      <div>
                                        <p className="text-muted-foreground">Type</p>
                                        <Badge className={getTypeColor(selectedRole.type)}>
                                          {selectedRole.type}
                                        </Badge>
                                      </div>
                                      <div>
                                        <p className="text-muted-foreground">Company</p>
                                        <div className="flex items-center space-x-2">
                                          <p className="font-medium">{selectedRole.company}</p>
                                          {selectedRole.website && (
                                            <Button variant="ghost" size="sm" asChild className="p-0">
                                              <a
                                                href={selectedRole.website}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                              >
                                                <ExternalLink className="h-3 w-3" />
                                              </a>
                                            </Button>
                                          )}
                                        </div>
                                      </div>
                                    </div>

                                    <div>
                                      <h4 className="font-medium mb-3">Key Metrics & Results</h4>
                                      <div className="flex flex-wrap gap-2">
                                        {selectedRole.metrics.map((metric, mIndex) => (
                                          <Badge
                                            key={mIndex}
                                            variant="secondary"
                                            className="bg-[#00C6FF]/20 text-[#00C6FF] border-0"
                                          >
                                            {metric}
                                          </Badge>
                                        ))}
                                      </div>
                                    </div>

                                    <div>
                                      <h4 className="font-medium mb-3">Responsibilities</h4>
                                      <ul className="space-y-2">
                                        {selectedRole.details.map((detail, dIndex) => (
                                          <li key={dIndex} className="flex items-start space-x-2">
                                            <span className="text-[#00C6FF] mt-1">•</span>
                                            <span className="text-sm">{detail}</span>
                                          </li>
                                        ))}
                                      </ul>
                                    </div>
                                  </div>
                                )}
                              </SheetContent>
                            </Sheet>

                            {role.website && (
                              <Button
                                variant="ghost"
                                size="sm"
                                asChild
                                className="p-1 text-muted-foreground hover:text-[#00C6FF]"
                              >
                                <a
                                  href={role.website}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  <ExternalLink className="h-3 w-3" />
                                </a>
                              </Button>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Projects Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              {siteContent.projects.title}
            </h3>
            <p className="text-muted-foreground">
              Selected projects spanning academic research, client work, and personal initiatives.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {siteContent.projects.items.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="group hover:border-[#00C6FF]/30 transition-all duration-300 h-full">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <Badge variant="outline">
                        {project.type}
                      </Badge>
                      {project.link && (
                        <Button
                          variant="ghost"
                          size="sm"
                          asChild
                          className="p-1 text-muted-foreground hover:text-[#00C6FF]"
                        >
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </Button>
                      )}
                    </div>
                    
                    <CardTitle className="text-lg group-hover:text-[#00C6FF] transition-colors">
                      {project.title}
                    </CardTitle>
                    
                    <p className="text-sm text-muted-foreground">{project.dates}</p>
                  </CardHeader>

                  <CardContent>
                    <div className="space-y-3">
                      <div>
                        <p className="font-medium text-sm text-foreground mb-1">Impact</p>
                        <p className="text-sm text-muted-foreground">{project.impact}</p>
                      </div>
                      
                      {project.detail && (
                        <div>
                          <p className="font-medium text-sm text-foreground mb-1">Details</p>
                          <p className="text-sm text-muted-foreground">{project.detail}</p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}