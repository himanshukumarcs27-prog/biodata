import React from 'react';
import {
  UserRound,
  GraduationCap,
  UsersRound,
  ContactRound,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  List
} from 'lucide-react';

const phoneNumber = '919376220919';
const emailAddress = 'sutosh.sps@gmail.com';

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
  ['Sutosh(Brother)', '+91 9376220919 '],
  ['Pintu(Mama)',"+91 7979723306"],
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
          <a href="/photos.html">Photos</a>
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
            <div className="header">
              <img className='ganesh' src="/ganesha.png" alt="ganesh" />
            <p className="eyebrow">
              || Om Shree Ganeshaya Namah ||
            </p>

            <p className="hello">Matrimonial Biodata</p>
          </div>

        <section className="hero" id="home">
    
          <div className="hero-content">
            <h1 className='mb-0 pb-0'>
              Sudikshee Aranna <br />
            </h1>
           

            <h2 className='mt-0 pt-0'>(Student . Preparing for BPSC)</h2>

            <p className="intro">
              <h5 className='cont-head'>About My Sister</h5>

<span className='cont'>I am creating this profile on behalf of my younger sister. She is a grounded, ambitious, 
and well-educated individual who seamlessly balances modern aspirations with strong family values.
She completed her B.Tech in Electrical Engineering from a Bihar Government Engineering College in 2024.
During her graduation and afterward, 
she stayed in Patna to prepare for the Bihar Public Service Commission (BPSC) exam through Perfection IAS.
Currently, she is based in Delhi to further enhance her knowledge and preparation in the civil services domain.
</span>
<h5 className='cont-head'>Family Background</h5>
<span className='cont'>
We belong to a close-knit, well-educated, and respectable family with strong moral values:
<br />
<br />
<ul>
<li>Father: Shri Rajeshwar Singh (passed away in June 2020)</li>
  <br />
<li> Mother: Homemaker, who is the pillar of strength for our family</li>
 <br />
<li>Elder Brother (Myself): B.Tech in Civil Engineering from NIT Jamshedpur; currently working as a Senior Lecturer (JEE Physics) at Allen Career Institute</li>
 <br />
<li> Younger Sister 1: Serving in the Bihar Industrial Security Force (BISF) under the Bihar Police Department, while simultaneously preparing for BPSC</li>
 <br />
<li>Younger Sister 2: Preparing for UPSC after completing her coaching from Drishti IAS, Karol Bagh, New Delhi</li> 
</ul>
</span>
<h5 className='cont-head'>Partner Preference</h5>

<span className='cont'>We are looking for a well-educated, understanding, 
  and professionally settled life partner from a good family background who respects her ambitions
   and values mutual growth and family harmony.
   </span>

             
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

        <h3 className='text-amber-50'>Get in Touch</h3>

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

          <span >
            <MapPin size={18} />
            <span className='text-2xl font-bold text-indigo-950'>B-178, Birla Colony, Patna</span>
          </span>

        </div>

        <p>With best wishes for a happy future…</p>

        <p className="eyebrow">
              || Om Shree Ganeshaya Namah ||
            </p>

      </footer>

    </div>
  );
}
