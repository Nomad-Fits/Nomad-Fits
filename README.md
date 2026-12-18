# Nomad Fits — Team Git Workflow Guide

Hage kooban oo loogu talagalay kooxda **Nomad Fits** si qof kasta si nidaamsan ugu shaqeeyo repository-ga, loona yareeyo isku-dhacyada (merge conflicts).

## Xeerarka guud

- Ha ku shaqayn toos branch-ka `main`.
- Xubin kasta ha ku shaqeeyo feature branch u gaar ah.
- Isbeddellada waxaa lagu daraa `main` iyadoo la adeegsanayo **Pull Request (PR)**.
- PR kasta waa in la review-gareeyo ka hor inta aan la merge-garayn.
- Ha isku dul qorin shared files sida `api.js` ama files-ka navigation-ka adigoon kooxda kala tashan.
- Ha commit-garayn ama push-garayn `.env`, temporary files, ama xog sir ah.

## 1. Clone garee repository-ga

Fur Terminal ama Git Bash, kadibna u gudub folder-ka aad rabto inaad mashruuca ku kaydiso.

```bash
git clone https://github.com/nomad-fits/nomad-fits-web.git
cd nomad-fits-web
```

Hubi inaad ku jirto `main`, kadibna soo qaado isbeddelladii ugu dambeeyay:

```bash
git checkout main
git pull origin main
```

> Haddii repository-gu isticmaalo branch magac kale leh, la jaanqaad branch-ka default-ka ee GitHub. Hagahan wuxuu u qaadanayaa in default branch-ku yahay `main`.

## 2. Sameyso branch kuu gaar ah

Branch-ka ka samee `main`-kii ugu dambeeyay, ka hor intaadan wax code ah beddelin.

Qaabka magaca branch-ka:

```text
feature/<magacaaga>-<hawsha>
```

### Branch names-ka kooxda Nomad Fits

| Xubin | Shaqada | Branch name |
|---|---|---|
| Abdurahman | Product Listing Page | `feature/abdurahman-product-listing` |
| Halimo Salad | Home Page | `feature/halimo-home-page` |
| Mohamed Abdirisk | About & Contact Pages | `feature/mohamed-about-contact` |
| Mohaabdala | Product Detail Page | `feature/mohaabdala-product-detail` |
| Abdirisak Madobe | Shopping Cart Page | `feature/abdirisak-shopping-cart` |

Tusaale ahaan, Abdurahman wuxuu samaynayaa:

```bash
git checkout -b feature/abdurahman-product-listing
```

Hubi branch-ka aad hadda ku jirto:

```bash
git branch
```

Branch-ka leh `*` ayaa ah branch-ka hadda kuu furan.

## 3. Ka shaqee code-ka, kadibna samee commit

Markaad wax ka beddesho HTML, CSS ama JavaScript:

1. Hubi faylasha isbeddelay:

   ```bash
   git status
   ```

2. Stage garee faylasha aad rabto inaad commit-garayso. Waxaa fiican inaad doorato faylasha aad beddeshay halkii aad si indho la'aan ah u isticmaali lahayd `git add .`:

   ```bash
   git add products.html css/products.css js/products.js
   ```

3. Samee commit message cad:

   ```bash
   git commit -m "feat(products): add product listing layout"
   ```

Tusaalooyin commit messages kale:

```bash
git commit -m "feat(home): build homepage layout"
git commit -m "feat(cart): display cart items"
git commit -m "style(about): add team section styling"
```

## 4. Push garee branch-kaaga

Marka ugu horreysa ee aad branch-ka push-garayso:

```bash
git push -u origin feature/abdurahman-product-listing
```

Marka xigta ee aad commit cusub ku darto isla branch-ka:

```bash
git push
```

Xubin kasta waa inuu isticmaalaa magaca branch-kiisa, ee ma aha magaca tusaalaha kore.

## 5. Fur Pull Request (PR)

Marka shaqadaadu diyaar noqoto:

1. Gal repository-ga Nomad Fits ee GitHub.
2. Dooro **Compare & pull request** ama tag qaybta **Pull requests** oo fur PR cusub.
3. Hubi in **base** uu yahay `main`, **compare**-na uu yahay branch-kaaga.
4. Qor title cad iyo sharaxaad kooban oo sheegaysa waxa aad qabatay.
5. Haddii aad UI beddeshay, ku dar screenshot marka ay ku habboon tahay.
6. Guji **Create pull request**.
7. La wadaag link-ga PR-ka Team Lead-ka si code review loo sameeyo.
8. Marka la review-gareeyo oo la oggolaado, PR-ka ayaa lagu merge-garayn karaa `main`.

**Ha ku merge-garayn PR-ka adigoon review-ga iyo hubinta isbeddellada dhamaystirin.**

## 6. Haddii `main` isbeddelo adigoo branch-kaaga ku shaqaynaya

Haddii xubno kale ay isbeddello ku merge-gareeyaan `main` inta aad shaqaynayso, waxaad branch-kaaga la jaanqaadin kartaa `main` sidan:

```bash
git fetch origin
git checkout main
git pull origin main
git checkout feature/abdurahman-product-listing
git merge main
```

Kadib, haddii merge-ku si sax ah u dhammaado, tijaabi shaqadaada oo push garee:

```bash
git push
```

Haddii Git kuu sheego merge conflict, ha ku degdegin inaad tirtirto ama overwrite-garayso shaqada qof kale. La xiriir qofka ay file-ka wada taabanaysaan, xalli conflict-ka, kadibna hubi in project-ku shaqaynayo.

## 7. Xasuusin degdeg ah (Checklist)

- [ ] Waxaan ka bilaabay `main`-kii ugu dambeeyay.
- [ ] Waxaan ku shaqaynayaa branch-kayga gaarka ah.
- [ ] Branch name-kaygu wuxuu waafaqsan yahay magaca iyo hawsha la ii qoondeeyay.
- [ ] Waxaan hubiyay `git status` ka hor commit.
- [ ] Waxaan commit-gareeyay oo keliya faylasha aan ula kacay.
- [ ] Commit message-kaygu si cad ayuu u sharxayaa isbeddelka.
- [ ] Ma aanan darin `.env`, temporary files, ama xog sir ah.
- [ ] Waxaan push-gareeyay branch-kayga, mana aanan push-garayn toos `main`.
- [ ] Waxaan furay PR ku wajahan `main`.
- [ ] PR-kayga waxaa la review-gareeyay ka hor merge.

## 8. Isgaarsiinta kooxda

Si looga fogaado conflicts iyo shaqo is dul saaran:

- Qof kasta ha sheego task-ga iyo files-ka uu taabanayo ka hor inta uusan bilaabin.
- Haddii aad u baahan tahay inaad beddesho shared file, marka hore kooxda la socodsii.
- Haddii API function ama data structure la beddelayo, la heshiis dadka pages-ka kale isticmaalaya.
- Marka task dhammaado, sheeg waxa la qabtay, waxa harsan, iyo haddii blocker jiro.

---

**Xusuusnow:** Branch kuu gaar ah → commits cad → push → Pull Request → code review → merge.
