export const recentCardRecipients = [
  { name: 'علی پروین', bank: 'بانک ملت', last4: '4291' },
  { name: 'سارا مدنی', bank: 'بانک ملی', last4: '7742' },
  { name: 'محمد رضایی', bank: 'بانک پاسارگاد', last4: '1180' },
];

export const contacts = [
  { initials: 'DK', name: 'داوود کاووسی' },
  { initials: 'MR', name: 'محمد رضایی' },
  { initials: 'AP', name: 'علی پروین' },
  { initials: 'SM', name: 'سارا مدنی' },
];

export const transactionsByCurrency = {
  IRR: [
    { icon: 'arrow-up-right', name: 'علی پرویز', date: 'سه شنبه, 10 تیر, 14:35', amount: '5,000,000 IRR', negative: true, status: 'done' },
    { icon: 'arrow-down-left', name: 'مینا رحمتی', date: 'شنبه, 7 تیر, 18:00', amount: '10,000,000 IRR', negative: true, status: 'done' },
    { icon: 'arrow-down-left', name: 'سالار مرادی', date: 'پنج شنبه, 5 تیر, 21:15', amount: '45,000,000 IRR', negative: false, status: 'done' },
    { icon: 'clock', name: 'داوود کاووسی', date: 'سه شنبه, 3 تیر, 11:45', amount: '25,000,000 IRR', negative: true, status: 'pending' },
    { icon: 'x', name: 'سارا مدنی', date: 'دوشنبه, 2 تیر, 10:15', amount: '15,000,000 IRR', negative: false, status: 'failed' },
  ],
  USD: [
    { icon: 'shopping-bag', name: 'Apple Store', date: 'Today, 14:35', amount: '$129.99', negative: true, status: 'done' },
    { icon: 'play', name: 'Netflix', date: 'Yesterday, 18:00', amount: '$15.99', negative: true, status: 'done' },
    { icon: 'banknote', name: 'Salary Deposit', date: 'Today, 09:00', amount: '$4,500.00', negative: false, status: 'done' },
    { icon: 'send', name: 'Wire Transfer', date: 'Yesterday, 11:20', amount: '$800.00', negative: true, status: 'pending' },
    { icon: 'refresh-cw', name: 'Currency Exchange', date: 'Mon, 10:15', amount: '$200.00', negative: true, status: 'failed' },
  ],
  TRY: [
    { icon: 'coffee', name: 'Migros', date: 'Bugün, 12:10', amount: '340 TRY', negative: true, status: 'done' },
    { icon: 'house', name: 'Kira', date: 'Dün, 09:00', amount: '9,500 TRY', negative: true, status: 'done' },
  ],
};

export const wallets = [
  { currency: 'IRR', balance: '10,000,000', last4: '4291', cardNumber: '6104 3378 0021 4291', holder: 'محمد هادی برکت', iban: 'IR12 0170 0000 0012 3456 7890 01', expiry: '08/27' },
  { currency: 'USD', balance: '1,250', last4: '7742', cardNumber: '4532 8890 1147 7742', holder: 'MOHAMMAD H. BARAKAT', iban: 'IR45 0170 0000 0098 7654 3210 09', expiry: '11/28' },
  { currency: 'TRY', balance: '3,400', last4: '1180', cardNumber: '5412 7734 9902 1180', holder: 'MOHAMMAD H. BARAKAT', iban: 'IR78 0170 0000 0055 4433 2211 07', expiry: '03/27' },
];

export const initialNotifications = [
  { id: 1, icon: 'send', title: 'انتقال موفق', body: 'مبلغ ۵,۰۰۰,۰۰۰ تومان به علی پرویز منتقل شد.', time: '۲ ساعت پیش', read: false },
  { id: 2, icon: 'shield-check', title: 'ورود جدید به حساب', body: 'ورود جدید از یک دستگاه ناشناس شناسایی شد.', time: 'دیروز', read: false },
  { id: 3, icon: 'gift', title: 'پیشنهاد ویژه', body: 'کد تخفیف ۱۰٪ برای خدمات بین‌المللی فعال شد.', time: '۲ روز پیش', read: false },
  { id: 4, icon: 'banknote', title: 'واریز به حساب', body: 'مبلغ ۴۵,۰۰۰,۰۰۰ تومان به حساب شما واریز شد.', time: '۳ روز پیش', read: true },
  { id: 5, icon: 'triangle-alert', title: 'یادآوری قبض', body: 'قبض برق شما تا ۳ روز دیگر سررسید می‌شود.', time: 'هفته گذشته', read: true },
];

