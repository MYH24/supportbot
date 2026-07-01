'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';

interface InputSectionProps {
  onSendMessage: (message: string) => Promise<void>;
  isDisabled: boolean;
  isLoading: boolean;
}

export function InputSection({ onSendMessage, isDisabled, isLoading }: InputSectionProps) {
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || isDisabled || isSending) return;

    setIsSending(true);
    try {
      await onSendMessage(input.trim());
      setInput('');
    } catch (error) {
      console.error('Error sending message:', error);
    } finally {
      setIsSending(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="bg-card border-t border-border p-4 space-y-3">
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Type your response to the customer..."
        disabled={isDisabled || isLoading}
        className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50 disabled:cursor-not-allowed resize-none"
        rows={3}
      />

      <div className="flex gap-2 flex-wrap">
        <Button
          onClick={handleSend}
          disabled={isDisabled || !input.trim() || isSending || isLoading}
          className="bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          {isSending ? 'Sending...' : 'Send Response'}
        </Button>

        <Button
          variant="outline"
          disabled={isDisabled}
          className="border-border text-foreground hover:bg-secondary"
        >
          Request Info
        </Button>

        <Button
          variant="outline"
          disabled={isDisabled}
          className="border-yellow-600/50 text-yellow-400 hover:bg-yellow-600/10"
        >
          Escalate
        </Button>

        <Button
          variant="outline"
          disabled={isDisabled}
          className="border-destructive/50 text-destructive hover:bg-destructive/10"
        >
          Close Ticket
        </Button>
      </div>
    </div>
  );
}
