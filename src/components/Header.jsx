import { useEffect, useState } from 'react';
import { MAIN_PHONE, NAV } from '../data.js';
import Icon from './Icon.jsx';
import { Logo, useScrolled } from './ui.jsx';

export default function Header() {
  const scrolled = useScrolled(30);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`header${scrolled ? ' header--scrolled' : ''}${open ? ' header--open' : ''}`}>
      <div className="container header__inner">
        <Logo />
        <nav className="header__nav" aria-label="Головна навігація">
          <ul className="header__list">
            {NAV.map((item) => (
              <li key={item.id}>
                <a className="header__link" href={`#${item.id}`} onClick={close}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a href={`tel:${MAIN_PHONE.tel}`} className="header__phone">
            <Icon name="phone" size={16} strokeWidth={1.8} />
            {MAIN_PHONE.label}
          </a>
          <a href="#enroll" className="btn btn--primary btn--sm" onClick={close}>
            Записатися
          </a>
        </nav>
        <button
          type="button"
          className="header__burger"
          aria-expanded={open}
          aria-label={open ? 'Закрити меню' : 'Відкрити меню'}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? 'close' : 'menu'} size={26} strokeWidth={1.8} />
        </button>
      </div>
    </header>
  );
}
