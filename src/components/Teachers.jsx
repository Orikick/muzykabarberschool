import { useState } from 'react';
import { IMG, TEACHERS } from '../data.js';
import Icon from './Icon.jsx';
import { SectionHeading, useModal } from './ui.jsx';

function TeacherModal({ teacher, onClose }) {
  useModal(Boolean(teacher), onClose);
  if (!teacher) return null;
  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label={teacher.name} onClick={onClose}>
      <div className="modal__dialog" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal__close" onClick={onClose} aria-label="Закрити">
          <Icon name="close" size={22} />
        </button>
        <div className="modal__photo">
          <img src={IMG[teacher.image]} alt={teacher.name} />
        </div>
        <div className="modal__body">
          <span className="teacher-card__rank">{teacher.rank}</span>
          <h3 className="modal__title">{teacher.name}</h3>
          <p className="modal__tagline">{teacher.tagline}</p>
          {teacher.bio.map((p) => (
            <p className="modal__text" key={p.slice(0, 24)}>
              {p}
            </p>
          ))}
          <a href="#enroll" className="btn btn--primary btn--md" onClick={onClose}>
            Записатися на навчання
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Teachers() {
  const [active, setActive] = useState(null);
  return (
    <section className="section section--alt" id="teachers">
      <div className="container">
        <SectionHeading eyebrow={TEACHERS.eyebrow} title={TEACHERS.title} subtitle={TEACHERS.subtitle} align="center" />
        <div className="teachers-grid">
          {TEACHERS.list.map((t, i) => (
            <button
              type="button"
              className="teacher-card reveal"
              style={{ '--delay': `${i * 70}ms` }}
              key={t.name}
              onClick={() => setActive(t)}
            >
              <div className="teacher-card__photo">
                <img src={IMG[t.image]} alt={t.name} loading="lazy" />
              </div>
              <div className="teacher-card__info">
                <span className="teacher-card__rank">{t.rank}</span>
                <span className="teacher-card__name">{t.name}</span>
                <span className="teacher-card__tagline">{t.tagline}</span>
                <span className="teacher-card__more">
                  Детальніше <Icon name="arrow" size={16} />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
      <TeacherModal teacher={active} onClose={() => setActive(null)} />
    </section>
  );
}
