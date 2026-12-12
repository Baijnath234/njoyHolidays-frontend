import { API_CONFIG, API_ENDPOINTS } from "@/config/api";

export type EmployeeRole = "admin" | "manager" | "employee" | "user";

export interface ErpEmployee {
  _id: string;
  employeeCode: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  department: string;
  designation: string;
  isActive: boolean;
  profileImage?: string;
}

export type AttendanceStatus =
  | "Present"
  | "Work From Home"
  | "Late"
  | "Half Day"
  | "On Leave"
  | "Absent";

export type WorkLocation = "Office" | "Remote" | "Field";

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  employeeEmail: string;
  department: string;
  date: string; // YYYY-MM-DD
  checkInTime: string;
  checkOutTime: string;
  totalHours: number;
  status: AttendanceStatus;
  workLocation: WorkLocation;
  notes?: string;
}

export type WorkReportStatus = "Submitted" | "Approved" | "Needs Revision";

export interface WorkReportRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  employeeEmail: string;
  department: string;
  date: string; // YYYY-MM-DD
  moduleWorked: string;
  taskSummary: string;
  deliverables: string;
  packagesHandled: number;
  bookingsProcessed: number;
  hoursSpent: number;
  status: WorkReportStatus;
  reviewerNote?: string;
  reviewedBy?: string;
  createdAt: string;
}

const EMPLOYEES_KEY = "njoyErpEmployees";
const ATTENDANCE_KEY = "njoyErpAttendance";
const REPORTS_KEY = "njoyErpWorkReports";

export const getTodayDateStr = () => {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
};

export const getCurrentTimeStr = () => {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, "0")}:${String(
    now.getMinutes(),
  ).padStart(2, "0")}`;
};

const getOffsetDateStr = (daysAgo: number) => {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(
    2,
    "0",
  )}-${String(d.getDate()).padStart(2, "0")}`;
};

export const calculateWorkedHours = (checkIn: string, checkOut: string) => {
  if (!checkIn || !checkOut) return 0;
  const [inH, inM] = checkIn.split(":").map(Number);
  const [outH, outM] = checkOut.split(":").map(Number);
  if ([inH, inM, outH, outM].some(Number.isNaN)) return 0;
  const diff = outH * 60 + outM - (inH * 60 + inM);
  return diff > 0 ? Math.round((diff / 60) * 100) / 100 : 0;
};

const defaultEmployees: ErpEmployee[] = [
  {
    _id: "emp-1",
    employeeCode: "NJ-001",
    name: "Ketul Patel",
    email: "ketul@njoyholidayz.com",
    phone: "+91 9334222448",
    role: "admin",
    department: "Management",
    designation: "Founder & Operations Lead",
    isActive: true,
  },
  {
    _id: "emp-2",
    employeeCode: "NJ-002",
    name: "Priya Sharma",
    email: "priya.sharma@njoyholidayz.com",
    phone: "+91 9876501122",
    role: "employee",
    department: "Packages & Itineraries",
    designation: "Senior Tour Planner",
    isActive: true,
  },
  {
    _id: "emp-3",
    employeeCode: "NJ-003",
    name: "Rahul Verma",
    email: "rahul.verma@njoyholidayz.com",
    phone: "+91 9835104433",
    role: "employee",
    department: "Visa & Flights",
    designation: "Visa & Ticketing Executive",
    isActive: true,
  },
  {
    _id: "emp-4",
    employeeCode: "NJ-004",
    name: "Ananya Das",
    email: "ananya.das@njoyholidayz.com",
    phone: "+91 9123407788",
    role: "employee",
    department: "Bookings & Support",
    designation: "Customer Relations Advisor",
    isActive: true,
  },
];

