import React from 'react';
import { motion } from 'motion/react';
import { 
  ArrowRight, 
  Zap, 
  Sprout, 
  Building2, 
  Cpu, 
  Globe, 
  Shield,
  MessageSquare,
  HelpCircle,
  Image as ImageIcon
} from 'lucide-react';
import { PlaceholderImage, SectionHeading } from '../components/WireframeUI';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[700px] flex items-center overflow-hidden bg-charcoal">
        <div className="absolute inset-0 z-0">
          <PlaceholderImage className="w-full h-full opacity-40 border-0 rounded-none" text="Ghana Infrastructure Development" seed="ghana-infrastructure-future" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl text-white"
          >
            <div className="inline-block px-4 py-1 bg-accent-gold text-primary font-bold text-xs uppercase tracking-widest mb-6 rounded-sm">
              Millennium Development Authority
            </div>
            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
              Building a <span className="text-accent-gold">Resilient</span> Ghana.
            </h1>
            <p className="text-xl text-zinc-200 mb-10 leading-relaxed">
              Implementing strategic development projects that serve as catalysts for sustainable economic growth and poverty reduction across the nation.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-accent-gold text-primary px-8 py-4 rounded-sm font-bold hover:bg-white transition-all flex items-center gap-2 group">
                Explore Projects <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-sm font-bold hover:bg-white/20 transition-all">
                Learn More
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features / Mission Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading 
            title="Our Core Pillars" 
            subtitle="The foundation of our commitment to the people of Ghana."
          />
          <div className="grid lg:grid-cols-3 gap-12">
            {[
              { title: "Mission", icon: Globe, color: "text-primary", desc: "Implementing projects with transparency and accountability for sustainable growth." },
              { title: "Vision", icon: Zap, color: "text-accent-gold", desc: "Delivering measurable impact that improves the lives of all Ghanaians." },
              { title: "Mandate", icon: Shield, color: "text-accent-blue", desc: "Overseeing strategic development initiatives as mandated by Parliament." }
            ].map((item, i) => (
              <div key={i} className="p-10 border border-zinc-100 hover:shadow-xl transition-all rounded-xl group">
                <div className={`w-14 h-14 bg-zinc-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <item.icon className={`w-7 h-7 ${item.color}`} />
                </div>
                <h3 className="text-2xl font-black text-primary mb-4">{item.title}</h3>
                <p className="text-zinc-500 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Gallery Section (Wireframe Style) */}
      <section className="py-24 bg-light-tone">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading title="Strategic Projects Portfolio" subtitle="Visualizing our impact across various sectors." />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { t: "Power Grid", s: "electric-grid-ghana" },
              { t: "Modern Farming", s: "agriculture-tech" },
              { t: "Industrial Park", s: "industrial-complex" },
              { t: "Tech Hub", s: "digital-innovation" }
            ].map((item, i) => (
              <div key={i} className="space-y-4">
                <PlaceholderImage className="aspect-square" text={item.t} seed={item.s} />
                <div className="font-bold text-primary text-center">{item.t}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading title="Voices of Impact" subtitle="What our partners and beneficiaries are saying." />
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-light-tone p-8 rounded-2xl relative">
                <MessageSquare className="w-8 h-8 text-primary/10 absolute top-6 right-6" />
                <p className="text-zinc-600 italic mb-6 leading-relaxed">
                  "The implementation of the Power Compact has significantly improved our business operations. We now have more reliable electricity than ever before."
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-zinc-200 rounded-full" />
                  <div>
                    <div className="font-bold text-primary">Beneficiary Name</div>
                    <div className="text-xs text-zinc-400 uppercase font-bold">Local Business Owner</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-zinc-50">
        <div className="max-w-3xl mx-auto px-4">
          <SectionHeading title="Frequently Asked Questions" />
          <div className="space-y-4">
            {[
              "What is MiDA's primary role in Ghana?",
              "How are MiDA projects funded?",
              "How can I apply for procurement opportunities?",
              "Where can I find project progress reports?"
            ].map((q, i) => (
              <div key={i} className="bg-white p-6 rounded-xl border border-zinc-100 flex items-start gap-4">
                <HelpCircle className="w-6 h-6 text-accent-blue shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-primary mb-2">{q}</h4>
                  <p className="text-sm text-zinc-500">MiDA operates under the Millennium Development Authority Act to oversee strategic development initiatives aimed at poverty reduction.</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Media Mockup Section (All Pages Image Section) */}
      <section className="py-24 bg-white border-t border-zinc-100">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading title="Media & Documentation" subtitle="Visual records of our field operations and community engagements." />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              "construction-site", "community-meeting", "solar-panels", 
              "irrigation-system", "youth-coding", "official-signing"
            ].map((s, i) => (
              <PlaceholderImage key={i} className="aspect-square" seed={s} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-accent-gold/10 skew-x-12 translate-x-1/4" />
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-black mb-8">Ready to Partner with Us?</h2>
          <p className="text-xl text-zinc-300 mb-12 max-w-2xl mx-auto">
            Join us in our mission to transform Ghana's economy through innovation and strategic infrastructure.
          </p>
          <div className="flex justify-center gap-4">
            <button className="bg-accent-gold text-primary px-10 py-4 rounded-sm font-bold hover:bg-white transition-all">
              Contact Us Today
            </button>
            <button className="bg-white/10 border border-white/20 px-10 py-4 rounded-sm font-bold hover:bg-white/20 transition-all">
              View Opportunities
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
