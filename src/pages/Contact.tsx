import React from 'react';
import { Breadcrumbs, PlaceholderImage, SectionHeading } from '../components/WireframeUI';
import { Phone, Mail, Globe, MapPin, Facebook, Twitter, Linkedin, Send } from 'lucide-react';

export default function Contact() {
  return (
    <div className="pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4">
        <Breadcrumbs paths={[{ label: "Home", href: "/" }, { label: "Contact Us" }]} />
        
        <SectionHeading 
          title="Get in Touch" 
          subtitle="We are here to answer your questions and provide information about our projects and initiatives."
        />

        <div className="grid lg:grid-cols-3 gap-16 mb-24">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-12">
            <div>
              <h4 className="text-sm font-black uppercase tracking-[0.2em] text-primary mb-8 pb-2 border-b-2 border-primary inline-block">Contact Details</h4>
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h5 className="font-bold text-primary mb-1">Our Office</h5>
                    <p className="text-sm text-zinc-500 leading-relaxed">4th Floor, Heritage Tower, 6th Avenue, Ridge West, Accra, Ghana</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-accent-gold/10 rounded-full flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6 text-accent-gold" />
                  </div>
                  <div>
                    <h5 className="font-bold text-primary mb-1">Phone Numbers</h5>
                    <p className="text-sm text-zinc-500 leading-relaxed">+233 302 666 666 / 667 777</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-accent-blue/10 rounded-full flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6 text-accent-blue" />
                  </div>
                  <div>
                    <h5 className="font-bold text-primary mb-1">Email Address</h5>
                    <p className="text-sm text-zinc-500 leading-relaxed">info@mida.gov.gh</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-black uppercase tracking-[0.2em] text-primary mb-8 pb-2 border-b-2 border-primary inline-block">Follow Us</h4>
              <div className="flex gap-4">
                <a href="#" className="w-12 h-12 bg-light-tone rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-all"><Facebook className="w-6 h-6" /></a>
                <a href="#" className="w-12 h-12 bg-light-tone rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-all"><Twitter className="w-6 h-6" /></a>
                <a href="#" className="w-12 h-12 bg-light-tone rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-all"><Linkedin className="w-6 h-6" /></a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white p-12 shadow-xl border border-zinc-100 rounded-sm">
            <h4 className="text-2xl font-black text-primary mb-8">Send us a Message</h4>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-zinc-400">Full Name</label>
                  <input type="text" className="w-full bg-light-tone border border-transparent px-6 py-4 text-sm focus:outline-none focus:border-primary focus:bg-white transition-all" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-zinc-400">Email Address</label>
                  <input type="email" className="w-full bg-light-tone border border-transparent px-6 py-4 text-sm focus:outline-none focus:border-primary focus:bg-white transition-all" placeholder="john@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-zinc-400">Subject</label>
                <input type="text" className="w-full bg-light-tone border border-transparent px-6 py-4 text-sm focus:outline-none focus:border-primary focus:bg-white transition-all" placeholder="How can we help?" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-zinc-400">Message</label>
                <textarea rows={6} className="w-full bg-light-tone border border-transparent px-6 py-4 text-sm focus:outline-none focus:border-primary focus:bg-white transition-all resize-none" placeholder="Your message here..."></textarea>
              </div>
              <button className="bg-primary text-white px-12 py-5 rounded-sm font-bold hover:bg-accent-blue transition-all flex items-center gap-3 group">
                Send Message <Send className="w-5 h-5 group-hover:translate-y-[-2px] group-hover:translate-x-[2px] transition-transform" />
              </button>
            </form>
          </div>
        </div>

        <div className="h-[400px] rounded-sm overflow-hidden shadow-lg border border-zinc-200">
          <PlaceholderImage className="w-full h-full" text="Interactive Map Placeholder (Heritage Tower, Ridge West, Accra)" />
        </div>
      </div>
    </div>
  );
}
