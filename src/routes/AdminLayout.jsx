import { useState } from "react";

import Sidebar from "./Sidebar";
import Header from "./Header";
import CustomizePanel from "./CustomizePanel";
import PageContainer from "./PageContainer";

const AdminLayout = () => {
  const [customizeOpen, setCustomizeOpen] = useState(false);

  const [settings, setSettings] = useState({
    darkMode: false,
    fixedHeader: true,
    collapsed: false,
    sidebarMini: false,
    fixedFooter: false,
    smallText: false,
    navbar: "white",
    accent: "teal",
  });

  return (
    <div
      className={`flex h-screen overflow-hidden ${
        settings.darkMode
          ? "bg-gray-900 text-white"
          : "bg-[#F4F6F9] text-gray-800"
      }`}
    >
      {/* Sidebar */}
      <Sidebar
        collapsed={settings.collapsed || settings.sidebarMini}
      />



      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">

        {/* Header */}
        <div className={settings.fixedHeader ? "sticky top-0 z-40" : ""}>
          <Header
            onMenuClick={() =>
              setSettings((prev) => ({
                ...prev,
                collapsed: !prev.collapsed,
              }))
            }
            onCustomizeClick={() =>
              setCustomizeOpen((prev) => !prev)
            }
            navbar={settings.navbar}
          />
        </div>

        {/* Page Content */}
        <main
          className={`min-h-0 flex-1 overflow-y-auto p-4 md:p-6 ${
            settings.darkMode
              ? "bg-gray-900 text-white"
              : "bg-[#F4F6F9] text-gray-800"
          }`}
        >
          <PageContainer />
        </main>

        {/* Footer */}
        <footer
          className={`border-t px-4 py-3 text-sm ${
            settings.darkMode
              ? "border-gray-700 bg-gray-800 text-gray-300"
              : "border-gray-200 bg-white text-gray-500"
          }`}
        >
          <div className="flex flex-wrap justify-between gap-2">
            <p>
              Copyright © {new Date().getFullYear()}{" "}
              <span className="font-semibold text-blue-600">
                Nirmala Foundation
              </span>
              . All rights reserved.
            </p>

            <p>
              Powered By:{" "}
              <span className="text-blue-600">NET XPERIA</span>
            </p>
          </div>
        </footer>
      </div>

      {/* Customize Panel */}
      {customizeOpen && (
        <>
          {/* Outside click overlay */}
          <div
            className="fixed inset-0 z-40 bg-black/20"
            onClick={() => setCustomizeOpen(false)}
          />

          <CustomizePanel
            settings={settings}
            setSettings={setSettings}
            onClose={() => setCustomizeOpen(false)}
          />
        </>
      )}
    </div>
  );
};

export default AdminLayout;