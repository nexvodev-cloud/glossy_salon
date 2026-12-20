# Glossy Classic Family Salon: website with login

Files: `index.html` (the whole website) and `firestore.rules` (database security rules).
Customers and the owner log in with email and password. All bookings, prices and offers are stored online in Firebase (Google, free plan is enough for a salon), so the admin sees every customer's booking.

**Update:** firestore.rules now has a `reviews` rule. Paste the new rules into Firebase and press Publish, otherwise the Reviews section will not load.

I could not connect to Firebase from where I built this. The login screens and database code were tested against a stand-in, not against your real Firebase project. Test with your own project after step 5.

## Setup (about 15 minutes, once)
1. Go to https://console.firebase.google.com and click **Add project** (name: glossy-salon). Google Analytics can be off.
2. **Build > Authentication > Get started > Sign-in method > Email/Password > Enable.**
3. **Build > Firestore Database > Create database.** Choose a location near India (for example `asia-south1`), start in production mode.
4. In Firestore open the **Rules** tab, paste everything from `firestore.rules`, and click **Publish**.
5. **Project settings (gear icon) > Your apps > Web app (the `</>` icon) > Register app.** Copy the `firebaseConfig` values (apiKey, authDomain, projectId, appId).
6. Open `index.html` in a text editor. Near the top find `window.FIREBASE_CONFIG` and replace the four `PASTE_...` values. Save.
7. In Firebase **Authentication > Settings > Authorized domains** add your site address (for example `glossy-salon-xupvrkji.onslate.in`).
8. Upload `index.html` to your Zoho site.

## Make yourself the admin
1. Open your website and tap **Login > Create account**. Use the salon owner's email.
2. Tap **Account**. Copy the **user ID** shown there.
3. In Firebase **Firestore Database > Start collection**: collection ID `admins`, document ID = the user ID you copied, add one field `ok` (boolean, true). Save.
4. Refresh the website. An **Admin** tab appears, and a button **Load starter menu (116 services)**. Tap it once. Your menu, prices and the phone and email are loaded.

Only user IDs listed in `admins` get the Admin tab. The rules enforce this on the server, so customers cannot change prices even if they try.

## Customers
A customer taps **Login > Create account**, then books. They see only their own bookings. "Forgot password?" sends a reset email.

## Good to know
- Login is by email, not phone OTP. Phone OTP needs Firebase billing turned on.
- A customer can change the status of their own booking in the database (for example cancel it). Only you can see everyone's bookings.
- The PDF bill is saved to the device. WhatsApp can send only text from a website.

---
## Repository layout
- `index.html`, `firestore.rules`: the deployable site (upload/deploy these; Slate root directory `./`).
- `src/template.html`: app source; `src/scripts/`: build scripts and Firebase shim; `src/assets/`: photos; `src/seed_services.json`: starter menu.
