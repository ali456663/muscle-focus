import { useEffect } from 'react'
import { useLanguage } from './useLanguage'
import { SEO_PAGES, NOINDEX_PATHS, SITE_URL } from '../data/seoPages'

const pageTitles = {
  sv: {
    clientLogin: 'Logga in | Muscle & Focus',
    localTrainer: SEO_PAGES['/personlig-tranare-sodertalje'].title,
    onlineCoach: SEO_PAGES['/online-coach'].title,
    clientRegister: 'Skapa konto | Muscle & Focus',
    clientProfile: 'Min profil | Muscle & Focus',
    resetPassword: 'Återställ lösenord | Muscle & Focus',
    home: 'Muscle & Focus | Personlig Tränare, Online Coach & Kostrådgivning',
    packages: 'Träningspaket | Din Personliga Tränare Online | Muscle & Focus',
    apply: 'Bli Klient | Skräddarsydd Personlig Träning Online | Muscle & Focus',
    bmi: 'BMI-räknare | Räkna ut BMI & Viktklass | Muscle & Focus',
    licenses: 'Licenser & Certifikat | Certifierad Personlig Tränare | Muscle & Focus',
    terms: 'Köpvillkor & Information | Muscle & Focus',
    whyStrength: 'Varför Styrketräna? Fördelar för Kropp & Sinne | Muscle & Focus',
    idealClient: 'Ideal Kund & Coachningsprofil | Muscle & Focus',
    findBuddy: 'Hitta Träningskompis Online | Muscle & Focus',
    admin: 'Admin Dashboard | Muscle & Focus',
    notFound: 'Sidan hittades inte | Muscle & Focus',
    paymentSuccess: 'Betalning Mottagen | Tack för ditt köp | Muscle & Focus',
    paymentCancel: 'Betalning Avbruten | Muscle & Focus',
  },
  en: {
    clientLogin: 'Log in | Muscle & Focus',
    localTrainer: 'Personal Trainer in Södertälje | Muscle & Focus',
    onlineCoach: 'Online Coach & Personal Training Online | Muscle & Focus',
    clientRegister: 'Create account | Muscle & Focus',
    clientProfile: 'My profile | Muscle & Focus',
    resetPassword: 'Reset password | Muscle & Focus',
    home: 'Muscle & Focus | Personal Trainer, Online Coach & Nutritionist',
    packages: 'Training Packages | Personal Training & Coaching | Muscle & Focus',
    apply: 'Become a Client | Personal Trainer Online | Muscle & Focus',
    bmi: 'BMI Calculator | Health & Weight Class | Muscle & Focus',
    licenses: 'Licenses & Certificates | Certified Personal Trainer | Muscle & Focus',
    terms: 'Terms & Conditions | Muscle & Focus',
    whyStrength: 'Why Strength Training? Benefits for Body & Mind | Muscle & Focus',
    idealClient: 'Ideal Client Profile | Muscle & Focus',
    findBuddy: 'Find Training Buddy Online | Muscle & Focus',
    admin: 'Admin Dashboard | Muscle & Focus',
    notFound: 'Page Not Found | Muscle & Focus',
    paymentSuccess: 'Payment Received | Thank you for your purchase | Muscle & Focus',
    paymentCancel: 'Payment Cancelled | Muscle & Focus',
  },
  fa: {
    clientLogin: 'ورود | Muscle & Focus',
    clientRegister: 'ایجاد حساب کاربری | Muscle & Focus',
    clientProfile: 'پروفایل من | Muscle & Focus',
    resetPassword: 'بازیابی رمز عبور | Muscle & Focus',
    home: 'Muscle & Focus | مربی شخصی (PT)، مربی آنلاین و مشاوره تغذیه',
    packages: 'بسته‌های تمرینی و برنامه‌ها | Muscle & Focus',
    apply: 'ثبت نام و شروع تمرین | Muscle & Focus',
    bmi: 'محاسبه‌گر BMI و شاخص توده بدنی | Muscle & Focus',
    licenses: 'مجوزها و مدرک‌های رسمی مربیگری | Muscle & Focus',
    terms: 'شرایط و قوانین خرید | Muscle & Focus',
    whyStrength: 'چرا تمرینات قدرتی؟ فواید برای ذهن و بدن | Muscle & Focus',
    idealClient: 'مشتری ایده‌آل و مشخصات | Muscle & Focus',
    findBuddy: 'یافتن هم‌تمرینی آنلاین | Muscle & Focus',
    admin: 'داشبورد مدیریت | Muscle & Focus',
    notFound: 'صفحه یافت نشد | Muscle & Focus',
    paymentSuccess: 'پرداخت با موفقیت انجام شد | Muscle & Focus',
    paymentCancel: 'پرداخت لغو شد | Muscle & Focus',
  }
}

const ogDescriptions = {
  sv: 'Nå dina mål med Ali Wafa, din certifierade personliga tränare och online coach. Vi erbjuder skräddarsydda träningsprogram, kostscheman och coaching online eller på plats.',
  en: 'Reach your goals with Ali Wafa, your certified personal trainer and online coach. We offer tailored workout programs, diet plans, and coaching online or on-site.',
  fa: 'به اهداف خود برسید با علی وفا، مربی شخصی معتبر و مربی آنلاین شما. ما برنامه‌های تمرینی سفارشی، برنامه‌های غذایی و مربیگری آنلاین یا حضوری ارائه می‌دهیم.'
}

export function usePageTitle(pageKey) {
  const { language } = useLanguage()

  useEffect(() => {
    const titles = pageTitles[language] || pageTitles['sv']
    const key = { client_login: 'clientLogin', client_register: 'clientRegister', client_profile: 'clientProfile', reset_password: 'resetPassword' }[pageKey] || pageKey
    const path = window.location.pathname.replace(/\/+$/, '') || '/'
    const seo = SEO_PAGES[path]
    // På svenska används samma sökordsoptimerade titel som i den förrenderade HTML:en
    const title = (language === 'sv' && seo?.title) || titles[key] || titles['home']
    document.title = title

    // Update Open Graph meta tags
    const ogTitle = document.querySelector('meta[property="og:title"]')
    const ogDesc = document.querySelector('meta[property="og:description"]')
    const ogLocale = document.querySelector('meta[property="og:locale"]')

    // Sidspecifik beskrivning, canonical och robots (samma uppgifter som i den förrenderade HTML:en)
    const description = (language === 'sv' && seo?.description) || ogDescriptions[language] || ogDescriptions['sv']
    const setMeta = (selector, attrs) => {
      let el = document.head.querySelector(selector)
      if (!el) {
        el = document.createElement(attrs.rel ? 'link' : 'meta')
        document.head.appendChild(el)
      }
      Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v))
    }
    setMeta('meta[name="description"]', { name: 'description', content: description })
    setMeta('link[rel="canonical"]', { rel: 'canonical', href: SITE_URL + (path === '/' ? '/' : path) })
    setMeta('meta[property="og:url"]', { property: 'og:url', content: SITE_URL + (path === '/' ? '/' : path) })
    const noindex = NOINDEX_PATHS.includes(path) || pageKey === 'notFound'
    setMeta('meta[name="robots"]', { name: 'robots', content: noindex ? 'noindex, nofollow' : 'index, follow' })

    if (ogTitle) ogTitle.setAttribute('content', title)
    if (ogDesc) ogDesc.setAttribute('content', description)
    if (ogLocale) ogLocale.setAttribute('content', language === 'en' ? 'en_US' : language === 'fa' ? 'fa_IR' : 'sv_SE')

  }, [language, pageKey])
}
