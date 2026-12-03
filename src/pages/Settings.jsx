import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Bell,
  Mail,
  CalendarClock,
  Gift,
  MapPin,
  Save,
  ArrowLeft,
  Leaf,
  ShieldCheck,
  RotateCcw
} from "lucide-react";
import { toast } from "sonner";
import { useHotel } from "../context/HotelContext";

const defaultSettings = {
  emailNotifications: true,
  bookingReminders: true,
  promotionalEmails: false,
  preferredDestination: "Ooty"
};

const notificationOptions = [
  {
    name: "emailNotifications",
    title: "Email Notifications",
    description:
      "Receive reservation updates and important information.",
    Icon: Mail
  },
  {
    name: "bookingReminders",
    title: "Booking Reminders",
    description:
      "Receive reminders about your upcoming mountain stays.",
    Icon: CalendarClock
  },
  {
    name: "promotionalEmails",
    title: "Promotional Emails",
    description:
      "Discover special offers, experiences and resort updates.",
    Icon: Gift
  }
];

const destinations = [
  "Ooty",
  "Kodaikanal",
  "Munnar",
  "Coorg"
];

function Toggle({
  checked,
  onChange,
  label
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-label={label}
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative h-7 w-12 shrink-0 rounded-full transition ${
        checked ? "bg-leaf" : "bg-gray-300"
      }`}
    >

      <span
        className={`absolute left-1 top-1 h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
          checked
            ? "translate-x-5"
            : "translate-x-0"
        }`}
      />

    </button>
  );
}

export default function Settings() {
  const { settings, updateSettings } = useHotel();

  const [preferences, setPreferences] = useState({
    ...defaultSettings,
    ...settings
  });

  const hasChanges = Object.keys(defaultSettings).some(
    (key) =>
      preferences[key] !==
      (settings[key] ?? defaultSettings[key])
  );

  function updatePreference(name, value) {
    setPreferences((previous) => ({
      ...previous,
      [name]: value
    }));
  }

  function handleSave(event) {
    event.preventDefault();

    if (
      !destinations.includes(
        preferences.preferredDestination
      )
    ) {
      toast.error("Please select a valid destination.");
      return;
    }

    const result = updateSettings(preferences);

    if (!result.success) {
      toast.error(
        result.message || "Unable to save preferences."
      );
      return;
    }

    toast.success("Your preferences have been saved!");
  }

  function resetPreferences() {
    setPreferences({ ...defaultSettings });

    toast.info(
      "Default preferences selected. Save to apply changes."
    );
  }

  return (
    <section className="min-h-screen bg-ivory px-5 pb-24 pt-36 lg:px-12">

      <div className="mx-auto max-w-4xl">

        <Link
          to="/profile"
          className="mb-8 inline-flex items-center gap-2 text-sm text-leaf"
        >
          <ArrowLeft size={18} />
          Back to Profile
        </Link>

        <div className="mb-12 text-center">

          <div className="mb-4 flex items-center justify-center gap-3 text-leaf">

            <span className="h-px w-10 bg-leaf/50" />

            <Leaf size={19} />

            <span className="text-xs tracking-[3px]">
              PERSONALIZE YOUR EXPERIENCE
            </span>

            <span className="h-px w-10 bg-leaf/50" />

          </div>

          <h1 className="font-heading text-5xl font-medium text-forest md:text-7xl">
            Account Settings
          </h1>

          <p className="mt-4 text-sm text-forest/65">
            Make your Hillora experience truly yours.
          </p>

        </div>

        <form
          onSubmit={handleSave}
          className="space-y-7"
        >

          <div className="rounded-2xl border border-forest/10 bg-white p-6 shadow-sm md:p-9">

            <div className="mb-7 flex items-center gap-4">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-ivory text-leaf">

                <Bell size={25} />

              </div>

              <div>

                <h2 className="font-heading text-3xl font-semibold">
                  Notification Preferences
                </h2>

                <p className="mt-1 text-xs text-forest/60">
                  Manage your communication preferences.
                </p>

              </div>

            </div>

            <div className="divide-y divide-forest/10">

              {notificationOptions.map(
                ({
                  name,
                  title,
                  description,
                  Icon
                }) => (
                  <div
                    key={name}
                    className="flex items-center justify-between gap-5 py-6"
                  >

                    <div className="flex items-start gap-4">

                      <Icon
                        size={21}
                        className="mt-1 shrink-0 text-leaf"
                      />

                      <div>

                        <h3 className="text-sm font-semibold">
                          {title}
                        </h3>

                        <p className="mt-2 text-xs leading-6 text-forest/65">
                          {description}
                        </p>

                      </div>

                    </div>

                    <Toggle
                      checked={preferences[name]}
                      label={title}
                      onChange={(value) =>
                        updatePreference(name, value)
                      }
                    />

                  </div>
                )
              )}

            </div>

          </div>

          <div className="rounded-2xl border border-forest/10 bg-white p-6 shadow-sm md:p-9">

            <div className="mb-7 flex items-center gap-4">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-ivory text-leaf">

                <MapPin size={25} />

              </div>

              <div>

                <h2 className="font-heading text-3xl font-semibold">
                  Travel Preferences
                </h2>

                <p className="mt-1 text-xs text-forest/60">
                  Choose your favorite mountain destination.
                </p>

              </div>

            </div>

            <label
              htmlFor="preferredDestination"
              className="mb-3 block text-sm font-semibold"
            >
              Preferred Destination
            </label>

            <select
              id="preferredDestination"
              value={preferences.preferredDestination}
              onChange={(event) =>
                updatePreference(
                  "preferredDestination",
                  event.target.value
                )
              }
              className="w-full rounded-lg border border-forest/15 bg-ivory px-4 py-4 text-sm text-forest outline-none focus:border-leaf"
            >

              {destinations.map((destination) => (
                <option
                  key={destination}
                  value={destination}
                >
                  {destination}
                </option>
              ))}

            </select>

          </div>

          <div className="flex items-start gap-4 rounded-2xl border border-forest/10 bg-[#e7e9dd] p-6">

            <ShieldCheck
              size={27}
              className="shrink-0 text-leaf"
            />

            <div>

              <h3 className="font-heading text-2xl font-semibold">
                Demo Privacy Information
              </h3>

              <p className="mt-2 text-xs leading-7 text-forest/70">
                Preferences are saved in your browser's
                LocalStorage. This frontend demonstration
                does not send actual notifications or emails
                and does not provide secure account storage.
              </p>

            </div>

          </div>

          <div className="flex flex-wrap justify-end gap-4">

            <button
              type="button"
              onClick={resetPreferences}
              className="flex items-center gap-2 rounded-tl-3xl rounded-br-3xl border border-forest/20 px-6 py-4 text-sm font-semibold text-forest"
            >
              <RotateCcw size={17} />
              Restore Defaults
            </button>

            <button
              type="submit"
              disabled={!hasChanges}
              className="flex items-center gap-3 rounded-tl-3xl rounded-br-3xl bg-forest px-7 py-4 text-sm font-semibold text-white hover:bg-leaf disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Save size={18} />
              Save Preferences
            </button>

          </div>

        </form>

      </div>

    </section>
  );
}