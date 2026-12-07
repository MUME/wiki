<script setup lang="ts">
import { withBase } from 'vitepress'
import { data } from '../../../recent-changes.data'

const edits = data.edits.slice(0, 5)
// Only worth naming people once there is more than one.
const thanks = data.contributors.length > 1 ? data.contributors : []

function ago(iso: string): string {
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 864e5)
  if (days < 1) return 'today'
  if (days < 31) return `${days}d ago`
  if (days < 365) return `${Math.floor(days / 30)}mo ago`
  return `${Math.floor(days / 365)}y ago`
}
const ghUrl = (u: string) => `https://github.com/${u}`
</script>

<template>
  <section class="rc" aria-labelledby="rc-title">
    <div class="rc-inner">
      <h2 id="rc-title">Recent contributions</h2>
      <p class="rc-intro">
        Every edit helps new players.
        <a :href="withBase('/pages/Contributing')">Add yours</a>
      </p>

      <ul v-if="edits.length" class="rc-list">
        <li v-for="e in edits" :key="e.url">
          <a :href="withBase(e.url)">{{ e.title }}</a>
          <span class="rc-meta">
            {{ e.author }} · <time :datetime="e.date">{{ ago(e.date) }}</time>
          </span>
        </li>
      </ul>

      <p v-if="thanks.length" class="rc-thanks">
        Thanks to our recent contributors:
        <template v-for="(c, i) in thanks" :key="c.github ?? c.author">
          <a v-if="c.github" :href="ghUrl(c.github)" rel="noopener">{{ c.author }}</a>
          <template v-else>{{ c.author }}</template>{{ i < thanks.length - 1 ? ', ' : '' }}
        </template>
      </p>
    </div>
  </section>
</template>

<style scoped>
/* Match VitePress home feature grid gutters so the section lines up with the cards. */
.rc { padding: 40px 24px 0; margin-bottom: 48px; }
.rc-inner { max-width: 1152px; margin: 0 auto; }
.rc h2 { margin: 0 0 4px; padding: 0; border: 0; font-size: 1.25rem; }
.rc-intro, .rc-thanks { margin: 0; color: var(--vp-c-text-2); font-size: 0.95rem; }
.rc-thanks { margin-top: 12px; }
.rc-list { list-style: none; margin: 12px 0 0; padding: 0; }
.rc-list li { display: flex; justify-content: space-between; align-items: baseline; gap: 16px; min-height: 44px; padding: 8px 0; border-top: 1px solid var(--vp-c-divider); }
.rc-list li:last-child { border-bottom: 1px solid var(--vp-c-divider); }
.rc-meta { flex: none; font-size: 0.85rem; color: var(--vp-c-text-2); white-space: nowrap; }
@media (min-width: 640px) { .rc { padding: 40px 48px 0; } }
@media (min-width: 960px) { .rc { padding: 40px 64px 0; } }
@media (max-width: 520px) {
  .rc-list li { flex-direction: column; gap: 0; }
}
</style>
