<script setup lang="ts">
useHeadSafe({ link: [{ href: "https://mastodon.social/@exer7um", rel: "me" }] })
</script>

<template>
  <UApp>
    <NuxtRouteAnnouncer />
    <NuxtLoadingIndicator color="#2563EB" />
    <NuxtLayout />
  </UApp>
</template>
