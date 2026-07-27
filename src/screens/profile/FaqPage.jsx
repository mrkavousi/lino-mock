import React, { useState } from 'react';
import { IconButton, Icon } from '../../design-system/index.js';

const FAQ_ITEMS = [
  { q: 'چگونه می‌توانم در لینو ثبت‌نام کنم؟', a: 'با شماره موبایل خود ثبت‌نام کرده و کد تایید پیامکی را وارد کنید. سپس برای فعال‌سازی کامل حساب، احراز هویت (KYC) را تکمیل کنید.' },
  { q: 'احراز هویت (KYC) چقدر طول می‌کشد؟', a: 'در بیشتر موارد بررسی مدارک کمتر از چند ساعت زمان می‌برد. پس از تایید، سطح دسترسی حساب شما به‌صورت خودکار ارتقا می‌یابد.' },
  { q: 'چند نوع کیف پول در لینو دارم؟', a: 'در حال حاضر پنج کیف پول ریالی، دلاری، لیر ترکیه، طلا و نقره در اختیار شماست که می‌توانید بین آن‌ها جابه‌جا شوید.' },
  { q: 'چگونه کیف پولم را شارژ کنم؟', a: 'از صفحه کیف پول، گزینه انتقال یا از بخش کارت‌ها اقدام به واریز کنید. همچنین امکان شارژ مستقیم کیف پول گیفت‌کارت هم وجود دارد.' },
  { q: 'کارمزد انتقال بین کیف پول‌ها چقدر است؟', a: 'انتقال بین کیف پول‌های خودتان در لینو بدون کارمزد است. نرخ تبدیل ارز به‌صورت لحظه‌ای در صفحه تبدیل ارز نمایش داده می‌شود.' },
  { q: 'چگونه کارت مجازی یا فیزیکی درخواست دهم؟', a: 'از صفحه کارت‌ها، دکمه «کارت جدید» را بزنید و نوع کارت (مجازی یا فیزیکی) مورد نظر خود را انتخاب کنید.' },
  { q: 'در صورت مسدود شدن کارت چه باید کرد؟', a: 'از صفحه تنظیمات کارت می‌توانید کارت را موقتاً مسدود یا رفع مسدودی کنید. برای مسدودی دائم با پشتیبانی تماس بگیرید.' },
  { q: 'چگونه گیفت‌کارت بین‌المللی بخرم؟', a: 'از بخش گیفت کارت، سرویس مورد نظر را انتخاب کرده، کیف پول گیفت‌کارت را شارژ و خرید را نهایی کنید. کد گیفت‌کارت بلافاصله در بخش «گیفت کارت‌های فعال» نمایش داده می‌شود.' },
  { q: 'آیا می‌توانم یک گیفت‌کارت را دوباره بخرم؟', a: 'هر گیفت‌کارت فقط یک‌بار قابل خریداری است و تا زمانی که کد آن استفاده نشده معتبر باقی می‌ماند. برخی سرویس‌ها ممکن است موقتاً با «اتمام موجودی» مواجه شوند.' },
  { q: 'رمز عبور خود را فراموش کرده‌ام، چه کنم؟', a: 'از صفحه ورود، گزینه فراموشی رمز عبور را انتخاب کرده و مراحل بازیابی از طریق شماره موبایل یا ایمیل را دنبال کنید.' },
  { q: 'چگونه ورود دو مرحله‌ای را فعال کنم؟', a: 'از پروفایل، بخش «ورود دو مرحله‌ای» را باز کرده و یکی از روش‌های پیامک، ایمیل یا اپلیکیشن Authenticator را فعال کنید.' },
  { q: 'سقف انتقال روزانه چگونه تعیین می‌شود؟', a: 'سقف انتقال روزانه بر اساس سطح احراز هویت و نوع کیف پول شما تعیین می‌شود و از تنظیمات کارت یا کیف پول قابل تغییر در محدوده مجاز است.' },
  { q: 'چگونه دستگاه‌های متصل به حسابم را مدیریت کنم؟', a: 'از پروفایل، بخش «دستگاه‌های متصل» تمام نشست‌های فعال را می‌بینید و می‌توانید دسترسی هر دستگاه غیر از دستگاه فعلی را حذف کنید.' },
  { q: 'اطلاعات حساب من چقدر امن است؟', a: 'لینو از رمزنگاری استاندارد صنعت، احراز هویت دومرحله‌ای و پایش لحظه‌ای تراکنش‌ها برای محافظت از حساب شما استفاده می‌کند.' },
  { q: 'در صورت بروز مشکل چطور با پشتیبانی تماس بگیرم؟', a: 'از بخش «پشتیبانی آنلاین» در پروفایل می‌توانید با شماره تماس پشتیبانی، ایمیل یا وب‌سایت لینو در ارتباط باشید.' },
];

/** Frequently Asked Questions — accordion of 15 common Lino account questions. */
export function FaqPage({ dark, onBack }) {
  const [openIndex, setOpenIndex] = useState(null);

  const fg = dark ? '#FFFFFF' : '#000000';
  const bg = dark ? 'var(--dark-surface-page)' : 'var(--surface-page)';
  const cardBg = dark ? 'var(--dark-surface-card)' : '#FFFFFF';
  const border = dark ? 'var(--dark-border)' : 'var(--border-subtle)';

  return (
    <div data-name="faq-page" style={{ background: bg, minHeight: '100%', padding: '16px 20px 100px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div data-name="header-row" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <IconButton icon="chevron-right" dark={dark} onClick={onBack} />
        <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 18, color: fg }}>سوالات متداول</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {FAQ_ITEMS.map((item, i) => {
          const open = openIndex === i;
          return (
            <div key={i} style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 14, overflow: 'hidden' }}>
              <div
                onClick={() => setOpenIndex(open ? null : i)}
                style={{ padding: '13px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, cursor: 'pointer' }}
              >
                <span style={{ fontFamily: 'var(--font-fa)', fontWeight: 700, fontSize: 12.5, color: fg, lineHeight: 1.6 }}>{item.q}</span>
                <Icon name={open ? 'chevron-up' : 'chevron-down'} size={16} color="var(--lino-blue)" />
              </div>
              {open && (
                <div style={{ padding: '0 14px 14px', fontFamily: 'var(--font-fa)', fontSize: 11.5, color: fg, lineHeight: 1.8 }}>
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
