import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatDistanceToNow } from "date-fns";
import { ptBR } from "date-fns/locale";

interface Project {
  id: string;
  name: string;
  type: string;
  framework: string;
  description?: string | null;
  lastRun?: Date | null;
  isActive: boolean;
  features: {
    id: string;
    name: string;
    type: string;
    category: string;
  }[];
}

interface ProjectOverviewProps {
  projects: Project[];
  teamProjects: Project[];
}

export function ProjectOverview({
  projects,
  teamProjects,
}: ProjectOverviewProps) {
  const renderProjectList = (projectList: Project[]) => (
    <ScrollArea className="h-[500px]">
      <div className="space-y-4">
        {projectList.map((project) => (
          <Card key={project.id}>
            <CardContent className="p-4">
              <div className="flex flex-col space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">{project.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {project.description || "Sem descrição"}
                    </p>
                  </div>
                  <Badge
                    variant={project.isActive ? "default" : "secondary"}
                    className={
                      project.isActive ? "bg-green-100 text-green-800" : ""
                    }
                  >
                    {project.isActive ? "Ativo" : "Inativo"}
                  </Badge>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline" className="bg-primary/5">
                    {project.type}
                  </Badge>
                  <Badge variant="outline" className="font-mono">
                    {project.framework}
                  </Badge>
                  {project.lastRun && (
                    <Badge variant="outline" className="text-muted-foreground">
                      Última execução:{" "}
                      {formatDistanceToNow(new Date(project.lastRun), {
                        addSuffix: true,
                        locale: ptBR,
                      })}
                    </Badge>
                  )}
                </div>

                {project.features.length > 0 && (
                  <div>
                    <p className="text-sm font-medium mb-2">Features</p>
                    <div className="flex flex-wrap gap-2">
                      {project.features.map((feature) => (
                        <Badge
                          key={feature.id}
                          variant="secondary"
                          className="text-xs"
                        >
                          {feature.name}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </ScrollArea>
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Visão Geral dos Projetos</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="my-projects">
          <TabsList className="mb-4">
            <TabsTrigger value="my-projects">Meus Projetos</TabsTrigger>
            <TabsTrigger value="team-projects">Projetos da Equipe</TabsTrigger>
          </TabsList>
          <TabsContent value="my-projects">
            {projects.length > 0 ? (
              renderProjectList(projects)
            ) : (
              <p className="text-center text-muted-foreground py-8">
                Você ainda não tem projetos. Comece criando um novo projeto.
              </p>
            )}
          </TabsContent>
          <TabsContent value="team-projects">
            {teamProjects.length > 0 ? (
              renderProjectList(teamProjects)
            ) : (
              <p className="text-center text-muted-foreground py-8">
                Nenhum projeto de equipe encontrado.
              </p>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
