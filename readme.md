### VenueSoundboard — CS55.13 Week 09/10

Live music venue reviews with Next.js + Firebase (derived from the FriendlyEats codelab).

#### Run the application

1. Connect the Firebase CLI to the `venuesoundboard` project, then deploy rules/indexes when ready:

```sh
npx firebase use venuesoundboard
npx firebase deploy --only firestore,storage
```

2. In a terminal:

```sh
npm i
npm run dev
```

3. Open: `http://localhost:3000`

#### Use the application

1. Sign in with Google.
2. From the profile menu, choose **Add sample venues**.
3. Filter by type, city, state, status, or price; open a venue for reviews and Gemini summaries.
