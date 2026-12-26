import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MapPin, Phone, Mail, Clock, CheckCircle2, Send, Loader2, Calculator, AlertCircle
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { SectionHead } from './HomeSections';
import SEO from './SEO';
import { servicesData } from '../data/servicesData';
import { getWhatsAppUrl, STUDIO_ADDRESS, STUDIO_MAPS_URL } from '../data/siteData';
import { submitInquiry, NOTIFICATION_EMAIL } from '../lib/supabase';
import { useLanguage } from '../context/LanguageContext';
import './Contact.css';

const StudioMap = React.lazy(() => import('./StudioMap'));

const initialForm = {
  name: '',
  email: '',
  phone: '',
  service_category: 'Interior Design',
  sub_service: '',
  location: '',
  area_sqft: '',
  estimated_budget: '',
  message: '',
};

export default function Contact({ showHero = true, cream = false }) {
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [submittedResult, setSubmittedResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const { isBn } = useLanguage();

  // Pre-fill form if user came from a Service Page or the Cost Calculator
  useEffect(() => {
    const catParam = searchParams.get('category');
    const subParam = searchParams.get('service');
    const areaParam = searchParams.get('area');
    const budgetParam = searchParams.get('budget');

    if (catParam || subParam || areaParam || budgetParam) {
      setForm((prev) => ({
        ...prev,
        service_category: catParam || prev.service_category,
        sub_service: subParam || prev.sub_service,
        area_sqft: areaParam || prev.area_sqft,
        estimated_budget: budgetParam || prev.estimated_budget,
      }));
    }
  }, [searchParams]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg('');

    try {
      const res = await submitInquiry({
        ...form,
        source: searchParams.get('budget') ? 'cost_calculator_quote' : 'website_contact_form',
      });
      setSubmittedResult(res);
      setForm(initialForm);
    } catch (err) {
      setErrorMsg(
        err.message ||
          (isBn
            ? 'এই মুহূর্তে অনুরোধ পাঠানো যাচ্ছে না। অনুগ্রহ করে আবার চেষ্টা করুন।'
            : 'Unable to send your request right now. Please try again.')
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {showHero && (
        <SEO
          title="Contact Us & Book Free Consultation in Dhaka"
          description="Contact Brown's Interiors in Uttara, Dhaka (+880 1768-436319). Book a free site visit, design consultation, or itemized BOQ for your project."
          canonicalPath="/contact"
        />
      )}

      {showHero && (
        <section className="section page-head-section">
          <div className="container">
            <SectionHead
              eyebrow={isBn ? 'যোগাযোগ' : 'Get In Touch'}
              title={isBn ? 'ফ্রি পরামর্শ' : 'Book a'}
              script={isBn ? 'বুক করুন' : 'Consultation'}
              as="h1"
              sub={
                isBn
                  ? 'স্বচ্ছ বাজেট (BOQ) এবং দক্ষ টিমের মাধ্যমে আপনার স্বপ্নের বাসা বা অফিস সাজাতে আমাদের সাথে কথা বলুন।'
                  : "Let's plan, design, and build your space with transparent costing and turnkey execution."
              }
            />
          </div>
        </section>
      )}

      <section className={`contact-page-section ${!showHero && cream ? 'cream' : ''}`} id="contact">
        <div className="container">
          {!showHero && (
            <SectionHead
              title={isBn ? 'ফ্রি পরামর্শ' : 'Book a free'}
              script={isBn ? 'বুক করুন' : 'consultation'}
              as="h2"
            />
          )}

          <div className="contact-wrapper">
            {/* Left / Top: Compact Studio Info */}
            <motion.div
              className="contact-info-panel"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="contact-info-head">
                <h3>{isBn ? 'উত্তরা স্টুডিও' : 'Uttara studio'}</h3>
              </div>

              <div className="info-items">
                <a href="tel:+8801768436319" className="info-item highlight-call">
                  <div className="info-icon"><Phone size={18} /></div>
                  <div>
                    <h4>Direct Call</h4>
                    <p>+88 01768-436319</p>
                  </div>
                </a>

                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="info-item highlight-wa"
                >
                  <div className="contact-lead-avatar-wrap">
                    <div className="contact-lead-avatar-crop">
                      <img
                        src="/team/engr-aslam-sheikh.webp"
                        alt="Engr. Aslam Sheikh"
                        className="contact-lead-avatar-img"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="contact-lead-wa-badge"><FaWhatsapp size={10} /></div>
                  </div>
                  <div>
                    <h4>Instant WhatsApp</h4>
                    <p>Chat with Engr. Aslam</p>
                  </div>
                </a>

                <a href={`mailto:${NOTIFICATION_EMAIL}`} className="info-item">
                  <div className="info-icon"><Mail size={18} /></div>
                  <div>
                    <h4>Email</h4>
                    <p>{NOTIFICATION_EMAIL}</p>
                  </div>
                </a>

                <a
                  href={STUDIO_MAPS_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="info-item"
                >
                  <div className="info-icon"><MapPin size={18} /></div>
                  <div>
                    <h4>Studio</h4>
                    <p>{STUDIO_ADDRESS}</p>
                  </div>
                </a>

                <div className="info-item">
                  <div className="info-icon"><Clock size={18} /></div>
                  <div>
                    <h4>Hours</h4>
                    <p>Sat – Thu · 9 AM – 7 PM</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right / Bottom: Minimal Form or Clean Feedback */}
            <motion.div
              className="contact-form-panel"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              {submittedResult ? (
                <motion.div
                  className="contact-success-minimal"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35 }}
                >
                  <div className="contact-success-badge">
                    <CheckCircle2 size={32} strokeWidth={1.8} />
                  </div>
                  <h3>Thank You, {submittedResult.record.name}!</h3>
                  <p>
                    We've received your consultation request for{' '}
                    <strong>{submittedResult.record.service_category}</strong>. Our design team will reach out to you shortly via phone or WhatsApp.
                  </p>

                  <div className="contact-success-actions">
                    <a
                      href={`https://wa.me/8801768436319?text=${encodeURIComponent(
                        `Hello Brown's Interior! I just requested a consultation for ${submittedResult.record.service_category}.`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="pill-btn"
                    >
                      <Phone size={15} /> Chat on WhatsApp
                    </a>
                    <button
                      type="button"
                      className="pill-btn outline"
                      onClick={() => setSubmittedResult(null)}
                    >
                      Send Another Request
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="quote-form">
                  {form.estimated_budget && (
                    <div className="contact-prefill-banner">
                      <Calculator size={15} />
                      <span>
                        Estimated Budget: <strong>{form.estimated_budget}</strong>
                        {form.area_sqft ? ` · ${form.area_sqft} sq ft` : ''}
                      </span>
                    </div>
                  )}

                  {errorMsg && (
                    <div className="contact-error-banner">
                      <AlertCircle size={16} />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="inq-name">Full Name *</label>
                      <input
                        id="inq-name"
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="Your name"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="inq-phone">Phone / WhatsApp *</label>
                      <input
                        id="inq-phone"
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        required
                        placeholder="+880 17..."
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="inq-category">Service Type *</label>
                      <select
                        id="inq-category"
                        name="service_category"
                        value={form.service_category}
                        onChange={handleChange}
                        required
                      >
                        {form.service_category && !servicesData.some((s) => s.title === form.service_category) && (
                          <option value={form.service_category}>{form.service_category}</option>
                        )}
                        {servicesData.map((s) => (
                          <option key={s.slug} value={s.title}>
                            {s.shortTitle || s.title}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="form-group">
                      <label htmlFor="inq-location">Location</label>
                      <input
                        id="inq-location"
                        type="text"
                        name="location"
                        value={form.location}
                        onChange={handleChange}
                        placeholder="e.g. Gulshan, Banani, Dhanmondi"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="inq-message">Project Note</label>
                    <textarea
                      id="inq-message"
                      name="message"
                      rows="3"
                      value={form.message}
                      onChange={handleChange}
                      placeholder={
                        isBn
                          ? 'আপনার ফ্ল্যাট বা অফিসের আয়তন এবং সুবিধাজনক কথা বলার সময় লিখুন...'
                          : 'Tell us briefly about your space or preferred time for a call...'
                      }
                    />
                  </div>

                  <button type="submit" className="submit-btn" disabled={submitting}>
                    {submitting ? (
                      <>
                        <Loader2 size={17} className="spin-icon" /> Sending...
                      </>
                    ) : (
                      <>
                        <Send size={15} /> {isBn ? 'ফ্রি পরামর্শ বুক করুন' : 'Book Free Consultation'}
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {showHero && (
        <section className="contact-map-section" aria-labelledby="studio-map-heading">
          <div className="container">
            <React.Suspense fallback={<div className="studio-map-skeleton" />}>
              <StudioMap />
            </React.Suspense>
          </div>
        </section>
      )}
    </>
  );
}
