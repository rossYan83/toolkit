import {
  createAsyncThunk,
  createEntityAdapter,
  createSlice,
} from "@reduxjs/toolkit";
import { getErrorMessage, request } from "./api";
import { logOut } from "./authSlice";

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
  pendingRequests: 0,
  error: null,
});

function startRequest(state) {
  state.pendingRequests += 1;
  state.isLoading = true;
}

function finishRequest(state) {
  state.pendingRequests = Math.max(0, state.pendingRequests - 1);
  state.isLoading = state.pendingRequests > 0;
}

export const fetchContacts = createAsyncThunk(
  "contacts/fetchAll",
  async (_, { getState, rejectWithValue }) => {
    try {
      const contacts = await request("/contacts", {
        headers: { Authorization: `Bearer ${getState().auth.token}` },
      });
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
  async (contact, { getState, rejectWithValue }) => {
    try {
      const createdContact = await request("/contacts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getState().auth.token}`,
        },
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
  async (id, { getState, rejectWithValue }) => {
    try {
      await request(`/contacts/${encodeURIComponent(id)}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${getState().auth.token}` },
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
        startRequest(state);
        state.error = null;
      })
      .addCase(fetchContacts.fulfilled, (state, action) => {
        finishRequest(state);
        contactsAdapter.setAll(state, action.payload);
      })
      .addCase(fetchContacts.rejected, (state, action) => {
        finishRequest(state);
        state.error = action.payload ?? action.error.message;
      })
      .addCase(addContact.pending, (state) => {
        startRequest(state);
        state.error = null;
      })
      .addCase(addContact.fulfilled, (state, action) => {
        finishRequest(state);
        contactsAdapter.addOne(state, action.payload);
      })
      .addCase(addContact.rejected, (state, action) => {
        finishRequest(state);
        state.error = action.payload ?? action.error.message;
      })
      .addCase(deleteContact.pending, (state) => {
        startRequest(state);
        state.error = null;
      })
      .addCase(deleteContact.fulfilled, (state, action) => {
        finishRequest(state);
        contactsAdapter.removeOne(state, String(action.payload));
      })
      .addCase(deleteContact.rejected, (state, action) => {
        finishRequest(state);
        state.error = action.payload ?? action.error.message;
      })
      .addCase(logOut.fulfilled, (state) => {
        contactsAdapter.removeAll(state);
        state.error = null;
        state.pendingRequests = 0;
        state.isLoading = false;
      });
  },
});

export default contactsSlice.reducer;
