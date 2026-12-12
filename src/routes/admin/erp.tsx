import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  CalendarCheck,
  CheckCircle2,
  Clock,
  Download,
  FileText,
  LogIn,
  LogOut,
  Plus,
  Search,
  Trash2,
  UserCheck,
  UserPlus,
  Users,
  X,
  XCircle,
} from "lucide-react";
import { API_CONFIG, API_ENDPOINTS, getFullUrl } from "@/config/api";
import { useApi } from "@/hooks/useApi";
import { useAuthFetch } from "@/hooks/useAuthFetch";
import {
  AttendanceStatus,
  deleteAttendanceRecord,
  deleteWorkReportRecord,
  exportToCsv,
  getCurrentTimeStr,
  getMergedAttendance,
  getMergedEmployees,
  getMergedWorkReports,
  getTodayDateStr,
  reviewWorkReportRecord,
  saveEmployeeRecord,
  submitWorkReportRecord,
  toggleEmployeeStatus,
  upsertAttendanceRecord,
  WorkLocation,
  WorkReportRecord,
  WorkReportStatus,
} from "@/lib/erpStore";

export const Route = createFileRoute("/admin/erp")({
  component: AdminErpPage,
});

type ErpTab = "attendance" | "reports" | "register" | "employees";

const workModules = [
  "Packages & Itineraries",
  "Bookings & Sales",
  "Visa Processing",
  "Flight & Hotel Desk",
  "Customer Support",
  "Admin & Accounts",
];

const attendanceStatuses: AttendanceStatus[] = [
  "Present",
  "Work From Home",
  "Late",
  "Half Day",
  "On Leave",
  "Absent",
];

const statusBadgeClass = (status: AttendanceStatus) => {
  switch (status) {
    case "Present":
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    case "Work From Home":
      return "bg-sky-50 text-sky-700 border-sky-200";
    case "Late":
      return "bg-amber-50 text-amber-700 border-amber-200";
    case "Half Day":
      return "bg-orange-50 text-orange-700 border-orange-200";
    case "On Leave":
      return "bg-violet-50 text-violet-700 border-violet-200";
    case "Absent":
      return "bg-rose-50 text-rose-700 border-rose-200";
  }
};

const reportStatusClass = (status: WorkReportStatus) => {
  switch (status) {
    case "Approved":
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    case "Needs Revision":
      return "bg-rose-50 text-rose-700 border-rose-200";
    default:
      return "bg-amber-50 text-amber-700 border-amber-200";
  }
};

