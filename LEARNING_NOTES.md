# Ogrenme Notlari

Bu dosya, proje boyunca uzerinden gectigimiz temel sorularin kisa cevaplarini toplar.

## 1. Neden `filtersSlice` ayri?

`filtersSlice` UI state tutar. Arama kutusuna yazilan gecici deger burada bulunur. `contactsSlice` ise backend'den gelen asil veriyi tutar. Bu ayrim sorumluluklari temiz tutar.

## 2. Neden backend istegini `filtersSlice` icine koymuyoruz?

Cunku bu slice sadece filtre state'ini yonetir. Backend ile konusma sorumlulugu `contactsOps.js` dosyasindadir.

## 3. `baseURL` ile endpoint farki nedir?

- `baseURL`: Ortak kok adres
- endpoint: Belirli kaynak yolu

Ornek:

- `baseURL`: `https://example.mockapi.io`
- endpoint: `/contacts`

## 4. Neden `createAsyncThunk` kullaniyoruz?

`createAsyncThunk`, async isteklerin yasam dongusunu standart hale getirir ve otomatik olarak `pending`, `fulfilled`, `rejected` action'larini uretir.

## 5. `pending`, `fulfilled`, `rejected` neyi temsil eder?

- `pending`: Istek basladi
- `fulfilled`: Istek basarili bitti
- `rejected`: Istek hata ile bitti

## 6. Neden `extraReducers` kullaniyoruz?

Cunku `fetchContacts`, `addContact` ve `deleteContact` action'lari bu slice'in kendi `reducers` alaninda uretilmiyor. Bunlar `createAsyncThunk` tarafindan disarida uretiliyor.

## 7. Neden `loading` boolean?

Istek ya suruyordur ya da surmuyordur. Bu iki durum icin boolean yeterlidir.

## 8. Neden `error` baslangicta `null`?

Uygulama ilk acildiginda hata yoktur. Bu nedenle baslangic degeri `null` olur.

## 9. Neden `pending` aninda `error = null` yapariz?

Yeni bir istek basladiginda eski hata mesajini temizlemek isteriz. Aksi halde onceki hata ekranda gereksiz yere kalabilir.

## 10. Neden `action.payload` kullaniyoruz?

Thunk icinde `thunkAPI.rejectWithValue(...)` kullandik. Bu yuzden reducer tarafinda hata bilgisi `action.payload` icinden gelir.

## 11. Neden `selectContacts`, `state.contacts.items` doner?

Cunku `state.contacts` butun slice state'idir. Bunun icinde `items`, `loading` ve `error` vardir. Biz sadece kisi listesini istedigimizde `items` doneriz.

## 12. Neden `selectFilteredContacts` icin `createSelector` kullaniyoruz?

Ayni inputlar degismedigi surece filtreleme sonucu yeniden hesaplanmaz. Boylece `loading` veya `error` degisti diye gereksiz `filter()` calismaz.

## 13. Neden `ContactList` prop almiyor?

Redux oldugunda ortak veriyi parent'tan child'a surekli tasimak zorunda degiliz. `ContactList`, ihtiyaci olan veriyi store'dan dogrudan okuyabilir.

## 14. Neden `ContactList` icinde dogrudan `filter()` yapmiyoruz?

Filtreleme mantigi selector icine tasindi. Boylece bileşen daha sade olur ve memoization kullanilabilir.

## 15. Neden silme islemi `Contact` bileşeninde?

`ContactList` listenin tamamini render eder. `Contact` ise tek kaydin davranisini yonetir. Delete butonu tek oge davranisi oldugu icin burada olmasi daha mantiklidir.

## 16. Neden form inputlari Redux'ta degil?

Formdaki `name` ve `number` degerleri gecici UI state'tir. Uygulamanin geri kalaninin bunlara surekli ihtiyaci yoktur. Bu nedenle `useState` ile lokal tutulur.

## 17. Neden `dispatch(fetchContacts())` yaziyoruz?

`fetchContacts()` thunk action'ini uretir. `dispatch(...)` ise bunu Redux akisina gonderip calistirir.

## 18. `Provider` neden gerekli?

Redux store'u React component agacina acmak icin gerekir. `useSelector` ve `useDispatch` bu baglanti sayesinde calisir.

## 19. Neden `store` icindeki key adlari onemli?

Selector'lar state yapisina gore yazarilir. Ornegin `selectNameFilter`, `state.filters.name` bekler. Key adini degistirirsen selector da degismelidir.

## 20. Form ile SearchBox farki nedir?

- `ContactForm`: Yeni kisi olusturur
- `SearchBox`: Mevcut kisiler arasinda filtreleme yapar

## 21. Veri akisinin ozeti

1. Uygulama acilir.
2. `App` icindeki `useEffect`, `dispatch(fetchContacts())` cagirir.
3. Backend'den gelen kisiler Redux store'a yazilir.
4. `ContactList`, `selectFilteredContacts` ile store'daki veriyi okur.
5. Kullanici formu doldurup `Add contact` der.
6. `addContact` thunk'i backend'e yeni kisiyi yollar.
7. Basarili olursa yeni kisi store'a eklenir.
8. Kullanici `Delete` derse `deleteContact` thunk'i backend'den kaydi siler.
9. Kullanici arama kutusuna yazarsa `filters.name` guncellenir.
10. `selectFilteredContacts` sadece eslesen kisileri dondurur.
