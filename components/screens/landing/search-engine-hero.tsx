"use client";

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence, animate, useInView } from 'framer-motion';

function AnimatedNumber({ from, to, suffix }: { from: number, to: number, suffix: string }) {
  const nodeRef = useRef<HTMLDivElement>(null);
  const inView = useInView(nodeRef, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!nodeRef.current || !inView) return;
    
    const controls = animate(from, to, {
      duration: 2.5,
      ease: "easeOut",
      onUpdate(value) {
        if (nodeRef.current) {
          nodeRef.current.textContent = Math.round(value).toString() + suffix;
        }
      }
    });

    return () => controls.stop();
  }, [from, to, suffix, inView]);

  return <div ref={nodeRef} className="text-xl font-black text-[#db2777]">{from}{suffix}</div>;
}
import { Button } from '@/components/ui/button';
import { Compass, Laptop, Users, Building2, Search, ArrowRight, GraduationCap, BriefcaseBusiness } from 'lucide-react';
import { Input } from '@/components/ui/input';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { organizations } from '@/lib/organizations';

type IndividualChallenge = 'ind-learning' | 'ind-jobs' | null;
type OrgChallenge = 'org-upskill' | 'org-talent' | null;

interface SearchEngineHeroProps {
  institutions?: string[];
}

