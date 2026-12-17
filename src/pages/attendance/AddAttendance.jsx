
import React, { useEffect, useState } from "react";

const initialEmployees = [
  { id: 1, name: "Garima Manral", employeeId: "NIR5674626", position: "Volunteer" },
  { id: 2, name: "Ritik Kumar", employeeId: "NIR5674770", position: "Volunteer" },
  { id: 3, name: "Suneel Kumar chandel", employeeId: "NIR6116031", position: "Volunteer" },
  { id: 4, name: "Garima Manral", employeeId: "NIR6116161", position: "Volunteer" },
  { id: 5, name: "Garima Manral", employeeId: "NIR6116658", position: "Volunteer" },
  { id: 6, name: "Garima Manral", employeeId: "NIR6116974", position: "Volunteer" },
  { id: 7, name: "Suneel Kumar chandel", employeeId: "NIR6117178", position: "Volunteer" },
  { id: 8, name: "Suneel Kumar chandel", employeeId: "NIR6117344", position: "Volunteer" },
  { id: 9, name: "Garima Manral", employeeId: "NIR6117558", position: "Volunteer" },
  { id: 10, name: "Amit chandel", employeeId: "NIR6118741", position: "Volunteer" },
  { id: 11, name: "Suneel Kumar chandel", employeeId: "NIR6119471", position: "Volunteer" },
  { id: 12, name: "Garima Manral", employeeId: "NIR6119649", position: "Volunteer" },
  { id: 13, name: "Garima Manral", employeeId: "NIR6120272", position: "Volunteer" },
  { id: 14, name: "Sajid", employeeId: "NIR6121641", position: "Volunteer" },
  { id: 15, name: "Rajkumar", employeeId: "NIR6122284", position: "Volunteer" },
];

const shifts = ["Morning", "Evening", "Night"];
const statuses = ["Present", "Absent", "Half Day", "Leave"];

const AddAttendance = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  const [employees, setEmployees] = useState(
    initialEmployees.map((employee) => ({
      ...employee,
      shift: "",
      status: "Present",
    }))
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const updateEmployee = (id, field, value) => {
    setEmployees((prev) =>
      prev.map((employee) =>
        employee.id === id
          ? { ...employee, [field]: value }
          : employee
      )
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const missingShift = employees.some((employee) => !employee.shift);

    if (missingShift) {
      alert("Please select shift for all employees.");
      return;
    }

    console.log("Attendance Data:", {
      attendanceDate: currentTime.toISOString(),
      employees,
    });

    alert("Attendance submitted successfully!");
  };

  const formattedDate = currentTime.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const formattedTime = currentTime.toLocaleTimeString("en-GB");

  return (
    <div className="min-h-screen bg-[#f4f6f9] p-4 md:p-6">
      {/* Page Header */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold text-gray-800">
          Attendance Department
        </h1>

        <div className="text-sm text-gray-500">
          <span className="text-blue-500">Home</span>
          <span className="mx-2">/</span>
          Add Attendance
        </div>
      </div>

      {/* Attendance Card */}
      <div className="rounded-md border border-gray-200 bg-white p-4 shadow-sm md:p-5">
        {/* Current Date & Time */}
        <div className="mb-8 mt-4 text-center">
          <h2 className="text-2xl font-semibold text-gray-800 md:text-3xl">
            {formattedDate}, {formattedTime}
          </h2>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Employee Attendance Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px] border-collapse">
              <thead>
                <tr className="bg-white">
                  {[
                    "Employee Name",
                    "Employee Id",
                    "Position",
                    "Shift",
                    "Attendance Status",
                  ].map((heading, index) => (
                    <th
                      key={heading}
                      className="border border-gray-300 px-3 py-4 text-left text-sm font-semibold text-gray-800"
                    >
                      {heading}
                      {index >= 3 && (
                        <span className="text-red-500"> *</span>
                      )}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {employees.map((employee) => (
                  <tr
                    key={employee.id}
                    className="odd:bg-[#f1f1f1] even:bg-white"
                  >
                    {/* Employee Name */}
                    <td className="border border-gray-300 p-3">
                      <input
                        type="text"
                        value={employee.name}
                        readOnly
                        className="w-full rounded border border-gray-300 bg-gray-200 px-3 py-2.5 text-sm text-gray-600"
                      />
                    </td>

                    {/* Employee ID */}
                    <td className="border border-gray-300 p-3">
                      <input
                        type="text"
                        value={employee.employeeId}
                        readOnly
                        className="w-full rounded border border-gray-300 bg-gray-200 px-3 py-2.5 text-sm text-gray-600"
                      />
                    </td>

                    {/* Position */}
                    <td className="border border-gray-300 p-3">
                      <input
                        type="text"
                        value={employee.position}
                        readOnly
                        className="w-full rounded border border-gray-300 bg-gray-200 px-3 py-2.5 text-sm text-gray-600"
                      />
                    </td>

                    {/* Shift */}
                    <td className="border border-gray-300 p-3">
                      <select
                        value={employee.shift}
                        onChange={(e) =>
                          updateEmployee(employee.id, "shift", e.target.value)
                        }
                        required
                        className="w-full rounded border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                      >
                        <option value="">Select Schedule</option>
                        {shifts.map((shift) => (
                          <option key={shift} value={shift}>
                            {shift}
                          </option>
                        ))}
                      </select>
                    </td>

                    {/* Attendance Status */}
                    <td className="border border-gray-300 p-3">
                      <select
                        value={employee.status}
                        onChange={(e) =>
                          updateEmployee(employee.id, "status", e.target.value)
                        }
                        className="w-full rounded border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                      >
                        {statuses.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Submit Button */}
          <div className="mt-5 flex justify-end">
            <button
              type="submit"
              className="rounded bg-blue-600 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddAttendance;
