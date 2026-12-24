---
layout: section
number: 10
part: Clôture
---

# Et lundi, on fait quoi ?

Un temps pour soi, puis un temps ensemble.

---

<div class="echelle">

<div class="sheet" aria-label="Canevas de l'échelle de coaching">
  <div class="sheet__name">Mon prénom :</div>
  <div class="sheet__top">
    <svg v-click="1" class="sheet__ladder" viewBox="0 0 140 300" role="img" aria-label="Échelle de 1 à 10, sans barreau 5, une croix sur le 7">
      <path d="M30 290 50 20M90 290 110 20"/>
      <path d="M31.5 270h60M33.5 243h60M35.5 216h60M37.5 189h60M41.5 135h60M43.5 108h60M45.5 81h60M47.5 54h60M49.5 27h60"/>
      <text x="8" y="276">1</text>
      <text x="14" y="33">10</text>
      <rect class="sheet__mark-bg" x="60" y="94" width="28" height="28"/>
      <path class="sheet__mark" d="M64 98l20 20M84 98l-20 20"/>
    </svg>
    <div v-click="2" class="sheet__zone">
      <strong>10 faits qui montrent que j'y suis déjà… et 10 de plus</strong>
      <span class="sheet__lines"></span>
    </div>
  </div>
  <div class="sheet__bottom">
    <div v-click="3" class="sheet__zone">
      <div class="sheet__icons">
        <svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="26" cy="26" r="18"/><path d="M39 39l18 18"/><text x="26" y="32" text-anchor="middle">+1</text></svg>
        <svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="16" cy="24" r="6"/><circle cx="32" cy="20" r="6"/><circle cx="48" cy="24" r="6"/><path d="M6 44c4-10 16-10 20 0M22 40c4-10 16-10 20 0M38 44c4-10 16-10 20 0"/><ellipse cx="32" cy="48" rx="28" ry="8"/></svg>
      </div>
      <strong>Un point plus haut : qui verra des différences ? Lesquelles ?</strong>
    </div>
    <div v-click="4" class="sheet__zone">
      <div class="sheet__icons">
        <svg class="sheet__feet" viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="22" cy="26" rx="8" ry="13" transform="rotate(-15 22 26)"/><ellipse cx="44" cy="40" rx="8" ry="13" transform="rotate(-15 44 40)"/></svg>
      </div>
      <strong>Petits pas : dans les 10 prochains jours</strong>
    </div>
  </div>
</div>

<div>

<span class="kicker">Échelle de coaching · seul, sur une feuille · 8 minutes</span>

# Sur une échelle de 1 à 10, où en sont tes réunions ?

<p class="echelle__def"><strong>10</strong> : tu incarnes pleinement des réunions qui fonctionnent.<br><strong>1</strong> : tout l'inverse.</p>

<ol class="steps">
  <li v-click="1">Place-toi sur l'échelle</li>
  <li v-click="2"><span>Énumère au moins <strong>10 faits</strong> qui montrent que tu y es déjà. Et quoi d'autre ? <strong>10 de plus.</strong></span></li>
  <li v-click="3"><span><strong>Un point plus haut.</strong> Imagine que tu es un point plus haut sur cette échelle : qui d'autre verra des différences ? Lesquelles ?</span></li>
  <li v-click="4"><span><strong>Petits pas.</strong> Que pourrais-tu faire dans les <span class="mark">10 prochains jours</span> pour te mettre en route vers ce +1 ?</span></li>
</ol>

<Timer :minutes="8" label="Échelle" />

</div>

</div>

<!--
Faire apparaître le canevas zone par zone, au rythme du groupe. Chacun recopie le canevas sur sa feuille.
[click] L'échelle : on se situe. Le barreau 5 a disparu, pour éviter la réponse tiède.
[click] 10 faits, puis 10 de plus : on part des ressources plutôt que des manques. Les 10 suivants sont souvent les plus intéressants.
[click] Un point plus haut, pas 10 : on cherche un petit progrès, vu à travers les yeux des autres.
[click] Petits pas : une action concrète, à lancer dans les 10 prochains jours.
-->

---

<div class="side" style="--side: 420px">
<div>

<span class="kicker">1-2-4-All · 12 minutes</span>

# Qu'est-ce que je teste dès lundi ?

<ol class="steps">
  <li>Seul : je relis mon échelle et je choisis une action<span class="dur">1'</span></li>
  <li>À deux : on partage, on précise<span class="dur">2'</span></li>
  <li>À quatre : ce qui se ressemble, ce qui étonne<span class="dur">4'</span></li>
  <li>Tous : chaque groupe partage une action<span class="dur">5'</span></li>
</ol>

<Timer :minutes="12" label="1-2-4-All" />

</div>
<div>
  <img class="side__img" src="/1-2-4-all-sketch.webp" alt="Dessin : des personnes seules, puis en paires, puis en groupes de quatre, partagent leurs idées" width="1400" height="493">
  <span class="side__caption">Seul, à deux, à quatre, puis tous</span>
</div>
</div>

