import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Plus,
  X,
} from 'lucide-react';
import { projectsData } from '../data/projectsData';
import { projectCaseStudies } from '../data/projectCaseStudies';
import { findServiceOrOption } from '../data/servicesData';
import SEO from './SEO';
import { SITE_URL } from '../lib/site-url';
import NotFound from './NotFound';
import './ProjectDetail.css';

function ProjectDetailView({ project }) {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const study = projectCaseStudies[project.id] || null;
  const gallery = project.gallery?.length ? project.gallery : [project.image];
  const heroIsFirstInGallery = gallery[0] === project.image;
  const secondaryGallery = heroIsFirstInGallery
    ? gallery.slice(1).map((src, i) => ({ src, lightboxIdx: i + 1 }))
    : gallery.map((src, i) => ({ src, lightboxIdx: i }));
  const isOddSecondary = secondaryGallery.length % 2 === 1 && secondaryGallery.length > 1;

  const relatedServices = (study?.relatedServiceSlugs || [])
    .map((s) => findServiceOrOption(s)?.data)
    .filter(Boolean);
  const otherProjects = projectsData.filter((p) => p.id !== project.id).slice(0, 3);

  const projectImg = project.coverImage || project.image || '/og-image.jpg';
  const projectTitle = study?.seoTitle || `${project.title} — ${project.location}`;
  const projectDesc = study?.seoDescription || project.description;
  const timelineShort = study?.timeline ? study.timeline.split('(')[0].trim() : project.year;

  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') setLightboxIndex((prev) => (prev + 1) % gallery.length);
      if (e.key === 'ArrowLeft') setLightboxIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, gallery.length]);

  const projectSchemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: project.title,
      description: projectDesc,
      image: projectImg.startsWith('http') ? projectImg : `${SITE_URL}${projectImg}`,
      url: `${SITE_URL}/project/${project.id}`,
      creator: { '@id': `${SITE_URL}/#organization` },
      locationCreated: project.location ? { '@type': 'Place', name: project.location } : undefined,
      dateCreated: project.year,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Projects', item: `${SITE_URL}/projects` },
        { '@type': 'ListItem', position: 3, name: project.title, item: `${SITE_URL}/project/${project.id}` },
      ],
    },
  ];

  const getCaption = (idx) =>
    study?.galleryCaptions?.[idx] || `${project.title} — View ${idx + 1}`;

  return (
    <main className="pd-main">
      <SEO
        title={projectTitle}
        description={projectDesc}
        canonicalPath={`/project/${project.id}`}
        image={projectImg}
        schema={projectSchemas}
      />

      {/* Minimal Editorial Header */}
      <header className="pd-head">
        <div className="container">
          <Link to="/projects" className="pd-back">
            <ArrowLeft size={14} /> Projects
          </Link>

          <motion.div
            className="pd-header-row"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="pd-title">{project.title}</h1>
            <p className="pd-eyebrow-meta">
              {project.category} · {project.year}
            </p>
          </motion.div>
        </div>
      </header>

      {/* Unobstructed Hero Photo */}
      <section className="pd-hero-section">
        <div className="container">
          <motion.button
            type="button"
            className="pd-hero-frame"
            onClick={() => setLightboxIndex(0)}
            aria-label={`Open full-screen photo of ${project.title}`}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
          >
            <img
              src={project.image}
              alt={`${project.title} — ${project.category} in ${project.location}`}
            />
          </motion.button>
        </div>
      </section>

      {/* Airy Editorial Intro & Hairline Facts */}
      <section className="pd-intro-section">
        <div className="container">
          <div className="pd-intro-grid">
            <p className="pd-lead">{project.description}</p>

            <dl className="pd-facts">
              <div className="pd-fact-row">
                <dt>Client</dt>
                <dd>{project.client || 'Private Client'}</dd>
              </div>
              <div className="pd-fact-row">
                <dt>Location</dt>
                <dd>{project.location || 'Dhaka'}</dd>
              </div>
              {project.area && (
                <div className="pd-fact-row">
                  <dt>Area</dt>
                  <dd>{project.area}</dd>
                </div>
              )}
              <div className="pd-fact-row">
                <dt>{study?.timeline ? 'Timeline' : 'Year'}</dt>
                <dd>{timelineShort}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Uncluttered Visual Gallery */}
      {secondaryGallery.length > 0 && (
        <section className="pd-gallery-section" aria-label="Project gallery">
          <div className="container">
            <div className="pd-gallery-grid">
              {secondaryGallery.map(({ src, lightboxIdx }, idx) => (
                <button
                  key={`${src}-${lightboxIdx}`}
                  type="button"
                  className={`pd-gallery-item ${isOddSecondary && idx === 0 ? 'is-wide' : ''}`}
                  onClick={() => setLightboxIndex(lightboxIdx)}
                  aria-label={`View photo ${lightboxIdx + 1}: ${getCaption(lightboxIdx)}`}
                >
                  <img src={src} alt={getCaption(lightboxIdx)} loading="lazy" decoding="async" />
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Single Collapsed Specifications & Notes Drawer */}
      {study && (
        <section className="pd-notes-section">
          <div className="container">
            <details className="pd-drawer">
              <summary>
                <span>Project specifications &amp; design notes</span>
                <Plus size={18} className="pd-drawer-icon" aria-hidden="true" />
              </summary>

              <div className="pd-drawer-body">
                {study.brief && (
                  <div className="pd-drawer-block">
                    <h3 className="pd-drawer-label">The Brief</h3>
                    <p>{study.brief}</p>
                  </div>
                )}

                {study.solution && (
                  <div className="pd-drawer-block">
                    <h3 className="pd-drawer-label">Execution</h3>
                    <p>{study.solution}</p>
                  </div>
                )}

                {(study.materials?.length > 0 || study.highlights?.length > 0) && (
                  <div className="pd-drawer-cols">
                    {study.materials?.length > 0 && (
                      <div>
                        <h3 className="pd-drawer-label">Materials</h3>
                        <ul className="pd-drawer-list">
                          {study.materials.map((mat) => (
                            <li key={mat}>
                              <Check size={14} aria-hidden="true" />
                              <span>{mat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {study.highlights?.length > 0 && (
                      <div>
                        <h3 className="pd-drawer-label">Highlights</h3>
                        <ul className="pd-drawer-list">
                          {study.highlights.map((hl) => (
                            <li key={hl}>
                              <Check size={14} aria-hidden="true" />
                              <span>{hl}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}

                {relatedServices.length > 0 && (
                  <div>
                    <h3 className="pd-drawer-label">Services</h3>
                    <div className="pd-service-links">
                      {relatedServices.map((srv) => (
                        <Link key={srv.slug} to={`/services/${srv.slug}`} className="pd-service-link">
                          {srv.title} <ArrowUpRight size={13} aria-hidden="true" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </details>
          </div>
        </section>
      )}

      {/* Quiet Consultation Strip & Related Projects */}
      <section className="pd-footer-section">
        <div className="container">
          <div className="pd-cta-strip">
            <h2 className="pd-section-title">Planning a similar space?</h2>
            <div className="pd-cta-actions">
              <Link to="/contact" className="pill-btn">
                Book Consultation
              </Link>
              <Link to="/cost-estimator" className="pd-text-link">
                Estimate Cost <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          <div className="pd-related-head">
            <h2 className="pd-section-title">More Projects</h2>
          </div>

          <div className="pd-related-grid">
            {otherProjects.map((other) => (
              <Link key={other.id} to={`/project/${other.id}`} className="pd-related-card">
                <img
                  src={other.image}
                  alt={`${other.title} in ${other.location}`}
                  loading="lazy"
                  decoding="async"
                />
                <div className="pd-related-overlay">
                  <div>
                    <h3>{other.title}</h3>
                    {other.location && <span className="pd-related-loc">{other.location}</span>}
                  </div>
                  <span className="pd-related-arrow" aria-hidden="true">
                    <ArrowUpRight size={16} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Fullscreen Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="pd-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Project gallery lightbox"
          onClick={() => setLightboxIndex(null)}
        >
          <span className="pd-lightbox-counter">
            {lightboxIndex + 1} / {gallery.length}
          </span>
          <button
            type="button"
            className="pd-lightbox-close"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close gallery"
          >
            <X size={20} />
          </button>

          <div className="pd-lightbox-stage" onClick={(e) => e.stopPropagation()}>
            {gallery.length > 1 && (
              <button
                type="button"
                className="pd-lightbox-nav prev"
                onClick={() => setLightboxIndex((prev) => (prev - 1 + gallery.length) % gallery.length)}
                aria-label="Previous photo"
              >
                <ChevronLeft size={22} />
              </button>
            )}
            <img
              src={gallery[lightboxIndex]}
              alt={getCaption(lightboxIndex)}
              className="pd-lightbox-img"
            />
            {gallery.length > 1 && (
              <button
                type="button"
                className="pd-lightbox-nav next"
                onClick={() => setLightboxIndex((prev) => (prev + 1) % gallery.length)}
                aria-label="Next photo"
              >
                <ChevronRight size={22} />
              </button>
            )}
          </div>

          <p className="pd-lightbox-caption" onClick={(e) => e.stopPropagation()}>
            {getCaption(lightboxIndex)}
          </p>
        </div>
      )}
    </main>
  );
}

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projectsData.find((p) => p.id === parseInt(id, 10));

  if (!project) {
    return <NotFound message="We could not find the interior project you requested." />;
  }

  return <ProjectDetailView key={project.id} project={project} />;
}
