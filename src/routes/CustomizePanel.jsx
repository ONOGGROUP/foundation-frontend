// src/components/layout/CustomizePanel.jsx

import { X } from "lucide-react";

const CustomizePanel = ({ settings, setSettings, onClose }) => {
  const update = (key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const CheckOption = ({ label, name }) => (
    <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-300">
      <input
        type="checkbox"
        checked={settings[name]}
        onChange={(e) => update(name, e.target.checked)}
        className="h-4 w-4 accent-blue-500"
      />
      {label}
    </label>
  );

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-[310px] overflow-y-auto bg-[#343a40] p-5 text-white shadow-2xl">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-lg font-semibold">Customize AdminLTE</h2>
        <button onClick={onClose}><X size={20} /></button>
      </div>

      <div className="space-y-5">
        <CheckOption label="Dark Mode" name="darkMode" />

        <div>
          <h3 className="mb-3 font-semibold">Header Options</h3>
          <div className="space-y-3">
            <CheckOption label="Fixed" name="fixedHeader" />
          </div>
        </div>

        <div>
          <h3 className="mb-3 font-semibold">Sidebar Options</h3>
          <div className="space-y-3">
            <CheckOption label="Collapsed" name="collapsed" />
            <CheckOption label="Sidebar Mini" name="sidebarMini" />
          </div>
        </div>

        {/* <div>
          <h3 className="mb-3 font-semibold">Footer Options</h3>
          <CheckOption label="Fixed" name="fixedFooter" />
        </div> */}

        <div>
          <h3 className="mb-3 font-semibold">Small Text Options</h3>
          <CheckOption label="Body" name="smallText" />
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold">
            Navbar Variants
          </label>
          <select
            value={settings.navbar}
            onChange={(e) => update("navbar", e.target.value)}
            className="w-full rounded border border-slate-500 bg-white p-2 text-slate-800"
          >
            <option value="white">White</option>
            <option value="dark">Dark</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold">
            Accent Color Variants
          </label>
          <select
            value={settings.accent}
            onChange={(e) => update("accent", e.target.value)}
            className="w-full rounded border border-slate-500 bg-white p-2 text-slate-800"
          >
            <option value="teal">Teal</option>
            <option value="blue">Blue</option>
            <option value="green">Green</option>
            <option value="purple">Purple</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default CustomizePanel;