'use client';

import { useState, useCallback } from 'react';
import { SetupPanel } from './setup-panel';
import { ChatArea } from './chat-area';
import { InputSection } from './input-section';
import { TicketInfo } from './ticket-info';

interface Message {
  id: string;
  content: string;
  isFromSupport: boolean;
  timestamp: Date;
}

export function SupportDashboard() {
  const [selectedProduct, setSelectedProduct] = useState('');
  const [selectedIssue, setSelectedIssue] = useState('');
  const [selectedSeverity, setSelectedSeverity] = useState('');
  const [selectedTone, setSelectedTone] = useState('');
  const [isSimulationActive, setIsSimulationActive] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [ticketId, setTicketId] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Generate a ticket ID
  const generateTicketId = () => {
    return `TKT-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
  };

  // Get initial customer message based on selections
  const getInitialCustomerMessage = useCallback(() => {
    const toneDescriptions: Record<string, string> = {
      Angry: "I'm extremely frustrated with this issue!",
      Frustrated: "This is really frustrating, I need help ASAP!",
      Neutral: 'I have a technical issue I need assistance with.',
      Polite: 'Hello, could you please help me with this issue?',
    };

    const messages: Record<string, string> = {
      'Windows 11': {
        'Network connectivity issues':
          "My Windows 11 won't connect to the internet anymore. " + toneDescriptions[selectedTone],
        'System performance degradation':
          'Windows 11 is running so slowly, I can barely use it. ' + toneDescriptions[selectedTone],
        'Application crashing':
          'My applications keep crashing randomly. ' + toneDescriptions[selectedTone],
        'Update installation failure':
          'The latest update failed and now my system is broken. ' + toneDescriptions[selectedTone],
        'Driver compatibility problems':
          'My drivers are not working properly with Windows 11. ' + toneDescriptions[selectedTone],
        'File sync issues':
          "My files aren't syncing properly. " + toneDescriptions[selectedTone],
        'Authentication errors':
          'I cannot log in to my account. ' + toneDescriptions[selectedTone],
        'Installation problems': 'I cannot install Windows 11. ' + toneDescriptions[selectedTone],
      },
      'Windows 10': {
        'Network connectivity issues':
          "I can't connect to Wi-Fi on Windows 10. " + toneDescriptions[selectedTone],
        'System performance degradation':
          'My Windows 10 is extremely slow. ' + toneDescriptions[selectedTone],
        'Application crashing':
          'Applications keep closing unexpectedly. ' + toneDescriptions[selectedTone],
        'Update installation failure':
          'Windows 10 update keeps failing. ' + toneDescriptions[selectedTone],
        'Driver compatibility problems':
          'Device drivers are not working. ' + toneDescriptions[selectedTone],
        'File sync issues': 'OneDrive sync is broken. ' + toneDescriptions[selectedTone],
        'Authentication errors':
          'I cannot access my Microsoft account. ' + toneDescriptions[selectedTone],
        'Installation problems': 'Installation stuck at 99%. ' + toneDescriptions[selectedTone],
      },
      'Windows Server 2022': {
        'Network connectivity issues':
          'Server network is down. ' + toneDescriptions[selectedTone],
        'System performance degradation':
          'Server performance has degraded significantly. ' + toneDescriptions[selectedTone],
        'Application crashing':
          'Applications are crashing on the server. ' + toneDescriptions[selectedTone],
        'Update installation failure':
          'Server update failed. ' + toneDescriptions[selectedTone],
        'Driver compatibility problems':
          'Hardware drivers are incompatible. ' + toneDescriptions[selectedTone],
        'File sync issues': 'File replication is failing. ' + toneDescriptions[selectedTone],
        'Authentication errors':
          'Authentication service is down. ' + toneDescriptions[selectedTone],
        'Installation problems': 'Server installation failed. ' + toneDescriptions[selectedTone],
      },
      'Microsoft Edge': {
        'Network connectivity issues':
          'Edge cannot connect to websites. ' + toneDescriptions[selectedTone],
        'System performance degradation':
          'Edge is running very slowly. ' + toneDescriptions[selectedTone],
        'Application crashing': 'Edge crashes when I open it. ' + toneDescriptions[selectedTone],
        'Update installation failure':
          'Edge update failed. ' + toneDescriptions[selectedTone],
        'Driver compatibility problems':
          'Extension compatibility issues. ' + toneDescriptions[selectedTone],
        'File sync issues': 'Sync is not working. ' + toneDescriptions[selectedTone],
        'Authentication errors':
          'Cannot sign in to Edge. ' + toneDescriptions[selectedTone],
        'Installation problems': 'Edge installation failed. ' + toneDescriptions[selectedTone],
      },
      'Office 365': {
        'Network connectivity issues':
          'Office 365 cannot connect online. ' + toneDescriptions[selectedTone],
        'System performance degradation':
          'Office 365 apps are very slow. ' + toneDescriptions[selectedTone],
        'Application crashing':
          'Office applications crash frequently. ' + toneDescriptions[selectedTone],
        'Update installation failure':
          'Office update failed. ' + toneDescriptions[selectedTone],
        'Driver compatibility problems':
          'Printer drivers not working with Office. ' + toneDescriptions[selectedTone],
        'File sync issues': 'OneDrive sync broken in Office. ' + toneDescriptions[selectedTone],
        'Authentication errors':
          'Cannot sign into Office 365. ' + toneDescriptions[selectedTone],
        'Installation problems': 'Office installation failed. ' + toneDescriptions[selectedTone],
      },
      OneDrive: {
        'Network connectivity issues':
          'OneDrive sync not working. ' + toneDescriptions[selectedTone],
        'System performance degradation':
          'OneDrive is slowing down my computer. ' + toneDescriptions[selectedTone],
        'Application crashing':
          'OneDrive keeps crashing. ' + toneDescriptions[selectedTone],
        'Update installation failure':
          'OneDrive update failed. ' + toneDescriptions[selectedTone],
        'Driver compatibility problems':
          'Storage device compatibility issues. ' + toneDescriptions[selectedTone],
        'File sync issues': 'My files are not syncing. ' + toneDescriptions[selectedTone],
        'Authentication errors':
          'Cannot sign in to OneDrive. ' + toneDescriptions[selectedTone],
        'Installation problems': 'OneDrive installation failed. ' + toneDescriptions[selectedTone],
      },
    };

    return (
      messages[selectedProduct]?.[selectedIssue] ||
      'I need help with ' + selectedProduct + '.'
    );
  }, [selectedProduct, selectedIssue, selectedTone]);

  const handleStartSimulation = async () => {
    const newTicketId = generateTicketId();
    setTicketId(newTicketId);
    setIsSimulationActive(true);
    setMessages([]);
    setIsLoading(true);

    // Simulate a small delay before customer message appears
    setTimeout(() => {
      const customerMessage: Message = {
        id: '1',
        content: getInitialCustomerMessage(),
        isFromSupport: false,
        timestamp: new Date(),
      };
      setMessages([customerMessage]);
      setIsLoading(false);
    }, 800);
  };

  const handleSendMessage = async (messageContent: string) => {
    // Add support message to chat
    const supportMessage: Message = {
      id: `msg-${Date.now()}-support`,
      content: messageContent,
      isFromSupport: true,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, supportMessage]);
    setIsLoading(true);

    // Simulate API call to get customer response
    // In a real implementation, this would call your API
    const customerResponses: Record<string, string[]> = {
      high: [
        "I've already tried that, it didn't work!",
        'How long is this going to take? I need my system working NOW!',
        'This is unacceptable! I should not have to deal with this!',
      ],
      medium: [
        'Okay, let me try that and see what happens.',
        'That sounds reasonable. What should I do next?',
        'I appreciate your help. Let me give that a try.',
      ],
      low: [
        'Thank you for your assistance. That worked!',
        'Great! Your help has been very valuable.',
        'I appreciate your patience in helping me resolve this.',
      ],
    };

    const severityLevel =
      selectedSeverity.toLowerCase() === 'critical' || selectedSeverity.toLowerCase() === 'high'
        ? 'high'
        : selectedSeverity.toLowerCase() === 'medium'
          ? 'medium'
          : 'low';

    const responses = customerResponses[severityLevel] || customerResponses.medium;
    const randomResponse = responses[Math.floor(Math.random() * responses.length)];

    setTimeout(() => {
      const customerMessage: Message = {
        id: `msg-${Date.now()}-customer`,
        content: randomResponse,
        isFromSupport: false,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, customerMessage]);
      setIsLoading(false);
    }, 1200);
  };

  return (
    <div className="flex h-screen bg-background">
      {/* Setup Panel - Sidebar */}
      <div className="hidden lg:block">
        <SetupPanel
          selectedProduct={selectedProduct}
          selectedIssue={selectedIssue}
          selectedSeverity={selectedSeverity}
          selectedTone={selectedTone}
          isSimulationActive={isSimulationActive}
          onProductChange={setSelectedProduct}
          onIssueChange={setSelectedIssue}
          onSeverityChange={setSelectedSeverity}
          onToneChange={setSelectedTone}
          onStartSimulation={handleStartSimulation}
        />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header with Ticket Info */}
        <div className="bg-card border-b border-border p-4 lg:p-6">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Support Session</h2>
              <p className="text-sm text-muted-foreground mt-1">
                {isSimulationActive ? 'Active' : 'Configure and start'} simulation
              </p>
            </div>
            {isSimulationActive && (
              <button
                onClick={() => {
                  setIsSimulationActive(false);
                  setMessages([]);
                  setTicketId('');
                }}
                className="px-4 py-2 bg-destructive/10 text-destructive border border-destructive/50 rounded-lg hover:bg-destructive/20 transition-colors text-sm font-medium"
              >
                End Session
              </button>
            )}
          </div>
        </div>

        {/* Ticket Info Panel */}
        {isSimulationActive && (
          <div className="bg-background p-4 lg:p-6 border-b border-border overflow-y-auto max-h-32">
            <TicketInfo
              ticketId={ticketId}
              product={selectedProduct}
              issue={selectedIssue}
              severity={selectedSeverity}
              customerTone={selectedTone}
              status={isSimulationActive ? 'Active' : 'Pending'}
            />
          </div>
        )}

        {/* Chat Area */}
        <ChatArea messages={messages} isSimulationActive={isSimulationActive} />

        {/* Input Section */}
        {isSimulationActive && (
          <InputSection
            onSendMessage={handleSendMessage}
            isDisabled={isLoading}
            isLoading={isLoading}
          />
        )}

        {/* Mobile Setup Panel - Below Header */}
        <div className="lg:hidden border-b border-border overflow-y-auto max-h-60">
          {!isSimulationActive && (
            <div className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Product
                </label>
                <select
                  value={selectedProduct}
                  onChange={(e) => setSelectedProduct(e.target.value)}
                  className="w-full px-3 py-2 bg-muted border border-border rounded-md text-foreground"
                >
                  <option value="">Select a product...</option>
                  {[
                    'Windows 11',
                    'Windows 10',
                    'Windows Server 2022',
                    'Microsoft Edge',
                    'Office 365',
                    'OneDrive',
                  ].map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Issue Type
                </label>
                <select
                  value={selectedIssue}
                  onChange={(e) => setSelectedIssue(e.target.value)}
                  className="w-full px-3 py-2 bg-muted border border-border rounded-md text-foreground"
                >
                  <option value="">Select an issue...</option>
                  {[
                    'Network connectivity issues',
                    'System performance degradation',
                    'Application crashing',
                    'Update installation failure',
                    'Driver compatibility problems',
                    'File sync issues',
                    'Authentication errors',
                    'Installation problems',
                  ].map((i) => (
                    <option key={i} value={i}>
                      {i}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Severity
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {['Critical', 'High', 'Medium', 'Low'].map((sev) => (
                    <button
                      key={sev}
                      onClick={() => setSelectedSeverity(sev)}
                      className={`px-3 py-2 rounded text-sm font-medium ${
                        selectedSeverity === sev
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted text-foreground'
                      }`}
                    >
                      {sev}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Customer Tone
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {['Angry', 'Frustrated', 'Neutral', 'Polite'].map((tone) => (
                    <button
                      key={tone}
                      onClick={() => setSelectedTone(tone)}
                      className={`px-3 py-2 rounded text-sm font-medium ${
                        selectedTone === tone
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted text-foreground'
                      }`}
                    >
                      {tone}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleStartSimulation}
                disabled={
                  !selectedProduct || !selectedIssue || !selectedSeverity || !selectedTone
                }
                className="w-full px-4 py-2 bg-primary hover:bg-primary/90 disabled:opacity-50 text-primary-foreground rounded-lg font-semibold"
              >
                Start Simulation
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
