//bu dosyanin gorevi backend ile konuşmak axios kullanmak,createAsyncThunk ile 3 async işlem tanımlamak:
//fetchContacts,addContact,deleteContact.
import axios from 'axios';
import { createAsyncThunk } from '@reduxjs/toolkit';
axios.defaults.baseURL = "https://69afefafc63dd197febaafca.mockapi.io";

//fetchContacts thunkini yazacagiz
export const fetchContacts = createAsyncThunk(
    'contacts/fetchAll',
    async (_, thunkAPI) => {
        try {
            const response = await axios.get('/contacts');
            return response.data;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);
//addContact thunkini yazacagiz.BU THUNKN mantigi parametre olarak yeni bir kisi objesi alir ve bu objeyi backend'e gonderir. 
//Backend'den gelen cevabi da return eder. Eger bir hata olursa, thunkAPI.rejectWithValue ile hatayi yakalar ve geri dondurur.
export const addContact = createAsyncThunk(
    'contacts/addContact',
    async (newContact, thunkAPI) => {
        try {
            const response = await axios.post('/contacts', newContact);
            return response.data;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);
//delete thunk
export const deleteContact = createAsyncThunk(
    'contacts/deleteContact',
    async (contactId, thunkAPI) => {
        try {
            await axios.delete(`/contacts/${contactId}`);
            return contactId;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

