// ─── Courses ─────────────────────────────────────────────────────────────────

export const courses = [
  {
    id: "warehouse-operations",
    title: "Warehouse Operations",
    category: "Operations",
    description:
      "Master the end-to-end warehouse lifecycle — receiving, storage, picking, packing, and dispatch. Covers safety protocols, inventory tracking, and real-world simulations on Flipkart's WMS.",
    shortDescription:
      "Master receiving, storage, picking & dispatch with Flipkart's WMS.",
    duration: "6 days classroom + 45 days OJT",
    level: "Beginner",
    enrolled: 3240,
    badge: "Most Popular",
    badgeVariant: "orange" as const,
    icon: "📦",
    skills: ["WMS Software", "Inventory Tracking", "Safety Protocols", "Dispatch"],
  },
  {
    id: "data-entry",
    title: "Data Entry & Systems",
    category: "Technology",
    description:
      "Learn to work with Flipkart's internal data platforms. Covers WMS data entry, barcode scanning, spreadsheet management, and quality control workflows.",
    shortDescription:
      "Master Flipkart's internal systems, barcode scanning & quality workflows.",
    duration: "6 days classroom + 45 days OJT",
    level: "Beginner",
    enrolled: 2180,
    badge: "High Demand",
    badgeVariant: "blue" as const,
    icon: "💻",
    skills: ["Data Entry", "Barcode Scanning", "Excel", "Quality Control"],
  },
  {
    id: "supply-chain",
    title: "Supply Chain Management",
    category: "Management",
    description:
      "Understand the complete supply chain from supplier to customer. Topics include vendor management, demand forecasting, last-mile delivery optimisation, and KPI tracking.",
    shortDescription:
      "From vendor to customer — forecasting, logistics & KPI management.",
    duration: "6 days classroom + 45 days OJT",
    level: "Intermediate",
    enrolled: 1920,
    badge: "Career Track",
    badgeVariant: "purple" as const,
    icon: "🔗",
    skills: ["Vendor Management", "Demand Forecasting", "Last-Mile", "KPIs"],
  },
  {
    id: "inventory-management",
    title: "Inventory Management",
    category: "Operations",
    description:
      "Deep-dive into stock management strategies. Learn FIFO/LIFO methods, cycle counting, dead stock prevention, and digital inventory audit systems.",
    shortDescription:
      "FIFO/LIFO strategies, cycle counting & digital audit systems.",
    duration: "6 days classroom + 45 days OJT",
    level: "Intermediate",
    enrolled: 1650,
    badge: "In Demand",
    badgeVariant: "green" as const,
    icon: "📊",
    skills: ["FIFO/LIFO", "Cycle Counting", "Stock Audit", "Dead Stock Prevention"],
  },
];

// ─── Student Profile ──────────────────────────────────────────────────────────

export const studentProfile = {
  id: "STU-2024-0842",
  name: "Rahul Verma",
  email: "rahul.verma@gmail.com",
  phone: "9876543210",
  gender: "Male",
  dob: "1998-07-15",
  initials: "RV",
  city: "New Delhi",
  status: "active" as const,
  joinedAt: "2024-03-10",
  education: {
    qualification: "B.Com (Honours)",
    institution: "Delhi University",
    yearOfPassing: "2021",
  },
  experience: {
    hasInternship: true,
    company: "Delhivery Logistics Pvt Ltd",
    duration: "3 months",
    role: "Warehouse Associate Intern",
  },
};

// ─── Applications / Enrollments ──────────────────────────────────────────────

export const applications = [
  {
    id: "APP-001",
    courseId: "warehouse-operations",
    courseTitle: "Warehouse Operations",
    category: "Operations",
    enrolledAt: "2024-03-10",
    status: "completed" as const,
    score: 82,
    passingScore: 60,
    attempts: 1,
    maxAttempts: 3,
    certificateId: "CERT-WO-2024-0842",
    nextExamDate: null,
    icon: "📦",
  },
  {
    id: "APP-002",
    courseId: "supply-chain",
    courseTitle: "Supply Chain Management",
    category: "Management",
    enrolledAt: "2024-04-02",
    status: "in_progress" as const,
    score: null,
    passingScore: 60,
    attempts: 1,
    maxAttempts: 3,
    certificateId: null,
    nextExamDate: "2024-04-28",
    icon: "🔗",
  },
  {
    id: "APP-003",
    courseId: "data-entry",
    courseTitle: "Data Entry & Systems",
    category: "Technology",
    enrolledAt: "2024-04-14",
    status: "enrolled" as const,
    score: null,
    passingScore: 60,
    attempts: 0,
    maxAttempts: 3,
    certificateId: null,
    nextExamDate: "2024-05-05",
    icon: "💻",
  },
];

// ─── Recent Activity ──────────────────────────────────────────────────────────

export const recentActivity = [
  {
    id: 1,
    type: "certificate",
    message: "Certificate issued for Warehouse Operations",
    time: "2 days ago",
    variant: "success" as const,
  },
  {
    id: 2,
    type: "exam",
    message: "Passed exam with 82% — Warehouse Operations",
    time: "2 days ago",
    variant: "pass" as const,
  },
  {
    id: 3,
    type: "enroll",
    message: "Enrolled in Supply Chain Management",
    time: "5 days ago",
    variant: "info" as const,
  },
  {
    id: 4,
    type: "enroll",
    message: "Enrolled in Data Entry & Systems",
    time: "2 weeks ago",
    variant: "info" as const,
  },
];
