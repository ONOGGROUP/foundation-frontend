
import { useMemo, useState } from "react";

const initialProjects = [
  {
    id: 1,
    title: "Women Empowerment",
    csr: "Netxperia",
    budget: "5000.00",
    startDate: "27-11-2026",
    endDate: "09-12-2026",
  },
];

export default function AllProjects() {
  const [projects] = useState(initialProjects);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [selectedProject, setSelectedProject] = useState(null);

  const pageSize = 5;

  const filteredProjects = useMemo(() => {
    return projects.filter((project) =>
      Object.values(project).some((value) =>
        String(value).toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [projects, search]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProjects.length / pageSize)
  );

  const currentProjects = filteredProjects.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  return (
    <div className="min-h-screen bg-[#f4f6f9] p-4 md:p-6">
      {/* Breadcrumb */}
      <div className="mb-8 flex items-center gap-2 text-sm">
        <span className="font-medium text-blue-600">Home</span>
        <span className="text-gray-400">/</span>
        <span className="text-gray-600">CSR</span>
        <span className="text-gray-400">/</span>
        <span className="text-gray-600">CSR All Projects</span>
      </div>

      {/* Table Card */}
      <div className="rounded-md border border-gray-200 bg-white p-4 shadow-sm">
        {/* Search */}
        <div className="mb-4 flex flex-col justify-end gap-3 sm:flex-row">
          <div className="flex items-center gap-2">
            <label className="text-sm text-gray-700">Search:</label>
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search projects..."
              className="w-full rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500 sm:w-48"
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] border-collapse text-left text-sm">
            <thead>
              <tr className="bg-gray-50 text-gray-800">
                {[
                  "S.N.",
                  "Project Title",
                  "CSR",
                  "Budget",
                  "Start Date",
                  "End Date",
                  "Actions",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="border border-gray-200 px-3 py-4 font-bold"
                  >
                    {heading}
                    <span className="ml-2 text-gray-400">↕</span>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {currentProjects.length > 0 ? (
                currentProjects.map((project, index) => (
                  <tr
                    key={project.id}
                    className="odd:bg-gray-100 hover:bg-blue-50"
                  >
                    <td className="border border-gray-200 px-3 py-5">
                      {(page - 1) * pageSize + index + 1}
                    </td>
                    <td className="border border-gray-200 px-3 py-5">
                      {project.title}
                    </td>
                    <td className="border border-gray-200 px-3 py-5">
                      {project.csr}
                    </td>
                    <td className="border border-gray-200 px-3 py-5">
                      {project.budget}
                    </td>
                    <td className="border border-gray-200 px-3 py-5">
                      {project.startDate}
                    </td>
                    <td className="border border-gray-200 px-3 py-5">
                      {project.endDate}
                    </td>
                    <td className="border border-gray-200 px-3 py-5">
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="7"
                    className="border border-gray-200 px-3 py-8 text-center text-gray-500"
                  >
                    No projects found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer and Pagination */}
        <div className="mt-4 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-gray-600">
            Showing {filteredProjects.length ? (page - 1) * pageSize + 1 : 0}
            {" "}to{" "}
            {Math.min(page * pageSize, filteredProjects.length)}
            {" "}of {filteredProjects.length} entries
          </p>

          <div className="flex items-center">
            <button
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
              className="rounded-l border px-4 py-2 text-sm disabled:cursor-not-allowed disabled:text-gray-400"
            >
              Previous
            </button>

            <span className="bg-blue-600 px-4 py-2 text-sm text-white">
              {page}
            </span>

            <button
              disabled={page >= totalPages}
              onClick={() => setPage(page + 1)}
              className="rounded-r border px-4 py-2 text-sm disabled:cursor-not-allowed disabled:text-gray-400"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* View Project Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-lg bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold">Project Details</h2>
              <button
                onClick={() => setSelectedProject(null)}
                className="text-2xl text-gray-500 hover:text-red-500"
              >
                ×
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <p><strong>Project Title:</strong> {selectedProject.title}</p>
              <p><strong>CSR Company:</strong> {selectedProject.csr}</p>
              <p><strong>Budget:</strong> {selectedProject.budget}</p>
              <p><strong>Start Date:</strong> {selectedProject.startDate}</p>
              <p><strong>End Date:</strong> {selectedProject.endDate}</p>
            </div>

            <button
              onClick={() => setSelectedProject(null)}
              className="mt-6 rounded bg-blue-600 px-5 py-2 text-white"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
