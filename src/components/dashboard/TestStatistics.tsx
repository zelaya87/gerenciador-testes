import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, Clock, FolderGit2 } from "lucide-react";

interface TestStatisticsProps {
  stats: {
    total: number;
    passed: number;
    failed: number;
    avgDuration: number;
    projectCount: number;
    teamCount: number;
  };
}

export function TestStatistics({ stats }: TestStatisticsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Taxa de Sucesso</CardTitle>
          <Activity className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {stats.total > 0
              ? `${((stats.passed / stats.total) * 100).toFixed(1)}%`
              : "N/A"}
          </div>
          <p className="text-xs text-muted-foreground">
            {stats.passed} de {stats.total} testes
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Tempo Médio</CardTitle>
          <Clock className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {stats.avgDuration
              ? `${(stats.avgDuration / 1000).toFixed(1)}s`
              : "N/A"}
          </div>
          <p className="text-xs text-muted-foreground">Por execução</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Projetos Ativos</CardTitle>
          <FolderGit2 className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.projectCount}</div>
          <p className="text-xs text-muted-foreground">
            Em {stats.teamCount} equipes
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
