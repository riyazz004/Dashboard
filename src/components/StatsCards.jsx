import { TrendingUp, TrendingDown } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { statsCards } from "@/lib/data";

export default function StatsCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {statsCards.map((card) => (
        <Card key={card.id}>
          <CardContent className="p-6">
            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{card.title}</p>
            <p className="mt-2 text-3xl font-bold text-zinc-900 dark:text-zinc-100">{card.value}</p>
            <div className="mt-2 flex items-center gap-1 text-sm">
              {card.trend === "up" ? (
                <TrendingUp className="h-4 w-4 text-emerald-500" />
              ) : (
                <TrendingDown className="h-4 w-4 text-red-500" />
              )}
              <span
                className={card.trend === "up" ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"}
              >
                {card.change}
              </span>
              <span className="text-zinc-400">{card.description}</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
