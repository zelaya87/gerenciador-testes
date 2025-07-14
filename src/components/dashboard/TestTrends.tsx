import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

interface Execution {
  id: string;
  testName: string;
  category: string;
  startTime: Date;
  endTime?: Date | null;
  success?: boolean | null;
  status: string;
  type: string;
  environment: string;
  duration?: number | null;
  project?: {
    name: string;
  } | null;
}

interface TestTrendsProps {
  executions: Execution[];
}

export function TestTrends({ executions }: TestTrendsProps) {
  // Agrupar execuções por dia
  const executionsByDay = executions.reduce((acc, execution) => {
    const date = format(new Date(execution.startTime), "yyyy-MM-dd");
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(execution);
    return acc;
  }, {} as Record<string, Execution[]>);

  // Calcular estatísticas por dia
  const dailyStats = Object.entries(executionsByDay)
    .map(([date, dayExecutions]) => {
      const total = dayExecutions.length;
      const passed = dayExecutions.filter((e) => e.success).length;
      const failed = dayExecutions.filter((e) => e.success === false).length;
      const avgDuration =
        dayExecutions.reduce((acc, e) => acc + (e.duration || 0), 0) / total;

      return {
        date,
        total,
        passed,
        failed,
        avgDuration,
        successRate: (passed / total) * 100,
      };
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <Card>
      <CardHeader>
        <CardTitle>Tendências de Execução</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[500px]">
          <div className="space-y-6">
            {dailyStats.map((stat) => (
              <div key={stat.date} className="border-b pb-6 last:border-0">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-medium">
                    {format(new Date(stat.date), "dd 'de' MMMM", {
                      locale: ptBR,
                    })}
                  </h3>
                  <Badge
                    variant="secondary"
                    className={`${
                      stat.successRate >= 80
                        ? "bg-green-100 text-green-800"
                        : stat.successRate >= 60
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {stat.successRate.toFixed(1)}% de sucesso
                  </Badge>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Total</p>
                    <p className="text-2xl font-bold">{stat.total}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Passaram</p>
                    <p className="text-2xl font-bold text-green-600">
                      {stat.passed}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Falharam</p>
                    <p className="text-2xl font-bold text-red-600">
                      {stat.failed}
                    </p>
                  </div>
                </div>

                <div className="mt-4">
                  <p className="text-sm text-muted-foreground">
                    Tempo médio de execução:{" "}
                    <span className="font-mono">
                      {(stat.avgDuration / 1000).toFixed(1)}s
                    </span>
                  </p>
                </div>

                {/* Lista de execuções do dia */}
                <div className="mt-4 space-y-2">
                  {executionsByDay[stat.date].map((execution) => (
                    <div
                      key={execution.id}
                      className="flex items-center justify-between bg-muted/50 rounded-md p-2"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-medium truncate">
                          {execution.testName}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {execution.project?.name || "Projeto não vinculado"} •{" "}
                          {execution.type}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="font-mono text-xs">
                          {execution.duration
                            ? `${(execution.duration / 1000).toFixed(1)}s`
                            : "N/A"}
                        </Badge>
                        <Badge
                          variant="secondary"
                          className={`${
                            execution.success
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {execution.success ? "Passou" : "Falhou"}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
