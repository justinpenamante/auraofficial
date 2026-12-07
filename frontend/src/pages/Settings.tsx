
import { useState } from "react";
import {
  User,
  Shield,
  Bell,
  Palette,
  Camera,
  Save,
  CheckCircle2,
  Lock,
} from "lucide-react";

const tabs = [
  { name: "My Profile", icon: User },
  { name: "Account & Security", icon: Shield },
  { name: "Notifications", icon: Bell },
  { name: "Preferences", icon: Palette },
];

const inputClass =
  "w-full rounded-lg border bg-muted/40 px-4 py-3 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/10";

const cardClass =
  "rounded-2xl border bg-card shadow-sm";

const initialProfile = {
  name: "Sample Teacher",
  email: "teacher@example.com",
  department: "Computer Science",
  position: "Faculty Member",
};

export default function Settings() {
  const [activeTab, setActiveTab] = useState("My Profile");
  const [profile, setProfile] = useState(initialProfile);
  const [savedProfile, setSavedProfile] = useState(initialProfile);
  const [photo, setPhoto] = useState("");
  const [message, setMessage] = useState("");

  const [notifications, setNotifications] = useState({
    submissions: true,
    deadlines: true,
    attendance: true,
    announcements: false,
  });

  const [preferences, setPreferences] = useState({
    language: "English",
    dateFormat: "MM/DD/YYYY",
    landingPage: "Dashboard",
  });

  function showMessage(text: string) {
    setMessage(text);
  }

  function changeTab(tab: string) {
    setActiveTab(tab);
    setMessage("");
  }

  const notificationOptions = [
    {
      key: "submissions" as const,
      title: "Student Submissions",
      description: "Receive alerts for new assessment submissions.",
    },
    {
      key: "deadlines" as const,
      title: "Assessment Deadlines",
      description: "Receive reminders about upcoming deadlines.",
    },
    {
      key: "attendance" as const,
      title: "Attendance Alerts",
      description: "Receive alerts for students requiring attention.",
    },
    {
      key: "announcements" as const,
      title: "System Announcements",
      description: "Receive workspace announcements and updates.",
    },
  ];

  return (
    <div className="space-y-6">

      {/* Page Heading */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Settings
        </h1>

        <p className="mt-1 text-muted-foreground">
          Manage your account and workspace preferences.
        </p>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[250px_minmax(0,1fr)]">

        {/* Settings Navigation */}
        <div className={`${cardClass} p-3`}>
          <p className="px-3 pb-3 pt-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Settings
          </p>

          <div className="space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.name}
                type="button"
                onClick={() => changeTab(tab.name)}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-medium transition-colors ${
                  activeTab === tab.name
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <tab.icon size={19} />
                {tab.name}
              </button>
            ))}
          </div>
        </div>

        {/* Settings Content */}
        <div className={cardClass}>

          {/* Profile */}
          {activeTab === "My Profile" && (
            <>
              <div className="border-b p-6">
                <h2 className="text-lg font-semibold">
                  Personal Information
                </h2>

                <p className="mt-1 text-sm text-muted-foreground">
                  Manage your teacher profile and personal details.
                </p>
              </div>

              <div className="space-y-6 p-6">

                {/* Profile Picture */}
                <div className="flex flex-wrap items-center gap-5">
                  <div className="flex size-24 items-center justify-center overflow-hidden rounded-full bg-primary/10 text-primary">
                    {photo ? (
                      <img
                        src={photo}
                        alt="Profile preview"
                        className="size-full object-cover"
                      />
                    ) : (
                      <User size={40} />
                    )}
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-semibold">
                      Profile Picture
                    </h3>

                    <p className="text-sm text-muted-foreground">
                      Personalize your teacher account.
                    </p>

                    <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium hover:bg-muted">
                      <Camera size={16} />
                      Change Photo

                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(event) => {
                          const file = event.target.files?.[0];

                          if (file) {
                            const reader = new FileReader();

                            reader.onload = () => {
                              setPhoto(String(reader.result));
                            };

                            reader.readAsDataURL(file);
                          }
                        }}
                      />
                    </label>
                  </div>
                </div>

                <div className="border-t" />

                {/* Profile Form */}
                <div className="grid gap-5 md:grid-cols-2">
                  {(
                    [
                      ["name", "Full Name"],
                      ["email", "Email Address"],
                      ["department", "Department"],
                      ["position", "Position"],
                    ] as const
                  ).map(([key, label]) => (
                    <div key={key} className="space-y-2">
                      <label
                        htmlFor={key}
                        className="text-sm font-medium"
                      >
                        {label}
                      </label>

                      <input
                        id={key}
                        type={key === "email" ? "email" : "text"}
                        value={profile[key]}
                        onChange={(event) =>
                          setProfile({
                            ...profile,
                            [key]: event.target.value,
                          })
                        }
                        className={inputClass}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-3 border-t p-6">
                <button
                  type="button"
                  onClick={() => {
                    setProfile(savedProfile);
                    setMessage("");
                  }}
                  className="rounded-lg border px-5 py-2.5 text-sm font-medium hover:bg-muted"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setSavedProfile({ ...profile });
                    showMessage("Profile preview updated.");
                  }}
                  className="flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90"
                >
                  <Save size={17} />
                  Save Changes
                </button>
              </div>
            </>
          )}

          {/* Account and Security */}
          {activeTab === "Account & Security" && (
            <>
              <div className="border-b p-6">
                <h2 className="text-lg font-semibold">
                  Account & Security
                </h2>

                <p className="mt-1 text-sm text-muted-foreground">
                  Manage your password and account security.
                </p>
              </div>

              <div className="space-y-5 p-6">
                <div className="flex items-center gap-3 rounded-xl border border-primary/20 bg-primary/5 p-4 text-primary">
                  <Lock size={22} />

                  <div>
                    <p className="text-sm font-medium">
                      Change Password
                    </p>

                    <p className="mt-1 text-xs">
                      Password management interface preview.
                    </p>
                  </div>
                </div>

                {[
                  "Current Password",
                  "New Password",
                  "Confirm New Password",
                ].map((label) => (
                  <div key={label} className="space-y-2">
                    <label
                      htmlFor={label}
                      className="text-sm font-medium"
                    >
                      {label}
                    </label>

                    <input
                      id={label}
                      type="password"
                      placeholder="Enter sample password"
                      autoComplete="off"
                      className={inputClass}
                    />
                  </div>
                ))}
              </div>

              <div className="flex justify-end border-t p-6">
                <button
                  type="button"
                  onClick={() =>
                    showMessage(
                      "Password interface preview only. No password was changed."
                    )
                  }
                  className="flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground"
                >
                  <Lock size={17} />
                  Update Password
                </button>
              </div>
            </>
          )}

          {/* Notifications */}
          {activeTab === "Notifications" && (
            <>
              <div className="border-b p-6">
                <h2 className="text-lg font-semibold">
                  Notification Preferences
                </h2>

                <p className="mt-1 text-sm text-muted-foreground">
                  Choose which workspace notifications you receive.
                </p>
              </div>

              <div className="divide-y px-6">
                {notificationOptions.map((option) => (
                  <div
                    key={option.key}
                    className="flex items-center justify-between gap-4 py-6"
                  >
                    <div>
                      <p className="font-medium">
                        {option.title}
                      </p>

                      <p className="mt-1 text-sm text-muted-foreground">
                        {option.description}
                      </p>
                    </div>

                    <button
                      type="button"
                      role="switch"
                      aria-label={option.title}
                      aria-checked={notifications[option.key]}
                      onClick={() =>
                        setNotifications({
                          ...notifications,
                          [option.key]:
                            !notifications[option.key],
                        })
                      }
                      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
                        notifications[option.key]
                          ? "bg-primary"
                          : "bg-slate-300"
                      }`}
                    >
                      <span
                        className={`absolute top-1 size-4 rounded-full bg-white transition-all ${
                          notifications[option.key]
                            ? "left-6"
                            : "left-1"
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex justify-end border-t p-6">
                <button
                  type="button"
                  onClick={() =>
                    showMessage("Notification preview updated.")
                  }
                  className="flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground"
                >
                  <Save size={17} />
                  Save Preferences
                </button>
              </div>
            </>
          )}

          {/* Workspace Preferences */}
          {activeTab === "Preferences" && (
            <>
              <div className="border-b p-6">
                <h2 className="text-lg font-semibold">
                  Workspace Preferences
                </h2>

                <p className="mt-1 text-sm text-muted-foreground">
                  Customize your AURA workspace experience.
                </p>
              </div>

              <div className="space-y-5 p-6">

                <div className="space-y-2">
                  <label
                    htmlFor="language"
                    className="text-sm font-medium"
                  >
                    Language
                  </label>

                  <select
                    id="language"
                    className={inputClass}
                    value={preferences.language}
                    onChange={(event) =>
                      setPreferences({
                        ...preferences,
                        language: event.target.value,
                      })
                    }
                  >
                    <option>English</option>
                    <option>Filipino</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="dateFormat"
                    className="text-sm font-medium"
                  >
                    Date Format
                  </label>

                  <select
                    id="dateFormat"
                    className={inputClass}
                    value={preferences.dateFormat}
                    onChange={(event) =>
                      setPreferences({
                        ...preferences,
                        dateFormat: event.target.value,
                      })
                    }
                  >
                    <option>MM/DD/YYYY</option>
                    <option>DD/MM/YYYY</option>
                    <option>YYYY-MM-DD</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="landingPage"
                    className="text-sm font-medium"
                  >
                    Default Landing Page
                  </label>

                  <select
                    id="landingPage"
                    className={inputClass}
                    value={preferences.landingPage}
                    onChange={(event) =>
                      setPreferences({
                        ...preferences,
                        landingPage: event.target.value,
                      })
                    }
                  >
                    <option>Dashboard</option>
                    <option>Classes & Sections</option>
                    <option>Learning Materials</option>
                    <option>Assessments</option>
                  </select>
                </div>

                <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 text-sm text-primary">
                  Workspace preferences are currently available
                  for interface preview only.
                </div>
              </div>

              <div className="flex justify-end border-t p-6">
                <button
                  type="button"
                  onClick={() =>
                    showMessage("Workspace preference preview updated.")
                  }
                  className="flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground"
                >
                  <Save size={17} />
                  Save Preferences
                </button>
              </div>
            </>
          )}

          {/* Feedback Message */}
          {message && (
            <div
              role="status"
              className="mx-6 mb-6 flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700"
            >
              <CheckCircle2 size={18} />
              {message}
            </div>
          )}
        </div>
      </div>

      {/* System Information */}
      <div className={`${cardClass} flex flex-wrap items-center justify-between gap-4 p-6`}>
        <div>
          <h3 className="font-semibold">About AURA</h3>

          <p className="mt-1 text-sm text-muted-foreground">
            Automated Unit-planning and Responsive Assessment
          </p>
        </div>

        <span className="rounded-full bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary">
          Development Preview
        </span>
      </div>
    </div>
  );
}
