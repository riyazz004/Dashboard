// Dynamic data - could be fetched from an API/DB in production

export const statsCards = [
  {
    id: 1,
    title: "Total Revenue",
    value: "$84,250",
    change: "+12.5%",
    trend: "up",
    description: "vs last month",
  },
  {
    id: 2,
    title: "Active Users",
    value: "3,842",
    change: "+8.2%",
    trend: "up",
    description: "vs last month",
  },
  {
    id: 3,
    title: "New Orders",
    value: "1,290",
    change: "-3.1%",
    trend: "down",
    description: "vs last month",
  },
  {
    id: 4,
    title: "Conversion Rate",
    value: "5.74%",
    change: "+1.8%",
    trend: "up",
    description: "vs last month",
  },
];

export const revenueData = [
  { month: "Jan", revenue: 4200, expenses: 2800 },
  { month: "Feb", revenue: 5800, expenses: 3200 },
  { month: "Mar", revenue: 4900, expenses: 2900 },
  { month: "Apr", revenue: 7100, expenses: 3800 },
  { month: "May", revenue: 6500, expenses: 3500 },
  { month: "Jun", revenue: 8200, expenses: 4100 },
  { month: "Jul", revenue: 7800, expenses: 3900 },
  { month: "Aug", revenue: 9100, expenses: 4500 },
  { month: "Sep", revenue: 8600, expenses: 4200 },
  { month: "Oct", revenue: 10200, expenses: 5100 },
  { month: "Nov", revenue: 9800, expenses: 4800 },
  { month: "Dec", revenue: 11500, expenses: 5600 },
];

export const categoryData = [
  { name: "Electronics", value: 35, color: "#6366f1" },
  { name: "Clothing", value: 25, color: "#8b5cf6" },
  { name: "Food", value: 20, color: "#a78bfa" },
  { name: "Books", value: 12, color: "#c4b5fd" },
  { name: "Other", value: 8, color: "#ddd6fe" },
];

export const weeklyVisits = [
  { day: "Mon", visits: 420 },
  { day: "Tue", visits: 580 },
  { day: "Wed", visits: 490 },
  { day: "Thu", visits: 710 },
  { day: "Fri", visits: 650 },
  { day: "Sat", visits: 820 },
  { day: "Sun", visits: 380 },
];

export const users = [
  {
    id: 1,
    name: "Alice Johnson",
    email: "alice@example.com",
    role: "Admin",
    status: "Active",
    joined: "2024-01-15",
    avatar: "AJ",
  },
  {
    id: 2,
    name: "Bob Smith",
    email: "bob@example.com",
    role: "Editor",
    status: "Active",
    joined: "2024-02-20",
    avatar: "BS",
  },
  {
    id: 3,
    name: "Carol White",
    email: "carol@example.com",
    role: "Viewer",
    status: "Inactive",
    joined: "2024-03-05",
    avatar: "CW",
  },
  {
    id: 4,
    name: "David Brown",
    email: "david@example.com",
    role: "Editor",
    status: "Active",
    joined: "2024-03-18",
    avatar: "DB",
  },
  {
    id: 5,
    name: "Emma Davis",
    email: "emma@example.com",
    role: "Viewer",
    status: "Active",
    joined: "2024-04-02",
    avatar: "ED",
  },
  {
    id: 6,
    name: "Frank Miller",
    email: "frank@example.com",
    role: "Admin",
    status: "Active",
    joined: "2024-04-14",
    avatar: "FM",
  },
  {
    id: 7,
    name: "Grace Lee",
    email: "grace@example.com",
    role: "Editor",
    status: "Inactive",
    joined: "2024-05-01",
    avatar: "GL",
  },
  {
    id: 8,
    name: "Henry Wilson",
    email: "henry@example.com",
    role: "Viewer",
    status: "Active",
    joined: "2024-05-20",
    avatar: "HW",
  },
];

export const todos = [
  { id: 1, title: "Review Q2 analytics report", completed: true, priority: "high" },
  { id: 2, title: "Update user onboarding flow", completed: false, priority: "medium" },
  { id: 3, title: "Fix mobile navigation bug", completed: false, priority: "high" },
  { id: 4, title: "Write API documentation", completed: true, priority: "low" },
  { id: 5, title: "Design new landing page", completed: false, priority: "medium" },
  { id: 6, title: "Set up CI/CD pipeline", completed: false, priority: "high" },
  { id: 7, title: "Optimize database queries", completed: true, priority: "medium" },
  { id: 8, title: "Conduct team code review", completed: false, priority: "low" },
];

export const recentActivity = [
  { id: 1, user: "Alice Johnson", action: "Created new campaign", time: "2 min ago", type: "create" },
  { id: 2, user: "Bob Smith", action: "Updated product listing", time: "15 min ago", type: "update" },
  { id: 3, user: "Carol White", action: "Deleted old report", time: "1 hr ago", type: "delete" },
  { id: 4, user: "David Brown", action: "Exported user data", time: "3 hr ago", type: "export" },
  { id: 5, user: "Emma Davis", action: "Added new team member", time: "5 hr ago", type: "create" },
];
