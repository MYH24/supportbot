'use client';

import { Button } from '@/components/ui/button';

const PRODUCTS = [
  'Windows 11',
  'Windows 10',
  'Windows Server 2022',
  'Microsoft Edge',
  'Office 365',
  'OneDrive',
];

const ISSUES = [
  'Network connectivity issues',
  'System performance degradation',
  'Application crashing',
  'Update installation failure',
  'Driver compatibility problems',
  'File sync issues',
  'Authentication errors',
  'Installation problems',
];

const SEVERITIES = ['Critical', 'High', 'Medium', 'Low'];

const TONES = ['Angry', 'Frustrated', 'Neutral', 'Polite'];

interface SetupPanelProps {
  selectedProduct: string;
  selectedIssue: string;
  selectedSeverity: string;
  selectedTone: string;
  isSimulationActive: boolean;
  onProductChange: (product: string) => void;
  onIssueChange: (issue: string) => void;
  onSeverityChange: (severity: string) => void;
  onToneChange: (tone: string) => void;
  onStartSimulation: () => void;
}

export function SetupPanel({
  selectedProduct,
  selectedIssue,
  selectedSeverity,
  selectedTone,
  isSimulationActive,
  onProductChange,
  onIssueChange,
  onSeverityChange,
  onToneChange,
  onStartSimulation,
}: SetupPanelProps) {
  return (
    <div className="w-full lg:w-80 bg-sidebar border-r border-sidebar-border flex flex-col h-full lg:h-screen overflow-y-auto">
      <div className="p-6 border-b border-sidebar-border">
        <h1 className="text-xl font-bold text-sidebar-foreground">Support Setup</h1>
        <p className="text-sm text-muted-foreground mt-1">Configure simulation parameters</p>
      </div>

      <div className="flex-1 p-6 space-y-6 overflow-y-auto">
        {/* Product Selector */}
        <div>
          <label className="block text-sm font-semibold text-sidebar-foreground mb-2">
            Product
          </label>
          <select
            value={selectedProduct}
            onChange={(e) => onProductChange(e.target.value)}
            disabled={isSimulationActive}
            className="w-full px-3 py-2 bg-sidebar-accent border border-sidebar-border rounded-md text-sidebar-foreground focus:outline-none focus:ring-2 focus:ring-sidebar-primary disabled:opacity-50"
          >
            <option value="">Select a product...</option>
            {PRODUCTS.map((product) => (
              <option key={product} value={product}>
                {product}
              </option>
            ))}
          </select>
        </div>

        {/* Issue Selector */}
        <div>
          <label className="block text-sm font-semibold text-sidebar-foreground mb-2">
            Issue Type
          </label>
          <select
            value={selectedIssue}
            onChange={(e) => onIssueChange(e.target.value)}
            disabled={isSimulationActive}
            className="w-full px-3 py-2 bg-sidebar-accent border border-sidebar-border rounded-md text-sidebar-foreground focus:outline-none focus:ring-2 focus:ring-sidebar-primary disabled:opacity-50"
          >
            <option value="">Select an issue...</option>
            {ISSUES.map((issue) => (
              <option key={issue} value={issue}>
                {issue}
              </option>
            ))}
          </select>
        </div>

        {/* Severity Selector */}
        <div>
          <label className="block text-sm font-semibold text-sidebar-foreground mb-2">
            Severity
          </label>
          <div className="grid grid-cols-2 gap-2">
            {SEVERITIES.map((severity) => (
              <button
                key={severity}
                onClick={() => onSeverityChange(severity)}
                disabled={isSimulationActive}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors disabled:opacity-50 ${
                  selectedSeverity === severity
                    ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                    : 'bg-sidebar-accent text-sidebar-foreground hover:bg-sidebar-accent/80'
                }`}
              >
                {severity}
              </button>
            ))}
          </div>
        </div>

        {/* Tone Selector */}
        <div>
          <label className="block text-sm font-semibold text-sidebar-foreground mb-2">
            Customer Tone
          </label>
          <div className="grid grid-cols-2 gap-2">
            {TONES.map((tone) => (
              <button
                key={tone}
                onClick={() => onToneChange(tone)}
                disabled={isSimulationActive}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors disabled:opacity-50 ${
                  selectedTone === tone
                    ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                    : 'bg-sidebar-accent text-sidebar-foreground hover:bg-sidebar-accent/80'
                }`}
              >
                {tone}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Start Button */}
      <div className="p-6 border-t border-sidebar-border">
        <Button
          onClick={onStartSimulation}
          disabled={!selectedProduct || !selectedIssue || !selectedSeverity || !selectedTone}
          className="w-full bg-sidebar-primary hover:bg-sidebar-primary/90 text-sidebar-primary-foreground font-semibold"
        >
          {isSimulationActive ? 'Simulation Active' : 'Start Simulation'}
        </Button>
      </div>
    </div>
  );
}
