
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Facebook, Twitter, Youtube, Menu, X, ChevronDown, Newspaper, Tv, Users, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const scrollToSection = sectionId => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setMobileMenuOpen(false);
    }
  };
  const navLinks = [{
    name: 'ገዛ',
    nameEn: 'Home',
    id: 'hero'
  }, {
    name: 'መደባት',
    nameEn: 'Programs',
    id: 'programs'
  }, {
    name: 'ብዛዕባ',
    nameEn: 'About',
    id: 'about'
  }];
  const socialLinks = [{
    icon: Facebook,
    href: '#',
    label: 'Facebook'
  }, {
    icon: Twitter,
    href: '#',
    label: 'Twitter'
  }, {
    icon: Youtube,
    href: '#',
    label: 'YouTube'
  }, {
    icon: Tv,
    href: '#',
    label: 'TikTok'
  }];
  const programs = [{
    icon: Newspaper,
    title: 'ዜና ከምኡውን ትንታነ',
    titleEn: 'News & Analysis',
    description: 'ናይ ሓቂ ዜናታትን ዓሚቝ ትንታነታትን ብዛዕባ ኢትዮጵያን ዓለምን። ነቲ ሓቂ ብዘይ ፍርሒ ንገልጽ።',
    color: 'bg-primary text-primary-foreground'
  }, {
    icon: Tv,
    title: 'መዘናግዒ',
    titleEn: 'Entertainment',
    description: 'ባህላዊ መደባትን ሙዚቃን ድራማን። ንባህልና ንዕቅብን ንዘናግዕን።',
    color: 'bg-accent text-accent-foreground'
  }, {
    icon: Users,
    title: 'ማሕበራዊ ጉዳያት',
    titleEn: 'Social Issues',
    description: 'ብዛዕባ ማሕበራዊ ፍትሒ፣ ሰብኣዊ መሰላትን ማሕበረሰብን። ድምጺ ናይቶም ዘይስምዖም።',
    color: 'bg-card text-card-foreground shadow-lg'
  }, {
    icon: TrendingUp,
    title: 'ቁጠባዊ ጸብጻባት',
    titleEn: 'Economic Reports',
    description: 'ትንታነ ናይ ቁጠባዊ ምዕባለታትን ንግድን። ንምዕባለ ሃገርና ንድግፍ።',
    color: 'bg-muted text-muted-foreground'
  }];
  const coreValues = [{
    title: 'ሓቂ',
    titleEn: 'Truth',
    description: 'ንሓቂ ንገልጽ ብዘይ ፍርሒ'
  }, {
    title: 'ተስፋ',
    titleEn: 'Hope',
    description: 'ተስፋ ንህብ ንህዝብና'
  }, {
    title: 'ተግባር',
    titleEn: 'Action',
    description: 'ብተግባር ለውጢ ንፈጥር'
  }];
  return <>
      <Helmet>
        <title>ተስፋፐልስ ሚድያ - ሓቂ። ተስፋ ኣብ ተግባር።</title>
        <meta name="description" content="ተስፋፐልስ ሚድያ - ናጻን ሓላፍነት ዘለዎን ናይ ኢትዮጵያ ሚድያ ትካል። ሓቂ። ተስፋ ኣብ ተግባር።" />
      </Helmet>

      {/* Fixed Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
        <nav className="section-container">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <button onClick={() => scrollToSection('hero')} className="flex items-center gap-3 group transition-all duration-200">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
                <span className="text-primary-foreground font-bold text-xl">ተ</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg text-foreground leading-none">ተስፋፐልስ ሚድያ</span>
                <span className="text-xs text-muted-foreground leading-none mt-0.5">Tesfapuls Media</span>
              </div>
            </button>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map(link => <button key={link.id} onClick={() => scrollToSection(link.id)} className="text-foreground hover:text-primary font-medium transition-colors duration-200 relative group">
                  <span className="block">{link.name}</span>
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
                </button>)}
            </div>

            {/* Social Icons - Desktop */}
            <div className="hidden md:flex items-center gap-3">
              {socialLinks.map(social => <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-muted hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition-all duration-200" aria-label={social.label}>
                  <social.icon className="w-4 h-4" />
                </a>)}
            </div>

            {/* Mobile Menu Button */}
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg hover:bg-muted transition-colors duration-200" aria-label="Toggle menu">
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && <motion.div initial={{
          opacity: 0,
          y: -20
        }} animate={{
          opacity: 1,
          y: 0
        }} exit={{
          opacity: 0,
          y: -20
        }} className="md:hidden py-4 border-t">
              <div className="flex flex-col gap-4">
                {navLinks.map(link => <button key={link.id} onClick={() => scrollToSection(link.id)} className="text-left px-4 py-2 rounded-lg hover:bg-muted transition-colors duration-200">
                    <span className="block font-medium">{link.name}</span>
                    <span className="block text-sm text-muted-foreground">{link.nameEn}</span>
                  </button>)}
                <div className="flex items-center gap-3 px-4 pt-2">
                  {socialLinks.map(social => <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-muted hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition-all duration-200" aria-label={social.label}>
                      <social.icon className="w-4 h-4" />
                    </a>)}
                </div>
              </div>
            </motion.div>}
        </nav>
      </header>

      {/* Hero Section */}
      <section id="hero" className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1680122572527-bf5b0193c2f6" alt="Professional journalism workspace" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-primary/85 to-primary/75"></div>
          <div className="absolute inset-0 opacity-[0.03] mix-blend-soft-light pointer-events-none" style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 400 400\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")'
        }}></div>
        </div>

        {/* Content */}
        <div className="relative z-10 section-container text-center">
          <motion.div initial={{
          opacity: 0,
          y: 30
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.8
        }} className="max-w-4xl mx-auto">
            <motion.div initial={{
            opacity: 0,
            scale: 0.9
          }} animate={{
            opacity: 1,
            scale: 1
          }} transition={{
            duration: 0.6,
            delay: 0.2
          }} className="inline-block mb-6 px-4 py-2 bg-accent/20 backdrop-blur-sm rounded-full border border-accent/30">
              <span className="text-accent font-semibold tracking-wide text-sm">ናጻን ሓላፍነት ዘለዎን ሚድያ</span>
            </motion.div>

            <h1 className="headline-display text-primary-foreground mb-6" style={{
            letterSpacing: '-0.02em'
          }}>
              TESFAPulse Media
            </h1>
            
            <p className="body-large text-primary-foreground/90 mb-4 max-w-2xl mx-auto">
              ተስፋፐልስ ሚድያ ናጻን ሓላፍነት ዘለዎን ናይ ኢትዮጵያ ሚድያ ትካል እዩ። ንሓቂ ንገልጽ፣ ተስፋ ንህብ፣ ለውጢ ንፈጥር።
            </p>

            <motion.div initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.6,
            delay: 0.4
          }} className="mb-8">
              <p className="text-2xl md:text-3xl font-bold text-accent mb-2" style={{
              fontFamily: 'Merriweather, serif'
            }}>
                ሓቂ። ተስፋ ኣብ ተግባር።
              </p>
              <p className="text-primary-foreground/80 text-sm tracking-wider">Truth. Hope in Action.</p>
            </motion.div>

            <motion.div initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.6,
            delay: 0.6
          }} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" onClick={() => scrollToSection('programs')} className="bg-accent text-accent-foreground hover:bg-accent/90 px-8 py-6 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 active:scale-[0.98]">
                ፕሮግራማትና ርአ
                <ChevronDown className="ml-2 w-5 h-5" />
              </Button>
              <Button size="lg" variant="outline" onClick={() => scrollToSection('about')} className="border-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 px-8 py-6 text-lg font-semibold rounded-xl backdrop-blur-sm transition-all duration-200 active:scale-[0.98]">
                ስለነን ኣንብብ
              </Button>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} transition={{
        duration: 1,
        delay: 1
      }} className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
          <motion.div animate={{
          y: [0, 10, 0]
        }} transition={{
          duration: 2,
          repeat: Infinity
        }} className="w-6 h-10 border-2 border-primary-foreground/30 rounded-full flex items-start justify-center p-2">
            <motion.div animate={{
            y: [0, 12, 0]
          }} transition={{
            duration: 2,
            repeat: Infinity
          }} className="w-1.5 h-1.5 bg-accent rounded-full"></motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Programs Section */}
      <section id="programs" className="section-spacing bg-background">
        <div className="section-container">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.6
        }} className="text-center mb-16">
            <h2 className="headline-section text-foreground mb-4">ፕሮግራማትና</h2>
            <p className="body-large text-muted-foreground max-w-2xl mx-auto">
              ብዝተፈላለዩ መደባት ንህዝብና ንኣገልግል። ካብ ዜናታት ክሳብ መዘናግዒ፣ ካብ ማሕበራዊ ጉዳያት ክሳብ ቁጠባዊ ትንታነታት።
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {programs.map((program, index) => <motion.div key={index} initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.5,
            delay: index * 0.1
          }} className={`${program.color} rounded-2xl p-8 hover:-translate-y-1 transition-all duration-300 group`}>
                <div className="flex items-start gap-4 mb-4">
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${program.color.includes('bg-primary') ? 'bg-primary-foreground/10' : program.color.includes('bg-accent') ? 'bg-accent-foreground/10' : program.color.includes('bg-card') ? 'bg-primary/10' : 'bg-foreground/10'} group-hover:scale-110 transition-transform duration-300`}>
                    <program.icon className="w-7 h-7" />
                  </div>
                  <div className="flex-1">
                    <h3 className="headline-card mb-1">{program.title}</h3>
                    <p className="text-sm opacity-80 font-medium">{program.titleEn}</p>
                  </div>
                </div>
                <p className="body-base opacity-90 leading-relaxed">
                  {program.description}
                </p>
              </motion.div>)}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section-spacing bg-muted">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.6
          }} className="text-center mb-16">
              <h2 className="headline-section text-foreground mb-6">ስለ ተስፋፐልስ ሚድያ</h2>
              <div className="bg-card rounded-2xl p-8 md:p-12 shadow-lg">
                <p className="body-large text-card-foreground leading-relaxed mb-6">
                  ተስፋፐልስ ሚድያ ናጻን ሓላፍነት ዘለዎን ናይ ኢትዮጵያ ሚድያ ትካል እዩ። ዕላማና ንህዝብና ብሓቂ ዝተመርኮሰ ሓበሬታ ምሃብን ተስፋ ምህላውን እዩ። ብዘይ ፍርሒ ንሓቂ ንገልጽ፣ ንማሕበራዊ ፍትሒ ንቃለስ፣ ንባህልናን ታሪኽናን ንዕቅብ።
                </p>
                <p className="body-base text-muted-foreground leading-relaxed">
                  ብመንገዲ ዜናታት፣ ትንታነታት፣ መዘናግዒ መደባትን ማሕበራዊ ጉዳያትን ንህዝብና ንኣገልግል። ተስፋፐልስ ሚድያ ድምጺ ናይቶም ዘይስምዖም፣ መድረኽ ናይ ሓቂን ለውጥን እዩ።
                </p>
              </div>
            </motion.div>

            <motion.div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.6,
            delay: 0.2
          }}>
              <h3 className="headline-card text-center text-foreground mb-8">ዋና ክብርታትና</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {coreValues.map((value, index) => <motion.div key={index} initial={{
                opacity: 0,
                y: 20
              }} whileInView={{
                opacity: 1,
                y: 0
              }} viewport={{
                once: true
              }} transition={{
                duration: 0.5,
                delay: 0.3 + index * 0.1
              }} className="bg-card rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300">
                    <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                      <span className="text-3xl font-bold text-primary">{index + 1}</span>
                    </div>
                    <h4 className="text-xl font-bold text-card-foreground mb-2">{value.title}</h4>
                    <p className="text-sm text-muted-foreground mb-3">{value.titleEn}</p>
                    <p className="body-base text-card-foreground">{value.description}</p>
                  </motion.div>)}
              </div>
            </motion.div>

            <motion.div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.6,
            delay: 0.4
          }} className="mt-12 text-center bg-primary text-primary-foreground rounded-2xl p-8">
              <h3 className="headline-card mb-4">ርኸቡና</h3>
              <p className="body-base mb-6 opacity-90">
                ሓሳባትኩም፣ ሕቶታትኩም ወይ ምትሕብባር ክትገብሩ እንተደሊኹም፣ ብኽብረት ንቕበል።
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a href="mailto:info@tesfapulsmedia.com" className="text-accent hover:text-accent/80 font-semibold transition-colors duration-200">
                  info@tesfapulsmedia.com
                </a>
                <span className="hidden sm:inline text-primary-foreground/50">|</span>
                <a href="tel:+251911234567" className="text-accent hover:text-accent/80 font-semibold transition-colors duration-200">
                  +251 911 234 567
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12">
        <div className="section-container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            {/* Brand */}
            <div className="text-center md:text-left">
              <div className="flex items-center gap-3 justify-center md:justify-start mb-2">
                <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                  <span className="text-accent-foreground font-bold text-xl">ተ</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-lg leading-none">ተስፋፐልስ ሚድያ</span>
                  <span className="text-xs opacity-80 leading-none mt-0.5">Tesfapuls Media</span>
                </div>
              </div>
              <p className="text-sm opacity-80 max-w-xs">
                ሓቂ። ተስፋ ኣብ ተግባር።
              </p>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map(social => <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-primary-foreground/10 hover:bg-accent hover:text-accent-foreground flex items-center justify-center transition-all duration-200" aria-label={social.label}>
                  <social.icon className="w-5 h-5" />
                </a>)}
            </div>

            {/* Links */}
            <div className="flex items-center gap-6 text-sm">
              <a href="#" className="opacity-80 hover:opacity-100 hover:text-accent transition-all duration-200">
                Privacy Policy
              </a>
              <span className="opacity-50">|</span>
              <a href="#" className="opacity-80 hover:opacity-100 hover:text-accent transition-all duration-200">
                Terms of Service
              </a>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-primary-foreground/20 text-center">
            <p className="text-sm opacity-80">
              © 2026 ተስፋፐልስ ሚድያ (Tesfapuls Media). All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </>;
}
export default App;
