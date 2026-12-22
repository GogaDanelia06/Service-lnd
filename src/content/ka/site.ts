export const site = {
  name: 'Montavia',
  tagline: 'პროექტირება, მშენებლობა და რემონტი',
  discipline: 'არქიტექტურა და ურბანიზმი',
  founded: '2011',
  description:
    'მონტავია — პროექტირება, მშენებლობა და რემონტი თბილისში. არქიტექტურული პროექტირება, სამშენებლო სამუშაოები, რეკონსტრუქცია და ინტერიერის კომპლექტაცია.',
  address: { street: 'აღმაშენებლის გამზირი 45', city: 'თბილისი', country: 'საქართველო' },
};

export const facts = [
  { label: 'ბიურო', value: 'თბილისი, საქართველო' },
  { label: 'დაარსდა', value: '2011' },
  { label: 'მიმართულება', value: 'არქიტექტურა · ლანდშაფტი · ურბანიზმი' },
];

export const stats = [
  { value: '24', label: 'აშენებული პროექტი' },
  { value: '06', label: 'ქვეყანა' },
  { value: '12', label: 'თანამშრომელი' },
  { value: '11', label: 'წელი' },
];

export const nav = [
  { label: 'მთავარი', href: '/' },
  { label: 'ჩვენ შესახებ', href: '/about' },
  { label: 'სერვისები', href: '/services', children: [{ label: 'პორტფოლიო', href: '/work' }] },
  { label: 'კონტაქტი', href: '/contact' },
];

export const ui = {
  skip: 'გადასვლა კონტენტზე',
  home: 'მთავარი',
  openMenu: 'მენიუს გახსნა',
  closeMenu: 'მენიუს დახურვა',
  language: 'ენა',
  getStarted: 'დაგვიკავშირდით',
  nextProject: 'შემდეგი პროექტი',
  backToWork: 'ნამუშევრებზე დაბრუნება',
  notFound: 'ასეთი გვერდი არ არსებობს.',
  notFoundBody: 'ბმული შესაძლოა მოძველებულია, ან გვერდი გადატანილია.',
  colophon: 'დიზაინი და დეველოპმენტი',
  rights: 'მონტავია. ყველა უფლება დაცულია.',
  nav: { primary: 'მთავარი ნავიგაცია', footer: 'ქვედა ნავიგაცია' },
  byTheNumbers: 'ციფრებში',
  details: {
    studio: 'ბიურო',
    email: 'ელ. ფოსტა',
    telephone: 'ტელეფონი',
    elsewhere: 'სოციალური ქსელები',
  },
  sections: {
    legal: 'იურიდიული',

    work: 'ნამუშევრები',
    practice: 'პრაქტიკა',
    selectedWork: 'შერჩეული ნამუშევრები',
    approach: 'მიდგომა',
    about: 'ჩვენ შესახებ',
    team: 'გუნდი',
    press: 'პრესა',
    contact: 'კონტაქტი',
    services: 'სერვისები',
    studio: 'ბიურო',
    enquiries: 'შეკითხვები',
  },
  gallery: {
    open: 'გადიდება',
    previous: 'წინა ფოტო',
    next: 'შემდეგი ფოტო',
    close: 'დახურვა',
  },
  spec: {
    client: 'დამკვეთი',
    location: 'ლოკაცია',
    programme: 'პროგრამა',
    area: 'ფართობი',
    completed: 'დასრულდა',
    status: 'სტატუსი',
  },
  form: {
    firstName: 'სახელი',
    lastName: 'გვარი',
    email: 'ელ. ფოსტა',
    phone: 'ტელეფონი',
    subject: 'თემა',
    message: 'შეტყობინება',
    send: 'გაგზავნა',
    sending: 'იგზავნება…',
    sent: 'შეტყობინება გაიგზავნა',
    company: 'კომპანია',
    required: 'სავალდებულო',
    thanks: 'გმადლობთ — მალე დაგიკავშირდებით.',
    checkFields: 'გთხოვთ, შეამოწმოთ მონიშნული ველები.',
    deliveryFailed: 'გაგზავნა ვერ მოხერხდა. გთხოვთ, მოგვწეროთ პირდაპირ ელ. ფოსტაზე.',
    tooMany: 'ძალიან ბევრი შეტყობინება გაიგზავნა. გთხოვთ, სცადოთ რამდენიმე წუთში.',
    errors: {
      firstName: 'სავალდებულოა',
      lastName: 'სავალდებულოა',
      email: 'მიუთითეთ სწორი ელ. ფოსტა',
      phone: 'მიუთითეთ ტელეფონის ნომერი',
      messageShort: 'მინიმუმ 10 სიმბოლო',
      tooLong: 'ძალიან გრძელია',
    },
  },
};
