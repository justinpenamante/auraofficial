import { useState, useEffect, useRef } from "react";

import {
  Bell,
  ChevronDown,
  User,
  Settings,
  LogOut,
  ClipboardList,
  Users,
  TriangleAlert,
  CheckCheck,
} from "lucide-react";

import { useLocation, useNavigate } from "react-router-dom";

import GlobalSearch from "./GlobalSearch";
import { useAuth } from "@/context/AuthContext";

interface HeaderProps {
  title?: string;
}

const pageTitles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/classes": "Classes & Sections",
  "/materials": "Learning Materials",
  "/assessments": "Assessments",
  "/checking": "Assessment Checking",
  "/attendance": "Attendance",
  "/gradebook": "Gradebook",
  "/ai-assistant": "AI Assistant",
  "/templates": "Instructional Templates",
  "/analytics": "Analytics",
  "/settings": "Settings",
};

const initialNotifications = [
  {
    id: 1,
    title: "New assessment submission",
    description:
      "Student 001 submitted Programming Quiz 1.",
    time: "5 minutes ago",
    icon: ClipboardList,
    color: "bg-violet-100 text-violet-600",
    path: "/checking",
    read: false,
  },
  {
    id: 2,
    title: "New student joined",
    description:
      "A student joined CS102 · Section B.",
    time: "30 minutes ago",
    icon: Users,
    color: "bg-blue-100 text-blue-600",
    path: "/classes",
    read: false,
  },
  {
    id: 3,
    title: "Attendance alert",
    description:
      "3 students require attendance monitoring.",
    time: "1 hour ago",
    icon: TriangleAlert,
    color: "bg-amber-100 text-amber-600",
    path: "/attendance",
    read: false,
  },
];

