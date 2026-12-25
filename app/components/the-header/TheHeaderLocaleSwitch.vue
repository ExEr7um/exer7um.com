<script setup lang="ts">
const { locale, t } = useI18n({ useScope: "local" })
const switchLocalePath = useSwitchLocalePath()

/** Код второго языка сайта */
const otherLocale = computed(() => (locale.value === "ru" ? "en" : "ru"))
</script>

<template>
  <UTooltip :text="t('changeLocale')">
    <UButton
      :aria-label="t('changeLocale')"
      class="uppercase"
      color="neutral"
      :label="locale"
      :locale="false"
      :to="switchLocalePath(otherLocale)"
      variant="soft"
    />
  </UTooltip>
</template>

<i18n lang="yaml">
en:
  changeLocale: Change language
ru:
  changeLocale: Изменить язык
</i18n>
