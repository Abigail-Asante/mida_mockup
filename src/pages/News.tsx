import React from 'react';
import { Breadcrumbs, PlaceholderImage, SectionHeading } from '../components/WireframeUI';
import { ArrowRight, Calendar, Tag } from 'lucide-react';

export default function News() {
  const newsItems = [
    {
      title: "Commonwealth Council Holds Talks with MiDA on Agriculture Investment Opportunities",
      date: "March 1, 2026",
      category: "News",
      excerpt: "Strategic discussions focused on enhancing agricultural productivity and attracting foreign direct investment into Ghana's economic enclaves."
    },
    {
      title: "MiDA CEO assures investors that 24-Hour Economy policy is bankable",
      date: "February 25, 2026",
      category: "Press Release",
      excerpt: "The Chief Executive Officer highlighted the potential of the 24-hour economy policy to drive industrial growth and job creation."
    },
    {
      title: "MiDA Undertakes Strategic Farm Visits Within the Akuse Left Bank–Torgorme Economic Enclave",
      date: "February 20, 2026",
      category: "Notice",
      excerpt: "A delegation from MiDA visited key agricultural sites to assess progress on irrigation infrastructure and farmer support programs."
    },
    {
      title: "Strengthening Partnerships for Agricultural Transformation",
      date: "February 15, 2026",
      category: "News",
      excerpt: "MiDA continues to build strong alliances with international development partners to scale up agricultural innovation."
    },
    {
      title: "MiDA to drive Grow24 with proven MCC models",
      date: "February 10, 2026",
      category: "Press Release",
      excerpt: "The Grow24 initiative will leverage successful models from the Millennium Challenge Compacts to boost national food security."
    }
  ];

  return (
    <div className="pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4">
        <Breadcrumbs paths={[{ label: "Home", href: "/" }, { label: "News & Events" }]} />
        
        <SectionHeading 
          title="News & Media Center" 
          subtitle="Stay updated with the latest developments, press releases, and official notices from the Millennium Development Authority."
        />

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Featured News */}
          <div className="lg:col-span-2 space-y-12">
            {newsItems.slice(0, 3).map((news, i) => (
              <div key={i} className="group cursor-pointer">
                <PlaceholderImage className="aspect-video mb-6 group-hover:border-primary transition-colors" text={`News Image Placeholder ${i + 1}`} />
                <div className="flex items-center gap-4 mb-4 text-xs font-bold uppercase tracking-widest">
                  <span className="text-accent-blue">{news.category}</span>
                  <span className="text-zinc-300">|</span>
                  <span className="text-zinc-400 flex items-center gap-1"><Calendar className="w-3 h-3" /> {news.date}</span>
                </div>
                <h3 className="text-2xl font-black text-primary mb-4 group-hover:text-accent-blue transition-colors leading-tight">
                  {news.title}
                </h3>
                <p className="text-zinc-500 mb-6 leading-relaxed">
                  {news.excerpt}
                </p>
                <div className="flex items-center gap-2 text-xs font-bold text-primary uppercase tracking-widest">
                  Read Full Story <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>

          {/* Sidebar */}
          <div className="space-y-12">
            <div>
              <h4 className="text-sm font-black uppercase tracking-[0.2em] text-primary mb-6 pb-2 border-b-2 border-primary inline-block">Categories</h4>
              <ul className="space-y-4">
                {["Latest News", "Press Releases", "Notices", "Speeches", "Events"].map((cat, i) => (
                  <li key={i}>
                    <a href="#" className="flex items-center justify-between text-sm font-bold text-zinc-500 hover:text-primary transition-colors">
                      {cat}
                      <span className="text-xs bg-light-tone px-2 py-1 rounded text-zinc-400">12</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-black uppercase tracking-[0.2em] text-primary mb-6 pb-2 border-b-2 border-primary inline-block">Recent Posts</h4>
              <div className="space-y-6">
                {newsItems.slice(3).map((news, i) => (
                  <div key={i} className="group cursor-pointer">
                    <div className="text-[10px] font-bold text-accent-gold uppercase tracking-widest mb-1">{news.date}</div>
                    <h5 className="text-sm font-bold text-primary group-hover:text-accent-blue transition-colors line-clamp-2">
                      {news.title}
                    </h5>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-primary p-8 text-white rounded-sm">
              <h4 className="text-lg font-black mb-4">Subscribe to our Newsletter</h4>
              <p className="text-xs text-zinc-300 mb-6">Get the latest updates delivered directly to your inbox.</p>
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full bg-white/10 border border-white/20 px-4 py-3 text-sm mb-4 focus:outline-none focus:border-accent-gold"
              />
              <button className="w-full bg-accent-gold text-primary font-bold py-3 text-sm hover:bg-white transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="mt-24">
          <SectionHeading title="Media Coverage" subtitle="MiDA in the news and community events." />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "press-conference", "community-outreach", "stakeholder-forum", "media-interview"
            ].map((s, i) => (
              <PlaceholderImage key={i} className="aspect-video" seed={s} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
