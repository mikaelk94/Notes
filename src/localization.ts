import { useLocales } from 'expo-localization'

const translations = {
  en: {
    addPlaceholder: 'Add',
    clearAllNotes: 'Clear all notes?',
    clearSelectedNotes: 'Clear selected notes?',
    cancel: 'Cancel',
    confirm: 'Yes',
  },
  fi: {
    addPlaceholder: 'Lisää',
    clearAllNotes: 'Poistetaanko kaikki muistiinpanot?',
    clearSelectedNotes: 'Poistetaanko valitut muistiinpanot?',
    cancel: 'Peruuta',
    confirm: 'Kyllä',
  },
} as const

type SupportedLanguage = keyof typeof translations

function getLanguage(
  languageCodes: readonly (string | null)[],
): SupportedLanguage {
  for (const languageCode of languageCodes) {
    if (languageCode === 'en') return 'en'
    if (languageCode === 'fi') return 'fi'
  }

  return 'en'
}

export function useTranslations() {
  const locales = useLocales()
  const language = getLanguage(locales.map(({ languageCode }) => languageCode))

  return translations[language]
}
