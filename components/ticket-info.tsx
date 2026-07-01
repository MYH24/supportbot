'use client';

interface TicketInfoProps {
  ticketId: string;
  product: string;
  issue: string;
  severity: string;
  customerTone: string;
  status: string;
}

export function TicketInfo({
  ticketId,
  product,
  issue,
  severity,
  customerTone,
  status,
}: TicketInfoProps) {
  const getSeverityColor = (sev: string) => {
    switch (sev.toLowerCase()) {
      case 'critical':
        return 'bg-destructive text-white';
      case 'high':
        return 'bg-orange-600 text-white';
      case 'medium':
        return 'bg-yellow-600 text-white';
      case 'low':
        return 'bg-green-600 text-white';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 space-y-3">
      <div>
        <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Ticket ID</p>
        <p className="font-mono text-sm text-foreground">{ticketId}</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Product</p>
          <p className="text-sm text-foreground truncate">{product || 'Not selected'}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Status</p>
          <p className="text-sm text-foreground capitalize">{status}</p>
        </div>
      </div>

      <div>
        <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Issue</p>
        <p className="text-sm text-foreground truncate">{issue || 'Not selected'}</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Severity</p>
          <span className={`inline-block px-2 py-1 rounded text-xs font-semibold ${getSeverityColor(severity)}`}>
            {severity || 'Not set'}
          </span>
        </div>
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Tone</p>
          <p className="text-sm text-foreground capitalize">{customerTone || 'Not set'}</p>
        </div>
      </div>
    </div>
  );
}
