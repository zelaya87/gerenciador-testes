import { ToolCard } from "@/components/ui/tool-card";

export function TestTools() {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-medium">Ferramentas de Teste</h3>
        <p className="text-sm text-muted-foreground">
          Selecione uma ferramenta para gerenciar seus testes
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <ToolCard
          title="Karate Framework"
          description="Gerencie e execute testes de API com o Karate Framework. Suporte para testes BDD, validação de dados e muito mais."
          icon="/karate-icon.svg"
          href="/tools/karate"
        />
        {/* Adicione mais cards de ferramentas aqui no futuro */}
      </div>
    </div>
  )
} 