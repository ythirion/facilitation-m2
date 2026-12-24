---
layout: section
ecueil: 1
number: 3
part: Préparer une facilitation
---

# Préparer une facilitation

Une bonne réunion se joue avant d'entrer dans la salle.

---
class: canvas-slide
---

<span class="kicker">Canevas de préparation à la facilitation</span>

<Fiches :items="[['canevas-preparation.html', 'Canevas à imprimer']]" />

# Six zones à remplir avant d'envoyer l'invitation

<PrepCanvas />

<p class="source">D'après le canevas de préparation à la facilitation de Pyxis</p>

<!--
On commence toujours par le But, au centre : tout le reste en découle.
Input à gauche (qui, quoi en entrée), Output et Outcome à droite (ce qui existe à la fin, ce qui change après).
Le travail post-facilitation fait partie de la préparation : qui envoie la trace, qui suit les actions.
Le Processus suit une trame simple : introduction, règles, ouvrir (diverger), explorer, refermer (converger), clôture.
Il faut 20 à 30 minutes pour remplir le canevas, pour une réunion d'une heure. Tu en auras 40 cet après-midi, pour 15 à 25 minutes de facilitation.
-->

---
class: canvas-slide
---

<span class="kicker">Exemple · 90 minutes · une équipe de 8 personnes</span>

# « On passe nos semaines en réunion »

<PrepCanvas :questions="false">
  <template #but>
    <div v-click="1" class="pc__notes">
      <div class="postit">Diviser par 2 le temps passé en réunion d'ici 3 mois</div>
      <div class="postit">Sortir avec <strong>3 expériences</strong> à tester, une personne responsable par expérience</div>
      <div class="postit">Mesure : heures de réunion par semaine dans l'agenda, avant et après</div>
    </div>
  </template>
  <template #personnes>
    <div v-click="2" class="pc__notes">
      <div class="postit postit--blue">Toute l'équipe + la manager, qui organise la moitié des réunions</div>
      <div class="postit postit--blue">Invitation : « Quelles réunions vous coûtent le plus ? »</div>
      <div class="postit postit--blue">Avant : relever 2 semaines d'agenda</div>
    </div>
  </template>
  <template #environnement>
    <div v-click="3" class="pc__notes">
      <div class="postit postit--green">Salle lumineuse, chaises en cercle, pas de table</div>
      <div class="postit postit--green">Un grand mur libre pour l'inventaire des réunions</div>
      <div class="postit postit--green">Post-its, feutres, gommettes, pas d'écran</div>
    </div>
  </template>
  <template #processus>
    <div v-click="4" class="pc__notes">
      <div class="postit postit--orange">Intro et cadre <strong>10'</strong> · Inventaire des réunions <strong>20'</strong></div>
      <div class="postit postit--orange">TRIZ : « Comment garantir des réunions interminables ? » <strong>25'</strong></div>
      <div class="postit postit--orange">Gommettes et consentement <strong>20'</strong> · Qui fait quoi et ROTI <strong>15'</strong></div>
    </div>
  </template>
  <template #methodes>
    <div v-click="5" class="pc__notes">
      <div class="postit postit--pink">1-2-4-All pour l'inventaire : tout le monde écrit avant de parler</div>
      <div class="postit postit--pink">Timebox affichée, parking lot, droit de passer</div>
      <div class="postit postit--pink">Décision par consentement, annoncée dès l'intro</div>
    </div>
  </template>
  <template #moi>
    <div v-click="6" class="pc__notes">
      <div class="postit">J'organise moi aussi des réunions : je ne défends pas les miennes</div>
      <div class="postit">Attention aux personnes silencieuses et à la manager</div>
      <div class="postit">Atelier après le déjeuner : démarrage debout</div>
    </div>
  </template>
</PrepCanvas>

<!--
Faire apparaître zone par zone, dans l'ordre du canevas : on part du But.
[click] But : un objectif mesurable, et un résultat concret à la sortie (3 expériences, une personne responsable par expérience).
[click] Personnes : la manager est dans la pièce parce qu'elle organise la moitié des réunions. Sans elle, les décisions ne tiendront pas.
[click] Environnement : pas de table, pour que tout le monde soit au même niveau et puisse se lever vers le mur.
[click] Processus : on ouvre avec l'inventaire, on explore avec TRIZ, on referme avec les gommettes et le consentement. Total : 90 minutes.
[click] Méthodes : presque uniquement des outils que tu vas vivre aujourd'hui.
[click] Moi : être facilitateur et membre de l'équipe en même temps, c'est le cas le plus fréquent. Le nommer à voix haute au début.
-->

---
class: canvas-slide
---

<span class="kicker">Ce qui fait dérailler une facilitation</span>

# Sept écueils à éviter

<PrepCanvas :questions="false">
  <template #personnes>
    <div class="pc__notes">
      <div v-click class="postit postit--pink">Ne pas être inclusif</div>
      <div v-click class="postit postit--pink">Ne pas sécuriser le bon casting</div>
    </div>
  </template>
  <template #but>
    <div class="pc__notes">
      <div v-click class="postit postit--pink">Ne pas commencer par aligner l'objectif</div>
    </div>
  </template>
  <template #environnement>
    <div class="pc__notes">
      <div v-click class="postit postit--pink">Un environnement sclérosant</div>
    </div>
  </template>
  <template #processus>
    <div class="pc__notes">
      <div v-click class="postit postit--pink">Ne pas s'adapter</div>
    </div>
  </template>
  <template #methodes>
    <div class="pc__notes">
      <div v-click class="postit postit--pink">Ne pas utiliser les bons leviers en fonction du besoin du groupe</div>
    </div>
  </template>
  <template #moi>
    <div class="pc__notes">
      <div v-click class="postit postit--pink">Ne pas clarifier son rôle de facilitateur, et donc ne pas poser le cadre</div>
    </div>
  </template>
</PrepCanvas>

<!--
Chaque écueil correspond à une zone du canevas mal préparée.
Demander au groupe : « Lequel as-tu déjà vécu ? » Mains levées, sans commentaire.
Ne pas s'adapter : le plan est un point de départ. Si le groupe est ailleurs, on change de méthode, pas d'objectif.
Environnement sclérosant : salle en U face à un écran, chaises fixées, aucun mur disponible.
-->
