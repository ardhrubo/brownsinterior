# Brown’s Interior website copy and layout audit

22 November 2026

The biggest source of clutter was repetition between a preview and the detail page it led to. On the mobile homepage, visitors saw 29 sub-service links, three full team profiles and article excerpts before choosing what interested them. The redesign keeps all 11 homepage sections in their original order. The English homepage now presents **419 words on mobile, down from 752**, with more information available inside the relevant cards.

The original English and Bangla homepage hero text, photographs, typography, buttons and slideshow are preserved. English section titles below the hero now use **ALL CAPS**. Bangla titles retain their natural lettering.

## Measured results

| Area | Before | After | Reduction |
| --- | ---: | ---: | ---: |
| Homepage, English mobile | 752 | 419 | 44% |
| Homepage, English desktop | 793 | 460 | 42% |
| Homepage, Bangla mobile | 918 | 441 | 52% |
| Services directory, English mobile | 488 | 221 | 55% |
| Process page, English mobile | 328 | 151 | 54% |
| Cost estimator, English mobile | 356 | 232 | 35% |

Each figure counts text in the page’s content sections with disclosures closed. Navigation and the footer are excluded. Counts include numbers and action labels. Carousel content can vary, and the browser’s text count can include words beyond the visible lines of a shortened excerpt.

## Homepage findings and fixes

**Services had the greatest concentration of repeated links.** The original interior design card showed a category number, an icon, a category title, three sub-service chips and “Explore (3).” Its revised layout keeps the full photograph, a linked category name and a “Service options (3)” control. Opening it reveals the three direct links. At 390 pixels wide, the first card fell from **395 to 316 pixels high**. Across the grid, initial text fell from **145 to 46 words**.

![The original and revised mobile interior design card. The revised card keeps the photograph and groups its individual service links under one expandable label.](mobile-card.webp)

| Section | Why it felt crowded | Applied design |
| --- | --- | --- |
| Hero and statistics | The opening screen sets the site’s existing identity. The statistics already have short labels. | Both retain their original presentation. |
| Studio | The introduction and checklist repeated the founder, reach and disciplines. | One paragraph identifies the founder and geographic reach. A compact checklist covers architecture, structural consultancy, budgets and construction. The photograph keeps its experience badge. |
| Selected projects | Number badges and a repeated “View” label competed with each caption. | The caption prioritizes the project name, location, category and area. The whole card links to the project. |
| Room comparison | “Craftsmanship & Execution,” “From Raw Space to Living Art,” “Material Finishes” and “Key Details” introduced one interaction. | “A LIVING ROOM BEFORE AND AFTER” identifies the comparison. “MATERIALS AND FINISHES” identifies the specifications beside it. |
| Design process | Each step showed a phase, a title and a description before a link to the full process. | Six numbered step names provide the overview. The detailed route provides timing, activities and FAQs. |
| Team | Credentials and responsibilities made three preview cards read like directory entries. | Portraits, names, roles and profile links stay visible. “Profile details” opens each person’s qualifications and responsibilities in place. “Meet the full team” jumps to the directory. |
| Client reviews | Two headings introduced the same set of quotations. | One section title leads into the client’s words, attribution and slider controls. |
| Consultation | The heading, studio panel and explanatory paragraph each invited contact. | A consultation heading introduces the form. “UTTARA STUDIO” identifies the telephone, WhatsApp, email, address and hours alongside it. |
| Featured articles | Long titles, excerpts and “Read Article” repeated inside each linked card. | The three selected articles show their full titles and reading metadata. The journal listing provides excerpts. |

## Directory and detail pages

**The process page needed two distinct jobs for its two sections.** The first previously rendered the same six stages described again in the timeline. It now provides six jump links. Visitors can go directly to materials and costing, for example, while the second section explains what happens and when. The questions below the timeline expand individually.

![Mobile process overview showing the uppercase heading and six links, arranged in two columns.](mobile-process.webp)

| Page | Finding | Applied design |
| --- | --- | --- |
| Services | Metrics, filters, card labels and sub-service chips competed for attention. The delivery explanation and roadmap repeated the schedule in prose. | A short facts row introduces seven categories and 29 services. Category cards show a summary and expandable options. The turnkey section explains staffing and costing. The four-stage roadmap and booking banner both remain. |
| Service details | Section labels, dense approach paragraphs and related-service overlays delayed scanning. | The overview leads with one paragraph. “More about our approach” opens the rest. Scope, standards, lookbook, FAQs and related services keep their own sections. |
| About | The studio, mission and commitment panels repeated general quality claims. | The mission now describes planning rooms around their users. The commitment explains agreeing drawings, materials and costs before work begins. The founder’s message, qualifications and directory remain available. |
| Projects | Listing cards repeated navigation labels. On the Gulshan penthouse page, technical notes pushed the gallery below several paragraphs and lists. | Cards lead with project facts. The detail page keeps its overview visible, with the brief, solution, materials and delivery notes together under “Design brief, materials and construction.” |
| Journal and articles | The sampled article repeated recommendations in the sidebar and listed every other article at the end. Its bottom reading section contained 509 words. | The sidebar offers two title links. The bottom section shows three cards, prioritizing the same category, plus “All articles.” It now contains 52 words in the sample. The full journal and article body remain available. |
| Cost estimator | Selection badges repeated the form choices, and all pricing FAQs were open. | The controls and estimate carry the selection information. The support strip keeps four short service facts. Each pricing answer opens on demand. The contact form also displays the space type transferred with the estimate. |
| Testimonials, careers and contact | Supporting copy sometimes repeated the action a visitor was already taking. | Testimonials retains its rating strip, individual quotations and attributions. Careers keeps its culture, vacancies and application sections, with a shorter required-field instruction. Contact keeps its studio panel and inquiry form. |
| Shared footer | A paragraph repeated the two actions, followed by a second studio introduction. | “PLAN YOUR PROJECT” introduces the estimate and booking links. A single line describes the studio. The English footer fell from 103 to 68 words, including navigation and contact details. |

## Verification

The before-and-after review covered **14 public URLs** in Chrome at **1440 × 900** in English and **390 × 844** in English and Bangla. The sample included all ten main public destinations and four detail pages covering a service category, a residential service, the Gulshan penthouse and a long-form article. Every sampled page retained its original section count. All 42 final route and viewport combinations rendered without page-level JavaScript errors or horizontal page overflow.

Production browser checks exercised the homepage service and team disclosures, all 29 directory links, category filtering, the six process anchors, keyboard-operated disclosures, project notes, related reading and the calculator-to-contact handoff. Additional width checks covered 320 and 768 pixels. The production build generated **68 static routes** and a **67-URL sitemap**. Lint exited successfully with existing warnings.