export default function SearchEngineHero({ institutions = [] }: SearchEngineHeroProps) {
  const [selectedIndividual, setSelectedIndividual] = useState<IndividualChallenge>(null);
  const [selectedOrg, setSelectedOrg] = useState<OrgChallenge>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [dropdownHovered, setDropdownHovered] = useState(false);
  const [showGuided, setShowGuided] = useState(false);
  const router = useRouter();

  const filteredOrgs = organizations.filter(org => org.name.toLowerCase().includes(searchTerm.toLowerCase()));

  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (searchTerm.trim()) {
      router.push(`/search/groups?type=circle&name=${encodeURIComponent(searchTerm)}`);
    }
  };

  const handleIndividualSelect = (id: IndividualChallenge) => {
    setSelectedIndividual(prev => prev === id ? null : id);
    setSelectedOrg(null);
  };

  const handleOrgSelect = (id: OrgChallenge) => {
    setSelectedOrg(prev => prev === id ? null : id);
    setSelectedIndividual(null);
  };

  const cardBase = "w-full text-left h-auto py-5 px-6 rounded-2xl border-2 shadow-md text-sm md:text-base transition-all duration-200 hover:scale-[1.02] hover:shadow-lg cursor-pointer";
  const cardActive = "bg-[#db2777]/10 border-[#db2777] text-foreground shadow-[0_0_0_2px_#db277740]";
  const cardInactive = "bg-white border-border/40 text-foreground hover:border-[#db2777]/50";

  const panelRef = useRef<HTMLDivElement>(null);
  const cardsSectionRef = useRef<HTMLDivElement>(null);

  const activeContent = selectedIndividual ?? selectedOrg;

  // Smooth eased scroll — slows dramatically near target
  const smoothScrollTo = useCallback((targetY: number, duration = 1000) => {
    const startY = window.scrollY;
    const diff = targetY - startY;
    const startTime = performance.now();
    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      window.scrollTo(0, startY + diff * easeInOutCubic(progress));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, []);

  // Reveal panel + smooth scroll (offset so cards stay visible above the panel)
  const revealGuided = useCallback(() => {
    if (!showGuided && (selectedIndividual || selectedOrg)) {
      setShowGuided(true);
      setTimeout(() => {
        if (panelRef.current) {
          const panelTop = panelRef.current.getBoundingClientRect().top + window.scrollY;
          smoothScrollTo(panelTop - 280, 1000);
        }
      }, 80);
    }
  }, [showGuided, selectedIndividual, selectedOrg, smoothScrollTo]);

  // Trigger on scroll/swipe while pill is visible
  const pillVisible = !!(selectedIndividual || selectedOrg) && !showGuided;
  useEffect(() => {
    if (!pillVisible) return;
    window.addEventListener('scroll', revealGuided, { passive: true });
    window.addEventListener('touchmove', revealGuided, { passive: true });
    return () => {
      window.removeEventListener('scroll', revealGuided);
      window.removeEventListener('touchmove', revealGuided);
    };
  }, [pillVisible, revealGuided]);

  // Reset guided panel when everything is deselected
  useEffect(() => {
    if (!selectedIndividual && !selectedOrg) {
      setShowGuided(false);
    }
  }, [selectedIndividual, selectedOrg]);

  const getLogoUrl = (logoPath: string | null, domain: string) => {
    if (logoPath) {
      if (logoPath.startsWith('http')) return logoPath;
      return `https://starleaders.s3.amazonaws.com/media/${logoPath}`;
    }
    return `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;
  };

  return (
    <>
      <section className="relative w-full pt-28 pb-12 overflow-hidden bg-gradient-to-b from-background to-secondary/20 border-b border-border/40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl relative z-10">

          {/* Heading */}
          <div className="text-center mb-8 flex flex-col items-center">
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4 text-foreground leading-tight md:leading-tight px-4 max-w-4xl"
            >
              AI is disrupting the <span className="text-[#db2777]">career</span> landscape. <br /> What's your biggest challenge?
            </motion.h1>
          </div>

          {/* Two-column challenge picker */}
          <motion.div
            ref={cardsSectionRef}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col md:flex-row gap-0 items-stretch w-full mb-10"
          >
            {/* Individual Column */}
            <div className="flex-1 flex flex-col gap-4 px-4 md:px-8 py-6">
              <p className="text-lg md:text-xl font-semibold text-foreground/70 mb-2">As an individual</p>
              <button
                onClick={() => handleIndividualSelect('ind-learning')}
                className={`${cardBase} ${selectedIndividual === 'ind-learning' ? cardActive : cardInactive}`}
              >
                <span className="flex items-center gap-3">
                  <GraduationCap className={`w-5 h-5 flex-shrink-0 ${selectedIndividual === 'ind-learning' ? 'text-[#db2777]' : 'text-muted-foreground'}`} />
                  I am unable to learn relevant AI skills
                </span>
              </button>
              <button
                onClick={() => handleIndividualSelect('ind-jobs')}
                className={`${cardBase} ${selectedIndividual === 'ind-jobs' ? cardActive : cardInactive}`}
              >
                <span className="flex items-center gap-3">
                  <BriefcaseBusiness className={`w-5 h-5 flex-shrink-0 ${selectedIndividual === 'ind-jobs' ? 'text-[#db2777]' : 'text-muted-foreground'}`} />
                  I am not able to find AI jobs/internships
                </span>
              </button>
            </div>

            {/* Vertical Divider */}
            <div className="hidden md:flex items-center justify-center px-2">
              <div className="w-px h-full min-h-[160px] bg-border/60" />
            </div>
            {/* Horizontal Divider (mobile) */}
            <div className="md:hidden flex items-center justify-center py-2 px-8">
              <div className="h-px w-full bg-border/60" />
            </div>

            {/* Organization Column */}
            <div className="flex-1 flex flex-col gap-4 px-4 md:px-8 py-6">
              <p className="text-lg md:text-xl font-semibold text-foreground/70 mb-2">As an organization</p>
              <button
                onClick={() => handleOrgSelect('org-upskill')}
                className={`${cardBase} ${selectedOrg === 'org-upskill' ? cardActive : cardInactive}`}
              >
                <span className="flex items-center gap-3">
                  <Building2 className={`w-5 h-5 flex-shrink-0 ${selectedOrg === 'org-upskill' ? 'text-[#db2777]' : 'text-muted-foreground'}`} />
                  Difficulty in AI workforce upskilling
                </span>
              </button>
              <button
                onClick={() => handleOrgSelect('org-talent')}
                className={`${cardBase} ${selectedOrg === 'org-talent' ? cardActive : cardInactive}`}
              >
                <span className="flex items-center gap-3">
                  <Users className={`w-5 h-5 flex-shrink-0 ${selectedOrg === 'org-talent' ? 'text-[#db2777]' : 'text-muted-foreground'}`} />
                  Shortage of AI talent for jobs/internships
                </span>
              </button>
            </div>
          </motion.div>

          {/* View guided steps CTA — shown only after a card is selected */}
          <AnimatePresence>
            {(selectedIndividual || selectedOrg) && !showGuided && (
              <motion.div
                key="guided-cta"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="flex justify-center mb-6"
              >
                <button
                  onClick={revealGuided}
                  className="group flex items-center gap-2 border border-[#db2777]/40 ring-1 ring-[#db2777]/10 rounded-full px-5 py-2 text-sm font-medium text-[#db2777] bg-background hover:bg-[#db2777]/5 hover:ring-[#db2777]/30 transition-all duration-200 shadow-sm"
                >
                  <span>View our guided steps</span>
                  <ArrowRight className="w-4 h-4" style={{ transform: 'rotate(90deg)' }} />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Expanded content based on selection */}
          <div ref={panelRef}>
          <AnimatePresence mode="wait">
            {showGuided && selectedIndividual === 'ind-learning' && (
              <motion.div
                key="ind-learning"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35 }}
                className="max-w-3xl mx-auto"
              >
                <div className="bg-card/60 backdrop-blur-md border border-[#db2777]/20 p-8 rounded-3xl shadow-xl flex flex-col items-center gap-6">
                  <div className="flex flex-col md:flex-row items-center justify-start w-full gap-6">
                    <div className="w-16 h-16 rounded-full bg-[#db2777]/10 flex items-center justify-center flex-shrink-0">
                      <GraduationCap className="w-8 h-8 text-[#db2777]" />
                    </div>
                    <div className="flex flex-col gap-2 text-left">
                      <h3 className="text-xl md:text-2xl font-bold text-foreground leading-snug text-center md:text-left">
                        Enroll in your first AI circle today to learn:
                      </h3>
                      <ol className="list-decimal list-inside space-y-1 text-base text-muted-foreground pl-1">
                        <li>What are the skills getting automated by AI?</li>
                        <li>What are the foundational AI skills for every major/role?</li>
                        <li>How to solve real world use cases using AI skills?</li>
                      </ol>
                    </div>
                  </div>
                  <div className="w-full flex justify-center mt-2">
                    <Button className="bg-[#db2777] hover:bg-[#be185d] text-white rounded-full px-12 py-6 text-lg w-full sm:w-auto">
                      Enroll in AI 101
                    </Button>
                  </div>
                </div>
                {/* Connector line — flush, no gap */}
                <div className="w-px h-6 bg-[#db2777]/40 mx-auto" />
                {/* Secondary card */}
                <div className="bg-card/60 backdrop-blur-md border border-[#db2777]/20 rounded-2xl shadow-md px-6 py-4 text-center">
                  <p className="text-base text-muted-foreground">
                    Wish to enroll in circles directly related to your field?
                  </p>
                  <Link href="#" className="text-[#db2777] font-bold text-lg hover:underline">
                    Browse All Circles
                  </Link>
                </div>
              </motion.div>
            )}

            {showGuided && selectedIndividual === 'ind-jobs' && (
              <motion.div
                key="ind-jobs"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35 }}
                className="max-w-3xl mx-auto"
              >
                <div className="bg-card/60 backdrop-blur-md border border-[#db2777]/20 p-8 rounded-3xl shadow-xl flex flex-col items-center gap-6">
                  <div className="flex flex-col md:flex-row items-center justify-start w-full gap-6">
                    <div className="w-16 h-16 rounded-full bg-[#db2777]/10 flex items-center justify-center flex-shrink-0">
                      <Compass className="w-8 h-8 text-[#db2777]" />
                    </div>
                    <div className="flex flex-col gap-2 text-left">
                      <h3 className="text-xl md:text-2xl font-bold text-foreground leading-snug text-center md:text-left">
                        Find your AI Career Risk Score today to see:
                      </h3>
                      <ol className="list-decimal list-inside space-y-1 text-base text-muted-foreground pl-1">
                        <li>Why aren't you getting jobs and internships?</li>
                        <li>Analyze if your major/degree is the correct fit for you?</li>
                        <li>How risk free is your current job — will you get laid off?</li>
                      </ol>
                    </div>
                  </div>
                  <div className="w-full flex justify-center mt-2">
                    <Button className="bg-[#db2777] hover:bg-[#be185d] text-white rounded-full px-12 py-6 text-lg w-full sm:w-auto">
                      Take AI Risk Assessment
                    </Button>
                  </div>
                </div>
                {/* Connector line — flush, no gap */}
                <div className="w-px h-6 bg-[#db2777]/40 mx-auto" />
                {/* Secondary card */}
                <div className="bg-card/60 backdrop-blur-md border border-[#db2777]/20 rounded-2xl shadow-md px-6 py-4 text-center">
                  <p className="text-base text-muted-foreground">
                    Wish to apply to jobs and internships without finding your AI Risk Score?
                  </p>
                  <Link href="#" className="text-[#db2777] font-bold text-lg hover:underline">
                    Browse Jobs Here
                  </Link>
                </div>
              </motion.div>
            )}

            {showGuided && selectedOrg === 'org-upskill' && (
              <motion.div
                key="org-upskill"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35 }}
                className="max-w-3xl mx-auto"
              >
                <div className="bg-card/60 backdrop-blur-md border border-[#db2777]/20 p-8 rounded-3xl shadow-xl flex flex-col items-center gap-6 mb-6">
                  <div className="flex flex-col md:flex-row items-center justify-start w-full gap-6">
                    <div className="w-16 h-16 rounded-full bg-[#db2777]/10 flex items-center justify-center flex-shrink-0">
                      <Building2 className="w-8 h-8 text-[#db2777]" />
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-foreground leading-snug text-center md:text-left">
                      Upskill your entire workforce in AI with our structured learning circles and enterprise programs.
                    </h3>
                  </div>
                  <div className="w-full flex justify-center mt-2">
                    <Button className="bg-[#db2777] hover:bg-[#be185d] text-white rounded-full px-12 py-6 text-lg w-full sm:w-auto">
                      Request AI Training
                    </Button>
                  </div>
                </div>
                <p className="text-base text-muted-foreground text-center">
                  Not sure where to start?{' '}
                  <Link href="#" className="text-[#db2777] font-semibold hover:underline">Explore our enterprise offerings.</Link>
                </p>
              </motion.div>
            )}

            {showGuided && selectedOrg === 'org-talent' && (
              <motion.div
                key="org-talent"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35 }}
                className="max-w-3xl mx-auto"
              >
                <div className="bg-card/60 backdrop-blur-md border border-[#db2777]/20 p-8 rounded-3xl shadow-xl flex flex-col items-center gap-6 mb-6">
                  <div className="flex flex-col md:flex-row items-center justify-start w-full gap-6">
                    <div className="w-16 h-16 rounded-full bg-[#db2777]/10 flex items-center justify-center flex-shrink-0">
                      <Users className="w-8 h-8 text-[#db2777]" />
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-foreground leading-snug text-center md:text-left">
                      Find top AI talent for your jobs, internships, and R&amp;D projects from our verified network.
                    </h3>
                  </div>
                  <div className="w-full flex justify-center mt-2">
                    <Button className="bg-[#db2777] hover:bg-[#be185d] text-white rounded-full px-12 py-6 text-lg w-full sm:w-auto">
                      Post a Role or Project
                    </Button>
                  </div>
                </div>
                <p className="text-base text-muted-foreground text-center">
                  Not sure about what R&amp;D project you should work on?{' '}
                  <Link href="#" className="text-[#db2777] font-semibold hover:underline">Browse all the use cases.</Link>
                </p>
              </motion.div>
            )}
          </AnimatePresence>
          </div>

        </div>

        {/* Decorative background elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-[100px]"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-500/5 blur-[100px]"></div>
        </div>
      </section>

      {/* Alumni Connections Search Section */}
      <section className="relative w-full pt-10 pb-20 bg-background border-b border-border/40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl border-t border-border/40 pt-8">
          {/* Trusted Leaders Section */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col md:flex-row items-center justify-center mb-10 pb-8 border-b border-border/30 gap-4 md:gap-8"
          >
            <p className="text-xs md:text-sm font-semibold tracking-wider text-muted-foreground uppercase m-0">Trusted & Supported by Industry Leaders:</p>
            <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10 opacity-90">
              <img src="/images/nvidia-inception.png" alt="NVIDIA Inception" className="h-7 md:h-9 object-contain" />
              <img src="/images/aws-startups.png" alt="AWS Startups" className="h-6 md:h-8 object-contain" />
              <img src="/images/perplexity.png" alt="Perplexity" className="h-7 md:h-9 object-contain" />
            </div>
          </motion.div>

          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight mb-8 text-foreground max-w-4xl mx-auto leading-tight">
              At <span className="text-[#db2777]">Careerlink</span>, We believe networking and alumni connections are everything. Find your institution and connect with alumni from there.
            </h2>
          </div>

          <motion.form
            onSubmit={handleSearch}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto relative group mb-12"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-purple-500/20 blur-xl opacity-50 group-hover:opacity-100 transition duration-500 rounded-full"></div>
            <div className="relative flex items-center bg-background border border-border/50 rounded-full shadow-2xl p-2 transition-all duration-300 focus-within:ring-2 focus-within:ring-primary/50">
              <Search className="w-6 h-6 text-muted-foreground ml-4" />
              <Input
                type="text"
                placeholder="Find your institution or affiliation here..."
                className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0 text-base md:text-lg h-14 bg-transparent w-full px-4 rounded-full relative z-20"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => {
                  if (!dropdownHovered) setIsSearchFocused(false);
                }}
              />
              <Button
                type="submit"
                className="rounded-full h-12 px-6 bg-[#db2777] hover:bg-[#be185d] text-white flex items-center gap-2 transition-all mr-1"
              >
                Search
                <ArrowRight className="w-4 h-4 hidden sm:block" />
              </Button>
            </div>

            <AnimatePresence>
              {(isSearchFocused || dropdownHovered) && filteredOrgs.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full left-0 right-0 mt-4 bg-card/95 backdrop-blur-xl border border-border/50 rounded-2xl shadow-2xl z-50 overflow-hidden max-h-80 overflow-y-auto"
                  onMouseEnter={() => setDropdownHovered(true)}
                  onMouseLeave={() => setDropdownHovered(false)}
                >
                  <div className="p-2 flex flex-col gap-1">
                    {filteredOrgs.map((org, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => {
                          window.location.href = `https://${org.domain}`;
                        }}
                        className="flex items-center gap-3 w-full p-3 hover:bg-[#db2777]/10 rounded-xl transition-colors text-left group"
                      >
                        <div className="w-10 h-10 rounded-lg flex items-center justify-center overflow-hidden border border-border/50 group-hover:border-[#db2777]/40 flex-shrink-0 relative bg-white shadow-sm">
                          {/* Fallback initials that sit behind the image */}
                          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#db2777]/20 to-purple-500/20 text-[#db2777] text-sm font-bold group-hover:from-[#db2777]/30 group-hover:to-purple-500/30 transition-colors">
                            {org.name.substring(0, 1).toUpperCase()}
                          </div>
                          {/* Image that hides itself on error, revealing the initials underneath */}
                          <img 
                            src={getLogoUrl(org.logo, org.domain)} 
                            alt={org.name} 
                            className={`relative w-full h-full bg-white z-10 ${
                              org.domain === 'satchit.ai' 
                                ? 'object-cover scale-[1.3] transform-gpu' 
                                : 'object-contain p-1'
                            }`}
                            onError={(e) => {
                               e.currentTarget.style.display = 'none';
                            }}
                          />
                        </div>
                        <div className="flex flex-col overflow-hidden">
                          <span className="text-sm font-semibold text-foreground group-hover:text-[#db2777] truncate transition-colors">{org.name}</span>
                          <span className="text-xs text-muted-foreground truncate">{org.domain}</span>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#db2777] ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.form>

          <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
            <h3 className="text-xl font-semibold mb-6 text-muted-foreground">Connections lead to:</h3>
            <div className="flex flex-col md:flex-row gap-4 justify-center w-full">
              <div className="flex-1 bg-secondary/30 border border-border/40 rounded-xl p-6 shadow-sm flex items-center justify-center">
                <p className="font-medium text-foreground text-lg">1. Higher chances of job/internship referrals</p>
              </div>
              <div className="flex-1 bg-secondary/30 border border-border/40 rounded-xl p-6 shadow-sm flex items-center justify-center">
                <p className="font-medium text-foreground text-lg">2. Higher chances of impactful project collaboration</p>
              </div>
              <div className="flex-1 bg-secondary/30 border border-border/40 rounded-xl p-6 shadow-sm flex items-center justify-center">
                <p className="font-medium text-foreground text-lg">3. Higher chances of mentorship and learning</p>
              </div>
            </div>
          </div>

          {/* Impact in Numbers Section */}
          <div className="max-w-5xl mx-auto flex flex-col items-center mt-16 mb-4">
            <h3 className="text-sm font-semibold tracking-wider mb-4 text-muted-foreground uppercase">Our Impact in Numbers</h3>
            <div className="flex flex-col lg:flex-row gap-3 w-full justify-center">
              {[
                { from: 1000, to: 1500, suffix: "+", label: "Users already assessed their AI proficiency" },
                { from: 5, to: 30, suffix: "+", label: "Real-world AI use cases across career stages" },
                { from: 20, to: 100, suffix: "+", label: "Different AI-driven career circles completed" },
              ].map((stat, i) => (
                <div key={i} className="flex items-center justify-center gap-3 py-3 px-5 bg-background border border-border/50 rounded-xl shadow-sm group">
                  <AnimatedNumber from={stat.from} to={stat.to} suffix={stat.suffix} />
                  <p className="text-xs font-medium text-muted-foreground whitespace-nowrap">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
