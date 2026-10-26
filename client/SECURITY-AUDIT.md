# Le Jardin de Pauline — audit frontend du 26 octobre 2026

## Bilan

| Portée npm | Avant | Après |
| --- | --- | --- |
| Complet | 10 : 1 critique, 6 hautes, 3 modérées | 1 critique (`next`) |
| Production | 4 : 1 critique, 3 hautes | 1 critique (`next`) |

Les preuves avant/après, chaînes et changements exhaustifs de versions sont dans [security-audit/2026-10-26](security-audit/2026-10-26/). Les diagnostics partagés sont détaillés une seule fois dans le [rapport commun](../../../docs/AUDIT_FRONTEND_CLIENTS_2026-10-26.md).

## Versions corrigées

| Paquet / chemin | Avant → après |
| --- | --- |
| Axios → follow-redirects | 1.16.0 → 1.16.2 |
| PostCSS direct / Next → PostCSS | 8.5.28 / 8.4.31 → 8.5.31 |
| PostCSS → source-map-js | 1.2.1 → 1.2.2 |
| PostCSS → nanoid (dépendance nécessaire) | 3.3.19 → 3.3.20 |
| eslint-config-next → @next/eslint-plugin-next → glob | 10.3.10 → 10.5.0 |
| Tailwind/postcss-nested → postcss-selector-parser | 6.1.4 → 7.1.7 |

Axios était déjà en 1.20.0 et n'est pas mis à jour. Next reste 14.2.35, React 18, Tailwind 3. Les overrides ciblés évitent une migration globale Next/ESLint/Tailwind. Le parseur passe de 6 à 7 dans les outils CSS ; la compilation Tailwind et les contrôles navigateur valident son usage ici. Les petites variations de structure du lockfile et dépendances nécessaires sont détaillées dans [version-changes.json](security-audit/2026-10-26/version-changes.json).

## Exposition

Vercel confirmé par le propriétaire. Pages Router ; aucun middleware/proxy d'autorisation, Server Action ou rewrite externe. Les redirections vers `/menus` et `/drinks` restent internes. Les images locales sont optimisées ; les actualités distantes gardent `unoptimized`. Le code ne compile pas de CSS transmis par un visiteur. Axios consomme l'URL API configurée ; les deux avis follow-redirects concernent les credentials lors de redirections de son adaptateur Node, avec exposition directe limitée dans ce contexte navigateur, mais corrigés dans le lockfile.

## Validation

- `npm ci --no-audit --no-fund` réussi ; `npm ls --all --json` valide.
- `npm run build` réussi sous Node 24.22.1/npm 11.19.1 ; génération des routes et styles Tailwind réussie.
- Tests Chrome desktop/mobile avec API simulée : carte, menus, boissons, réservations et Gusto Print ; détail dans les preuves navigateur. Aucun test automatique préexistant déclaré dans ce dépôt.
- Données dynamiques de boissons affichées, formulaire de réservation soumis à l'API simulée, erreur de préparation d'empreinte bancaire gérée et impression automatique unique. Aucun débordement horizontal détecté sur les pages testées à 1440/390 px. Le réseau Stripe réel est bloqué volontairement : son erreur de chargement attendue est consignée dans les preuves.
- La vente à emporter n'est pas implémentée dans ce site. Aucune transaction Stripe réelle ni mutation Render. Safari/Firefox et 3DS restent à vérifier en recette.

## Risque résiduel et modifications locales

L'alerte critique du paquet Next est maintenue. Les avis App Router et ceux excluant explicitement Vercel sont qualifiés individuellement dans le rapport commun. Pour [GHSA-2464-fhr4-w9xw](https://github.com/vercel/next.js/security/advisories/GHSA-2464-fhr4-w9xw), la version des bibliothèques natives du service géré Vercel reste à confirmer ; l'avis ne permet pas d'exclure cette plateforme. Aucun patch 14.x ultérieur n'est disponible. Prévoir une migration séparée vers une 15.5.x corrigée au moins 15.5.28, réauditée à cette date, ou une 16 corrigée.

Les modifications locales de `_app`, `/menus`, Gusto Print et de sa feuille CSS sont conservées, y compris leurs évolutions pendant la mission. Aucun code métier, style, design, configuration ou endpoint Gusto Manager n'a été édité par cet audit. Aucun commit, push ou déploiement. Les `.next` de test utilisent une API locale simulée et doivent être reconstruits pour une recette.
