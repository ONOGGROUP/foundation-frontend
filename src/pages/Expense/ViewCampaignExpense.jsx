
import React, { useState } from "react";

const ViewCampaignExpense = () => {
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const [summary, setSummary] = useState({
    total: 0,
    today: 0,
    yesterday: 0,
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!fromDate || !toDate) {
      alert("Please select both dates");
      return;
    }

    if (fromDate > toDate) {
      alert("From Date cannot be greater than To Date");
      return;
    }

    // TODO: Fetch filtered campaign expenses from API
    console.log({ fromDate, toDate });
  };

  const cards = [
    {
      title: "Total Campaign/Program Expenses",
      amount: summary.total,
      color: "bg-cyan-600",
      footer: "More info",
      icon: "💵",
    },
    {
      title: "Today Campaign/Program Expenses",
      amount: summary.today,
      color: "bg-gray-500",
      footer: "More info",
      icon: "▦",
    },
    {
      title: "Yesterday Campaign/Program Expenses",
      amount: summary.yesterday,
      color: "bg-yellow-400",
      footer: "More info",
      icon: "▦",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f4f6fa] p-4 md:p-6">

      {/* Breadcrumb */}
      <div className="mb-6 flex flex-wrap items-center gap-2 text-sm">
        <span className="text-blue-500">Home</span>
        <span className="text-gray-400">/</span>
        <span className="font-medium text-gray-700">
          View Programs/Campaign Expense
        </span>
      </div>

      <div className="rounded-md border border-gray-200 bg-white p-4 md:p-6 shadow-sm">

        {/* Summary Cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">

          {cards.map((card, index) => (
            <div
              key={index}
              className={`${card.color} overflow-hidden rounded-md text-white shadow-sm`}
            >
              <div className="relative flex min-h-[120px] items-center justify-between p-4">
                <div>
                  <h2 className="text-3xl font-bold">
                    ₹ {Number(card.amount).toLocaleString("en-IN")}
                  </h2>

                  <p className="mt-3 text-sm font-medium">
                    {card.title}
                  </p>
                </div>

                <span className="text-6xl opacity-20">
                  {card.icon}
                </span>
              </div>

              <button
                type="button"
                className="w-full bg-black/10 py-2 text-center text-sm font-medium hover:bg-black/20"
              >
                {card.footer} ➜
              </button>
            </div>
          ))}

        </div>

        {/* Divider */}
        <div className="my-9 border-t border-gray-200" />

        {/* Date Filter */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col items-end justify-center gap-4 md:flex-row"
        >
          <div className="w-full md:max-w-xs">
            <label className="mb-2 block text-base font-semibold text-gray-800">
              From Date
            </label>

            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              className="w-full rounded-md border border-gray-300 px-3 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div className="w-full md:max-w-xs">
            <label className="mb-2 block text-base font-semibold text-gray-800">
              To Date
            </label>

            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              className="w-full rounded-md border border-gray-300 px-3 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-md border border-blue-500 px-5 py-2.5 font-medium text-blue-600 transition hover:bg-blue-600 hover:text-white md:w-auto"
          >
            Submit
          </button>
        </form>

      </div>
    </div>
  );
};

export default ViewCampaignExpense;
