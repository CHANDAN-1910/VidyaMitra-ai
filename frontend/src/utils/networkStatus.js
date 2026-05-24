// STEP 72.7 — AUTO OFFLINE DETECTION SYSTEM

export const initNetworkStatusListener = () => {

  window.addEventListener("offline", () => {
    console.log("❌ You are offline");
  });

  window.addEventListener("online", () => {
    console.log("✅ Back online → syncing...");
  });

};