<script setup lang="ts">
import { profile } from '#shared/profile'

const [featured, ...rest] = profile.projects

const statusClass: Record<string, string> = {
  Live: 'border-acid text-acid',
  Local: 'border-line-strong text-ink',
  Code: 'border-line-strong text-mute',
}
</script>

<template>
  <section id="projects" class="relative py-24 sm:py-32">
    <div class="section-wrap">
      <SiteReveal>
        <div class="flex items-end justify-between gap-6">
          <p class="kicker">03 — Projects</p>
          <span class="font-mono text-[11px] uppercase tracking-[0.22em] text-dim">Shipped work</span>
        </div>
        <div class="rule mt-6" />
        <h2 class="display mt-12 max-w-3xl text-5xl sm:text-6xl">
          Things I've
          <span class="italic">built.</span>
        </h2>
      </SiteReveal>

      <!-- Featured: the CAISSA brand -->
      <SiteReveal v-if="featured" class="mt-16 grid items-center gap-10 lg:grid-cols-12">
        <div class="lg:col-span-7">
          <SiteProjectShots :slug="featured.slug" :name="featured.name" />
        </div>
        <div class="lg:col-span-5">
          <p class="font-mono text-[11px] uppercase tracking-[0.24em] text-acid">
            {{ featured.kind }} · {{ featured.status }}
          </p>
          <h3 class="display mt-4 text-4xl sm:text-5xl">{{ featured.name }}</h3>
          <p class="mt-4 text-xl leading-snug text-ink">{{ featured.tagline }}</p>
          <p class="mt-4 text-mute">{{ featured.description }}</p>
          <ul v-if="featured.stack" class="mt-6 flex flex-wrap gap-2">
            <li
              v-for="item in featured.stack"
              :key="item"
              class="border border-line px-3 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-mute"
            >
              {{ item }}
            </li>
          </ul>
          <div class="mt-8 flex flex-wrap gap-3">
            <a
              v-for="link in featured.links"
              :key="link.href"
              :href="link.href"
              target="_blank"
              rel="noopener"
              class="inline-flex items-center gap-2 bg-acid px-5 py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-acid-ink transition hover:opacity-90"
            >
              Visit {{ link.label }} ↗
            </a>
          </div>
        </div>
      </SiteReveal>

      <!-- Other projects -->
      <div class="mt-20 grid gap-px bg-line md:grid-cols-2">
        <SiteReveal
          v-for="(project, i) in rest"
          :key="project.slug"
          :delay="`${(i % 2) * 70}ms`"
          class="flex flex-col bg-void p-6 sm:p-8"
        >
          <SiteProjectShots :slug="project.slug" :name="project.name" />

          <div class="mt-8 flex flex-wrap items-center justify-between gap-3">
            <p class="font-mono text-[11px] uppercase tracking-[0.24em] text-acid">
              {{ String(i + 2).padStart(2, '0') }} / {{ project.kind }}
            </p>
            <span
              class="border px-2 py-1 font-mono text-[10px] uppercase tracking-[0.2em]"
              :class="statusClass[project.status]"
            >
              {{ project.status === 'Code' ? 'Source' : project.status }}
            </span>
          </div>
          <h3 class="display mt-3 text-3xl">{{ project.name }}</h3>
          <p class="mt-3 text-lg leading-snug text-ink">{{ project.tagline }}</p>
          <p class="mt-3 text-mute">{{ project.description }}</p>

          <ul v-if="'features' in project && project.features" class="mt-6 space-y-2">
            <li
              v-for="feature in project.features"
              :key="feature"
              class="border-l-2 border-acid pl-3 text-sm text-mute"
            >
              {{ feature }}
            </li>
          </ul>

          <ul v-if="project.stack" class="mt-6 flex flex-wrap gap-2">
            <li
              v-for="item in project.stack"
              :key="item"
              class="border border-line px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-mute"
            >
              {{ item }}
            </li>
          </ul>

          <div class="mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-6">
            <a
              v-for="link in project.links"
              :key="link.href"
              :href="link.href"
              target="_blank"
              rel="noopener"
              class="nav-link text-acid"
            >
              {{ link.label }} ↗
            </a>
            <span v-if="'note' in project && project.note" class="font-mono text-[11px] uppercase tracking-[0.2em] text-dim">
              {{ project.note }}
            </span>
          </div>
        </SiteReveal>

        <!-- Bots: fills the last grid cell -->
        <SiteReveal delay="70ms" class="flex flex-col justify-center bg-void p-6 sm:p-8">
          <p class="font-mono text-[11px] uppercase tracking-[0.24em] text-acid">Bots</p>
          <p class="display mt-4 text-3xl leading-tight sm:text-4xl">{{ profile.bots }}</p>
          <ul class="mt-6 flex flex-wrap gap-2">
            <li
              v-for="item in ['Telegram', 'Lichess']"
              :key="item"
              class="border border-line px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-mute"
            >
              {{ item }}
            </li>
          </ul>
        </SiteReveal>
      </div>

      <!-- Past sites that are no longer online -->
      <div class="mt-20 border-t border-line pt-12">
        <SiteReveal>
          <h3 class="display text-4xl">Also built</h3>
          <p class="mt-3 max-w-2xl text-mute">Sites I worked on that were live for years and are now offline.</p>
        </SiteReveal>
        <SiteReveal delay="80ms">
          <ul class="mt-8 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
            <li v-for="site in profile.pastProjects" :key="site.name" class="bg-void p-6">
              <div class="flex items-center justify-between gap-3">
                <p class="font-mono text-[11px] uppercase tracking-[0.22em] text-ink">{{ site.name }}</p>
                <span class="border border-line px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.2em] text-dim">Offline</span>
              </div>
              <p v-if="site.domain" class="mt-2 font-mono text-[11px] text-dim">{{ site.domain }}</p>
              <p class="mt-3 text-sm text-mute">{{ site.summary }}</p>
            </li>
          </ul>
        </SiteReveal>
      </div>
    </div>
  </section>
</template>
