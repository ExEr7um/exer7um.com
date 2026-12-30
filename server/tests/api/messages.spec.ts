// @vitest-environment node
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest"
import handler from "~~/server/api/messages/index.post"

const { readValidatedBody } = vi.hoisted(() => ({
  readValidatedBody: vi.fn<() => Promise<unknown>>(),
}))

vi.mock("nuxt/server", async (importOriginal) => ({
  ...(await importOriginal<typeof import("nuxt/server")>()),
  defineEventHandler: (callback: unknown) => callback,
  readValidatedBody,
  useRuntimeConfig: () => ({ telegramChatId: "1", telegramUrl: "https://telegram.test" }),
}))

/** Обработчик API без обертки `defineEventHandler` */
const sendMessage = handler as unknown as () => Promise<string>

describe("Отправка сообщения в Telegram", () => {
  const telegramFetch = vi.fn<typeof fetch>()

  beforeEach(() => {
    vi.stubGlobal("fetch", telegramFetch)
    vi.spyOn(console, "error").mockReturnValue()
    readValidatedBody.mockResolvedValue({ email: "a@b.co", message: "a < b & <i>", name: "Имя" })
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
    telegramFetch.mockReset()
  })

  test("Текст отправляется без разметки", async () => {
    telegramFetch.mockResolvedValue(Response.json({ ok: true }))

    await expect(sendMessage()).resolves.toBe("OK")

    const [url, options] = telegramFetch.mock.calls[0]!

    expect(url).toBe("https://telegram.test/sendMessage")
    expect(JSON.parse(options?.body as string)).toStrictEqual({
      chat_id: "1",
      text: "Имя: Имя\nПочта: a@b.co\nСообщение: a < b & <i>",
    })
  })

  test("Ответ Telegram с ошибкой пишется в лог", async () => {
    telegramFetch.mockResolvedValue(new Response("Bad Request", { status: 400 }))

    await expect(sendMessage()).rejects.toMatchObject({
      message: "Не удалось отправить сообщение",
      status: 500,
    })
    expect(console.error).toHaveBeenCalledWith(expect.any(String), "Bad Request")
  })

  test("Адрес запроса не попадает в ответ и логи", async () => {
    telegramFetch.mockRejectedValue(new Error("connect https://telegram.test/sendMessage"))

    await expect(sendMessage()).rejects.toMatchObject({
      message: "Не удалось отправить сообщение",
      status: 500,
    })
    expect(telegramFetch).toHaveBeenCalledOnce()
    expect(JSON.stringify(vi.mocked(console.error).mock.calls)).not.toContain("telegram.test")
  })
})