const getDefaultAttendance = (): AttendanceRecord[] => {
  const today = getTodayDateStr();
  const yesterday = getOffsetDateStr(1);
  return [
    {
      id: "att-1",
      employeeId: "emp-1",
      employeeName: "Ketul Patel",
      employeeEmail: "ketul@njoyholidayz.com",
      department: "Management",
      date: today,
      checkInTime: "09:30",
      checkOutTime: "",
      totalHours: 0,
      status: "Present",
      workLocation: "Office",
      notes: "Reviewing daily bookings and vendor rates",
    },
    {
      id: "att-2",
      employeeId: "emp-2",
      employeeName: "Priya Sharma",
      employeeEmail: "priya.sharma@njoyholidayz.com",
      department: "Packages & Itineraries",
      date: today,
      checkInTime: "09:45",
      checkOutTime: "",
      totalHours: 0,
      status: "Present",
      workLocation: "Office",
      notes: "Updating Kashmir & Bali seasonal itineraries",
    },
    {
      id: "att-3",
      employeeId: "emp-3",
      employeeName: "Rahul Verma",
      employeeEmail: "rahul.verma@njoyholidayz.com",
      department: "Visa & Flights",
      date: today,
      checkInTime: "10:05",
      checkOutTime: "",
      totalHours: 0,
      status: "Work From Home",
      workLocation: "Remote",
      notes: "Processing Dubai & Schengen visa filings",
    },
    {
      id: "att-4",
      employeeId: "emp-2",
      employeeName: "Priya Sharma",
      employeeEmail: "priya.sharma@njoyholidayz.com",
      department: "Packages & Itineraries",
      date: yesterday,
      checkInTime: "09:30",
      checkOutTime: "18:15",
      totalHours: 8.75,
      status: "Present",
      workLocation: "Office",
      notes: "Full shift",
    },
    {
      id: "att-5",
      employeeId: "emp-4",
      employeeName: "Ananya Das",
      employeeEmail: "ananya.das@njoyholidayz.com",
      department: "Bookings & Support",
      date: yesterday,
      checkInTime: "09:50",
      checkOutTime: "18:20",
      totalHours: 8.5,
      status: "Present",
      workLocation: "Office",
      notes: "Handled customer confirmations",
    },
  ];
};

const getDefaultWorkReports = (): WorkReportRecord[] => {
  const today = getTodayDateStr();
  const yesterday = getOffsetDateStr(1);
  return [
    {
      id: "rep-1",
      employeeId: "emp-2",
      employeeName: "Priya Sharma",
      employeeEmail: "priya.sharma@njoyholidayz.com",
      department: "Packages & Itineraries",
      date: today,
      moduleWorked: "Packages & Itineraries",
      taskSummary:
        "Updated 8-day Bali & 6-day Kashmir itineraries with revised hotel tiers and inclusions.",
      deliverables: "2 packages updated, PDF quotations verified",
      packagesHandled: 4,
      bookingsProcessed: 2,
      hoursSpent: 6.5,
      status: "Submitted",
      createdAt: new Date().toISOString(),
    },
    {
      id: "rep-2",
      employeeId: "emp-3",
      employeeName: "Rahul Verma",
      employeeEmail: "rahul.verma@njoyholidayz.com",
      department: "Visa & Flights",
      date: yesterday,
      moduleWorked: "Visa Processing",
      taskSummary:
        "Submitted 5 Dubai E-Visa applications and issued return flight quotes for Singapore family group.",
      deliverables: "5 visas filed, 3 flight PNRs locked",
      packagesHandled: 2,
      bookingsProcessed: 5,
      hoursSpent: 8,
      status: "Approved",
      reviewerNote: "All documents verified on time.",
      reviewedBy: "Ketul Patel",
      createdAt: new Date(Date.now() - 86400000).toISOString(),
    },
    {
      id: "rep-3",
      employeeId: "emp-4",
      employeeName: "Ananya Das",
      employeeEmail: "ananya.das@njoyholidayz.com",
      department: "Bookings & Support",
      date: yesterday,
      moduleWorked: "Bookings & Sales",
      taskSummary:
        "Followed up with 12 WhatsApp/web enquiries and confirmed Kerala Backwater houseboat booking.",
      deliverables: "12 enquiries followed up, 3 bookings confirmed",
      packagesHandled: 3,
      bookingsProcessed: 4,
      hoursSpent: 8.5,
      status: "Approved",
      reviewerNote: "Great turnaround on client callbacks.",
      reviewedBy: "Ketul Patel",
      createdAt: new Date(Date.now() - 86400000).toISOString(),
    },
  ];
};

const readStorage = <T,>(key: string, fallback: () => T): T => {
  if (typeof window === "undefined") return fallback();
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      const seed = fallback();
      window.localStorage.setItem(key, JSON.stringify(seed));
      return seed;
    }
    const parsed = JSON.parse(raw);
    return parsed as T;
  } catch {
    return fallback();
  }
};

const writeStorage = <T,>(key: string, value: T) => {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
};

