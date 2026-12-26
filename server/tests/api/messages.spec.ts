// @vitest-environment node
import { FetchError } from "ofetch"
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest"
import handler from "~~/server/api/messages/index.post"

const { readValidatedBody, telegramFetch } = vi.hoisted(() => ({
  readValidatedBody: vi.fn<() => Promise<unknown>>(),
  telegramFetch: vi.fn<(url: string, options: { body: unknown }) => Promise<void>>(),
}))

// В тестах `$fetch` подставляется автоимпортом приложения, а не глобальной переменной Nitro
vi.mock("#build/fetch", () => ({ $fetch: telegramFetch }))

vi.mock("nuxt/server", async (importOriginal) => ({
  ...(await importOriginal<typeof import("nuxt/server")>()),
  defineEventHandler: (callback: unknown) => callback,
  readValidatedBody,
  useRuntimeConfig: () => ({ telegramChatId: "1", telegramUrl: "https://telegram.test" }),
}))

/** Обработчик API без обертки `defineEventHandler` */
const sendMessage = handler as unknown as () => Promise<string>

describe("Отправка сообщения в Telegram", () => {
  beforeEach(() => {
    vi.spyOn(console, "error").mockReturnValue()
    readValidatedBody.mockResolvedValue({ email: "a@b.co", message: "a < b & <i>", name: "Имя" })
  })

  afterEach(() => {
    vi.restoreAllMocks()
    telegramFetch.mockReset()
  })

  test("Текст отправляется без разметки", async () => {
    await expect(sendMessage()).resolves.toBe("OK")

    expect(telegramFetch.mock.calls[0]?.[1].body).toStrictEqual({
      chat_id: "1",
      text: "Имя: Имя\nПочта: a@b.co\nСообщение: a < b & <i>",
    })
  })

  test("Адрес запроса не попадает в ответ и логи", async () => {
    telegramFetch.mockRejectedValue(
      new FetchError('[POST] "https://telegram.test/sendMessage": 400 Bad Request'),
    )

    await expect(sendMessage()).rejects.toMatchObject({
      message: "Не удалось отправить сообщение",
      status: 500,
    })
    expect(telegramFetch).toHaveBeenCalledOnce()
    expect(JSON.stringify(vi.mocked(console.error).mock.calls)).not.toContain("telegram.test")
  })
})
