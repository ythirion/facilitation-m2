# L'IA ne sauvera pas tes réunions, mais cette journée, si

[![Licence : CC BY-SA 4.0](https://img.shields.io/badge/Licence-CC%20BY--SA%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)
[![Publish Slides](https://github.com/ythirion/facilitation-m2/actions/workflows/slides.yml/badge.svg)](https://github.com/ythirion/facilitation-m2/actions/workflows/slides.yml)

Les slides en ligne : **https://ythirion.github.io/facilitation-m2**

![Slide de couverture du cours](docs/cover.png)

Techniques de facilitation : guider les groupes sans imposer de direction.
Cours de 7 heures, Master 2 Architecture et Développement Logiciel Durable, Coda Dijon.

Le matin, les étudiant·es vivent des formats facilités. L'après-midi, chaque personne facilite à son tour, avec un feedback.

## Déroulé (420 min, pauses comprises)

| # | Séquence | Durée |
|---|----------|-------|
| 00 | Ouverture | 10' |
| 01 | Impromptu Networking | 25' |
| 02 | La facilitation et la posture | 30' |
| 03 | Préparer une facilitation | 15' |
| 04 | Distribuer la parole | 20' |
| | Pause | 15' |
| 05 | Rendre visible pour décider | 15' |
| 06 | Décider et prioriser ensemble | 40' |
| 07 | Troika Consulting | 40' |
| 08 | Boîte à outils : Liberating Structures, rétrospectives, alignement | 20' |
| 09 | À toi de faciliter : préparation 40', trois passages, pause 15', débrief | 160' |
| 10 | Clôture : échelle, 1-2-4-All, ROTI | 30' |

Horaires, groupes, matériel et évaluation : [docs/deroule-formateur.md](docs/deroule-formateur.md).

## Lancer les slides

Les slides sont construites avec [Slidev](https://sli.dev).

```bash
npm install
npm run dev      # présentation en local (http://localhost:3030)
npm run build    # build statique dans dist/
npm run export   # export PDF (facilitation-m2.pdf)
```

## Structure

```
slides.md        # point d'entrée et slide de couverture
slides/          # une séquence par fichier (00-ouverture → 10-cloture)
components/      # composants Vue (Timer, PrepCanvas, CartePerso, Fiches, Illus, Troupe)
theme/           # thème Slidev (layouts, styles)
public/          # images (photos d'ateliers floutées)
public/fiches/   # fiches à imprimer (cartes, tableau, feedback, évaluation)
docs/            # déroulé pour l'intervenant
ressources/      # sources : canevas, écueils, visuels distanciel
```

## Auteur

Yoan Thirion

## Licence

Ce support est sous licence [Creative Commons Attribution - Partage dans les mêmes conditions 4.0 International (CC BY-SA 4.0)](https://creativecommons.org/licenses/by-sa/4.0/deed.fr) : tu peux le réutiliser et l'adapter, à condition de citer l'auteur et de partager tes modifications sous la même licence. Texte complet dans [LICENSE](LICENSE).

Exception : les personnages du Daily from hell (`public/fiches/images/`) viennent de l'univers Star Wars. Leurs illustrations ne sont pas couvertes par cette licence.

Canevas de préparation à la facilitation d'après Pyxis. Sketchnote « I ♥ visio » : Cyrielle Eudeline, d'après la conférence de [Romain Couturier](https://youtu.be/N4c4R4H-aFg).
