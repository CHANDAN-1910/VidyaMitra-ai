// ======================================================
// SIMPLE MEMORY CACHE SYSTEM
// REDIS REMOVED TEMPORARILY
// ======================================================

// MEMORY CACHE
const cache = new Map();

// CACHE EXPIRY STORE
const cacheExpiry = new Map();

// ======================================================
// CACHE TTL
// ======================================================

const CACHE_TTL =
  60 * 60 * 1000; // 1 hour

// ======================================================
// GENERATE SAFE CACHE KEY
// ======================================================

const generateCacheKey = (
  feature,
  input
) => {

  return `ai:${feature}:${input}`
    .toLowerCase()
    .replace(/\s+/g, "_");

};

// ======================================================
// CLEAN EXPIRED CACHE
// ======================================================

const cleanExpiredCache = () => {

  const now = Date.now();

  for (
    const [key, expiry]
    of cacheExpiry.entries()
  ) {

    if (now > expiry) {

      cache.delete(key);

      cacheExpiry.delete(key);

    }

  }

};

// ======================================================
// GET CACHE
// ======================================================

const getCache = async (key) => {

  try {

    cleanExpiredCache();

    if (!cache.has(key)) {
      return null;
    }

    return cache.get(key);

  } catch (error) {

    console.error(
      "❌ Memory GET Cache Error:",
      error.message
    );

    return null;

  }

};

// ======================================================
// SET CACHE
// ======================================================

const setCache = async (
  key,
  value,
  ttl = CACHE_TTL
) => {

  try {

    cache.set(key, value);

    cacheExpiry.set(
      key,
      Date.now() + ttl
    );

    return true;

  } catch (error) {

    console.error(
      "❌ Memory SET Cache Error:",
      error.message
    );

    return false;

  }

};

// ======================================================
// DELETE CACHE
// ======================================================

const deleteCache = async (key) => {

  try {

    cache.delete(key);

    cacheExpiry.delete(key);

    return true;

  } catch (error) {

    console.error(
      "❌ Memory DELETE Cache Error:",
      error.message
    );

    return false;

  }

};

// ======================================================
// CLEAR ALL AI CACHE
// ======================================================

const clearAllAICache =
  async () => {

    try {

      cache.clear();

      cacheExpiry.clear();

      return true;

    } catch (error) {

      console.error(
        "❌ Memory CLEAR Cache Error:",
        error.message
      );

      return false;

    }

  };

// ======================================================
// CHECK CACHE EXISTS
// ======================================================

const hasCache = async (key) => {

  try {

    cleanExpiredCache();

    return cache.has(key);

  } catch (error) {

    console.error(
      "❌ Memory EXISTS Error:",
      error.message
    );

    return false;

  }

};

// ======================================================
// EXPORTS
// ======================================================

module.exports = {

  generateCacheKey,

  getCache,

  setCache,

  deleteCache,

  clearAllAICache,

  hasCache

};