import { getLanguage } from 'obsidian'
import { type SupportedLocale, supportedLocales, useI18n } from 'virtual:i18n'

const lang = getLanguage()
const locale = supportedLocales.has(lang) ? lang as SupportedLocale : 'en'

const { m } = useI18n(locale)
export { m }
