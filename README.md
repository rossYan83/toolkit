# Phonebook

## MockAPI setup

Create a `contacts` resource in your MockAPI project, then add its full
`/contacts` endpoint to `.env.local` in the project root:

```env
VITE_API_URL=https://6af4b2b855a1de7dcf046047.mockapi.io/phonebook/contacts
```

Restart the development server after changing the environment file.

The app uses this endpoint for fetching, adding, and deleting contacts.
