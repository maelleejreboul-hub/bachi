# Administration de Revision Bachi

L'administration utilise Decap CMS, Netlify Identity et Git Gateway. Les modifications sont enregistrées dans `content/site-content.json`, envoyées au dépôt GitHub par Git Gateway, puis publiées par Netlify.

## Activation unique sur Netlify

1. Dans les réglages du site Netlify, active **Identity**.
2. Dans **Identity > Registration**, choisis l'inscription sur invitation uniquement.
3. Dans **Identity > Services**, active **Git Gateway**.
4. Depuis **Identity > Invite users**, invite l'adresse e-mail qui administrera le site et accepte l'invitation.
5. Publie les nouveaux fichiers du site.

Ensuite, ouvre `/admin/` sur le domaine du site et connecte-toi. Le formulaire permet de modifier le graphique des coefficients, créer des fiches bilingues et ajouter des informations ou des dates aux fiches existantes.

Le graphique recalcule les sous-totaux à partir des coefficients listés. Pour la session 2027 envoyée, les sommes sont 88 (épreuves terminales), 28 (contrôle continu) et 2 (épreuve anticipée), soit 118 au total. Vérifie les coefficients officiels si le programme ou la session change.
