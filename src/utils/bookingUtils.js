import {
  calculateNights,
  getToday,
  isValidDate
} from "./dateUtils";

export function calculateTotal(price, checkIn, checkOut) {
  const nights = calculateNights(checkIn, checkOut);

  return nights * Number(price);
}

export function validateBookingDates(checkIn, checkOut) {
  if (!isValidDate(checkIn) || !isValidDate(checkOut)) {
    return "Please select valid check-in and check-out dates";
  }

  if (checkIn < getToday()) {
    return "Check-in cannot be in the past";
  }

  if (checkOut <= checkIn) {
    return "Check-out must be after check-in";
  }

  return null;
}

export function isRoomAvailable(
  room,
  bookings,
  checkIn,
  checkOut
) {
  if (!room?.available) {
    return false;
  }

  if (validateBookingDates(checkIn, checkOut)) {
    return false;
  }

  const hasConflict = bookings.some(
    (booking) =>
      booking.roomId === room.id &&
      booking.status === "confirmed" &&
      checkIn < booking.checkOut &&
      checkOut > booking.checkIn
  );

  return !hasConflict;
}

export function filterAvailableRooms(
  rooms,
  bookings,
  search
) {
  const guests = Number(search.guests);

  if (!Number.isInteger(guests) || guests < 1) {
    return [];
  }

  return rooms.filter(
    (room) =>
      (!search.destination ||
        room.destination === search.destination) &&
      room.maxGuests >= guests &&
      isRoomAvailable(
        room,
        bookings,
        search.checkIn,
        search.checkOut
      )
  );
}

export function canCancelBooking(booking) {
  return (
    booking.status === "confirmed" &&
    booking.checkIn > getToday()
  );
}

export function getBookingStatus(booking) {
  if (booking.status === "cancelled") {
    return "cancelled";
  }

  if (booking.checkOut <= getToday()) {
    return "completed";
  }

  return "confirmed";
}