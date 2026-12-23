# Bunfolk Café

React + Vite demo. Use Node 24, run npm ci and npm run dev. For a production check run npm run build, node check.mjs, then npm run preview. The DOM tests simulate touch pointer events and stub scrolling and native dialogs.

## Vercel
Extract this project. From the folder containing package.json run npx vercel and follow the login and project prompts. Use Vite, npm run build, and dist. To keep access revocable, enable deployment protection, verify the preview in a signed-out browser and use Share on a protected deployment. Revoke the link in Share and remove any separate invitations when finished. A public production URL or a downloaded copy is not restricted by revoking the preview. For a public launch use npx vercel --prod only when ready.

Menu, illustrative artwork and prices are demo data. Edit main.jsx for menu copy and add-ons. Checkout clears the in-memory bag and does not send orders or payments. No user accounts, payment service or order storage are configured.

