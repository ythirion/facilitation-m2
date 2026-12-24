<!-- Les neuf personnages du Daily from hell, en frise en bas de slide -->
<script setup lang="ts">
const ids = ['yoda', 'obi-wan', 'empereur', 'c3po', 'han', 'luke', 'ewok', 'lando', 'boba-fett']
const base = import.meta.env.BASE_URL
</script>

<template>
  <div class="troupe" aria-hidden="true"><img v-for="id in ids" :key="id" :src="`${base}fiches/images/${id}.webp`" alt=""></div>
</template>

<style scoped>
.troupe { position: absolute; left: 64px; right: 64px; bottom: 62px; display: flex; justify-content: space-between; }
.troupe img { height: 150px; width: auto; }
</style>
