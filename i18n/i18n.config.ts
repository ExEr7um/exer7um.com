/** Правила склонения в русском */
const russianPluralRules = new Intl.PluralRules("ru")

export default defineI18nConfig(() => ({
  pluralRules: {
    // Порядок форм в переводах: «1 год | 2 года | 5 лет»
    ru: (count) =>
      ["one", "few", "many"].indexOf(russianPluralRules.select(count)),
  },
}))
