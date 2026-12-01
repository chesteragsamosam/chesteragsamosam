<script setup lang="ts">
const props = defineProps<{ slug: string, name: string, eager?: boolean }>()

const config = useRuntimeConfig()
const base = `${config.app.baseURL}projects/${props.slug}`
</script>

<template>
  <div class="relative pb-6 pr-[14%]">
    <figure class="overflow-hidden border border-line-strong bg-panel shadow-[0_30px_80px_-40px_rgb(77_184_255/0.35)]">
      <div class="flex items-center gap-1.5 border-b border-line px-3 py-2" aria-hidden="true">
        <span class="h-2 w-2 rounded-full bg-line-strong" />
        <span class="h-2 w-2 rounded-full bg-line-strong" />
        <span class="h-2 w-2 rounded-full bg-line-strong" />
      </div>
      <img
        :src="`${base}-desktop.jpg`"
        :alt="`${name} on desktop`"
        width="1440"
        height="900"
        :loading="eager ? 'eager' : 'lazy'"
        decoding="async"
        class="block aspect-[16/10] w-full object-cover object-top"
      >
    </figure>
    <figure class="absolute bottom-0 right-0 w-[26%] overflow-hidden rounded-[1.1rem] border-[3px] border-[#1c2a40] bg-panel shadow-[0_20px_50px_-20px_rgb(0_0_0/0.9)]">
      <img
        :src="`${base}-mobile.jpg`"
        :alt="`${name} on mobile`"
        width="780"
        height="1328"
        :loading="eager ? 'eager' : 'lazy'"
        decoding="async"
        class="block aspect-[390/664] w-full object-cover object-top"
      >
    </figure>
  </div>
</template>
