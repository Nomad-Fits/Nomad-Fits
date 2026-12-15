# Nomad Fits — Team Git Workflow Guide

Hage kooban oo fudud oo loogu talagalay kooxda **Nomad Fits** si qof kasta uu si nadiif ah ugu shaqeeyo repository-ga isagoon wax isku-dhac (conflict) ah ku samayn branch-ka guud.

> **Xeerka ugu muhiimsan:** Ha ku shaqayn toos `main` ama `master`. Mar walba sameyso **branch u gaar ah** oo magacaaga wata.

---

## 1. Clone garee Repo-ga oo ku shubo kombiyuutarkaaga

Fur Terminal / Git Bash, u gudub folder-ka aad rabto inaad mashruuca ku kaydiso, kadibna clone garee repository-ga:

```bash
git clone <URL-KA-REPO-GA>
```

**Tusaale:**

```bash
git clone https://github.com/nomad-fits/nomad-fits-web.git
```

U gal folder-ka mashruuca:

```bash
cd nomad-fits-web
```

Hubi inaad haysato xogtii ugu dambeysay ee branch-ka `main`:

```bash
git checkout main
git pull origin main
```

---

## 2. Sameyso Branch u gaar ah (Magacaaga ku qor)

Intaadan wax code ah beddelin, sameyso branch cusub oo wata magacaaga iyo qaybta aad ka shaqaynayso.

**Qaabka la doorbido:**

* `feature/<magacaaga>-<hawsha>`
* ama `team/<magacaaga>`

**Tusaale:**

```bash
git checkout -b feature/axmed-products-filter
```

*(Tusaale kale: `git checkout -b feature/amina-about-page`)*

Hubi inaad ku jirto branch-kaaga cusub:

```bash
git branch
```

---

## 3. Ka shaqee code-ka oo kaydi (Stage & Commit)

Markaad wax ka beddesho faylasha HTML, CSS, ama JS:

1. **Hubi faylasha isbeddelay:**

   ```bash
   git status
   ```

2. **Ku dar (stage) isbeddellada:**

   ```bash
   git add .
   ```

   *(Ama hal fayl oo gaar ah: `git add js/products.js`)*

3. **Sameyso commit leh farriin cad oo la fahmi karo:**

   ```bash
   git commit -m "feat(products): add category filter and sort"
   ```

---

## 4. Push garee Branch-kaaga & Fur Pull Request (PR)

### A. Push garee branch-kaaga (marka ugu horreysa)

```bash
git push -u origin feature/axmed-products-filter
```

Haddii aad mar kale commit ku darto isla branch-kaas:

```bash
git push
```

### B. Fur Pull Request (PR) GitHub-ka

1. Gal bogga repository-ga ee **GitHub**.
2. Waxaa ka soo bixi doona badhanka **Compare & pull request** ee branch-kaaga — guji.
3. Hubi in base branch-ku yahay **`main`** (ama branch-ka ay kooxdu ku heshiisay) iyo compare branch-ku yahay **branch-kaaga**.
4. Qor **cinwaan cad** iyo **sharrax kooban** oo ku saabsan waxa aad beddeshay (iyo haddii UI yahay, sawir/screenshot ku dar).
5. Guji **Create pull request**.
6. U dir link-ga PR-ka xubin ka mid ah kooxda si **code review** loogu sameeyo ka hor inta aan lagu darin (`merge`) `main`.

---

## Xasuusin Degdeg ah (Checklist)

* \[ \] Waxaan sameeyay `git pull origin main` ka hor inta aanan branch furan.
* \[ \] Branch-kaygu wuxuu wataa magacayga (tusaale: `feature/axmed-cart-drawer`).
* \[ \] Ma aanan push-gareyn faylal aan loo baahnayn (sida `.env` ama temporary files).
* \[ \] Commit message-kaygu waa mid cad.
* \[ \] Waxaan furay **Pull Request** halkii aan toos ugu push-garayn lahaa `main`.