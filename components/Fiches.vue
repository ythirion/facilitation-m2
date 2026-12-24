<script setup lang="ts">
/*
 * Liens vers les fiches à imprimer d'une activité, en haut à droite de la slide.
 * Les fichiers sont dans public/fiches/.
 * Un PDF se télécharge, une page HTML s'ouvre dans un onglet.
 * Usage : <Fiches :items="[['fiche-feedback.html', 'Fiche de feedback']]" />
 */
defineProps<{ items: [string, string][] }>()
const base = import.meta.env.BASE_URL
</script>

<template>
  <nav class="fiches" aria-label="Fiches de l'activité">
    <a v-for="[path, label] in items" :key="path" :href="`${base}fiches/${path}`" target="_blank" rel="noopener" :download="path.endsWith('.pdf') ? '' : undefined">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 9V3h10v6M7 18H4v-7h16v7h-3M7 14h10v7H7z" /></svg>
      {{ label }}
    </a>
  </nav>
</template>

<style scoped>
.fiches { position: absolute; top: 14px; right: 64px; display: flex; gap: 8px; z-index: 5; }
.slidev-layout .fiches a {
  display: inline-flex; align-items: center; gap: 6px; padding: 3px 10px;
  border: 2px solid var(--line); background: var(--bg); color: var(--fg);
  font-family: var(--mono); font-size: 14px; font-weight: 700; line-height: 1.3; text-decoration: none;
}
.slidev-layout .fiches a:hover { background: var(--hl); color: var(--onhl); }
.fiches svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linejoin: round; }
</style>
