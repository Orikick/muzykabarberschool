import { CONTACTS, LINKS, MAIN_PHONE, NAV, PRICING } from '../data.js';
import Icon from './Icon.jsx';
import { Logo } from './ui.jsx';

export function Footer({ onSelect }) {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <Logo />
          <p className="footer__tagline">Школа барберів при Muzyka Barbershop. Навчання з нуля та підвищення кваліфікації у Львові.</p>
          <div className="footer__socials">
            <a href={LINKS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <Icon name="instagram" size={20} />
            </a>
            <a href={LINKS.telegram} target="_blank" rel="noopener noreferrer" aria-label="Telegram">
              <Icon name="telegram" size={20} />
            </a>
            <a href={LINKS.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <Icon name="facebook" size={20} />
            </a>
          </div>
        </div>

        <div>
          <h3 className="footer__title">Навчання</h3>
          <ul className="footer__list">
            <li>
              <button type="button" onClick={() => onSelect(PRICING.main.id)}>
                {PRICING.main.title}
              </button>
            </li>
            {PRICING.upgrades.map((c) => (
              <li key={c.id}>
                <button type="button" onClick={() => onSelect(c.id)}>
                  {c.title}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="footer__title">Меню</h3>
          <ul className="footer__list">
            {NAV.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`}>{n.label}</a>
              </li>
            ))}
            <li>
              <a href={LINKS.barbershop} target="_blank" rel="noopener noreferrer">
                Muzyka Barbershop
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="footer__title">Контакти</h3>
          <ul className="footer__list footer__list--contacts">
            {CONTACTS.locations.map((l) => (
              <li key={l.street}>
                <span>
                  {l.city}, {l.street}
                </span>
                <a href={`tel:${l.tel}`}>{l.phone}</a>
              </li>
            ))}
          </ul>
          <h3 className="footer__title footer__title--spaced">Графік</h3>
          <ul className="footer__list">
            {CONTACTS.hours.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="container footer__bottom">
        <span>© {year} Muzyka Barber School. Всі права захищені.</span>
        <a href={`tel:${MAIN_PHONE.tel}`}>{MAIN_PHONE.label}</a>
      </div>
    </footer>
  );
}

export function Fabs() {
  return (
    <>
      <a href={`tel:${MAIN_PHONE.tel}`} className="fab fab--left" aria-label="Зателефонувати">
        <Icon name="phone" size={40} strokeWidth={1.6} />
      </a>
      <a href="#enroll" className="fab fab--right fab--pulse" aria-label="Записатися на навчання">
        <Icon name="calendar" size={40} strokeWidth={1.6} />
      </a>
    </>
  );
}
