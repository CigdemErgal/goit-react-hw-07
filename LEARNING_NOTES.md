# Ogrenme Notlari

Bu dosya, proje boyunca sorulan temel sorulari ve kisa cevaplarini toplar. Cevaplari daha kolay akilda tutmak icin restoran, kurye ve buzdolabi benzetmeleri kullanildi.

## 1. `filtersSlice` neden sadece `name` bilgisini tutmali, neden contacts verisiyle ayni slice icinde olmamali?

`filtersSlice` arama kutusuna yazilan gecici UI bilgisini tutar. `contactsSlice` ise backend'den gelen asil veriyi tutar.

Restoran benzetmesi:
- `contactsSlice`: Restoranin buzdolabindaki asik yemek stogu
- `filtersSlice`: Musterinin "ben acisiz istiyorum" notu

Yemek stogu ile siparis notunu ayni rafta tutmak karisiklik yaratir. Bu yuzden ayri tutulur.

## 2. `changeFilter` ne is yapiyor?

Arama kutusuna yazilan yeni metni Redux state'ine yazar.

Yani kullanici `a` yazarsa `state.filters.name` degeri `a` olur.

## 3. `selectNameFilter` neden lazim?

Bilesenlerin store yapisini ezberlemek zorunda kalmamasini saglar.

Direkt her yerde `state.filters.name` yazmak yerine:

```js
useSelector(selectNameFilter)
```

yazariz.

Bu daha temiz ve tekrar kullanilabilir bir yapidir.

## 4. `filtersSlice` icine neden backend istegi koymuyoruz?

Cunku bu slice'in gorevi sadece filtre state'ini yonetmektir. Backend ile konusma sorumlulugu `contactsOps.js` dosyasindadir.

Kurye benzetmesi:
- `filtersSlice`: Siparise yazilan not
- `contactsOps`: Kuryenin restorana gidip siparisi alip getirmesi

Siparis notu ile kuryenin isi ayni sey degildir.

## 5. Neden `filtersReducer` export etmek zorundayiz? Store icinde ne icin kullanilir?

`store.js` icinde Redux store kurulurken bu reducer kullanilir.

```js
reducer: {
  filters: filtersReducer,
}
```

Bu olmazsa store, `filters` kismini nasil yonetecegini bilemez.

## 6. `contactsOps.js` neden ayri bir dosya?

API ile konusma mantigi ile state guncelleme mantigini ayirmak icin.

- `contactsOps.js`: GET, POST, DELETE istekleri
- `contactsSlice.js`: loading, error, items guncelleme

Bu ayrim kodu daha temiz ve bakimi kolay yapar.

## 7. `createAsyncThunk` neden bize fayda sagliyor?

Async istekleri standart hale getirir ve otomatik olarak su action'lari uretir:

- `pending`
- `fulfilled`
- `rejected`

Yani HTTP isteginin yasam dongusunu bizim yerimize duzenler.

## 8. `pending / fulfilled / rejected` neyi temsil ediyor?

- `pending`: Istek basladi
- `fulfilled`: Istek basariyla bitti
- `rejected`: Istek hata ile bitti

Kurye benzetmesi:
- `pending`: Kurye yola cikti
- `fulfilled`: Kurye siparisi teslim etti
- `rejected`: Kurye siparisi getiremedi

## 9. `newContact` neden thunk parametresi?

Cunku thunk'in backend'e hangi veriyi gonderecegini bir yerden almasi gerekir.

```js
addContact({ name, number })
```

Buradaki obje thunk'a parametre olarak gider.

## 10. Neden `axios.post('/contacts', newContact)` yaziyoruz?

Cunku yeni bir veriyi `/contacts` koleksiyonuna eklemek istiyoruz.

Bu:
- `post`: yeni veri ekle
- `'/contacts'`: hedef koleksiyon
- `newContact`: gonderilen veri

anlamina gelir.

## 11. Neden `id` uretmiyoruz?

Artik veri backend'de saklaniyor. Bu durumda benzersiz `id` uretme isi backend'e aittir.

Restoran benzetmesi:
Mutfakta siparis numarasini kasanin vermesi gerekir. Musteri kendi siparis numarasini uretmez.

