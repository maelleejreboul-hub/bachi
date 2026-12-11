# Administration de Revision Bachi

Le site est publié sur GitHub Pages : https://maelleejreboul-hub.github.io/bachi/

À chaque mise à jour de la branche `main`, le workflow `.github/workflows/pages.yml` génère les fiches et les quiz (`node render.js`) puis publie le site. Le suivi se fait dans l'onglet **Actions** du dépôt.

## Activation unique de GitHub Pages

Dans le dépôt GitHub : **Settings > Pages > Build and deployment > Source**, choisis **GitHub Actions**.

## Administration

L'administration utilise Sveltia CMS avec le stockage GitHub (`admin/config.yml`). Les modifications sont enregistrées dans les fichiers `content/*.json` et envoyées directement dans la branche `main`, ce qui republie le site.

1. Ouvre https://maelleejreboul-hub.github.io/bachi/admin/
2. Connecte-toi avec un jeton d'accès personnel GitHub (**Settings > Developer settings > Personal access tokens**) qui a le droit d'écrire dans le dépôt `maelleejreboul-hub/bachi` (permission **Contents : Read and write**).

Le formulaire permet de modifier le graphique des coefficients, créer des fiches bilingues et ajouter des informations ou des dates aux fiches existantes.

Le graphique recalcule les sous-totaux à partir des coefficients listés. Pour la session 2027 envoyée, les sommes sont 88 (épreuves terminales), 28 (contrôle continu) et 2 (épreuve anticipée), soit 118 au total. Vérifie les coefficients officiels si le programme ou la session change.
