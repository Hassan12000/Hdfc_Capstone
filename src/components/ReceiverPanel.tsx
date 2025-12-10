import { useState } from "react";
import { MessageSquare, Phone, Mail, Inbox, CheckCircle, XCircle } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";

export interface Notification {
  id: string;
  type: string;
  message: string;
  timestamp: Date;
  channel: string;
  verified: boolean;
}

interface ReceiverPanelProps {
  notifications: Notification[];
}

const channelIcons = {
  SMS: MessageSquare,
  WHATSAPP: Phone,
  EMAIL: Mail,
  INBOX: Inbox,
};

const ReceiverPanel = ({ notifications }: ReceiverPanelProps) => {
  const [activeTab, setActiveTab] = useState("SMS");

  const filteredNotifications = notifications.filter(
    (n) => n.channel === activeTab
  );

  const formatTime = (date: Date) => {
    return date.toLocaleString("en-IN", {
      day: "numeric",
      month: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });
  };

  return (
    <div className="space-y-3 flex-1 flex flex-col min-h-0 animate-fade-up stagger-2">
      <h3 className="text-sm font-semibold text-foreground">Receiver</h3>
      
      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col min-h-0">
        <TabsList className="grid grid-cols-4 bg-muted/50 p-1 rounded-lg">
          {Object.entries(channelIcons).map(([channel, Icon]) => (
            <TabsTrigger
              key={channel}
              value={channel}
              className="text-xs data-[state=active]:bg-card data-[state=active]:shadow-sm transition-all duration-200"
            >
              <Icon className="w-3 h-3 mr-1.5" />
              {channel === "WHATSAPP" ? "WhatsApp" : channel === "SMS" ? "Messages" : channel === "INBOX" ? "HDFC Inbox" : "Email"}
            </TabsTrigger>
          ))}
        </TabsList>

        {Object.keys(channelIcons).map((channel) => (
          <TabsContent 
            key={channel} 
            value={channel} 
            className="flex-1 overflow-y-auto mt-3 space-y-2 min-h-0"
          >
            {notifications.filter((n) => n.channel === channel).length === 0 ? (
              <div className="flex items-center justify-center h-full text-muted-foreground text-sm">
                No notifications yet
              </div>
            ) : (
              notifications
                .filter((n) => n.channel === channel)
                .map((notification, index) => (
                  <div
                    key={notification.id}
                    className="bg-card border border-border rounded-lg p-3 transition-all duration-300 hover:shadow-md hover:border-accent/30 animate-scale-in"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm text-foreground truncate">
                          {notification.type.replace(/_/g, " ")}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {formatTime(notification.timestamp)}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                          {notification.message}
                        </p>
                      </div>
                      <Badge
                        variant={notification.verified ? "default" : "destructive"}
                        className={`text-[10px] shrink-0 ${
                          notification.verified 
                            ? "bg-success/10 text-success border-success/30" 
                            : "bg-destructive/10 text-destructive border-destructive/30"
                        }`}
                      >
                        {notification.verified ? (
                          <>
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Verified
                          </>
                        ) : (
                          <>
                            <XCircle className="w-3 h-3 mr-1" />
                            Unverified
                          </>
                        )}
                      </Badge>
                    </div>
                  </div>
                ))
            )}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
};

export default ReceiverPanel;
