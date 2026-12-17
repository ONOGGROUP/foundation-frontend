
import React, { useState } from "react";
import {
  Wallet,
  Building2,
  ClipboardList,
  HandCoins,
  Users,
  Workflow,
  CalendarDays,
  Minus,
  X,
} from "lucide-react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";

// ---------------- MONTHS ----------------

const months = [
  "January", "February", "March", "April",
  "May", "June", "July", "August",
  "September", "October", "November", "December",
];

// ---------------- MAIN REPORT CARDS ----------------

const mainReports = [
  {
    title: "Total Donations",
    amount: "₹ 23,499.00",
    description: "50% Increase in Donations over the Last 30 Days",
    icon: Wallet,
    color: "bg-[#17A2B8]",
    textColor: "text-white",
  },
  {
    title: "Total Administration Expense",
    amount: "₹ 0.00",
    description: "50% Increase in Expenses over the Last 30 Days",
    icon: Building2,
    color: "bg-[#087CF0]",
    textColor: "text-white",
  },
  {
    title: "Total Campaign/Program Expense",
    amount: "₹ 0.00",
    description: "50% Increase in Program Expenses over the Last 30 Days",
    icon: ClipboardList,
    color: "bg-[#28A745]",
    textColor: "text-white",
  },
  {
    title: "Total CSR Fund Release",
    amount: "₹ 5,000.00",
    description: "50% Increase in CSR Fund Release over the Last 30 Days",
    icon: HandCoins,
    color: "bg-[#FFC107]",
    textColor: "text-slate-900",
  },
  {
    title: "CSR Fund Expense Over Beneficiary",
    amount: "₹ 0.00",
    description: "50% Increase in CSR Fund Spending on Beneficiary",
    icon: Users,
    color: "bg-[#6C757D]",
    textColor: "text-white",
  },
  {
    title: "CSR Fund Expense Over Project",
    amount: "₹ 0.00",
    description: "50% Increase in CSR Fund Spending on Project",
    icon: Workflow,
    color: "bg-[#17A2B8]",
    textColor: "text-white",
  },
];

// ---------------- TODAY EXPENSE CARDS ----------------

const todayExpenses = [
  {
    title: "Today Administration Expense",
    amount: "₹ 0.00",
  },
  {
    title: "Today Campaign/Programs Expense",
    amount: "₹ 0.00",
  },
  {
    title: "Today CSR Project Expense (Beneficiary)",
    amount: "₹ 0.00",
  },
  {
    title: "Today CSR Project Expense (Project)",
    amount: "₹ 0.00",
  },
  {
    title: "Profit Percentage over Donation (Month Wise)",
    amount: "2,149.90 Gain",
  },
  {
    title: "Expense Percentage (Month Wise)",
    amount: "0.00 No previous month data",
  },
];

// ---------------- CHART DATA ----------------

// Screenshot mein November ka CSR Fund Release ₹5,000 dikh raha hai.
const monthlyExpenseData = months.map((month) => ({
  month,
  csrRelease: month === "November" ? 5000 : 0,
  beneficiaryExpense: 0,
  projectExpense: 0,
}));

// Daily chart: actual daily values screenshot mein available nahi hain.
// API se actual data aane par is array ko replace karein.
const dailyExpenseData = Array.from({ length: 31 }, (_, index) => ({
  day: `${index + 1}`,
  expense: 0,
}));

// Donation Cart: illustrative distribution, not verified monthly amounts.
const donationCartData = [
  { name: "January", value: 0 },
  { name: "February", value: 0 },
  { name: "March", value: 0 },
  { name: "April", value: 0 },
  { name: "May", value: 0 },
  { name: "June", value: 0 },
  { name: "July", value: 0 },
  { name: "August", value: 0 },
  { name: "September", value: 0 },
  { name: "October", value: 0 },
  { name: "November", value: 1000 },
  { name: "December", value: 22499 },
];

const donationCartColors = [
  "#F36C5B", "#00A86B", "#F39C12", "#00BCD4",
  "#428BCA", "#D5D8DC", "#FF9800", "#EC407A",
  "#388E3C", "#FFCC00", "#00BCD4", "#9C27B0",
];

// Purpose categories 1-13. Values are illustrative placeholders.
const donationPurposeData = [
  { name: "1", value: 5 },
  { name: "2", value: 30 },
  { name: "3", value: 5 },
  { name: "4", value: 25 },
  { name: "6", value: 3 },
  { name: "7", value: 3 },
  { name: "8", value: 3 },
  { name: "9", value: 4 },
  { name: "10", value: 2 },
  { name: "12", value: 2 },
  { name: "13", value: 18 },
];

const purposeColors = [
  "#A9827D", "#A36B00", "#B832B9", "#2BEA49",
  "#DB12B7", "#31D51F", "#F4511E", "#D63365",
  "#9655A5", "#24B8E8", "#C7A5A9",
];

// Volunteer donation chart: illustrative zero-value data.
const volunteerDonationData = months.map((month) => ({
  month,
  leader1: 0,
  leader2: 0,
  leader3: 0,
  leader4: 0,
  leader5: 0,
  leader6: 0,
}));

