import { HERO, IMG } from '../data.js';
import Icon from './Icon.jsx';

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__media" aria-hidden="true">
        <img src={IMG.hero} alt="" />
      </div>
      <div className="container hero__inner">
        <span className="hero__eyebrow">{HERO.eyebrow}</span>
        <h1 className="hero__title">
          {HERO.titleStart} <span className="text-gold">{HERO.titleAccent}</span>
          <br />
          {HERO.titleEnd}
        </h1>
        <p className="hero__lead">{HERO.lead}</p>

        <div className="hero__actions">
          <a href="#enroll" className="btn btn--primary btn--lg">
            Записатись на заняття
          </a>
          <a href="#pricing" className="btn btn--outline btn--lg">
            Вартість навчання
          </a>
        </div>

        <a href="#enroll" className="hero__trial">
          <span className="hero__trial-badge">Безкоштовно</span>
          <span>{HERO.trial}</span>
          <Icon name="arrow" size={18} />
        </a>

        <ul className="hero__stats">
          {HERO.stats.map((s) => (
            <li key={s.label}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
      <a href="#course" className="hero__scroll" aria-label="Гортати далі">
        <Icon name="arrowDown" size={20} />
      </a>
    </section>
  );
}
