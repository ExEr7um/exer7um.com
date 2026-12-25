describe("Склонения в переводах", () => {
  test.each([
    [0, "0 лет"],
    [1, "1 год"],
    [2, "2 года"],
    [5, "5 лет"],
    [11, "11 лет"],
    [21, "21 год"],
    [22, "22 года"],
    [111, "111 лет"],
  ])("Для числа %i в русском выбирается «%s»", (count, text) => {
    const { $i18n } = useNuxtApp()
    $i18n.mergeLocaleMessage("ru", { age: "{n} год | {n} года | {n} лет" })

    expect($i18n.t("age", count, { locale: "ru" })).toBe(text)
  })
})
