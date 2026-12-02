<script setup lang="ts">
import { profile } from '#shared/profile'
</script>

<template>
  <section id="faq" class="relative py-24 sm:py-32" aria-labelledby="faq-heading">
    <div class="section-wrap">
      <SiteReveal>
        <div class="flex items-end justify-between gap-6">
          <p class="kicker">06 — FAQ</p>
          <span class="font-mono text-[11px] uppercase tracking-[0.22em] text-dim">Straight answers</span>
        </div>
        <div class="rule mt-6" />
        <h2 id="faq-heading" class="display mt-12 max-w-3xl text-5xl sm:text-6xl">
          Questions people
          <span class="italic">actually ask.</span>
        </h2>
      </SiteReveal>

      <!--
        Answers stay in the DOM and visible: no accordion, no client-side
        gating. Search and answer engines read the full text on first paint.
      -->
      <dl class="mt-16 grid gap-px bg-line">
        <SiteReveal
          v-for="(item, i) in profile.faq"
          :key="item.q"
          :delay="`${Math.min(i, 6) * 60}ms`"
          class="bg-void p-8 sm:grid sm:grid-cols-12 sm:gap-8"
        >
          <dt class="sm:col-span-5">
            <p class="font-mono text-[11px] uppercase tracking-[0.24em] text-acid">
              {{ String(i + 1).padStart(2, '0') }}
            </p>
            <p class="display mt-3 text-2xl sm:text-[1.75rem]">{{ item.q }}</p>
          </dt>
          <dd class="mt-4 leading-relaxed text-mute sm:col-span-7 sm:mt-0">
            {{ item.a }}
          </dd>
        </SiteReveal>
      </dl>
    </div>
  </section>
</template>
