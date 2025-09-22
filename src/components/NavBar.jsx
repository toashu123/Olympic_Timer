import React, { useState, useRef, useEffect } from "react";

const NavBar = () => {
  const [openKey, setOpenKey] = useState(null); // 'whenIs' | 'holidays' | null
  const menuRef = useRef(null);

  const toggle = (key) => setOpenKey((prev) => (prev === key ? null : key));

  // close on outside click (optional)
  useEffect(() => {
    const fn = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target))
        setOpenKey(null);
    };
    document.addEventListener("mousedown", fn);
    document.addEventListener("touchstart", fn);
    return () => {
      document.removeEventListener("mousedown", fn);
      document.removeEventListener("touchstart", fn);
    };
  }, []);

  const active = { color: "#aa1a00" };

  return (
    <header className="bg-gradient-to-b from-black to-black/12">
      <div
        className="mx-auto max-w-6xl flex items-center justify-between h-16 px-4"
        ref={menuRef}
      >
        <img
          src="https://days.to/Content/images/days-to-logo-small.svg"
          alt="Logo"
          className="h-8"
        />

        <nav className="hidden lg:flex items-center gap-6 text-white">
          {/* When Is */}
          <div className="relative inline-block">
            <button
              type="button"
              onClick={() => toggle("whenIs")}
              className="px-3 py-2 text-white bg-black/40 hover:bg-black/60 rounded"
              style={openKey === "whenIs" ? active : undefined}
            >
              When Is ▾
            </button>

            {openKey === "whenIs" && (
              <ul
                className="absolute left-0 mt-2 w-64 rounded bg-white text-black shadow z-50"
                role="menu"
              >
                <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                  <a href="https://days.to/when-is/lent">When Is Lent?</a>
                </li>
                <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                  <a href="https://days.to/when-is/easter">When Is Easter?</a>
                </li>
                <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                  <a href="https://days.to/when-is/fathers-day">
                    When Is Father's Day?
                  </a>
                </li>
                <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                  <a href="https://days.to/when-is/mothers-day">
                    When Is Mother's Day?
                  </a>
                </li>
                <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                  <a href="https://days.to/when-is/mothers-day-uk">
                    When Is Mother's Day in UK?
                  </a>
                </li>
              </ul>
            )}
          </div>

          {/* Holidays */}
          <div className="relative inline-block">
            <button
              type="button"
              onClick={() => toggle("holidays")}
              className="px-3 py-2 text-white bg-black/40 hover:bg-black/60 rounded"
              style={openKey === "holidays" ? active : undefined}
            >
              Holidays ▾
            </button>

            {openKey === "holidays" && (
              <ul
                className="absolute left-0 mt-2 w-64 rounded bg-white text-black shadow z-50"
                role="menu"
              >
                <li>
                  <a
                    className="block px-4 py-2 hover:bg-gray-100"
                    href="https://days.to/until/christmas"
                  >
                    Days until Christmas
                  </a>
                </li>
                <li>
                  <a
                    className="block px-4 py-2 hover:bg-gray-100"
                    href="https://days.to/until/new-years-day"
                  >
                    Days until New Years
                  </a>
                </li>
                <li>
                  <a
                    className="block px-4 py-2 hover:bg-gray-100"
                    href="https://days.to/until/easter"
                  >
                    Days until Easter
                  </a>
                </li>
                <li>
                  <a
                    className="block px-4 py-2 hover:bg-gray-100"
                    href="https://days.to/until/good-friday"
                  >
                    Days until Good Friday
                  </a>
                </li>
                <li>
                  <a
                    className="block px-4 py-2 hover:bg-gray-100"
                    href="https://days.to/until/halloween"
                  >
                    Days until Halloween
                  </a>
                </li>
              </ul>
            )}
          </div>

          <a href="#">Events</a>
          <a href="https://days.to/calendar/2025/9">Calendar</a>
          <a href="#">Help</a>

          <div className="flex items-center bg-white border border-gray-300 rounded-md overflow-hidden">
            <input
              className="px-3 py-1.5 text-sm text-gray-700 placeholder-gray-400 focus:outline-none"
              placeholder="Search Here"
            />
            <button className="px-3 py-1.5 text-sm text-gray-700 border-l border-gray-300">
              Search
            </button>
          </div>
        </nav>

        {/* Mobile button (separate from desktop dropdown state) */}
        <button
          className="lg:hidden text-white p-2"
          onClick={() => toggle(openKey === "mobile" ? null : "mobile")}
          aria-label="Toggle menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {openKey === "mobile" ? (
              <path
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile dropdown */}
      {openKey === "mobile" && (
        <div className="lg:hidden px-4 pb-4 space-y-2">
          <a className="block text-white">When Is</a>
          <a className="block text-white">Holidays</a>
          <a className="block text-white">Events</a>
          <a
            href="https://days.to/calendar/2025/9"
            className="block text-white"
          >
            Calendar
          </a>
          <a className="block text-white">Help</a>

          <div className="mt-2 flex items-center bg-white border border-gray-300 rounded-md overflow-hidden">
            <input
              className="flex-1 px-3 py-2 text-sm text-gray-700 placeholder-gray-400 focus:outline-none"
              placeholder="Search Here"
            />
            <button className="px-3 py-2 text-sm text-gray-700 border-l border-gray-300">
              Search
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default NavBar;
