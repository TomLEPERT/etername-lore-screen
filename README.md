# Etern'Âme — Loading Screen

Écran de chargement d'ambiance pour vos sessions de jeu de rôle.

## Démarrage

```bash
npm install
npm run dev
```

Puis ouvrez http://localhost:3000.

## Personnalisation

- **Lore :** modifiez `src/data/lore.json`. Chaque entrée contient `text` et `source`.
- **Musique :** placez votre fichier audio dans `public/audio/ambient.mp3`.
- **Image de fond :** placez une image dans `public/images/background.jpg`. Sans image, le fond atmosphérique CSS reste actif.
- **Durée des citations :** modifiez `QUOTE_INTERVAL_MS` dans `src/components/LoadingScreen.tsx`.
- **Progression :** la barre est volontairement simulée, car cette page ne suit pas le chargement réel d'un jeu.

Le navigateur peut bloquer la lecture automatique. Le bouton de son permet de lancer la musique après interaction.
