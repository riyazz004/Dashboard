import Navbar from "@/components/Navbar";
import AppAreaChart from "@/components/AppAreaChart";
import AppBarChart from "@/components/AppBarChart";
import AppPieChart from "@/components/AppPieChart";
import StatsCards from "@/components/StatsCards";

export const metadata = { title: "Analytics – NexBoard" };

export default function AnalyticsPage() {
  return (
    <>
      <Navbar title="Analytics" />
      <main className="flex-1 p-4 md:p-6 space-y-6">
        <StatsCards />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <AppAreaChart />
          <AppPieChart />
        </div>
        <AppBarChart />
      </main>
    </>
  );
}
