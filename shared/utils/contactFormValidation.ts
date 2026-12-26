import * as z from "zod/mini"

/**
 * Сообщение пользователя.
 *
 * Ограничения длины в сумме укладываются в лимит Telegram — 4096 символов на сообщение.
 */
export const messageSchema = z.object({
  email: z.email().check(z.maxLength(254)),
  message: z.string().check(z.minLength(2), z.maxLength(3500)),
  name: z.string().check(z.minLength(2), z.maxLength(100)),
})

/** Сообщение пользователя */
export type MessageSchema = z.infer<typeof messageSchema>
