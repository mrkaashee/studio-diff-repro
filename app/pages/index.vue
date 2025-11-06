<script setup lang="ts">
const route = useRoute()

const { data: page } = await useAsyncData(route.path, () => {
  return queryCollection('pages').path(route.path).first()
})

if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}

const title = page.value.seo?.title || page.value.title
const description = page.value.seo?.description || page.value.description

useSeoMeta(page.value.seo || {
  titleTemplate: '%s',
  title,
})

if (import.meta.server) {
  useSeoMeta({
    description: description,
  })
}
</script>

<template>
  <UPage>
    <!--  -->
  </UPage>
</template>
