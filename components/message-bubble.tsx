'use client';

interface MessageBubbleProps {
  message: string;
  isFromSupport: boolean;
  timestamp: Date;
}

export function MessageBubble({ message, isFromSupport, timestamp }: MessageBubbleProps) {
  const timeString = timestamp.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });

  if (isFromSupport) {
    return (
      <div className="flex gap-3 mb-4">
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary flex items-center justify-center">
          <span className="text-xs font-bold text-primary-foreground">S</span>
        </div>
        <div className="flex-1 max-w-md">
          <div className="bg-primary text-primary-foreground rounded-lg p-3 shadow-lg">
            <p className="text-sm">{message}</p>
          </div>
          <p className="text-xs text-muted-foreground mt-1 ml-2">{timeString}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-3 mb-4 flex-row-reverse">
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-destructive flex items-center justify-center">
        <span className="text-xs font-bold text-white">C</span>
      </div>
      <div className="flex-1 max-w-md">
        <div className="bg-card border border-border text-foreground rounded-lg p-3 shadow-lg">
          <p className="text-sm">{message}</p>
        </div>
        <p className="text-xs text-muted-foreground mt-1 mr-2 text-right">{timeString}</p>
      </div>
    </div>
  );
}
