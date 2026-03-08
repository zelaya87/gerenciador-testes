"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";

import ProjectUploader from "@/components/ProjectUploader";
import TestSelector from "@/components/TestSelector";
import TestExecutor from "@/components/TestExecutor";
import DataFileViewer from "@/components/DataFileViewer";
import { electronService } from "@/services/electronService";
import { KarateTest, KarateFeatureTest } from "@/types/KarateTest";

export default function KaratePage() {
  const [tests, setTests] = useState<KarateTest[]>([]);
  const [selectedTests, setSelectedTests] = useState<string[]>([]);
  const [isScanning, setIsScanning] = useState(false);
  const [isDataFileViewerOpen, setIsDataFileViewerOpen] = useState(false);
  const [selectedDataFile, setSelectedDataFile] = useState<{
    testId: string;
    file: string;
  } | null>(null);
  const [isElectronMode] = useState(() => electronService.isElectronMode);
  const router = useRouter();

  const handleProjectLoad = async () => {
    setIsScanning(true);
    try {
      const result = await electronService.selectMavenProject();
      if (!result.success) {
        throw new Error(result.error || "Falha ao carregar projeto");
      }

      const testsResult = await electronService.getFeatureTests();

      // Converter o resultado para o formato KarateTest[]
      const formattedTests: KarateTest[] = Object.entries(testsResult).flatMap(
        ([category, features]) =>
          features.map((feature: KarateFeatureTest) => ({
            id: feature.feature,
            name: feature.scenarioName,
            path: feature.feature,
            category,
            enabled: true,
            dataFiles: feature.dataFiles,
            descriptionFiles: feature.descriptionFiles,
            scenarios: [feature.scenarioName],
          }))
      );

      setTests(formattedTests);
      toast.success("Projeto carregado com sucesso!");
    } catch (error) {
      console.error("Erro ao carregar projeto:", error);
      toast.error("Erro ao carregar projeto");
    } finally {
      setIsScanning(false);
    }
  };

  const handleDataFileView = (testId: string, file: string) => {
    setSelectedDataFile({ testId, file });
    setIsDataFileViewerOpen(true);
  };

  const refreshTests = async () => {
    try {
      const testsResult = await electronService.getFeatureTests();
      const formattedTests: KarateTest[] = Object.entries(testsResult).flatMap(
        ([category, features]) =>
          features.map((feature: KarateFeatureTest) => ({
            id: feature.feature,
            name: feature.scenarioName,
            path: feature.feature,
            category,
            enabled: true,
            dataFiles: feature.dataFiles,
            descriptionFiles: feature.descriptionFiles,
            scenarios: [feature.scenarioName],
          }))
      );
      setTests(formattedTests);
    } catch (error) {
      console.error("Erro ao atualizar testes:", error);
      toast.error("Erro ao atualizar lista de testes");
    }
  };

  return (
    <div className="container mx-auto py-6 max-w-7xl">
      <div className="mb-4">
        <Button
          variant="ghost"
          onClick={() => router.push("/dashboard")}
          className="flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar para Dashboard
        </Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Karate Framework</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="project" className="space-y-4">
            <TabsList>
              <TabsTrigger value="project">Projeto</TabsTrigger>
              <TabsTrigger value="tests" disabled={tests.length === 0}>
                Testes
              </TabsTrigger>
              <TabsTrigger
                value="execution"
                disabled={selectedTests.length === 0}
              >
                Execução
              </TabsTrigger>
            </TabsList>

            <TabsContent value="project">
              <ProjectUploader onProjectLoad={handleProjectLoad} />
            </TabsContent>

            <TabsContent value="tests">
              <TestSelector
                tests={tests}
                selectedTests={selectedTests}
                onSelectionChange={setSelectedTests}
                isScanning={isScanning}
                onDataFileView={handleDataFileView}
                onRefresh={refreshTests}
              />
            </TabsContent>

            <TabsContent value="execution">
              <TestExecutor
                selectedTests={selectedTests}
                tests={tests}
                isElectronMode={isElectronMode}
              />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {selectedDataFile && (
        <DataFileViewer
          isOpen={isDataFileViewerOpen}
          onClose={() => setIsDataFileViewerOpen(false)}
          testId={selectedDataFile.testId}
          dataFile={selectedDataFile.file}
        />
      )}
    </div>
  );
}