export const getMergedEmployees = (apiUsers?: any[] | null): ErpEmployee[] => {
  const local = readStorage<ErpEmployee[]>(EMPLOYEES_KEY, () => defaultEmployees);
  const byEmail = new Map<string, ErpEmployee>();

  for (const emp of local) {
    byEmail.set(emp.email.toLowerCase(), emp);
  }

  if (Array.isArray(apiUsers)) {
    apiUsers.forEach((u, idx) => {
      const email = String(u.email || "").toLowerCase();
      if (!email) return;
      const existing = byEmail.get(email);
      byEmail.set(email, {
        _id: u._id || u.id || existing?._id || `api-u-${idx}`,
        employeeCode:
          u.employeeCode || existing?.employeeCode || `NJ-${String(idx + 10).padStart(3, "0")}`,
        name: u.name || existing?.name || "Staff Member",
        email,
        phone: u.phone || existing?.phone || "",
        role: u.role || existing?.role || "employee",
        department: u.department || existing?.department || "Operations",
        designation: u.designation || existing?.designation || "Travel Advisor",
        isActive: u.isActive !== undefined ? Boolean(u.isActive) : true,
        profileImage: u.profileImage || existing?.profileImage,
      });
    });
  }

  return Array.from(byEmail.values());
};

export const saveEmployeeRecord = async (
  employee: Omit<ErpEmployee, "_id"> & { _id?: string },
): Promise<ErpEmployee> => {
  const token =
    typeof window !== "undefined" ? window.localStorage.getItem("token") : null;
  let saved: ErpEmployee = {
    ...employee,
    _id: employee._id || `emp-${Date.now()}`,
  };

  try {
    const isEdit = Boolean(employee._id && !employee._id.startsWith("emp-"));
    const endpoint = isEdit
      ? API_ENDPOINTS.USERS.UPDATE.replace(":id", employee._id!)
      : API_ENDPOINTS.USERS.CREATE;
    const res = await fetch(`${API_CONFIG.BASE_URL}${endpoint}`, {
      method: isEdit ? "PUT" : "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(employee),
    });
    if (res.ok) {
      const apiUser = await res.json();
      saved = { ...saved, ...apiUser };
    }
  } catch {
    // Offline fallback
  }

  const existing = readStorage<ErpEmployee[]>(
    EMPLOYEES_KEY,
    () => defaultEmployees,
  );
  const next = [
    saved,
    ...existing.filter(
      (e) =>
        e._id !== saved._id &&
        e.email.toLowerCase() !== saved.email.toLowerCase(),
    ),
  ];
  writeStorage(EMPLOYEES_KEY, next);
  return saved;
};

export const toggleEmployeeStatus = async (
  employee: ErpEmployee,
): Promise<ErpEmployee> => {
  return saveEmployeeRecord({ ...employee, isActive: !employee.isActive });
};

export const getMergedAttendance = (
  apiRecords?: any[] | null,
): AttendanceRecord[] => {
  const local = readStorage<AttendanceRecord[]>(
    ATTENDANCE_KEY,
    getDefaultAttendance,
  );

  const byKey = new Map<string, AttendanceRecord>();
  if (Array.isArray(apiRecords)) {
    for (const r of apiRecords) {
      byKey.set(`${r.employeeId}::${r.date}`, r);
    }
  }
  for (const r of local) {
    byKey.set(`${r.employeeId}::${r.date}`, r);
  }

  return Array.from(byKey.values()).sort((a, b) =>
    b.date.localeCompare(a.date),
  );
};

