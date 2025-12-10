import { useState, useCallback } from "react";
import Header from "@/components/Header";
import AdminDashboard from "@/components/AdminDashboard";
import SimulationPanel from "@/components/SimulationPanel";
import ReceiverPanel, { Notification } from "@/components/ReceiverPanel";

const channelFlow: Record<string, string[]> = {
  OTP: ["SMS", "WHATSAPP", "EMAIL", "INBOX"],
  EMI_REMINDER: ["EMAIL", "WHATSAPP", "SMS", "INBOX"],
  PASSWORD_CHANGE: ["EMAIL", "SMS", "INBOX"],
  TRANSACTION_ALERT: ["SMS", "EMAIL", "WHATSAPP", "INBOX"],
};

const Index = () => {
  const [activeTab, setActiveTab] = useState<"admin" | "inbox">("admin");
  const [blockedChannels, setBlockedChannels] = useState<Set<string>>(new Set());
  const [spoofEnabled, setSpoofEnabled] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      type: "EMI_REMINDER",
      message: "EMI of Rs.15,000 due on 15th Dec",
      timestamp: new Date(Date.now() - 3600000),
      channel: "SMS",
      verified: true,
    },
    {
      id: "2",
      type: "OTP",
      message: "Your OTP is 654321",
      timestamp: new Date(Date.now() - 7200000),
      channel: "SMS",
      verified: false,
    },
    {
      id: "3",
      type: "PASSWORD_CHANGE",
      message: "Password changed successfully",
      timestamp: new Date(Date.now() - 10800000),
      channel: "EMAIL",
      verified: true,
    },
  ]);
  const [consoleLogs, setConsoleLogs] = useState<string[]>([
    "[11:38:52 pm] Blocked EMAIL",
    "[11:38:51 pm] Unblocked WHATSAPP",
    "[11:38:51 pm] Blocked WHATSAPP",
  ]);

  const addLog = useCallback((message: string) => {
    const time = new Date().toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });
    setConsoleLogs((prev) => [...prev, `[${time}] ${message}`]);
  }, []);

  const handleToggleBlock = useCallback((channel: string) => {
    setBlockedChannels((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(channel)) {
        newSet.delete(channel);
        addLog(`Unblocked ${channel}`);
      } else {
        newSet.add(channel);
        addLog(`Blocked ${channel}`);
      }
      return newSet;
    });
  }, [addLog]);

  const handleToggleSpoof = useCallback(() => {
    setSpoofEnabled((prev) => {
      addLog(prev ? "Spoof disabled" : "Spoof enabled");
      return !prev;
    });
  }, [addLog]);

  const handleSendMessage = useCallback((eventType: string, message: string) => {
    const channels = channelFlow[eventType] || ["INBOX"];
    
    let deliveredChannel = "INBOX";
    for (const channel of channels) {
      if (!blockedChannels.has(channel)) {
        deliveredChannel = channel;
        break;
      }
    }

    const newNotification: Notification = {
      id: Date.now().toString(),
      type: eventType,
      message,
      timestamp: new Date(),
      channel: deliveredChannel,
      verified: !spoofEnabled,
    };

    setNotifications((prev) => [newNotification, ...prev]);
    addLog(`Sent ${eventType} via ${deliveredChannel}${spoofEnabled ? " (SPOOFED)" : ""}`);
  }, [blockedChannels, spoofEnabled, addLog]);

  return (
    <div className="h-screen flex flex-col bg-background">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main className="flex-1 p-4 min-h-0">
        <div className="h-full grid grid-cols-1 lg:grid-cols-2 gap-4">
          <AdminDashboard 
            onSendMessage={handleSendMessage}
            consoleLogs={consoleLogs}
          />
          
          <div className="bg-card rounded-xl border border-border p-5 flex flex-col min-h-0 animate-slide-in-right">
            <SimulationPanel
              blockedChannels={blockedChannels}
              onToggleBlock={handleToggleBlock}
              spoofEnabled={spoofEnabled}
              onToggleSpoof={handleToggleSpoof}
            />
            
            <div className="my-4 border-t border-border" />
            
            <ReceiverPanel notifications={notifications} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
