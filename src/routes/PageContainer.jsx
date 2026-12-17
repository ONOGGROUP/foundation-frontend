
import { Routes, Route, Navigate } from "react-router-dom";

import Dashboard from "../pages/dashboard/Dashboard";
import NoticeBoard from "../pages/dashboard/NoticeBoard";

// Future Pages
import ReportsAnalytics from "../pages/reports/ReportsAnalytics";
import DonationReports from "../pages/reports/DonationReports";
import AdministrationExpenseReports from "../pages/reports/AdministrationExpenseReports";
import CampaignExpenseReports from "../pages/reports/CampaignExpenseReports";
import ProjectExpenseReports from "../pages/reports/ProjectExpenseReports";
import BeneficiaryExpenseReports from "../pages/reports/BeneficiaryExpenseReports";
import UserDepartment from "../pages/user-management/UserDepartment";
import UserRegistration from "../pages/user-management/UserRegistration";
import ViewUsers from "../pages/user-management/ViewUsers";
import UserAccessControl from "../pages/user-management/UserAccessControl";
import CampaignUsers from "../pages/campaign/CampaignUsers";
import CSRRegistration from "../pages/csr/CSRRegistration";
import CSRCompanies from "../pages/csr/CSRCompanies";
import ProjectCategory from "../pages/Projectcsr/ProjectCategory";
import ProductManagement from "../pages/Projectcsr/ProductManagement";
import ProjectRegistration from "../pages/Projectcsr/ProjectRegistration";
import AllProjects from "../pages/Projectcsr/AllProjects";
import BeneficiaryRegistration from "../pages/beneficiary/BeneficiaryRegistration";
import BeneficiariesList from "../pages/beneficiary/BeneficiariesList";
import ExportBeneficiaryData from "../pages/beneficiary/ExportBeneficiaryData";
import GenerateCertificate from "../pages/internship/GenerateCertificate";
import AddInternship from "../pages/internship/AddInternship";
import ApplicantInternships from "../pages/internship/ApplicantInternships";
import OngoingInternships from "../pages/internship/OngoingInternships";
import CompleteInternships from "../pages/internship/CompleteInternships";
import MemberCertificate from "../pages/certificates/MemberCertificate";
import UpcomingBirthday from "../pages/birthday/UpcomingBirthday";
import TodayBirthday from "../pages/birthday/TodayBirthday";
import DonorProfiles from "../pages/donation/DonorProfiles";
import AddDonation from "../pages/donation/AddDonation";
import DonationLog from "../pages/donation/DonationLog";
import DonationActivity from "../pages/donation/DonationActivity";
import ReceiptSetting from "../pages/donation/ReceiptSetting";
import DonationSubscription from "../pages/donation/DonationSubscription";
import DonationCauses from "../pages/donation/DonationCauses";
import TenBDDataExport from "../pages/donation/TenBDDataExport";

import Committees from "../pages/members/Committees";
import Designations from "../pages/members/Designations";
import MembershipTypes from "../pages/members/MembershipTypes";
import GeneralMembers from "../pages/members/GeneralMembers";
import MembershipApplications from "../pages/members/MembershipApplications";
import MembershipPayments from "../pages/members/MembershipPayments";
import AnnualFees from "../pages/members/AnnualFees";
import MemberDonationReport from "../pages/members/MemberDonationReport";
import OrganizationMembers from "../pages/members/OrganizationMembers";
import ExpenseCategory from "../pages/Expense/ExpenseCategory";
import AdministrationExpense from "../pages/Expense/AdministrationExpense";
import ViewAdministrationExpense from "../pages/Expense/ViewAdministrationExpense";
import CampaignExpense from "../pages/Expense/CampaignExpense";
import ViewCampaignExpense from "../pages/Expense/ViewCampaignExpense";
import ProjectExpenseOnBeneficiary from "../pages/Expense/ProjectExpenseOnBeneficiary";
import ProjectExpense from "../pages/Expense/ProjectExpense";
import AttendanceSchedule from "../pages/attendance/AttendanceSchedule";
import AddHoliday from "../pages/attendance/AddHoliday";
import AddAttendance from "../pages/attendance/AddAttendance";
import ViewAttendance from "../pages/attendance/ViewAttendance";
import AddSalary from "../pages/salary/AddSalary";
import ViewSalary from "../pages/salary/ViewSalary";











