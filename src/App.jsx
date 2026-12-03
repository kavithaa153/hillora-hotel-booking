import { Routes, Route } from "react-router-dom";
import MainLayout from "./components/layout/MainLayout";
import AdminLayout from "./components/layout/AdminLayout";

import Home from "./pages/Home";
import SearchResults from "./pages/SearchResults";
import Rooms from "./pages/Rooms";
import RoomDetails from "./pages/RoomDetails";
import Booking from "./pages/Booking";
import Confirmation from "./pages/Confirmation";
import MyBookings from "./pages/MyBookings";
import Dining from "./pages/Dining";
import Explore from "./pages/Explore";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";

import Dashboard from "./admin/Dashboard";
import ManageRooms from "./admin/ManageRooms";
import ManageBookings from "./admin/ManageBookings";

export default function App() {
  return (
    <Routes>

      <Route element={<MainLayout />}>

        <Route index element={<Home />} />

        <Route path="search" element={<SearchResults />} />

        <Route path="rooms" element={<Rooms />} />

        <Route path="rooms/:id" element={<RoomDetails />} />

        <Route path="booking/:id" element={<Booking />} />

        <Route
          path="confirmation/:id"
          element={<Confirmation />}
        />

        <Route path="bookings" element={<MyBookings />} />

        <Route path="dining" element={<Dining />} />

        <Route path="explore" element={<Explore />} />

        <Route path="profile" element={<Profile />} />

        <Route path="settings" element={<Settings />} />

      </Route>

      <Route path="admin" element={<AdminLayout />}>

        <Route index element={<Dashboard />} />

        <Route path="rooms" element={<ManageRooms />} />

        <Route path="bookings" element={<ManageBookings />} />

      </Route>

      <Route element={<MainLayout />}>

        <Route path="*" element={<NotFound />} />

      </Route>

    </Routes>
  );
}