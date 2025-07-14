import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { formatDistanceToNow } from "date-fns";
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

interface RecentExecutionsProps {
  executions: Execution[];
}

export function RecentExecutions({ executions }: RecentExecutionsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Execuções Recentes</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[400px] pr-4">
          <div className="space-y-4">
            {executions.map((execution) => (
              <div
                key={execution.id}
                className="flex flex-col space-y-2 border-b pb-4 last:border-0"
              >
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="font-medium">{execution.testName}</p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span>
                        {execution.project?.name || "Projeto não vinculado"}
                      </span>
                      <span>•</span>
                      <span>{execution.category}</span>
                    </div>
                  </div>
                  <Badge
                    variant="secondary"
                    className={`${
                      execution.success
                        ? "bg-green-100 text-green-800"
                        : execution.success === false
                        ? "bg-red-100 text-red-800"
                        : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {execution.success
                      ? "Passou"
                      : execution.success === false
                      ? "Falhou"
                      : "Em execução"}
                  </Badge>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <span>Ambiente:</span>
                    <Badge variant="outline" className="font-mono">
                      {execution.environment}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-1">
                    <span>Tipo:</span>
                    <Badge variant="outline">{execution.type}</Badge>
                  </div>
                  {execution.duration && (
                    <div className="flex items-center gap-1">
                      <span>Duração:</span>
                      <span className="font-mono">
                        {(execution.duration / 1000).toFixed(1)}s
                      </span>
                    </div>
                  )}
                </div>
                <div className="text-xs text-muted-foreground">
                  {formatDistanceToNow(new Date(execution.startTime), {
                    addSuffix: true,
                    locale: ptBR,
                  })}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
