import { useState } from 'react';
import { COURSE_OPTIONS, ENROLL, FORM_ENDPOINT, IMG, LINKS, MAIN_PHONE } from '../data.js';
import Icon from './Icon.jsx';
import { SectionHeading } from './ui.jsx';

const PHONE_RE = /^[+\d][\d\s()-]{8,}$/;

export default function Enroll({ course, setCourse }) {
  const [form, setForm] = useState({ name: '', phone: '', comment: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | telegram | error
  const [errors, setErrors] = useState({});

  const update = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const courseTitle = COURSE_OPTIONS.find((c) => c.id === course)?.title ?? '';

  const validate = () => {
    const er = {};
    if (form.name.trim().length < 2) er.name = 'Вкажіть прізвище та ім’я';
    if (!PHONE_RE.test(form.phone.trim())) er.phone = 'Вкажіть коректний номер телефону';
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    const payload = { name: form.name.trim(), phone: form.phone.trim(), course: courseTitle, comment: form.comment.trim() };

    if (FORM_ENDPOINT) {
      setStatus('sending');
      try {
        const res = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error(String(res.status));
        setStatus('sent');
        setForm({ name: '', phone: '', comment: '' });
      } catch {
        setStatus('error');
      }
      return;
    }

    // Без сервера: копіюємо текст заявки й відкриваємо Telegram школи
    const text = `Заявка на навчання\nІм’я: ${payload.name}\nТелефон: ${payload.phone}\nКурс: ${payload.course}${
      payload.comment ? `\nКоментар: ${payload.comment}` : ''
    }`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      /* буфер обміну недоступний — нічого страшного */
    }
    window.open(LINKS.telegram, '_blank', 'noopener');
    setStatus('telegram');
  };

  return (
    <section className="section enroll" id="enroll">
      <div className="container enroll__grid">
        <div className="enroll__info">
          <SectionHeading eyebrow={ENROLL.eyebrow} title={ENROLL.title} subtitle={ENROLL.text} />
          <figure className="enroll__certificate">
            <img src={IMG.certificate} alt="Сертифікат Muzyka Barbershop" loading="lazy" />
          </figure>
        </div>

        <form className="form reveal" onSubmit={onSubmit} noValidate>
          <label className="form__field">
            <span>Прізвище Ім’я</span>
            <input type="text" name="name" autoComplete="name" value={form.name} onChange={update('name')} aria-invalid={!!errors.name} />
            {errors.name && <em className="form__error">{errors.name}</em>}
          </label>
          <label className="form__field">
            <span>Номер телефону</span>
            <input
              type="tel"
              name="phone"
              autoComplete="tel"
              placeholder="+38 (0__) ___-__-__"
              value={form.phone}
              onChange={update('phone')}
              aria-invalid={!!errors.phone}
            />
            {errors.phone && <em className="form__error">{errors.phone}</em>}
          </label>
          <label className="form__field">
            <span>Курс</span>
            <select name="course" value={course} onChange={(e) => setCourse(e.target.value)}>
              {COURSE_OPTIONS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
          </label>
          <label className="form__field">
            <span>Коментар</span>
            <textarea name="comment" rows={4} value={form.comment} onChange={update('comment')} />
          </label>

          <button type="submit" className="btn btn--primary btn--lg form__submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Надсилаємо…' : 'Надіслати'}
          </button>

          <div className="form__status" aria-live="polite">
            {status === 'sent' && <p className="form__ok">Дякуємо! Ми зв’яжемося з вами найближчим часом.</p>}
            {status === 'telegram' && (
              <p className="form__ok">
                Текст заявки скопійовано — вставте його в чат Telegram, що відкрився. Якщо чат не відкрився:{' '}
                <a href={LINKS.telegram} target="_blank" rel="noopener noreferrer">
                  t.me/barbermuzyka
                </a>
              </p>
            )}
            {status === 'error' && (
              <p className="form__fail">
                Не вдалося надіслати. Зателефонуйте нам: <a href={`tel:${MAIN_PHONE.tel}`}>{MAIN_PHONE.label}</a>
              </p>
            )}
          </div>

          <p className="form__alt">
            Або запишіться на пробне заняття онлайн{' '}
            <a href={LINKS.trialBooking} target="_blank" rel="noopener noreferrer">
              через EasyWeek <Icon name="arrow" size={14} />
            </a>
          </p>
        </form>
      </div>
    </section>
  );
}
