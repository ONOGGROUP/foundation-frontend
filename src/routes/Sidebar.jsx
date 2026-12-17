
import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";

import {
  LayoutDashboard,
  FileBarChart,
  Users,
  Building2,
  FolderKanban,
  UserRound,
  Award,
  Cake,
  HandCoins,
  Wallet,
  CalendarCheck,
  Banknote,
  MessageSquareQuote,
  Mail,
  LifeBuoy,
  PanelsTopLeft,
  Settings,
  ChevronDown,
  ChevronLeft,
  Circle,
  HeartHandshake,
} from "lucide-react";

const menuItems = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    children: [
      { title: "Dashboard v1", path: "/admin/dashboard" },
      { title: "Notice Board", path: "/admin/notice-board" },
    ],
  },
  {
    title: "Reports",
    icon: FileBarChart,
    children: [
      { title: "Reports Analytics", path: "/admin/reports/analytics" },
      { title: "Donation Reports", path: "/admin/donations" },
      { title: "Administration Exp Reports", path: "/admin/administration-expense" },
      { title: "Campaign Expense Reports", path: "/admin/campaign-expense" },
      { title: "Project Expense Reports", path: "/admin/project-expense" },
      { title: "Beneficiary Expense Reports", path: "/admin/Beneficiary-expense" },
    ],
  },
  {
    title: "User Management",
    icon: Users,
    children: [
      { title: "All Users", path: "/admin/user-department" },
      { title: "User Registration", path: "/admin/user-registration" },
      { title: "View Users", path: "/admin/viewUsers" },
      { title: "User Access Control", path: "/admin/user-access-control" },
    ],
  },
  {
    title: "Campaign Users",
    icon: Users,
    path: "/admin/campaign-users",
  },
  {
    title: "CSR Company",
    icon: Building2,
    children: [
      { title: "All Companies", path: "/admin/csr-registration" },
      { title: "Add Company", path: "/admin/csr-companies" },
    ],
  },
  {
    title: "CSR Projects",
    icon: FolderKanban,
    children: [
      { title: "Project Category", path: "/admin/project-category" },
      { title: "Add Project", path: "/admin/add-product" },
      { title: "Project Registration", path: "/admin/ProjectRegistration" },
      { title: "All Projects", path: "/admin/all-projects" },
    ],
  },
  {
    title: "Beneficiary Manage",
    icon: UserRound,
    children: [
      { title: "Beneficiary Registration", path: "/admin/beneficiary/registration" },
      { title: "Beneficiary List", path: "/admin/beneficiaries-list" },
      { title: "Export Beneficiary Data", path: "/admin/export-beneficiary-data" },
    ],
  },
  {
    title: "Internship Management",
    icon: UserRound,
    children: [
      { title: "Generate Certificate", path: "/admin/generate-certificate" },
      { title: "Add Internships", path: "/admin/add-internship" },
      { title: "Applicant Internships", path: "/admin/applicantInternships" },
      { title: "On Going Internships", path: "/admin/internships/ongoing" },
      { title: "Complete Internship", path: "/admin/internships/complete" },
      { title: "Certificate Verification", path: "/admin/certificate-verification" },
    ],
  },
  {
    title: "Certificates Management",
    icon: Award,
    children: [
      { title: "Member Certificates", path: "/admin/member-certificates" },
    ],
  },
  {
    title: "Birthday Wishes",
    icon: Cake,
    children: [
      { title: "Upcoming Birthday", path: "/admin/upcoming-birthday" },
      { title: "Today Birthday", path: "/admin/today-birthday" },
    ],
  },
  {
    title: "Donations Department",
    icon: HandCoins,
    children: [
      { title: "Donor Profile", path: "/admin/donor-profiles" },
        {
        title: "Donation Area",
        icon: Building2,
        children: [
          {
            title: "Add Donation",
            path: "/admin/donation/add-donation",
          },
          {
            title: "Donation log",
            path: "/admin/donation/donation-log",
          },
           {
            title: "Donation Activity",
            path: "/admin/donation-activity",
          },
          {
            title: "Receipt settings",
            path: "/admin/donation/receipt-setting",
          },
        ],
      },
      {
        title: "Donation Subcription",
        icon: FolderKanban,
        children: [
          {
            title: "All subscription",
            path: "/admin/donation-subscription",
          },
         
         
        ],
        
      },
       {
            title: "Donation  causes",
            path: "/admin/donation-causes",
          },
           {
            title: "10BD Data Export",
            path: "/admin/10-bd-data-export",
          },
    ],
  },
  {
    title: "Members Area",
    icon: UserRound,
    children: [
      { title: "Committees", path: "/admin/committees" },
      { title: "Designations", path: "/admin/designations" },
      { title: "Membership Types & Fees", path: "/admin/membership-types" },
      { title: "General Members", path: "/admin/general-members" },
      { title: "Membership Applications", path: "/admin/membership-applications" },
      { title: "Membership Payments", path: "/admin/membership/payments" },
      { title: "Executive Annual Fees", path: "/admin/annual-fees" },
      { title: "Member Donation Report", path: "/admin/member-donation-report" },
      { title: "Organization Members", path: "/admin/organization-members" },
    ],
  },

  // EXPENSES WITH NESTED DROPDOWNS
  {
    title: "Expenses",
    icon: Wallet,
    children: [

        {
            title: "Expense Categories",
            path: "/admin/expenses/categor",
          },

      {
        title: "Administration Expense",
        icon: Building2,
        children: [
          {
            title: "Add Expense",
            path: "/admin/administrationexpense",
          },
          {
            title: "View Expense",
            path: "/admin/expenses/view-administration",
          },
        ],
      },
      {
        title: "Campaign/Programs",
        icon: FolderKanban,
        children: [
          {
            title: "Add Programs",
            path: "/admin/expenses/campaign/add",
          },
          {
            title: "View Programs",
            path: "/admin/expenses/campaign-programs",
          },
        ],

      },
        {
            title: "Expense on Beneficiary",
            path: "/admin/project-expense-on-beneficiary",
          },
          {
            title: " Expense on Project",
            path: "/admin/projectExpens",
          },
    ],
  },

  {
    title: "Attendance Manage",
    icon: CalendarCheck,

      children: [
          {
            title: "Shift",
            path: "/admin/attendance/schedule",
          },
          {
            title: "Add Holiday",
            path: "/admin/add-holiday",
          },
           {
            title: "Add Attendance",
            path: "/admin/add-attendance",
          },
          {
            title: "View Attendance",
            path: "/admin/view-attendance",
          },
        ],
  },
  {
    title: "Salary",
    icon: Banknote,
      children: [
          {
            title: "Add Salary",
            path: "/admin/add-salary",
          },
          {
            title: "View Salary",
            path: "/admin/salary/view",
          },
        ],
  },
  {
    title: "Testimonials",
    icon: MessageSquareQuote,
    path: "/admin/testimonials",
  },
  {
    title: "Contact Requests",
    icon: Mail,
    path: "/admin/contact-requests",
  },
  {
    title: "Help Desk",
    icon: LifeBuoy,
     children: [
          {
            title: "Help Desk",
            path: "/admin/expenses/campaign/add",
          },
          {
            title: "Two setp verification",
            path: "/admin/expenses/campaign-programs",
          },
        ],
  },
  {
    title: "CMS",
    icon: PanelsTopLeft,
    children: [
      { title: "Pages", path: "/admin/cms/pages" },
      { title: "Banners", path: "/admin/cms/banners" },
      { title: "Content Management", path: "/admin/cms/content" },
    ],
  },
  {
    title: "Settings",
    icon: Settings,
    children: [
      { title: "General Settings", path: "/admin/settings/general" },
      { title: "Profile Settings", path: "/admin/settings/profile" },
    ],
  },
];

