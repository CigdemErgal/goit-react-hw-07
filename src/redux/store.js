//store.js İki argümanlı persistReducer() çağrısı yok. (varsa kritik hata)
//Dosyada configureStore yöntemi uygulama mağazasını oluşturmaki için kullanılır.
//contactsReducer ve filtersReducer import edilir
import { configureStore } from "@reduxjs/toolkit";
import { contactsReducer } from "./contactsSlice";
import { filtersReducer } from "./filtersSlice";


//configureStore ile store oluşturulur
export const store = configureStore({
  reducer: {
    contacts: contactsReducer,
    filters: filtersReducer,
  },
});
