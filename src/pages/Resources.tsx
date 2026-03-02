import React from 'react';
import { Breadcrumbs, PlaceholderImage, SectionHeading } from '../components/WireframeUI';
import { FileText, Download, Search, Tag, ArrowRight } from 'lucide-react';

export default function Resources() {
  const reports = [
    { title: "Annual Report 2023", type: "PDF", size: "4.2 MB", category: "Reports" },
    { title: "Ghana Power Compact Progress Report", type: "PDF", size: "2.8 MB", category: "Reports" },
    { title: "Agricultural Transformation Strategy 2024-2028", type: "PDF", size: "5.1 MB", category: "Strategy" },
    { title: "Economic Enclaves Impact Assessment", type: "PDF", size: "3.5 MB", category: "Research" },
    { title: "Digital Youth Hubs Curriculum Guide", type: "PDF", size: "1.9 MB", category: "Knowledge Hub" },
    { title: "Procurement Notices Q1 2026", type: "PDF", size: "1.2 MB", category: "Notices" }
  ];

  return (
    <div className="pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4">
        <Breadcrumbs paths={[{ label: "Home", href: "/" }, { label: "Resources" }]} />
        
        <SectionHeading 
          title="Reports & Publications" 
          subtitle="Access official documents, research papers, and strategic reports published by the Millennium Development Authority."
        />

        <div className="grid lg:grid-cols-4 gap-12">
          {/* Sidebar Filter */}
          <div className="lg:col-span-1 space-y-12">
            <div>
              <h4 className="text-sm font-black uppercase tracking-[0.2em] text-primary mb-6 pb-2 border-b-2 border-primary inline-block">Filter by Category</h4>
              <div className="space-y-3">
                {["All Resources", "Annual Reports", "Compact Progress", "Research Papers", "Strategic Plans", "Procurement"].map((cat, i) => (
                  <label key={i} className="flex items-center gap-3 cursor-pointer group">
                    <input type="checkbox" className="w-4 h-4 border-zinc-300 rounded focus:ring-primary text-primary" />
                    <span className="text-sm font-bold text-zinc-500 group-hover:text-primary transition-colors">{cat}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="bg-light-tone p-8 rounded-sm">
              <h4 className="text-lg font-black text-primary mb-4">Search Resources</h4>
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Search keywords..." 
                  className="w-full bg-white border border-zinc-200 px-4 py-3 text-sm pr-10 focus:outline-none focus:border-primary"
                />
                <Search className="w-4 h-4 text-zinc-400 absolute right-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>
          </div>

          {/* Resource Grid */}
          <div className="lg:col-span-3">
            <div className="grid md:grid-cols-2 gap-8">
              {reports.map((report, i) => (
                <div key={i} className="bg-white p-8 border border-zinc-100 flex gap-6 group hover:shadow-xl transition-all">
                  <div className="w-16 h-20 bg-light-tone rounded-sm flex items-center justify-center shrink-0 group-hover:bg-primary/10 transition-colors">
                    <FileText className="w-8 h-8 text-primary opacity-40 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="flex flex-col justify-between py-1">
                    <div>
                      <div className="text-[10px] font-bold text-accent-blue uppercase tracking-widest mb-1">{report.category}</div>
                      <h4 className="text-lg font-bold text-primary mb-2 group-hover:text-accent-blue transition-colors leading-tight">{report.title}</h4>
                    </div>
                    <div className="flex items-center justify-between pt-4">
                      <span className="text-xs text-zinc-400 font-bold uppercase tracking-widest">{report.type} • {report.size}</span>
                      <button className="text-primary hover:text-accent-gold transition-colors">
                        <Download className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-16 bg-charcoal p-12 text-white rounded-sm flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="max-w-md">
                <h4 className="text-2xl font-black mb-4">Knowledge Hub</h4>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  Explore our interactive knowledge hub featuring data visualizations, case studies, and lessons learned from over a decade of development projects.
                </p>
              </div>
              <button className="bg-accent-gold text-primary px-10 py-4 rounded-sm font-bold hover:bg-white transition-all flex items-center gap-2 group whitespace-nowrap">
                Explore Hub <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            <div className="mt-24">
              <SectionHeading title="Resource Library Preview" subtitle="Visual guides and infographic summaries." />
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  "data-infographic", "strategy-map", "impact-chart"
                ].map((s, i) => (
                  <PlaceholderImage key={i} className="aspect-[3/4]" seed={s} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
