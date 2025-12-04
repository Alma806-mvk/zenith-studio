import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2, Play, Copy, Download, Zap, Clock, CheckCircle, AlertTriangle } from "lucide-react";
import { WorkflowPlatform, WorkflowGenerationRequest, WorkflowGenerationResponse } from "@shared/api";
import { useAuth } from "@/contexts/AuthContext";
import { trackEvent } from "@/lib/analytics";

interface WorkflowGeneratorProps {
  onWorkflowGenerated?: (workflow: WorkflowGenerationResponse) => void;
}

export default function WorkflowGenerator({ onWorkflowGenerated }: WorkflowGeneratorProps) {
  const { currentUser } = useAuth();
  const [input, setInput] = useState("");
  const [platform, setPlatform] = useState<WorkflowPlatform>("n8n");
  const [generating, setGenerating] = useState(false);
  const [result, setResult] = useState<WorkflowGenerationResponse | null>(null);
  const [error, setError] = useState("");

  const exampleInputs = [
    "Send Slack notification when new GitHub issue is created with high priority label",
    "Create Trello card when email arrives with specific subject line",
    "Backup database daily and send report to team channel",
    "Process uploaded CSV file and update customer records in CRM",
    "Notify team when website goes down and create incident ticket",
    "Auto-respond to customer support emails during off-hours"
  ];

  const platforms = [
    { id: 'n8n', name: 'n8n', description: 'Open-source workflows' },
    { id: 'zapier', name: 'Zapier', description: 'Popular automation' },
    { id: 'make', name: 'Make', description: 'Visual workflows' },
    { id: 'power_automate', name: 'Power Automate', description: 'Microsoft ecosystem' }
  ];

  const handleGenerate = async () => {
    if (!input.trim() || !currentUser) return;

    setGenerating(true);
    setError("");
    setResult(null);

    try {
      // Check usage limits first
      const usageResponse = await fetch(`/api/workflows/usage?userId=${currentUser.id}&platform=${platform}`);
      const usageData = await usageResponse.json();

      if (!usageData.allowed) {
        setError(usageData.message || "Usage limit reached. Please upgrade to continue.");

        // Track usage limit hit for conversion optimization
        trackEvent('usage_limit_hit', {
          platform,
          trigger: usageData.reason || 'monthly_limit_reached',
          message: usageData.message
        }, currentUser.id);

        setGenerating(false);
        return;
      }

      // Generate workflow
      const request: WorkflowGenerationRequest = {
        input: input.trim(),
        platform,
        userId: currentUser.id
      };

      const response = await fetch('/api/workflows/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(request),
      });

      const data: WorkflowGenerationResponse = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate workflow');
      }

      setResult(data);
      onWorkflowGenerated?.(data);

      // Track successful workflow generation
      trackEvent('workflow_generated', {
        platform,
        success: true,
        nodesCount: data.metadata.nodesCount,
        complexity: data.metadata.complexity,
        generationTime: data.metadata.generationTime,
        inputLength: input.trim().length
      }, currentUser.id);

    } catch (err: any) {
      setError(err.message || 'An error occurred while generating the workflow');
    } finally {
      setGenerating(false);
    }
  };

  const handleCopy = () => {
    if (result?.workflow) {
      navigator.clipboard.writeText(JSON.stringify(result.workflow, null, 2));
      // You could add a toast notification here
    }
  };

  const handleDownload = () => {
    if (result?.workflow) {
      const blob = new Blob([JSON.stringify(result.workflow, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `workflow-${platform}-${Date.now()}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Zap className="w-6 h-6 text-primary" />
          <div>
            <CardTitle>AI Workflow Generator</CardTitle>
            <CardDescription>
              Describe your automation idea in plain English and watch it come to life
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Input section */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">
              Describe your workflow in plain English:
            </label>
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Example: Send Slack notification when new GitHub issue is created..."
              rows={4}
              className="resize-none"
              disabled={generating}
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Target platform:
              </label>
              <Select value={platform} onValueChange={(value: WorkflowPlatform) => setPlatform(value)}>
                <SelectTrigger disabled={generating}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {platforms.map((p) => (
                    <SelectItem key={p.id} value={p.id}>
                      <div className="flex items-center gap-2">
                        <span>{p.name}</span>
                        <span className="text-xs text-muted-foreground">
                          {p.description}
                        </span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-end">
              <Button 
                onClick={handleGenerate}
                disabled={generating || !input.trim()}
                size="lg"
                className="w-full"
              >
                {generating ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Play className="mr-2 h-4 w-4" />
                    Generate Workflow
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>

        {/* Example inputs */}
        <div>
          <p className="text-sm font-medium mb-3">
            💡 Try these examples:
          </p>
          <div className="grid gap-2">
            {exampleInputs.map((example, index) => (
              <button
                key={index}
                onClick={() => setInput(example)}
                disabled={generating}
                className="text-left text-sm p-3 bg-muted hover:bg-muted/80 rounded-lg transition-colors disabled:opacity-50"
              >
                {example}
              </button>
            ))}
          </div>
        </div>

        {/* Error display */}
        {error && (
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* Result display */}
        {result && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <h3 className="font-semibold">Workflow Generated Successfully!</h3>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={handleCopy}>
                  <Copy className="w-4 h-4 mr-1" />
                  Copy
                </Button>
                <Button variant="outline" size="sm" onClick={handleDownload}>
                  <Download className="w-4 h-4 mr-1" />
                  Download
                </Button>
              </div>
            </div>

            {/* Metadata */}
            <div className="flex flex-wrap gap-3 text-sm">
              <Badge variant="secondary">
                {result.metadata.nodesCount} nodes
              </Badge>
              <Badge variant="secondary">
                <Clock className="w-3 h-3 mr-1" />
                {result.metadata.generationTime.toFixed(1)}s
              </Badge>
              <Badge variant="secondary">
                {result.metadata.complexity} complexity
              </Badge>
              <Badge variant="outline">
                {result.metadata.platform}
              </Badge>
            </div>

            {/* Workflow JSON */}
            <div className="bg-slate-900 rounded-lg p-4 overflow-hidden">
              <div className="flex items-center gap-2 mb-3 text-white">
                <div className="flex gap-1">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
                <span className="text-sm text-slate-400">
                  {platform}.json
                </span>
              </div>
              
              <pre className="text-white font-mono text-sm overflow-auto max-h-96">
                {JSON.stringify(result.workflow, null, 2)}
              </pre>
            </div>

            {/* Success message */}
            <Alert>
              <CheckCircle className="h-4 w-4" />
              <AlertDescription>
                This production-ready workflow can be directly imported into {platform}. 
                Copy the JSON above or download the file to get started.
              </AlertDescription>
            </Alert>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
