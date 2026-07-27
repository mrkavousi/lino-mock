// Merchant taxonomy + catalog for the Gift Card module (V2). Only merchants
// flagged `popular` show by default; the rest surface through Search/Filter.
export const CATEGORIES = [
  { key: 'ai', label: 'هوش مصنوعی' },
  { key: 'movies', label: 'فیلم و سریال' },
  { key: 'games', label: 'بازی' },
  { key: 'music', label: 'موسیقی' },
  { key: 'social', label: 'شبکه اجتماعی' },
  { key: 'education', label: 'آموزش' },
  { key: 'cloud', label: 'خدمات ابری' },
  { key: 'productivity', label: 'بهره‌وری' },
];

export const MERCHANTS_CATALOG = [
  // AI
  { id: 'chatgpt', name: 'ChatGPT Plus', category: 'ai', icon: 'bot', desc: 'اشتراک چت جی‌پی‌تی و ابزارهای هوش مصنوعی OpenAI', popular: true },
  { id: 'midjourney', name: 'Midjourney AI', category: 'ai', icon: 'image', desc: 'تولید تصویر اختصاصی با هوش مصنوعی' },
  { id: 'claude', name: 'Claude Pro', category: 'ai', icon: 'sparkles', desc: 'دستیار هوش مصنوعی آنتروپیک' },

  // Movies & TV
  { id: 'netflix', name: 'Netflix', category: 'movies', icon: 'tv', desc: 'فیلم، سریال و مستندهای روز دنیا', popular: true },
  { id: 'disney', name: 'Disney+', category: 'movies', icon: 'clapperboard', desc: 'دیزنی، مارول، پیکسار و استار وارز' },
  { id: 'youtube', name: 'YouTube Premium', category: 'movies', icon: 'play', desc: 'یوتیوب بدون تبلیغات و پخش پس‌زمینه' },

  // Games
  { id: 'steam', name: 'Steam Wallet', category: 'games', icon: 'gamepad-2', desc: 'خرید بازی‌های رایانه‌ای و آیتم‌ها', popular: true, soldOut: true },
  { id: 'psn', name: 'PlayStation Network', category: 'games', icon: 'gamepad-2', desc: 'بازی، اشتراک پلاس و آیتم درون‌برنامه‌ای', soldOut: true },
  { id: 'xbox', name: 'Xbox Game Pass', category: 'games', icon: 'gamepad', desc: 'کنسول مایکروسافت و اشتراک گیم‌پس' },
  { id: 'nintendo', name: 'Nintendo eShop', category: 'games', icon: 'gamepad-2', desc: 'بازی‌های نینتندو سوییچ' },

  // Music
  { id: 'spotify', name: 'Spotify Premium', category: 'music', icon: 'music', desc: 'اشتراک موسیقی بدون تبلیغ', popular: true },
  { id: 'apple_music', name: 'Apple Music', category: 'music', icon: 'music-2', desc: 'میلیون‌ها آهنگ بدون تبلیغ' },
  { id: 'soundcloud', name: 'SoundCloud Go+', category: 'music', icon: 'audio-lines', desc: 'موسیقی مستقل و پلی‌لیست بدون محدودیت' },

  // Social
  { id: 'telegram', name: 'Telegram Premium', category: 'social', icon: 'send', desc: 'اشتراک ویژه تلگرام و امکانات حرفه‌ای' },
  { id: 'discord', name: 'Discord Nitro', category: 'social', icon: 'message-circle', desc: 'امکانات ویژه دیسکورد برای سرورها' },
  { id: 'twitch', name: 'Twitch Turbo', category: 'social', icon: 'video', desc: 'حمایت از استریمرها و بیتس' },

  // Education
  { id: 'duolingo', name: 'Duolingo Plus', category: 'education', icon: 'graduation-cap', desc: 'یادگیری زبان بدون تبلیغ و آفلاین' },
  { id: 'coursera', name: 'Coursera Plus', category: 'education', icon: 'book-open', desc: 'دوره‌های دانشگاهی و مدارک معتبر' },
  { id: 'udemy', name: 'Udemy', category: 'education', icon: 'book-open', desc: 'دوره‌های آموزشی تخصصی متنوع' },

  // Cloud Services
  { id: 'apple_icloud', name: 'Apple', category: 'cloud', icon: 'apple', desc: 'آی‌کلاود، اپ استور و سرویس‌های اپل' },
  { id: 'google_one', name: 'Google One', category: 'cloud', icon: 'cloud', desc: 'فضای ابری گوگل درایو و جیمیل' },
  { id: 'dropbox', name: 'Dropbox Plus', category: 'cloud', icon: 'cloud', desc: 'ذخیره‌سازی و اشتراک‌گذاری فایل ابری' },

  // Productivity
  { id: 'notion', name: 'Notion AI & Plus', category: 'productivity', icon: 'file-text', desc: 'مدیریت پروژه و یادداشت‌برداری هوشمند' },
  { id: 'microsoft365', name: 'Microsoft 365', category: 'productivity', icon: 'layout', desc: 'ورد، اکسل، پاورپوینت و وان‌درایو' },
  { id: 'adobe', name: 'Adobe Creative Cloud', category: 'productivity', icon: 'pen-tool', desc: 'فتوشاپ، ایلاستریتور و ابزارهای طراحی' },
];

export function categoryLabel(key) {
  return CATEGORIES.find(c => c.key === key)?.label || key;
}
