export const dynamic = "force-dynamic";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { ProjectOverview } from "@/components/dashboard/ProjectOverview";
import { TestStatistics } from "@/components/dashboard/TestStatistics";
import { RecentExecutions } from "@/components/dashboard/RecentExecutions";
import { TestTrends } from "@/components/dashboard/TestTrends";
import { TestTools } from "@/components/dashboard/TestTools";
import { Prisma } from "@prisma/client";

// Tipos com includes
type TestHistoryWithProject = Prisma.TestHistoryGetPayload<{
  include: { project: { select: { name: true } } };
}>;

type TestProjectWithFeatures = Prisma.TestProjectGetPayload<{
  include: {
    features: {
      select: {
        id: true;
        name: true;
        type: true;
        category: true;
      };
    };
    environments: true;
  };
}>;

type TeamMemberWithProjects = Prisma.TeamMemberGetPayload<{
  include: {
    team: {
      include: {
        projects: {
          include: {
            features: {
              select: {
                id: true;
                name: true;
                type: true;
                category: true;
              };
            };
            environments: true;
          };
        };
      };
    };
  };
}>;

export default async function Dashboard() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/login");
  }

  // Buscar dados
  const [testExecutions, projects, teamMemberships] = await Promise.all([
    prisma.testHistory.findMany({
      where: { userId: session.user.id },
      orderBy: { startTime: "desc" },
      take: 10,
      include: {
        project: {
          select: {
            name: true,
          },
        },
      },
    }) as Promise<TestHistoryWithProject[]>,
    prisma.testProject.findMany({
      where: { userId: session.user.id },
      include: {
        features: {
          select: {
            id: true,
            name: true,
            type: true,
            category: true,
          },
        },
        environments: true,
      },
    }) as Promise<TestProjectWithFeatures[]>,
    prisma.teamMember.findMany({
      where: { userId: session.user.id },
      include: {
        team: {
          include: {
            projects: {
              include: {
                features: {
                  select: {
                    id: true,
                    name: true,
                    type: true,
                    category: true,
                  },
                },
                environments: true,
              },
            },
          },
        },
      },
    }) as Promise<TeamMemberWithProjects[]>,
  ]);

  // Calcular estatísticas
  const stats = {
    total: testExecutions.length,
    passed: testExecutions.filter((test) => test.success).length,
    failed: testExecutions.filter((test) => !test.success).length,
    avgDuration:
      testExecutions.reduce((acc, test) => acc + (test.duration || 0), 0) /
      (testExecutions.length || 1),
    projectCount: projects.length,
    teamCount: teamMemberships.length,
  };

  // Projetos do time
  const teamProjects = teamMemberships.flatMap((tm) => tm.team.projects);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
        <p className="text-muted-foreground">
          Bem-vindo ao seu painel de testes, {session.user.name}
        </p>
      </div>

      <TestTools />

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Visão Geral</TabsTrigger>
          <TabsTrigger value="projects">Projetos</TabsTrigger>
          <TabsTrigger value="trends">Tendências</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <TestStatistics stats={stats} />
          <RecentExecutions executions={testExecutions} />
        </TabsContent>

        <TabsContent value="projects" className="space-y-6">
          <ProjectOverview projects={projects} teamProjects={teamProjects} />
        </TabsContent>

        <TabsContent value="trends" className="space-y-6">
          <TestTrends executions={testExecutions} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
