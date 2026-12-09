import {
  createAsyncThunk,
  createEntityAdapter,
  createSlice,
} from "@reduxjs/toolkit";

const API_URL = import.meta.env.VITE_API_URL;

function getContactsUrl() {
  if (!API_URL) {
    throw new Error("Set VITE_API_URL to your MockAPI contacts endpoint.");
  }

  return API_URL.replace(/\/+$/, "");
}

async function request(url, options) {
  const response = await fetch(url, options);
  const body = await response.text();

  if (!response.ok) {
    throw new Error(body || `Request failed with status ${response.status}.`);
  }

  return body ? JSON.parse(body) : null;
}

function getErrorMessage(error) {
  return error instanceof Error ? error.message : "An unexpected error occurred.";
}

function normalizeContact(contact) {
  if (!contact || typeof contact !== "object") {
    throw new Error("The contacts endpoint returned an invalid contact.");
  }

  if (contact.id == null || contact.name == null || contact.number == null) {
    throw new Error("Each contact must have id, name, and number fields.");
  }

  return {
    ...contact,
    id: String(contact.id),
    name: String(contact.name).trim(),
    number: String(contact.number).trim(),
  };
}

export const contactsAdapter = createEntityAdapter({
  selectId: (contact) => contact.id,
});

const initialState = contactsAdapter.getInitialState({
  isLoading: false,
  error: null,
});

export const fetchContacts = createAsyncThunk(
  "contacts/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const contacts = await request(getContactsUrl());
      if (!Array.isArray(contacts)) {
        throw new Error("The contacts endpoint must return an array.");
      }
      return contacts.map(normalizeContact);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  }
);

export const addContact = createAsyncThunk(
  "contacts/addContact",
  async (contact, { rejectWithValue }) => {
    try {
      const createdContact = await request(getContactsUrl(), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contact),
      });
      if (!createdContact || typeof createdContact !== "object") {
        throw new Error("The contacts endpoint did not return the created contact.");
      }
      return normalizeContact(createdContact);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  }
);

export const deleteContact = createAsyncThunk(
  "contacts/deleteContact",
  async (id, { rejectWithValue }) => {
    try {
      await request(`${getContactsUrl()}/${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      return id;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  }
);

const contactsSlice = createSlice({
  name: "contacts",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchContacts.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchContacts.fulfilled, (state, action) => {
        state.isLoading = false;
        contactsAdapter.setAll(state, action.payload);
      })
      .addCase(fetchContacts.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? action.error.message;
      })
      .addCase(addContact.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(addContact.fulfilled, (state, action) => {
        state.isLoading = false;
        contactsAdapter.addOne(state, action.payload);
      })
      .addCase(addContact.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? action.error.message;
      })
      .addCase(deleteContact.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(deleteContact.fulfilled, (state, action) => {
        state.isLoading = false;
        contactsAdapter.removeOne(state, String(action.payload));
      })
      .addCase(deleteContact.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? action.error.message;
      });
  },
});

export default contactsSlice.reducer;
