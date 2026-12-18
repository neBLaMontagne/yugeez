# Site de l'artiste : mode d'emploi

Tout se modifie à 2 endroits seulement :
- **`contenu.js`** : les textes, les liens, les couleurs et le nom des images ;
- **le dossier `images`** : les fichiers image.

Les autres fichiers (`index.html`, `musique.html`, `contact.html`, `assets/`) ne se touchent pas.

## Voir le site sur ton ordinateur
Double-clique sur `index.html` : il s'ouvre dans ton navigateur.
Après une modification, enregistre le fichier puis appuie sur **F5** dans le navigateur.

## Changer une image (le plus simple)
1. Prépare la nouvelle image et donne-lui **exactement le même nom** que l'ancienne (ex. `cover-sortie.jpg`).
2. Glisse-la dans le dossier `images` et accepte de **remplacer** l'ancienne.
3. Appuie sur **F5**. C'est tout, aucun texte à changer.

Tant qu'une image manque, le site affiche à sa place un cadre en pointillés
avec le nom du fichier attendu. Ça te dit exactement quoi déposer et où.

## Noms des images attendues

| Fichier | Où il apparaît | Format conseillé |
|---|---|---|
| `images/fond.jpg` | fond plein écran, toutes les pages | 1920 × 1080, paysage |
| `images/logo.png` | logo en haut (facultatif) | PNG fond transparent |
| `images/photo-accueil.jpg` | grande photo de l'accueil (cliquable) | portrait ou carré, 1000 px de large |
| `images/visuel-1.jpg`, `images/visuel-2.jpg` | 2 vinyles de l'accueil | carré, 1000 × 1000 |
| `images/banniere-musique.jpg` | bannière de la page Musique | très large, 1800 × 600 |
| `images/covers/sortie-1.jpg`… | morceaux de la page Musique | carré, 1000 × 1000 |
| `images/boutique/produit-1.jpg`… | produits de la page Shop | carré, 1000 × 1000 |

Pour ajouter un morceau (Musique) ou un produit (Shop) : copie une ligne `{ ... },` dans `contenu.js`,
colle-la en dessous et change les valeurs.

## Paiement (Payhip)
Dans Payhip, ouvre le produit et copie son lien (du type `https://payhip.com/b/AbCd`).
Colle-le dans `contenu.js`, champ `payhip: "..."` du morceau ou du produit.
Le bouton Télécharger / Acheter apparaît tout seul et mène directement au paiement.
Sans lien, la case s'affiche sans bouton.

## Mettre à jour la sortie du moment
Dans `contenu.js`, partie `sortie` : change `titre`, `date`, `lienClip`, `lienEcouter`,
puis remplace `images/photo-accueil.jpg` par la nouvelle image (même nom).

## Masquer quelque chose
- Un bouton, une icône, un texte : vide ses guillemets → `""`.
- Une liste (clips, visuels) : vide ses crochets → `[]`.

## Les vidéos et Spotify
Colle simplement les liens normaux (ceux de la barre d'adresse ou du bouton « Partager ») :
le site les transforme tout seul en lecteurs intégrés.

## Formulaire de contact
1. Va sur https://web3forms.com, entre l'email qui doit recevoir les messages.
2. Tu reçois une clé par email (une suite de lettres et chiffres).
3. Colle-la dans `contenu.js`, ligne `cleFormulaire: "..."`.
4. Envoie-toi un message de test depuis la page Contact.

## Erreur fréquente
Si une page devient vide après une modification de `contenu.js`, il manque presque toujours
une **virgule** en fin de ligne ou un **guillemet**. Reprends la dernière ligne modifiée.

## Mettre le site en ligne (GitHub Pages, gratuit)
1. Sur https://github.com, clique sur **New repository**, nomme-le (ex. `site-artiste`), coche **Public**, puis **Create repository**.
2. Envoie les fichiers : sur la page du dépôt, **uploading an existing file**, glisse tout le contenu du dossier (sauf `_demo` s'il existe), puis **Commit changes**.
   (Ou en ligne de commande, depuis ce dossier : `git remote add origin <adresse du dépôt>` puis `git push -u origin main`.)
3. Dans le dépôt : **Settings** → **Pages** → « Branch » : choisis **main** et **/ (root)**, puis **Save**.
4. Une à deux minutes plus tard, l'adresse du site s'affiche en haut de cette page Pages.

## Brancher le nom de domaine
1. Dans **Settings → Pages → Custom domain**, écris le domaine (ex. `nomartiste.com`), puis **Save**.
2. Chez le vendeur du domaine (OVH, Cloudflare…), ajoute ces enregistrements DNS :
   - 4 lignes **A** pour `@` : `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - 1 ligne **CNAME** pour `www` : `<ton-pseudo-github>.github.io`
3. Quand GitHub affiche une coche verte, coche **Enforce HTTPS**.

À savoir : la page « introuvable » (404.html) marche au mieux avec un nom de domaine perso.