const volunteerColors = [
  "#101F52", "#4D55D9", "#8B5A2B", "#367C79",
  "#00A82D", "#45AD24", "#10C98A", "#C2DDB4",
  "#00A6C7", "#6525C9", "#B9B2BF",
];

// Campaign / Administration expense data
const campaignExpenseData = months.map((month) => ({
  month,
  campaignExpense: 0,
  administrationExpense: 0,
}));

// ---------------- REUSABLE CHART PANEL ----------------

const ChartPanel = ({ title, color, children }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="bg-white rounded-md border border-slate-200 shadow-sm overflow-hidden min-w-0">

      <div
        className={`${color} text-white px-4 py-3 flex items-center justify-between gap-3`}
      >
        <h3 className="text-sm sm:text-base font-medium">
          {title}
        </h3>

        <div className="flex items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={() => setCollapsed(!collapsed)}
            className="hover:opacity-70"
            aria-label="Collapse chart"
          >
            <Minus size={19} />
          </button>

          <button
            type="button"
            onClick={() => setVisible(false)}
            className="hover:opacity-70"
            aria-label="Close chart"
          >
            <X size={19} />
          </button>
        </div>
      </div>

      {!collapsed && (
        <div className="p-3 sm:p-5">
          {children}
        </div>
      )}
    </div>
  );
};

// ---------------- MAIN COMPONENT ----------------

