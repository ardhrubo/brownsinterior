import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { projectsData } from '../data/projectsData';
import { SectionHead } from './HomeSections';
import { useLanguage, projectCategoryBn } from '../context/LanguageContext';
import SEO from './SEO';
import './HomeSections.css';
import './Portfolio.css';

export default function ProjectsPage() {
  const cats = ['All', ...new Set(projectsData.map((p) => p.category))];
  const [cat, setCat] = useState('All');
  const { isBn } = useLanguage();
  const list = projectsData.filter((p) => cat === 'All' || p.category === cat);

  return (
    <main style={{ minHeight: '100vh' }}>
      <SEO
        title="Completed Interior Projects Portfolio in Dhaka"
        description="Browse completed luxury apartments, duplexes, corporate offices, villas, and exhibition booths in Gulshan, Banani, Dhanmondi, and Uttara, Dhaka."
        canonicalPath="/projects"
      />
      <section className="section page-head-section">
        <div className="container">
          <SectionHead
            eyebrow={isBn ? 'পোর্টফোলিও' : 'Complete Portfolio'}
            title={isBn ? 'আমাদের' : 'Selected'}
            script={isBn ? 'প্রজেক্টসমূহ' : 'Works'}
            as="h1"
            sub={
              isBn
                ? 'ঢাকা ও সারা বাংলাদেশে আমাদের করা বাসা, ফ্ল্যাট, অফিস, বিল্ডিং ও এক্সিবিশন বুথ প্রজেক্টগুলো দেখুন।'
                : 'Explore our portfolio of residential, commercial, architectural, and exhibition excellence across Dhaka.'
            }
          />
        </div>
      </section>

      <section className="section" style={{ paddingTop: '3.25rem' }}>
        <div className="container">
          <div className="proj-tabs">
            {cats.map((c) => (
              <button
                key={c}
                type="button"
                className={c === cat ? 'active' : ''}
                onClick={() => setCat(c)}
              >
                {isBn ? (projectCategoryBn[c] || c) : c}
              </button>
            ))}
          </div>

          <div className="proj-editorial-grid">
            {list.map((p, idx) => {
              const isFlagship = idx === 0 && cat === 'All';
              return (
                <motion.div
                  key={p.id}
                  className={`proj-editorial-item ${isFlagship ? 'is-flagship' : ''}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                >
                  <Link to={`/project/${p.id}`} className="proj-card">
                    <img src={p.image} alt={p.title} loading="lazy" decoding="async" />
                    <div className="proj-info">
                      <div className="proj-info-text">
                        <h3>{p.title}</h3>
                        {p.location && <span className="proj-loc">{p.location}</span>}
                      </div>
                      <span className="proj-explore-link" aria-hidden="true">
                        <ArrowUpRight size={17} />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
