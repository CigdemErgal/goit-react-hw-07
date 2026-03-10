# goit-react-hw-07

📒 Kisi rehberi uygulamasi. Proje `Vite`, `React`, `Redux Toolkit`, `React Redux`, `axios` ve `CSS Modules` kullanilarak gelistirildi.

## 🔗 Canli Proje

- GitHub repo: `https://github.com/CigdemErgal/goit-react-hw-07`
- Vercel linki: `https://goit-react-hw-07-six-green.vercel.app/`

## ✨ Ozellikler

- Backend'den kisileri getirme
- Yeni kisi ekleme
- Kisi silme
- Isme gore filtreleme
- `loading` ve `error` state yonetimi
- `createSelector` ile memoized filtreleme

## 🛠 Kullanilan Teknolojiler

- React
- Vite
- Redux Toolkit
- React Redux
- Axios
- CSS Modules

## 📁 Proje Yapisi

```text
src/
  components/
    Contact/
    ContactForm/
    ContactList/
    SearchBox/
  redux/
    contactsOps.js
    contactsSlice.js
    filtersSlice.js
    store.js
```

## 🧠 Redux Mimarisi

- `contactsOps.js`: Backend istekleri burada tanimlanir.
- `contactsSlice.js`: Kisi listesi, `loading` ve `error` state'i burada tutulur.
- `filtersSlice.js`: Arama kutusundaki filtre degeri burada tutulur.
- `store.js`: Uygulamanin merkezi Redux store kurulumu burada yapilir.

## ▶️ Calistirma

```bash
npm install
npm run dev
```

## ✅ Kontrol

```bash
npm run lint
```

## 📝 Ogrenme Notlari

Proje boyunca cikardigim kisa notlar:

- [LEARNING_NOTES.md](/c:/Users/user/OneDrive/Belgeler/GitHub/goit-react-hw-07/LEARNING_NOTES.md)
