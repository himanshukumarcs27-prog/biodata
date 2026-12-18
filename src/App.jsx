import React from 'react';
import {
  UserRound,
  GraduationCap,
  UsersRound,
  ContactRound,
  Phone,
  Mail,
  MapPin,
  MessageCircle
} from 'lucide-react';

const phoneNumber = '919376220919';
const emailAddress = 'sutosh.nit@gmail.com';

const personal = [
  ['Name', 'Sudikshee Aranna'],
  ['Date of Birth', '05 February 2001'],
  ['Height', '5 Feet 2 Inches'],
  ['Religion', 'Hindu'],
  ['Caste', 'Yadav (Krishnaut)'],
  ['Gotra', 'Atri'],
  ['Mother Tongue', 'Hindi'],
  ['Occupation', 'Student (Preparing for BPSC)'],
];

const education = [
  ['Highest Degree', 'B.Tech (Electrical Engineering) — 1st Division'],
  ['College / University', 'BCU Bihar Govt'],
  ['12th', 'BSEB — 1st Division'],
  ['10th', 'BSEB — 1st Division'],
];

const family = [
  ['Father’s Name', 'Rajeshwar Singh'],
  ['Mother’s Name', 'Munna Devi'],
  ['Mother’s Occupation', 'Homemaker'],
  ['Brother', 'B.Tech (NIT JSR), Faculty at Allen'],
  ['Sister 1', 'BISF-1, Bihar Govt'],
  ['Sister 2', 'Preparing for UPSC'],
  ['Family Type', 'Nuclear'],
  ['Native Place', 'Belawon, Kaler, Arwal'],
];

const contact = [
  ['Mobile', '+91 9376220919'],
  ['Email', emailAddress],
  ['Address', 'B-178, Birla Colony, Patna'],
];

function DetailsSection({ id, title, icon: Icon, details }) {
  return (
    <section className="detail-section" id={id}>
      <div className="section-heading">
        <span className="section-icon">
          <Icon size={20} />
        </span>
        <h2>{title}</h2>
      </div>

      <div className="detail-grid">
        {details.map(([label, value]) => (
          <div className="detail-row" key={label}>
            <span className="detail-label">{label}</span>

            <span className="detail-value">
              {label === 'Mobile' ? (
                <a href={`tel:+${phoneNumber}`} className="contact-link">
                  {value}
                </a>
              ) : label === 'Email' ? (
                <a href={`mailto:${emailAddress}`} className="contact-link">
                  {value}
                </a>
              ) : (
                value
              )}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function App() {
  return (
    <div className="site">

      <header className="navbar">
        <a className="brand" href="#home">
          Sudikshee<span>.</span>
        </a>

        <nav aria-label="Main navigation">
          <a href="#home">Home</a>
          <a href="#personal">Personal</a>
          <a href="#education">Education</a>
          <a href="#family">Family</a>
          <a href="#contact">Contact</a>
        </nav>

        <a
          className="talk-button"
          href={`https://wa.me/${phoneNumber}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Let's Talk
        </a>
      </header>

      <main>

        <section className="hero" id="home">

          <div className="hero-content">
            <p className="eyebrow">
              || Om Shree Ganeshaya Namah ||
            </p>

            <p className="hello">Matrimonial Biodata</p>

            <h1>
              Sudikshee <span>Aranna</span>
            </h1>

            <h2>Student · Preparing for BPSC</h2>

            <p className="intro">
              A brief introduction to my personal, educational, and
              family background. I value family, education, and
              tradition, and look forward to a happy future.
            </p>

            <div className="hero-actions">
              <a className="primary-button" href="#personal">
                View Biodata
              </a>

              <a className="outline-button" href="#contact">
                Contact Details
              </a>
            </div>

            <div className="hero-tags">
              <span>Hindu</span>
              <span>Yadav (Krishnaut)</span>
              <span>Hindi</span>
              <span>5′ 2″</span>
            </div>
          </div>

          <div className="hero-image-wrap">
            <div className="profile-photo">
              <img
                src="/profile.png"
                alt="Sudikshee Aranna"
                className="profile-img"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.parentElement.classList.add('photo-fallback');
                }}
              />

              <div className="fallback-content">
                <div className="initials">SA</div>
                <p>Profile Photo</p>
              </div>
            </div>
          </div>

        </section>

        <section className="biodata-content">

          <DetailsSection
            id="personal"
            title="Personal Details"
            icon={UserRound}
            details={personal}
          />

          <DetailsSection
            id="education"
            title="Education Background"
            icon={GraduationCap}
            details={education}
          />

          <DetailsSection
            id="family"
            title="Family Background"
            icon={UsersRound}
            details={family}
          />

          <DetailsSection
            id="contact"
            title="Contact Details"
            icon={ContactRound}
            details={contact}
          />

        </section>

      </main>

      <footer>

        <h3>Get in Touch</h3>

        <div className="footer-contact">

          <a href={`tel:+${phoneNumber}`}>
            <Phone size={18} />
            Call Us
          </a>

          <a href={`mailto:${emailAddress}`}>
            <Mail size={18} />
            Send Email
          </a>

          <a
            href={`https://wa.me/${phoneNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-link"
          >
            <MessageCircle size={18} />
            Chat on WhatsApp
          </a>

          <span>
            <MapPin size={18} />
            B-178, Birla Colony, Patna
          </span>

        </div>

        <p>With best wishes for a happy future…</p>

        <small>|| Om Shree Ganeshaya Namah ||</small>

      </footer>

    </div>
  );
}
