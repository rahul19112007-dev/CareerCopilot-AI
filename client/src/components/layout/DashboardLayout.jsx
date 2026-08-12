import { useState } from "react";
import { Menu, X } from "lucide-react";

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

export default function DashboardLayout({
  children,
  fullWidth = false,
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div
      className="
        min-h-screen
        bg-slate-50
        dark:bg-slate-950
        text-slate-900
        dark:text-white
        transition-colors
        duration-300
      "
    >
      {/* =====================================================
          MOBILE MENU BUTTON
      ====================================================== */}

      <button
        type="button"
        aria-label="Open navigation menu"
        aria-expanded={sidebarOpen}
        onClick={() => setSidebarOpen(true)}
        className="
          lg:hidden
          fixed
          top-4
          left-4
          z-[80]
          w-11
          h-11
          rounded-xl
          bg-indigo-600
          text-white
          flex
          items-center
          justify-center
          shadow-lg
          hover:bg-indigo-700
          active:scale-95
          transition-all
        "
      >
        <Menu size={22} />
      </button>

      {/* =====================================================
          MOBILE OVERLAY
      ====================================================== */}

      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setSidebarOpen(false)}
          className="
            lg:hidden
            fixed
            inset-0
            z-[60]
            bg-black/50
            backdrop-blur-[2px]
            cursor-default
          "
        />
      )}

      {/* =====================================================
          SIDEBAR
      ====================================================== */}

      <div
        className={`
          fixed
          inset-y-0
          left-0
          z-[70]
          w-72
          transition-transform
          duration-300
          ease-in-out

          ${
            sidebarOpen
              ? "translate-x-0"
              : "-translate-x-full"
          }

          lg:translate-x-0
        `}
      >
        <Sidebar />

        {/* -----------------------------------------------
            MOBILE CLOSE BUTTON
        ------------------------------------------------ */}

        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setSidebarOpen(false)}
          className="
            lg:hidden
            absolute
            top-4
            right-4
            z-[90]
            w-10
            h-10
            rounded-xl
            bg-white
            dark:bg-slate-800
            text-slate-700
            dark:text-slate-200
            flex
            items-center
            justify-center
            shadow-md
            hover:bg-slate-100
            dark:hover:bg-slate-700
            transition-colors
          "
        >
          <X size={20} />
        </button>
      </div>

      {/* =====================================================
          MAIN APPLICATION AREA
      ====================================================== */}

      <div
        className="
          min-h-screen
          lg:ml-72
          flex
          flex-col
        "
      >
        {/* ===================================================
            NAVBAR
        ==================================================== */}

        <Navbar />

        {/* ===================================================
            PAGE CONTENT
        ==================================================== */}

        <main
          className="
            flex-1
            w-full
            px-5
            py-8
            sm:px-8
            lg:px-10
            overflow-x-hidden
          "
        >
          {fullWidth ? (
            children
          ) : (
            <div
              className="
                mx-auto
                w-full
                max-w-7xl
              "
            >
              {children}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}