function AdminErpPage() {
  const { data: usersApi } = useAuthFetch<any[]>(
    getFullUrl(API_ENDPOINTS.USERS.GET_ALL, API_CONFIG.BASE_URL),
  );
  const { data: attendanceApi, reload: reloadAttendance } = useApi<any[]>(
    API_ENDPOINTS.ERP.ATTENDANCE,
    { baseUrl: API_CONFIG.BASE_URL, skipAuth: true },
  );
  const { data: reportsApi, reload: reloadReports } = useApi<any[]>(
    API_ENDPOINTS.ERP.REPORTS,
    { baseUrl: API_CONFIG.BASE_URL, skipAuth: true },
  );

  const [tick, setTick] = useState(0);
  const [activeTab, setActiveTab] = useState<ErpTab>("attendance");
  const today = getTodayDateStr();

  const employees = useMemo(() => {
    void tick;
    return getMergedEmployees(Array.isArray(usersApi) ? usersApi : null);
  }, [usersApi, tick]);

  const attendanceList = useMemo(() => {
    void tick;
    return getMergedAttendance(
      Array.isArray(attendanceApi) ? attendanceApi : null,
    );
  }, [attendanceApi, tick]);

  const reportsList = useMemo(() => {
    void tick;
    return getMergedWorkReports(Array.isArray(reportsApi) ? reportsApi : null);
  }, [reportsApi, tick]);

  // Quick Clock-in state
  const [selectedEmpId, setSelectedEmpId] = useState<string>("");
  const activeEmployeeId = selectedEmpId || employees[0]?._id || "";
  const [workLocation, setWorkLocation] = useState<WorkLocation>("Office");
  const [shiftNote, setShiftNote] = useState("");

  // Filters
  const [reportFilterEmp, setReportFilterEmp] = useState("All");
  const [reportFilterStatus, setReportFilterStatus] = useState("All");
  const [reportSearch, setReportSearch] = useState("");
  const [registerMonth, setRegisterMonth] = useState(today.slice(0, 7));
  const [registerEmp, setRegisterEmp] = useState("All");

  // Modals
  const [showAttendanceModal, setShowAttendanceModal] = useState(false);
  const [attForm, setAttForm] = useState<{
    employeeId: string;
    date: string;
    checkInTime: string;
    checkOutTime: string;
    status: AttendanceStatus;
    workLocation: WorkLocation;
    notes: string;
  }>({
    employeeId: "",
    date: today,
    checkInTime: "09:30",
    checkOutTime: "18:00",
    status: "Present",
    workLocation: "Office",
    notes: "",
  });

  const [showReportModal, setShowReportModal] = useState(false);
  const [reportForm, setReportForm] = useState({
    employeeId: "",
    date: today,
    moduleWorked: workModules[0],
    taskSummary: "",
    deliverables: "",
    packagesHandled: 0,
    bookingsProcessed: 0,
    hoursSpent: 8,
  });

  const [reviewTarget, setReviewTarget] = useState<WorkReportRecord | null>(
    null,
  );
  const [reviewNote, setReviewNote] = useState("");

  const [showEmpModal, setShowEmpModal] = useState(false);
  const [empForm, setEmpForm] = useState({
    name: "",
    email: "",
    phone: "",
    department: "Packages & Itineraries",
    designation: "Travel Advisor",
    role: "employee",
    employeeCode: "",
  });

  const refreshAll = () => {
    setTick((t) => t + 1);
    reloadAttendance();
    reloadReports();
  };

  const todayAttendance = useMemo(
    () => attendanceList.filter((a) => a.date === today),
    [attendanceList, today],
  );

  const selectedTodayRecord = useMemo(
    () => todayAttendance.find((a) => a.employeeId === activeEmployeeId),
    [todayAttendance, activeEmployeeId],
  );

  const kpis = useMemo(() => {
    const activeStaff = employees.filter((e) => e.isActive).length;
    const presentToday = todayAttendance.filter((a) =>
      ["Present", "Work From Home", "Late", "Half Day"].includes(a.status),
    ).length;
    const totalHoursAll = attendanceList.reduce(
      (sum, a) => sum + (Number(a.totalHours) || 0),
      0,
    );
    const pendingReviews = reportsList.filter(
      (r) => r.status === "Submitted",
    ).length;

    return {
      activeStaff,
      totalStaff: employees.length,
      presentToday,
      totalHoursAll: Math.round(totalHoursAll * 10) / 10,
      totalReports: reportsList.length,
      pendingReviews,
    };
  }, [employees, todayAttendance, attendanceList, reportsList]);

  const handleClockIn = async () => {
    const emp = employees.find((e) => e._id === activeEmployeeId);
    if (!emp) return;
    const nowTime = getCurrentTimeStr();
    const isLate = nowTime > "10:15";
    await upsertAttendanceRecord({
      employeeId: emp._id,
      employeeName: emp.name,
      employeeEmail: emp.email,
      department: emp.department,
      date: today,
      checkInTime: nowTime,
      checkOutTime: "",
      status:
        workLocation === "Remote"
          ? "Work From Home"
          : isLate
            ? "Late"
            : "Present",
      workLocation,
      notes: shiftNote.trim(),
    });
    setShiftNote("");
    refreshAll();
  };

  const handleClockOut = async () => {
    if (!selectedTodayRecord) return;
    await upsertAttendanceRecord({
      ...selectedTodayRecord,
      checkOutTime: getCurrentTimeStr(),
    });
    refreshAll();
  };

  const handleSaveAttendanceModal = async (e: React.FormEvent) => {
    e.preventDefault();
    const targetId = attForm.employeeId || employees[0]?._id;
    const emp = employees.find((u) => u._id === targetId);
    if (!emp) return;

    await upsertAttendanceRecord({
      employeeId: emp._id,
      employeeName: emp.name,
      employeeEmail: emp.email,
      department: emp.department,
      date: attForm.date,
      checkInTime:
        attForm.status === "On Leave" || attForm.status === "Absent"
          ? ""
          : attForm.checkInTime,
      checkOutTime:
        attForm.status === "On Leave" || attForm.status === "Absent"
          ? ""
          : attForm.checkOutTime,
      status: attForm.status,
      workLocation: attForm.workLocation,
      notes: attForm.notes,
    });
    setShowAttendanceModal(false);
    refreshAll();
  };

  const handleSubmitReport = async (e: React.FormEvent) => {
    e.preventDefault();
    const targetId = reportForm.employeeId || employees[0]?._id;
    const emp = employees.find((u) => u._id === targetId);
    if (!emp || !reportForm.taskSummary.trim()) return;

    await submitWorkReportRecord({
      employeeId: emp._id,
      employeeName: emp.name,
      employeeEmail: emp.email,
      department: emp.department,
      date: reportForm.date,
      moduleWorked: reportForm.moduleWorked,
      taskSummary: reportForm.taskSummary.trim(),
      deliverables: reportForm.deliverables.trim(),
      packagesHandled: Number(reportForm.packagesHandled) || 0,
      bookingsProcessed: Number(reportForm.bookingsProcessed) || 0,
      hoursSpent: Number(reportForm.hoursSpent) || 0,
    });
    setReportForm({
      employeeId: "",
      date: today,
      moduleWorked: workModules[0],
      taskSummary: "",
      deliverables: "",
      packagesHandled: 0,
      bookingsProcessed: 0,
      hoursSpent: 8,
    });
    setShowReportModal(false);
    refreshAll();
  };

  const handleReviewAction = async (status: WorkReportStatus) => {
    if (!reviewTarget) return;
    await reviewWorkReportRecord(reviewTarget.id, status, reviewNote, "Admin");
    setReviewTarget(null);
    setReviewNote("");
    refreshAll();
  };

  const handleCreateEmployee = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!empForm.name.trim() || !empForm.email.trim()) return;
    await saveEmployeeRecord({
      ...empForm,
      employeeCode:
        empForm.employeeCode.trim() ||
        `NJ-${String(employees.length + 1).padStart(3, "0")}`,
      isActive: true,
    });
    setEmpForm({
      name: "",
      email: "",
      phone: "",
      department: "Packages & Itineraries",
      designation: "Travel Advisor",
      role: "employee",
      employeeCode: "",
    });
    setShowEmpModal(false);
    refreshAll();
  };

  const filteredReports = useMemo(() => {
    const q = reportSearch.trim().toLowerCase();
    return reportsList.filter((r) => {
      const mEmp =
        reportFilterEmp === "All" || r.employeeId === reportFilterEmp;
      const mStatus =
        reportFilterStatus === "All" || r.status === reportFilterStatus;
      const mSearch =
        !q ||
        r.employeeName.toLowerCase().includes(q) ||
        r.taskSummary.toLowerCase().includes(q) ||
        r.moduleWorked.toLowerCase().includes(q);
      return mEmp && mStatus && mSearch;
    });
  }, [reportsList, reportFilterEmp, reportFilterStatus, reportSearch]);

  const registerRecords = useMemo(() => {
    return attendanceList.filter((a) => {
      const mMonth = !registerMonth || a.date.startsWith(registerMonth);
      const mEmp = registerEmp === "All" || a.employeeId === registerEmp;
      return mMonth && mEmp;
    });
  }, [attendanceList, registerMonth, registerEmp]);

  const monthlySummaryByEmployee = useMemo(() => {
    return employees.map((emp) => {
      const empRows = registerRecords.filter((r) => r.employeeId === emp._id);
      const presentDays = empRows.filter((r) =>
        ["Present", "Work From Home", "Late"].includes(r.status),
      ).length;
      const halfDays = empRows.filter((r) => r.status === "Half Day").length;
      const leaveDays = empRows.filter((r) => r.status === "On Leave").length;
      const hours = empRows.reduce((s, r) => s + (Number(r.totalHours) || 0), 0);
      const reportCount = reportsList.filter(
        (rep) =>
          rep.employeeId === emp._id &&
          (!registerMonth || rep.date.startsWith(registerMonth)),
      ).length;

      return {
        employee: emp,
        presentDays,
        halfDays,
        leaveDays,
        totalHours: Math.round(hours * 10) / 10,
        reportCount,
      };
    });
  }, [employees, registerRecords, reportsList, registerMonth]);

  const inputClass =
    "w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500";

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-sky-50 text-sky-700 mb-2">
            <UserCheck size={13} />
            Employee ERP Module
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Staff Attendance &amp; Working Reports
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Track employee clock-in/out attendance, daily application work logs, manager approvals, and monthly ERP summaries.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => {
              setAttForm((prev) => ({
                ...prev,
                employeeId: activeEmployeeId,
                date: today,
              }));
              setShowAttendanceModal(true);
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 text-xs sm:text-sm font-semibold hover:bg-slate-50 cursor-pointer"
          >
            <CalendarCheck size={16} />
            Mark Attendance
          </button>

          <button
            type="button"
            onClick={() => {
              setReportForm((prev) => ({
                ...prev,
                employeeId: activeEmployeeId,
                date: today,
              }));
              setShowReportModal(true);
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-600 text-white text-xs sm:text-sm font-semibold hover:bg-sky-700 shadow-sm cursor-pointer"
          >
            <Plus size={16} />
            Submit Work Report
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Active Staff
            </span>
            <Users size={18} className="text-sky-600" />
          </div>
          <p className="mt-2 text-3xl font-bold text-slate-900">
            {kpis.activeStaff}
            <span className="text-sm font-normal text-slate-400">
              {" "}
              / {kpis.totalStaff}
            </span>
          </p>
          <p className="mt-1 text-xs text-slate-500">Employees in roster</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Present Today
            </span>
            <UserCheck size={18} className="text-emerald-600" />
          </div>
          <p className="mt-2 text-3xl font-bold text-emerald-600">
            {kpis.presentToday}
          </p>
          <p className="mt-1 text-xs text-slate-500">Date: {today}</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Logged Work Hours
            </span>
            <Clock size={18} className="text-violet-600" />
          </div>
          <p className="mt-2 text-3xl font-bold text-slate-900">
            {kpis.totalHoursAll}h
          </p>
          <p className="mt-1 text-xs text-slate-500">Across completed shifts</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Working Reports
            </span>
            <FileText size={18} className="text-amber-600" />
          </div>
          <p className="mt-2 text-3xl font-bold text-slate-900">
            {kpis.totalReports}
          </p>
          <p className="mt-1 text-xs text-amber-600 font-medium">
            {kpis.pendingReviews} awaiting review
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        {[
          { id: "attendance", label: "Today & Live Clock-In" },
          { id: "reports", label: "Daily Working Reports" },
          { id: "register", label: "Monthly Attendance Register" },
          { id: "employees", label: "Employee Directory" },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id as ErpTab)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer ${
              activeTab === tab.id
                ? "bg-slate-900 text-white"
                : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: Today & Live Attendance */}
      {activeTab === "attendance" && (
        <div className="space-y-6">
          {/* Quick Clock-In / Out Console */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="grid sm:grid-cols-3 gap-3 flex-1">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                    Select Employee
                  </label>
                  <select
                    value={activeEmployeeId}
                    onChange={(e) => setSelectedEmpId(e.target.value)}
                    className={inputClass}
                  >
                    {employees.map((emp) => (
                      <option key={emp._id} value={emp._id}>
                        {emp.name} ({emp.employeeCode})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                    Work Mode
                  </label>
                  <select
                    value={workLocation}
                    onChange={(e) =>
                      setWorkLocation(e.target.value as WorkLocation)
                    }
                    className={inputClass}
                  >
                    <option value="Office">Office</option>
                    <option value="Remote">Remote (WFH)</option>
                    <option value="Field">Field / Client Visit</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                    Shift Focus / Note
                  </label>
                  <input
                    type="text"
                    value={shiftNote}
                    onChange={(e) => setShiftNote(e.target.value)}
                    placeholder="e.g., Package updates & visa desk"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={handleClockIn}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 transition cursor-pointer"
                >
                  <LogIn size={16} />
                  {selectedTodayRecord?.checkInTime
                    ? `Checked In (${selectedTodayRecord.checkInTime})`
                    : "Clock In Now"}
                </button>

                <button
                  type="button"
                  disabled={!selectedTodayRecord?.checkInTime}
                  onClick={handleClockOut}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 disabled:opacity-40 transition cursor-pointer"
                >
                  <LogOut size={16} />
                  {selectedTodayRecord?.checkOutTime
                    ? `Checked Out (${selectedTodayRecord.checkOutTime})`
                    : "Clock Out"}
                </button>
              </div>
            </div>
          </div>

          {/* Today's Attendance Table */}
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between">
              <h2 className="font-bold text-slate-900">
                Today&apos;s Attendance Log ({today})
              </h2>
              <span className="text-xs font-medium text-slate-500">
                {todayAttendance.length} entries recorded
              </span>
            </div>

            <table className="min-w-full text-left text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <th className="p-4">Employee</th>
                  <th className="p-4">Department</th>
                  <th className="p-4">Work Mode</th>
                  <th className="p-4">Check In</th>
                  <th className="p-4">Check Out</th>
                  <th className="p-4">Hours</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {todayAttendance.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="p-8 text-center text-slate-500">
                      No attendance clocked in yet for today.
                    </td>
                  </tr>
                ) : (
                  todayAttendance.map((row) => (
                    <tr key={row.id} className="hover:bg-slate-50/80">
                      <td className="p-4">
                        <p className="font-semibold text-slate-900">
                          {row.employeeName}
                        </p>
                        {row.notes && (
                          <p className="text-xs text-slate-500">{row.notes}</p>
                        )}
                      </td>
                      <td className="p-4 text-slate-600">{row.department}</td>
                      <td className="p-4 text-slate-600">{row.workLocation}</td>
                      <td className="p-4 font-mono text-xs font-semibold">
                        {row.checkInTime || "—"}
                      </td>
                      <td className="p-4 font-mono text-xs font-semibold">
                        {row.checkOutTime || "Active"}
                      </td>
                      <td className="p-4 font-semibold text-slate-900">
                        {row.totalHours > 0 ? `${row.totalHours}h` : "In Shift"}
                      </td>
                      <td className="p-4">
                        <span
                          className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold border ${statusBadgeClass(
                            row.status,
                          )}`}
                        >
                          {row.status}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <div className="inline-flex items-center gap-2">
                          {!row.checkOutTime && row.checkInTime && (
                            <button
                              type="button"
                              onClick={async () => {
                                await upsertAttendanceRecord({
                                  ...row,
                                  checkOutTime: getCurrentTimeStr(),
                                });
                                refreshAll();
                              }}
                              className="px-2.5 py-1 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 cursor-pointer"
                            >
                              Clock Out
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={async () => {
                              await deleteAttendanceRecord(row.id);
                              refreshAll();
                            }}
                            className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:text-rose-600 cursor-pointer"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: Daily Working Reports */}
      {activeTab === "reports" && (
        <div className="space-y-5">
          {/* Filter Bar */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="grid sm:grid-cols-3 gap-3 flex-1">
              <div className="relative">
                <Search
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  value={reportSearch}
                  onChange={(e) => setReportSearch(e.target.value)}
                  placeholder="Search task, module, or employee..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-sm"
                />
              </div>

              <select
                value={reportFilterEmp}
                onChange={(e) => setReportFilterEmp(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-sm"
              >
                <option value="All">All Employees</option>
                {employees.map((e) => (
                  <option key={e._id} value={e._id}>
                    {e.name}
                  </option>
                ))}
              </select>

              <select
                value={reportFilterStatus}
                onChange={(e) => setReportFilterStatus(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-sm"
              >
                <option value="All">All Review Statuses</option>
                <option value="Submitted">Pending Review</option>
                <option value="Approved">Approved</option>
                <option value="Needs Revision">Needs Revision</option>
              </select>
            </div>

            <button
              type="button"
              onClick={() =>
                exportToCsv(
                  `njoy-working-reports-${today}.csv`,
                  filteredReports.map((r) => ({
                    Date: r.date,
                    Employee: r.employeeName,
                    Department: r.department,
                    Module: r.moduleWorked,
                    TaskSummary: r.taskSummary,
                    Deliverables: r.deliverables,
                    PackagesHandled: r.packagesHandled,
                    BookingsProcessed: r.bookingsProcessed,
                    HoursSpent: r.hoursSpent,
                    Status: r.status,
                    ReviewerNote: r.reviewerNote || "",
                  })),
                )
              }
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 text-xs font-semibold hover:bg-slate-100 cursor-pointer shrink-0"
            >
              <Download size={14} />
              Export CSV
            </button>
          </div>

          {/* Reports List */}
          <div className="space-y-4">
            {filteredReports.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-slate-500 text-sm">
                No working reports matched your filters.
              </div>
            ) : (
              filteredReports.map((report) => (
                <div
                  key={report.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span className="font-bold text-base text-slate-900">
                          {report.employeeName}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-600">
                          {report.department}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-sky-50 text-sky-700">
                          {report.moduleWorked}
                        </span>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${reportStatusClass(
                            report.status,
                          )}`}
                        >
                          {report.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500">
                        Work Date: {report.date} • {report.hoursSpent} hrs spent
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setReviewTarget(report);
                          setReviewNote(report.reviewerNote || "");
                        }}
                        className="px-3.5 py-1.5 rounded-xl bg-sky-600 text-white text-xs font-semibold hover:bg-sky-700 cursor-pointer"
                      >
                        Review Report
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          await deleteWorkReportRecord(report.id);
                          refreshAll();
                        }}
                        className="p-2 rounded-xl border border-slate-200 text-slate-500 hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>

                  <div className="rounded-xl bg-slate-50 border border-slate-100 p-4 space-y-2 text-sm">
                    <p className="text-slate-800">{report.taskSummary}</p>
                    {report.deliverables && (
                      <p className="text-xs text-slate-600">
                        <span className="font-semibold">Deliverables:</span>{" "}
                        {report.deliverables}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
                    <div className="flex flex-wrap gap-4">
                      <span>
                        Packages Handled:{" "}
                        <strong className="text-slate-900">
                          {report.packagesHandled}
                        </strong>
                      </span>
                      <span>
                        Bookings Processed:{" "}
                        <strong className="text-slate-900">
                          {report.bookingsProcessed}
                        </strong>
                      </span>
                    </div>

                    {report.reviewerNote && (
                      <span className="text-slate-600 italic">
                        Manager Note ({report.reviewedBy || "Admin"}): &ldquo;
                        {report.reviewerNote}&rdquo;
                      </span>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB 3: Monthly Attendance Register */}
      {activeTab === "register" && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-500 mr-2">
                  Month:
                </label>
                <input
                  type="month"
                  value={registerMonth}
                  onChange={(e) => setRegisterMonth(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-sm"
                />
              </div>

              <select
                value={registerEmp}
                onChange={(e) => setRegisterEmp(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-sm"
              >
                <option value="All">All Employees</option>
                {employees.map((e) => (
                  <option key={e._id} value={e._id}>
                    {e.name}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={() =>
                exportToCsv(
                  `njoy-attendance-${registerMonth}.csv`,
                  registerRecords.map((a) => ({
                    Date: a.date,
                    Employee: a.employeeName,
                    Department: a.department,
                    Status: a.status,
                    WorkLocation: a.workLocation,
                    CheckIn: a.checkInTime,
                    CheckOut: a.checkOutTime,
                    TotalHours: a.totalHours,
                    Notes: a.notes || "",
                  })),
                )
              }
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 cursor-pointer"
            >
              <Download size={14} />
              Export Attendance CSV
            </button>
          </div>

          {/* Employee Rollup Cards */}
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="p-5 border-b border-slate-100">
              <h2 className="font-bold text-slate-900">
                Monthly Employee ERP Summary ({registerMonth})
              </h2>
            </div>
            <table className="min-w-full text-left text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <th className="p-4">Employee</th>
                  <th className="p-4">Department</th>
                  <th className="p-4">Present / WFH</th>
                  <th className="p-4">Half Days</th>
                  <th className="p-4">Leave</th>
                  <th className="p-4">Total Hours</th>
                  <th className="p-4">Reports Submitted</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {monthlySummaryByEmployee.map((row) => (
                  <tr key={row.employee._id} className="hover:bg-slate-50/80">
                    <td className="p-4 font-semibold text-slate-900">
                      {row.employee.name}
                      <span className="block text-xs font-normal text-slate-500">
                        {row.employee.designation}
                      </span>
                    </td>
                    <td className="p-4 text-slate-600">
                      {row.employee.department}
                    </td>
                    <td className="p-4 font-bold text-emerald-600">
                      {row.presentDays}
                    </td>
                    <td className="p-4 text-amber-600 font-semibold">
                      {row.halfDays}
                    </td>
                    <td className="p-4 text-violet-600 font-semibold">
                      {row.leaveDays}
                    </td>
                    <td className="p-4 font-bold text-slate-900">
                      {row.totalHours}h
                    </td>
                    <td className="p-4 font-semibold text-sky-700">
                      {row.reportCount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Detailed Daily Records */}
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="p-5 border-b border-slate-100">
              <h2 className="font-bold text-slate-900">
                Detailed Daily Attendance Logs
              </h2>
            </div>
            <table className="min-w-full text-left text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <th className="p-4">Date</th>
                  <th className="p-4">Employee</th>
                  <th className="p-4">Mode</th>
                  <th className="p-4">Check In</th>
                  <th className="p-4">Check Out</th>
                  <th className="p-4">Hours</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {registerRecords.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-50/80">
                    <td className="p-4 font-mono text-xs">{r.date}</td>
                    <td className="p-4 font-semibold">{r.employeeName}</td>
                    <td className="p-4 text-slate-600">{r.workLocation}</td>
                    <td className="p-4 font-mono text-xs">
                      {r.checkInTime || "—"}
                    </td>
                    <td className="p-4 font-mono text-xs">
                      {r.checkOutTime || "—"}
                    </td>
                    <td className="p-4 font-semibold">{r.totalHours}h</td>
                    <td className="p-4">
                      <span
                        className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold border ${statusBadgeClass(
                          r.status,
                        )}`}
                      >
                        {r.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: Employee Directory */}
      {activeTab === "employees" && (
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">
              Employee Roster ({employees.length})
            </h2>
            <button
              type="button"
              onClick={() => setShowEmpModal(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-600 text-white text-xs sm:text-sm font-semibold hover:bg-sky-700 cursor-pointer"
            >
              <UserPlus size={16} />
              Add Employee
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {employees.map((emp) => {
              const empReports = reportsList.filter(
                (r) => r.employeeId === emp._id,
              ).length;
              const empDays = attendanceList.filter(
                (a) => a.employeeId === emp._id,
              ).length;

              return (
                <div
                  key={emp._id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col justify-between gap-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-full bg-sky-100 text-sky-700 font-bold flex items-center justify-center">
                        {emp.name.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900">{emp.name}</h3>
                        <p className="text-xs text-slate-500">
                          {emp.designation} • {emp.employeeCode}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                        emp.isActive
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-rose-50 text-rose-700"
                      }`}
                    >
                      {emp.isActive ? "Active" : "Inactive"}
                    </span>
                  </div>

                  <div className="text-xs text-slate-600 space-y-1">
                    <p>Department: {emp.department}</p>
                    <p>Email: {emp.email}</p>
                    {emp.phone && <p>Phone: {emp.phone}</p>}
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-slate-500">
                      {empDays} attendance • {empReports} reports
                    </span>
                    <button
                      type="button"
                      onClick={async () => {
                        await toggleEmployeeStatus(emp);
                        refreshAll();
                      }}
                      className="font-semibold text-sky-600 hover:underline cursor-pointer"
                    >
                      {emp.isActive ? "Deactivate" : "Activate"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Modal: Mark / Edit Attendance */}
      {showAttendanceModal && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowAttendanceModal(false)}
        >
          <form
            onSubmit={handleSaveAttendanceModal}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-lg font-bold text-slate-900">
                Mark / Update Attendance
              </h3>
              <button
                type="button"
                onClick={() => setShowAttendanceModal(false)}
                className="p-1.5 rounded-full hover:bg-slate-100 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Employee
              </label>
              <select
                value={attForm.employeeId || activeEmployeeId}
                onChange={(e) =>
                  setAttForm({ ...attForm, employeeId: e.target.value })
                }
                className={inputClass}
              >
                {employees.map((e) => (
                  <option key={e._id} value={e._id}>
                    {e.name} ({e.department})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Date
                </label>
                <input
                  type="date"
                  value={attForm.date}
                  onChange={(e) =>
                    setAttForm({ ...attForm, date: e.target.value })
                  }
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Status
                </label>
                <select
                  value={attForm.status}
                  onChange={(e) =>
                    setAttForm({
                      ...attForm,
                      status: e.target.value as AttendanceStatus,
                    })
                  }
                  className={inputClass}
                >
                  {attendanceStatuses.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Check In
                </label>
                <input
                  type="time"
                  value={attForm.checkInTime}
                  onChange={(e) =>
                    setAttForm({ ...attForm, checkInTime: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Check Out
                </label>
                <input
                  type="time"
                  value={attForm.checkOutTime}
                  onChange={(e) =>
                    setAttForm({ ...attForm, checkOutTime: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Mode
                </label>
                <select
                  value={attForm.workLocation}
                  onChange={(e) =>
                    setAttForm({
                      ...attForm,
                      workLocation: e.target.value as WorkLocation,
                    })
                  }
                  className={inputClass}
                >
                  <option value="Office">Office</option>
                  <option value="Remote">Remote</option>
                  <option value="Field">Field</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Notes
              </label>
              <input
                type="text"
                value={attForm.notes}
                onChange={(e) =>
                  setAttForm({ ...attForm, notes: e.target.value })
                }
                placeholder="Optional note..."
                className={inputClass}
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 cursor-pointer"
            >
              Save Attendance Record
            </button>
          </form>
        </div>
      )}

      {/* Modal: Submit Working Report */}
      {showReportModal && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowReportModal(false)}
        >
          <form
            onSubmit={handleSubmitReport}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-lg font-bold text-slate-900">
                Submit Employee Working Report
              </h3>
              <button
                type="button"
                onClick={() => setShowReportModal(false)}
                className="p-1.5 rounded-full hover:bg-slate-100 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Employee
                </label>
                <select
                  value={reportForm.employeeId || activeEmployeeId}
                  onChange={(e) =>
                    setReportForm({ ...reportForm, employeeId: e.target.value })
                  }
                  className={inputClass}
                >
                  {employees.map((e) => (
                    <option key={e._id} value={e._id}>
                      {e.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Work Date
                </label>
                <input
                  type="date"
                  value={reportForm.date}
                  onChange={(e) =>
                    setReportForm({ ...reportForm, date: e.target.value })
                  }
                  className={inputClass}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Application Module Worked On
              </label>
              <select
                value={reportForm.moduleWorked}
                onChange={(e) =>
                  setReportForm({ ...reportForm, moduleWorked: e.target.value })
                }
                className={inputClass}
              >
                {workModules.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Work Summary / Tasks Completed *
              </label>
              <textarea
                rows={3}
                required
                value={reportForm.taskSummary}
                onChange={(e) =>
                  setReportForm({ ...reportForm, taskSummary: e.target.value })
                }
                placeholder="Describe packages updated, customer inquiries handled, visa filings, or itineraries built..."
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Key Deliverables
              </label>
              <input
                type="text"
                value={reportForm.deliverables}
                onChange={(e) =>
                  setReportForm({ ...reportForm, deliverables: e.target.value })
                }
                placeholder="e.g., 3 quotes sent, 2 bookings confirmed"
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Packages Handled
                </label>
                <input
                  type="number"
                  min={0}
                  value={reportForm.packagesHandled}
                  onChange={(e) =>
                    setReportForm({
                      ...reportForm,
                      packagesHandled: Number(e.target.value),
                    })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Bookings Done
                </label>
                <input
                  type="number"
                  min={0}
                  value={reportForm.bookingsProcessed}
                  onChange={(e) =>
                    setReportForm({
                      ...reportForm,
                      bookingsProcessed: Number(e.target.value),
                    })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Hours Spent
                </label>
                <input
                  type="number"
                  min={0}
                  step={0.5}
                  value={reportForm.hoursSpent}
                  onChange={(e) =>
                    setReportForm({
                      ...reportForm,
                      hoursSpent: Number(e.target.value),
                    })
                  }
                  className={inputClass}
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 cursor-pointer"
            >
              Submit Daily Working Report
            </button>
          </form>
        </div>
      )}

      {/* Modal: Review Work Report */}
      {reviewTarget && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setReviewTarget(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Review Working Report
                </h3>
                <p className="text-xs text-slate-500">
                  {reviewTarget.employeeName} • {reviewTarget.date}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setReviewTarget(null)}
                className="p-1.5 rounded-full hover:bg-slate-100 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <p className="text-sm text-slate-700 bg-slate-50 p-3.5 rounded-xl border border-slate-100">
              {reviewTarget.taskSummary}
            </p>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Manager Feedback Note
              </label>
              <textarea
                rows={3}
                value={reviewNote}
                onChange={(e) => setReviewNote(e.target.value)}
                placeholder="Optional feedback for the employee..."
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => handleReviewAction("Needs Revision")}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 text-xs font-semibold hover:bg-rose-100 cursor-pointer"
              >
                <XCircle size={15} />
                Request Revision
              </button>
              <button
                type="button"
                onClick={() => handleReviewAction("Approved")}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 cursor-pointer"
              >
                <CheckCircle2 size={15} />
                Approve Report
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Add Employee */}
      {showEmpModal && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowEmpModal(false)}
        >
          <form
            onSubmit={handleCreateEmployee}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-lg font-bold text-slate-900">
                Add Employee to ERP
              </h3>
              <button
                type="button"
                onClick={() => setShowEmpModal(false)}
                className="p-1.5 rounded-full hover:bg-slate-100 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <input
              type="text"
              required
              placeholder="Full Name *"
              value={empForm.name}
              onChange={(e) => setEmpForm({ ...empForm, name: e.target.value })}
              className={inputClass}
            />
            <input
              type="email"
              required
              placeholder="Work Email *"
              value={empForm.email}
              onChange={(e) =>
                setEmpForm({ ...empForm, email: e.target.value })
              }
              className={inputClass}
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Employee Code (e.g. NJ-005)"
                value={empForm.employeeCode}
                onChange={(e) =>
                  setEmpForm({ ...empForm, employeeCode: e.target.value })
                }
                className={inputClass}
              />
              <input
                type="tel"
                placeholder="Phone"
                value={empForm.phone}
                onChange={(e) =>
                  setEmpForm({ ...empForm, phone: e.target.value })
                }
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <select
                value={empForm.department}
                onChange={(e) =>
                  setEmpForm({ ...empForm, department: e.target.value })
                }
                className={inputClass}
              >
                {workModules.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
              <select
                value={empForm.role}
                onChange={(e) =>
                  setEmpForm({ ...empForm, role: e.target.value })
                }
                className={inputClass}
              >
                <option value="employee">Employee</option>
                <option value="manager">Manager</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <input
              type="text"
              placeholder="Designation (e.g., Senior Tour Advisor)"
              value={empForm.designation}
              onChange={(e) =>
                setEmpForm({ ...empForm, designation: e.target.value })
              }
              className={inputClass}
            />

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 cursor-pointer"
            >
              Add Employee
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
