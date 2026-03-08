import { TestExecutionResult, KarateTestsResult } from "@/types/KarateTest";

interface ElectronAPI {
  selectMavenProject: () => Promise<{
    success: boolean;
    projectRoot?: string;
    error?: string;
  }>;
  getFeatureTests: () => Promise<KarateTestsResult>;
  runTests: (paths: string[]) => Promise<TestExecutionResult[]>;
  listDataFiles: (path: string) => Promise<{
    dataFiles: string[];
    descriptionFiles: string[];
  }>;
  readFileContent: (path: string) => Promise<string>;
  openReport: (
    reportPath: string
  ) => Promise<{ success: boolean; error?: string }>;
  saveCsvFile: (args: { path: string; content: string }) => Promise<string>;
  uploadFile: (args: {
    path: string;
    content: ArrayBuffer | Buffer | Uint8Array;
  }) => Promise<{ success: boolean; error?: string }>;
  downloadFile: (path: string) => Promise<{ success: boolean; error?: string }>;
  deleteFile: (path: string) => Promise<{ success: boolean; error?: string }>;
  stopTestExecution: () => Promise<{ success: boolean; error?: string }>;
}

declare global {
  interface Window {
    electronAPI: ElectronAPI;
  }
}

class ElectronService {
  private static instance: ElectronService;
  private _isElectronMode: boolean;

  private constructor() {
    this._isElectronMode = this.checkElectronMode();
  }

  public static getInstance(): ElectronService {
    if (!ElectronService.instance) {
      ElectronService.instance = new ElectronService();
    }
    return ElectronService.instance;
  }

  private checkElectronMode(): boolean {
    if (typeof window === "undefined") return false;
    return !!window.electronAPI;
  }

  get isElectronMode(): boolean {
    return this._isElectronMode;
  }

  async selectMavenProject(): Promise<{
    success: boolean;
    projectRoot?: string;
    error?: string;
  }> {
    if (!this.isElectronMode) {
      return { success: false, error: "Electron não disponível" };
    }

    try {
      return await window.electronAPI!.selectMavenProject();
    } catch (error) {
      console.error("❌ Erro ao selecionar projeto:", error);
      return { success: false, error: "Erro ao selecionar projeto" };
    }
  }

  async getFeatureTests(): Promise<KarateTestsResult> {
    if (!this.isElectronMode) {
      return {};
    }

    try {
      return await window.electronAPI!.getFeatureTests();
    } catch (error) {
      console.error("❌ Erro ao obter testes:", error);
      return {};
    }
  }

  async runTests(paths: string[]): Promise<TestExecutionResult[]> {
    if (!this.isElectronMode) {
      return [];
    }

    try {
      return await window.electronAPI!.runTests(paths);
    } catch (error) {
      console.error("❌ Erro ao executar testes:", error);
      return [];
    }
  }

  async listDataFiles(path: string): Promise<{
    dataFiles: string[];
    descriptionFiles: string[];
  }> {
    if (!this.isElectronMode) {
      return { dataFiles: [], descriptionFiles: [] };
    }

    try {
      return await window.electronAPI!.listDataFiles(path);
    } catch (error) {
      console.error("❌ Erro ao listar arquivos de dados:", error);
      return { dataFiles: [], descriptionFiles: [] };
    }
  }

  async readFileContent(path: string): Promise<string> {
    if (!this.isElectronMode) {
      return "";
    }

    try {
      return await window.electronAPI!.readFileContent(path);
    } catch (error) {
      console.error("❌ Erro ao ler conteúdo do arquivo:", error);
      return "";
    }
  }

  async openReport(
    reportPath: string
  ): Promise<{ success: boolean; error?: string }> {
    if (!this.isElectronMode) {
      return { success: false, error: "Electron não disponível" };
    }

    try {
      return await window.electronAPI!.openReport(reportPath);
    } catch (error) {
      console.error("❌ Erro ao abrir relatório:", error);
      return { success: false, error: "Erro ao abrir relatório" };
    }
  }

  async stopTestExecution(): Promise<{ success: boolean; error?: string }> {
    if (!this.isElectronMode) {
      return { success: false, error: "Electron não disponível" };
    }

    try {
      return await window.electronAPI!.stopTestExecution();
    } catch (error) {
      console.error("❌ Erro ao parar execução:", error);
      return { success: false, error: "Erro ao parar execução" };
    }
  }

  async saveCsvFile(args: { path: string; content: string }): Promise<string> {
    if (!this.isElectronMode) {
      throw new Error("Electron não disponível");
    }
    try {
      return await window.electronAPI!.saveCsvFile(args);
    } catch (error) {
      console.error("❌ Erro ao salvar arquivo CSV:", error);
      throw error;
    }
  }

  async uploadFile(args: {
    path: string;
    content: ArrayBuffer | Buffer | Uint8Array;
  }): Promise<{ success: boolean; error?: string }> {
    if (!this.isElectronMode) {
      return { success: false, error: "Electron não disponível" };
    }
    try {
      return await window.electronAPI!.uploadFile(args);
    } catch (error) {
      console.error("❌ Erro ao fazer upload do arquivo:", error);
      return { success: false, error: "Erro ao fazer upload do arquivo" };
    }
  }

  async downloadFile(
    path: string
  ): Promise<{ success: boolean; error?: string }> {
    if (!this.isElectronMode) {
      return { success: false, error: "Electron não disponível" };
    }
    try {
      return await window.electronAPI!.downloadFile(path);
    } catch (error) {
      console.error("❌ Erro ao fazer download do arquivo:", error);
      return { success: false, error: "Erro ao fazer download do arquivo" };
    }
  }

  async deleteFile(
    path: string
  ): Promise<{ success: boolean; error?: string }> {
    if (!this.isElectronMode) {
      return { success: false, error: "Electron não disponível" };
    }
    try {
      return await window.electronAPI!.deleteFile(path);
    } catch (error) {
      console.error("❌ Erro ao deletar arquivo:", error);
      return { success: false, error: "Erro ao deletar arquivo" };
    }
  }
}

export const electronService = ElectronService.getInstance();
