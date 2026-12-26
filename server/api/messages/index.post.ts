import type { FetchError } from "ofetch"

import { createError, defineEventHandler, readValidatedBody, useRuntimeConfig } from "nuxt/server"
import { $fetch } from "ofetch"

export default defineEventHandler(async (event) => {
  const runtimeConfig = useRuntimeConfig()

  const { email, message, name } = await readValidatedBody(event, messageSchema)

  try {
    // Отправляем запрос к боту Telegram
    await $fetch("/sendMessage", {
      baseURL: runtimeConfig.telegramUrl,
      body: {
        chat_id: runtimeConfig.telegramChatId,
        text: `Имя: ${name}\nПочта: ${email}\nСообщение: ${message}`,
      },
      method: "POST",
    })
  } catch (error) {
    // Текст ошибки содержит адрес запроса, поэтому в лог пишем только ответ Telegram
    console.error("Ошибка отправки сообщения в Telegram", (error as FetchError).data)

    throw createError({ message: "Не удалось отправить сообщение", status: 500 })
  }

  return "OK"
})
