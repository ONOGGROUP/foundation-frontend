// src/components/layout/Header.jsx

import { useState } from "react";
import {
   Settings, User, Maximize, Grid2X2,
  ChevronDown, Home, 
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const Header = ({ onMenuClick, onCustomizeClick, navbar }) => {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const navigate = useNavigate();

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const headerColor =
    navbar === "dark"
      ? "bg-slate-800 text-white"
      : "bg-white text-slate-700";

  return (
    <header className={`relative z-30 flex h-[60px] shrink-0 items-center justify-between border-b px-4 shadow-sm ${headerColor}`}>
      <div className="flex items-center gap-5">
        {/* <button onClick={onMenuClick} className="hover:text-teal-600">
          <Menu size={22} />
        </button> */}


        
        <span className="flex items-center gap-2 text-sm">
          <Home size={17} /> Home
        </span>
      </div>

      <div className="flex items-center gap-5">
        {/* Settings dropdown */}
        <div className="relative">
          <button
            onClick={() => {
              setSettingsOpen(!settingsOpen);
              setProfileOpen(false);
            }}
            className="flex items-center gap-1 hover:text-teal-600"
          >
            <Settings size={21} />
            <ChevronDown size={14} />
          </button>

          {settingsOpen && (
            <div className="absolute right-0 top-10 w-56 overflow-hidden rounded-md border bg-white py-2 text-sm text-slate-700 shadow-xl">
              {[
                "Company Profile Settings",
                "Mail Setting",
                "Payment Gateways",
              ].map((item) => (
                <button
                  key={item}
                  onClick={() => {
                    setSettingsOpen(false);
                    navigate("/admin/settings");
                  }}
                  className="block w-full px-4 py-3 text-left hover:bg-slate-100"
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Profile dropdown */}
        <div className="relative">
          <button
            onClick={() => {
              setProfileOpen(!profileOpen);
              setSettingsOpen(false);
            }}
            className="flex items-center gap-1 hover:text-teal-600"
          >
            <User size={21} />
            <ChevronDown size={14} />
          </button>

          {profileOpen && (
            <div className="absolute right-0 top-10 w-48 overflow-hidden rounded-md border bg-white py-2 text-sm text-slate-700 shadow-xl">
              <button
                onClick={() => navigate("/admin/change-password")}
                className="block w-full px-4 py-3 text-left hover:bg-slate-100"
              >
                Change Password
              </button>
              <button
                onClick={logout}
                className="block w-full px-4 py-3 text-left hover:bg-slate-100"
              >
                Logout
              </button>
            </div>
          )}
        </div>

        <button onClick={toggleFullscreen} title="Fullscreen">
          <Maximize size={20} />
        </button>

        <button onClick={onCustomizeClick} title="Customize Admin Panel">
          <Grid2X2 size={20} />
        </button>
      </div>
    </header>
  );
};

export default Header;