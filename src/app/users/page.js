import Navbar from "@/components/Navbar";
import UsersTable from "@/components/UsersTable";

export const metadata = { title: "Users – NexBoard" };

export default function UsersPage() {
  return (
    <>
      <Navbar title="Users" />
      <main className="flex-1 p-4 md:p-6">
        <UsersTable />
      </main>
    </>
  );
}
