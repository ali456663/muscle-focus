import { createContext, useState, useEffect } from 'react'
import sv from '../i18n/sv'

const LOADERS = {
  en: () => import('../i18n/en'),
  fa: () => import('../i18n/fa'),
}

export const LanguageContext = createContext()

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('language') || 'sv'
  })

  useEffect(() => {
    localStorage.setItem('language', language)
    // Handle RTL for Persian
    if (language === 'fa') {
      document.documentElement.dir = 'rtl'
      document.documentElement.lang = 'fa'
    } else {
      document.documentElement.dir = 'ltr'
      document.documentElement.lang = language
    }
  }, [language])

  // Svenska finns alltid. Engelska och persiska laddas först när de behövs (mindre JavaScript vid start).
  const [dicts, setDicts] = useState({ sv })

  useEffect(() => {
    const needed = language === 'fa' ? ['fa', 'en'] : language === 'en' ? ['en'] : []
    needed.filter(l => !dicts[l]).forEach(l => {
      LOADERS[l]().then(m => setDicts(d => ({ ...d, [l]: m.default }))).catch(() => {})
    })
  }, [language, dicts])

  const t = (key) => {
    // Saknas en översättning: visa engelska (för fa) eller svenska – aldrig nyckelnamnet
    return dicts[language]?.[key] ?? dicts.en?.[key] ?? dicts.sv[key] ?? key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}
