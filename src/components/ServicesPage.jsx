import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  Clock,
  Phone,
} from 'lucide-react';
import { servicesData } from '../data/servicesData';
import { SectionHead, ServiceOptions } from './HomeSections';
import { useLanguage, serviceCategoryBn } from '../context/LanguageContext';
import SEO from './SEO';
import './ServicesPage.css';

const serviceOptionCount = servicesData.reduce((count, category) => count + category.options.length, 0);
const workflow = [
  { title: 'Site survey', bn: 'সাইট জরিপ', detail: 'Measurements and project brief', bnDetail: 'মাপ ও কাজের চাহিদা' },
  { title: 'Design', bn: 'নকশা', detail: '2D plans and 3D views', bnDetail: '২ডি প্ল্যান ও ৩ডি ভিউ' },
  { title: 'Budget', bn: 'বাজেট', detail: 'Itemized materials and costs', bnDetail: 'উপকরণ ও খরচের তালিকা' },
  { title: 'Handover', bn: 'হস্তান্তর', detail: 'Inspection and one-year warranty', bnDetail: 'পরিদর্শন ও এক বছরের ওয়ারেন্টি' },
];

export default function ServicesPage() {
  const [activeFilter, setActiveFilter] = useState('all');
  const { isBn } = useLanguage();

  const filteredServices = useMemo(() => {
    if (activeFilter === 'all') return servicesData;
    return servicesData.filter((s) => s.slug === activeFilter);
  }, [activeFilter]);

  return (
    <main className="sp-page">
      <SEO
        title="Interior Design & Architecture Services in Dhaka"
        description="Explore residential & office interior design, RAJUK architecture, structural engineering, renovation, and exhibition booth solutions across Bangladesh."
        canonicalPath="/services"
      />

      {/* Services Intro Headline Section */}
      <section className="sp-intro-section page-start-section">
        <div className="container">
          <div className="sp-intro-grid">
          <div className="sp-intro-copy">
          <SectionHead
            eyebrow={isBn ? 'সার্ভিস ও সমাধান' : 'Disciplines & Solutions'}
            title={isBn ? 'আমাদের' : 'Our'}
            script={isBn ? 'সার্ভিসসমূহ' : 'Services'}
            as="h1"
            sub={
              isBn
                ? 'ঢাকা ও সারা বাংলাদেশে আবাসিক, কমার্শিয়াল ও এক্সিবিশন প্রজেক্টের জন্য সম্পূর্ণ আর্কিটেকচার, ইন্টেরিয়র এবং টার্নকি ইঞ্জিনিয়ারিং সমাধান।'
                : 'Holistic architecture, interior design, and turnkey engineering solutions crafted for residential, commercial, and exhibition spaces in Dhaka.'
            }
          />
          <a href="#service-disciplines" className="sp-intro-link">
            {isBn ? 'সার্ভিসগুলো দেখুন' : 'Explore our services'} <ArrowRight size={16} />
          </a>
          </div>
          <div className="sp-intro-media">
            <img src={servicesData[0].image} alt={isBn ? "আমাদের ইন্টেরিয়র ডিজাইন প্রজেক্ট" : "Interior design by Brown’s Interiors"} width="960" height="640" loading="eager" decoding="async" />
          </div>
          </div>
        </div>
      </section>

      {/* Disciplines Filter Bar */}
      <section className="sp-filter-section">
        <div className="container">
          <p className="sp-directory-facts">
            <span>{isBn ? `${servicesData.length.toLocaleString('bn-BD')}টি বিভাগ` : `${servicesData.length} categories`}</span>
            <span>{isBn ? `${serviceOptionCount.toLocaleString('bn-BD')}টি সেবা` : `${serviceOptionCount} services`}</span>
            <span>{isBn ? 'নিজস্ব সাইট তদারকি' : 'In-house supervision'}</span>
          </p>
          <div id="service-disciplines" className="sp-filter-bar" role="group" aria-label={isBn ? "সার্ভিস বাছাই করুন" : "Filter services"}>
            <button
              type="button"
              className={`sp-filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
              onClick={() => setActiveFilter('all')}
              aria-pressed={activeFilter === 'all'}
            >
              {isBn ? 'সব সার্ভিস' : 'All services'}
            </button>
            {servicesData.map((s) => (
              <button
                key={s.slug}
                type="button"
                className={`sp-filter-btn ${activeFilter === s.slug ? 'active' : ''}`}
                onClick={() => setActiveFilter(s.slug)}
                aria-pressed={activeFilter === s.slug}
              >
                {isBn ? (serviceCategoryBn[s.slug]?.shortTitle || s.shortTitle || s.title) : (s.shortTitle || s.title)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section sp-grid-section">
        <div className="container">
          <motion.div layout className="sp-options-grid">
            <AnimatePresence>
              {filteredServices.map((s, i) => {
                const Icon = s.icon;
                const timelineSpec = s.specs?.find((sp) => sp.label === 'Timeline')?.value;
                const catBn = serviceCategoryBn[s.slug];
                const catTitle = isBn ? (catBn?.title || s.title) : s.title;
                const catDesc = isBn ? (catBn?.shortDesc || s.tagline || s.description) : s.cardSummary;

                return (
                  <motion.article
                    layout
                    key={s.slug}
                    className="sp-option-card"
                    id={`service-opt-${s.slug}`}
                    initial={{ opacity: 0, y: 24, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.4, delay: (i % 3) * 0.06 }}
                  >
                    {/* Media Header */}
                    <Link to={`/services/${s.slug}`} className="sp-option-media" aria-label={catTitle}>
                      <img src={s.image} alt={catTitle} loading="lazy" decoding="async" />
                      <div className="sp-option-shade" />
                      <div className="sp-option-icon">
                        <Icon size={20} strokeWidth={1.8} />
                      </div>
                      {timelineSpec && (
                        <span className="sp-media-tag">
                          <Clock size={12} /> {timelineSpec}
                        </span>
                      )}
                    </Link>

                    {/* Card Body */}
                    <div className="sp-option-body">
                      <div className="sp-title-row">
                        <h2>
                          <Link to={`/services/${s.slug}`}>{catTitle}</Link>
                        </h2>
                      </div>

                      <p className="sp-option-tagline">{catDesc}</p>

                      <ServiceOptions options={s.options} />
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Turnkey Philosophy Spotlight Section */}
      <section className="sp-spotlight-section">
        <div className="container">
          <div className="sp-spotlight-grid">
            <div className="sp-spotlight-content">
              <h2>{isBn ? 'টার্নকি সেবায় যা পাবেন' : 'What turnkey delivery includes'}</h2>
              <div className="sp-spotlight-perks">
                <div className="sp-perk-item">
                  <CheckCircle2 size={18} className="sp-perk-icon" />
                  <div>
                    <strong>{isBn ? 'শুরু থেকে হস্তান্তর পর্যন্ত একজন প্রজেক্ট ম্যানেজার' : 'One project manager from survey to handover'}</strong>
                  </div>
                </div>
                <div className="sp-perk-item">
                  <CheckCircle2 size={18} className="sp-perk-icon" />
                  <div>
                    <strong>{isBn ? 'কাজ শুরুর আগে উপকরণ ও খরচের লিখিত হিসাব' : 'An itemized materials budget before work starts'}</strong>
                  </div>
                </div>
                <div className="sp-perk-item">
                  <CheckCircle2 size={18} className="sp-perk-icon" />
                  <div>
                    <strong>{isBn ? 'কাঠ, কাচ ও বৈদ্যুতিক কাজে নিজস্ব কারিগর' : 'In-house carpenters, glaziers and electricians'}</strong>
                  </div>
                </div>
              </div>

              <div className="sp-spotlight-btns">
                <Link to="/contact" className="pill-btn dark">
                  {isBn ? 'ফ্রি পরামর্শ নিন' : 'Book Free Consultation'} <ArrowRight size={15} />
                </Link>
                <Link to="/cost-estimator" className="pill-btn">
                  <Calculator size={15} /> {isBn ? 'খরচ হিসাব করুন' : 'Calculate Budget'}
                </Link>
              </div>
            </div>

            <div className="sp-spotlight-visual">
              <div className="sp-visual-card clay">
                <img
                  src="/portfolio/residential/living-walnut-travertine-hall.webp"
                  alt="Turnkey Interior Execution by Brown's Interior"
                  loading="lazy" decoding="async"
                />
                <div className="sp-visual-badge">
                  <div><strong>{isBn ? '১০+ বছরের অভিজ্ঞতা' : '10+ years of experience'}</strong>
                    <span>{isBn ? '২৫০+ সম্পন্ন প্রজেক্ট' : '250+ projects delivered'}</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section cream sp-process-section">
        <div className="container">
          <SectionHead title={isBn ? 'কাজের' : 'Project'} script={isBn ? 'ধাপ' : 'roadmap'} />
          <ol className="sp-roadmap">
            {workflow.map((step, i) => (
              <li key={step.title}>
                <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <h3>{isBn ? step.bn : step.title}</h3>
                <p>{isBn ? step.bnDetail : step.detail}</p>
              </li>
            ))}
          </ol>
          <div className="center mt-3">
            <Link to="/process" className="pill-btn outline">{isBn ? 'পুরো সময়সূচি' : 'Full project timeline'}</Link>
          </div>
        </div>
      </section>

      <section className="sp-banner">
        <div className="container sp-banner-inner">
          <h2>{isBn ? 'আপনার প্রজেক্ট নিয়ে কথা বলুন' : 'Discuss your project'}</h2>
          <div className="sp-banner-btns">
            <Link to="/cost-estimator" className="pill-btn outline" id="services-calc-cta">
              <Calculator size={16} /> {isBn ? 'খরচ হিসাব করুন' : 'Estimate cost'}
            </Link>
            <Link to="/contact" className="pill-btn" id="services-contact-cta">
              <Phone size={16} /> {isBn ? 'ফ্রি পরামর্শ নিন' : 'Free consultation'}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
