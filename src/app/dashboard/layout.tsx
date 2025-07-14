import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { LogoutButton } from "@/components/LogoutButton";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="relative min-h-screen">
      {/* Header/Navbar */}
      <header className="sticky top-0 z-50 max-w-screen-2xl mx-auto border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-bold text-2xl text-primary z-50">
              Gerenciador de Testes
            </span>
          </div>

          <nav className="flex items-center gap-2">
            <LogoutButton />
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="container">{children}</main>
    </div>
  );
}
