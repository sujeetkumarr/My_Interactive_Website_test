import { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronDown, ExternalLink, Award, Calendar, MapPin } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './ui/collapsible';
import { siteContent } from '../data/content';

export function Education() {
  const [expandedDegrees, setExpandedDegrees] = useState<number[]>([]);

  const toggleDegree = (index: number) => {
    setExpandedDegrees(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  return (
    <section id="creds" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            My Creds
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Academic foundation built across three countries, with research published internationally 
            and recognition through competitive scholarships.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-6">
          {siteContent.education.degrees.map((degree, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Collapsible>
                <Card className="group hover:border-[#00C6FF]/30 transition-all duration-300">
                  <CollapsibleTrigger asChild>
                    <CardHeader className="cursor-pointer">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle className="text-xl mb-2 group-hover:text-[#00C6FF] transition-colors">
                            {degree.program}
                          </CardTitle>
                          
                          <div className="space-y-2">
                            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                              <div className="flex items-center space-x-2">
                                <Award className="h-4 w-4" />
                                <span>{degree.institution}</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <MapPin className="h-4 w-4" />
                                <span>{degree.location}</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Calendar className="h-4 w-4" />
                                <span>{degree.dates}</span>
                              </div>
                            </div>

                            {degree.wam && (
                              <Badge variant="secondary" className="bg-[#00C6FF]/20 text-[#00C6FF] border-0">
                                WAM: {degree.wam}
                              </Badge>
                            )}
                          </div>

                          <div className="mt-4">
                            <p className="text-sm text-muted-foreground mb-3">Key highlights:</p>
                            <ul className="text-sm text-foreground space-y-1">
                              {degree.highlights.map((highlight, hIndex) => (
                                <li key={hIndex} className="flex items-start space-x-2">
                                  <span className="text-[#00C6FF] mt-1">•</span>
                                  <span>{highlight}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <Button
                          variant="ghost"
                          size="sm"
                          className="ml-4 p-2 opacity-60 group-hover:opacity-100"
                          onClick={() => toggleDegree(index)}
                        >
                          <ChevronDown className={`h-4 w-4 transition-transform ${
                            expandedDegrees.includes(index) ? 'rotate-180' : ''
                          }`} />
                        </Button>
                      </div>
                    </CardHeader>
                  </CollapsibleTrigger>

                  <CollapsibleContent>
                    <CardContent className="pt-0">
                      {degree.top_subjects && (
                        <div className="mb-6">
                          <h4 className="font-medium text-foreground mb-3">Top Subjects</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {degree.top_subjects.map((subject, sIndex) => (
                              <div
                                key={sIndex}
                                className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                              >
                                <span className="text-sm font-medium text-foreground">
                                  {subject.name}
                                </span>
                                <Badge variant="outline" className="text-xs">
                                  {subject.grade}
                                </Badge>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="flex flex-wrap gap-3">
                        {degree.transcript_link && (
                          <Button
                            variant="outline"
                            size="sm"
                            asChild
                            className="border-[#00C6FF] text-[#00C6FF] hover:bg-[#00C6FF] hover:text-black"
                          >
                            <a
                              href={degree.transcript_link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center space-x-2"
                            >
                              <span>View Transcript</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          </Button>
                        )}

                        {degree.thesis_link && (
                          <Button
                            variant="outline"
                            size="sm"
                            asChild
                            className="border-[#00C6FF] text-[#00C6FF] hover:bg-[#00C6FF] hover:text-black"
                          >
                            <a
                              href={degree.thesis_link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center space-x-2"
                            >
                              <span>View Thesis</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </CollapsibleContent>
                </Card>
              </Collapsible>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}