import { PRICING } from '../data.js';
import Icon from './Icon.jsx';
import { SectionHeading } from './ui.jsx';

function Bullets({ items }) {
  return (
    <ul className="check-list check-list--compact">
      {items.map((it) => (
        <li key={it}>
          <Icon name="check" size={16} strokeWidth={2} />
          {it}
        </li>
      ))}
    </ul>
  );
}

export default function Pricing({ onSelect }) {
  const { main, upgrades } = PRICING;
  return (
    <section className="section" id="pricing">
      <div className="container">
        <SectionHeading eyebrow={PRICING.eyebrow} title={PRICING.title} />

        <article className="price-main reveal">
          <div className="price-main__body">
            <span className="tag">{main.label}</span>
            <h3 className="price-main__title">{main.title}</h3>
            <Bullets items={main.items} />
          </div>
          <div className="price-main__aside">
            <span className="price-main__caption">Вартість курсу</span>
            <strong className="price-main__price">{main.price}</strong>
            <button type="button" className="btn btn--primary btn--lg" onClick={() => onSelect(main.id)}>
              Записатися
            </button>
            <button type="button" className="btn btn--ghost" onClick={() => onSelect('trial')}>
              Спершу пробне заняття <Icon name="arrow" size={16} />
            </button>
          </div>
        </article>

        <h3 className="price-subtitle reveal">{PRICING.upgradesTitle}</h3>
        <div className="price-grid">
          {upgrades.map((c, i) => (
            <article className="price-card reveal" style={{ '--delay': `${i * 80}ms` }} key={c.id}>
              <span className="price-card__label">Підвищення кваліфікації</span>
              <h4 className="price-card__title">{c.title}</h4>
              <Bullets items={c.items} />
              <div className="price-card__footer">
                <strong className="price-card__price">{c.price}</strong>
                <button type="button" className="btn btn--outline btn--sm" onClick={() => onSelect(c.id)}>
                  Записатися
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
