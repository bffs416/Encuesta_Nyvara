import { AppHeader } from "@/components/app-header";
import { AppSidebar } from "@/components/app-sidebar";
import { BriefForm } from "@/components/brief-form";

export default function Home() {
  return (
    <div className="main-layout">
      <AppHeader />
      <AppSidebar />
      <main className="flex flex-col gap-8 mt-8 md:mt-0">
        <BriefForm />
      </main>
    </div>
  );
}
