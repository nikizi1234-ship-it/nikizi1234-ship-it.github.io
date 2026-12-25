/**
 * Единый файл контента портфолио.
 * Все тексты, ссылки, стек, направления, проекты и контакты редактируются здесь.
 */

export const brand = {
  name: 'Никита Молодцов',
  wordmark: 'НМ·LAB',
  email: 'nikizi1234@gmail.com',
  telegramPersonal: 'https://t.me/Set_ez',
  telegramChannel: 'https://t.me/Set_AE_ez',
  telegramChannelHandle: '@Set_AE_ez',
  github: 'https://github.com/nikizi1234-ship-it',
  location: 'Москва · 55.7558° N, 37.6173° E',
};

export const nav = [
  {label: 'Стек', href: '#skills'},
  {label: 'Направления', href: '#services'},
  {label: 'Проекты', href: '#projects'},
  {label: 'Подготовка', href: '#background'},
  {label: 'ТГ-канал', href: '#channel'},
  {label: 'Контакты', href: '#contacts'},
];

export const hero = {
  status: 'Открыт для инженерных задач и коллабораций',
  title: 'Никита Молодцов',
  role: 'Hardware, Embedded & AI Developer',
  body: 'Проектирую и собираю аппаратно-программные прототипы: от 3D-моделирования и встраиваемой электроники до компьютерного зрения, бэкенда и собственной инфраструктуры на Raspberry Pi.',
  primaryCta: {label: 'Связаться', href: '#contacts'},
  channelCta: {label: 'Telegram-канал', handle: '@Set_AE_ez', href: 'https://t.me/Set_AE_ez'},
  secondaryCta: {label: 'Проекты', href: '#projects'},
  telemetry: [
    {label: 'Локация', value: 'Москва, RU'},
    {label: 'Фокус', value: 'Edge AI · Embedded'},
    {label: 'Стек', value: 'Python · Go · CAD'},
    {label: 'Стенд', value: 'RPi 5 · Bambu A1 mini'},
  ],
};

export type SchematicKind = 'vision' | 'embedded' | 'cad' | 'infra';

export interface SkillItem {
  id: string;
  schematic: SchematicKind;
  title: string;
  subtitle: string;
  body: string;
  stack: string[];
  metricLabel: string;
  metricValue: string;
  image?: string;
}

export const skills = {
  eyebrow: '01 // Стек и железо',
  heading: 'От кода до физического прототипа.',
  lead: 'Работаю на стыке софта и аппаратной части — от обучения моделей и серверной логики до корпусов и электроники на столе.',
  items: [
    {
      id: 'AI-CV-01',
      schematic: 'vision',
      title: 'Machine Learning & CV',
      subtitle: 'Компьютерное зрение и модели',
      body: 'Подготовка датасетов, обучение детекторов и прикладных моделей, оптимизация инференса под облачные GPU и компактные edge-устройства.',
      stack: ['Python', 'PyTorch', 'YOLO', 'OpenCV', 'SQL'],
      metricLabel: 'Пайплайн',
      metricValue: 'Dataset → Train → Edge',
    },
    {
      id: 'EMB-HW-02',
      schematic: 'embedded',
      title: 'Embedded & Электроника',
      subtitle: 'Контроллеры, датчики и радиосвязь',
      body: 'Сборка электронных макетов и прошивка микроконтроллеров, работа с шинами I2C / SPI / UART, передача телеметрии по 4G и резервные каналы LoRa.',
      stack: ['ESP32', 'STM32', 'LoRa / 4G', 'I2C / SPI / UART', 'C++ / Python'],
      metricLabel: 'Интерфейсы',
      metricValue: 'Telemetry + Radio',
    },
    {
      id: 'CAD-3D-03',
      schematic: 'cad',
      title: 'САПР & 3D-печать',
      subtitle: 'Корпуса, крепления и механика',
      body: 'Разработка функциональных корпусов и узлов с учётом посадок и допусков, подготовка к печати и быстрая итерация деталей на собственном принтере.',
      stack: ['КОМПАС-3D', 'FreeCAD', 'Blender', 'Bambu Lab A1 mini'],
      metricLabel: 'Практика',
      metricValue: '2 года 3D-печати',
    },
    {
      id: 'INF-BE-04',
      schematic: 'infra',
      title: 'Backend & Инфраструктура',
      subtitle: 'Сервисы, боты и Linux-серверы',
      body: 'Разработка API, Telegram-ботов и потоков обработки данных, администрирование Linux-серверов, автоматизация и мониторинг на Raspberry Pi 5.',
      stack: ['Go', 'FastAPI', 'Linux', 'Raspberry Pi 5', 'Git'],
      metricLabel: 'Среда',
      metricValue: 'Debian 13 · 24/7',
    },
  ] as SkillItem[],
  benchLabel: 'Домашний стенд',
  benchItems: [
    'Raspberry Pi 5 (8 ГБ)',
    'Bambu Lab A1 mini + AMS Lite',
    'Сушка Creality Space Pi',
    'Linux / VS Code / Cloud GPU',
  ],
};

