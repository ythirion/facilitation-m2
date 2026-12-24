<script setup lang="ts">
import { computed } from 'vue'

// Personnage du Daily from hell : l'image vient des cartes imprimées (public/fiches/images).
// Le slot décrit le geste de facilitation qui ramène le personnage dans le groupe.
const props = defineProps<{ id: string; name: string; joue: string }>()
const url = computed(() => `${import.meta.env.BASE_URL}fiches/images/${props.id}.webp`)
</script>

<template>
  <div class="perso">
    <img :src="url" alt="">
    <div>
      <h3>{{ name }}</h3>
      <p>{{ joue }}</p>
      <p v-click="1" class="perso__key"><slot /></p>
    </div>
  </div>
</template>

<style scoped>
.perso { display: grid; grid-template-columns: 76px 1fr; gap: 12px; align-items: center; padding: 8px 10px; border: 3px solid var(--line); }
.perso img { width: 76px; height: 104px; object-fit: contain; }
.perso h3 { margin: 0; font-size: 18px; }
.slidev-layout .perso p { margin: 2px 0 0; max-width: none; font-size: 14px; line-height: 1.3; }
.slidev-layout .perso p.perso__key { margin-top: 5px; padding: 2px 6px; background: var(--hl); color: var(--onhl); font-weight: 600; }
</style>
