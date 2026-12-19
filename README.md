# Muzyka Barber School — сайт на React

Односторінковий сайт школи барберів (курс «Барбер з нуля» та підвищення кваліфікації).
Наповнення — з barbersschool.com.ua, візуальний стиль — як у новому сайті Muzyka Barbershop
(чорний + золото, шрифти Oswald і Manrope).

## Швидкий перегляд без встановлення

Відкрийте `dist/index.html` у браузері — це вже зібрана версія сайту.

## Розробка

Потрібен Node.js 20+.

```bash
npm install
npm run dev      # локальний сервер з автоперезавантаженням
npm run build    # збірка в папку dist/ для хостингу
```

Папку `dist/` можна залити на будь-який статичний хостинг (Netlify, Vercel, GitHub Pages, звичайний хостинг).

## Де що редагувати

| Що | Файл |
|---|---|
| Усі тексти, ціни, курси, викладачі, контакти | `src/data.js` |
| Кольори, шрифти, відступи | `src/styles.css` (змінні в `:root`) |
| Секції сторінки | `src/components/*.jsx`, порядок — у `src/App.jsx` |

## Форма заявки

У `src/data.js` є `FORM_ENDPOINT`. Вкажіть адресу, яка приймає POST JSON
(`name`, `phone`, `course`, `comment`) — наприклад, Formspree, Make/Zapier-вебхук або свій бекенд.

Поки адреса порожня, форма копіює текст заявки в буфер обміну і відкриває Telegram школи.

## Зображення

Зараз фото підтягуються з CDN старого сайту (Readymag). Щоб зберегти їх у проєкті:

```bash
npm run images
```

Потім у `src/data.js` змініть `USE_LOCAL_IMAGES` на `true` і перезберіть сайт.

## Логотип

У шапці — текстовий логотип. Щоб поставити фірмовий SVG, покладіть його в `public/logo.svg`
і замініть вміст компонента `Logo` у `src/components/ui.jsx` на
`<img src="./logo.svg" alt="Muzyka Barber School" height="56" />`.