export interface WorkflowStep {
  phase: string;
  detail: string;
}

export interface PracticeArea {
  id: string;
  index: string;
  title: string;
  tagline: string;
  output: string;
  summary: string;
  workflow: WorkflowStep[];
  tools: string[];
}

export const services = {
  eyebrow: '02 // Направления и подход',
  heading: 'Как я довожу идею до рабочего макета.',
  lead: 'Четыре направления, в которых я собираю проекты и помогаю с инженерными задачами. Раскрой любое, чтобы посмотреть этапы и инструменты.',
  items: [
    {
      id: 'prototype',
      index: '01',
      title: 'Аппаратно-программные прототипы',
      tagline: 'Связка контроллеров, датчиков, телеметрии и корпуса',
      output: 'Макет + прошивка + корпус',
      summary:
        'Прохожу весь путь сборки устройства на столе: от подбора датчиков и протоколов обмена до стабильной прошивки и напечатанного корпуса.',
      workflow: [
        {phase: 'Архитектура', detail: 'Выбор контроллера, датчиков, питания и каналов связи'},
        {phase: 'Сборка и код', detail: 'Макет на столе, прошивка I2C / SPI / UART, передача данных'},
        {phase: 'Корпус и тест', detail: '3D-модель под платы, печать и проверка под нагрузкой'},
      ],
      tools: ['ESP32 / STM32', 'Raspberry Pi 5', '4G / LoRa', 'КОМПАС-3D', 'Python / C++'],
    },
    {
      id: 'cv-ml',
      index: '02',
      title: 'Компьютерное зрение и прикладной ML',
      tagline: 'Датасеты, детекция объектов и запуск инференса',
      output: 'Модель + пайплайн инференса',
      summary:
        'Собираю и чищу обучающие выборки, тренирую модели детекции и классификации на GPU и довожу их до реальной работы в сервисе или на edge-платформе.',
      workflow: [
        {phase: 'Данные', detail: 'Сбор, разметка, очистка и аугментация выборки'},
        {phase: 'Обучение', detail: 'Обучение YOLO / PyTorch, проверка метрик и отсев ложных срабатываний'},
        {phase: 'Интеграция', detail: 'Обёртка в скрипт, HTTP API или отправка событий в Telegram'},
      ],
      tools: ['Python', 'PyTorch', 'YOLO', 'OpenCV', 'Cloud GPU'],
    },
    {
      id: 'cad-3d',
      index: '03',
      title: 'САПР и 3D-печать функциональных деталей',
      tagline: 'Корпуса электроники, кронштейны и крепёжные узлы',
      output: 'STEP / STL + тестовые принты',
      summary:
        'Проектирую детали с учётом реальных допусков, посадок под крепёж и охлаждения. Свой принтер позволяет проверить посадку за пару часов, а не ждать подрядчиков.',
      workflow: [
        {phase: 'Замеры', detail: 'Снятие размеров плат, разъёмов и крепёжных отверстий'},
        {phase: 'Моделирование', detail: 'Твердотельная сборка в КОМПАС-3D или FreeCAD'},
        {phase: 'Итерация печати', detail: 'Тестовый принт на A1 mini, проверка зазоров и финал'},
      ],
      tools: ['КОМПАС-3D', 'FreeCAD', 'Blender', 'Bambu Lab A1 mini + AMS Lite'],
    },
    {
      id: 'backend',
      index: '04',
      title: 'Бэкенд, Telegram-боты и Linux-серверы',
      tagline: 'Потоки данных, автоматизация и self-hosted инфраструктура',
      output: 'API / Бот + деплой на Linux',
      summary:
        'Пишу прикладные сервисы на Python и Go, ботов для сбора и доставки данных, а также разворачиваю инфраструктуру на Linux-серверах с мониторингом и автозапуском.',
      workflow: [
        {phase: 'Поток данных', detail: 'Проектирование API, схемы хранения в SQLite/SQL и событий'},
        {phase: 'Реализация', detail: 'Go-ядро для скорости + Python-модули для обработки'},
        {phase: 'Эксплуатация', detail: 'Systemd-юниты, лимиты ресурсов, бэкапы и деплой из GitHub'},
      ],
      tools: ['Go', 'Python / FastAPI', 'SQLite / SQL', 'TypeScript', 'Debian Linux'],
    },
  ] as PracticeArea[],
};

