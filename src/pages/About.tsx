import React from 'react';
import { motion } from 'motion/react';
import { Breadcrumbs, PlaceholderImage, SectionHeading } from '../components/WireframeUI';
import { CheckCircle2, Shield, Zap, Globe } from 'lucide-react';

export default function About() {
  return (
    <div className="pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4">
        <Breadcrumbs paths={[{ label: "Home", href: "/" }, { label: "About Us" }]} />
        
        <SectionHeading 
          title="About MiDA Ghana" 
          subtitle="The Millennium Development Authority (MiDA) is dedicated to driving sustainable economic growth and poverty reduction through strategic development projects."
        />

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <PlaceholderImage className="aspect-square shadow-lg" text="MiDA Headquarters / Team Visualization" />
          <div>
            <h3 className="text-2xl font-black text-primary mb-6">Our Mission & Vision</h3>
            <p className="text-lg text-zinc-500 mb-8 leading-relaxed">
              Established by an Act of Parliament, MiDA oversees the implementation of the Millennium Challenge Compacts and other strategic development initiatives aimed at transforming Ghana's economy.
            </p>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                  <Globe className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-primary mb-1">Mission</h4>
                  <p className="text-sm text-zinc-500">To implement development projects with transparency and accountability, ensuring sustainable growth.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-accent-gold/10 rounded-full flex items-center justify-center shrink-0">
                  <Zap className="w-5 h-5 text-accent-gold" />
                </div>
                <div>
                  <h4 className="font-bold text-primary mb-1">Vision</h4>
                  <p className="text-sm text-zinc-500">To be a world-class development agency that delivers measurable impact and improves lives.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-24">
          <div className="bg-light-tone p-10 rounded-sm">
            <h4 className="text-xl font-black text-primary mb-4 uppercase tracking-tight">Mandate</h4>
            <p className="text-sm text-zinc-600 leading-relaxed">
              Overseeing the implementation of the Millennium Challenge Compacts and other strategic development initiatives as mandated by the Republic of Ghana.
            </p>
          </div>
          <div className="bg-light-tone p-10 rounded-sm">
            <h4 className="text-xl font-black text-primary mb-4 uppercase tracking-tight">Governance</h4>
            <p className="text-sm text-zinc-600 leading-relaxed">
              Guided by a Board of Directors and a management team committed to the highest standards of transparency and results-oriented delivery.
            </p>
          </div>
          <div className="bg-light-tone p-10 rounded-sm">
            <h4 className="text-xl font-black text-primary mb-4 uppercase tracking-tight">Legal Framework</h4>
            <p className="text-sm text-zinc-600 leading-relaxed">
              Operating under the Millennium Development Authority Act, ensuring all projects are aligned with national policies and international standards.
            </p>
          </div>
        </div>

        <SectionHeading title="Leadership & Governance" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-24">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="text-center group">
              <PlaceholderImage className="aspect-[3/4] mb-4 group-hover:border-primary transition-colors" text={`Leader ${i} Portrait`} />
              <div className="font-bold text-primary">Name Surname</div>
              <div className="text-xs text-zinc-400 uppercase tracking-widest font-bold">Position Title</div>
            </div>
          ))}
        </div>

        <SectionHeading title="Institutional Gallery" subtitle="A visual record of our institutional history and milestones." />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            "ghana-parliament", "mida-office", "board-meeting", "official-ceremony",
            "compact-signing", "ribbon-cutting", "team-photo", "ridge-accra"
          ].map((s, i) => (
            <PlaceholderImage key={i} className="aspect-square" seed={s} />
          ))}
        </div>
      </div>
    </div>
  );
}
