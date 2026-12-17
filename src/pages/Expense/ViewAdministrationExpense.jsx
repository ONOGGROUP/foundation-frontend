
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaMoneyBillWave,
  FaCalendarAlt,
  FaArrowCircleRight,
} from "react-icons/fa";

const ViewAdministrationExpense = () => {
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const [summary, setSummary] = useState({
    total: 0,
    today: 0,
    yesterday: 0,
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (fromDate && toDate && fromDate > toDate) {
      alert("From Date cannot be greater than To Date");
      return;
    }

    // TODO: Connect PostgreSQL API here.
    console.log({ fromDate, toDate });
  };

  const cards = [
    {
      title: "Total Administration Expenses",
      amount: summary.total,
      color: "bg-[#17a2b8]",
      footer: "bg-[#138496]",
      icon: <FaMoneyBillWave />,
      link: "#",
    },
    {
      title: "Today Administration Expenses",
      amount: summary.today,
      color: "bg-[#6c757d]",
      footer: "bg-[#5a6268]",
      icon: <FaCalendarAlt />,
      link: "#",
    },
    {
      title: "Yesterday Administration Expenses",
      amount: summary.yesterday,
      color: "bg-[#ffc107]",
      footer: "bg-[#e0a800]",
      icon: <FaCalendarAlt />,
      link: "#",
      dark: true,
    },
  ];

  return (
    <div className="min-h-screen bg-[#f4f6fa] p-4 md:p-6">

      {/* Breadcrumb */}
      <div className="mb-6 text-sm text-gray-500">
        <Link to="/admin/dashboard" className="text-blue-600">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="text-gray-700">
          View Administration Expense
        </span>
      </div>

      <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm md:p-6">

        {/* Summary Cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">

          {cards.map((card, index) => (
            <div
              key={index}
              className={`overflow-hidden rounded-md shadow-sm ${card.color} ${
                card.dark ? "text-gray-900" : "text-white"
              }`}
            >
              <div className="relative min-h-[120px] p-3">
                <h2 className="text-3xl font-bold">
                  ₹ {Number(card.amount).toLocaleString("en-IN")}
                </h2>

                <p className="mt-3 text-base font-medium">
                  {card.title}
                </p>

                <div className="absolute right-4 top-4 text-6xl opacity-20">
                  {card.icon}
                </div>
              </div>

              <Link
                to={card.link}
                className={`flex items-center justify-center gap-2 py-2 text-sm font-medium ${card.footer}`}
              >
                More info <FaArrowCircleRight />
              </Link>
            </div>
          ))}

        </div>

        {/* Date Filter */}
        <div className="my-8 border-t border-gray-200 pt-5">

          <form
            onSubmit={handleSubmit}
            className="flex flex-col items-end justify-center gap-4 md:flex-row"
          >

            <div className="w-full md:w-[315px]">
              <label className="mb-2 block text-sm font-bold text-gray-800">
                From Date
              </label>

              <input
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                className="h-[42px] w-full rounded-md border border-gray-300 px-3 outline-none focus:border-blue-500"
              />
            </div>

            <div className="w-full md:w-[315px]">
              <label className="mb-2 block text-sm font-bold text-gray-800">
                To Date
              </label>

              <input
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                min={fromDate || undefined}
                className="h-[42px] w-full rounded-md border border-gray-300 px-3 outline-none focus:border-blue-500"
              />
            </div>

            <button
              type="submit"
              className="h-[42px] rounded-md border border-blue-500 px-5 text-blue-600 transition hover:bg-blue-600 hover:text-white"
            >
              Submit
            </button>

          </form>
        </div>

      </div>
    </div>
  );
};

export default ViewAdministrationExpense;
