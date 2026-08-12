import DashboardLayout from "../components/layout/DashboardLayout";
import Chat from "../components/chat/AIChat";

export default function AIChatPage() {
  return (
    <DashboardLayout>

      <div className="w-full max-w-7xl mx-auto h-[calc(100vh-120px)]">

        <Chat />

      </div>

    </DashboardLayout>
  );
}