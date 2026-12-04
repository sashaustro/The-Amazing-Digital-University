<p align="center">
  <img src="./extension/icons/icon128.png" width="128" alt="Кабінет Політехніки (Studio Fork)">
</p>

<h1 align="center">Кабінет Політехніки (Studio Fork)</h1>

<p align="center">
  Неофіційна експериментальна модифікація (форк) від <a href="https://github.com/sashaustro">@sashaustro</a> (Telegram: <a href="https://t.me/sashaustro">@sashaustro</a>) поверх оригінального розширення <a href="https://github.com/mallardask-ops/The-Amazing-Digital-University">Кабінет Політехніки</a> від <strong>Шевчука Едуарда Леонідовича</strong> (<a href="https://t.me/mallar2d">@mallar2d</a>).
</p>

> **Авторство та статус форку:**
> - **Оригінальний проєкт і базовий код:** [mallardask-ops/The-Amazing-Digital-University](https://github.com/mallardask-ops/The-Amazing-Digital-University) (автор: Шевчук Едуард Леонідович, [@mallar2d](https://t.me/mallar2d)).
> - **Автор експериментальної модифікації:** [@sashaustro](https://github.com/sashaustro) (Telegram: [@sashaustro](https://t.me/sashaustro)).
> - Це зовнішня неофіційна модифікація, що працює поверх коду оригінального розширення та додає Студію тем, фонові ефекти, власні шпалери, інструменти студента та підтримку КАІ / НАУ.
> - Якщо вам потрібна **офіційна версія** строго за брендбуком Житомирської політехніки без зайвих тем, встановлюйте її з [оригінального репозиторію](https://github.com/mallardask-ops/The-Amazing-Digital-University/releases/latest).

> **Приватність:** розширення не краде, не збирає і не відправляє жодних даних. Увесь код відкритий у цьому репозиторії і працює локально у вашому браузері. Зберігаються лише налаштування теми, шпалер та щільності інтерфейсу. Шрифт Montserrat віддається локально з самого розширення, без запитів до Google Fonts.

## Галерея тем і Студії

<table>
  <tr>
    <td width="50%">
      <strong>Кібер Токіо (Кібер-дощ FX + рядковий час)</strong><br>
      <img src="./docs/screenshots/theme-cyber-tokyo.png" alt="Кібер Токіо у реальному кабінеті">
    </td>
    <td width="50%">
      <strong>Synthwave 84 (неон + кастомні бейджі)</strong><br>
      <img src="./docs/screenshots/theme-synthwave.png" alt="Synthwave 84 у реальному кабінеті">
    </td>
  </tr>
  <tr>
    <td width="50%">
      <strong>Crimson Netrunner (Нейромережа FX)</strong><br>
      <img src="./docs/screenshots/theme-netrunner-red.png" alt="Crimson Netrunner у реальному кабінеті">
    </td>
    <td width="50%">
      <strong>Cyberpunk 2077 (Night City HUD)</strong><br>
      <img src="./docs/screenshots/theme-cyberpunk-2077.png" alt="Cyberpunk 2077 у реальному кабінеті">
    </td>
  </tr>
</table>

<p align="center">
  <strong>Студія тем (40 пресетів, кольори, FX, шпалери та налаштування панелі)</strong><br>
  <img src="./docs/screenshots/theme-cyber-tokyo-studio.png" width="85%" alt="Студія тем і кольорів">
</p>

## Що додає ця модифікація поверх оригінального коду

Уся база оригінального розширення `v1.1.2` збережена без втрат (швидка навігація `nav.js`, локальний Montserrat у `fonts.js`, єдина навігація, `Ctrl+K`, фікси сесії, вибіркових, оплати й форм). Поверх неї додано:

- **Студія тем (40 вбудованих пресетів):** живий конструктор оформлення у верхній панелі та в попапі. 20 класичних і 20 аніме/кіберпанк тем, усі 40×14 текстових пар проходять WCAG AA (≥ 4.5:1).
- **Повна кастомізація:** редагування всіх кольорів палітри й бейджів, 10 фонових Canvas FX-ефектів (з урахуванням `prefers-reduced-motion`), власні шпалери (до 2K) або процедурні фони, скло (glassmorphism), неонове сяйво, ширина сторінки, масштаб шрифту, збереження власних пресетів та експорт/імпорт JSON.
- **Інструменти студента:** автоматичний підрахунок середнього балу (зваженого за кредитами та арифметичного) в індивідуальному плані й сесії, швидкий пошук і фільтрація предметів, перемикач формату часу в розкладі (`08:30` в рядок або стовпчик), виправлена темна тема для `/student/session-schedule`.
- **Підтримка КАІ та НАУ:** робота на `cabinet.kai.edu.ua` («Київський авіаційний інститут») і `cabinet.nau.edu.ua` («Національний авіаційний університет») із відповідними назвами та нейтральними SVG-монограмами `КАІ` / `НАУ`.

## Як встановити

Усі готові файли для браузерів лежать у розділі **[Releases цього форку](https://github.com/sashaustro/The-Amazing-Digital-University/releases/latest)**.

### Chrome / Helium / Brave / Edge / Opera / Vivaldi / Arc

1. Завантажте `ztu-cabinet-chromium-v*.zip` з останнього релізу та розпакуйте в будь-яку папку.
2. Відкрийте `chrome://extensions/` (у Edge: `edge://extensions/`, в Opera: `opera://extensions/`).
3. Увімкніть **Режим розробника** (Developer mode).
4. Натисніть **Завантажити розпаковане** (Load unpacked) та оберіть розпаковану папку.
5. Відкрийте `https://cabinet.ztu.edu.ua/` (або `cabinet.kai.edu.ua` / `cabinet.nau.edu.ua`).

### Firefox / Zen / Floorp / LibreWolf / Waterfox

1. Завантажте `ztu-cabinet-firefox-v*.xpi` з останнього релізу.
2. Для тимчасового тестування відкрийте `about:debugging` -> **Це Firefox** -> **Завантажити тимчасове доповнення** та оберіть файл `.xpi` (або встановіть підписану збірку / через `xpinstall.signatures.required = false` у Developer Edition / LibreWolf / Waterfox).
3. Відкрийте `https://cabinet.ztu.edu.ua/`.

### Safari (macOS / iOS) або Tampermonkey / Violentmonkey

1. Встановіть **Userscripts** / **Stay** (для Safari на Mac та iPhone) або **Violentmonkey** / **Tampermonkey** (для будь-якого браузера).
2. Додайте файл `ztu-cabinet-v*.user.js` з останнього релізу.
3. Оновіть вкладку `https://cabinet.ztu.edu.ua/`.

## Збірка з вихідного коду

Потрібен лише Node.js 18+ без зовнішніх залежностей:

```bash
git clone https://github.com/sashaustro/The-Amazing-Digital-University.git
cd The-Amazing-Digital-University
node scripts/build-packages.mjs
```

Усі пакети та `SHA256SUMS.txt` зберуться в папку `dist/`.

## Зворотний зв’язок

- Питання щодо модифікації (Студія тем, FX, шпалери, форк): [Issues форку](https://github.com/sashaustro/The-Amazing-Digital-University/issues) або Telegram [@sashaustro](https://t.me/sashaustro).
- Оригінальне розширення: [mallardask-ops/The-Amazing-Digital-University](https://github.com/mallardask-ops/The-Amazing-Digital-University) / [@mallar2d](https://t.me/mallar2d).

## Ліцензія

Код поширюється за ліцензією [MIT](LICENSE). Усі копірайти оригінального автора збережено.
