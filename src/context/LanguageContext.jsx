import React, { createContext, useState, useEffect } from 'react'
import { translations } from '../data/translations'

export const LanguageContext = createContext()

// Thai is the primary market, so it is the default language
const DEFAULT_LANG = 'th'

function readSavedLang() {
  try {
    return localStorage.getItem('language') || DEFAULT_LANG
  } catch {
    return DEFAULT_LANG
  }
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(readSavedLang)

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const changeLang = (newLang) => {
    setLang(newLang)
    try {
      localStorage.setItem('language', newLang)
    } catch {
      // storage unavailable (private mode) — keep in-memory only
    }
  }

  // Helper function to translate nested keys.
  // Empty strings are valid values (e.g. contact.lineUrl before LINE OA exists).
  const t = (key) => {
    const keys = key.split('.')
    let value = translations[lang]
    for (let k of keys) {
      value = value?.[k]
    }
    return value === undefined ? key : value
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang: changeLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}
