import { useState } from "react";
import { Ban, ToggleLeft, ToggleRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SimulationPanelProps {
  blockedChannels: Set<string>;
  onToggleBlock: (channel: string) => void;
  spoofEnabled: boolean;
  onToggleSpoof: () => void;
}

const channels = ["SMS", "WHATSAPP", "EMAIL", "INBOX"];

const SimulationPanel = ({
  blockedChannels,
  onToggleBlock,
  spoofEnabled,
  onToggleSpoof,
}: SimulationPanelProps) => {
  return (
    <div className="space-y-3 animate-fade-up">
      <h3 className="text-sm font-semibold text-foreground">Error Simulation Panel</h3>
      
      <div className="flex flex-wrap gap-2">
        {channels.map((channel, index) => {
          const isBlocked = blockedChannels.has(channel);
          return (
            <Button
              key={channel}
              variant={isBlocked ? "destructive" : "outline"}
              size="sm"
              onClick={() => onToggleBlock(channel)}
              className={`text-xs transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] animate-scale-in`}
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <Ban className={`w-3 h-3 mr-1.5 ${isBlocked ? "animate-pulse-soft" : ""}`} />
              {isBlocked ? "Unblock" : "Block"} {channel}
            </Button>
          );
        })}
        
        <Button
          variant={spoofEnabled ? "destructive" : "outline"}
          size="sm"
          onClick={onToggleSpoof}
          className="text-xs transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
        >
          {spoofEnabled ? (
            <ToggleRight className="w-3 h-3 mr-1.5" />
          ) : (
            <ToggleLeft className="w-3 h-3 mr-1.5" />
          )}
          Toggle Spoof
        </Button>
      </div>
    </div>
  );
};

export default SimulationPanel;