export type ProjectCategory = 'Все' | 'Hardware & AI' | 'Backend & Infra' | 'GameDev';
export type ProjectStatus = 'NDA' | 'ACTIVE' | 'LIVE' | 'ARCHIVE';

export interface ProjectItem {
  index: string;
  name: string;
  status: ProjectStatus;
  category: Exclude<ProjectCategory, 'Все'>;
  summary: string;
  pipeline: string[];
  highlights: string[];
  tags: string[];
  link: string | null;
  linkLabel?: string;
}

export const projects = {
  eyebrow: '03 // Проекты',
  heading: 'Над чем работаю и что собрано.',
  lead: 'Внутри каждой карточки можно переключать вкладки «Обзор», «Поток» и «Детали», чтобы увидеть архитектуру без лишних переходов.',
  categories: ['Все', 'Hardware & AI', 'Backend & Infra', 'GameDev'] as ProjectCategory[],
  items: [
    {
      index: '01',
      name: 'Aegis Ember',
      status: 'ACTIVE',
      category: 'Hardware & AI',
      summary:
        'Автономная двухкаскадная система видеомониторинга и раннего обнаружения возгораний с БПЛА и наземных постов для локальной работы на Raspberry Pi 5.',
      pipeline: ['Каскад 1 · YOLO26n', 'Каскад 2 · Qwen2-VL CoT', 'Вердикт [ПОЖАР]/[НОРМА]', 'RPi 5 + Telegram'],
      highlights: [
        'Отсев ложных тревог (туман, закаты, блики, пар) за счёт дообученной VLM Aegis Ember v3 с цепочкой рассуждений',
        'Собственный сбалансированный CoT-датасет AegisEmberFire3-CoT (2 066 очищенных кадров с БПЛА)',
        'Полностью локальный инференс на Raspberry Pi 5 (GGUF Q5_K_M) + резервная диспетчерская сводка',
      ],
      tags: ['YOLO26n', 'Qwen2-VL-2B', 'LoRA / GGUF', 'Raspberry Pi 5', 'Edge AI'],
      link: null,
    },
    {
      index: '02',
      name: 'RPi 5 Data & Home Server',
      status: 'ACTIVE',
      category: 'Backend & Infra',
      summary:
        'Личный Linux-сервер на Raspberry Pi 5 (8 ГБ) для обработки данных, хостинга веб-проектов и отправки событий в Telegram. Игровой сервер вынесен во вторичный режим с автосном через 5 минут простоя.',
      pipeline: ['Raspberry Pi 5', 'Go Core + Python', 'VLESS Proxy', 'Telegram Bot / Web'],
      highlights: [
        'Потребление в простое снижено до ~0.4 ГБ ОЗУ за счёт выгрузки лишних служб и автосна Java',
        'Слой Go-API + Python-воркеров для потоков данных и системного мониторинга',
        'Изоляция вторичных задач через systemd и удалённая разработка в VS Code по SSH',
      ],
      tags: ['Raspberry Pi 5', 'Go', 'Python', 'Debian 13', 'Linux'],
      link: 'https://t.me/Set_AE_ez',
      linkLabel: 'Заметки в ТГ-канале',
    },
    {
      index: '03',
      name: 'Dev Net',
      status: 'ARCHIVE',
      category: 'Backend & Infra',
      summary:
        'Асинхронный веб-мессенджер с обменом сообщениями в реальном времени. Серверная часть собрана на FastAPI и WebSocket с чистым разделением клиентской и серверной логики.',
      pipeline: ['Web Client', 'WebSocket Gateway', 'FastAPI AsyncIO', 'Message Store'],
      highlights: [
        'Двусторонняя доставка сообщений без перезагрузки страницы через WebSocket',
        'Асинхронная обработка подключений на Python AsyncIO',
        'Модульная структура бэкенда для быстрого добавления комнат и событий',
      ],
      tags: ['FastAPI', 'WebSocket', 'Python', 'AsyncIO'],
      link: null,
    },
    {
      index: '04',
      name: 'Demon Legacy RPG',
      status: 'LIVE',
      category: 'GameDev',
      summary:
        'Многопользовательская RPG в Roblox Studio: собственная боевая система, игровая экономика и механики на Lua, а также кастомные 3D-ассеты и PBR-материалы из Blender.',
      pipeline: ['Blender PBR Assets', 'Roblox Studio', 'Lua Gameplay Logic', 'Multiplayer Live'],
      highlights: [
        'Самостоятельно собранный цикл от 3D-моделирования окружения до логики боёвки',
        'Сетевая синхронизация инвентаря, прогрессии и экономики между игроками',
        'Опубликованный рабочий билд, доступный напрямую в Roblox',
      ],
      tags: ['Lua', 'Roblox Studio', 'Blender', 'Multiplayer'],
      link: 'https://www.roblox.com/games/107962526921864/Demon-Legacy',
      linkLabel: 'Открыть в Roblox',
    },
  ] as ProjectItem[],
};

