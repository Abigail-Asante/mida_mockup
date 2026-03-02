/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  Menu, 
  X, 
  ChevronDown, 
  Search, 
  Phone, 
  Mail, 
  Facebook, 
  Twitter, 
  Linkedin, 
  ArrowRight,
  Globe,
  Zap,
  Sprout,
  Building2,
  Cpu,
  Shield
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import News from './pages/News';
import Resources from './pages/Resources';
import Contact from './pages/Contact';

interface NavItemProps {
  title: string;
  href: string;
  items?: { title: string, href: string }[];
}

const NavItem: React.FC<NavItemProps> = ({ title, href, items }) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isActive = location.pathname === href || (items?.some(item => location.pathname === item.href));
  
  return (
    <div 
      className="relative group"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <Link 
        to={href}
        className={`flex items-center gap-1 py-6 text-sm font-semibold transition-colors uppercase tracking-wider ${isActive ? 'text-accent-blue border-b-2 border-accent-blue' : 'text-primary hover:text-accent-blue'}`}
      >
        {title}
        {items && <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />}
      </Link>
      
      <AnimatePresence>
        {items && isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute top-full left-0 w-64 bg-white shadow-xl border-t-2 border-primary py-2 z-50"
          >
            {items.map((item, idx) => (
              <Link 
                key={idx} 
                to={item.href} 
                className="block px-6 py-3 text-sm text-charcoal hover:bg-light-tone hover:text-primary transition-colors border-b border-zinc-50 last:border-0"
              >
                {item.title}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 100);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  const menuStructure = [
    { title: "Home", href: "/" },
    { 
      title: "About Us", 
      href: "/about",
      items: [
        { title: "Overview", href: "/about" },
        { title: "Governance / Leadership", href: "/about" },
        { title: "Legal & Policy Framework", href: "/about" }
      ] 
    },
    { 
      title: "Projects", 
      href: "/projects",
      items: [
        { title: "Ghana Power Compact", href: "/projects" },
        { title: "Agricultural Transformation", href: "/projects" },
        { title: "Economic Enclaves", href: "/projects" },
        { title: "Digital Youth Hubs", href: "/projects" }
      ] 
    },
    { 
      title: "News & Events", 
      href: "/news",
      items: [
        { title: "Latest News", href: "/news" },
        { title: "Press Releases", href: "/news" },
        { title: "Notices", href: "/news" }
      ] 
    },
    { 
      title: "Resources", 
      href: "/resources",
      items: [
        { title: "Reports & Publications", href: "/resources" },
        { title: "Knowledge Hub", href: "/resources" }
      ] 
    },
    { title: "Contact Us", href: "/contact" }
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-charcoal">
      {/* Top Bar */}
      <div className="bg-primary text-white py-2 hidden lg:block">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center text-xs font-medium">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Phone className="w-3 h-3 text-accent-gold" />
              <span>+233 302 666 666</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-3 h-3 text-accent-gold" />
              <span>info@mida.gov.gh</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-accent-gold transition-colors"><Facebook className="w-4 h-4" /></a>
            <a href="#" className="hover:text-accent-gold transition-colors"><Twitter className="w-4 h-4" /></a>
            <a href="#" className="hover:text-accent-gold transition-colors"><Linkedin className="w-4 h-4" /></a>
            <div className="h-4 w-[1px] bg-white/20 mx-2" />
            <button className="flex items-center gap-1 hover:text-accent-gold transition-colors">
              <Globe className="w-3 h-3" />
              <span>English</span>
            </button>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className={`sticky top-0 z-50 bg-white transition-all duration-300 ${isScrolled ? 'shadow-md py-0' : 'py-2'}`}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-4 py-2">
              <img 
                src="https://mida.gov.gh/wp-content/uploads/2018/11/mida-logo.png" 
                alt="MiDA Ghana Logo" 
                className={`transition-all duration-300 object-contain ${isScrolled ? 'h-12 w-12' : 'h-16 w-16'}`}
                referrerPolicy="no-referrer"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://mida.gov.gh/wp-content/uploads/2021/05/MiDA-Logo-New.png";
                }}
              />
              <div className="hidden md:block border-l border-zinc-200 pl-4">
                <div className="text-primary font-bold text-lg leading-tight">Millennium Development Authority</div>
                <div className="text-zinc-500 text-xs uppercase tracking-widest font-semibold">Republic of Ghana</div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {menuStructure.map((menu, idx) => (
                <NavItem key={idx} title={menu.title} href={menu.href} items={menu.items} />
              ))}
              <button className="p-2 text-primary hover:text-accent-blue transition-colors">
                <Search className="w-5 h-5" />
              </button>
            </nav>

            {/* Mobile Menu Toggle */}
            <button 
              className="lg:hidden p-2 text-primary"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t border-zinc-100 overflow-hidden"
            >
              <div className="px-4 py-6 space-y-4">
                {menuStructure.map((menu, idx) => (
                  <div key={idx} className="space-y-2">
                    <Link to={menu.href} className="flex items-center justify-between w-full text-left font-bold text-primary py-2 border-b border-zinc-50">
                      {menu.title}
                      {menu.items && <ChevronDown className="w-4 h-4" />}
                    </Link>
                    {menu.items && (
                      <div className="pl-4 space-y-2 py-2">
                        {menu.items.map((item, i) => (
                          <Link key={i} to={item.href} className="block text-sm text-zinc-600 hover:text-primary">{item.title}</Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                <div className="pt-4 flex gap-4">
                  <a href="#" className="p-2 bg-light-tone rounded-full text-primary"><Facebook className="w-5 h-5" /></a>
                  <a href="#" className="p-2 bg-light-tone rounded-full text-primary"><Twitter className="w-5 h-5" /></a>
                  <a href="#" className="p-2 bg-light-tone rounded-full text-primary"><Linkedin className="w-5 h-5" /></a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/news" element={<News />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="bg-charcoal text-white pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
            <div className="col-span-1 lg:col-span-1">
              <img 
                src="https://mida.gov.gh/wp-content/uploads/2018/11/mida-logo.png" 
                alt="MiDA Logo" 
                className="h-20 w-20 mb-8 brightness-0 invert object-contain"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://mida.gov.gh/wp-content/uploads/2021/05/MiDA-Logo-New.png";
                }}
              />
              <p className="text-zinc-400 text-sm leading-relaxed mb-8">
                The Millennium Development Authority (MiDA) is responsible for the implementation of Ghana’s development projects for sustainable economic growth.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-accent-gold hover:text-primary transition-all"><Facebook className="w-5 h-5" /></a>
                <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-accent-gold hover:text-primary transition-all"><Twitter className="w-5 h-5" /></a>
                <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-accent-gold hover:text-primary transition-all"><Linkedin className="w-5 h-5" /></a>
              </div>
            </div>

            <div>
              <h4 className="text-accent-gold font-bold uppercase tracking-widest text-sm mb-8">Quick Links</h4>
              <ul className="space-y-4 text-sm text-zinc-400">
                <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
                <li><Link to="/projects" className="hover:text-white transition-colors">Programs & Projects</Link></li>
                <li><a href="#" className="hover:text-white transition-colors">Procurement</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-accent-gold font-bold uppercase tracking-widest text-sm mb-8">Resources</h4>
              <ul className="space-y-4 text-sm text-zinc-400">
                <li><Link to="/resources" className="hover:text-white transition-colors">Reports & Publications</Link></li>
                <li><Link to="/resources" className="hover:text-white transition-colors">Knowledge Hub</Link></li>
                <li><Link to="/news" className="hover:text-white transition-colors">Press Releases</Link></li>
                <li><Link to="/about" className="hover:text-white transition-colors">Legal Framework</Link></li>
                <li><a href="#" className="hover:text-white transition-colors">Sitemap</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-accent-gold font-bold uppercase tracking-widest text-sm mb-8">Contact Info</h4>
              <ul className="space-y-6 text-sm text-zinc-400">
                <li className="flex gap-4">
                  <Globe className="w-5 h-5 text-accent-gold shrink-0" />
                  <span>4th Floor, Heritage Tower, 6th Avenue, Ridge West, Accra, Ghana</span>
                </li>
                <li className="flex gap-4">
                  <Phone className="w-5 h-5 text-accent-gold shrink-0" />
                  <span>+233 302 666 666 / 667 777</span>
                </li>
                <li className="flex gap-4">
                  <Mail className="w-5 h-5 text-accent-gold shrink-0" />
                  <span>info@mida.gov.gh</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">
            <p>© 2026 Millennium Development Authority. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
