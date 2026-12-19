import { AUDIENCE, IMG, PROCESS, PROGRAM, RESULT } from '../data.js';
import Icon from './Icon.jsx';
import { SectionHeading } from './ui.jsx';

export function Audience() {
  return (
    <section className="section" id="course">
      <div className="container">
        <div className="audience__intro">
          <SectionHeading eyebrow={AUDIENCE.eyebrow} title={AUDIENCE.title} />
          <figure className="framed-photo reveal">
            <img src={IMG.classroom} alt="Заняття в Muzyka Barber School" loading="lazy" />
          </figure>
        </div>
        <div className="feature-grid">
          {AUDIENCE.items.map((item, i) => (
            <article className="feature-card reveal" style={{ '--delay': `${i * 80}ms` }} key={item.title}>
              <div className="feature-card__icon">
                <Icon name={item.icon} size={26} />
              </div>
              <h3 className="feature-card__title">{item.title}</h3>
              <p className="feature-card__text">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Program() {
  return (
    <section className="section section--alt" id="program">
      <div className="container">
        <SectionHeading eyebrow={PROGRAM.eyebrow} title={PROGRAM.title} subtitle={PROGRAM.subtitle} />
        <div className="modules">
          {PROGRAM.modules.map((m, i) => (
            <article className={`module reveal${i % 2 ? ' module--reverse' : ''}`} key={m.num}>
              <div className="module__photo">
                <img src={IMG[m.image]} alt={m.title} loading="lazy" />
                <span className="module__badge">Модуль {m.num}</span>
              </div>
              <div className="module__body">
                <span className="module__num">{m.num}</span>
                <h3 className="module__title">
                  {m.title}
                  {m.note && <small> / {m.note}</small>}
                </h3>
                <ul className="check-list">
                  {m.items.map((it) => (
                    <li key={it}>
                      <Icon name="check" size={18} strokeWidth={2} />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Result() {
  return (
    <section className="section" id="result">
      <div className="container">
        <SectionHeading eyebrow={RESULT.eyebrow} title={RESULT.title} align="center" />
        <div className="result-grid">
          {RESULT.items.map((r, i) => (
            <div className="result-item reveal" style={{ '--delay': `${i * 100}ms` }} key={r.text}>
              <div className="result-item__icon">
                <Icon name={r.icon} size={30} />
              </div>
              <p>{r.text}</p>
            </div>
          ))}
        </div>
        <div className="gallery">
          {RESULT.gallery.map((key, i) => (
            <figure className="gallery__item reveal" style={{ '--delay': `${i * 80}ms` }} key={key}>
              <img src={IMG[key]} alt="Випускник Muzyka Barber School з сертифікатом" loading="lazy" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section className="section section--alt process" id="process">
      <div className="process__bg" aria-hidden="true">
        <img src={IMG.process} alt="" loading="lazy" />
      </div>
      <div className="container">
        <SectionHeading eyebrow={PROCESS.eyebrow} title={PROCESS.title} />
        <ol className="steps">
          {PROCESS.steps.map((s, i) => (
            <li className="step reveal" style={{ '--delay': `${i * 90}ms` }} key={s.num}>
              <span className="step__num">{s.num}</span>
              <h3 className="step__title">{s.title}</h3>
              <p className="step__text">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
