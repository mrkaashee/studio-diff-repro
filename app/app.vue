<script lang="ts" setup>
const colorMode = useColorMode()

const color = computed(() => colorMode.value === 'dark' ? '#020420' : 'white')

useHead({
  titleTemplate: title => title ? `${title} · MahamFitness` : 'Your Guide to Health and Wellness',
  meta: [{ key: 'theme-color', name: 'theme-color', content: color }]
})

if (import.meta.server) {
  useHead({
    meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }],
    htmlAttrs: { lang: 'en' }
  })
  useSeoMeta({
    ogSiteName: 'MahamFitness',
    ogType: 'website',
    twitterCard: 'summary_large_image',
    twitterSite: 'MahamFitness'
  })
}
</script>

<template>
  <UApp>
    <NuxtLoadingIndicator />
    <NuxtRouteAnnouncer />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
