// @vitest-environment happy-dom
describe("Функция useFirstInputFocus", () => {
  let wrapper: VueWrapper

  /**
   * Функция для монтирования компонента с двумя инпутами.
   *
   * @param customQuery - кастомный запрос для querySelector
   */
  const mountComponent = (customQuery?: string) => {
    wrapper = shallowMount(
      {
        setup: () => useFirstInputFocus(customQuery),
        template: `<input id="first" /><input id="second" />`,
      },
      { attachTo: document.body },
    )
  }

  afterEach(() => {
    wrapper.unmount()
  })

  test("Фокусируется на первом инпуте", () => {
    mountComponent()

    expect(document.activeElement).toStrictEqual(wrapper.find("input#first").element)
  })

  test("Кастомный селектор", () => {
    mountComponent("#second")

    expect(document.activeElement).toStrictEqual(wrapper.find("input#second").element)
  })
})
