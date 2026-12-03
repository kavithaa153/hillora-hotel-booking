import { Link } from "react-router-dom";
import {
  BedDouble,
  CalendarDays,
  CalendarCheck,
  CalendarX,
  IndianRupee,
  ArrowUpRight,
  Plus,
  Leaf
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell
} from "recharts";
import { useHotel } from "../context/HotelContext";
import { formatCurrency } from "../utils/formatCurrency";
import { formatDate } from "../utils/dateUtils";
import { getBookingStatus } from "../utils/bookingUtils";

const chartColors = [
  "#526b20",
  "#b59a73",
  "#35482b",
  "#a3ad83",
  "#d7c4a7",
  "#78905a"
];

const statusStyles = {
  confirmed: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-700",
  completed: "bg-blue-100 text-blue-700"
};

function localDateKey(date) {
  const year = date.getFullYear();

  const month = String(
    date.getMonth() + 1
  ).padStart(2, "0");

  const day = String(
    date.getDate()
  ).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export default function Dashboard() {
  const { rooms, bookings } = useHotel();

  const confirmedBookings = bookings.filter(
    (booking) =>
      getBookingStatus(booking) === "confirmed"
  );

  const cancelledBookings = bookings.filter(
    (booking) =>
      getBookingStatus(booking) === "cancelled"
  );

  const activeRooms = rooms.filter(
    (room) => room.available
  );

  const totalBookingValue = bookings
    .filter(
      (booking) =>
        getBookingStatus(booking) !== "cancelled"
    )
    .reduce(
      (total, booking) =>
        total + Number(booking.totalPrice),
      0
    );

  const stats = [
    {
      title: "Total Rooms",
      value: rooms.length,
      description: `${activeRooms.length} enabled rooms`,
      Icon: BedDouble,
      style: "bg-green-50 text-green-700"
    },
    {
      title: "Total Bookings",
      value: bookings.length,
      description: "All reservations",
      Icon: CalendarDays,
      style: "bg-blue-50 text-blue-700"
    },
    {
      title: "Booking Value",
      value: formatCurrency(totalBookingValue),
      description: "Excluding cancellations",
      Icon: IndianRupee,
      style: "bg-amber-50 text-amber-700"
    },
    {
      title: "Confirmed Bookings",
      value: confirmedBookings.length,
      description: "Current reservations",
      Icon: CalendarCheck,
      style: "bg-green-50 text-green-700"
    },
    {
      title: "Cancelled Bookings",
      value: cancelledBookings.length,
      description: "Cancelled reservations",
      Icon: CalendarX,
      style: "bg-red-50 text-red-600"
    }
  ];

  const bookingChartData = Array.from(
    { length: 7 },
    (_, index) => {
      const date = new Date();

      date.setDate(
        date.getDate() - (6 - index)
      );

      const dateKey = localDateKey(date);

      const count = bookings.filter(
        (booking) =>
          localDateKey(
            new Date(booking.createdAt)
          ) === dateKey
      ).length;

      return {
        day: date.toLocaleDateString("en-IN", {
          weekday: "short"
        }),
        bookings: count
      };
    }
  );

  const roomChartData = [
    ...new Set(
      rooms.map((room) => room.category)
    )
  ].map((category) => ({
    name: category,
    value: rooms.filter(
      (room) => room.category === category
    ).length
  }));

  const recentBookings = [...bookings]
    .sort(
      (a, b) =>
        new Date(b.createdAt) -
        new Date(a.createdAt)
    )
    .slice(0, 5);

  return (
    <div className="mx-auto max-w-[1600px]">

      <div className="mb-8 flex flex-wrap items-center justify-between gap-5">

        <div>

          <div className="mb-3 flex items-center gap-2 text-leaf">

            <Leaf size={17} />

            <span className="text-xs tracking-[3px]">
              MANAGEMENT OVERVIEW
            </span>

          </div>

          <h2 className="font-heading text-4xl font-semibold md:text-5xl">
            Dashboard Overview
          </h2>

          <p className="mt-3 text-sm text-forest/60">
            Monitor your rooms, reservations and
            hotel booking activity.
          </p>

        </div>

        <Link
          to="/admin/rooms"
          className="inline-flex items-center gap-2 rounded-tl-3xl rounded-br-3xl bg-forest px-6 py-4 text-sm font-semibold text-white"
        >

          <Plus size={18} />

          Manage Rooms

        </Link>

      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5">

        {stats.map(
          ({
            title,
            value,
            description,
            Icon,
            style
          }) => (
            <article
              key={title}
              className="rounded-2xl border border-forest/10 bg-white p-6 shadow-sm"
            >

              <div
                className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${style}`}
              >

                <Icon size={23} />

              </div>

              <p className="text-sm text-forest/65">
                {title}
              </p>

              <p className="mt-3 font-heading text-4xl font-bold text-forest">
                {value}
              </p>

              <p className="mt-3 text-xs text-forest/50">
                {description}
              </p>

            </article>
          )
        )}

      </div>

      <div className="mt-8 grid gap-7 xl:grid-cols-[1.4fr_1fr]">

        <div className="min-w-0 rounded-2xl border border-forest/10 bg-white p-6 shadow-sm">

          <h3 className="font-heading text-3xl font-semibold">
            Booking Analytics
          </h3>

          <p className="mt-2 text-xs text-forest/60">
            Reservations created in the last seven days
          </p>

          <div className="mt-8 h-[300px]">

            <ResponsiveContainer width="100%" height="100%">

              <BarChart data={bookingChartData}>

                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#e7e9dd"
                />

                <XAxis
                  dataKey="day"
                  tick={{ fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  allowDecimals={false}
                  tick={{ fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />

                <Tooltip
                  cursor={{ fill: "#f5f2e9" }}
                  contentStyle={{
                    borderRadius: "12px",
                    border: "1px solid #e7e9dd"
                  }}
                />

                <Bar
                  dataKey="bookings"
                  name="Bookings"
                  fill="#526b20"
                  radius={[7, 7, 0, 0]}
                  maxBarSize={42}
                />

              </BarChart>

            </ResponsiveContainer>

          </div>

        </div>

        <div className="min-w-0 rounded-2xl border border-forest/10 bg-white p-6 shadow-sm">

          <h3 className="font-heading text-3xl font-semibold">
            Room Distribution
          </h3>

          <p className="mt-2 text-xs text-forest/60">
            Rooms by accommodation category
          </p>

          {roomChartData.length > 0 ? (

            <>

              <div className="h-[250px]">

                <ResponsiveContainer width="100%" height="100%">

                  <PieChart>

                    <Pie
                      data={roomChartData}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={65}
                      outerRadius={100}
                      paddingAngle={4}
                    >

                      {roomChartData.map(
                        (item, index) => (
                          <Cell
                            key={item.name}
                            fill={
                              chartColors[
                                index % chartColors.length
                              ]
                            }
                          />
                        )
                      )}

                    </Pie>

                    <Tooltip />

                  </PieChart>

                </ResponsiveContainer>

              </div>

              <div className="grid grid-cols-2 gap-3">

                {roomChartData.map(
                  (item, index) => (
                    <div
                      key={item.name}
                      className="flex items-center gap-2"
                    >

                      <span
                        className="h-3 w-3 shrink-0 rounded-full"
                        style={{
                          backgroundColor:
                            chartColors[
                              index % chartColors.length
                            ]
                        }}
                      />

                      <span className="text-xs text-forest/70">
                        {item.name} ({item.value})
                      </span>

                    </div>
                  )
                )}

              </div>

            </>

          ) : (

            <div className="flex h-[300px] flex-col items-center justify-center text-center">

              <BedDouble
                size={45}
                className="mb-4 text-leaf"
              />

              <p className="text-sm text-forest/60">
                No rooms available for analytics.
              </p>

            </div>

          )}

        </div>

      </div>

      <div className="mt-8 rounded-2xl border border-forest/10 bg-white p-6 shadow-sm">

        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">

          <div>

            <h3 className="font-heading text-3xl font-semibold">
              Recent Bookings
            </h3>

            <p className="mt-2 text-xs text-forest/60">
              Latest customer reservations
            </p>

          </div>

          <Link
            to="/admin/bookings"
            className="flex items-center gap-2 text-sm font-semibold text-leaf"
          >

            View All Bookings

            <ArrowUpRight size={17} />

          </Link>

        </div>

        {recentBookings.length > 0 ? (

          <div className="overflow-x-auto">

            <table className="w-full min-w-[850px] text-left text-sm">

              <thead className="bg-ivory text-xs text-forest/65">

                <tr>

                  {[
                    "Booking ID",
                    "Guest",
                    "Room",
                    "Check-in",
                    "Amount",
                    "Status"
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="px-4 py-4 font-semibold"
                    >
                      {heading}
                    </th>
                  ))}

                </tr>

              </thead>

              <tbody className="divide-y divide-forest/10">

                {recentBookings.map((booking) => {
                  const status =
                    getBookingStatus(booking);

                  return (
                    <tr
                      key={booking.id}
                      className="hover:bg-ivory/50"
                    >

                      <td className="px-4 py-5 font-semibold text-leaf">

                        {booking.bookingCode}

                      </td>

                      <td className="px-4 py-5">

                        {booking.guest.firstName}{" "}
                        {booking.guest.lastName}

                      </td>

                      <td className="px-4 py-5">

                        {booking.roomName}

                      </td>

                      <td className="px-4 py-5">

                        {formatDate(booking.checkIn)}

                      </td>

                      <td className="px-4 py-5 font-semibold">

                        {formatCurrency(
                          booking.totalPrice
                        )}

                      </td>

                      <td className="px-4 py-5">

                        <span
                          className={`rounded-full px-3 py-2 text-xs font-semibold capitalize ${statusStyles[status]}`}
                        >

                          {status}

                        </span>

                      </td>

                    </tr>
                  );
                })}

              </tbody>

            </table>

          </div>

        ) : (

          <div className="rounded-xl border border-dashed border-forest/20 bg-ivory px-5 py-16 text-center">

            <CalendarDays
              size={50}
              strokeWidth={1.3}
              className="mx-auto mb-4 text-leaf"
            />

            <h4 className="font-heading text-3xl">
              No Bookings Yet
            </h4>

            <p className="mt-3 text-sm text-forest/60">
              Customer reservations will appear here
              after a booking is created.
            </p>

            <Link
              to="/rooms"
              className="mt-6 inline-flex rounded-lg bg-forest px-6 py-3 text-sm text-white"
            >

              Explore Rooms

            </Link>

          </div>

        )}

      </div>

      <p className="mt-8 text-center text-xs text-forest/50">

        Hillora Admin Dashboard · Sample booking data ·
        No actual payments processed

      </p>

    </div>
  );
}