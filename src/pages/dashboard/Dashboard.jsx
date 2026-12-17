
import { Link } from "react-router-dom";
import {
  Users,
  UserRound,
  HandCoins,
  Wallet,
  Building2,
  GraduationCap,
  MessageSquare,
  Award,
  CalendarDays,
  BriefcaseBusiness,
  ArrowRightCircle,
  Gift,
} from "lucide-react";

const Dashboard = () => {

  const topStats = [
    {
      title: "Deactive Members",
      value: "0",
      color: "bg-[#91400B]",
    },
    {
      title: "Deactive Campaigns",
      value: "4",
      color: "bg-[#84600F]",
    },
    {
      title: "Deactive Volunteers",
      value: "9",
      color: "bg-[#E9846F]",
    },
    {
      title: "Deactive Testimonials",
      value: "1",
      color: "bg-[#D77BBF]",
    },
    {
      title: "Pending Contact Requests",
      value: "7",
      color: "bg-[#7160C5]",
    },
  ];

  const dashboardCards = [
    {
      title: "Total Donation Amount Received",
      value: "₹ 17,000.00",
      icon: HandCoins,
      color: "bg-[#18A0AE]",
      text: "text-white",
      link: "/donations",
    },
    {
      title: "Total Donation Amount Failed",
      value: "₹ 6,499.00",
      icon: Wallet,
      color: "bg-[#DF3547]",
      text: "text-white",
      link: "/donations",
    },
    {
      title: "Total Beneficiary Registered",
      value: "6",
      icon: UserRound,
      color: "bg-[#28A745]",
      text: "text-white",
      link: "/beneficiary",
    },
    {
      title: "Total User Created",
      value: "15",
      icon: Users,
      color: "bg-[#FFBD08]",
      text: "text-slate-900",
      link: "/user-management",
    },
    {
      title: "Total CSR Company Registered",
      value: "1",
      icon: Building2,
      color: "bg-[#DF3547]",
      text: "text-white",
      link: "/csr-company",
    },
    {
      title: "Total Core Volunteer Created",
      value: "0",
      icon: Users,
      color: "bg-[#747F87]",
      text: "text-white",
      link: "/members",
    },
    {
      title: "Total Campaign Members",
      value: "8",
      icon: Users,
      color: "bg-[#DF3547]",
      text: "text-white",
      link: "/campaign-users",
    },
    {
      title: "Total General Members",
      value: "3",
      icon: UserRound,
      color: "bg-[#28A745]",
      text: "text-white",
      link: "/members",
    },
    {
      title: "Total Members",
      value: "1",
      icon: Users,
      color: "bg-[#747F87]",
      text: "text-white",
      link: "/members",
    },
    {
      title: "Total Internship Application",
      value: "2",
      icon: GraduationCap,
      color: "bg-[#FFBD08]",
      text: "text-slate-900",
      link: "/internship",
    },
    {
      title: "Total Confirm Internship Application",
      value: "1",
      icon: BriefcaseBusiness,
      color: "bg-[#747F87]",
      text: "text-white",
      link: "/internship",
    },
    {
      title: "Total Complete Internship",
      value: "4",
      icon: Award,
      color: "bg-[#087CF0]",
      text: "text-white",
      link: "/internship",
    },
    {
      title: "Total Testimonials",
      value: "12",
      icon: MessageSquare,
      color: "bg-[#18A0AE]",
      text: "text-white",
      link: "/testimonials",
    },
    {
      title: "Total Birthday Wishes",
      value: "5",
      icon: Gift,
      color: "bg-[#28A745]",
      text: "text-white",
      link: "/birthday-wishes",
    },
    {
      title: "Total Certificates",
      value: "8",
      icon: Award,
      color: "bg-[#7160C5]",
      text: "text-white",
      link: "/certificates",
    },
    {
      title: "Total Contact Requests",
      value: "7",
      icon: Users,
      color: "bg-[#087CF0]",
      text: "text-white",
      link: "/contact-requests",
    },
  ];

  return (
    <div className="space-y-6">

      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl md:text-3xl font-semibold text-slate-800">
          Dashboard
        </h1>

        <div className="flex items-center gap-2 text-sm">
          <Link to="/dashboard" className="text-blue-600">
            Home
          </Link>
          <span className="text-slate-400">/</span>
          <span className="text-slate-500">Dashboard v1</span>
        </div>
      </div>

      {/* Top Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">

        {topStats.map((item, index) => (
          <div
            key={index}
            className={`${item.color} rounded-xl p-5 text-white
              min-h-[95px] shadow-sm`}
          >
            <p className="text-sm font-medium truncate">
              {item.title}
            </p>

            <h2 className="text-3xl font-bold mt-1">
              {item.value}
            </h2>
          </div>
        ))}

      </div>

      {/* Dashboard Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2
        xl:grid-cols-4 gap-4">

        {dashboardCards.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={index}
              className={`${item.color} ${item.text}
                rounded-md overflow-hidden shadow-sm
                min-h-[153px] flex flex-col justify-between`}
            >

              <div className="p-4 relative overflow-hidden">
                <Icon
                  size={66}
                  className="absolute right-4 top-5 opacity-15"
                />

                <h2 className="text-3xl font-bold relative z-10">
                  {item.value}
                </h2>

                <p className="text-sm font-medium mt-3 relative z-10">
                  {item.title}
                </p>
              </div>

              <Link
                to={item.link}
                className="bg-black/10 hover:bg-black/20
                  py-2.5 text-center text-sm font-medium
                  flex items-center justify-center gap-2 transition"
              >
                More info
                <ArrowRightCircle size={17} />
              </Link>

            </div>
          );
        })}

      </div>

      {/* Notice Board Shortcut */}
      <div className="bg-white border border-slate-200
        rounded-lg p-5 flex flex-wrap items-center
        justify-between gap-4 shadow-sm">

        <div>
          <h3 className="font-semibold text-slate-800">
            Notice Board
          </h3>

          <p className="text-sm text-slate-500 mt-1">
            Create and manage foundation notices.
          </p>
        </div>

        <Link
          to="/notice-board"
          className="bg-[#0CA99B] hover:bg-[#098F83]
            text-white px-5 py-2.5 rounded-lg text-sm
            font-medium transition"
        >
          Manage Notices
        </Link>

      </div>

    </div>
  );
};

export default Dashboard;
