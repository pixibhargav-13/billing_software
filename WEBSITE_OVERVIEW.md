# Acuentra — Website Overview

A page-by-page guide to the Acuentra website. Plain language — what each page says, who it's for, and what the visitor walks away with.

The site's content follows the **Integrated Consulting & BPO Business Blueprint**, with the original healthcare services kept as a second division.

---

## Brand at a glance

- **Name:** Acuentra
- **Positioning:** *Your outsourced business operations partner.* We help practices and small and medium-sized businesses simplify, streamline and scale their operations through consulting, process improvement and reliable outsourcing.
- **Two divisions:**
  - **Healthcare operations** — medical billing, revenue cycle management (RCM), virtual healthcare staffing.
  - **Business consulting & outsourcing (BPO)** — business consulting, finance & accounting, HR & payroll administration, back-office & administration, sales & marketing operations.
- **Audience:** Clinic owners and practice managers; SME founders, owners, CEOs, COOs, CFOs, and finance, HR or operations leads.
- **Look & feel:** Clean light theme, teal lead colour with a warm amber accent, rounded cards, generous whitespace.

---

## Site map

Top navigation: **Home · About Us · Healthcare ▾ · Business Services ▾ · Industries · Our Process · Contact**, plus a "Get a Quote" button. The two service menus are dropdowns on desktop (1280px and wider) and labelled groups in the mobile menu.

| Page | URL | Purpose |
|---|---|---|
| Home | `/` | Positioning, both divisions, why Acuentra, how we work |
| About Us | `/about` | Story, mission, vision, promise, values, people |
| Medical Billing | `/medical-biller` | Healthcare billing service |
| Revenue Cycle Management | `/revenue-cycle-management` | End-to-end RCM |
| Virtual Healthcare Staffing | `/virtual-staffing` | Remote healthcare staff |
| Business Consulting | `/business-consulting` | Blueprint Division A |
| Finance & Accounting | `/finance-accounting` | Blueprint Division B |
| HR & Payroll Administration | `/hr-payroll` | Blueprint Division C |
| Back-Office & Administration | `/back-office` | Blueprint Division D |
| Sales & Marketing Operations | `/sales-marketing-operations` | Blueprint Division E |
| Industries We Serve | `/industries` | Target industries and ideal-customer fit |
| Our Process | `/our-process` | 8-step engagement lifecycle, deliverables, pricing models |
| Security & Confidentiality | `/security` | Security baseline, agreements, privacy approach |
| Contact | `/contact` | Enquiry form and contact details |

The service list used by the menus, footer, home page and contact form lives in one place: `lib/services.ts`.

---

## Home

- **Hero** — "Simplify, streamline and scale your operations." Explains both divisions. Three commitments: 1-day response, SOP-led delivery, monthly performance reviews.
- **Industries & specialties ticker** — medical specialties plus the blueprint's target industries.
- **What we do** — "Two divisions. One team that integrates with yours." Three healthcare image cards, then five business-service cards.
- **Why Acuentra** — the blueprint's differentiators: integrated services, process-led delivery, flexible right-sized engagement, security & compliance first, works in your tools.
- **How we work** — Discover & assess → Design & transition → Execute, report & improve, with a link to Our Process.

## About Us

Story, mission ("help practices and growing businesses simplify, streamline and scale their operations"), vision ("the trusted outsourced operations partner — not just a supplier of individual tasks"), promise, six values, and how accounts are staffed. Specialist legal, tax and accounting work goes to qualified professionals.

## Healthcare pages (Medical Billing, RCM, Virtual Staffing)

Unchanged in structure. Performance figures (clean claim rate, denial rate, days in AR, collections lift) are presented as **targets** that are confirmed after baselining each practice, not as achieved results.

## Business service pages (shared template: `components/ServicePage.tsx`)

Each page has: a hero with an "At a glance" panel; a service overview; **Ways to engage** (pricing bases from the blueprint, with no prices published); tools we work in; any scope boundary; a six-card "What we handle" grid; the 4-step delivery process; and a call to action.

- **Business Consulting** — assessments and planning, process mapping, reengineering, SOPs, structure/roles/KPIs, research and outsourcing feasibility.
- **Finance & Accounting** — bookkeeping, AP, AR, reconciliations, expense and payroll admin, MIS. *Note:* statutory accounts, tax, audit and other regulated work are done by qualified, licensed professionals.
- **HR & Payroll Administration** — records, recruitment coordination, onboarding/offboarding, attendance and leave, payroll inputs, reporting and policies. *Note:* employment-law advice and statutory payroll filings stay with qualified advisers or the payroll provider.
- **Back-Office & Administration** — data entry, documents and records, email and calendar, virtual admin assistance, CRM upkeep, orders and reporting.
- **Sales & Marketing Operations** — lead data, CRM and pipeline, quotes and proposals, research, campaign operations (within marketing and privacy laws), scheduling and reporting.

## Industries We Serve

Healthcare practices, consulting and professional services, marketing and creative agencies, IT and software, trading/distribution/wholesale, e-commerce, real estate, recruitment, and other SMEs. Also a "who we work best with" list (roughly 5–100 people, recurring workloads, limited in-house capacity).

## Our Process

The blueprint's 8-step lifecycle (discovery → assessment → solution design → onboarding → transition → execution → quality assurance → reporting & improvement), the standard client deliverables, and the four engagement models (fixed-fee projects, monthly retainers, dedicated capacity, transaction-based).

## Security & Confidentiality

The blueprint's minimum security baseline (unique accounts and MFA, least privilege, encryption, password manager, logs/backups/recovery, staff training, incident response, vendor review); the agreements put in place (MSA, SOW, SLA, NDA, DPA); the privacy approach (HIPAA-aligned for healthcare, GDPR/UK GDPR and US state laws where they apply); and a plain statement that we never claim certifications we don't hold.

## Contact

"Let's simplify your operations." Form with a service selector covering all eight services plus "Not sure yet". Email `contact@acuentra.com`, remote-first across the USA & India, response within one business day, and a free-assessment offer for both practices and businesses.

---

## Shared elements

- **Footer** — brand line, Healthcare, Business Services and Company columns (including Industries, Our Process, Security), plus contact details. Bottom line: "HIPAA-aligned · Secure by design · Security & confidentiality".
- **Coming Soon mode** — every route shows a "Coming soon" screen until the `COMING_SOON=false` environment variable is set. The `acuentra-dev-live` entry in `.claude/launch.json` runs the dev server with the real site.

## Copy principles

- Claim only what can be backed up. Results are stated as targets until real client results exist, and no certification is claimed unless it has been formally awarded.
- Plain English, outcome-led, original copy.

## Intentionally not on the site (yet)

- Published prices. The blueprint's price ranges are unvalidated planning assumptions, so the site shows pricing models only.
- Procurement & Operations BPO (blueprint Division F, Phase 2).
- Testimonials and case studies (only with client permission, once there are real results).
- Blog/resources, specialty landing pages, live chat.
