import {
  createContext,
  useContext,
  useState
} from "react";

import { rooms as initialRooms } from "../data/rooms";

import {
  STORAGE_KEYS,
  getStorage,
  setStorage
} from "../utils/storage";

import {
  calculateTotal,
  isRoomAvailable,
  validateBookingDates,
  canCancelBooking
} from "../utils/bookingUtils";

import { calculateNights } from "../utils/dateUtils";

import { guestSchema } from "../validation/bookingSchema";
import { roomSchema } from "../validation/roomSchema";
import { profileSchema } from "../validation/profileSchema";

const HotelContext = createContext(null);

const initialProfile = {
  firstName: "",
  lastName: "",
  email: "",
  mobile: "",
  address: "",
  city: "",
  state: "",
  pinCode: ""
};

const initialSettings = {
  emailNotifications: true,
  bookingReminders: true,
  promotionalEmails: false,
  preferredDestination: "Ooty"
};

function readArray(key, fallback) {
  const value = getStorage(key, fallback);

  return Array.isArray(value) ? value : fallback;
}

export function HotelProvider({ children }) {
  const [rooms, setRooms] = useState(() =>
    readArray(STORAGE_KEYS.ROOMS, initialRooms)
  );

  const [bookings, setBookings] = useState(() =>
    readArray(STORAGE_KEYS.BOOKINGS, [])
  );

  const [profile, setProfile] = useState(() =>
    getStorage(STORAGE_KEYS.PROFILE, initialProfile)
  );

  const [settings, setSettings] = useState(() =>
    getStorage(STORAGE_KEYS.SETTINGS, initialSettings)
  );

  const [wishlist, setWishlist] = useState(() =>
    readArray(STORAGE_KEYS.WISHLIST, [])
  );

  function persist(key, value, setter) {
    if (!setStorage(key, value)) {
      return {
        success: false,
        message: "Unable to save data"
      };
    }

    setter(value);

    return { success: true };
  }

  function createBooking(data) {
    const currentRooms = readArray(
      STORAGE_KEYS.ROOMS,
      rooms
    );

    const currentBookings = readArray(
      STORAGE_KEYS.BOOKINGS,
      bookings
    );

    const room = currentRooms.find(
      (item) => item.id === data.roomId
    );

    if (!room) {
      return {
        success: false,
        message: "Room not found"
      };
    }

    const dateError = validateBookingDates(
      data.checkIn,
      data.checkOut
    );

    if (dateError) {
      return {
        success: false,
        message: dateError
      };
    }

    const guests = Number(data.guests);

    if (
      !Number.isInteger(guests) ||
      guests < 1 ||
      guests > room.maxGuests
    ) {
      return {
        success: false,
        message: "Invalid guest count"
      };
    }

    const guestResult = guestSchema.safeParse(data.guest);

    if (!guestResult.success) {
      return {
        success: false,
        message: guestResult.error.issues[0].message
      };
    }

    if (
      !isRoomAvailable(
        room,
        currentBookings,
        data.checkIn,
        data.checkOut
      )
    ) {
      return {
        success: false,
        message: "Room is unavailable for selected dates"
      };
    }

    const booking = {
      id: crypto.randomUUID(),
      bookingCode: `HL-${crypto.randomUUID()
        .slice(0, 8)
        .toUpperCase()}`,

      roomId: room.id,
      roomName: room.name,
      destination: room.destination,
      roomImage: room.images[0],

      checkIn: data.checkIn,
      checkOut: data.checkOut,
      guests,

      nights: calculateNights(
        data.checkIn,
        data.checkOut
      ),

      pricePerNight: room.price,

      totalPrice: calculateTotal(
        room.price,
        data.checkIn,
        data.checkOut
      ),

      guest: guestResult.data,
      status: "confirmed",
      createdAt: new Date().toISOString()
    };

    const result = persist(
      STORAGE_KEYS.BOOKINGS,
      [...currentBookings, booking],
      setBookings
    );

    return result.success
      ? { success: true, booking }
      : result;
  }

  function cancelBooking(id) {
    const currentBookings = readArray(
      STORAGE_KEYS.BOOKINGS,
      bookings
    );

    const booking = currentBookings.find(
      (item) => item.id === id
    );

    if (!booking || !canCancelBooking(booking)) {
      return {
        success: false,
        message: "This booking cannot be cancelled"
      };
    }

    const updatedBookings = currentBookings.map(
      (item) =>
        item.id === id
          ? {
              ...item,
              status: "cancelled",
              cancelledAt: new Date().toISOString()
            }
          : item
    );

    return persist(
      STORAGE_KEYS.BOOKINGS,
      updatedBookings,
      setBookings
    );
  }

  function addRoom(data) {
    const result = roomSchema.safeParse(data);

    if (!result.success) {
      return {
        success: false,
        message: result.error.issues[0].message
      };
    }

    const newRoom = {
      ...result.data,
      id: crypto.randomUUID()
    };

    return persist(
      STORAGE_KEYS.ROOMS,
      [...rooms, newRoom],
      setRooms
    );
  }

  function updateRoom(id, data) {
    const existingRoom = rooms.find(
      (room) => room.id === id
    );

    if (!existingRoom) {
      return {
        success: false,
        message: "Room not found"
      };
    }

    const result = roomSchema.safeParse({
      ...existingRoom,
      ...data
    });

    if (!result.success) {
      return {
        success: false,
        message: result.error.issues[0].message
      };
    }

    const updatedRooms = rooms.map(
      (room) =>
        room.id === id
          ? { ...result.data, id }
          : room
    );

    return persist(
      STORAGE_KEYS.ROOMS,
      updatedRooms,
      setRooms
    );
  }

  function deleteRoom(id) {
    const hasActiveBooking = bookings.some(
      (booking) =>
        booking.roomId === id &&
        booking.status === "confirmed" &&
        booking.checkOut >
          new Date().toLocaleDateString("sv-SE")
    );

    if (hasActiveBooking) {
      return {
        success: false,
        message: "Room has active bookings"
      };
    }

    return persist(
      STORAGE_KEYS.ROOMS,
      rooms.filter((room) => room.id !== id),
      setRooms
    );
  }

  function updateProfile(data) {
    const result = profileSchema.safeParse(data);

    if (!result.success) {
      return {
        success: false,
        message: result.error.issues[0].message
      };
    }

    return persist(
      STORAGE_KEYS.PROFILE,
      result.data,
      setProfile
    );
  }

  function updateSettings(data) {
    return persist(
      STORAGE_KEYS.SETTINGS,
      { ...settings, ...data },
      setSettings
    );
  }

  function toggleWishlist(roomId) {
    const updatedWishlist = wishlist.includes(roomId)
      ? wishlist.filter((id) => id !== roomId)
      : [...wishlist, roomId];

    return persist(
      STORAGE_KEYS.WISHLIST,
      updatedWishlist,
      setWishlist
    );
  }

  return (
    <HotelContext.Provider
      value={{
        rooms,
        bookings,
        profile,
        settings,
        wishlist,
        createBooking,
        cancelBooking,
        addRoom,
        updateRoom,
        deleteRoom,
        updateProfile,
        updateSettings,
        toggleWishlist
      }}
    >
      {children}
    </HotelContext.Provider>
  );
}

export function useHotel() {
  const context = useContext(HotelContext);

  if (!context) {
    throw new Error(
      "useHotel must be used inside HotelProvider"
    );
  }

  return context;
}