export const upsertAttendanceRecord = async (
  record: Omit<AttendanceRecord, "id" | "totalHours"> & {
    id?: string;
    totalHours?: number;
  },
): Promise<AttendanceRecord> => {
  const token =
    typeof window !== "undefined" ? window.localStorage.getItem("token") : null;
  const computedHours =
    record.totalHours !== undefined && record.totalHours > 0
      ? record.totalHours
      : calculateWorkedHours(record.checkInTime, record.checkOutTime);

  let saved: AttendanceRecord = {
    ...record,
    id: record.id || `att-${record.employeeId}-${record.date}`,
    totalHours: computedHours,
  };

  try {
    const res = await fetch(
      `${API_CONFIG.BASE_URL}${API_ENDPOINTS.ERP.ATTENDANCE}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify(saved),
      },
    );
    if (res.ok) {
      const apiSaved = await res.json();
      saved = { ...saved, ...apiSaved };
    }
  } catch {
    // Offline fallback
  }

  const existing = readStorage<AttendanceRecord[]>(
    ATTENDANCE_KEY,
    getDefaultAttendance,
  );
  const next = [
    saved,
    ...existing.filter(
      (r) => !(r.employeeId === saved.employeeId && r.date === saved.date),
    ),
  ];
  writeStorage(ATTENDANCE_KEY, next);
  return saved;
};

export const deleteAttendanceRecord = async (id: string) => {
  const token =
    typeof window !== "undefined" ? window.localStorage.getItem("token") : null;
  try {
    await fetch(
      `${API_CONFIG.BASE_URL}${API_ENDPOINTS.ERP.ATTENDANCE_DELETE.replace(
        ":id",
        id,
      )}`,
      {
        method: "DELETE",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      },
    );
  } catch {
    // Offline fallback
  }

  const existing = readStorage<AttendanceRecord[]>(
    ATTENDANCE_KEY,
    getDefaultAttendance,
  );
  writeStorage(
    ATTENDANCE_KEY,
    existing.filter((r) => r.id !== id),
  );
};

export const getMergedWorkReports = (
  apiReports?: any[] | null,
): WorkReportRecord[] => {
  const local = readStorage<WorkReportRecord[]>(
    REPORTS_KEY,
    getDefaultWorkReports,
  );
  const byId = new Map<string, WorkReportRecord>();

  if (Array.isArray(apiReports)) {
    for (const r of apiReports) {
      byId.set(r.id, r);
    }
  }
  for (const r of local) {
    byId.set(r.id, r);
  }

  return Array.from(byId.values()).sort((a, b) =>
    b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt),
  );
};

export const submitWorkReportRecord = async (
  input: Omit<WorkReportRecord, "id" | "status" | "createdAt">,
): Promise<WorkReportRecord> => {
  const token =
    typeof window !== "undefined" ? window.localStorage.getItem("token") : null;
  let saved: WorkReportRecord = {
    ...input,
    id: `rep-${Date.now()}`,
    status: "Submitted",
    createdAt: new Date().toISOString(),
  };

  try {
    const res = await fetch(
      `${API_CONFIG.BASE_URL}${API_ENDPOINTS.ERP.REPORTS}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify(saved),
      },
    );
    if (res.ok) {
      const apiSaved = await res.json();
      saved = { ...saved, ...apiSaved };
    }
  } catch {
    // Offline fallback
  }

  const existing = readStorage<WorkReportRecord[]>(
    REPORTS_KEY,
    getDefaultWorkReports,
  );
  writeStorage(REPORTS_KEY, [saved, ...existing]);
  return saved;
};

export const reviewWorkReportRecord = async (
  id: string,
  status: WorkReportStatus,
  reviewerNote: string,
  reviewedBy = "Admin",
): Promise<void> => {
  const token =
    typeof window !== "undefined" ? window.localStorage.getItem("token") : null;
  try {
    await fetch(
      `${API_CONFIG.BASE_URL}${API_ENDPOINTS.ERP.REPORT_REVIEW.replace(
        ":id",
        id,
      )}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ status, reviewerNote, reviewedBy }),
      },
    );
  } catch {
    // Offline fallback
  }

  const existing = readStorage<WorkReportRecord[]>(
    REPORTS_KEY,
    getDefaultWorkReports,
  );
  writeStorage(
    REPORTS_KEY,
    existing.map((r) =>
      r.id === id ? { ...r, status, reviewerNote, reviewedBy } : r,
    ),
  );
};

export const deleteWorkReportRecord = async (id: string): Promise<void> => {
  const token =
    typeof window !== "undefined" ? window.localStorage.getItem("token") : null;
  try {
    await fetch(
      `${API_CONFIG.BASE_URL}${API_ENDPOINTS.ERP.REPORT_DELETE.replace(
        ":id",
        id,
      )}`,
      {
        method: "DELETE",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      },
    );
  } catch {
    // Offline fallback
  }

  const existing = readStorage<WorkReportRecord[]>(
    REPORTS_KEY,
    getDefaultWorkReports,
  );
  writeStorage(
    REPORTS_KEY,
    existing.filter((r) => r.id !== id),
  );
};

export const exportToCsv = (filename: string, rows: Array<Record<string, any>>) => {
  if (!rows.length || typeof window === "undefined") return;
  const headers = Object.keys(rows[0]);
  const escape = (val: unknown) =>
    `"${String(val ?? "").replace(/"/g, '""')}"`;
  const csv = [
    headers.join(","),
    ...rows.map((row) => headers.map((h) => escape(row[h])).join(",")),
  ].join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
