import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { recentActivity } from "@/lib/data";

const typeMap = {
  create: { label: "Created", variant: "success" },
  update: { label: "Updated", variant: "default" },
  delete: { label: "Deleted", variant: "destructive" },
  export: { label: "Exported", variant: "warning" },
};

export default function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {recentActivity.map((item) => {
          const { label, variant } = typeMap[item.type] || { label: item.type, variant: "secondary" };
          return (
            <div key={item.id} className="flex items-start gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-xs font-bold">
                {item.user[0]}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">{item.user}</p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">{item.action}</p>
              </div>
              <div className="flex flex-col items-end gap-1">
                <Badge variant={variant}>{label}</Badge>
                <span className="text-xs text-zinc-400">{item.time}</span>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