export const financialCategories = [
  { title: 'کارت به کارت', items: [
    { icon: 'send', label: 'لینو به لینو' }, { icon: 'landmark', label: 'پایا' },
    { icon: 'zap', label: 'ساتنا' }, { icon: 'hash', label: 'شبا' } ] },
  { title: 'اینترنت', items: [
    { icon: 'wifi', label: 'ایرانسل' }, { icon: 'wifi', label: 'همراه اول' },
    { icon: 'wifi', label: 'رایتل' }, { icon: 'router', label: 'اینترنت خانگی' } ] },
  { title: 'شارژ', items: [
    { icon: 'smartphone', label: 'ایرانسل' }, { icon: 'smartphone', label: 'همراه اول' },
    { icon: 'smartphone', label: 'رایتل' }, { icon: 'smartphone', label: 'شاتل موبایل' } ] },
  { title: 'قبض', items: [
    { icon: 'droplet', label: 'آب' }, { icon: 'zap', label: 'برق' },
    { icon: 'flame', label: 'گاز' }, { icon: 'phone', label: 'تلفن ثابت' } ] },
  { title: 'بیمه', items: [
    { icon: 'shield', label: 'شخص ثالث' }, { icon: 'car', label: 'بدنه' },
    { icon: 'heart-pulse', label: 'عمر' }, { icon: 'shield-plus', label: 'تکمیلی' } ] },
  { title: 'وام', items: [
    { icon: 'file-plus', label: 'درخواست وام' }, { icon: 'credit-card', label: 'پرداخت اقساط' },
    { icon: 'gauge', label: 'رتبه اعتباری' }, { icon: 'history', label: 'سوابق وام' } ] },
  { title: 'خدمات خودرو', items: [
    { icon: 'car', label: 'خلافی خودرو' }, { icon: 'route', label: 'عوارض آزادراهی' },
    { icon: 'map', label: 'طرح ترافیک' }, { icon: 'file-text', label: 'عوارض سالیانه' } ] },
];

export const internationalGroups = [
  { title: 'اشتراک هوش مصنوعی', tiles: [
    { label: 'ChatGPT Plus', tone: 'lime', span: 1, height: 96 }, { label: 'Claude Pro', tone: 'blue', span: 1, height: 96 },
    { label: 'Midjourney', tone: 'blue', span: 1, height: 46 }, { label: 'Copilot', tone: 'lime', span: 1, height: 46 } ] },
  { title: 'گیفت کارت', tiles: [
    { label: 'Steam', tone: 'lime', span: 1, height: 96 }, { label: 'PlayStation', tone: 'blue', span: 1, height: 96 },
    { label: 'Xbox', tone: 'blue', span: 1, height: 46 }, { label: 'Apple', tone: 'lime', span: 1, height: 46 },
    { label: 'Google Play', tone: 'blue', span: 1, height: 46 }, { label: 'Spotify', tone: 'lime', span: 1, height: 46 },
    { label: 'Amazon', tone: 'blue', span: 2, height: 46 } ] },
  { title: 'اشتراک فیلم و سریال', tiles: [
    { label: 'Amazon', tone: 'blue', span: 1, height: 96 }, { label: 'Netflix', tone: 'lime', span: 1, height: 96 },
    { label: 'Disney', tone: 'blue', span: 1, height: 46 }, { label: 'Hulu', tone: 'blue', span: 1, height: 46 },
    { label: 'Hbo', tone: 'lime', span: 2, height: 46 } ] },
  { title: 'سیم کارت مجازی (E-sim)', tiles: [
    { label: 'امریکا', tone: 'lime', span: 1, height: 96 }, { label: 'کانادا', tone: 'blue', span: 1, height: 46 },
    { label: 'ترکیه', tone: 'blue', span: 1, height: 46 }, { label: 'امارات', tone: 'lime', span: 1, height: 46 },
    { label: 'قطر', tone: 'blue', span: 2, height: 46 } ] },
];

export const investmentServices = [
  { label: 'درآمد ثابت کیف ثروت', tone: 'blue' },
  { label: 'طلای کیف ثروت', tone: 'lime' },
  { label: 'سیمای کاردان', tone: 'blue' },
  { label: 'لینو باکس', tone: 'lime' },
];

export const investmentOpportunities = [
  { name: 'صندوق درآمد ثابت لینو', desc: 'ریسک پایین، نقدشوندگی روزانه', annual: '+21.4%', risk: 'کم' },
  { name: 'صندوق سهامی رشد', desc: 'رشد بلندمدت سهام بازار', annual: '+34.8%', risk: 'زیاد' },
  { name: 'صندوق طلای عیار', desc: 'پوشش تورمی با پشتوانه طلا', annual: '+18.2%', risk: 'متوسط' },
  { name: 'اوراق درآمد ثابت دولتی', desc: 'سود تضمینی ماهانه', annual: '+23.0%', risk: 'کم' },
];