const Sidebar = () => {
  const location = useLocation();

  const [openMenus, setOpenMenus] = useState({});
  const [collapsed, setCollapsed] = useState(false);

  const toggleMenu = (title) => {
    setOpenMenus((prev) => ({
      ...prev,
      [title]: !prev[title],
    }));
  };

  // Automatically open parent menus for current page
  useEffect(() => {
    const findParents = (items, parents = []) => {
      for (const item of items) {
        if (item.path && location.pathname === item.path) {
          return parents;
        }

        if (item.children) {
          const result = findParents(item.children, [
            ...parents,
            item.title,
          ]);

          if (result) return result;
        }
      }

      return null;
    };

    const activeParents = findParents(menuItems);

    if (activeParents) {
      setOpenMenus((prev) => {
        const next = { ...prev };
        activeParents.forEach((title) => {
          next[title] = true;
        });
        return next;
      });
    }
  }, [location.pathname]);

  const renderMenuItem = (item, level = 0) => {
    const Icon = item.icon;
    const isOpen = !!openMenus[item.title];

    // Normal link
    if (!item.children) {
      return (
        <NavLink
          key={item.path}
          to={item.path}
          end
          title={collapsed ? item.title : ""}
          style={{ paddingLeft: `${20 + level * 18}px` }}
          className={({ isActive }) =>
            `flex items-center gap-3 pr-3 py-3 text-[13px]
            border-b border-slate-600/20 transition-all
            ${
              isActive
                ? "bg-[#0CA99B] text-white font-semibold"
                : "text-slate-300 hover:bg-[#293F50] hover:text-white"
            }`
          }
        >
          {Icon ? <Icon size={18} /> : <Circle size={12} />}
          {!collapsed && <span>{item.title}</span>}
        </NavLink>
      );
    }

    // Dropdown
    return (
      <div key={item.title}>
        <button
          type="button"
          onClick={() => toggleMenu(item.title)}
          title={collapsed ? item.title : ""}
          className={`w-full flex items-center gap-3 px-5 py-3
            text-sm font-medium border-l-[3px] transition-all
            ${
              isOpen
                ? "bg-[#0CA99B] text-white border-white"
                : "text-slate-300 border-transparent hover:bg-[#293F50] hover:text-white"
            }`}
        >
          {Icon && <Icon size={level === 0 ? 20 : 17} />}

          {!collapsed && (
            <>
              <span className="flex-1 text-left">{item.title}</span>
              {isOpen ? (
                <ChevronDown size={17} />
              ) : (
                <ChevronLeft size={17} />
              )}
            </>
          )}
        </button>

        {!collapsed && isOpen && (
          <div className="bg-[#172733]">
            {item.children.map((child) =>
              renderMenuItem(child, level + 1)
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <aside
      className={`h-screen bg-[#1C2D3B] text-white flex flex-col
        border-r border-slate-600/40 transition-all duration-300
        ${collapsed ? "w-[78px]" : "w-[270px]"} shrink-0`}
    >
      {/* Logo */}
      <div className="h-[78px] flex items-center px-5 gap-3 border-b border-slate-500/30 shrink-0">
        <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center shrink-0 overflow-hidden">
          <img
            src="/logos/logo.png"
            alt="Nirmala Foundation"
            className="w-full h-full object-contain"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
          <HeartHandshake size={25} className="text-[#176B50]" />
        </div>

        {!collapsed && (
          <div>
            <h2 className="text-[15px] font-bold whitespace-nowrap">
              Nirmala Foundation
            </h2>
            <p className="text-[10px] text-slate-400 tracking-widest">
              ADMIN PANEL
            </p>
          </div>
        )}
      </div>

      {/* Dashboard heading */}
      {!collapsed && (
        <div className="px-2 pt-4 pb-3 shrink-0">
          <div className="bg-[#0CA99B] rounded-xl px-3 py-2.5 text-sm font-bold">
            Admin Dashboard
          </div>
        </div>
      )}

      {/* Menu */}
      <nav className="flex-1 overflow-y-auto overflow-x-hidden py-1 sidebar-scrollbar">
        {menuItems.map((item) => renderMenuItem(item))}
      </nav>

      {/* Collapse */}
      <div className="border-t border-slate-500/30 p-3 shrink-0">
        <button
          type="button"
          onClick={() => setCollapsed((prev) => !prev)}
          className="w-full flex items-center justify-center gap-3
            text-slate-300 hover:text-white hover:bg-[#293F50]
            rounded-lg py-3 transition"
        >
          <ChevronLeft
            size={20}
            className={`transition-transform ${
              collapsed ? "rotate-180" : ""
            }`}
          />
          {!collapsed && (
            <span className="text-sm">Collapse Sidebar</span>
          )}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
