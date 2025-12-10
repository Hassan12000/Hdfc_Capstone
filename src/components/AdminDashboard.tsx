import { useState } from "react";
import { Send, Play, Download, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface AdminDashboardProps {
  onSendMessage: (eventType: string, message: string) => void;
  consoleLogs: string[];
}

const eventTypes = [
  "OTP",
  "EMI_REMINDER",
  "PASSWORD_CHANGE",
  "TRANSACTION_ALERT",
];

const channelFlow = {
  OTP: ["SMS", "WHATSAPP", "EMAIL", "INBOX"],
  EMI_REMINDER: ["EMAIL", "WHATSAPP", "SMS", "INBOX"],
  PASSWORD_CHANGE: ["EMAIL", "SMS", "INBOX"],
  TRANSACTION_ALERT: ["SMS", "EMAIL", "WHATSAPP", "INBOX"],
};

const AdminDashboard = ({
  onSendMessage,
  consoleLogs,
}: AdminDashboardProps) => {
  const [eventType, setEventType] = useState("OTP");
  const [message, setMessage] = useState("Your OTP is 834271");

  const handleSend = () => {
    onSendMessage(eventType, message);
  };

  const handleDemo = () => {
    const demoMessages: Record<string, string> = {
      OTP: "Your OTP is 834271",
      EMI_REMINDER: "EMI of Rs.15,000 due on 15th Dec",
      PASSWORD_CHANGE: "Password changed successfully",
      TRANSACTION_ALERT: "Rs.5,000 debited from A/c XX1234",
    };
    setMessage(demoMessages[eventType] || "");
  };

  const channels = channelFlow[eventType as keyof typeof channelFlow] || [];

  return (
    <div className="bg-card rounded-xl border border-border p-5 h-full flex flex-col animate-slide-in-left">
      <h2 className="text-lg font-semibold text-foreground mb-4">
        Admin Dashboard
      </h2>

      <div className="space-y-4 flex-1 flex flex-col">
        {/* Event Type Select */}
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
            Event Type
          </label>
          <Select value={eventType} onValueChange={setEventType}>
            <SelectTrigger className="h-10 bg-background border-border transition-all duration-200 hover:border-accent focus:ring-accent">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {eventTypes.map((type) => (
                <SelectItem key={type} value={type}>
                  {type.replace(/_/g, " ")}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Channel Mapping */}
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
            Event → Channel Mapping
          </label>
          <div className="bg-accent/10 rounded-lg p-3 border border-accent/20">
            <p className="text-sm font-medium text-foreground mb-2">
              {eventType.replace(/_/g, " ")}
            </p>
            <div className="flex items-center flex-wrap gap-1.5">
              {channels.map((channel, index) => (
                <div
                  key={channel}
                  className="flex items-center gap-1.5 animate-scale-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <span className="px-2.5 py-1 bg-background text-xs font-medium rounded-md border border-border">
                    {channel}
                  </span>
                  {index < channels.length - 1 && (
                    <ArrowRight className="w-3 h-3 text-muted-foreground" />
                  )}
                </div>
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Source: Custom (read-only)
            </p>
          </div>
        </div>

        {/* Message */}
        <div className="space-y-1.5 flex-1 flex flex-col">
          <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
            Message
          </label>
          <Textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="flex-1 min-h-[80px] resize-none bg-background border-border transition-all duration-200 hover:border-accent focus:ring-accent"
            placeholder="Enter notification message..."
          />
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <Button
            onClick={handleSend}
            className="bg-success hover:bg-success/90 text-success-foreground transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            <Send className="w-4 h-4 mr-1.5" />
            Send
          </Button>
          <Button
            variant="outline"
            onClick={handleDemo}
            className="border-border hover:bg-muted transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            <Play className="w-4 h-4 mr-1.5" />
            Demo
          </Button>
          {/* <Button 
            variant="outline" 
            className="ml-auto border-border hover:bg-muted transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            <Download className="w-4 h-4 mr-1.5" />
            Download
          </Button> */}
        </div>

        {/* Console */}
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
            Console (recent)
          </label>
          <div className="bg-primary text-primary-foreground rounded-lg p-3 h-20 overflow-y-auto font-mono text-xs">
            {consoleLogs.length === 0 ? (
              <p className="text-primary-foreground/50">
                No recent activity...
              </p>
            ) : (
              consoleLogs.slice(-5).map((log, index) => (
                <p key={index} className="animate-fade-in">
                  {log}
                </p>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
