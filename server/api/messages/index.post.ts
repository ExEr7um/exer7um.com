import { createError, defineEventHandler, readValidatedBody, useRuntimeConfig } from "nuxt/server"

export default defineEventHandler(async (event) => {
  const runtimeConfig = useRuntimeConfig()

  const { email, message, name } = await readValidatedBody(event, messageSchema)

  let response: Response | undefined

  try {
    // Отправляем запрос к боту Telegram
    response = await fetch(`${runtimeConfig.telegramUrl}/sendMessage`, {
      body: JSON.stringify({
        chat_id: runtimeConfig.telegramChatId,
        text: `Имя: ${name}\nПочта: ${email}\nСообщение: ${message}`,
      }),
      headers: { "Content-Type": "application/json" },
      method: "POST",
    })
  } catch {
    // Текст сетевой ошибки может содержать адрес запроса с токеном бота, поэтому в лог его не пишем
  }

  if (!response?.ok) {
    console.error("Ошибка отправки сообщения в Telegram", await response?.text())

    throw createError({ message: "Не удалось отправить сообщение", status: 500 })
  }

  return "OK"
})
