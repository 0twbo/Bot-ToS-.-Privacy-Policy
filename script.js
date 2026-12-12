(() => {
  const root = document.documentElement;
  const body = document.body;
  const backdrop = document.getElementById('settingsBackdrop');
  const settingsButton = document.getElementById('settingsButton');
  const closeButton = document.getElementById('closeSettings');
  const themeButton = document.getElementById('themeToggle');
  const soundButton = document.getElementById('soundToggle');
  const effectsButton = document.getElementById('effectsToggle');
  const aboutButton = document.getElementById('aboutToggle');
  const aboutNote = document.getElementById('aboutNote');
  const languageSelect = document.getElementById('languageSelect');
  const customAccentPicker = document.getElementById('customAccentPicker');
  const customAccentControl = document.getElementById('customAccentControl');
  const customGradientStopsContainer = document.getElementById('customGradientStops');
  const addGradientStopButton = document.getElementById('addGradientStop');
  const removeGradientStopButton = document.getElementById('removeGradientStop');
  const customGradientPreview = document.querySelector('.custom-gradient-preview');
  const customGradientControl = document.getElementById('customGradientControl');
  const creatorNameInput = document.getElementById('creatorThemeName');
  const creatorModeSelect = document.getElementById('creatorThemeMode');
  const creatorPatternControl = document.getElementById('creatorPatternControl');
  const creatorPatternSelect = document.getElementById('creatorPatternType');
  const creatorPatternColor = document.getElementById('creatorPatternColor');
  const creatorPatternBackground = document.getElementById('creatorPatternBackground');
  const creatorPatternPreview = document.getElementById('creatorPatternPreview');
  const creatorParticleSelect = document.getElementById('creatorParticlePreset');
  const creatorCodeColorControl = document.getElementById('creatorCodeColorControl');
  const creatorCodeParticleColor = document.getElementById('creatorCodeParticleColor');
  const secretThemeGroup = document.getElementById('secretThemeGroup');
  const creatorOverlaySelect = document.getElementById('creatorOverlayEffect');
  const themePatternLayer = document.getElementById('themePattern');
  const creatorSaveButton = document.getElementById('saveCreatedTheme');
  const creatorSavedList = document.getElementById('savedThemesList');
  const creatorSaveMessage = document.getElementById('creatorSaveMessage');
  const startupAudio = document.getElementById('startupSound');
  const hoverAudio = document.getElementById('hoverSound');

  const readPref = (key, fallback) => {
    try {
      const value = localStorage.getItem(`pf-${key}`);
      return value === null ? fallback : value === 'true';
    } catch {
      return fallback;
    }
  };
  const readValue = (key, fallback) => {
    try {
      const value = localStorage.getItem(`pf-${key}`);
      return value === null ? fallback : value;
    } catch {
      return fallback;
    }
  };
  const writePref = (key, value) => {
    try { localStorage.setItem(`pf-${key}`, String(value)); } catch { /* Storage can be disabled. */ }
  };


  const translations = {"uk":{"Home":"Головна","Links":"Посилання","Updates":"Оновлення","Terms":"Умови","Privacy":"Приватність","Main navigation":"Головна навігація","Open settings":"Відкрити налаштування","Close settings":"Закрити налаштування","Discord bot":"Discord-бот","A Discord bot for YouTube notifications and useful server commands.":"Discord-бот для сповіщень YouTube та корисних команд сервера.","Live status not connected":"Статус у реальному часі не підключено","Check the Discord server for updates":"Стежте за оновленнями на Discord-сервері","Invite the bot":"Запросити бота","Join the server":"Приєднатися до сервера","Explore":"Огляд","Useful":"Корисні","Useful links":"Корисні посилання","Find the project’s Discord server, GitHub profile, and YouTube channel.":"Знайдіть Discord-сервер проєкту, профіль GitHub і канал YouTube.","Update log":"Журнал оновлень","See the changes and improvements made to the project website.":"Перегляньте зміни та покращення вебсайту проєкту.","Terms of service":"Умови використання","Read the basic rules for using Project Forsaken Bot.":"Ознайомтеся з основними правилами використання Project Forsaken Bot.","Privacy policy":"Політика конфіденційності","Review the current information about data handling and privacy.":"Перегляньте актуальну інформацію про обробку даних і конфіденційність.","Project Forsaken Bot ·":"Project Forsaken Bot ·","Built by 0twbo":"Створено 0twbo","Project directory":"Каталог проєкту","Official places to find the project and follow its updates.":"Офіційні сторінки проєкту та місця, де можна стежити за оновленнями.","Open profile":"Відкрити профіль","Join":"Приєднатися","Watch":"Дивитися","Project website":"Вебсайт проєкту","Back home":"На головну","Changelog":"Журнал змін","Update":"Оновлення","Log":"Журнал","Website improvements and changes to Project Forsaken Bot.":"Покращення вебсайту та зміни Project Forsaken Bot.","Added a dedicated Gradients collection with Aurora, Sunset, Ocean, Fire, Candy, and Cosmic palettes.":"Додано окрему добірку градієнтів із палітрами «Аврора», «Захід сонця», «Океан», «Вогонь», «Цукерки» та «Космос».","Gradient themes now use real two-color blends across primary buttons, gradient headings, the PF brand mark, ambient accents, and particle colors.":"Градієнтні теми тепер використовують справжні переходи між двома кольорами для основних кнопок, градієнтних заголовків, логотипа PF, фонового підсвічування та частинок.","Added a custom gradient picker with separate start and end colors, saved across all five pages.":"Додано редактор власного градієнта з окремими початковим і кінцевим кольорами; вибір зберігається на всіх п’яти сторінках.","Added a Holidays collection with New Year, Christmas, Halloween, Valentine's Day, Easter, and Summer palettes.":"Додано добірку святкових палітр: Новий рік, Різдво, Гелловін, День святого Валентина, Великдень і Літо.","Gradient and holiday themes work in both dark and light modes and retain the existing single-color themes.":"Градієнтні та святкові теми працюють у темному й світлому режимах, а звичайні однотонні теми залишаються доступними.","Reorganized the color picker into separate Essentials, Nature, Metallics, and Vibrant collections, plus a dedicated Custom section.":"Палітри згруповано в окремі розділи: Основні, Природа, Металіки, Яскраві та Власні кольори.","Added five new palettes: Teal, Lime, Cyan, Magenta, and Orange.":"Додано п’ять нових палітр: бірюзову, лаймову, ціанову, пурпурову та помаранчеву.","Expanded the Settings dialog with a scrollable layout so every theme remains easy to browse on smaller screens.":"Діалог налаштувань отримав прокручування, щоб теми було зручно переглядати навіть на невеликих екранах.","All 14 built-in themes and the custom picker continue to sync across all five pages and support dark and light modes.":"Усі 14 вбудованих тем і власний редактор синхронізуються між п’ятьма сторінками та підтримують темний і світлий режими.","Added Gold, Bronze, and Steel built-in color themes.":"Додано вбудовані теми «Золото», «Бронза» та «Сталь».","Each metallic palette has coordinated dark and light mode colors.":"Кожна металева палітра має узгоджені кольори для темного й світлого режимів.","New themes work with the existing custom color picker and save across all five pages.":"Нові теми працюють разом із редактором власного кольору та зберігаються на всіх п’яти сторінках.","Added a Red color theme to the built-in palette selection.":"До вбудованих палітр додано червону тему.","Added a custom color picker so you can choose your own accent color.":"Додано вибір власного акцентного кольору.","Custom colors are saved and synced across all five website pages, with contrast-aware shades for readability in dark and light modes.":"Власні кольори зберігаються та синхронізуються між усіма п’ятьма сторінками; відтінки адаптуються для читабельності в темному й світлому режимах.","Added five selectable color palettes: Blue, Purple, Emerald, Rose, and Amber.":"Додано п’ять кольорових палітр: синю, фіолетову, смарагдову, рожеву та бурштинову.","Color choices update accents, buttons, highlights, glow effects, and particles across every page.":"Вибраний колір змінює акценти, кнопки, підсвічування, світіння та частинки на всіх сторінках.","Selected color themes are saved and remain active when navigating the website.":"Вибрані кольорові теми зберігаються та залишаються активними під час переходу між сторінками.","Replaced the settings gear with a corrected centered Material Design icon.":"Шестерню налаштувань замінено на виправлену та вирівняну іконку Material Design.","Restored the brand mark to plain PF text instead of the custom vector monogram.":"У логотипі знову використовується звичайний текст PF замість векторної монограми.","Fixed blank icons by embedding SVG markup directly into each page instead of referencing an external SVG sprite.":"Виправлено порожні іконки: SVG-код тепер вбудовано безпосередньо в кожну сторінку замість посилання на зовнішній спрайт.","Improved compatibility when opening the site locally from extracted files.":"Покращено сумісність під час локального відкриття сайту з розпакованих файлів.","Kept the shared icon styling consistent across all five pages.":"Збережено єдиний стиль іконок на всіх п’яти сторінках.","Replaced decorative text characters and emoji-style placeholders with a unified SVG icon set.":"Декоративні символи та емодзі-замінники замінено єдиним набором SVG-іконок.","Added matching SVG icons for navigation settings, page cards, social links, and action buttons.":"Додано узгоджені SVG-іконки для навігації, карток сторінок, соціальних посилань і кнопок дій.","Added dedicated GitHub, Discord, and YouTube brand marks.":"Додано окремі логотипи GitHub, Discord і YouTube.","Added the Settings button and settings dialog to every page.":"На кожну сторінку додано кнопку та діалог налаштувань.","Settings now stay consistent while navigating between pages.":"Налаштування залишаються однаковими під час переходу між сторінками.","Restored randomized particle sizes, speeds, and left-right drifting paths.":"Повернуто випадкові розміри, швидкість і траєкторії руху частинок.","Recorded the latest website refresh and usability improvements.":"Зафіксовано останнє оновлення вебсайту та покращення зручності.","Added the Update Log page.":"Додано сторінку журналу оновлень.","Added a custom Update Log icon.":"Додано власну іконку журналу оновлень.","Improved website consistency.":"Покращено узгодженість оформлення сайту.","Synced particle and glow effects.":"Синхронізовано ефекти частинок і світіння.","Added the Links page.":"Додано сторінку посилань.","Added Terms of Service and Privacy cards.":"Додано картки умов використання та політики конфіденційності.","Improved button hover effects.":"Покращено ефекти наведення на кнопки.","Added the animated background.":"Додано анімований фон.","Added the particle system.":"Додано систему частинок.","Updated the homepage layout.":"Оновлено макет головної сторінки.","Website launched.":"Запуск вебсайту.","Public bot invite made available.":"Відкрито публічне запрошення бота.","Project information":"Інформація про проєкт","Terms of":"Умови","Service":"Використання","Basic conditions for using Project Forsaken Bot.":"Основні умови використання Project Forsaken Bot.","1. Acceptable use":"1. Допустиме використання","Use the bot responsibly and only for its intended features. Do not abuse, spam, exploit, disrupt, or attempt to interfere with the bot or its services.":"Використовуйте бота відповідально та лише за призначенням. Не зловживайте його функціями, не надсилайте спам, не використовуйте вразливості та не намагайтеся порушити роботу бота чи його сервісів.","2. Discord rules":"2. Правила Discord","Your use of the bot must also follow Discord’s Terms of Service and Community Guidelines. Server owners and administrators are responsible for choosing where the bot is added and what permissions it receives.":"Використання бота також має відповідати Умовам використання та Правилам спільноти Discord. Власники й адміністратори серверів відповідають за те, куди додають бота та які дозволи йому надають.","3. Availability and changes":"3. Доступність і зміни","The bot is provided on an “as available” basis. Features may change, be interrupted, or be discontinued. No uninterrupted availability is promised.":"Бот надається за принципом «за наявності». Функції можуть змінюватися, тимчасово перериватися або припинятися. Безперервна доступність не гарантується.","4. Misuse":"4. Неправомірне використання","Access may be restricted where use of the bot harms the service, other users, or the project. The developer is not responsible for problems caused by misuse or by third-party services.":"Доступ може бути обмежено, якщо використання бота шкодить сервісу, іншим користувачам або проєкту. Розробник не відповідає за проблеми, спричинені неправильним використанням або сторонніми сервісами.","5. Updates to these terms":"5. Оновлення цих умов","These terms may be updated as the bot changes. Continued use after an update means you agree to the revised terms.":"Ці умови можуть оновлюватися разом зі змінами бота. Продовжуючи користуватися ботом після оновлення, ви погоджуєтеся з новою редакцією умов.","Your information":"Ваша інформація","Policy":"Політика","An overview of privacy considerations when using Project Forsaken Bot.":"Огляд питань конфіденційності під час використання Project Forsaken Bot.","Information handled by the bot":"Інформація, яку обробляє бот","When you interact with a Discord bot, Discord provides information needed to handle the interaction. Depending on the bot’s enabled features, this can include Discord user, server, and channel identifiers, command input, and server configuration. YouTube notification features may also use public channel and video information.":"Коли ви взаємодієте з Discord-ботом, Discord передає інформацію, необхідну для обробки взаємодії. Залежно від увімкнених функцій бота, це можуть бути ідентифікатори користувачів, серверів і каналів Discord, введені команди та налаштування сервера. Функції сповіщень YouTube також можуть використовувати загальнодоступну інформацію про канали й відео.","How information is used":"Як використовується інформація","Information should be used only to provide, maintain, and troubleshoot the bot’s features. The exact information stored, how long it is kept, and whether it is shared with any other service depend on the bot’s implementation.":"Інформацію слід використовувати лише для надання, підтримки та усунення несправностей функцій бота. Точний перелік даних, що зберігаються, строк їх зберігання та можливе передавання іншим сервісам залежать від реалізації бота.","Data retention and requests":"Зберігання даних і запити","This page does not currently specify storage periods or a data-deletion process. Those details should be confirmed against the bot’s actual code and hosting setup before this policy is treated as complete.":"На цій сторінці наразі не вказано строки зберігання даних або процедуру їх видалення. Ці деталі слід перевірити за фактичним кодом бота та налаштуваннями хостингу, перш ніж вважати політику завершеною.","Transparency note: the previous version said that no personal data was collected. That statement has been removed because the website files alone do not verify what the bot stores or logs. The policy should be completed after checking the bot’s source code and database/logging setup.":"Примітка щодо прозорості: у попередній версії стверджувалося, що персональні дані не збираються. Це твердження прибрано, оскільки самі файли вебсайту не підтверджують, які дані бот зберігає або записує в журнали. Політику слід доповнити після перевірки вихідного коду бота, бази даних і системи журналювання.","Settings":"Налаштування","Language":"Мова","Choose your preferred language":"Оберіть мову вебсайту","Choose language":"Оберіть мову","Theme":"Тема","Switch between dark and light mode":"Перемикайтеся між темним і світлим режимами","Dark on":"Темний режим","Light on":"Світлий режим","Color themes":"Кольорові теми","Browse palettes by collection, or make your own":"Переглядайте палітри за категоріями або створіть власну","Essentials":"Основні","Nature":"Природа","Metallics":"Металіки","Vibrant":"Яскраві","Gradients":"Градієнти","Holidays":"Свята","Custom":"Власні","Single color":"Один колір","Custom gradient":"Власний градієнт","Start":"Початок","End":"Кінець","Sounds":"Звуки","Startup and button hover sounds":"Звук запуску та наведення на кнопки","On":"Увімкнено","Off":"Вимкнено","Visual effects":"Візуальні ефекти","Animated background and floating particles":"Анімований фон і рухомі частинки","About":"Про сайт","Information about this website":"Інформація про цей вебсайт","Show":"Показати","Hide":"Приховати","Project Forsaken is a Discord bot project by 0twbo. This website contains the bot invite, project links, updates, terms, and privacy information.":"Project Forsaken — це проєкт Discord-бота від 0twbo. На цьому вебсайті є запрошення бота, посилання на проєкт, оновлення, умови використання та інформація про конфіденційність.","Blue":"Синій","Purple":"Фіолетовий","Emerald":"Смарагдовий","Rose":"Рожевий","Amber":"Бурштиновий","Red":"Червоний","Gold":"Золотий","Bronze":"Бронзовий","Steel":"Сталевий","Teal":"Бірюзовий","Lime":"Лаймовий","Cyan":"Блакитний","Magenta":"Пурпуровий","Orange":"Помаранчевий","Aurora gradient":"Градієнт «Аврора»","Sunset gradient":"Градієнт «Захід сонця»","Ocean gradient":"Градієнт «Океан»","Fire gradient":"Градієнт «Вогонь»","Candy gradient":"Градієнт «Цукерки»","Cosmic gradient":"Градієнт «Космос»","New Year":"Новий рік","Christmas":"Різдво","Halloween":"Гелловін","Valentine's Day":"День святого Валентина","Easter":"Великдень","Summer":"Літо","Essential color themes":"Основні кольорові теми","Nature color themes":"Природні кольорові теми","Metallic color themes":"Металеві кольорові теми","Vibrant color themes":"Яскраві кольорові теми","Gradient color themes":"Градієнтні теми","Holiday color themes":"Святкові кольорові теми","Custom colors and gradients":"Власні кольори та градієнти","Choose a custom accent color":"Виберіть власний акцентний колір","Custom gradient start color":"Початковий колір власного градієнта","Custom gradient end color":"Кінцевий колір власного градієнта"},"ru":{"Home":"Главная","Links":"Ссылки","Updates":"Обновления","Terms":"Условия","Privacy":"Конфиденциальность","Main navigation":"Главная навигация","Open settings":"Открыть настройки","Close settings":"Закрыть настройки","Discord bot":"Discord-бот","A Discord bot for YouTube notifications and useful server commands.":"Discord-бот для уведомлений YouTube и полезных команд сервера.","Live status not connected":"Статус в реальном времени не подключён","Check the Discord server for updates":"Следите за обновлениями на Discord-сервере","Invite the bot":"Пригласить бота","Join the server":"Присоединиться к серверу","Explore":"Обзор","Useful":"Полезные","Useful links":"Полезные ссылки","Find the project’s Discord server, GitHub profile, and YouTube channel.":"Найдите Discord-сервер проекта, профиль GitHub и канал YouTube.","Update log":"Журнал обновлений","See the changes and improvements made to the project website.":"Посмотрите изменения и улучшения сайта проекта.","Terms of service":"Условия использования","Read the basic rules for using Project Forsaken Bot.":"Ознакомьтесь с основными правилами использования Project Forsaken Bot.","Privacy policy":"Политика конфиденциальности","Review the current information about data handling and privacy.":"Ознакомьтесь с актуальной информацией об обработке данных и конфиденциальности.","Project Forsaken Bot ·":"Project Forsaken Bot ·","Built by 0twbo":"Создано 0twbo","Project directory":"Каталог проекта","Official places to find the project and follow its updates.":"Официальные страницы проекта и места, где можно следить за обновлениями.","Open profile":"Открыть профиль","Join":"Присоединиться","Watch":"Смотреть","Project website":"Сайт проекта","Back home":"На главную","Changelog":"История изменений","Update":"Обновления","Log":"Журнал","Website improvements and changes to Project Forsaken Bot.":"Улучшения сайта и изменения Project Forsaken Bot.","Added a dedicated Gradients collection with Aurora, Sunset, Ocean, Fire, Candy, and Cosmic palettes.":"Добавлена отдельная коллекция градиентов с палитрами «Аврора», «Закат», «Океан», «Огонь», «Конфеты» и «Космос».","Gradient themes now use real two-color blends across primary buttons, gradient headings, the PF brand mark, ambient accents, and particle colors.":"Градиентные темы теперь используют настоящие переходы между двумя цветами для основных кнопок, градиентных заголовков, логотипа PF, фоновой подсветки и частиц.","Added a custom gradient picker with separate start and end colors, saved across all five pages.":"Добавлен редактор собственного градиента с отдельными начальным и конечным цветами; выбор сохраняется на всех пяти страницах.","Added a Holidays collection with New Year, Christmas, Halloween, Valentine's Day, Easter, and Summer palettes.":"Добавлена коллекция праздничных палитр: Новый год, Рождество, Хэллоуин, День святого Валентина, Пасха и Лето.","Gradient and holiday themes work in both dark and light modes and retain the existing single-color themes.":"Градиентные и праздничные темы работают в тёмном и светлом режимах, а однотонные темы остаются доступными.","Reorganized the color picker into separate Essentials, Nature, Metallics, and Vibrant collections, plus a dedicated Custom section.":"Палитры разделены на отдельные коллекции: Основные, Природа, Металлики, Яркие и Пользовательские цвета.","Added five new palettes: Teal, Lime, Cyan, Magenta, and Orange.":"Добавлены пять новых палитр: бирюзовая, лаймовая, циановая, пурпурная и оранжевая.","Expanded the Settings dialog with a scrollable layout so every theme remains easy to browse on smaller screens.":"Диалог настроек получил прокрутку, чтобы темы было удобно просматривать даже на небольших экранах.","All 14 built-in themes and the custom picker continue to sync across all five pages and support dark and light modes.":"Все 14 встроенных тем и пользовательский редактор синхронизируются между пятью страницами и поддерживают тёмный и светлый режимы.","Added Gold, Bronze, and Steel built-in color themes.":"Добавлены встроенные цветовые темы «Золото», «Бронза» и «Сталь».","Each metallic palette has coordinated dark and light mode colors.":"Для каждой металлической палитры подобраны цвета для тёмного и светлого режимов.","New themes work with the existing custom color picker and save across all five pages.":"Новые темы работают с существующим редактором цвета и сохраняются на всех пяти страницах.","Added a Red color theme to the built-in palette selection.":"В набор встроенных палитр добавлена красная тема.","Added a custom color picker so you can choose your own accent color.":"Добавлен выбор собственного акцентного цвета.","Custom colors are saved and synced across all five website pages, with contrast-aware shades for readability in dark and light modes.":"Пользовательские цвета сохраняются и синхронизируются на всех пяти страницах; оттенки адаптируются для читаемости в тёмном и светлом режимах.","Added five selectable color palettes: Blue, Purple, Emerald, Rose, and Amber.":"Добавлены пять цветовых палитр: синяя, фиолетовая, изумрудная, розовая и янтарная.","Color choices update accents, buttons, highlights, glow effects, and particles across every page.":"Выбранный цвет меняет акценты, кнопки, подсветку, свечение и частицы на всех страницах.","Selected color themes are saved and remain active when navigating the website.":"Выбранные цветовые темы сохраняются и остаются активными при переходе между страницами.","Replaced the settings gear with a corrected centered Material Design icon.":"Шестерёнка настроек заменена исправленной и выровненной иконкой Material Design.","Restored the brand mark to plain PF text instead of the custom vector monogram.":"В логотип возвращён обычный текст PF вместо векторной монограммы.","Fixed blank icons by embedding SVG markup directly into each page instead of referencing an external SVG sprite.":"Исправлены пустые иконки: SVG-код теперь встроен непосредственно в каждую страницу вместо ссылки на внешний спрайт.","Improved compatibility when opening the site locally from extracted files.":"Улучшена совместимость при локальном открытии сайта из распакованных файлов.","Kept the shared icon styling consistent across all five pages.":"Сохранён единый стиль иконок на всех пяти страницах.","Replaced decorative text characters and emoji-style placeholders with a unified SVG icon set.":"Декоративные символы и эмодзи-заполнители заменены единым набором SVG-иконок.","Added matching SVG icons for navigation settings, page cards, social links, and action buttons.":"Добавлены согласованные SVG-иконки для настроек навигации, карточек страниц, социальных ссылок и кнопок действий.","Added dedicated GitHub, Discord, and YouTube brand marks.":"Добавлены отдельные логотипы GitHub, Discord и YouTube.","Added the Settings button and settings dialog to every page.":"На каждую страницу добавлены кнопка и диалог настроек.","Settings now stay consistent while navigating between pages.":"Настройки остаются одинаковыми при переходе между страницами.","Restored randomized particle sizes, speeds, and left-right drifting paths.":"Возвращены случайные размеры частиц, скорость и траектории движения влево-вправо.","Recorded the latest website refresh and usability improvements.":"Зафиксировано последнее обновление сайта и улучшения удобства.","Added the Update Log page.":"Добавлена страница журнала обновлений.","Added a custom Update Log icon.":"Добавлена собственная иконка журнала обновлений.","Improved website consistency.":"Улучшена согласованность оформления сайта.","Synced particle and glow effects.":"Синхронизированы эффекты частиц и свечения.","Added the Links page.":"Добавлена страница ссылок.","Added Terms of Service and Privacy cards.":"Добавлены карточки условий использования и политики конфиденциальности.","Improved button hover effects.":"Улучшены эффекты наведения на кнопки.","Added the animated background.":"Добавлен анимированный фон.","Added the particle system.":"Добавлена система частиц.","Updated the homepage layout.":"Обновлена структура главной страницы.","Website launched.":"Запуск сайта.","Public bot invite made available.":"Открыто публичное приглашение бота.","Project information":"Информация о проекте","Terms of":"Условия","Service":"Использования","Basic conditions for using Project Forsaken Bot.":"Основные условия использования Project Forsaken Bot.","1. Acceptable use":"1. Допустимое использование","Use the bot responsibly and only for its intended features. Do not abuse, spam, exploit, disrupt, or attempt to interfere with the bot or its services.":"Используйте бота ответственно и только по назначению. Не злоупотребляйте его функциями, не отправляйте спам, не используйте уязвимости и не пытайтесь нарушить работу бота или его сервисов.","2. Discord rules":"2. Правила Discord","Your use of the bot must also follow Discord’s Terms of Service and Community Guidelines. Server owners and administrators are responsible for choosing where the bot is added and what permissions it receives.":"Использование бота также должно соответствовать Условиям использования и Правилам сообщества Discord. Владельцы и администраторы серверов отвечают за то, куда добавляется бот и какие разрешения ему предоставляются.","3. Availability and changes":"3. Доступность и изменения","The bot is provided on an “as available” basis. Features may change, be interrupted, or be discontinued. No uninterrupted availability is promised.":"Бот предоставляется по принципу «при наличии». Функции могут изменяться, временно прерываться или прекращаться. Бесперебойная доступность не гарантируется.","4. Misuse":"4. Неправомерное использование","Access may be restricted where use of the bot harms the service, other users, or the project. The developer is not responsible for problems caused by misuse or by third-party services.":"Доступ может быть ограничен, если использование бота наносит вред сервису, другим пользователям или проекту. Разработчик не отвечает за проблемы, вызванные неправильным использованием или сторонними сервисами.","5. Updates to these terms":"5. Обновления этих условий","These terms may be updated as the bot changes. Continued use after an update means you agree to the revised terms.":"Эти условия могут обновляться по мере изменения бота. Продолжая пользоваться ботом после обновления, вы соглашаетесь с новой редакцией условий.","Your information":"Ваша информация","Policy":"Политика","An overview of privacy considerations when using Project Forsaken Bot.":"Обзор вопросов конфиденциальности при использовании Project Forsaken Bot.","Information handled by the bot":"Информация, обрабатываемая ботом","When you interact with a Discord bot, Discord provides information needed to handle the interaction. Depending on the bot’s enabled features, this can include Discord user, server, and channel identifiers, command input, and server configuration. YouTube notification features may also use public channel and video information.":"Когда вы взаимодействуете с Discord-ботом, Discord передаёт информацию, необходимую для обработки взаимодействия. В зависимости от включённых функций бота это могут быть идентификаторы пользователей, серверов и каналов Discord, введённые команды и настройки сервера. Функции уведомлений YouTube также могут использовать общедоступную информацию о каналах и видео.","How information is used":"Как используется информация","Information should be used only to provide, maintain, and troubleshoot the bot’s features. The exact information stored, how long it is kept, and whether it is shared with any other service depend on the bot’s implementation.":"Информация должна использоваться только для предоставления, поддержки и устранения неполадок функций бота. Точный перечень сохраняемых данных, срок их хранения и возможная передача другим сервисам зависят от реализации бота.","Data retention and requests":"Хранение данных и запросы","This page does not currently specify storage periods or a data-deletion process. Those details should be confirmed against the bot’s actual code and hosting setup before this policy is treated as complete.":"На этой странице пока не указаны сроки хранения данных или процедура их удаления. Эти сведения следует проверить по фактическому коду бота и настройкам хостинга, прежде чем считать политику завершённой.","Transparency note: the previous version said that no personal data was collected. That statement has been removed because the website files alone do not verify what the bot stores or logs. The policy should be completed after checking the bot’s source code and database/logging setup.":"Примечание о прозрачности: в предыдущей версии утверждалось, что персональные данные не собираются. Это утверждение удалено, поскольку одни только файлы сайта не подтверждают, какие данные бот хранит или записывает в журналы. Политику следует дополнить после проверки исходного кода бота, базы данных и системы журналирования.","Settings":"Настройки","Language":"Язык","Choose your preferred language":"Выберите язык сайта","Choose language":"Выбрать язык","Theme":"Тема","Switch between dark and light mode":"Переключение между тёмным и светлым режимами","Dark on":"Тёмная тема","Light on":"Светлая тема","Color themes":"Цветовые темы","Browse palettes by collection, or make your own":"Просматривайте палитры по категориям или создайте свою","Essentials":"Основные","Nature":"Природа","Metallics":"Металлики","Vibrant":"Яркие","Gradients":"Градиенты","Holidays":"Праздники","Custom":"Свои","Single color":"Один цвет","Custom gradient":"Свой градиент","Start":"Начало","End":"Конец","Sounds":"Звуки","Startup and button hover sounds":"Звук запуска и наведения на кнопки","On":"Включено","Off":"Выключено","Visual effects":"Визуальные эффекты","Animated background and floating particles":"Анимированный фон и парящие частицы","About":"О сайте","Information about this website":"Информация об этом сайте","Show":"Показать","Hide":"Скрыть","Project Forsaken is a Discord bot project by 0twbo. This website contains the bot invite, project links, updates, terms, and privacy information.":"Project Forsaken — проект Discord-бота от 0twbo. На этом сайте находятся приглашение бота, ссылки проекта, обновления, условия использования и сведения о конфиденциальности.","Blue":"Синий","Purple":"Фиолетовый","Emerald":"Изумрудный","Rose":"Розовый","Amber":"Янтарный","Red":"Красный","Gold":"Золотой","Bronze":"Бронзовый","Steel":"Стальной","Teal":"Бирюзовый","Lime":"Лаймовый","Cyan":"Голубой","Magenta":"Пурпурный","Orange":"Оранжевый","Aurora gradient":"Градиент «Аврора»","Sunset gradient":"Градиент «Закат»","Ocean gradient":"Градиент «Океан»","Fire gradient":"Градиент «Огонь»","Candy gradient":"Градиент «Конфеты»","Cosmic gradient":"Градиент «Космос»","New Year":"Новый год","Christmas":"Рождество","Halloween":"Хэллоуин","Valentine's Day":"День святого Валентина","Easter":"Пасха","Summer":"Лето","Essential color themes":"Основные цветовые темы","Nature color themes":"Природные цветовые темы","Metallic color themes":"Металлические цветовые темы","Vibrant color themes":"Яркие цветовые темы","Gradient color themes":"Градиентные темы","Holiday color themes":"Праздничные цветовые темы","Custom colors and gradients":"Свои цвета и градиенты","Choose a custom accent color":"Выберите свой акцентный цвет","Custom gradient start color":"Начальный цвет своего градиента","Custom gradient end color":"Конечный цвет своего градиента"}};

  Object.assign(translations.uk, {
    'Added multi-select particle effects to the Theme Creator, so custom themes can combine several particle types.': 'Додано вибір кількох типів частинок у Створювачі тем, щоб поєднувати різні ефекти в одній темі.', 'Particle counts are reduced proportionally as more types are selected to keep the screen balanced.': 'Кількість частинок кожного типу пропорційно зменшується зі збільшенням кількості вибраних типів.',
    'Choose particle types (Ctrl/Cmd-click for multiple)': 'Типи частинок', 'Particle effect': 'Типи частинок',"Discord server":"Discord-сервер","Added language selection in Settings with English, Ukrainian, and Russian translations.":"Додано вибір мови в налаштуваннях: англійська, українська та російська.","Language choice is saved and stays in sync across all five pages.":"Вибір мови зберігається та синхронізується на всіх п’яти сторінках.","Translated navigation, page content, update log, terms, privacy information, and Settings labels.":"Перекладено навігацію, вміст сторінок, журнал оновлень, умови, інформацію про конфіденційність і підписи налаштувань.","Changed theme collections into expandable accordion sections to keep Settings compact.":"Колекції тем перетворено на розгортні секції-акордеони, щоб зробити налаштування компактнішими."});
  Object.assign(translations.ru, {
    'Added multi-select particle effects to the Theme Creator, so custom themes can combine several particle types.': 'Добавлен выбор нескольких типов частиц в Создателе тем, чтобы объединять разные эффекты в одной теме.', 'Particle counts are reduced proportionally as more types are selected to keep the screen balanced.': 'Количество частиц каждого типа пропорционально уменьшается при выборе большего числа типов.',
    'Choose particle types (Ctrl/Cmd-click for multiple)': 'Типы частиц', 'Particle effect': 'Типы частиц',"Discord server":"Discord-сервер","Added language selection in Settings with English, Ukrainian, and Russian translations.":"Добавлен выбор языка в настройках: английский, украинский и русский.","Language choice is saved and stays in sync across all five pages.":"Выбор языка сохраняется и синхронизируется на всех пяти страницах.","Translated navigation, page content, update log, terms, privacy information, and Settings labels.":"Переведены навигация, содержимое страниц, журнал обновлений, условия, информация о конфиденциальности и подписи настроек.","Changed theme collections into expandable accordion sections to keep Settings compact.":"Коллекции тем превращены в раскрывающиеся секции-аккордеоны, чтобы сделать настройки компактнее."});
  Object.assign(translations.uk, {
    'Added multi-select particle effects to the Theme Creator, so custom themes can combine several particle types.': 'Додано вибір кількох типів частинок у Створювачі тем, щоб поєднувати різні ефекти в одній темі.', 'Particle counts are reduced proportionally as more types are selected to keep the screen balanced.': 'Кількість частинок кожного типу пропорційно зменшується зі збільшенням кількості вибраних типів.',
    "Color point": "Колірна точка",
    "Point": "Точка",
    "Add color point": "Додати колірну точку",
    "Remove last point": "Видалити останню точку",
    "Custom gradient · 2–5 color points": "Власний градієнт · 2–5 кольорових точок",
    "Expanded gradient palettes to support multiple color stops instead of being limited to two.": "Розширено градієнтні палітри: тепер вони підтримують кілька кольорових переходів замість обмеження двома кольорами.",
    "Updated the Christmas gradient to use three ordered colors: green, white, and red.": "Різдвяний градієнт тепер використовує три кольори по черзі: зелений, білий і червоний.",
    "Added an editable custom gradient builder with 2–5 color points, with settings saved across all five pages.": "Додано редактор власного градієнта з 2–5 кольоровими точками; налаштування зберігаються на всіх п’яти сторінках.",
    "Replaced the usual floating particles with falling snowflakes while the Christmas theme is selected; all other themes keep their original particle behavior.": "Під час вибору різдвяної теми звичайні частинки замінюються сніжинками, що падають; усі інші теми зберігають попередню поведінку частинок."
  });
  Object.assign(translations.ru, {
    'Added multi-select particle effects to the Theme Creator, so custom themes can combine several particle types.': 'Добавлен выбор нескольких типов частиц в Создателе тем, чтобы объединять разные эффекты в одной теме.', 'Particle counts are reduced proportionally as more types are selected to keep the screen balanced.': 'Количество частиц каждого типа пропорционально уменьшается при выборе большего числа типов.',
    "Color point": "Цветовая точка",
    "Point": "Точка",
    "Add color point": "Добавить цветовую точку",
    "Remove last point": "Удалить последнюю точку",
    "Custom gradient · 2–5 color points": "Свой градиент · 2–5 цветовых точек",
    "Expanded gradient palettes to support multiple color stops instead of being limited to two.": "Градиентные палитры теперь поддерживают несколько цветовых переходов вместо ограничения двумя цветами.",
    "Updated the Christmas gradient to use three ordered colors: green, white, and red.": "Рождественский градиент теперь использует три цвета по порядку: зелёный, белый и красный.",
    "Added an editable custom gradient builder with 2–5 color points, with settings saved across all five pages.": "Добавлен редактор градиентов с 2–5 цветовыми точками; настройки сохраняются на всех пяти страницах.",
    "Replaced the usual floating particles with falling snowflakes while the Christmas theme is selected; all other themes keep their original particle behavior.": "При выборе рождественской темы обычные частицы заменяются падающими снежинками; остальные темы сохраняют прежнее поведение частиц."
  });
  Object.assign(translations.uk, {
    'Added multi-select particle effects to the Theme Creator, so custom themes can combine several particle types.': 'Додано вибір кількох типів частинок у Створювачі тем, щоб поєднувати різні ефекти в одній темі.', 'Particle counts are reduced proportionally as more types are selected to keep the screen balanced.': 'Кількість частинок кожного типу пропорційно зменшується зі збільшенням кількості вибраних типів.',
    'Theme Creator': 'Створювач тем', 'Create a reusable theme with colors and particles.': 'Створіть власну тему з кольорами та ефектами частинок.',
    'Theme name': 'Назва теми', 'Give your theme a name': 'Дайте темі назву', 'Theme style': 'Стиль теми',
    'Single color': 'Один колір', 'Gradient': 'Градієнт', 'Particle effect': 'Ефект частинок', 'Particle types (Ctrl/Cmd-click for multiple)': 'Типи частинок (Ctrl/Cmd-клік для вибору кількох)',
    'Default particles': 'Стандартні частинки', 'Rain': 'Дощ', 'Snow': 'Сніг', 'Stars': 'Зірки', 'Bubbles': 'Бульбашки', 'Leaves': 'Листя',
    'Save theme': 'Зберегти тему', 'Saved themes': 'Збережені теми', 'Apply': 'Застосувати', 'Delete': 'Видалити',
    'No saved themes yet. Create one above.': 'Поки немає збережених тем. Створіть першу вище.',
    'Enter a theme name first.': 'Спочатку введіть назву теми.', 'You can save up to 50 themes.': 'Можна зберегти до 50 тем.',
    'Theme saved.': 'Тему збережено.', 'Theme deleted.': 'Тему видалено.', 'Saved theme': 'Збережена тема',
    'Your saved themes stay available on this browser and across all website pages.': 'Збережені теми доступні в цьому браузері на всіх сторінках сайту.'
  });
  Object.assign(translations.ru, {
    'Added multi-select particle effects to the Theme Creator, so custom themes can combine several particle types.': 'Добавлен выбор нескольких типов частиц в Создателе тем, чтобы объединять разные эффекты в одной теме.', 'Particle counts are reduced proportionally as more types are selected to keep the screen balanced.': 'Количество частиц каждого типа пропорционально уменьшается при выборе большего числа типов.',
    'Theme Creator': 'Создатель тем', 'Create a reusable theme with colors and particles.': 'Создайте собственную тему с цветами и эффектами частиц.',
    'Theme name': 'Название темы', 'Give your theme a name': 'Дайте теме название', 'Theme style': 'Стиль темы',
    'Single color': 'Один цвет', 'Gradient': 'Градиент', 'Particle effect': 'Эффект частиц', 'Particle types (Ctrl/Cmd-click for multiple)': 'Типы частиц (Ctrl/Cmd-клик для выбора нескольких)',
    'Default particles': 'Стандартные частицы', 'Rain': 'Дождь', 'Snow': 'Снег', 'Stars': 'Звёзды', 'Bubbles': 'Пузыри', 'Leaves': 'Листья',
    'Save theme': 'Сохранить тему', 'Saved themes': 'Сохранённые темы', 'Apply': 'Применить', 'Delete': 'Удалить',
    'No saved themes yet. Create one above.': 'Пока нет сохранённых тем. Создайте первую выше.',
    'Enter a theme name first.': 'Сначала введите название темы.', 'You can save up to 50 themes.': 'Можно сохранить до 50 тем.',
    'Theme saved.': 'Тема сохранена.', 'Theme deleted.': 'Тема удалена.', 'Saved theme': 'Сохранённая тема',
    'Your saved themes stay available on this browser and across all website pages.': 'Сохранённые темы доступны в этом браузере на всех страницах сайта.'
  });

  Object.assign(translations.uk, {
    'Added multi-select particle effects to the Theme Creator, so custom themes can combine several particle types.': 'Додано вибір кількох типів частинок у Створювачі тем, щоб поєднувати різні ефекти в одній темі.', 'Particle counts are reduced proportionally as more types are selected to keep the screen balanced.': 'Кількість частинок кожного типу пропорційно зменшується зі збільшенням кількості вибраних типів.',
    'Replaced emoji leaves with crisp inline SVG leaf particles.': 'Емодзі-листя замінено чіткими SVG-частинками у формі листків.',
    'Increased the number of falling leaves and made them drift slightly faster.': 'Збільшено кількість листків, що падають, і трохи прискорено їхній рух.',
    'Refined the New Year, Summer, Sunset, and Candy gradients with richer multi-stop color palettes.': 'Оновлено градієнти Нового року, Літа, Заходу сонця та Цукерок: палітри тепер мають насиченіші переходи між кількома кольорами.',
    'Made the Aurora theme animate slowly, with flowing color transitions inspired by moving northern lights.': 'Тема «Аврора» отримала повільну анімацію плавних переходів кольорів, натхненну рухом північного сяйва.',
    'Added the Theme Creator to build reusable single-color or multi-stop gradient themes.': 'Додано «Створювач тем» для створення власних однотонних тем або градієнтів із кількома кольоровими точками.',
    'Added particle presets: default particles, rain, snow, stars, bubbles, and falling leaves.': 'Додано набори частинок: стандартні частинки, дощ, сніг, зорі, бульбашки та листя, що падає.',
    'Added a saved theme library with Apply and Delete actions; saved themes persist across all five pages in the same browser.': 'Додано бібліотеку збережених тем із діями «Застосувати» та «Видалити»; теми доступні на всіх п’яти сторінках у цьому браузері.'
  });
  Object.assign(translations.ru, {
    'Added multi-select particle effects to the Theme Creator, so custom themes can combine several particle types.': 'Добавлен выбор нескольких типов частиц в Создателе тем, чтобы объединять разные эффекты в одной теме.', 'Particle counts are reduced proportionally as more types are selected to keep the screen balanced.': 'Количество частиц каждого типа пропорционально уменьшается при выборе большего числа типов.',
    'Replaced emoji leaves with crisp inline SVG leaf particles.': 'Эмодзи-листья заменены чёткими SVG-частицами в форме листьев.',
    'Increased the number of falling leaves and made them drift slightly faster.': 'Увеличено количество падающих листьев и немного ускорено их движение.',
    'Refined the New Year, Summer, Sunset, and Candy gradients with richer multi-stop color palettes.': 'Улучшены градиенты Нового года, Лета, Заката и Конфет: палитры получили более насыщенные переходы между несколькими цветами.',
    'Made the Aurora theme animate slowly, with flowing color transitions inspired by moving northern lights.': 'Тема «Аврора» получила плавную медленную анимацию цветовых переходов, напоминающую движение северного сияния.',
    'Added the Theme Creator to build reusable single-color or multi-stop gradient themes.': 'Добавлен «Создатель тем» для создания собственных одноцветных тем и градиентов с несколькими цветовыми точками.',
    'Added particle presets: default particles, rain, snow, stars, bubbles, and falling leaves.': 'Добавлены наборы частиц: стандартные частицы, дождь, снег, звёзды, пузыри и падающие листья.',
    'Added a saved theme library with Apply and Delete actions; saved themes persist across all five pages in the same browser.': 'Добавлена библиотека сохранённых тем с действиями «Применить» и «Удалить»; темы доступны на всех пяти страницах в этом браузере.'
  });

  Object.assign(translations.uk, {
    'Added multi-select particle effects to the Theme Creator, so custom themes can combine several particle types.': 'Додано вибір кількох типів частинок у Створювачі тем, щоб поєднувати різні ефекти в одній темі.', 'Particle counts are reduced proportionally as more types are selected to keep the screen balanced.': 'Кількість частинок кожного типу пропорційно зменшується зі збільшенням кількості вибраних типів.',
    'Create a reusable theme with colors, patterns, particles, and overlays.': 'Створіть власну тему з кольорами, візерунками, частинками та ефектами накладання.',
    'Pattern preview': 'Попередній перегляд візерунка', 'Pattern': 'Візерунок', 'Pattern type': 'Тип візерунка', 'Checkerboard': 'Шахівниця', 'Dots': 'Крапки',
    'Diagonal stripes': 'Діагональні смуги', 'Grid': 'Сітка', 'Crystals': 'Кристали',
    'Crosshatch': 'Перехресна штриховка', 'Pattern color': 'Колір візерунка', 'Background color': 'Колір фону',
    'Overlay effect': 'Ефект накладання', 'None': 'Немає', 'Clear Glass': 'Прозоре скло', 'Frosted Glass': 'Матове скло',
    'Soft Glow': 'М’яке сяйво', 'Vignette': 'Віньєтка', 'Holographic Sheen': 'Голографічний блиск', 'Film Grain': 'Плівкове зерно',
    'Added Pattern as a Theme Creator style, with Waves, Checkerboard, Dots, Diagonal Stripes, Grid, Hexagons, Topographic Contours, and Crosshatch.': 'Додано стиль «Візерунок» у Створювач тем із хвилями, шахівницею, крапками, діагональними смугами, сіткою, шестикутниками, топографічними контурами та перехресною штриховкою.',
    'Added independent pattern and background color controls with a live pattern preview.': 'Додано окремі налаштування кольорів візерунка й фону з попереднім переглядом у реальному часі.',
    'Added overlay effects: Clear Glass, Frosted Glass, Soft Glow, Vignette, Holographic Sheen, and Film Grain.': 'Додано ефекти накладання: прозоре скло, матове скло, м’яке сяйво, віньєтка, голографічний блиск і плівкове зерно.',
    'Saved themes now remember their pattern, particle preset, and overlay effect, and older saved themes remain compatible.': 'Збережені теми тепер запам’ятовують візерунок, набір частинок та ефект накладання; старі збережені теми залишаються сумісними.'
  });
  Object.assign(translations.ru, {
    'Added multi-select particle effects to the Theme Creator, so custom themes can combine several particle types.': 'Добавлен выбор нескольких типов частиц в Создателе тем, чтобы объединять разные эффекты в одной теме.', 'Particle counts are reduced proportionally as more types are selected to keep the screen balanced.': 'Количество частиц каждого типа пропорционально уменьшается при выборе большего числа типов.',
    'Create a reusable theme with colors, patterns, particles, and overlays.': 'Создайте собственную тему с цветами, узорами, частицами и эффектами наложения.',
    'Pattern preview': 'Предпросмотр узора', 'Pattern': 'Узор', 'Pattern type': 'Тип узора', 'Checkerboard': 'Шахматная доска', 'Dots': 'Точки',
    'Diagonal stripes': 'Диагональные полосы', 'Grid': 'Сетка', 'Crystals': 'Кристаллы',
    'Crosshatch': 'Перекрёстная штриховка', 'Pattern color': 'Цвет узора', 'Background color': 'Цвет фона',
    'Overlay effect': 'Эффект наложения', 'None': 'Нет', 'Clear Glass': 'Прозрачное стекло', 'Frosted Glass': 'Матовое стекло',
    'Soft Glow': 'Мягкое свечение', 'Vignette': 'Виньетка', 'Holographic Sheen': 'Голографический блеск', 'Film Grain': 'Зернистость плёнки',
    'Added Pattern as a Theme Creator style, with Waves, Checkerboard, Dots, Diagonal Stripes, Grid, Hexagons, Topographic Contours, and Crosshatch.': 'Добавлен стиль «Узор» в Создателе тем: волны, шахматная доска, точки, диагональные полосы, сетка, шестиугольники, топографические контуры и перекрёстная штриховка.',
    'Added independent pattern and background color controls with a live pattern preview.': 'Добавлены отдельные настройки цвета узора и фона с предварительным просмотром в реальном времени.',
    'Added overlay effects: Clear Glass, Frosted Glass, Soft Glow, Vignette, Holographic Sheen, and Film Grain.': 'Добавлены эффекты наложения: прозрачное стекло, матовое стекло, мягкое свечение, виньетка, голографический блеск и зернистость плёнки.',
    'Saved themes now remember their pattern, particle preset, and overlay effect, and older saved themes remain compatible.': 'Сохранённые темы теперь запоминают узор, набор частиц и эффект наложения; старые сохранённые темы остаются совместимыми.'
  });


  Object.assign(translations.uk, {
    'Added multi-select particle effects to the Theme Creator, so custom themes can combine several particle types.': 'Додано вибір кількох типів частинок у Створювачі тем, щоб поєднувати різні ефекти в одній темі.', 'Particle counts are reduced proportionally as more types are selected to keep the screen balanced.': 'Кількість частинок кожного типу пропорційно зменшується зі збільшенням кількості вибраних типів.',
    'Open settings (Alt + C)': 'Відкрити налаштування (Alt + C)',
    'Close settings (Esc)': 'Закрити налаштування (Esc)',
    'Keyboard shortcuts: Alt + C opens Settings · Esc closes popups.': 'Клавіші швидкого доступу: Alt + C відкриває налаштування · Esc закриває спливні вікна.',
    'Removed Waves and Topographic Contours from Pattern choices and renamed Hexagons to Crystals.': 'Прибрано хвилі й топографічні контури зі списку візерунків, а шестикутники перейменовано на кристали.',
    'Added keyboard shortcuts: Alt + C opens Settings, and Esc closes the active popup.': 'Додано клавіші швидкого доступу: Alt + C відкриває налаштування, а Esc закриває активне спливне вікно.'
  });
  Object.assign(translations.ru, {
    'Added multi-select particle effects to the Theme Creator, so custom themes can combine several particle types.': 'Добавлен выбор нескольких типов частиц в Создателе тем, чтобы объединять разные эффекты в одной теме.', 'Particle counts are reduced proportionally as more types are selected to keep the screen balanced.': 'Количество частиц каждого типа пропорционально уменьшается при выборе большего числа типов.',
    'Open settings (Alt + C)': 'Открыть настройки (Alt + C)',
    'Close settings (Esc)': 'Закрыть настройки (Esc)',
    'Keyboard shortcuts: Alt + C opens Settings · Esc closes popups.': 'Горячие клавиши: Alt + C открывает настройки · Esc закрывает всплывающие окна.',
    'Removed Waves and Topographic Contours from Pattern choices and renamed Hexagons to Crystals.': 'Удалены волны и топографические контуры из списка узоров, а шестиугольники переименованы в кристаллы.',
    'Added keyboard shortcuts: Alt + C opens Settings, and Esc closes the active popup.': 'Добавлены горячие клавиши: Alt + C открывает настройки, а Esc закрывает активное всплывающее окно.'
  });

  Object.assign(translations.uk, {
    'Secret': 'Секрет', 'Hacker Theme': 'Тема хакера', 'Code rain': 'Дощ із коду', 'Code particle color': 'Колір частинок коду',
    'ACCESS GRANTED': 'ДОСТУП ДОЗВОЛЕНО', 'SOMETHING HAS BEEN UNLOCKED': 'ЩОСЬ БУЛО РОЗБЛОКОВАНО', 'A NEW PAGE IS AVAILABLE': 'ДОСТУПНА НОВА СТОРІНКА',
  });
  Object.assign(translations.ru, {
    'Secret': 'Секрет', 'Hacker Theme': 'Тема хакера', 'Code rain': 'Дождь из кода', 'Code particle color': 'Цвет частиц кода',
    'ACCESS GRANTED': 'ДОСТУП РАЗРЕШЁН', 'SOMETHING HAS BEEN UNLOCKED': 'ЧТО-ТО БЫЛО РАЗБЛОКИРОВАНО', 'A NEW PAGE IS AVAILABLE': 'ДОСТУПНА НОВАЯ СТРАНИЦА',
  });


  Object.assign(translations.uk, {
    'Terminal': 'Термінал', 'System console': 'Системна консоль', 'A small command interface for the Project Forsaken website.': 'Невеликий командний інтерфейс вебсайту Project Forsaken.',
    'Type "help" to list available commands.': 'Введіть "help", щоб переглянути доступні команди.', 'Enter a command...': 'Введіть команду...', 'Run': 'Виконати',
    'Project Forsaken console ready.': 'Консоль Project Forsaken готова.', 'Available commands:': 'Доступні команди:',
    'Show this command list': 'Показати список команд', 'Show website version': 'Показати версію вебсайту', 'Show active theme': 'Показати активну тему',
    'Apply a random theme': 'Застосувати випадкову тему', 'Clear terminal output': 'Очистити термінал', 'A little surprise': 'Невеликий сюрприз',
    'Website version:': 'Версія вебсайту:', 'Active theme:': 'Активна тема:', 'Applied theme:': 'Застосовано тему:',
    'Command not found:': 'Команду не знайдено:', 'Type "help" to see available commands.': 'Введіть "help", щоб переглянути доступні команди.',
    'No themes available.': 'Немає доступних тем.', 'A NEW PAGE IS AVAILABLE': 'ДОСТУПНА НОВА СТОРІНКА',
    'Added a sixth page.': 'Додано шосту сторінку.', 'Added a secret theme.': 'Додано секретну тему.', 'Added secret particles to Theme Creator.': 'Додано секретні частинки до Створювача тем.'
  });
  Object.assign(translations.ru, {
    'Terminal': 'Терминал', 'System console': 'Системная консоль', 'A small command interface for the Project Forsaken website.': 'Небольшой командный интерфейс сайта Project Forsaken.',
    'Type "help" to list available commands.': 'Введите "help", чтобы увидеть доступные команды.', 'Enter a command...': 'Введите команду...', 'Run': 'Выполнить',
    'Project Forsaken console ready.': 'Консоль Project Forsaken готова.', 'Available commands:': 'Доступные команды:',
    'Show this command list': 'Показать список команд', 'Show website version': 'Показать версию сайта', 'Show active theme': 'Показать активную тему',
    'Apply a random theme': 'Применить случайную тему', 'Clear terminal output': 'Очистить терминал', 'A little surprise': 'Небольшой сюрприз',
    'Website version:': 'Версия сайта:', 'Active theme:': 'Активная тема:', 'Applied theme:': 'Применена тема:',
    'Command not found:': 'Команда не найдена:', 'Type "help" to see available commands.': 'Введите "help", чтобы увидеть доступные команды.',
    'No themes available.': 'Нет доступных тем.', 'A NEW PAGE IS AVAILABLE': 'ДОСТУПНА НОВАЯ СТРАНИЦА',
    'Added a sixth page.': 'Добавлена шестая страница.', 'Added a secret theme.': 'Добавлена секретная тема.', 'Added secret particles to Theme Creator.': 'Добавлены секретные частицы в Создатель тем.'
  });

  const availableLanguages = ['en', 'uk', 'ru'];
  const originalTextNodes = new WeakMap();
  const originalAttributes = new WeakMap();
  const originalDocumentTitle = document.title;
  const originalMetaDescription = document.querySelector('meta[name="description"]')?.content || '';
  const t = (phrase) => (translations[preferences.language] && translations[preferences.language][phrase]) || phrase;

  function translateDocument() {
    const dictionary = translations[preferences.language] || {};
    document.documentElement.lang = preferences.language;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const parent = node.parentElement;
      if (!parent || parent.closest('script,style,svg,select,option,[data-i18n-skip]')) continue;
      if (!originalTextNodes.has(node)) originalTextNodes.set(node, node.nodeValue);
      const original = originalTextNodes.get(node);
      const trimmed = original.trim();
      if (!trimmed) continue;
      const translated = dictionary[trimmed] || trimmed;
      const leading = original.match(/^\s*/)?.[0] || '';
      const trailing = original.match(/\s*$/)?.[0] || '';
      node.nodeValue = `${leading}${translated}${trailing}`;
    }

    document.querySelectorAll('[aria-label],[title],[placeholder]').forEach((element) => {
      let saved = originalAttributes.get(element);
      if (!saved) { saved = {}; originalAttributes.set(element, saved); }
      ['aria-label', 'title', 'placeholder'].forEach((attribute) => {
        if (!element.hasAttribute(attribute)) return;
        if (!(attribute in saved)) saved[attribute] = element.getAttribute(attribute);
        const original = saved[attribute];
        element.setAttribute(attribute, dictionary[original] || original);
      });
    });

    const titleKey = originalDocumentTitle;
    const pageTitles = {
      'Links · Project Forsaken': { uk: 'Посилання · Project Forsaken', ru: 'Ссылки · Project Forsaken' },
      'Update Log · Project Forsaken': { uk: 'Журнал оновлень · Project Forsaken', ru: 'Журнал обновлений · Project Forsaken' },
      'Terms of Service · Project Forsaken': { uk: 'Умови використання · Project Forsaken', ru: 'Условия использования · Project Forsaken' },
      'Privacy Policy · Project Forsaken': { uk: 'Політика конфіденційності · Project Forsaken', ru: 'Политика конфиденциальности · Project Forsaken' },
      'Project Forsaken Bot': { uk: 'Project Forsaken Bot', ru: 'Project Forsaken Bot' }
    };
    document.title = pageTitles[titleKey]?.[preferences.language] || titleKey;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      const descriptions = {
        'Terms for using Project Forsaken Bot.': { uk: 'Умови використання Project Forsaken Bot.', ru: 'Условия использования Project Forsaken Bot.' },
        'Privacy information for Project Forsaken Bot.': { uk: 'Інформація про конфіденційність Project Forsaken Bot.', ru: 'Информация о конфиденциальности Project Forsaken Bot.' },
        'Project Forsaken Bot — Discord commands and YouTube notifications.': { uk: 'Project Forsaken Bot — команди Discord і сповіщення YouTube.', ru: 'Project Forsaken Bot — команды Discord и уведомления YouTube.' }
      };
      const original = originalMetaDescription;
      meta.content = descriptions[original]?.[preferences.language] || original;
    }
  }

  const gradientPalettes = {
    'gradient-aurora': ['#0b9f9a', '#28d9b5', '#4b8fe8', '#8255d9', '#2b286f'],
    'gradient-sunset': ['#3b286f', '#a54378', '#ed705e', '#ffad5a', '#ffe09a'],
    'gradient-ocean': ['#104b91', '#087fbd', '#18bfd0', '#79e1d2'],
    'gradient-fire': ['#711f42', '#cf3548', '#f16b35', '#ffc15c'],
    'gradient-candy': ['#ef64b6', '#c25de0', '#8067e8', '#66cbe0', '#ffc0df'],
    'gradient-cosmic': ['#171b59', '#422a91', '#8747bf', '#e05aa8'],
    'holiday-new-year': ['#101a43', '#234c91', '#c59a43', '#f5df9b', '#fff5d6'],
    'holiday-christmas': ['#176b48', '#ffffff', '#c9364b'],
    'holiday-halloween': ['#5a2a91', '#ef8424'],
    'holiday-valentines': ['#e94c83', '#9144c8'],
    'holiday-easter': ['#a27add', '#55c9a5'],
    'holiday-summer': ['#007f86', '#16b8bd', '#35a8e0', '#ffd166', '#ff765e']
  };
  let hackerUnlocked = readPref('hacker-unlocked', false);
  const terminalNavLinks = [...document.querySelectorAll('[data-secret-terminal-nav]')];
  const isTerminalPage = Boolean(document.querySelector('.nav a[aria-current="page"][href="terminal.html"]'));
  const syncTerminalNav = () => terminalNavLinks.forEach((link) => { link.hidden = !hackerUnlocked; });
  syncTerminalNav();
  if (isTerminalPage && !hackerUnlocked) window.location.replace('index.html');
  const availableAccents = ['blue', 'purple', 'emerald', 'rose', 'amber', 'red', 'gold', 'bronze', 'steel', 'teal', 'lime', 'cyan', 'magenta', 'orange', ...Object.keys(gradientPalettes), 'gradient-custom', ...(hackerUnlocked ? ['hacker'] : [])];
  const isHexColor = (value) => /^#[0-9a-f]{6}$/i.test(value);
  const savedAccent = readValue('accent-theme', 'blue');
  const savedCustomColor = readValue('custom-accent', '#328cff');
  const savedGradientStart = readValue('custom-gradient-start', '#328cff');
  const savedGradientEnd = readValue('custom-gradient-end', '#a855f7');
  let parsedGradientStops = null;
  try { parsedGradientStops = JSON.parse(readValue('custom-gradient-stops', 'null')); } catch { parsedGradientStops = null; }
  const validGradientStops = Array.isArray(parsedGradientStops)
    && parsedGradientStops.length >= 2 && parsedGradientStops.length <= 5
    && parsedGradientStops.every((color) => typeof color === 'string' && isHexColor(color));
  const particlePresets = ['default', 'rain', 'snow', 'stars', 'bubbles', 'leaves', 'code'];
  const patternTypes = ['checkerboard', 'dots', 'stripes', 'grid', 'crystals', 'crosshatch'];
  const legacyPatternTypes = { waves: 'stripes', topography: 'grid', hexagons: 'crystals' };
  const normalizePatternType = (type) => patternTypes.includes(type) ? type : (legacyPatternTypes[type] || 'checkerboard');
  const overlayEffects = ['none', 'clear-glass', 'frosted-glass', 'soft-glow', 'vignette', 'holographic', 'film-grain'];
  let savedThemes = [];
  try {
    const parsedThemes = JSON.parse(readValue('saved-themes', '[]'));
    if (Array.isArray(parsedThemes)) {
      savedThemes = parsedThemes.filter((theme) => {
        if (!theme || typeof theme !== 'object' || typeof theme.id !== 'string' || !/^[a-z0-9-]{1,64}$/i.test(theme.id)
          || typeof theme.name !== 'string' || !theme.name.trim() || !(particlePresets.includes(theme.particles) || (Array.isArray(theme.particles) && theme.particles.length > 0 && theme.particles.every((item) => particlePresets.includes(item))))
          || !overlayEffects.includes(theme.overlay || 'none')) return false;
        if (theme.mode === 'color') return isHexColor(theme.color);
        if (theme.mode === 'gradient') return Array.isArray(theme.stops) && theme.stops.length >= 2 && theme.stops.length <= 5 && theme.stops.every(isHexColor);
        if (theme.mode === 'pattern') { theme.patternType = normalizePatternType(theme.patternType); return isHexColor(theme.patternColor) && isHexColor(theme.patternBackground); }
        return false;
      }).slice(0, 50);
    }
  } catch { savedThemes = []; }
  const requestedSavedThemeId = readValue('saved-theme-id', '');
  const initialSavedTheme = savedThemes.find((theme) => theme.id === requestedSavedThemeId) || null;
  let storedParticleTypes = null;
  try { storedParticleTypes = JSON.parse(readValue('particle-types', 'null')); } catch { storedParticleTypes = null; }
  const initialParticleTypes = initialSavedTheme
    ? (Array.isArray(initialSavedTheme.particles) ? initialSavedTheme.particles : [initialSavedTheme.particles])
    : (Array.isArray(storedParticleTypes) ? storedParticleTypes.filter((item) => particlePresets.includes(item)) : [readValue('particle-preset', 'default')]);
  const initialGradientStops = initialSavedTheme?.mode === 'gradient'
    ? initialSavedTheme.stops.map((color) => color.toLowerCase())
    : validGradientStops
      ? parsedGradientStops.map((color) => color.toLowerCase())
      : [isHexColor(savedGradientStart) ? savedGradientStart : '#328cff', isHexColor(savedGradientEnd) ? savedGradientEnd : '#a855f7'];
  const preferences = {
    light: readPref('light-theme', false),
    language: availableLanguages.includes(readValue('language', 'en')) ? readValue('language', 'en') : 'en',
    accent: availableAccents.includes(savedAccent) || savedAccent === 'custom' ? savedAccent : 'blue',
    customColor: initialSavedTheme?.mode === 'color' ? initialSavedTheme.color.toLowerCase() : (isHexColor(savedCustomColor) ? savedCustomColor : '#328cff'),
    gradientStops: initialGradientStops,
    particlePreset: particlePresets.includes(initialParticleTypes[0]) ? initialParticleTypes[0] : 'default',
    codeParticleColor: isHexColor(readValue('code-particle-color', '#78ad81')) ? readValue('code-particle-color', '#78ad81').toLowerCase() : '#78ad81',
    patternActive: initialSavedTheme ? initialSavedTheme.mode === 'pattern' : readPref('pattern-active', false),
    patternType: initialSavedTheme?.mode === 'pattern' ? normalizePatternType(initialSavedTheme.patternType) : normalizePatternType(readValue('pattern-type', 'checkerboard')),
    patternColor: initialSavedTheme?.mode === 'pattern' ? initialSavedTheme.patternColor : (isHexColor(readValue('pattern-color', '#328cff')) ? readValue('pattern-color', '#328cff') : '#328cff'),
    patternBackground: initialSavedTheme?.mode === 'pattern' ? initialSavedTheme.patternBackground : (isHexColor(readValue('pattern-background', '#0b1426')) ? readValue('pattern-background', '#0b1426') : '#0b1426'),
    overlayEffect: overlayEffects.includes(initialSavedTheme?.overlay || readValue('overlay-effect', 'none')) ? (initialSavedTheme?.overlay || readValue('overlay-effect', 'none')) : 'none',
    savedThemeId: initialSavedTheme ? initialSavedTheme.id : '',
    sound: readPref('sound', true),
    effects: readPref('effects', true)
  };
  window.__pfThemeParticles = initialParticleTypes.length ? initialParticleTypes : ['default'];
  if (initialSavedTheme?.codeColor && isHexColor(initialSavedTheme.codeColor)) preferences.codeParticleColor = initialSavedTheme.codeColor.toLowerCase();
  if (initialSavedTheme) {
    preferences.accent = initialSavedTheme.mode === 'gradient' ? 'gradient-custom' : 'custom';
    preferences.patternActive = initialSavedTheme.mode === 'pattern';
    if (initialSavedTheme.mode === 'pattern') preferences.customColor = initialSavedTheme.patternColor;
  }

  const hexToRgb = (hex) => {
    const value = hex.replace('#', '');
    return {
      r: parseInt(value.slice(0, 2), 16),
      g: parseInt(value.slice(2, 4), 16),
      b: parseInt(value.slice(4, 6), 16)
    };
  };
  const rgbToHex = ({ r, g, b }) => `#${[r, g, b].map((part) => Math.round(part).toString(16).padStart(2, '0')).join('')}`;
  const mixColors = (firstHex, secondHex, secondWeight) => {
    const first = hexToRgb(firstHex);
    const second = hexToRgb(secondHex);
    const weight = Math.max(0, Math.min(1, secondWeight));
    return rgbToHex({
      r: first.r * (1 - weight) + second.r * weight,
      g: first.g * (1 - weight) + second.g * weight,
      b: first.b * (1 - weight) + second.b * weight
    });
  };
  const luminance = (hex) => {
    const channels = Object.values(hexToRgb(hex)).map((part) => {
      const value = part / 255;
      return value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4;
    });
    return .2126 * channels[0] + .7152 * channels[1] + .0722 * channels[2];
  };
  const contrastRatio = (firstHex, secondHex) => {
    const values = [luminance(firstHex), luminance(secondHex)].sort((a, b) => b - a);
    return (values[0] + .05) / (values[1] + .05);
  };
  const ensureContrast = (color, background, minimum) => {
    if (contrastRatio(color, background) >= minimum) return color;
    const target = luminance(background) > .5 ? '#000000' : '#ffffff';
    for (let step = 1; step <= 100; step += 1) {
      const candidate = mixColors(color, target, step / 100);
      if (contrastRatio(candidate, background) >= minimum) return candidate;
    }
    return target;
  };
  const rgbChannels = (hex) => {
    const { r, g, b } = hexToRgb(hex);
    return `${r}, ${g}, ${b}`;
  };
  const averageColors = (colors) => colors.slice(1).reduce(
    (average, color, index) => mixColors(average, color, 1 / (index + 2)), colors[0]
  );
  const gradientCss = (colors, angle = 135) => {
    const stops = colors.map((color, index) => `${color} ${Math.round(index / (colors.length - 1) * 100)}%`);
    return `linear-gradient(${angle}deg, ${stops.join(', ')})`;
  };
  const rgbaColor = (hex, alpha) => {
    const { r, g, b } = hexToRgb(hex);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  };
  function patternBackground(type, color, background) {
    const ink = rgbaColor(color, .48);
    const base = background;
    const patterns = {
      checkerboard: { image: `conic-gradient(${ink} 25%, transparent 0 50%, ${ink} 0 75%, transparent 0)`, size: '64px 64px' },
      dots: { image: `radial-gradient(${ink} 1.6px, transparent 1.9px)`, size: '26px 26px' },
      stripes: { image: `repeating-linear-gradient(135deg, transparent 0 13px, ${ink} 13px 15px, transparent 15px 28px)`, size: 'auto' },
      grid: { image: `linear-gradient(${ink} 1px, transparent 1px), linear-gradient(90deg, ${ink} 1px, transparent 1px)`, size: '36px 36px' },
      crystals: { image: `linear-gradient(30deg, transparent 24%, ${ink} 25%, ${ink} 26%, transparent 27%, transparent 74%, ${ink} 75%, ${ink} 76%, transparent 77%), linear-gradient(150deg, transparent 24%, ${ink} 25%, ${ink} 26%, transparent 27%, transparent 74%, ${ink} 75%, ${ink} 76%, transparent 77%), linear-gradient(90deg, transparent 24%, ${ink} 25%, ${ink} 26%, transparent 27%, transparent 74%, ${ink} 75%, ${ink} 76%, transparent 77%)`, size: '58px 100px' },
      crosshatch: { image: `repeating-linear-gradient(45deg, transparent 0 13px, ${ink} 13px 14px, transparent 14px 27px), repeating-linear-gradient(135deg, transparent 0 13px, ${ink} 13px 14px, transparent 14px 27px)`, size: 'auto' }
    };
    const pattern = patterns[normalizePatternType(type)];
    return { backgroundColor: rgbaColor(base, .16), backgroundImage: pattern.image, backgroundSize: pattern.size };
  }
  function paintPatternPreview(element, type, color, background) {
    if (!element) return;
    const style = patternBackground(type, color, background);
    element.style.backgroundColor = style.backgroundColor;
    element.style.backgroundImage = style.backgroundImage;
    element.style.backgroundSize = style.backgroundSize;
  }
  function applyThemeLayers() {
    if (themePatternLayer) {
      themePatternLayer.hidden = !preferences.patternActive || !preferences.effects;
      if (preferences.patternActive) paintPatternPreview(themePatternLayer, preferences.patternType, preferences.patternColor, preferences.patternBackground);
      else {
        themePatternLayer.style.backgroundImage = 'none';
        themePatternLayer.style.backgroundColor = 'transparent';
      }
    }
    const overlayLayer = document.getElementById('themeOverlay');
    if (overlayLayer) overlayLayer.dataset.effect = preferences.overlayEffect;
  }

  const getActiveGradientStops = () => preferences.accent === 'gradient-custom'
    ? preferences.gradientStops
    : gradientPalettes[preferences.accent] || null;

  function clearCustomAccentVariables() {
    [
      '--accent-light', '--accent', '--accent-strong', '--accent-rgb', '--accent-strong-rgb',
      '--brand-a', '--brand-b', '--border', '--bg-alt', '--bg-tint',
      '--gradient-start', '--gradient-end', '--accent-gradient', '--gradient-text', '--brand-gradient'
    ].forEach((name) => root.style.removeProperty(name));
  }

  function applyCustomAccentVariables() {
    const chosen = preferences.customColor;
    const lightMode = preferences.light;
    const background = lightMode ? '#e9f1ff' : '#080d18';
    const readableAccent = ensureContrast(chosen, background, 4.5);
    const buttonAccent = ensureContrast(chosen, '#ffffff', 4.5);
    const buttonLight = ensureContrast(mixColors(buttonAccent, '#ffffff', .09), '#ffffff', 4.5);
    const glowAccent = lightMode ? readableAccent : ensureContrast(mixColors(readableAccent, '#ffffff', .12), background, 4.5);
    const strongRgb = rgbChannels(buttonAccent);
    const accentRgb = rgbChannels(readableAccent);
    const backgroundAlt = lightMode ? mixColors('#d7e6ff', chosen, .055) : mixColors('#101c32', chosen, .10);
    const backgroundTint = lightMode ? mixColors('#eef5ff', chosen, .025) : mixColors('#0a1425', chosen, .075);

    root.style.setProperty('--accent-light', buttonLight);
    root.style.setProperty('--accent', glowAccent);
    root.style.setProperty('--accent-strong', buttonAccent);
    root.style.setProperty('--accent-rgb', accentRgb);
    root.style.setProperty('--accent-strong-rgb', strongRgb);
    root.style.setProperty('--brand-a', buttonLight);
    root.style.setProperty('--brand-b', buttonAccent);
    root.style.setProperty('--brand-gradient', `linear-gradient(145deg, ${buttonLight}, ${buttonAccent})`);
    root.style.setProperty('--border', `rgba(${accentRgb}, .2)`);
    root.style.setProperty('--bg-alt', backgroundAlt);
    root.style.setProperty('--bg-tint', backgroundTint);
  }

  function applyGradientAccentVariables() {
    const palette = getActiveGradientStops();
    if (!palette || palette.length < 2) return;

    const lightMode = preferences.light;
    const background = lightMode ? '#e9f1ff' : '#080d18';
    const blended = averageColors(palette);
    const readableStops = palette.map((color) => ensureContrast(color, background, 4.5));
    // Keep button labels readable even when a palette contains a very light stop such as Christmas white.
    const buttonStops = palette.map((color) => ensureContrast(color, '#ffffff', 4.5));
    const readableMiddle = ensureContrast(blended, background, 4.5);
    const accentRgb = rgbChannels(readableMiddle);
    const strongRgb = rgbChannels(buttonStops[buttonStops.length - 1]);
    const backgroundAlt = lightMode ? mixColors('#d7e6ff', blended, .055) : mixColors('#101c32', blended, .10);
    const backgroundTint = lightMode ? mixColors('#eef5ff', blended, .025) : mixColors('#0a1425', blended, .075);

    root.style.setProperty('--accent-light', readableStops[0]);
    root.style.setProperty('--accent', readableMiddle);
    root.style.setProperty('--accent-strong', readableStops[readableStops.length - 1]);
    root.style.setProperty('--accent-rgb', accentRgb);
    root.style.setProperty('--accent-strong-rgb', strongRgb);
    root.style.setProperty('--brand-a', buttonStops[0]);
    root.style.setProperty('--brand-b', buttonStops[buttonStops.length - 1]);
    root.style.setProperty('--brand-gradient', gradientCss(readableStops, 145));
    root.style.setProperty('--border', `rgba(${accentRgb}, .22)`);
    root.style.setProperty('--bg-alt', backgroundAlt);
    root.style.setProperty('--bg-tint', backgroundTint);
    root.style.setProperty('--gradient-start', readableStops[0]);
    root.style.setProperty('--gradient-end', readableStops[readableStops.length - 1]);
    root.style.setProperty('--accent-gradient', gradientCss(buttonStops, 135));
    root.style.setProperty('--gradient-text', gradientCss(readableStops, 90));
  }

  function renderCustomGradientControls() {
    if (!customGradientStopsContainer) return;
    customGradientStopsContainer.replaceChildren();
    preferences.gradientStops.forEach((color, index) => {
      const label = document.createElement('label');
      label.className = 'gradient-color-picker';
      const caption = document.createElement('span');
      caption.textContent = `${t('Point')} ${index + 1}`;
      const input = document.createElement('input');
      input.type = 'color';
      input.value = color;
      input.setAttribute('aria-label', `${t('Color point')} ${index + 1}`);
      input.dataset.gradientStopIndex = String(index);
      input.addEventListener('input', () => {
        const nextColor = input.value.toLowerCase();
        if (!isHexColor(nextColor)) return;
        preferences.gradientStops[index] = nextColor;
        preferences.accent = 'gradient-custom';
        preferences.savedThemeId = '';
        applyPreferences();
      });
      label.append(caption, input);
      customGradientStopsContainer.append(label);
    });
    if (addGradientStopButton) addGradientStopButton.disabled = preferences.gradientStops.length >= 5;
    if (removeGradientStopButton) removeGradientStopButton.disabled = preferences.gradientStops.length <= 2;
  }

  function updateCodeParticleColorVisibility() {
    const selected = creatorParticleSelect ? [...creatorParticleSelect.selectedOptions].map((option) => option.value) : [];
    creatorCodeColorControl?.classList.toggle('creator-control-hidden', !hackerUnlocked || !selected.includes('code'));
  }

  function updateSettingsLabels() {
    if (themeButton) {
      themeButton.disabled = preferences.accent === 'hacker';
      themeButton.textContent = preferences.accent === 'hacker' ? t('Dark on') : (preferences.light ? t('Light on') : t('Dark on'));
    }
    if (soundButton) soundButton.textContent = preferences.sound ? t('On') : t('Off');
    if (effectsButton) effectsButton.textContent = preferences.effects ? t('On') : t('Off');
    if (aboutButton) aboutButton.textContent = aboutButton.getAttribute('aria-expanded') === 'true' ? t('Hide') : t('Show');
    if (languageSelect) languageSelect.value = preferences.language;
    document.querySelectorAll('[data-accent-choice]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.accentChoice === preferences.accent));
    });
    if (customAccentPicker) customAccentPicker.value = preferences.customColor;
    customAccentControl?.classList.toggle('is-active', preferences.accent === 'custom');
    if (customGradientPreview) customGradientPreview.style.background = gradientCss(preferences.gradientStops, 135);
    if (addGradientStopButton) addGradientStopButton.textContent = t('Add color point');
    if (removeGradientStopButton) removeGradientStopButton.textContent = t('Remove last point');
    addGradientStopButton?.setAttribute('aria-label', t('Add color point'));
    removeGradientStopButton?.setAttribute('aria-label', t('Remove last point'));
    customGradientControl?.classList.toggle('is-active', preferences.accent === 'gradient-custom');
    if (creatorModeSelect) {
      creatorModeSelect.value = creatorModeSelect.value || 'gradient';
      [...creatorModeSelect.options].forEach((option) => {
        const labels = { gradient: 'Gradient', color: 'Single color', pattern: 'Pattern' };
        option.textContent = t(labels[option.value] || option.textContent);
      });
    }
    if (creatorParticleSelect) {
      [...creatorParticleSelect.options].forEach((option) => {
        const labels = { default: 'Default particles', rain: 'Rain', snow: 'Snow', stars: 'Stars', bubbles: 'Bubbles', leaves: 'Leaves', code: 'Code rain' };
        option.textContent = t(labels[option.value] || option.textContent);
      });
    }
    if (creatorPatternSelect) {
      [...creatorPatternSelect.options].forEach((option) => {
        const labels = { checkerboard: 'Checkerboard', dots: 'Dots', stripes: 'Diagonal stripes', grid: 'Grid', crystals: 'Crystals', crosshatch: 'Crosshatch' };
        option.textContent = t(labels[option.value] || option.textContent);
      });
    }
    if (creatorOverlaySelect) {
      [...creatorOverlaySelect.options].forEach((option) => {
        const labels = { none: 'None', 'clear-glass': 'Clear Glass', 'frosted-glass': 'Frosted Glass', 'soft-glow': 'Soft Glow', vignette: 'Vignette', holographic: 'Holographic Sheen', 'film-grain': 'Film Grain' };
        option.textContent = t(labels[option.value] || option.textContent);
      });
    }
    if (creatorPatternColor) creatorPatternColor.value = preferences.patternColor;
    if (creatorCodeParticleColor) creatorCodeParticleColor.value = preferences.codeParticleColor;
    if (secretThemeGroup) secretThemeGroup.hidden = !hackerUnlocked;
    const codeOption = creatorParticleSelect?.querySelector('option[value="code"]');
    if (codeOption) codeOption.hidden = !hackerUnlocked;
    updateCodeParticleColorVisibility();
    if (creatorPatternBackground) creatorPatternBackground.value = preferences.patternBackground;
    if (creatorPatternSelect) creatorPatternSelect.value = preferences.patternType;
    if (creatorOverlaySelect) creatorOverlaySelect.value = preferences.overlayEffect;
    const creatorMode = creatorModeSelect?.value || 'gradient';
    customAccentControl?.classList.toggle('creator-control-hidden', creatorMode !== 'color');
    customGradientControl?.classList.toggle('creator-control-hidden', creatorMode !== 'gradient');
    creatorPatternControl?.classList.toggle('creator-control-hidden', creatorMode !== 'pattern');
    paintPatternPreview(creatorPatternPreview, creatorPatternSelect?.value || preferences.patternType, creatorPatternColor?.value || preferences.patternColor, creatorPatternBackground?.value || preferences.patternBackground);
    renderSavedThemes();
  }


  function renderParticles() {
    const selected = Array.isArray(window.__pfThemeParticles) && window.__pfThemeParticles.length
      ? window.__pfThemeParticles : [preferences.particlePreset];
    const unique = [...new Set(selected.filter((preset) => particlePresets.includes(preset)))];
    const types = preferences.accent === 'holiday-christmas' && !unique.includes('code') ? ['snow'] : (unique.length ? unique : ['default']);
    window.__pfParticleScale = 1 / types.length;
    window.__pfAppendingParticles = false;
    types.forEach((preset) => {
      preferences.particlePreset = preset;
      renderSingleParticlePreset();
      window.__pfAppendingParticles = true;
    });
    window.__pfAppendingParticles = false;
    window.__pfParticleScale = 1;
    preferences.particlePreset = types[0];
  }

  function applyPreferences() {
    root.dataset.theme = preferences.light ? 'light' : 'dark';
    root.dataset.accent = preferences.accent;
    root.classList.toggle('aurora-active', preferences.accent === 'gradient-aurora');
    root.classList.toggle('hacker-theme-active', preferences.accent === 'hacker');
    body.classList.toggle('hacker-theme-active', preferences.accent === 'hacker');
    clearCustomAccentVariables();
    if (preferences.accent === 'custom') applyCustomAccentVariables();
    else if (preferences.accent === 'gradient-custom' || gradientPalettes[preferences.accent]) applyGradientAccentVariables();
    body.classList.toggle('effects-off', !preferences.effects);
    overlayEffects.forEach((effect) => body.classList.toggle(`overlay-${effect}`, effect !== 'none' && preferences.overlayEffect === effect));
    applyThemeLayers();
    translateDocument();
    updateSettingsLabels();
    writePref('light-theme', preferences.light);
    writePref('language', preferences.language);
    writePref('accent-theme', preferences.accent);
    writePref('custom-accent', preferences.customColor);
    writePref('custom-gradient-stops', JSON.stringify(preferences.gradientStops));
    writePref('custom-gradient-start', preferences.gradientStops[0]);
    writePref('custom-gradient-end', preferences.gradientStops[preferences.gradientStops.length - 1]);
    writePref('particle-preset', preferences.particlePreset);
    writePref('particle-types', JSON.stringify(window.__pfThemeParticles?.length ? window.__pfThemeParticles : [preferences.particlePreset]));
    writePref('code-particle-color', preferences.codeParticleColor);
    writePref('pattern-active', preferences.patternActive);
    writePref('pattern-type', preferences.patternType);
    writePref('pattern-color', preferences.patternColor);
    writePref('pattern-background', preferences.patternBackground);
    writePref('overlay-effect', preferences.overlayEffect);
    writePref('saved-theme-id', preferences.savedThemeId);
    writePref('saved-themes', JSON.stringify(savedThemes));
    writePref('sound', preferences.sound);
    writePref('effects', preferences.effects);
    renderParticles();
  }

  function renderSingleParticlePreset() {
    const layer = document.getElementById('particles');
    if (!layer) return;
    if (!window.__pfAppendingParticles) layer.replaceChildren();
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!preferences.effects || reducedMotion) return;
    const randomWeave = () => `${Math.round(Math.random() * 150 - 75)}px`;
    const particlePreset = preferences.accent === 'holiday-christmas' ? 'snow' : preferences.particlePreset;
    const mobile = window.innerWidth < 700;

    if (particlePreset === 'snow') {
      const count = Math.max(1, Math.round((mobile ? 30 : 58) * (window.__pfParticleScale || 1)));
      const glyphs = ['❄', '❅', '❆', '✻'];
      for (let i = 0; i < count; i += 1) {
        const flake = document.createElement('span');
        flake.className = 'snowflake';
        flake.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
        flake.style.left = `${Math.random() * 100}%`;
        flake.style.fontSize = `${Math.random() * 12 + 8}px`;
        flake.style.opacity = String(Math.random() * .58 + .28);
        flake.style.animationDuration = `${9 + Math.random() * 12}s`;
        flake.style.animationDelay = `${-Math.random() * 20}s`;
        flake.style.setProperty('--weave-1', randomWeave());
        flake.style.setProperty('--weave-2', randomWeave());
        flake.style.setProperty('--weave-3', randomWeave());
        flake.style.setProperty('--weave-4', randomWeave());
        if (Math.random() < .18) flake.style.filter = 'blur(1px)';
        layer.append(flake);
      }
      return;
    }

    if (particlePreset === 'rain') {
      const count = Math.max(1, Math.round((mobile ? 48 : 86) * (window.__pfParticleScale || 1)));
      for (let i = 0; i < count; i += 1) {
        const drop = document.createElement('span');
        drop.className = 'particle-rain';
        drop.style.left = `${Math.random() * 105}%`;
        drop.style.height = `${12 + Math.random() * 20}px`;
        drop.style.opacity = String(.18 + Math.random() * .42);
        drop.style.animationDuration = `${.7 + Math.random() * 1.1}s`;
        drop.style.animationDelay = `${-Math.random() * 2}s`;
        drop.style.setProperty('--rain-drift', `${-12 - Math.random() * 22}px`);
        layer.append(drop);
      }
      return;
    }

    if (particlePreset === 'stars') {
      const count = Math.max(1, Math.round((mobile ? 34 : 64) * (window.__pfParticleScale || 1)));
      const glyphs = ['✦', '✧', '⋆', '·'];
      for (let i = 0; i < count; i += 1) {
        const star = document.createElement('span');
        star.className = 'particle-star';
        star.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;
        star.style.fontSize = `${8 + Math.random() * 15}px`;
        star.style.animationDuration = `${2 + Math.random() * 5}s, ${18 + Math.random() * 20}s`;
        star.style.animationDelay = `${-Math.random() * 5}s, ${-Math.random() * 20}s`;
        star.style.setProperty('--star-drift', randomWeave());
        layer.append(star);
      }
      return;
    }

    if (particlePreset === 'bubbles') {
      const count = Math.max(1, Math.round((mobile ? 24 : 42) * (window.__pfParticleScale || 1)));
      for (let i = 0; i < count; i += 1) {
        const bubble = document.createElement('span');
        const size = 7 + Math.random() * 22;
        bubble.className = 'particle-bubble';
        bubble.style.width = `${size}px`;
        bubble.style.height = `${size}px`;
        bubble.style.left = `${Math.random() * 100}%`;
        bubble.style.animationDuration = `${9 + Math.random() * 12}s`;
        bubble.style.animationDelay = `${-Math.random() * 18}s`;
        const bubbleDrift = randomWeave();
        bubble.style.setProperty('--bubble-drift', bubbleDrift);
        bubble.style.setProperty('--bubble-drift-2', `${-parseFloat(bubbleDrift)}px`);
        layer.append(bubble);
      }
      return;
    }

    if (particlePreset === 'leaves') {
      // Inline SVG leaf artwork keeps the preset crisp at every particle size.
      const count = Math.max(1, Math.round((mobile ? 35 : 64) * (window.__pfParticleScale || 1)));
      const leafSvg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true"><path d="M20 4C11.2 3.7 5.2 6.5 4.2 12.1c-.6 3.5 1.5 6.1 4.7 6.1C15.1 18.2 19.4 12.9 20 4Z" fill="currentColor" fill-opacity=".2" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round"/><path d="M3.5 21c3.1-5.1 6.6-8.3 12.2-11.9M9.1 15.2l-.2-4.1m4.2.4 3.6.2" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>';
      const leafColors = ['#78b96b', '#a7c96d', '#d6a34b', '#c97945', '#d88955'];
      for (let i = 0; i < count; i += 1) {
        const leaf = document.createElement('span');
        leaf.className = 'particle-leaf';
        leaf.innerHTML = leafSvg;
        leaf.style.left = `${Math.random() * 100}%`;
        leaf.style.fontSize = `${13 + Math.random() * 16}px`;
        leaf.style.color = leafColors[Math.floor(Math.random() * leafColors.length)];
        leaf.style.opacity = String(.4 + Math.random() * .5);
        leaf.style.animationDuration = `${8.5 + Math.random() * 10.5}s`;
        leaf.style.animationDelay = `${-Math.random() * 19}s`;
        leaf.style.setProperty('--weave-1', randomWeave());
        leaf.style.setProperty('--weave-2', randomWeave());
        leaf.style.setProperty('--weave-3', randomWeave());
        leaf.style.setProperty('--weave-4', randomWeave());
        layer.append(leaf);
      }
      return;
    }

    if (particlePreset === 'code') {
      const count = Math.max(1, Math.round((mobile ? 28 : 52) * (window.__pfParticleScale || 1)));
      const codeColor = preferences.codeParticleColor || '#78ad81';
      for (let i = 0; i < count; i += 1) {
        const bit = document.createElement('span');
        bit.className = 'particle-code';
        bit.textContent = Math.random() < .5 ? '0' : '1';
        bit.style.left = `${Math.random() * 100}%`;
        bit.style.fontSize = `${10 + Math.random() * 10}px`;
        bit.style.color = codeColor;
        bit.style.textShadow = `0 0 6px ${codeColor}, 0 0 13px ${codeColor}88`;
        bit.style.animationDuration = `${7 + Math.random() * 8}s, ${2.4 + Math.random() * 4}s`;
        const delay = -Math.random() * 14;
        bit.style.animationDelay = `${delay}s, ${-Math.random() * 5}s`;
        bit.style.opacity = String(.48 + Math.random() * .48);
        layer.append(bit);
      }
      return;
    }

    // Original floating particles remain the default preset.
    const count = Math.max(1, Math.round((mobile ? 56 : 110) * (window.__pfParticleScale || 1)));
    const accent = getComputedStyle(root);
    const activeStops = getActiveGradientStops();
    const particleColors = activeStops || [accent.getPropertyValue('--accent').trim(), accent.getPropertyValue('--gradient-start').trim() || accent.getPropertyValue('--accent-light').trim(), accent.getPropertyValue('--gradient-end').trim() || accent.getPropertyValue('--accent-strong').trim(), '#ffffff'];
    for (let i = 0; i < count; i += 1) {
      const particle = document.createElement('span');
      const size = Math.random() * 5.5 + 3;
      particle.className = 'particle';
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.opacity = String(Math.random() * .62 + .16);
      particle.style.background = particleColors[Math.floor(Math.random() * particleColors.length)];
      particle.style.animationDuration = `${5 + Math.random() * 12}s`;
      particle.style.animationDelay = `${-Math.random() * 17}s`;
      particle.style.setProperty('--weave-1', randomWeave());
      particle.style.setProperty('--weave-2', randomWeave());
      particle.style.setProperty('--weave-3', randomWeave());
      particle.style.setProperty('--weave-4', randomWeave());
      if (Math.random() < .3) particle.style.filter = 'blur(2px)';
      layer.append(particle);
    }
  }

  function updateCreatorModeVisibility() {
    const mode = creatorModeSelect?.value || 'gradient';
    customAccentControl?.classList.toggle('creator-control-hidden', mode !== 'color');
    customGradientControl?.classList.toggle('creator-control-hidden', mode !== 'gradient');
    creatorPatternControl?.classList.toggle('creator-control-hidden', mode !== 'pattern');
    paintPatternPreview(creatorPatternPreview, creatorPatternSelect?.value || preferences.patternType, creatorPatternColor?.value || preferences.patternColor, creatorPatternBackground?.value || preferences.patternBackground);
  }

  function applySavedTheme(theme) {
    if (!theme) return;
    preferences.savedThemeId = theme.id;
    preferences.particlePreset = Array.isArray(theme.particles) ? theme.particles[0] : theme.particles; window.__pfThemeParticles = Array.isArray(theme.particles) ? theme.particles : [theme.particles];
    preferences.codeParticleColor = isHexColor(theme.codeColor) ? theme.codeColor.toLowerCase() : '#78ad81';
    preferences.overlayEffect = overlayEffects.includes(theme.overlay || 'none') ? (theme.overlay || 'none') : 'none';
    preferences.patternActive = theme.mode === 'pattern';
    if (theme.mode === 'color') {
      preferences.accent = 'custom';
      preferences.customColor = theme.color;
    } else if (theme.mode === 'pattern') {
      preferences.accent = 'custom';
      preferences.patternType = theme.patternType;
      preferences.patternColor = theme.patternColor;
      preferences.patternBackground = theme.patternBackground;
      preferences.customColor = theme.patternColor;
    } else {
      preferences.accent = 'gradient-custom';
      preferences.gradientStops = [...theme.stops];
      renderCustomGradientControls();
    }
    if (creatorNameInput) creatorNameInput.value = theme.name;
    if (creatorModeSelect) creatorModeSelect.value = theme.mode;
    if (customAccentPicker && theme.mode === 'color') customAccentPicker.value = theme.color;
    if (creatorPatternSelect) creatorPatternSelect.value = preferences.patternType;
    if (creatorPatternColor) creatorPatternColor.value = preferences.patternColor;
    if (creatorCodeParticleColor) creatorCodeParticleColor.value = preferences.codeParticleColor;
    if (secretThemeGroup) secretThemeGroup.hidden = !hackerUnlocked;
    const codeOption = creatorParticleSelect?.querySelector('option[value="code"]');
    if (codeOption) codeOption.hidden = !hackerUnlocked;
    updateCodeParticleColorVisibility();
    if (creatorPatternBackground) creatorPatternBackground.value = preferences.patternBackground;
    if (creatorParticleSelect) [...creatorParticleSelect.options].forEach((option) => { option.selected = (Array.isArray(theme.particles) ? theme.particles : [theme.particles]).includes(option.value); });
    if (creatorOverlaySelect) creatorOverlaySelect.value = preferences.overlayEffect;
    updateCreatorModeVisibility();
    applyPreferences();
  }

  function renderSavedThemes() {
    if (!creatorSavedList) return;
    creatorSavedList.replaceChildren();
    if (!savedThemes.length) {
      const empty = document.createElement('p');
      empty.className = 'saved-themes-empty';
      empty.textContent = t('No saved themes yet. Create one above.');
      creatorSavedList.append(empty);
      return;
    }
    savedThemes.forEach((theme) => {
      const card = document.createElement('div');
      card.className = 'saved-theme-card';
      const preview = document.createElement('span');
      preview.className = 'saved-theme-preview';
      if (theme.mode === 'gradient') preview.style.background = gradientCss(theme.stops, 135);
      else if (theme.mode === 'pattern') { const style = patternBackground(theme.patternType, theme.patternColor, theme.patternBackground); preview.style.backgroundColor = style.backgroundColor; preview.style.backgroundImage = style.backgroundImage; preview.style.backgroundSize = style.backgroundSize; }
      else preview.style.background = theme.color;
      const name = document.createElement('strong');
      name.textContent = theme.name;
      const detail = document.createElement('small');
      const particleNames = { default: 'Default particles', rain: 'Rain', snow: 'Snow', stars: 'Stars', bubbles: 'Bubbles', leaves: 'Leaves', code: 'Code rain' };
      const overlayNames = { none: 'None', 'clear-glass': 'Clear Glass', 'frosted-glass': 'Frosted Glass', 'soft-glow': 'Soft Glow', vignette: 'Vignette', holographic: 'Holographic Sheen', 'film-grain': 'Film Grain' };
      const modeLabel = theme.mode === 'gradient' ? 'Gradient' : theme.mode === 'pattern' ? 'Pattern' : 'Single color';
      const patternLabel = theme.mode === 'pattern' ? ` · ${t(({ checkerboard: 'Checkerboard', dots: 'Dots', stripes: 'Diagonal stripes', grid: 'Grid', crystals: 'Crystals', crosshatch: 'Crosshatch' })[theme.patternType] || 'Pattern')}` : '';
      const overlayLabel = theme.overlay && theme.overlay !== 'none' ? ` · ${t(overlayNames[theme.overlay] || 'None')}` : '';
      detail.textContent = `${t(modeLabel)}${patternLabel} · ${(Array.isArray(theme.particles) ? theme.particles : [theme.particles]).map((p) => t(particleNames[p] || 'Default particles')).join(' + ')}${overlayLabel}`;
      const info = document.createElement('div');
      info.className = 'saved-theme-info';
      info.append(name, detail);
      const actions = document.createElement('div');
      actions.className = 'saved-theme-actions';
      const apply = document.createElement('button');
      apply.type = 'button';
      apply.className = 'setting-action saved-theme-button';
      apply.textContent = t('Apply');
      apply.setAttribute('aria-pressed', String(preferences.savedThemeId === theme.id));
      apply.addEventListener('click', () => applySavedTheme(theme));
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'setting-action saved-theme-button saved-theme-delete';
      remove.textContent = t('Delete');
      remove.addEventListener('click', () => {
        savedThemes = savedThemes.filter((item) => item.id !== theme.id);
        if (preferences.savedThemeId === theme.id) {
          preferences.savedThemeId = '';
          preferences.accent = 'blue';
          preferences.particlePreset = 'default';
          preferences.patternActive = false;
          preferences.overlayEffect = 'none';
        }
        applyPreferences();
        if (creatorSaveMessage) creatorSaveMessage.textContent = t('Theme deleted.');
      });
      actions.append(apply, remove);
      card.append(preview, info, actions);
      creatorSavedList.append(card);
    });
  }

  function saveCreatedTheme() {
    const name = (creatorNameInput?.value || '').trim().slice(0, 32);
    if (!name) {
      if (creatorSaveMessage) creatorSaveMessage.textContent = t('Enter a theme name first.');
      creatorNameInput?.focus();
      return;
    }
    if (savedThemes.length >= 50) {
      if (creatorSaveMessage) creatorSaveMessage.textContent = t('You can save up to 50 themes.');
      return;
    }
    const mode = ['color', 'pattern'].includes(creatorModeSelect?.value) ? creatorModeSelect.value : 'gradient';
    const particles = creatorParticleSelect ? [...creatorParticleSelect.selectedOptions].map((option) => option.value).filter((value) => particlePresets.includes(value)) : []; const selectedParticles = particles.length ? particles : ['default'];
    const overlay = overlayEffects.includes(creatorOverlaySelect?.value) ? creatorOverlaySelect.value : 'none';
    const id = `theme-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
    const theme = mode === 'color'
      ? { id, name, mode, color: (customAccentPicker?.value || preferences.customColor).toLowerCase(), particles: selectedParticles, codeColor: preferences.codeParticleColor, overlay }
      : mode === 'pattern'
        ? { id, name, mode, patternType: normalizePatternType(creatorPatternSelect?.value), patternColor: (creatorPatternColor?.value || preferences.patternColor).toLowerCase(), patternBackground: (creatorPatternBackground?.value || preferences.patternBackground).toLowerCase(), particles: selectedParticles, codeColor: preferences.codeParticleColor, overlay }
        : { id, name, mode, stops: [...preferences.gradientStops], particles: selectedParticles, codeColor: preferences.codeParticleColor, overlay };
    savedThemes.unshift(theme);
    applySavedTheme(theme);
    if (creatorSaveMessage) creatorSaveMessage.textContent = t('Theme saved.');
  }

  function openSettings() {
    if (!backdrop) return;
    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
    settingsButton?.setAttribute('aria-expanded', 'true');
    closeButton?.focus();
  }
  function closeSettings() {
    if (!backdrop) return;
    backdrop.classList.remove('open');
    backdrop.setAttribute('aria-hidden', 'true');
    settingsButton?.setAttribute('aria-expanded', 'false');
    settingsButton?.focus();
  }

  settingsButton?.addEventListener('click', openSettings);
  closeButton?.addEventListener('click', closeSettings);
  backdrop?.addEventListener('click', (event) => {
    if (event.target === backdrop) closeSettings();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      const activeNativeDialog = document.querySelector('dialog[open]');
      if (activeNativeDialog?.close) {
        event.preventDefault();
        activeNativeDialog.close();
        return;
      }
      if (backdrop?.classList.contains('open')) {
        event.preventDefault();
        closeSettings();
      }
      return;
    }

    if (event.altKey && !event.ctrlKey && !event.metaKey && event.key.toLowerCase() === 'c') {
      event.preventDefault();
      if (!backdrop?.classList.contains('open')) openSettings();
    }
  });

  languageSelect?.addEventListener('change', () => {
    const selectedLanguage = languageSelect.value;
    preferences.language = availableLanguages.includes(selectedLanguage) ? selectedLanguage : 'en';
    renderCustomGradientControls();
    applyPreferences();
  });

  themeButton?.addEventListener('click', () => {
    preferences.light = !preferences.light;
    applyPreferences();
  });
  document.querySelectorAll('[data-accent-choice]').forEach((button) => {
    button.addEventListener('click', () => {
      const selectedAccent = button.dataset.accentChoice;
      if (!availableAccents.includes(selectedAccent)) return;
      preferences.accent = selectedAccent;
      preferences.savedThemeId = '';
      preferences.particlePreset = selectedAccent === 'hacker' ? 'code' : 'default';
      window.__pfThemeParticles = selectedAccent === 'hacker' ? ['code'] : ['default'];
      if (selectedAccent === 'hacker') {
        preferences.light = false;
        preferences.codeParticleColor = '#78ad81';
        preferences.overlayEffect = 'clear-glass';
      } else preferences.overlayEffect = 'none';
      if (creatorParticleSelect) [...creatorParticleSelect.options].forEach((option) => { option.selected = window.__pfThemeParticles.includes(option.value); });
      if (creatorCodeParticleColor) creatorCodeParticleColor.value = preferences.codeParticleColor;
      updateCodeParticleColorVisibility();
      preferences.patternActive = false;
      applyPreferences();
    });
  });
  customAccentPicker?.addEventListener('input', () => {
    const selectedColor = customAccentPicker.value.toLowerCase();
    if (!isHexColor(selectedColor)) return;
    preferences.customColor = selectedColor;
    preferences.accent = 'custom';
    preferences.patternActive = false;
    preferences.savedThemeId = '';
    applyPreferences();
  });
  addGradientStopButton?.addEventListener('click', () => {
    if (preferences.gradientStops.length >= 5) return;
    preferences.gradientStops.push('#ffffff');
    preferences.accent = 'gradient-custom';
    preferences.patternActive = false;
    preferences.savedThemeId = '';
    renderCustomGradientControls();
    applyPreferences();
  });
  removeGradientStopButton?.addEventListener('click', () => {
    if (preferences.gradientStops.length <= 2) return;
    preferences.gradientStops.pop();
    preferences.accent = 'gradient-custom';
    preferences.patternActive = false;
    preferences.savedThemeId = '';
    renderCustomGradientControls();
    applyPreferences();
  });
  creatorModeSelect?.addEventListener('change', updateCreatorModeVisibility);
  creatorPatternSelect?.addEventListener('change', () => {
    paintPatternPreview(creatorPatternPreview, creatorPatternSelect.value, creatorPatternColor?.value || preferences.patternColor, creatorPatternBackground?.value || preferences.patternBackground);
    if (creatorSaveMessage) creatorSaveMessage.textContent = '';
  });
  creatorPatternColor?.addEventListener('input', () => {
    if (isHexColor(creatorPatternColor.value)) preferences.patternColor = creatorPatternColor.value.toLowerCase();
    paintPatternPreview(creatorPatternPreview, creatorPatternSelect?.value || preferences.patternType, creatorPatternColor.value, creatorPatternBackground?.value || preferences.patternBackground);
    if (creatorSaveMessage) creatorSaveMessage.textContent = '';
  });
  creatorPatternBackground?.addEventListener('input', () => {
    if (isHexColor(creatorPatternBackground.value)) preferences.patternBackground = creatorPatternBackground.value.toLowerCase();
    paintPatternPreview(creatorPatternPreview, creatorPatternSelect?.value || preferences.patternType, creatorPatternColor?.value || preferences.patternColor, creatorPatternBackground.value);
    if (creatorSaveMessage) creatorSaveMessage.textContent = '';
  });
  creatorOverlaySelect?.addEventListener('change', () => { if (creatorSaveMessage) creatorSaveMessage.textContent = ''; });
  creatorParticleSelect?.addEventListener('change', () => {
    const selected = [...creatorParticleSelect.selectedOptions].map((option) => option.value).filter((value) => particlePresets.includes(value));
    window.__pfThemeParticles = selected.length ? selected : ['default'];
    preferences.particlePreset = window.__pfThemeParticles[0];
    preferences.savedThemeId = '';
    updateCodeParticleColorVisibility();
    applyPreferences();
    if (creatorSaveMessage) creatorSaveMessage.textContent = '';
  });
  creatorCodeParticleColor?.addEventListener('input', () => {
    if (!isHexColor(creatorCodeParticleColor.value)) return;
    preferences.codeParticleColor = creatorCodeParticleColor.value.toLowerCase();
    preferences.savedThemeId = '';
    applyPreferences();
    if (creatorSaveMessage) creatorSaveMessage.textContent = '';
  });
  creatorSaveButton?.addEventListener('click', saveCreatedTheme);

  soundButton?.addEventListener('click', () => {
    preferences.sound = !preferences.sound;
    applyPreferences();
  });
  effectsButton?.addEventListener('click', () => {
    preferences.effects = !preferences.effects;
    applyPreferences();
  });
  aboutButton?.addEventListener('click', () => {
    const expanded = aboutButton.getAttribute('aria-expanded') === 'true';
    aboutButton.setAttribute('aria-expanded', String(!expanded));
    aboutNote?.classList.toggle('show', !expanded);
    aboutButton.textContent = expanded ? t('Show') : t('Hide');
  });

  const isHomePage = Boolean(document.querySelector('.nav a[aria-current="page"][href="index.html"]'));
  if (isHomePage) {
    const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let konamiProgress = 0;
    const showSecretUnlockToast = () => {
      const toast = document.createElement('div');
      toast.className = 'secret-unlock-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'assertive');
      const title = document.createElement('strong');
      title.textContent = t('ACCESS GRANTED');
      const message = document.createElement('span');
      message.textContent = t('SOMETHING HAS BEEN UNLOCKED');
      const detail = document.createElement('small');
      detail.textContent = t('A NEW PAGE IS AVAILABLE');
      toast.append(title, message, detail);
      document.body.append(toast);
      window.setTimeout(() => toast.classList.add('is-visible'), 30);
      window.setTimeout(() => { toast.classList.remove('is-visible'); window.setTimeout(() => toast.remove(), 450); }, 5200);
    };
    document.addEventListener('keydown', (event) => {
      const target = event.target;
      if (target instanceof HTMLElement && (target.isContentEditable || target.closest('input, textarea, select'))) { konamiProgress = 0; return; }
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      if (key === konamiSequence[konamiProgress]) konamiProgress += 1;
      else konamiProgress = key === konamiSequence[0] ? 1 : 0;
      if (konamiProgress !== konamiSequence.length) return;
      konamiProgress = 0;
      if (!hackerUnlocked) {
        hackerUnlocked = true;
        writePref('hacker-unlocked', true);
        if (!availableAccents.includes('hacker')) availableAccents.push('hacker');
        if (secretThemeGroup) secretThemeGroup.hidden = false;
        syncTerminalNav();
        const codeOption = creatorParticleSelect?.querySelector('option[value="code"]');
        if (codeOption) codeOption.hidden = false;
        updateSettingsLabels();
        showSecretUnlockToast();
      } else {
        showSecretUnlockToast();
      }
    });
  }


  // The sixth page is only reachable after the secret has been unlocked.
  const WEBSITE_VERSION = 'v1.17.4';
  const terminalForm = document.getElementById('terminalForm');
  const terminalCommandInput = document.getElementById('terminalCommand');
  const terminalOutput = document.getElementById('terminalOutput');
  if (terminalForm && terminalCommandInput && terminalOutput && hackerUnlocked) {
    const appendTerminalLine = (message, kind = 'response') => {
      const line = document.createElement('p');
      line.className = `terminal-line terminal-${kind}`;
      line.textContent = message;
      terminalOutput.append(line);
      terminalOutput.scrollTop = terminalOutput.scrollHeight;
    };
    const activeThemeLabel = () => {
      if (preferences.savedThemeId) {
        const saved = savedThemes.find((theme) => theme.id === preferences.savedThemeId);
        if (saved) return saved.name;
      }
      if (preferences.accent === 'custom') return `Custom (${preferences.customColor})`;
      if (preferences.accent === 'gradient-custom') return 'Custom gradient';
      if (preferences.patternActive) return 'Custom pattern';
      const swatch = [...document.querySelectorAll('[data-accent-choice]')].find((button) => button.dataset.accentChoice === preferences.accent);
      if (swatch) return swatch.getAttribute('aria-label') || preferences.accent;
      return preferences.accent;
    };
    const showHelp = () => [
      t('Available commands:'),
      '  help         ' + t('Show this command list'),
      '  version      ' + t('Show website version'),
      '  theme        ' + t('Show active theme'),
      '  random theme ' + t('Apply a random theme'),
      '  clear        ' + t('Clear terminal output'),
      '  sudo         ' + t('A little surprise')
    ].join('\n');
    terminalForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const raw = terminalCommandInput.value.trim();
      const command = raw.toLowerCase().replace(/\s+/g, ' ');
      terminalCommandInput.value = '';
      if (!command) { terminalCommandInput.focus(); return; }
      if (command === 'clear') {
        terminalOutput.replaceChildren();
        terminalCommandInput.focus();
        return;
      }
      appendTerminalLine(`guest@forsaken:~$ ${raw}`, 'command');
      if (command === 'help') {
        appendTerminalLine(showHelp(), 'response');
      } else if (command === 'version') {
        appendTerminalLine(`${t('Website version:')} ${WEBSITE_VERSION}`, 'response');
      } else if (command === 'theme') {
        appendTerminalLine(`${t('Active theme:')} ${activeThemeLabel()}`, 'response');
      } else if (command === 'random theme') {
        const choices = [...document.querySelectorAll('.theme-swatch[data-accent-choice]')]
          .filter((button) => availableAccents.includes(button.dataset.accentChoice) && !button.disabled && !button.closest('[hidden]'));
        if (!choices.length) appendTerminalLine(t('No themes available.'), 'error');
        else {
          const picked = choices[Math.floor(Math.random() * choices.length)];
          picked.click();
          appendTerminalLine(`${t('Applied theme:')} ${activeThemeLabel()}`, 'response');
        }
      } else if (command === 'sudo') {
        appendTerminalLine('Nice Try :)', 'response');
      } else {
        appendTerminalLine(`${t('Command not found:')} ${raw}. ${t('Type "help" to see available commands.')}`, 'error');
      }
      terminalCommandInput.focus();
    });
  }

  let startupPlayed = false;
  function playStartupSound() {
    if (!preferences.sound || startupPlayed || !startupAudio) return;
    startupAudio.volume = .3;
    const playback = startupAudio.play();
    if (playback && typeof playback.then === 'function') {
      playback.then(() => { startupPlayed = true; }).catch(() => { /* Try again after another user gesture. */ });
    } else {
      startupPlayed = true;
    }
  }
  document.addEventListener('pointerdown', playStartupSound);
  document.addEventListener('keydown', playStartupSound);

  document.querySelectorAll('a.button, button').forEach((element) => {
    element.addEventListener('pointerenter', () => {
      if (!preferences.sound || !hoverAudio) return;
      hoverAudio.currentTime = 0;
      hoverAudio.volume = .13;
      hoverAudio.play().catch(() => { /* Hover sounds are optional. */ });
    });
  });

  if (creatorModeSelect) creatorModeSelect.value = preferences.patternActive ? 'pattern' : preferences.accent === 'custom' ? 'color' : 'gradient';
  if (creatorParticleSelect) [...creatorParticleSelect.options].forEach((option) => { option.selected = window.__pfThemeParticles.includes(option.value); });
  if (creatorCodeParticleColor) creatorCodeParticleColor.value = preferences.codeParticleColor;
  updateCodeParticleColorVisibility();
  if (creatorPatternSelect) creatorPatternSelect.value = preferences.patternType;
  if (creatorPatternColor) creatorPatternColor.value = preferences.patternColor;
  if (creatorPatternBackground) creatorPatternBackground.value = preferences.patternBackground;
  if (creatorOverlaySelect) creatorOverlaySelect.value = preferences.overlayEffect;
  renderCustomGradientControls();
  updateCreatorModeVisibility();
  applyPreferences();
  window.addEventListener('resize', () => {
    clearTimeout(window.__pfParticleResize);
    window.__pfParticleResize = setTimeout(renderParticles, 180);
  }, { passive: true });
})();
