// Весь текст лендинга в одном месте, чтобы правки не требовали лезть в вёрстку.

export const contacts = {
  phone: '+7 (775) 766-69-86',
  phoneHref: 'tel:+77757666986',
  email: 'info@darasoft.kz',
  instagramHref: '', // пусто — ссылка не показывается
}

export const company = {
  fullName: 'Товарищество с ограниченной ответственностью «DaraSoft»',
  bin: '250640026789',
  address: 'г. Алматы, Ауэзовский район, мкр. Мамыр-4, д. 62, индекс A10E8M0',
}

export const nav = [
  { label: 'Услуги', href: '/#services' },
  { label: 'Проекты', href: '/#cases' },
  { label: 'Процесс', href: '/#process' },
  { label: 'Контакты', href: '/#contact' },
]

export const stats = [
  { value: 30, suffix: '+', label: 'проектов' },
  { value: 20, suffix: '+', label: 'клиентов' },
  { value: 3, suffix: '+', label: 'года на рынке' },
]

export const stack = [
  'React', 'Next.js', 'TypeScript', 'Flutter', 'React Native', 'Node.js',
  'Java / Spring', 'PostgreSQL', 'Docker', 'Kubernetes', 'AWS', '1С',
]

// Партнёры: одноцветные лого в /public/partners/mono. h — высота на сайте в px,
// подобрана на глаз, чтобы широкие и квадратные лого выглядели одного «веса».
// Без logo показывается текстовый логотип.
export const partners: { name: string; logo?: string; width?: number; height?: number; h: number }[] = [
  { name: 'Qulpynai', logo: '/partners/mono/qulpynai.png', width: 367, height: 120, h: 40 },
  { name: 'Japjaryq', logo: '/partners/mono/japjaryq.png', width: 173, height: 120, h: 52 },
  { name: 'SMAN Almaty', logo: '/partners/mono/sman.png', width: 102, height: 120, h: 50 },
  { name: 'ZerDesh Innovation', logo: '/partners/mono/zerdesh.png', width: 106, height: 120, h: 56 },
  { name: 'Партнёр', logo: '/partners/mono/partner-bird.png', width: 117, height: 120, h: 48 },
  { name: 'BMG Holding', logo: '/partners/mono/bmg-holding.png', width: 420, height: 96, h: 30 },
  { name: 'DILAN', h: 26 },
]

export const services = [
  {
    title: 'Веб-разработка',
    text: 'SPA и PWA, корпоративные платформы, e-commerce, микросервисная архитектура.',
    tags: 'React · Next.js · Angular · full-stack',
  },
  {
    title: 'Мобильные приложения',
    text: 'Нативные и кроссплатформенные приложения для клиентов и сотрудников.',
    tags: 'iOS · Android · Flutter · React Native',
  },
  {
    title: 'Облако и DevOps',
    text: 'Инфраструктура, контейнеризация, автоматические сборки и деплой.',
    tags: 'AWS · Azure · GCP · Docker · Kubernetes · CI/CD',
  },
  {
    title: 'UI/UX-дизайн',
    text: 'Интерфейсы, которые понятны с первого экрана. Прототипы и тесты до разработки.',
    tags: 'Дизайн-системы · прототипы · юзабилити-тесты',
  },
  {
    title: 'Интеграции',
    text: 'Связываем ваши системы: учёт, CRM, платежи, внешние API.',
    tags: 'REST · GraphQL · 1С · CRM · платёжные системы',
  },
  {
    title: 'Поддержка и рост',
    text: 'Мониторинг 24/7, оптимизация и масштабирование после запуска.',
    tags: 'Мониторинг · производительность · масштабирование',
  },
]

export const steps = [
  { title: 'Анализ и план', text: 'Разбираем задачу, фиксируем объём, сроки и бюджет.' },
  { title: 'Дизайн', text: 'Прототип, который можно потрогать до старта разработки.' },
  { title: 'Разработка', text: 'Короткие спринты и демо каждые две недели.' },
  { title: 'Тесты и запуск', text: 'Проверяем, выкатываем, обучаем вашу команду.' },
  { title: 'Поддержка', text: 'Остаёмся рядом после релиза и развиваем продукт.' },
]

export const benefits = [
  { title: 'Прозрачный процесс', text: 'Вы видите прогресс, задачи и сроки в любой момент.' },
  { title: 'Сеньорная команда', text: 'Разработчики с опытом от 5 лет.' },
  { title: 'Agile без бюрократии', text: 'Scrum или Kanban — под ритм вашего бизнеса.' },
  { title: 'Честная цена', text: 'Конкурентная стоимость без скрытых платежей.' },
  { title: 'Быстрый старт', text: 'Начинаем за неделю, MVP — за 2–4 недели.' },
  { title: 'Не исчезаем после релиза', text: 'Долгосрочная поддержка и развитие продукта.' },
]

export const testimonials = [
  {
    name: 'Асылхан',
    role: 'CEO, Qulpynai',
    text: 'Работали над MVP нашего продукта. Команда Darasoft быстро поняла концепцию и создала отличный продукт в срок. Рекомендую!',
  },
  {
    name: 'Мария Сидорова',
    role: 'CTO, RetailCompany',
    text: 'Профессиональная разработка, четкая коммуникация, соблюдение сроков. Продолжаем сотрудничество уже второй год.',
  },
  {
    name: 'Ерсултан Нурланович',
    role: 'Основатель, AutoHub',
    text: 'Отличный результат по разумной цене. Помогли запустить проект в срок и с высоким качеством кода.',
  },
]

export const projectTypes = ['Веб-платформа', 'Мобильное приложение', 'Интеграция', 'Дизайн', 'Другое']
