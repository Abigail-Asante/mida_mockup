import React from 'react';
import { Breadcrumbs, PlaceholderImage, SectionHeading } from '../components/WireframeUI';
import { Zap, Sprout, Building2, Cpu, ArrowRight } from 'lucide-react';

export default function Projects() {
  const projects = [
    { 
      title: "Ghana Power Compact", 
      icon: Zap, 
      color: "bg-primary", 
      desc: "Transforming Ghana's power sector through infrastructure investment and institutional reform to ensure reliable electricity for all.",
      details: ["Substation Construction", "Grid Modernization", "Energy Efficiency Programs"]
    },
    { 
      title: "Agricultural Transformation Compact", 
      icon: Sprout, 
      color: "bg-accent-gold", 
      desc: "Boosting agricultural productivity and value chain development through modern technologies and improved irrigation systems.",
      details: ["Irrigation Infrastructure", "Farmer Training", "Market Access Initiatives"]
    },
    { 
      title: "Economic Enclaves Project", 
      icon: Building2, 
      color: "bg-accent-blue", 
      desc: "Developing strategic zones for industrial and commercial growth to stimulate local economies and create high-quality jobs.",
      details: ["Industrial Park Development", "Logistics Hubs", "SME Support Programs"]
    },
    { 
      title: "Digital Youth Hubs", 
      icon: Cpu, 
      color: "bg-charcoal", 
      desc: "Empowering the next generation of Ghanaian tech leaders through skills training, innovation spaces, and digital infrastructure.",
      details: ["Coding Bootcamps", "Innovation Labs", "Startup Incubation"]
    }
  ];

  return (
    <div className="pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4">
        <Breadcrumbs paths={[{ label: "Home", href: "/" }, { label: "Projects" }]} />
        
        <SectionHeading 
          title="Our Strategic Projects" 
          subtitle="MiDA implements large-scale infrastructure and development projects that serve as catalysts for Ghana's economic transformation."
        />

        <div className="space-y-24">
          {projects.map((project, i) => (
            <div key={i} className={`grid lg:grid-cols-2 gap-16 items-center ${i % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
              <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                <div className={`inline-flex items-center gap-2 px-4 py-2 ${project.color} text-white rounded-sm mb-6`}>
                  <project.icon className="w-5 h-5" />
                  <span className="font-bold uppercase tracking-widest text-xs">{project.title}</span>
                </div>
                <h3 className="text-3xl font-black text-primary mb-6">{project.title}</h3>
                <p className="text-lg text-zinc-500 mb-8 leading-relaxed">
                  {project.desc}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  {project.details.map((detail, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-sm font-bold text-zinc-700">
                      <div className="w-1.5 h-1.5 bg-accent-gold rounded-full" />
                      {detail}
                    </div>
                  ))}
                </div>
                <button className="bg-primary text-white px-8 py-4 rounded-sm font-bold hover:bg-accent-blue transition-all flex items-center gap-2 group">
                  View Project Details <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
              <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                <PlaceholderImage className="aspect-video shadow-xl" text={`${project.title} Visualization`} />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24">
          <SectionHeading title="Project Site Gallery" subtitle="On-the-ground progress from our various project locations." />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              "power-substation", "irrigation-canal", "industrial-park-site", 
              "tech-hub-construction", "rural-electrification"
            ].map((s, i) => (
              <PlaceholderImage key={i} className="aspect-square" seed={s} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
