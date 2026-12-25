<script setup lang="ts">
import { intervalToDuration } from "date-fns"

defineProps<{
  /** Скрыть ли заголовок блока */
  hideTitle?: boolean
}>()

const { t } = useI18n({ useScope: "local" })

const { data: workplaces } = await useLocalizedFetch("/api/workplaces")

const { months, years } = intervalToDuration({
  end: new Date(),
  start: workplaces.value?.at(-1)?.startDate ?? "",
})

/** Длительность полного опыта */
const fullExperience = [years && t("years", years), months && t("months", months)]
  .filter(Boolean)
  .join(" ")
</script>

<template>
  <UiBlock :hide-title :subtitle="fullExperience" :title="$t('pages.experience')">
    <div class="grid grid-cols-[auto_1fr] gap-x-8 lg:grid-cols-[auto_1fr_auto]">
      <template v-for="workplace in workplaces" :key="workplace.id">
        <!-- @vue-expect-error - неправильно определяется тип -->
        <WorkplacesCard :workplace />
        <hr class="ml-5 h-8 w-px justify-self-center border-none bg-border last:hidden sm:ml-8" />
      </template>
    </div>
  </UiBlock>
</template>

<i18n lang="yaml">
en:
  months: "{n} month | {n} months"
  years: "{n} year | {n} years"
ru:
  months: "{n} месяц | {n} месяца | {n} месяцев"
  years: "{n} год | {n} года | {n} лет"
</i18n>
