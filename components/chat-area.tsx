'use client';

import { useEffect, useRef } from 'react';
import { MessageBubble } from './message-bubble';

interface Message {
  id: string;
  content: string;
  isFromSupport: boolean;
  timestamp: Date;
}

interface ChatAreaProps {
  messages: Message[];
  isSimulationActive: boolean;
}

export function ChatArea({ messages, isSimulationActive }: ChatAreaProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <div className="flex-1 flex flex-col bg-background">
      <div className="flex-1 overflow-y-auto p-6 space-y-2">
        {!isSimulationActive ? (
          <div className="h-full flex items-center justify-center">
            <div className="text-center">
              <p className="text-muted-foreground text-lg mb-2">No active simulation</p>
              <p className="text-muted-foreground text-sm">
                Configure a support scenario and click &quot;Start Simulation&quot; to begin
              </p>
            </div>
          </div>
        ) : messages.length === 0 ? (
          <div className="h-full flex items-center justify-center">
            <div className="text-center">
              <p className="text-muted-foreground text-lg">Initializing customer session...</p>
              <p className="text-muted-foreground text-sm mt-2">Waiting for customer response</p>
            </div>
          </div>
        ) : (
          <>
            {messages.map((msg) => (
              <MessageBubble
                key={msg.id}
                message={msg.content}
                isFromSupport={msg.isFromSupport}
                timestamp={msg.timestamp}
              />
            ))}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>
    </div>
  );
}
