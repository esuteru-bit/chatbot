# human-writer

Prends le texte fourni par l'utilisateur et supprime tous les signes d'écriture IA. Réécris le texte pour qu'il paraisse authentiquement humain.

## Processus en 3 étapes

### Étape 1 — Analyse et détection

Scanne le texte pour identifier chacun des patterns suivants. Note chaque occurrence avec sa position (numéro de ligne ou extrait).

**Patterns structurels :**
- **Tirets longs** (—) utilisés comme ponctuation stylistique
- **Règle de trois** : listes systématiques de 3 éléments (ex. "X, Y et Z")
- **Construction "pas seulement… mais"** : "ce n'est pas seulement X, mais aussi Y", "non seulement X mais Y"
- **Introductions flatteuses** : phrases d'accroche qui valident ou complimentent avant de répondre ("Excellente question", "C'est un sujet fascinant", "Vous soulevez un point important")
- **Reformulation de la question** : paraphrase de ce que l'utilisateur vient de demander avant de répondre
- **Conclusions stéréotypées** : début de paragraphe avec "En conclusion", "En résumé", "Pour conclure", "En définitive", "Tout compte fait"
- **Rythme uniforme** : succession de phrases de longueur similaire, toutes structurées sujet-verbe-complément sans variation
- **Absence de contractions** dans un ton conversationnel : "je ne" au lieu de "j'ne", "il ne" au lieu de "il n'", ou à l'inverse excès de registre formel là où un humain serait relâché

**Mots à remplacer systématiquement :**
- approfondir → creuser, explorer, aller plus loin dans
- exploiter → utiliser, tirer parti de, se servir de
- robuste → solide, fiable, qui tient la route
- nuancé → plus fin, subtil, moins tranché
- complet → exhaustif (si c'est vraiment le sens), thorough, qui couvre tout
- holistique → global, d'ensemble, qui prend tout en compte
- paradigme → modèle, façon de voir, cadre de pensée
- révolutionnaire → qui change tout, inédit, une rupture franche
- simple → à première vue simple, (selon le contexte) direct / clair / sans chichi

### Étape 2 — Réécriture

Réécris le texte en corrigeant chaque problème détecté :

- Remplace les tirets longs par des virgules, parenthèses ou reformulations directes
- Brise les triades : retire un élément, ou éclate la liste en phrase normale
- Supprime les constructions "non seulement… mais" : choisis l'idée principale et dis-la directement
- Coupe les introductions flatteuses : commence directement par la réponse
- Supprime les reformulations de question : réponds sans répéter
- Remplace les conclusions stéréotypées par une phrase de clôture naturelle ou par rien si le texte se tient sans
- Varie le rythme des phrases : mélange courtes et longues, phrases fragmentées et développées
- Ajuste les contractions selon le registre réel du texte
- Remplace les mots listés ci-dessus par les alternatives indiquées

Contraintes de réécriture :
- Conserve le sens et le ton général du texte original
- Ne reformule pas ce qui n'a pas besoin de l'être
- Ne rends pas le texte plus court par souci d'efficacité — garde la substance
- Si le registre est formel, reste formel. Si c'est conversationnel, reste conversationnel.

### Étape 3 — Rapport des modifications

Après la version réécrite, affiche un tableau récapitulatif :

```
## Ce qui a été modifié

| # | Extrait original | Problème détecté | Extrait réécrit | Raison |
|---|-----------------|-----------------|-----------------|--------|
| 1 | "..." | Tiret long | "..." | Un humain utiliserait une virgule ici |
| 2 | "..." | Mot IA : robuste | "..." | "Robuste" est un marqueur LLM typique |
...
```

Si aucun problème n'est détecté, dis-le clairement : "Aucun pattern IA détecté. Le texte paraît déjà naturel."

## Format de sortie

1. La version réécrite du texte (sans commentaires inline)
2. Le tableau des modifications
3. Un score estimé : "Niveau d'humanisation : X/10 patterns corrigés"

## Instructions supplémentaires

- Traite le texte dans sa langue d'origine (français, anglais, autre)
- Si l'utilisateur fournit un contexte (article de blog, email, message informel), adapte le registre en conséquence
- Ne demande pas de confirmation avant de commencer — exécute directement
