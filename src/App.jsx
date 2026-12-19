import { useCallback, useState } from 'react';
import Contacts from './components/Contacts.jsx';
import Enroll from './components/Enroll.jsx';
import { Fabs, Footer } from './components/Footer.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Pricing from './components/Pricing.jsx';
import { Audience, Process, Program, Result } from './components/Sections.jsx';
import Teachers from './components/Teachers.jsx';
import { useRevealOnScroll } from './components/ui.jsx';

export default function App() {
  const [course, setCourse] = useState('trial');
  useRevealOnScroll();

  // Вибір курсу з карток цін: підставляємо його у форму й прокручуємо до неї
  const selectCourse = useCallback((id) => {
    setCourse(id);
    document.getElementById('enroll')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Audience />
        <Program />
        <Result />
        <Process />
        <Pricing onSelect={selectCourse} />
        <Teachers />
        <Enroll course={course} setCourse={setCourse} />
        <Contacts />
      </main>
      <Footer onSelect={selectCourse} />
      <Fabs />
    </>
  );
}
