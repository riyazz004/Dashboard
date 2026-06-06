import Navbar from "@/components/Navbar";
import TodoList from "@/components/TodoList";

export const metadata = { title: "Todos – NexBoard" };

export default function TodosPage() {
  return (
    <>
      <Navbar title="Todos" />
      <main className="flex-1 p-4 md:p-6 max-w-2xl mx-auto w-full">
        <TodoList />
      </main>
    </>
  );
}
