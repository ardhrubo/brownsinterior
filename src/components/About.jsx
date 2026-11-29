import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Quote,
  Award,
  GraduationCap,
  Building2,
  BadgeCheck,
  MessageCircle,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import './About.css';

export default function About({ full = false }) {
  const { isBn } = useLanguage();

  return (
    <section id="about" className={`about-section ${full ? 'about-full' : 'about-compact'} ${isBn ? 'is-bn' : ''}`}>
      <div className="container">
        {/* Main Studio Section */}
        <div className="about-grid">
          <motion.div
            className="about-image-container"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
          >
            <div className="about-image-wrapper">
              <img
                src="/portfolio/residential/living-marble-luxury-hall.webp"
                alt="About Brown's Interior Studio"
                loading="lazy"
                decoding="async"
              />
              <div className="experience-badge">
                <span className="years">{isBn ? '১০+' : '10+'}</span>
                <span className="text">{isBn ? 'বছরের অভিজ্ঞতা' : 'Years in practice'}</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="about-content"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <h2 className="sec-title about-title">{isBn ? 'আমাদের স্টুডিও' : 'The studio'}</h2>
            <p className="about-description">
              {isBn ? (
                <>প্রকৌশলী <strong>আসলাম শেখ</strong> ঢাকার এই স্টুডিওর নেতৃত্ব দেন। আমরা সারা বাংলাদেশে নকশা ও নির্মাণের কাজ করি এবং বিদেশের প্রজেক্টের জন্যও নকশা তৈরি করি।</>
              ) : (
                <><strong>Engr. Aslam Sheikh</strong> leads our Dhaka studio. We design and build across Bangladesh and offer architectural and interior design worldwide.</>
              )}
            </p>

            {!full && (
              <ul className="about-quick-list">
                <li><CheckCircle2 size={16} /> {isBn ? 'স্থাপত্য ও ইন্টেরিয়র' : 'Architecture and interiors'}</li>
                <li><CheckCircle2 size={16} /> {isBn ? 'কাঠামোগত পরামর্শ' : 'Structural consultancy'}</li>
                <li><CheckCircle2 size={16} /> {isBn ? 'খাতভিত্তিক বাজেট' : 'Itemized budgets'}</li>
                <li><CheckCircle2 size={16} /> {isBn ? 'টার্নকি নির্মাণ' : 'Turnkey construction'}</li>
              </ul>
            )}

            {full && (
              <p className="about-description">
                {isBn
                  ? 'আমাদের নিজস্ব টিম 3D ডিজাইন, স্বচ্ছ BOQ বাজেট, Structural পরামর্শ, কাস্টম ফার্নিচার ও কমপ্লিট Turnkey কাজ এক ছাদের নিচে সম্পন্ন করে।'
                  : 'Our architects and engineers prepare 3D views and an itemized budget before our workshop begins fabrication.'}
              </p>
            )}

            {!full && (
              <div className="about-cta-row">
                <Link to="/about" className="pill-btn outline" id="about-discover-more">
                  {isBn ? 'আমাদের সম্পর্কে জানুন' : 'About Us'} <ArrowRight size={15} />
                </Link>
              </div>
            )}
          </motion.div>
        </div>

        {full && (
          <>
            {/* Executive Founder Spotlight & Personal Message */}
            <motion.div
              className="about-founder-spotlight clay"
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6 }}
            >
              <div className="founder-spotlight-photo-wrap">
                <div className="founder-spotlight-card">
                  <div className="founder-photo-frame">
                    <img
                      src="/team/engr-aslam-sheikh.webp"
                      alt="Engr. Aslam Sheikh - Founder & Principal Designer"
                      className="founder-portrait-img"
                      loading="lazy" decoding="async"
                    />
                  </div>
                  <div className="founder-photo-caption">
                    <div className="founder-caption-item">
                      <span className="caption-num">10+</span>
                      <span className="caption-lbl">Years Exp.</span>
                    </div>
                    <div className="founder-caption-sep" />
                    <div className="founder-caption-item">
                      <span className="caption-num">250+</span>
                      <span className="caption-lbl">Projects</span>
                    </div>
                    <div className="founder-caption-sep" />
                    <div className="founder-caption-item">
                      <span className="caption-num">IEB</span>
                      <span className="caption-lbl">Certified</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="founder-spotlight-content">
                <div className="founder-eyebrow-row">
                  <span className="sec-eyebrow">{isBn ? 'প্রতিষ্ঠাতার বার্তা' : 'Message From The Founder'}</span>
                </div>
                <h3 className="founder-spotlight-title">Engr. Aslam Sheikh</h3>
                <p className="founder-spotlight-subtitle">
                  Founder &amp; Principal Designer · Structural Consultant
                </p>

                <div className="founder-message-box">
                  <Quote className="founder-message-quote-icon" size={28} />
                  <p className="founder-message-p">
                    {isBn
                      ? '“আমি বিশ্বাস করি একটি সুন্দর Interior শুধু দেখতে ভালো হওয়াতেই সীমাবদ্ধ নয়, বরং তা হতে হবে আরামদায়ক, কার্যকর এবং দীর্ঘস্থায়ী। প্রতিটি ক্লায়েন্টের রুচি ও প্রয়োজন অনুযায়ী দৈনন্দিন জীবনকে সহজ ও সুন্দর করাই আমাদের লক্ষ্য।”'
                      : '“I believe a beautiful interior is not just about looks, but also about comfort, functionality, and quality. My goal is to create spaces that reflect each client’s taste and make everyday living better.”'}
                  </p>
                  <p className="founder-message-p">
                    {isBn
                      ? '“Interior Design-এর পাশাপাশি আমরা বিল্ডিংয়ের আর্কিটেকচারাল নকশা ও বাইরের সৌন্দর্যের ওপরও সমান গুরুত্ব দিই। সঠিক Structural Planning ও Civil Engineering-এর মাধ্যমে নিরাপদ ও টেকসই ভবন গড়ে তোলাই আমাদের অঙ্গীকার।”'
                      : '“Along with interior design, I also focus on building design and exterior aesthetics. With proper structural planning and engineering, I aim to create buildings that are safe, functional, and built to last.”'}
                  </p>
                </div>

                <div className="founder-credentials-section">
                  <h4 className="founder-credentials-heading">
                    <Award size={18} />
                    <span>Credentials &amp; Professional Affiliations</span>
                  </h4>
                  <div className="founder-credentials-list">
                    <div className="founder-credential-item">
                      <div className="credential-icon-wrap">
                        <GraduationCap size={18} />
                      </div>
                      <div className="credential-details">
                        <strong className="credential-title">Dip. Architecture &amp; Interior Design</strong>
                        <span className="credential-institution">School of Architecture (NPI)</span>
                      </div>
                    </div>
                    <div className="founder-credential-item">
                      <div className="credential-icon-wrap">
                        <Building2 size={18} />
                      </div>
                      <div className="credential-details">
                        <strong className="credential-title">B.Sc. in Civil Engineering</strong>
                        <span className="credential-institution">International University of Business Agriculture and Technology (IUBAT)</span>
                      </div>
                    </div>
                    <div className="founder-credential-item">
                      <div className="credential-icon-wrap">
                        <BadgeCheck size={18} />
                      </div>
                      <div className="credential-details">
                        <strong className="credential-title">IEB Membership No: A29734</strong>
                        <span className="credential-institution">The Institution of Engineers, Bangladesh (IEB)</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="founder-spotlight-actions">
                  <a
                    href="https://wa.me/8801768436319?text=Hello%20Engr.%20Aslam%2C%20I%20am%20visiting%20your%20website%20and%20would%20like%20to%20discuss%20an%20interior%20design%20project."
                    target="_blank"
                    rel="noreferrer"
                    className="pill-btn dark"
                  >
                    <MessageCircle size={16} />
                    <span>Consult Directly on WhatsApp</span>
                    <ArrowRight size={15} />
                  </a>
                  <a
                    href="tel:+8801768436319"
                    className="pill-btn outline"
                  >
                    <span>Direct Line: +880 1768-436319</span>
                  </a>
                </div>
              </div>
            </motion.div>

            <div className="about-values">
              <div className="value-card">
                <h3>{isBn ? 'আমাদের লক্ষ্য' : 'Our mission'}</h3>
                <p>{isBn ? 'দৈনন্দিন ব্যবহারের কথা ভেবে প্রতিটি ঘরের নকশা করি।' : 'Plan each room around the people who use it.'}</p>
              </div>
              <div className="value-card dark">
                <h3>{isBn ? 'আমাদের অঙ্গীকার' : 'Our commitment'}</h3>
                <p>{isBn ? 'কাজ শুরুর আগেই নকশা, উপকরণ ও খরচ আপনার সঙ্গে ঠিক করি।' : 'Agree the drawings, materials and costs with you before work begins.'}</p>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
