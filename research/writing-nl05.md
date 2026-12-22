# NL05 · CSV-bestand

[Research notes and review findings](languages.md) · [Scan log](languages.csv)

These are fictional test pieces. Some versions imply things the brief never promised. Read the review notes before reusing a line. This Dutch follow-up used editorial checks only. The first draft comes from the earlier test on 21 December.

## Brief

05 NL · Helptekst met titel voor een magazijnmedewerker. Een CSV mag maximaal 40 regels met artikelen bevatten. De kop telt niet mee. Bij 43 artikelen moet je dus twee bestanden aanbieden. Een foutieve regel blokkeert alleen het bestand waar die in staat. De voorraad verandert pas wanneer de beheerder die import bevestigt. Slot: Controleer het aantal artikelen voor je bevestigt.

## First draft · no scan

Artikelen importeren als je lijst langer is dan 40 regels

In één CSV-bestand passen maximaal 40 regels met artikelen. De kopregel met de namen van de kolommen telt niet mee. Staat de kop op regel 1 en het laatste artikel op regel 41? Dan kun je het hele bestand in één keer aanbieden.

Zo verdeel je 43 artikelen over twee bestanden

Zet de eerste 40 artikelen in het eerste bestand en de overige 3 in het tweede. Met de kopregel erbij kom je uit op 41 regels in het eerste bestand en 4 in het tweede.

Bied beide bestanden apart aan. Zit er een fout in de regel voor artikel 42, dan blokkeert die fout de import van het tweede bestand. De beheerder kan de import van de eerste 40 artikelen gewoon bevestigen.

Wanneer verandert de voorraad?

De voorraad verandert per bestand zodra de beheerder de import ervan bevestigt. Tot die tijd kun je de nieuwe aantallen dus nog niet in de voorraad zien.

Controleer het aantal artikelen voor je bevestigt.

## Candidate · no scan

Hoeveel artikelen mag je in één CSV-bestand zetten?

Maximaal 40 regels met artikelen per bestand. En dan kun je dus prima een bestand hebben met 41 regels.

Hoe zit dat?

Op de eerste regel staan vaak de namen van de kolommen. Die kopregel telt niet mee. Staan je artikelen op regel 2 tot en met 41? Dan heb je er precies 40.

Heb je 43 artikelen, dan moet je twee bestanden aanbieden. Zet bijvoorbeeld de eerste 40 in het ene bestand en de overige 3 in het andere. Met de kopregel erbij kom je dan op 41 en 4 regels uit.

Zit er een fout in de regel van artikel 42? Dan blokkeert die alleen de import van het bestand met 3 artikelen. De beheerder kan de import van de eerste 40 artikelen gewoon bevestigen.

Pas als de beheerder de import van een bestand bevestigt, verandert de voorraad van die artikelen.

Controleer het aantal artikelen voor je bevestigt.

## Release edit · no scan

Hoe verdeel je 43 artikelen over twee CSV-bestanden?

Je kunt per CSV-bestand maximaal 40 regels met artikelen aanbieden. De kop met de namen van de kolommen telt niet mee.

Staat er in je bestand een artikel op regel 41? Als de eerste regel de kop is, is dat dus pas je veertigste artikel. Dat kan er nog gewoon bij.

Bij 43 artikelen heb je twee bestanden nodig. Zet bijvoorbeeld 40 artikelen in het ene bestand en 3 in het andere. Inclusief de kop kom je dan op 41 en 4 regels.

Wat als de regel met artikel 42 een fout bevat?

Dan kun je alleen het tweede bestand niet importeren. De beheerder kan de import van het eerste bestand met de 40 artikelen al bevestigen.

Heb je beide bestanden aangeboden en zie je nog steeds de oude voorraad? Dat klopt. De aantallen veranderen per bestand zodra de beheerder die import bevestigt. Je kunt dat dus alleen zelf doen als je ook beheerder bent.

Controleer het aantal artikelen voor je bevestigt.