export default function Header({ title }: HeaderProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [activeDropdown, setActiveDropdown] =
    useState<"profile" | "notifications" | null>(null);

  const [notifications, setNotifications] =
    useState(initialNotifications);

  const profileRef = useRef<HTMLDivElement>(null);
  const notificationRef = useRef<HTMLDivElement>(null);

  const profileOpen = activeDropdown === "profile";

  const notificationOpen =
    activeDropdown === "notifications";

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  const currentPath = location.pathname;

  const pageTitle = currentPath.startsWith("/classes/")
    ? "Class Details"
    : pageTitles[currentPath] || title || "Dashboard";

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;

      const insideProfile =
        profileRef.current?.contains(target);

      const insideNotifications =
        notificationRef.current?.contains(target);

      if (!insideProfile && !insideNotifications) {
        setActiveDropdown(null);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (
        event.key === "Escape" ||
        (
          (event.ctrlKey || event.metaKey) &&
          event.key.toLowerCase() === "k"
        )
      ) {
        setActiveDropdown(null);
      }
    }

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    document.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );

      document.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, []);

  function openSettings() {
    setActiveDropdown(null);
    navigate("/settings");
  }

  function markAllAsRead() {
    setNotifications((previous) =>
      previous.map((notification) => ({
        ...notification,
        read: true,
      }))
    );
  }

  function openNotification(id: number, path: string) {
    setNotifications((previous) =>
      previous.map((notification) =>
        notification.id === id
          ? { ...notification, read: true }
          : notification
      )
    );

    setActiveDropdown(null);
    navigate(path);
  }

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-border bg-card px-6">

      {/* Page Title */}
      <div className="min-w-0">
        <h2 className="truncate text-lg font-semibold text-foreground">
          {pageTitle}
        </h2>
      </div>

      {/* Header Actions */}
      <div className="flex shrink-0 items-center gap-3 sm:gap-5">

        {/* Global Search */}
        <GlobalSearch />

        {/* Notifications */}
        <div
          ref={notificationRef}
          className="relative"
        >

          <button
            type="button"
            aria-label={`Notifications, ${unreadCount} unread`}
            aria-expanded={notificationOpen}
            aria-controls="notification-dropdown"
            onClick={() =>
              setActiveDropdown(
                notificationOpen
                  ? null
                  : "notifications"
              )
            }
            className={`relative rounded-lg p-2 transition-colors ${
              notificationOpen
                ? "bg-primary/10 text-primary"
                : "text-muted-foreground hover:bg-accent hover:text-primary"
            }`}
          >

            <Bell size={21} />

            {unreadCount > 0 && (
              <span className="absolute right-1 top-1 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground">
                {unreadCount}
              </span>
            )}

          </button>

          {/* Notification Dropdown */}
          {notificationOpen && (
            <div
              id="notification-dropdown"
              className="absolute right-0 top-full z-50 mt-3 w-90 max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-border bg-card shadow-xl"
            >

              {/* Dropdown Header */}
              <div className="border-b border-border p-4">

                <div className="flex items-center justify-between gap-3">

                  <h3 className="text-base font-semibold">
                    Notifications
                  </h3>

                  {unreadCount > 0 && (
                    <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                      {unreadCount} New
                    </span>
                  )}

                </div>

                <p className="mt-1 text-xs text-muted-foreground">
                  {unreadCount > 0
                    ? `You have ${unreadCount} unread notifications.`
                    : "You're all caught up!"}
                </p>

              </div>

              {/* Notification List */}
              <div className="max-h-100 divide-y divide-border overflow-y-auto">

                {notifications.map((notification) => {
                  const Icon = notification.icon;

                  return (
                    <button
                      key={notification.id}
                      type="button"
                      onClick={() =>
                        openNotification(
                          notification.id,
                          notification.path
                        )
                      }
                      className={`flex w-full items-start gap-3 p-4 text-left transition-colors hover:bg-muted ${
                        notification.read
                          ? "bg-card"
                          : "bg-primary/5"
                      }`}
                    >

                      {/* Notification Icon */}
                      <div
                        className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${notification.color}`}
                      >
                        <Icon size={19} />
                      </div>

                      {/* Notification Content */}
                      <div className="min-w-0 flex-1">

                        <p className="text-sm font-semibold">
                          {notification.title}
                        </p>

                        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                          {notification.description}
                        </p>

                        <p className="mt-2 text-xs text-muted-foreground">
                          {notification.time}
                        </p>

                      </div>

                      {/* Unread Indicator */}
                      {!notification.read && (
                        <span className="mt-2 size-2 shrink-0 rounded-full bg-primary" />
                      )}

                    </button>
                  );
                })}

                {/* Empty State */}
                {notifications.length === 0 && (
                  <div className="flex flex-col items-center px-6 py-10 text-center">

                    <div className="mb-3 flex size-14 items-center justify-center rounded-full bg-muted text-muted-foreground">
                      <Bell size={26} />
                    </div>

                    <p className="text-sm font-medium">
                      No notifications
                    </p>

                    <p className="mt-1 text-xs text-muted-foreground">
                      New updates will appear here.
                    </p>

                  </div>
                )}

              </div>

              {/* Notification Footer */}
              <div className="border-t border-border p-3">

                <button
                  type="button"
                  onClick={markAllAsRead}
                  disabled={unreadCount === 0}
                  className="flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-primary/10 disabled:cursor-default disabled:opacity-50"
                >
                  <CheckCheck size={18} />
                  Mark all as read
                </button>

              </div>

            </div>
          )}

        </div>

        {/* Divider */}
        <div className="h-8 w-px bg-border" />

        {/* User Profile */}
        <div
          className="relative"
          ref={profileRef}
        >

          <button
            type="button"
            aria-label="User profile"
            aria-expanded={profileOpen}
            aria-controls="profile-dropdown"
            onClick={() =>
              setActiveDropdown(
                profileOpen ? null : "profile"
              )
            }
            className="flex items-center gap-3 rounded-lg p-1 transition-colors hover:bg-accent"
          >

            <div className="flex size-9 items-center justify-center rounded-full bg-accent text-primary">
              <User size={20} />
            </div>

            <div className="hidden text-left sm:block">

              <p className="text-sm font-semibold text-foreground">
                {user ? `${user.firstName} ${user.lastName}` : "Teacher"}
              </p>

              <p className="text-xs text-muted-foreground">
                Faculty Member
              </p>

            </div>

            <ChevronDown
              size={16}
              className={`text-muted-foreground transition-transform ${
                profileOpen ? "rotate-180" : ""
              }`}
            />

          </button>

          {/* Profile Dropdown */}
          {profileOpen && (
            <div
              id="profile-dropdown"
              className="absolute right-0 top-full z-50 mt-3 w-64 overflow-hidden rounded-xl border border-border bg-card shadow-lg"
            >

              {/* Profile Information */}
              <div className="border-b border-border p-4">

                <div className="flex items-center gap-3">

                  <div className="flex size-11 items-center justify-center rounded-full bg-accent text-primary">
                    <User size={24} />
                  </div>

                  <div>

                    <p className="text-sm font-semibold">
                      Sample Teacher
                    </p>

                    <p className="text-xs text-muted-foreground">
                      Faculty Member
                    </p>

                  </div>

                </div>

                <p className="mt-3 text-xs text-muted-foreground">
                  {user?.email || ""}
                </p>

              </div>

              {/* Profile Navigation */}
              <div className="space-y-1 p-2">

                <button
                  type="button"
                  onClick={openSettings}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors hover:bg-accent hover:text-primary"
                >
                  <User size={17} />
                  My Profile
                </button>

                <button
                  type="button"
                  onClick={openSettings}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors hover:bg-accent hover:text-primary"
                >
                  <Settings size={17} />
                  Account Settings
                </button>

              </div>

              {/* Logout */}
              <div className="border-t border-border p-2">

                <button
                  type="button"
                  onClick={() => {
                    setActiveDropdown(null);
                    logout();
                    navigate("/login", { replace: true });
                  }}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-red-500 transition-colors hover:bg-red-500/10"
                >
                  <LogOut size={17} />
                  Logout
                </button>

              </div>

            </div>
          )}

        </div>

      </div>
    </header>
  );
}