export interface BackgroundTrack {
  id: string;
  code: string;
  label: string;
  shortTitle: string;
  title: string;
  place: string;
  summary: string;
  points: string[];
  topics: string[];
  link?: string;
  linkLabel?: string;
}

export const background = {
  eyebrow: '04 // Подготовка и опыт',
  heading: 'Инженерная база и практика.',
  lead: 'Основные направления обучения и практики, на которых строится моя техническая подготовка.',
  tracks: [
    {
      id: 'cpm',
      code: '01',
      label: 'Робототехника',
      shortTitle: 'ЦПМ · Резерв сборной',
      title: 'Резерв сборной Москвы по робототехнике',
      place: 'Центр педагогического мастерства (ЦПМ)',
      summary:
        'Занимаюсь в проектном направлении резерва сборной Москвы по робототехнике. Разбираю инженерные регламенты, работаю над конструкцией прототипов и защитой технических решений.',
      points: [
        'Проектная подготовка в резервном составе сборной Москвы',
        'Проектирование, сборка и отладка аппаратных узлов',
        'Отборочный этап пройден на максимальный балл (теория 7/7, практика 6/6)',
      ],
      topics: ['Проектная робототехника', 'Механика', 'Электроника', 'Прототипирование'],
      link: 'https://mosrobotics.ru/sbornaya-po-robototexnike-itogi-otbora-2/',
      linkLabel: 'Итоги отбора',
    },
    {
      id: 'school',
      code: '02',
      label: 'Физмат-профиль',
      shortTitle: 'Школа № 1329 · 7Ф',
      title: 'Физико-космический класс',
      place: 'ГБОУ Школа № 1329, Москва',
      summary:
        'Учусь в профильном физико-космическом классе. Углублённая физика и математика дают хорошую теоретическую опору для расчётов в электронике, механике и программировании.',
      points: [
        'Профильный и олимпиадный курс физики',
        'Углублённая математика и логика доказательств',
        'Прикладные задачи на стыке физики и инженерии',
      ],
      topics: ['Физика', 'Математика', 'Олимпиадные задачи', 'Инженерные расчёты'],
    },
    {
      id: 'yandex',
      code: '03',
      label: 'Разработка и ИИ',
      shortTitle: 'Яндекс Лицей',
      title: 'Программирование, SQL, Go и ИИ',
      place: 'Яндекс Лицей · Яндекс Кружок',
      summary:
        'Прохожу практические треки по разработке и искусственному интеллекту: от баз данных и сервисов на Go до прикладных задач машинного обучения.',
      points: [
        'Разработка прикладных скриптов и сервисов на Python и Go',
        'Проектирование таблиц и запросов на SQL',
        'Применение моделей ИИ и компьютерного зрения в проектах',
      ],
      topics: ['Python', 'Go', 'SQL', 'Machine Learning'],
    },
    {
      id: 'cad3d',
      code: '04',
      label: '3D-инженерия',
      shortTitle: 'САПР & 3D-печать',
      title: 'Прототипирование корпусов и узлов',
      place: 'КОМПАС-3D · FreeCAD · Blender · Bambu Lab A1 mini',
      summary:
        'Больше года моделирую детали в САПР и два года работаю с 3D-печатью. Использую собственный принтер для быстрых итераций корпусов и креплений под электронику.',
      points: [
        'Твердотельное моделирование в КОМПАС-3D и FreeCAD',
        'Создание 3D-ассетов и визуализация в Blender',
        'Подбор режимов печати и допусков на Bambu Lab A1 mini с AMS Lite',
      ],
      topics: ['КОМПАС-3D', 'FreeCAD', 'Blender', 'Bambu Lab A1 mini'],
    },
  ] as BackgroundTrack[],
};

