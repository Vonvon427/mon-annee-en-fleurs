# Mon année

Planner personnel pour ordinateur, tablette et téléphone. Aucune donnée personnelle n'est dans ce dépôt.

## Mise en ligne
Settings > Pages > Deploy from a branch > `main` / root.

## Synchroniser les appareils (Firebase, offre gratuite)
1. Sur console.firebase.google.com, crée un projet.
2. Authentication > Sign-in method : active Google.
3. Authentication > Settings > Authorized domains : ajoute `TON-COMPTE.github.io`.
4. Firestore Database : crée la base, puis colle `firestore.rules` dans l'onglet Règles et publie.
5. Paramètres du projet > Tes applications > Web : copie la configuration dans `config.js`.

## Gemini
Crée une clé sur aistudio.google.com/apikey et colle-la dans l'appli (Mon coach > Ma clé Gemini).
Elle reste sur l'appareil. Ne la mets jamais dans ce dépôt.

## Google Agenda (optionnel)

Activer « Google Calendar API » dans la console Google Cloud du projet Firebase. Le planner demande un accès en lecture seule, depuis la page « Emploi du temps ». Les événements lus sont copiés dans l'espace privé de la personne connectée.
