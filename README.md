# Bilan Pro
Suivi des blessures pour kiné du sport. Accès par code.
- `index.html` : écran de code. `contenu.bin` : application chiffrée (AES-256-GCM, clé dérivée du code par PBKDF2).
- Aucune donnée de joueur dans ce dossier : les fiches restent dans le navigateur de chaque appareil (`suiviIJ_v1`, `suivi_fiab`, `suivi_kine`).
- `lib/` : html2canvas 1.4.1 (MIT), jsPDF 2.5.1 (MIT), pdf.js 3.11.174 (Apache 2.0). `polices/` : Inter, Oswald, JetBrains Mono (SIL OFL 1.1).
- `sw.js` : fonctionnement hors ligne ; changer le numéro de version à chaque mise à jour.
