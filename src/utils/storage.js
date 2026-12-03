export const STORAGE_KEYS = {
  ROOMS: "hillora_rooms",
  BOOKINGS: "hillora_bookings",
  PROFILE: "hillora_profile",
  SETTINGS: "hillora_settings",
  WISHLIST: "hillora_wishlist",
  SUBSCRIBERS: "hillora_subscribers"
};

export function getStorage(key, defaultValue) {
  try {
    const data = localStorage.getItem(key);

    return data ? JSON.parse(data) : defaultValue;
  } catch (error) {
    console.error("Storage read failed:", error);

    return defaultValue;
  }
}

export function setStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));

    return true;
  } catch (error) {
    console.error("Storage write failed:", error);

    return false;
  }
}

export function removeStorage(key) {
  try {
    localStorage.removeItem(key);

    return true;
  } catch (error) {
    console.error("Storage removal failed:", error);

    return false;
  }
}