const ReportsAnalytics = () => {
  return (
    <div className="min-h-screen bg-[#F4F6F9]">

      <div className="p-3 sm:p-4 lg:p-5 space-y-7">

        {/* PAGE HEADING */}

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <h1 className="text-2xl sm:text-3xl text-slate-800">
            NGO Reports
          </h1>

          <div className="flex items-center gap-2 text-sm">
            <span className="text-blue-600">Home</span>
            <span className="text-slate-400">/</span>
            <span className="text-slate-700">NGO Reports</span>
          </div>
        </div>

        {/* MAIN REPORT CARDS */}

        <section>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {mainReports.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className={`${item.color} ${item.textColor} rounded-md shadow-md overflow-hidden`}
                >
                  <div className="flex items-center gap-4 p-4 sm:p-5 min-h-[128px]">
                    <div className="w-12 sm:w-14 shrink-0 flex justify-center">
                      <Icon size={34} strokeWidth={2.5} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="text-base font-medium truncate">
                        {item.title}
                      </h3>

                      <p className="font-bold mt-3">
                        {item.amount}
                      </p>

                      <div className="w-full h-[2px] bg-black/20 mt-3">
                        <div className="h-full w-1/2 bg-white" />
                      </div>

                      <p className="text-sm mt-3 truncate">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* TODAY EXPENSE AREA */}

        <section>
          <h2 className="text-xl text-slate-800 mb-3">
            Today Expense Area
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {todayExpenses.map((item, index) => (
              <div
                key={index}
                className="bg-white border border-slate-200 rounded-md shadow-sm p-2 flex items-center gap-3 min-w-0"
              >
                <div className="w-16 h-[68px] shrink-0 rounded-md bg-[#17A2B8] flex items-center justify-center text-white">
                  <CalendarDays size={34} />
                </div>

                <div className="min-w-0 flex-1 py-2">
                  <h3 className="text-sm sm:text-base text-slate-800 truncate">
                    {item.title}
                  </h3>

                  <p className="text-sm font-bold mt-3 truncate">
                    {item.amount}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* EXPENSE ANALYSIS */}

        <section className="space-y-4">
          <h2 className="text-xl text-slate-800">
            Expense Analysis on CSR Project
          </h2>

          {/* MONTHLY CSR EXPENSE */}

          <ChartPanel
            title="CSR Project Expense Report Monthly Wise"
            color="bg-[#28A745]"
          >
            <div className="w-full h-[260px] sm:h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={monthlyExpenseData}
                  margin={{ top: 15, right: 10, left: 0, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />

                  <XAxis
                    dataKey="month"
                    tick={{ fontSize: 11 }}
                    interval={0}
                  />

                  <YAxis
                    domain={[0, 5000]}
                    ticks={[0, 500, 1000, 1500, 2000, 2500, 3000, 3500, 4000, 4500, 5000]}
                    tick={{ fontSize: 11 }}
                  />

                  <Tooltip formatter={(value) => `₹ ${value}`} />

                  <Legend />

                  <Bar
                    dataKey="csrRelease"
                    name="CSR Fund Release"
                    fill="#FFA64D"
                  />

                  <Bar
                    dataKey="beneficiaryExpense"
                    name="Expenses on Beneficiary"
                    fill="#5299BD"
                  />

                  <Bar
                    dataKey="projectExpense"
                    name="Expense on Project"
                    fill="#00E600"
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </ChartPanel>

          {/* DAILY EXPENSE */}

          <ChartPanel
            title="Expense Report Daily wise"
            color="bg-[#087CF0]"
          >
            <div className="w-full h-[260px] sm:h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={dailyExpenseData}>
                  <CartesianGrid strokeDasharray="3 3" />

                  <XAxis
                    dataKey="day"
                    tick={{ fontSize: 10 }}
                  />

                  <YAxis
                    domain={[0, 1]}
                    tick={{ fontSize: 11 }}
                  />

                  <Tooltip />

                  <Line
                    type="monotone"
                    dataKey="expense"
                    name="Daily Expense"
                    stroke="#2196B5"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </ChartPanel>
        </section>

        {/* DONATION ANALYSIS */}

        <section className="grid grid-cols-1 xl:grid-cols-2 gap-4">

          {/* DONATION CART */}

          <ChartPanel
            title="Donation Cart"
            color="bg-[#DC3545]"
          >
            <div className="w-full h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={donationCartData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="55%"
                    outerRadius="65%"
                    label={false}
                  >
                    {donationCartData.map((item, index) => (
                      <Cell
                        key={item.name}
                        fill={donationCartColors[index]}
                      />
                    ))}
                  </Pie>

                  <Tooltip formatter={(value) => `₹ ${value}`} />
                  <Legend
                    verticalAlign="top"
                    height={55}
                    iconType="rect"
                    wrapperStyle={{ fontSize: "11px" }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </ChartPanel>

          {/* DONATION OVER PURPOSE */}

          <ChartPanel
            title="Donation Over Purpose"
            color="bg-[#17A2B8]"
          >
            <div className="w-full h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={donationPurposeData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="55%"
                    innerRadius="38%"
                    outerRadius="68%"
                    paddingAngle={1}
                  >
                    {donationPurposeData.map((item, index) => (
                      <Cell
                        key={item.name}
                        fill={purposeColors[index]}
                      />
                    ))}
                  </Pie>

                  <Tooltip />
                  <Legend
                    verticalAlign="top"
                    height={55}
                    iconType="rect"
                    wrapperStyle={{ fontSize: "11px" }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </ChartPanel>

        </section>

        {/* TEAM LEADER AND VOLUNTEER */}

        <section className="grid grid-cols-1 xl:grid-cols-2 gap-4">

          {/* TEAM LEADER DONATION */}

          <ChartPanel
            title="Most Team Leader Donation"
            color="bg-[#DC3545]"
          >
            <div className="w-full h-[300px] flex items-center justify-center">
              <p className="text-sm text-slate-400">
                No team leader donation data available
              </p>
            </div>
          </ChartPanel>

          {/* VOLUNTEER DONATION */}

          <ChartPanel
            title="Most Volunteer Donation"
            color="bg-[#28A745]"
          >
            <div className="w-full h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={volunteerDonationData}>
                  <CartesianGrid strokeDasharray="3 3" />

                  <XAxis
                    dataKey="month"
                    tick={{ fontSize: 10 }}
                    angle={-20}
                    textAnchor="end"
                    height={55}
                  />

                  <YAxis
                    domain={[0, 1]}
                    tick={{ fontSize: 11 }}
                  />

                  <Tooltip />
                  <Legend />

                  {volunteerColors.map((color, index) => (
                    <Line
                      key={index}
                      type="monotone"
                      dataKey={`leader${index + 1}`}
                      name={`Volunteer ${index + 1}`}
                      stroke={color}
                      strokeWidth={2}
                      dot={false}
                    />
                  ))}
                </LineChart>
              </ResponsiveContainer>
            </div>
          </ChartPanel>

        </section>

        {/* CAMPAIGN AND ADMINISTRATION EXPENSE */}

        <section>
          <ChartPanel
            title="General And Program / Campaign Expense"
            color="bg-[#17A2B8]"
          >
            <div className="w-full h-[280px] sm:h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={campaignExpenseData}>
                  <CartesianGrid strokeDasharray="3 3" />

                  <XAxis
                    dataKey="month"
                    tick={{ fontSize: 11 }}
                  />

                  <YAxis
                    domain={[0, 1]}
                    tick={{ fontSize: 11 }}
                  />

                  <Tooltip />

                  <Legend />

                  <Line
                    type="monotone"
                    dataKey="campaignExpense"
                    name="Campaign Expenses"
                    stroke="#5299BD"
                    strokeWidth={2}
                    dot={false}
                  />

                  <Line
                    type="monotone"
                    dataKey="administrationExpense"
                    name="Administration Expenses"
                    stroke="#D1D5DB"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </ChartPanel>
        </section>

        {/* FOOTER */}

        <footer className="border-t border-slate-200 pt-5 flex flex-col sm:flex-row justify-between gap-2 text-sm text-slate-500">
          <p>
            Copyright © 2026{" "}
            <span className="text-blue-600 font-semibold">
              Nirmala Foundation
            </span>
            . All rights reserved.
          </p>

          <p>
            Powered By:{" "}
            <span className="text-blue-600">NET XPERIA</span>
          </p>
        </footer>

      </div>
    </div>
  );
};

export default ReportsAnalytics;
