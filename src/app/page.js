import Navbar from "@/components/Navbar";
import StatsCards from "@/components/StatsCards";
import AppAreaChart from "@/components/AppAreaChart";
import AppPieChart from "@/components/AppPieChart";
import AppBarChart from "@/components/AppBarChart";
import RecentActivity from "@/components/RecentActivity";

export default function DashboardPage() {
  return (
    <>
      <Navbar title="Dashboard" />
      <main className="flex-1 p-4 md:p-6 space-y-6">
        <StatsCards />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <AppAreaChart />
          <AppPieChart />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <AppBarChart />
          <RecentActivity />
        </div>
      </main>
    </>
  );
}
