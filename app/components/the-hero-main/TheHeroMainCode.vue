<script setup lang="ts">
const { title } = defineProps<{
  /** Заголовок, который выводится в коде */
  title: string
}>()

const { t } = useI18n()

/** Цвета кнопок управления окном */
const buttonColors = ["bg-red-500", "bg-yellow-500", "bg-green-500"] as const satisfies string[]

/** Первая строка описания: не больше 53 символов, до границы слова */
const firstLineRegex = /^(.{1,53})\s/

/** Описание, разбитое на две строки */
const description = computed(() => t("descriptions.index").replace(firstLineRegex, "$1\n      "))
</script>

<template>
  <div
    class="w-full overflow-hidden rounded-2xl bg-[#011627] px-4 pb-4 text-[.625rem] shadow-lg sm:px-6 sm:pb-6 sm:text-xs md:text-sm lg:w-max lg:text-xs xl:text-sm"
  >
    <div class="flex h-10 items-center gap-x-2 sm:h-12">
      <div
        v-for="color in buttonColors"
        :key="color"
        class="size-2.5 rounded-full sm:size-3"
        :class="color"
        data-testid="windowButton"
      />
      <code class="ml-auto">TheHero.vue</code>
    </div>
    <pre><code>&lt;<span class="tag">section</span> <span class="attribute">class</span>=<span class="quote">"<span class="string">flex items-center justify-between gap-x-8 py-8</span>"</span>&gt;
  &lt;<span class="tag">div</span> <span class="attribute">class</span>=<span class="quote">"<span class="string">flex max-w-md flex-col gap-y-8</span>"</span>&gt;
    &lt;<span class="tag">h1</span>&gt;<span class="text">{{ title }}</span>&lt;/<span class="tag">h1</span>&gt;
    &lt;<span class="tag">p</span>&gt;
      <span class="text">{{ description }}</span>
    &lt;/<span class="tag">p</span>&gt;
    &lt;<span class="component">UiContactMeButton</span> /&gt;
  &lt;/<span class="tag">div</span>&gt;
  &lt;<span class="component">TheHeroMainCode</span> /&gt;
&lt;/<span class="tag">section</span>&gt;</code></pre>
  </div>
</template>

<style scoped>
/* Цвета темы Night Owl */
pre {
  color: #7fdbca;
}

.attribute {
  color: #c5e478;
  font-style: italic;
}

.component {
  color: #c5e478;
}

.quote {
  color: #d9f5dd;
}

.string {
  color: #ecc48d;
}

.tag {
  color: #caece6;
}

.text {
  color: #d6deeb;
}
</style>
