const { initializeApp, cert } = require("firebase-admin/app");
const { getAuth } = require("firebase-admin/auth");

const serviceAccount = require("./serviceAccountKey.json");

initializeApp({
  credential: cert(serviceAccount)
});

const auth = getAuth();

async function makeAdmin() {
  const uid = "fC5dT3g8KIXcGxUYKdvYeQrEAy12";

  try {
    const user = await  auth.getUser(uid);

    const existingClaims = user.customClaims || {};

    await auth.setCustomUserClaims(uid, {
      ...existingClaims,
      admin: true
    });

    console.log("SUCCESS: Admin role assigned!");
    console.log("Admin UID:", uid);
  } catch (error) {
    console.error("ERROR:", error.message);
  }
}

makeAdmin();