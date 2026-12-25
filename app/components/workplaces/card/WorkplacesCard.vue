<script setup lang="ts">
import type { schema } from "hub:db"

defineProps<{
  /** Проект */
  workplace: Omit<
    schema.Workplace,
    "createdAt" | "descriptionEN" | "descriptionRU" | "titleEN" | "titleRU"
  > & { description: string; tags: schema.Tag[]; title: string }
}>()
</script>

<template>
  <div class="col-span-full grid grid-flow-dense grid-cols-subgrid gap-y-6 card p-5 sm:p-6">
    <NuxtImg
      :alt="workplace.title"
      class="size-28 rounded-lg sm:size-40"
      height="160"
      loading="lazy"
      provider="cloudinary"
      :src="workplace.logo"
      width="160"
    />
    <div class="col-span-2 flex flex-col gap-y-6 self-center lg:col-span-1">
      <UiCardContent
        :description="workplace.description"
        large-title
        :tags="workplace.tags"
        :title="workplace.title"
      />
    </div>
    <div
      class="flex flex-col-reverse items-end gap-x-3 gap-y-2 self-start justify-self-end sm:flex-row sm:items-center"
    >
      <WorkplacesCardDate data-testid="startDate" :date="workplace.startDate" />
      <hr class="hidden w-4 border-neutral-200 sm:block dark:border-neutral-700" />
      <WorkplacesCardDate data-testid="endDate" :date="workplace.endDate" />
    </div>
  </div>
</template>
