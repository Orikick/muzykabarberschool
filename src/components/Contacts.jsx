import { useState } from 'react';
import { CONTACTS } from '../data.js';
import Icon from './Icon.jsx';
import { SectionHeading } from './ui.jsx';

export default function Contacts() {
  const [active, setActive] = useState(0);
  const loc = CONTACTS.locations[active];

  return (
    <section className="section section--alt" id="contacts">
      <div className="container contacts__grid">
        <div className="reveal">
          <SectionHeading eyebrow={CONTACTS.eyebrow} title={CONTACTS.title} subtitle={CONTACTS.subtitle} />
          <ul className="contacts__locations">
            {CONTACTS.locations.map((l, i) => (
              <li className={`contacts__location${i === active ? ' is-active' : ''}`} key={l.street}>
                <button type="button" className="contacts__location-btn" onClick={() => setActive(i)} aria-pressed={i === active}>
                  <Icon name="pin" size={22} />
                  <span>
                    <span className="contacts__city">{l.city}</span>
                    <span className="contacts__street">{l.street}</span>
                  </span>
                </button>
                <a className="contacts__phone" href={`tel:${l.tel}`}>
                  {l.phone}
                </a>
              </li>
            ))}
          </ul>
          <div className="contacts__hours">
            <Icon name="clock" size={22} />
            <div>
              <span className="contacts__city">Графік роботи</span>
              {CONTACTS.hours.map((h) => (
                <span className="contacts__hours-line" key={h}>
                  {h}
                </span>
              ))}
            </div>
          </div>
          <a href="#enroll" className="btn btn--primary btn--md">
            Залишити заявку
          </a>
        </div>
        <div className="contacts__map reveal">
          <iframe
            key={loc.map}
            title={`Мапа: ${loc.city}, ${loc.street}`}
            src={loc.map}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
