import { createContext, useContext, useState, useEffect } from 'react'

type LanguageType = 'vi' | 'en'

interface LanguageContextType {
  language: LanguageType
  toggleLanguage: () => void
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<LanguageType>(() => {
    return (localStorage.getItem('language') as LanguageType) || 'vi'
  })

  useEffect(() => {
    localStorage.setItem('language', language)
    // apply body class for language-specific styles (e.g. font family)
    document.body.classList.remove('lang-vi', 'lang-en')
    document.body.classList.add(`lang-${language}`)
  }, [language])

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'vi' ? 'en' : 'vi'))
  }

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return context
}