export const telegramChannel = {
  eyebrow: '05 // Инженерный блог',
  badge: 'Telegram-канал',
  handle: '@Set_AE_ez',
  href: 'https://t.me/Set_AE_ez',
  heading: 'Закулисье проектов в Telegram.',
  body: 'Пишу о том, что реально происходит за рабочим столом: сборка прототипов, тесты 3D-печати, настройка домашнего сервера на Raspberry Pi, эксперименты с нейросетями и разборы технических решений без воды.',
  topics: [
    {label: 'Железо и прототипы', detail: 'Сборки, тесты датчиков, провалы и удачные итерации'},
    {label: 'Raspberry Pi & Linux', detail: 'Go/Python-сервисы, оптимизация памяти и сеть'},
    {label: '3D-печать и САПР', detail: 'Корпуса, крепления, настройки Bambu Lab A1 mini'},
    {label: 'AI и код', detail: 'Компьютерное зрение, автоматизация и Telegram-боты'},
  ],
  cta: 'Открыть канал',
};

export interface ContactItem {
  label: string;
  hint: string;
  value: string;
  href: string;
  copyValue?: string;
  featured?: boolean;
}

export const contacts = {
  eyebrow: '06 // Контакты',
  heading: 'На связи.',
  body: 'Если есть интересная инженерная задача, проект или идея для совместной работы — быстрее всего отвечу в Telegram.',
  items: [
    {
      label: 'Telegram-канал',
      hint: 'Заметки о проектах, железе и разработке',
      value: '@Set_AE_ez',
      href: 'https://t.me/Set_AE_ez',
      featured: true,
    },
    {
      label: 'Личный Telegram',
      hint: 'Быстрая связь по задачам и вопросам',
      value: '@Set_ez',
      href: 'https://t.me/Set_ez',
      featured: false,
    },
    {
      label: 'GitHub',
      hint: 'Репозитории и исходный код',
      value: 'nikizi1234-ship-it',
      href: 'https://github.com/nikizi1234-ship-it',
      featured: false,
    },
    {
      label: 'Email',
      hint: 'Для писем и материалов по проектам',
      value: 'nikizi1234@gmail.com',
      href: 'mailto:nikizi1234@gmail.com',
      copyValue: 'nikizi1234@gmail.com',
      featured: false,
    },
  ] as ContactItem[],
};
