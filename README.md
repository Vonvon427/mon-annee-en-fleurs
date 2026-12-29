# Mon année en fleurs

Planner personnel pour ordinateur, tablette et téléphone. Aucune donnée personnelle n'est dans ce dépôt.

## Mise en ligne
Settings > Pages > Deploy from a branch > `main` / root.

## Synchroniser les appareils (Firebase, offre gratuite)
1. Sur console.firebase.google.com, crée un projet.
2. Authentication > Sign-in method : active Google.
3. Authentication > Settings > Authorized domains : ajoute `vonvon427.github.io`.
4. Firestore Database : crée la base, puis colle `firestore.rules` dans l'onglet Règles et publie.
5. Paramètres du projet > Tes applications > Web : copie la configuration dans `config.js`.

## Gemini
Crée une clé sur aistudio.google.com/apikey et colle-la dans l'appli (Mon coach > Ma clé Gemini).
Elle reste sur l'appareil. Ne la mets jamais dans ce dépôt.