## 12. `contactsSlice` icinde neden `reducers` yerine `extraReducers` kullanacagiz?

Cunku `fetchContacts`, `addContact` ve `deleteContact` action'lari bu slice'in kendi icinde olusturulmuyor. Bunlar `createAsyncThunk` tarafindan disarida uretiliyor.

Bu nedenle bunlari `extraReducers` ile yakalariz.

## 13. `loading` neden boolean?

Cunku iki temel durum vardir:

- istek suruyor
- istek surmuyor

Bu iki durum icin `true/false` yeterlidir.

## 14. `error` neden `null` ile basliyor?

Uygulama ilk acildiginda hata yoktur. Bu nedenle baslangicta `null` olur.

Hata olursa daha sonra bu alan hata mesaji ile dolar.

## 15. `selectContacts` neden `state.contacts` degil de `state.contacts.items` donduruyor?

`state.contacts` tum slice state'idir. Bunun icinde:

- `items`
- `loading`
- `error`

vardir.

Biz sadece kisi listesini istedigimiz icin `items` dondururuz.

Buzdolabi benzetmesi:
- `state.contacts`: buzdolabinin tamami
- `state.contacts.items`: buzdolabindaki yemekler

## 16. `pending` aninda neden `error = null` yapmak iyi bir fikir?

Yeni bir istek basladiginda eski hatayi temizlemek isteriz. Yoksa onceki hata mesaji gereksiz yere ekranda kalabilir.

Yani yeni siparis acildiysa eski teslimat sorununu temizlemek mantiklidir.

## 17. `fulfilled` icinde neden `state.items = action.payload` yapiyoruz?

Cunku backend'den gelen guncel kisi listesi `action.payload` icinde gelir.

Ozellikle `fetchContacts` icin bu payload tum listedir. Bu nedenle state'teki `items` bununla guncellenir.

## 18. `rejected` icinde neden `action.payload` kullaniyoruz, `error.message` degil?

Cunku thunk icinde:

```js
thunkAPI.rejectWithValue(error.message)
```

kullandik.

Bu nedenle reducer tarafinda hata bilgisi `action.payload` icinden gelir.

## 19. Neden `deleteContact.fulfilled` icinde `items.push(...)` degil de `filter(...)` kullaniyoruz?

Cunku burada yeni bir kisi eklemiyoruz, mevcut listeden bir kisiyi cikariyoruz.

Bu nedenle:

```js
state.items = state.items.filter(contact => contact.id !== action.payload)
```

yazariz.

## 20. Neden `createSelector` performans acisindan faydali?

Ayni inputlar degismedigi surece sonucu yeniden hesaplamaz.

Yani:
- `contacts.items` degismediyse
- `filters.name` degismediyse

yeniden `filter()` calismaz.

Bu gereksiz hesaplamayi azaltir.

## 21. Eger store icinde key adini `filters` yerine `filter` yapsaydik, `selectNameFilter` neden bozulurdu?

Cunku selector state yapisina gore yazilir.

Eger selector:

```js
state.filters.name
```

bekliyorsa, store icinde de key'in `filters` olmasi gerekir.

Adi degisirse selector da degismelidir.

## 22. `Provider`'in `store={store}` prop'u neden gerekli?

Redux store'u React component agacina acmak icin gerekir.

Bu olmazsa:
- `useSelector`
- `useDispatch`

calismaz.

## 23. Neden `useEffect` icine `fetchContacts()` degil de `dispatch(fetchContacts())` yaziyoruz?

`fetchContacts()` thunk action'ini olusturur.

`dispatch(fetchContacts())` ise bunu Redux akisina gonderip calistirir.

Kurye benzetmesi:
- `fetchContacts()`: siparis fiisini hazirlamak
- `dispatch(...)`: o fisin kuryeye verilmesi

Fis hazir ama kuryeye vermezsen siparis yola cikmaz.

## 24. `SearchBox` neden local `useState` yerine Redux'taki `filters.name` degerini kullanmali?

Cunku filtre degeri uygulamanin baska bir bolumunde de kullaniliyor: `ContactList`.

