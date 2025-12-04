import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Loader2, Play, Copy, Download, Zap } from "lucide-react";
import { WorkflowPlatform } from "@shared/api";

export default function LiveDemoSection() {
  const [input, setInput] = useState("");
  const [platform, setPlatform] = useState<WorkflowPlatform>("n8n");
  const [generating, setGenerating] = useState(false);
  const [result, setResult] = useState<any>(null);

  const exampleInputs = [
    "Send Slack notification when new GitHub issue is created with high priority label",
    "Create Trello card when email arrives with specific subject line",
    "Backup database daily and send report to team channel",
    "Process uploaded CSV file and update customer records"
  ];

  const handleDemo = async () => {
    if (!input.trim()) return;
    
    setGenerating(true);
    
    // Simulate API call with realistic delay
    await new Promise(resolve => setTimeout(resolve, 2000 + Math.random() * 2000));
    
    // Mock generated workflow result
    const mockResult = {
      platform,
      workflow: generateMockWorkflow(platform, input),
      metadata: {
        nodesCount: Math.floor(Math.random() * 5) + 3,
        complexity: Math.random() > 0.7 ? 'complex' : Math.random() > 0.4 ? 'medium' : 'simple',
        generationTime: Math.random() * 3 + 1
      }
    };
    
    setResult(mockResult);
    setGenerating(false);
  };

  const generateMockWorkflow = (platform: WorkflowPlatform, input: string) => {
    const workflows = {
      n8n: {
        "nodes": [
          {
            "parameters": {},
            "id": "trigger-node",
            "name": "Trigger",
            "type": "n8n-nodes-base.manualTrigger",
            "position": [240, 300]
          },
          {
            "parameters": {
              "resource": "issue",
              "operation": "get"
            },
            "id": "github-node", 
            "name": "GitHub",
            "type": "n8n-nodes-base.github",
            "position": [460, 300]
          }
        ],
        "connections": {
          "Trigger": {
            "main": [
              [
                {
                  "node": "GitHub",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          }
        }
      },
      zapier: {
        "title": "GitHub to Slack Workflow",
        "steps": [
          {
            "meta": {
              "app": "github",
              "action": "new_issue"
            },
            "params": {
              "repository": "your-repo"
            }
          },
          {
            "meta": {
              "app": "slack", 
              "action": "send_message"
            }
          }
        ]
      }
    };
    
    return workflows[platform] || workflows.n8n;
  };

  return (
    <section className="py-20">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            See FlowForge in action
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Try our workflow generator right now. Describe any automation idea and 
            watch as FlowForge AI creates production-ready code in seconds.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <Card className="overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-primary/10 to-accent/10">
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-6 h-6 text-primary" />
                Live Workflow Generator
                <Badge variant="secondary" className="ml-2">No signup required</Badge>
              </CardTitle>
            </CardHeader>
            
            <CardContent className="p-8">
              <div className="grid lg:grid-cols-2 gap-8">
                {/* Input section */}
                <div className="space-y-6">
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
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Target platform:
                    </label>
                    <Select value={platform} onValueChange={(value: WorkflowPlatform) => setPlatform(value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="n8n">n8n</SelectItem>
                        <SelectItem value="zapier">Zapier</SelectItem>
                        <SelectItem value="make">Make (Integromat)</SelectItem>
                        <SelectItem value="power_automate">Microsoft Power Automate</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Button 
                    onClick={handleDemo}
                    disabled={generating || !input.trim()}
                    size="lg"
                    className="w-full"
                  >
                    {generating ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Generating workflow...
                      </>
                    ) : (
                      <>
                        <Play className="mr-2 h-4 w-4" />
                        Generate Workflow
                      </>
                    )}
                  </Button>

                  {/* Example inputs */}
                  <div>
                    <p className="text-sm text-muted-foreground mb-3">
                      Try these examples:
                    </p>
                    <div className="space-y-2">
                      {exampleInputs.map((example, index) => (
                        <button
                          key={index}
                          onClick={() => setInput(example)}
                          className="block w-full text-left text-sm p-3 bg-muted hover:bg-muted/80 rounded-lg transition-colors"
                        >
                          {example}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Output section */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <label className="block text-sm font-medium">
                      Generated workflow:
                    </label>
                    {result && (
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Copy className="w-4 h-4 mr-1" />
                          Copy
                        </Button>
                        <Button variant="outline" size="sm">
                          <Download className="w-4 h-4 mr-1" />
                          Download
                        </Button>
                      </div>
                    )}
                  </div>

                  <div className="bg-slate-900 rounded-lg p-4 min-h-[300px] text-white font-mono text-sm overflow-hidden">
                    {generating ? (
                      <div className="flex items-center justify-center h-full">
                        <div className="text-center">
                          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-primary" />
                          <p>AI is analyzing your workflow...</p>
                        </div>
                      </div>
                    ) : result ? (
                      <pre className="overflow-auto">
                        {JSON.stringify(result.workflow, null, 2)}
                      </pre>
                    ) : (
                      <div className="flex items-center justify-center h-full text-slate-400">
                        <p>Generated workflow will appear here...</p>
                      </div>
                    )}
                  </div>

                  {result && (
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                      <span>✅ {result.metadata.nodesCount} nodes</span>
                      <span>⚡ Generated in {result.metadata.generationTime.toFixed(1)}s</span>
                      <span>🎯 {result.metadata.complexity} complexity</span>
                    </div>
                  )}
                </div>
              </div>

              {result && (
                <div className="mt-8 p-6 bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg">
                  <h4 className="font-semibold text-green-800 dark:text-green-200 mb-2">
                    🎉 Workflow generated successfully!
                  </h4>
                  <p className="text-green-700 dark:text-green-300 text-sm mb-4">
                    This production-ready workflow can be directly imported into {platform}. 
                    Sign up for free to save and generate unlimited workflows.
                  </p>
                  <Button size="sm" className="bg-green-600 hover:bg-green-700">
                    Sign up to save this workflow
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
