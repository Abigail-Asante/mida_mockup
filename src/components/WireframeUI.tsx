import React from 'react';

export const PlaceholderImage: React.FC<{ className?: string, text?: string, seed?: string }> = ({ className, text, seed }) => {
  const displaySeed = seed || (text ? text.replace(/\s+/g, '-').toLowerCase() : 'mida-default');
  const imageUrl = `https://picsum.photos/seed/${displaySeed}/800/600`;
  
  return (
    <div className={`relative overflow-hidden rounded-xl bg-zinc-100 group ${className}`}>
      <img 
        src={imageUrl} 
        alt={text || "MiDA Ghana Development"} 
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
        <span className="text-white font-bold text-xs uppercase tracking-widest bg-primary/80 px-3 py-1 rounded-sm">
          {text || "View Detail"}
        </span>
      </div>
    </div>
  );
};

export const SectionHeading = ({ title, subtitle, centered = true }: { title: string, subtitle?: string, centered?: boolean }) => (
  <div className={`mb-12 ${centered ? 'text-center' : 'text-left'}`}>
    <h2 className="text-3xl md:text-4xl font-black text-primary mb-4 tracking-tight">{title}</h2>
    {subtitle && <p className="text-zinc-500 max-w-2xl mx-auto text-lg leading-relaxed">{subtitle}</p>}
  </div>
);

export const Breadcrumbs = ({ paths }: { paths: { label: string, href?: string }[] }) => (
  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-400 mb-8">
    {paths.map((path, i) => (
      <React.Fragment key={i}>
        {path.href ? (
          <a href={path.href} className="hover:text-primary transition-colors">{path.label}</a>
        ) : (
          <span className="text-primary">{path.label}</span>
        )}
        {i < paths.length - 1 && <span>/</span>}
      </React.Fragment>
    ))}
  </div>
);
