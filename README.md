# Slide Out

Gratis blokkenpuzzel in de stijl van "Block Out!" (kleur-sorteer/schuifpuzzel). Eigen code en ontwerp, geen assets van de originele app.

Open `index.html` in een browser (desktop of mobiel).

## Regels
- **Moeilijkheidslabel**: volgt de echte moeilijkheid van het level (lengte oplossing, aantal blokken, speciale onderdelen), niet alleen de plek in de cyclus.
- **Sterren**: elk level levert 1-3 sterren op (3 = binnen de richtlijn); de beste score wordt bewaard en staat bij het levelnummer.
- **Bonusstenen** (vanaf level 20, bonusbusje "+2" op het blok): als zo een blok van het bord gaat, krijg je 2 (moeilijk: 3) extra zetten.
- **Dynamiet**: de lont is maar 1-2 zetten langer dan de snelste manier om het blok met de bom eruit te krijgen; je moet dat blok dus vroeg vrijspelen.
- **Dynamiet in een kluis**: de lont begint pas te tellen als de kluis opengaat.
- **Tweekleurige blokken** (vanaf level 40): door de poort van de buitenste kleur verliest het blok zijn schil en blijft liggen in de binnenste kleur; die moet daarna nog door de poort van die kleur.
- **Kluizen** (vanaf level 55, gemiddeld, oneven levels): een vak met een getal blijft dicht tot dat aantal blokken van de kleur van de kluis door hun poort is; dan komen de blokken erin vrij.
- Sleep een blok in een richting; het schuift tot het een muur of ander blok raakt.
- Een blok verlaat het bord via de poort van zijn eigen kleur, mits het er helemaal in past.
- Haal alle blokken van het bord. Terugzetten is onbeperkt en gratis.

## Levels
- 1–10: rechthoekige blokken, één per kleur
- 11–24: puzzelstukken (hoekstukken), en vanaf 16 borden met muren, trappen en uitsparingen
- 25–44: grotere stukken (L, T, Z), rechthoekige borden, meerdere blokken per kleur
- Vanaf level 11 wisselen de levels vast af: 3× makkelijk, 3× gemiddeld, 2× moeilijk (met label boven het bord)
- Vanaf level 30: **tweelingborden** — twee borden in één level; ijspoorten tellen over beide borden samen af
- Vanaf 20: **ijspoorten** — een poort met een nummer blijft dicht; het nummer daalt met elk blok dat je van het bord haalt en bij 0 gaat de poort open
- Vanaf level 35: **dynamiet** — een blok met een afteltal; het telt af per zet (een hint telt ook) en het blok moet op tijd door zijn poort, anders ontploft het en heb je verloren
- 45+: moeilijke levels met 9 tot 12 blokken, grotere borden en meer muren

## Functies
- Eindeloos veel levels, oplosbaar gegarandeerd door een ingebouwde solver
- Zettenlimiet per level
- Hint-knop, Terug, Opnieuw, toetsenbord (klik blok + pijltjes, `z` = terug)
- Voortgang wordt lokaal bewaard; met de knop "Voortgang wissen" onderaan (met bevestiging) begin je weer bij level 1

## Extra tool
`frames.html`: zet een video om naar screenshots (elke X seconden, PNG of JPEG, eigen breedte) en download ze als ZIP. Je kunt een bestand uploaden of een directe videolink (.mp4/.webm) plakken; YouTube-links werken niet. Draait helemaal in de browser; er wordt niets geüpload.

## Vooraf gegenereerde levels

De levels staan in `levels/pack-VVVV-TTTT.json` (50 per pakket) met een `levels/index.json`. De game laadt
daaruit (±10 ms) Voorbij het laatste pakket (nu level 250) toont de game "Nieuwe levels komen eraan". Lukt het ophalen van de pakketten niet (bijvoorbeeld via file://), dan genereert de game zelf.

Nieuwe pakketten maken (Playwright met Chromium nodig):

```
node tools/build-levels.js 201 300      # levels 201-300 in 2 pakketten van 50
node tools/build-levels.js 201 300 100  # of in 1 pakket van 100
```

Elk level wordt bij het bouwen gecontroleerd (geen overlap, oplossing speelt door tot een leeg bord). Daarna committen en pushen.
Let op: de game moet via http(s) draaien (zoals GitHub Pages); vanaf `file://` werkt `fetch` niet en valt de game terug op live genereren.

## Moeilijkheidsopbouw

- Hoe verder, hoe minder makkelijke levels: vanaf level 80 geen "makkelijk" meer, vanaf level 130 vrijwel alleen moeilijk/expert, vanaf level 200 geen makkelijke en bijna geen gemiddelde.
- Het label (Makkelijk / Gemiddeld / Moeilijk / Expert) volgt de echte moeilijkheid van het level.
- **Open levels** (±35-45% van de gemiddelde en moeilijke levels vanaf 30): groot bord met losse blokken, zonder speciale onderdelen, maar met een lange oplossing.