function PageContainer() {
  return (
    <Routes>

      {/* Dashboard */}
      <Route
        path="dashboard"
        element={<Dashboard />}
      />

      <Route
        path="notice-board"
        element={<NoticeBoard />}
      />

      {/* Reports */}
      <Route
        path="reports/analytics"
        element={<ReportsAnalytics />}
      />
 <Route
        path="donations"
        element={<DonationReports />}
      />
      <Route
        path="administration-expense"
        element={<AdministrationExpenseReports />}
      />

 <Route
        path="campaign-expense"
        element={<CampaignExpenseReports />}
      />

 <Route
        path="project-expense"
        element={<ProjectExpenseReports />}
      />
 <Route
        path="Beneficiary-expense"
        element={<BeneficiaryExpenseReports />}
      />
      
 <Route
        path="user-department"
        element={<UserDepartment />}
      />
<Route
  path="user-registration"
  element={<UserRegistration />}
/>
<Route
  path="viewUsers"
  element={<ViewUsers />}
/>
<Route
  path="user-access-control"
  element={<UserAccessControl />}
/>

<Route
  path="campaign-users"
  element={<CampaignUsers />}
/>


<Route
  path="csr-registration"
  element={<CSRRegistration/>}
/>
<Route
  path="csr-companies"
  element={<CSRCompanies />}
/>
<Route
  path="project-category"
  element={<ProjectCategory />}
/>
<Route
  path="add-product"
  element={<ProductManagement />}
/>
<Route
  path="ProjectRegistration"
  element={<ProjectRegistration />}
/>
<Route
  path="all-projects"
  element={<AllProjects />}
/>

<Route
  path="beneficiary/registration"
  element={<BeneficiaryRegistration />}
/>
<Route
  path="beneficiaries-list"
  element={<BeneficiariesList />}
/>
<Route
  path="export-beneficiary-data"
  element={<ExportBeneficiaryData />}
/>

<Route
  path="generate-certificate"
  element={<GenerateCertificate />}
/>
<Route
  path="add-internship"
  element={<AddInternship />}
/>
<Route
  path="applicantInternships"
  element={<ApplicantInternships/>}
/>
<Route
  path="internships/ongoing"
  element={<OngoingInternships/>}
/>
<Route
  path="internships/complete"
  element={<CompleteInternships/>}
/>
<Route
  path="member-certificates"
  element={<MemberCertificate/>}
/>
<Route
  path="upcoming-birthday"
  element={<UpcomingBirthday/>}
/>
<Route
  path="today-birthday"
  element={<TodayBirthday/>}
/>
<Route
  path="donor-profiles"
  element={<DonorProfiles />}
/>
<Route
  path="committees"
  element={<Committees />}
/>
<Route
  path="designations"
  element={<Designations />}
/>
<Route
  path="membership-types"
  element={<MembershipTypes />}
/>
<Route
  path="general-members"
  element={<GeneralMembers />}
/>
<Route
  path="membership-applications"
  element={<MembershipApplications />}
/>
<Route
  path="membership/payments"
  element={<MembershipPayments />}
/>
<Route
  path="annual-fees"
  element={<AnnualFees />}
/>
 <Route
  path="member-donation-report"
  element={<MemberDonationReport />}
/>
 <Route
  path="organization-members"
  element={<OrganizationMembers />}
/>
 <Route
  path="donation/add-donation"
  element={<AddDonation />}
/>
<Route
  path="donation/donation-log"
  element={<DonationLog />}
/>
<Route
  path="donation-activity"
  element={<DonationActivity />}
/>
<Route
  path="donation/receipt-setting"
  element={<ReceiptSetting />}
/>
<Route
  path="donation-subscription"
  element={<DonationSubscription />}
/>
<Route
  path="donation-causes"
  element={<DonationCauses />}
/>
<Route
  path="10-bd-data-export"
  element={<TenBDDataExport />}
/>
<Route
  path="expenses/categor"
  element={<ExpenseCategory />}
/>
<Route
  path="administrationexpense"
  element={<AdministrationExpense />}
/>
<Route
  path="expenses/view-administration"
  element={<ViewAdministrationExpense />}
/>
<Route
  path="expenses/campaign/add"
  element={<CampaignExpense />}
/>
<Route
  path="expenses/campaign-programs"
  element={<ViewCampaignExpense />}
/>
<Route
  path="project-expense-on-beneficiary"
  element={<ProjectExpenseOnBeneficiary />}
/>
<Route
  path="projectExpens"
  element={<ProjectExpense />}
/>
<Route
  path="attendance/schedule"
  element={<AttendanceSchedule />}
/>
<Route
  path="add-holiday"
  element={<AddHoliday />}
/>
<Route
  path="add-attendance"
  element={<AddAttendance />}
/>
<Route
  path="view-attendance"
  element={<ViewAttendance />}
/>
<Route
  path="add-salary"
  element={<AddSalary  />}
/>
<Route
  path="salary/view"
  element={<ViewSalary  />}
/>










      {/* Default Route */}
      <Route
        path="*"
        element={<Navigate to="/admin/dashboard" replace />}
      />

    </Routes>
  );
}

export default PageContainer;