`SearchBox` yazar, `ContactList` okur.

Bu ortak bilgi oldugu icin Redux'ta tutulmasi mantiklidir.

## 25. Neden `SearchBox` icinden dogrudan filtrelenmis listeyi hesaplamiyoruz?

Cunku `SearchBox`'in gorevi sadece kullanicidan filtre metni almak.

Listeyi hesaplama isi:
- selector'in
- ya da liste tarafinin

sorumlulugudur.

Boylece bilesenler daha sade olur.

## 26. Neden `ContactList`'e `contacts` prop'u gondermiyoruz? Redux varken buna neden ihtiyac kalmiyor?

Cunku Redux varken ortak veriyi parent'tan child'a zincirleme tasimak zorunda degiliz.

`ContactList`, ihtiyaci olan veriyi store'dan dogrudan okuyabilir.

Bu, prop drilling'i azaltir.

## 27. Silme islemini neden `ContactList` icinde degil de `Contact` icinde yapmak mantikli?

`ContactList` listenin tamamini render eder.

`Contact` ise tek bir kisinin:
- gorunumu
- butonu
- davranisi

ile ilgilenir.

Delete butonu tek oge davranisi oldugu icin `Contact` icinde olmasi daha mantiklidir.

## 28. Neden form input degerlerini Redux'ta degil de `useState` ile tutmak daha uygun?

Cunku formdaki `name` ve `number` gecici UI state'tir.

Uygulamanin geri kalaninin her tus vurusunda bu veriye ihtiyaci yoktur. Bu nedenle local state daha uygundur.

Restoran benzetmesi:
- Form alanlari: Ascinin o an tezgaha koydugu malzemeler
- Redux store: Buzdolabinda saklanan asil stok

Tezgahtaki her seyi aninda buzdolabina koymayiz.

## 29. Neden `loading` ve `error` state'ini `App.jsx` icinde tekrar `useState` ile olusturmuyoruz?

Cunku bu bilgiler zaten Redux state'inde var.

Ayni veriyi hem Redux'ta hem local state'te tutmak iki farkli dogruluk kaynagi olusturur. Bu da karisiklik yaratir.

## 30. Soldaki siyah noktalarin sebebi ne olabilir? `ul/li` default stili mi, yoksa React hatasi mi?

Bu bir React hatasi degil, tarayicinin varsayilan liste stilidir.

`ul` ve `li` kullanildiginda tarayici default olarak madde isareti koyar. Bunu kapatmak icin:

```css
list-style: none;
```

yazariz.

## 31. Bu projede veri akisi bastan sona nasil ilerliyor?

1. Uygulama acilir.
2. `App` icindeki `useEffect`, `dispatch(fetchContacts())` cagirir.
3. `fetchContacts` thunk'i backend'e gider.
4. Veri basariyla gelirse `contactsSlice` icindeki `fulfilled` case calisir.
5. Gelen kisi listesi `state.contacts.items` icine yazilir.
6. `ContactList`, `selectFilteredContacts` ile bu veriyi store'dan okur.
7. Kullanici formdan isim ve numara girer.
8. `dispatch(addContact({ name, number }))` calisir.
9. Backend yeni kisi olusturur ve geri dondurur.
10. `addContact.fulfilled` ile yeni kisi listeye eklenir.
11. Kullanici `Delete` butonuna basar.
12. `dispatch(deleteContact(contact.id))` calisir.
13. Backend kaydi siler.
14. `deleteContact.fulfilled` ile kisi state'ten cikarilir.
15. Kullanici arama kutusuna yazar.
16. `changeFilter` action'i `filters.name` degerini gunceller.
17. `selectFilteredContacts`, kisi listesi ile filtre degerini birlestirir.
18. Sadece eslesen kisiler ekranda gosterilir.

Kisa restoran ozet benzetmesi:
- Redux store: Restoranin buzdolabindaki duzenli stok sistemi
- Thunk: Kuryenin gidip getirip tasidigi siparis akisi
- Reducer: Mutfakta gelen urune gore stogu guncelleyen duzen
- Selector: Buzdolabindan sadece gereken urunu secip veren kisi
- Component: Musterinin gordugu servis alani
