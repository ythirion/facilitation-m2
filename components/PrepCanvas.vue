<script setup lang="ts">
/*
 * Canevas de préparation à la facilitation (d'après le canevas Pyxis).
 * Six zones autour du But. Chaque zone affiche ses questions guides,
 * ou le contenu du slot du même nom quand il est fourni (exemple, écueils).
 */
const props = withDefaults(defineProps<{ questions?: boolean }>(), { questions: true })

const zones = [
  {
    id: 'personnes',
    title: 'Personnes',
    icon: '<circle cx="8" cy="8" r="3"/><circle cx="16" cy="8" r="3"/><path d="M2 20c0-5 12-5 12 0M10 20c0-5 12-5 12 0"/>',
    q: ['Qui ai-je besoin d\'avoir dans la pièce ?', 'Quelles relations ces personnes ont-elles entre elles ?', 'Qu\'attend-on d\'elles avant, pendant, après ?'],
  },
  {
    id: 'but',
    title: 'But',
    icon: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    q: ['Pourquoi faisons-nous cet atelier ?', 'Que pensons-nous en retirer ?', 'Pouvons-nous mesurer nos résultats ?', 'Qu\'est-ce qui est le plus important pour sa réussite ?'],
  },
  {
    id: 'environnement',
    title: 'Environnement',
    icon: '<path d="M3 21V9l9-6 9 6v12z"/><path d="M9 21v-7h6v7"/>',
    q: ['Comment l\'environnement soutient-il l\'objectif ?', 'Lumière, disposition : quelles opportunités ?', 'De quels éléments ai-je besoin ?'],
  },
  {
    id: 'processus',
    title: 'Processus',
    icon: '<path d="M2 6h6l3 6-3 6H2l3-6zM11 6h6l3 6-3 6h-6l3-6z"/>',
    q: ['Quel processus suivra la facilitation ?', 'Comment j\'enchaîne les étapes ?', 'Quel résultat d\'une étape nourrit les suivantes ?'],
  },
  {
    id: 'methodes',
    title: 'Méthodes',
    icon: '<circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M5 19l3-3M16 8l3-3"/>',
    q: ['Comment avançons-nous pendant l\'atelier ?', 'Comment engager et impliquer les participants ?', 'De quoi ai-je besoin pour atteindre l\'objectif ?'],
  },
  {
    id: 'moi',
    title: 'Moi',
    icon: '<circle cx="12" cy="5" r="3"/><path d="M12 8v7M6 11l6-2 6 2M8 22l4-7 4 7"/>',
    q: ['Je me prépare.', 'J\'utilise mon corps et ma voix pour attirer l\'attention et stimuler l\'énergie.', 'À quoi ai-je envie d\'être attentif ?'],
  },
]
</script>

<template>
  <div class="pc" role="group" aria-label="Canevas de préparation à la facilitation">
    <span class="pc__edge pc__edge--top">Préparation</span>
    <span class="pc__edge pc__edge--left">Input</span>
    <span class="pc__edge pc__edge--right">Output · Outcome</span>
    <span class="pc__edge pc__edge--bottom">Travail post-facilitation</span>
    <div class="pc__grid">
      <section v-for="z in zones" :key="z.id" :class="['pc__zone', `pc__zone--${z.id}`]">
        <h3>
          <svg viewBox="0 0 24 24" aria-hidden="true" v-html="z.icon" />
          {{ z.title }}
        </h3>
        <slot :name="z.id">
          <ul v-if="props.questions">
            <li v-for="item in z.q" :key="item">{{ item }}</li>
          </ul>
        </slot>
      </section>
    </div>
  </div>
</template>

<style scoped>
.pc {
  position: relative;
  padding: 26px 34px;
  border: 4px solid var(--line);
}
.pc__edge {
  position: absolute;
  font-family: var(--mono);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  background: var(--bg);
  padding: 0 8px;
  white-space: nowrap;
}
.pc__edge--top { top: -10px; left: 50%; transform: translateX(-50%); }
.pc__edge--bottom { bottom: -10px; left: 50%; transform: translateX(-50%); }
.pc__edge--left { left: -2px; top: 50%; transform: translate(-50%, -50%) rotate(-90deg); }
.pc__edge--right { right: -2px; top: 50%; transform: translate(50%, -50%) rotate(90deg); }

.pc__grid {
  display: grid;
  grid-template-columns: 1fr 1.1fr 1fr;
  grid-template-rows: auto auto;
  border: 2px solid var(--line);
}
.pc__zone {
  padding: 10px 14px 12px;
  min-height: 150px;
}
.pc__zone:nth-child(-n + 3) { border-bottom: 2px solid var(--line); }
.pc__zone:not(:nth-child(3n + 1)) { border-left: 2px solid var(--line); }
.pc__zone--but {
  background: var(--hl);
  color: var(--onhl);
}
.pc__zone--but h3 { color: var(--onhl); }

.pc h3 {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 6px;
  font-size: 19px;
}
.pc h3 svg {
  width: 22px;
  height: 22px;
  flex: none;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linejoin: round;
  stroke-linecap: round;
}
.pc ul {
  margin: 0;
  padding-left: 1.1em;
}
.slidev-layout .pc li {
  font-size: 14px;
  line-height: 1.35;
  margin: 2px 0;
  max-width: none;
}

/* Post-its posés dans une zone (exemple, écueils) */
.pc :deep(.pc__notes) {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.pc :deep(.postit) {
  font-size: 13px;
  font-weight: 600;
  line-height: 1.3;
  padding: 6px 8px;
  box-shadow: 2px 3px 0 rgba(10, 10, 10, 0.18);
  flex: 1 1 140px;
}
.pc :deep(.postit strong) {
  font-weight: 800;
}
</style>