<p class="source">Source : 1-2-4-All, <a href="https://www.liberatingstructures.fr/">liberatingstructures.fr</a></p>

<!--
Scribe en direct au mur pendant le partage final : les actions de lundi deviennent visibles.
Revenir sur le Parking lot avant de conclure.
Récupérer les fiches de feedback avant le ROTI : elles servent à l'évaluation.
-->

---
class: gc-dark
---

<span class="kicker">ROTI · Return On Time Invested · 10 minutes</span>

# Cette journée valait-elle le temps passé ?

<div class="roti mt-4">
  <div><span class="roti__num">1</span><strong>Inutile</strong><p>J'ai perdu mon temps.</p></div>
  <div><span class="roti__num">2</span><strong>Utile, mais…</strong><p>Pas tout à fait à la hauteur du temps passé.</p></div>
  <div><span class="roti__num">3</span><strong>Moyen</strong><p>Ça valait le temps passé, sans plus.</p></div>
  <div><span class="roti__num">4</span><strong>Bien</strong><p>J'ai gagné plus que le temps passé.</p></div>
  <div class="is-key"><span class="roti__num">5</span><strong>Excellent</strong><p>Ça valait bien plus que le temps passé.</p></div>
</div>

<p class="ask mt-5">De quoi aurais-tu eu besoin pour mettre 1 point de plus ?</p>

<!--
Le vote se fait en même temps pour éviter l'effet de suivisme. Compter rapidement les mains par score et l'annoncer.
Commencer par les scores les plus bas s'ils sont prêts à parler : ce sont les retours les plus utiles.
« 1 point de plus » transforme l'évaluation en piste d'amélioration : on demande ce qui manquait, pas ce qui n'allait pas.
Remercier pour chaque retour, sans se justifier ni débattre : c'est de l'information pour la prochaine fois. Le scribe peut noter les réponses au tableau.
Le ROTI est lui-même un outil à réutiliser dès lundi, en 30 secondes, à la fin de n'importe quelle réunion.
-->

---

<span class="kicker">Pour aller plus loin</span>

<Fiches :items="[['ressources.pdf', 'Télécharger la fiche'], ['ressources.html', 'Voir la fiche']]" />

# Ressources

<div class="refs refs--six mt-2">
  <div>
    <h3>Préparer</h3>
    <ul>
      <li><a href="https://www.sessionlab.com/library">SessionLab</a><small>Activités par durée et objectif</small></li>
      <li><a href="https://pipdecks.com/products/workshop-tactics">Workshop Tactics</a><small>Jeu de cartes · Pip Decks</small></li>
    </ul>
  </div>
  <div>
    <h3>Distribuer la parole</h3>
    <ul>
      <li><a href="https://www.liberatingstructures.fr/">Liberating Structures</a><small>Les microstructures, en français</small></li>
      <li><a href="https://youtu.be/N4c4R4H-aFg">I ♥ visio</a><small>Romain Couturier · à distance</small></li>
    </ul>
  </div>
  <div>
    <h3>Décider</h3>
    <ul>
      <li><a href="https://patterns.sociocracy30.org/consent-decision-making.html">Sociocracy 3.0</a><small>Le consentement, pas à pas</small></li>
      <li><a href="https://yoan-thirion.gitbook.io/knowledge-base/agile-coaching/how-to-improve-team-decision-making">How to improve team decision making</a><small>Synthèse · Yoan Thirion</small></li>
    </ul>
  </div>
  <div>
    <h3>Faire une rétrospective</h3>
    <ul>
      <li><a href="https://retromat.org/fr/">Retromat</a><small>Des plans en cinq temps</small></li>
      <li><a href="https://www.funretrospectives.com/">FunRetrospectives</a><small>Formats, dont le voilier</small></li>
    </ul>
  </div>
  <div>
    <h3>S'aligner</h3>
    <ul>
      <li><a href="https://www.eventstorming.com/">EventStorming</a><small>Alberto Brandolini</small></li>
      <li><a href="https://jpattonassociates.com/story-mapping/">User Story Mapping</a><small>Jeff Patton</small></li>
    </ul>
  </div>
  <div>
    <h3>En équipe de développement</h3>
    <ul>
      <li><a href="https://martinfowler.com/articles/scaling-architecture-conversationally.html">Scaling Architecture, Conversationally</a><small>Décider sans architecte unique</small></li>
      <li><a href="https://adr.github.io/">Decision Records</a><small>Garder la trace des décisions</small></li>
    </ul>
  </div>
</div>

<p class="license"><a href="https://creativecommons.org/licenses/by-sa/4.0/deed.fr"><img src="/cc-by-sa.svg" alt="Licence Creative Commons BY-SA" width="88" height="31"></a> Ce support est sous licence <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.fr">CC BY-SA 4.0</a> · Yoan Thirion</p>

<!--
Laisser cette slide affichée pendant que les gens partent : ils prennent souvent une photo.
La fiche téléchargeable reprend ces liens, d'autres, et les livres (Kaner, Wilkinson, Derby et Larsen).
-->

---
layout: statement
---

# Merci.<br><mark>Et bonne réunion lundi.</mark>
