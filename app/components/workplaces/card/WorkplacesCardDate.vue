<script setup lang="ts">
const { date } = defineProps<{
  /** Дата карточки */
  date: Date | null | string | undefined
}>()

const { locale, t } = useI18n({ useScope: "local" })

/** Дата в формате «январь 2024» или «Настоящее время», если она не передана */
const formattedDate = computed(() => {
  if (!date) return t("presentTime")

  const value = new Date(date)
  // В базе лежит полночь по UTC, которая западнее Гринвича приходится на прошлый месяц
  const month = value.toLocaleDateString(locale.value, { month: "long", timeZone: "UTC" })

  // Вместе с годом `Intl` вывел бы «январь 2024 г.»
  return `${month} ${value.getUTCFullYear()}`
})
</script>

<template>
  <UBadge
    as="time"
    :color="date ? 'neutral' : 'primary'"
    :label="formattedDate"
    size="lg"
    variant="subtle"
  />
</template>

<i18n lang="yaml">
en:
  presentTime: Present time
ru:
  presentTime: Настоящее время
</i18n>
