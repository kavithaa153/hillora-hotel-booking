import { useState } from "react";
import {
  Plus,
  Search,
  SearchX,
  BedDouble,
  Pencil,
  Trash2,
  MapPin,
  Users,
  CircleCheck,
  CircleX,
  Star
} from "lucide-react";
import { toast } from "sonner";
import { useHotel } from "../context/HotelContext";
import { formatCurrency } from "../utils/formatCurrency";
import RoomForm from "./RoomForm";
import ConfirmDialog from "../components/common/ConfirmDialog";

export default function ManageRooms() {
  const {
    rooms,
    addRoom,
    updateRoom,
    deleteRoom
  } = useHotel();

  const [search, setSearch] = useState("");
  const [destination, setDestination] = useState("All");
  const [status, setStatus] = useState("All");
  const [formOpen, setFormOpen] = useState(false);
  const [editingRoom, setEditingRoom] = useState(null);
  const [deletingRoom, setDeletingRoom] = useState(null);

  const enabledRooms = rooms.filter(
    (room) => room.available
  ).length;

  const destinations = [
    "All",
    ...new Set(rooms.map((room) => room.destination))
  ];

  const filteredRooms = rooms.filter((room) => {
    const text = search.trim().toLowerCase();

    const matchesSearch =
      room.name.toLowerCase().includes(text) ||
      room.category.toLowerCase().includes(text) ||
      room.destination.toLowerCase().includes(text);

    const matchesDestination =
      destination === "All" ||
      room.destination === destination;

    const matchesStatus =
      status === "All" ||
      (status === "Enabled" && room.available) ||
      (status === "Disabled" && !room.available);

    return (
      matchesSearch &&
      matchesDestination &&
      matchesStatus
    );
  });

  function openAddForm() {
    setEditingRoom(null);
    setFormOpen(true);
  }

  function openEditForm(room) {
    setEditingRoom(room);
    setFormOpen(true);
  }

  function closeForm() {
    setFormOpen(false);
    setEditingRoom(null);
  }

  function handleSave(data) {
    const result = editingRoom
      ? updateRoom(editingRoom.id, data)
      : addRoom(data);

    if (!result.success) {
      toast.error(
        result.message || "Unable to save room."
      );
      return;
    }

    toast.success(
      editingRoom
        ? "Room updated successfully!"
        : "New room added successfully!"
    );

    closeForm();
  }

  function handleDelete() {
    if (!deletingRoom) return;

    const result = deleteRoom(deletingRoom.id);

    if (result.success) {
      toast.success("Room deleted successfully!");
    } else {
      toast.error(
        result.message || "Unable to delete room."
      );
    }

    setDeletingRoom(null);
  }

  function toggleAvailability(room) {
    const result = updateRoom(room.id, {
      ...room,
      available: !room.available
    });

    if (!result.success) {
      toast.error(
        result.message || "Unable to update room."
      );
      return;
    }

    toast.success(
      room.available
        ? "Room disabled successfully."
        : "Room enabled successfully."
    );
  }

  function resetFilters() {
    setSearch("");
    setDestination("All");
    setStatus("All");
  }

  const stats = [
    {
      label: "Total Rooms",
      value: rooms.length,
      Icon: BedDouble,
      style: "bg-blue-50 text-blue-700"
    },
    {
      label: "Enabled Rooms",
      value: enabledRooms,
      Icon: CircleCheck,
      style: "bg-green-50 text-green-700"
    },
    {
      label: "Disabled Rooms",
      value: rooms.length - enabledRooms,
      Icon: CircleX,
      style: "bg-red-50 text-red-600"
    }
  ];

  return (
    <div className="mx-auto max-w-[1600px]">

      <div className="mb-8 flex flex-wrap items-center justify-between gap-5">

        <div>

          <p className="mb-3 text-xs tracking-[3px] text-leaf">
            ACCOMMODATION MANAGEMENT
          </p>

          <h2 className="font-heading text-4xl font-semibold md:text-5xl">
            Manage Rooms
          </h2>

          <p className="mt-3 text-sm text-forest/60">
            Create, update and manage your hotel rooms and pricing.
          </p>

        </div>

        <button
          type="button"
          onClick={openAddForm}
          className="flex items-center gap-2 rounded-tl-3xl rounded-br-3xl bg-forest px-7 py-4 text-sm font-semibold text-white hover:bg-leaf"
        >
          <Plus size={20} />
          Add Room
        </button>

      </div>

      <div className="grid gap-5 sm:grid-cols-3">

        {stats.map(({ label, value, Icon, style }) => (
          <article
            key={label}
            className="rounded-2xl border border-forest/10 bg-white p-6 shadow-sm"
          >

            <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${style}`}>
              <Icon size={24} />
            </div>

            <p className="text-sm text-forest/60">
              {label}
            </p>

            <p className="mt-3 font-heading text-4xl font-bold">
              {value}
            </p>

          </article>
        ))}

      </div>

      <div className="my-8 grid gap-4 rounded-2xl border border-forest/10 bg-white p-5 md:grid-cols-[1fr_180px_180px_auto]">

        <div className="relative">

          <Search
            size={19}
            className="absolute left-4 top-3.5 text-leaf"
          />

          <input
            type="search"
            aria-label="Search rooms"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search room name or category..."
            className="w-full rounded-lg border border-forest/15 bg-ivory py-3 pl-11 pr-4 text-sm outline-none focus:border-leaf"
          />

        </div>

        <select
          aria-label="Filter by destination"
          value={destination}
          onChange={(event) => setDestination(event.target.value)}
          className="rounded-lg border border-forest/15 bg-ivory px-4 py-3 text-sm"
        >

          {destinations.map((item) => (
            <option key={item} value={item}>
              {item === "All" ? "All Destinations" : item}
            </option>
          ))}

        </select>

        <select
          aria-label="Filter by status"
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          className="rounded-lg border border-forest/15 bg-ivory px-4 py-3 text-sm"
        >
          <option value="All">All Status</option>
          <option value="Enabled">Enabled</option>
          <option value="Disabled">Disabled</option>
        </select>

        <button
          type="button"
          onClick={resetFilters}
          className="rounded-lg border border-forest/15 px-5 py-3 text-sm font-semibold"
        >
          Reset
        </button>

      </div>

      <p className="mb-5 text-sm text-forest/65">
        Showing {filteredRooms.length} of {rooms.length} rooms
      </p>

      {filteredRooms.length > 0 ? (

        <div className="grid gap-6 md:grid-cols-2 2xl:grid-cols-3">

          {filteredRooms.map((room) => (
            <article
              key={room.id}
              className="overflow-hidden rounded-2xl border border-forest/10 bg-white shadow-sm"
            >

              <div className="relative h-56 overflow-hidden">

                <img
                  src={room.images[0]}
                  alt={room.name}
                  loading="lazy"
                  onError={(event) => {
                    if (!event.currentTarget.src.endsWith("/images/hero/sunrise.png")) {
                      event.currentTarget.src =
                        "/images/hero/sunrise.png";
                    }
                  }}
                  className="h-full w-full object-cover"
                />

                <span
                  className={`absolute left-4 top-4 rounded-full px-4 py-2 text-xs font-semibold ${
                    room.available
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {room.available ? "Enabled" : "Disabled"}
                </span>

                {room.featured && (
                  <span className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-gold px-3 py-2 text-xs font-semibold text-forest">
                    <Star size={13} />
                    Featured
                  </span>
                )}

              </div>

              <div className="p-6">

                <p className="text-xs uppercase tracking-widest text-leaf">
                  {room.category}
                </p>

                <h3 className="mt-2 font-heading text-3xl font-semibold">
                  {room.name}
                </h3>

                <div className="mt-4 flex flex-wrap gap-4 text-xs text-forest/65">

                  <span className="flex items-center gap-2">
                    <MapPin size={16} />
                    {room.destination}
                  </span>

                  <span className="flex items-center gap-2">
                    <Users size={16} />
                    {room.maxGuests} Guests
                  </span>

                  <span className="flex items-center gap-2">
                    <Star size={16} />
                    {room.rating}
                  </span>

                </div>

                <div className="my-5 flex items-center justify-between border-y border-forest/10 py-5">

                  <div>

                    <p className="text-xs text-forest/55">
                      Price Per Night
                    </p>

                    <p className="mt-1 font-heading text-3xl font-bold text-leaf">
                      {formatCurrency(room.price)}
                    </p>

                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-label={`Enable ${room.name}`}
                    aria-checked={room.available}
                    onClick={() => toggleAvailability(room)}
                    className={`relative h-7 w-12 rounded-full transition ${
                      room.available
                        ? "bg-leaf"
                        : "bg-gray-300"
                    }`}
                  >

                    <span
                      className={`absolute left-1 top-1 h-5 w-5 rounded-full bg-white transition-transform ${
                        room.available
                          ? "translate-x-5"
                          : "translate-x-0"
                      }`}
                    />

                  </button>

                </div>

                <div className="grid grid-cols-2 gap-3">

                  <button
                    type="button"
                    onClick={() => openEditForm(room)}
                    className="flex items-center justify-center gap-2 rounded-lg bg-forest px-4 py-3 text-sm font-semibold text-white"
                  >
                    <Pencil size={16} />
                    Edit Room
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeletingRoom(room)}
                    className="flex items-center justify-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-600"
                  >
                    <Trash2 size={16} />
                    Delete
                  </button>

                </div>

              </div>

            </article>
          ))}

        </div>

      ) : (

        <div className="rounded-2xl border border-dashed border-forest/20 bg-white p-16 text-center">

          <SearchX
            size={60}
            className="mx-auto mb-5 text-leaf"
          />

          <h3 className="font-heading text-4xl">
            No Rooms Found
          </h3>

          <p className="mt-3 text-sm text-forest/60">
            Add a new room or change your filters.
          </p>

          <button
            type="button"
            onClick={rooms.length ? resetFilters : openAddForm}
            className="mt-6 rounded-lg bg-forest px-7 py-3 text-sm text-white"
          >
            {rooms.length ? "Reset Filters" : "Add Room"}
          </button>

        </div>

      )}

      {formOpen && (
        <RoomForm
          key={editingRoom?.id || "new-room"}
          room={editingRoom}
          onSave={handleSave}
          onClose={closeForm}
        />
      )}

      <ConfirmDialog
        open={Boolean(deletingRoom)}
        title="Delete Room?"
        message={`Are you sure you want to delete ${deletingRoom?.name || "this room"}? This action cannot be undone.`}
        confirmText="Delete Room"
        cancelText="Keep Room"
        onConfirm={handleDelete}
        onClose={() => setDeletingRoom(null)}
      />

    </div>
  );
}