import { RequestHandler } from "express";
import { WorkflowGenerationRequest, WorkflowGenerationResponse, UsageLimitResponse } from "@shared/api";

// Mock workflow templates for different platforms
const workflowTemplates = {
  n8n: {
    github_slack: {
      "nodes": [
        {
          "parameters": {},
          "id": "trigger-node",
          "name": "GitHub Trigger",
          "type": "n8n-nodes-base.githubTrigger",
          "position": [240, 300],
          "webhookId": "auto-generated"
        },
        {
          "parameters": {
            "conditions": {
              "string": [
                {
                  "value1": "={{$json[\"action\"]}}",
                  "operation": "equal",
                  "value2": "opened"
                }
              ]
            }
          },
          "id": "filter-node",
          "name": "Filter: Issue Opened",
          "type": "n8n-nodes-base.if",
          "position": [460, 300]
        },
        {
          "parameters": {
            "channel": "#general",
            "text": "🚨 New GitHub issue: {{$json[\"issue\"][\"title\"]}}\n\n{{$json[\"issue\"][\"body\"]}}\n\n👀 Assigned to: {{$json[\"issue\"][\"assignee\"][\"login\"] || 'Unassigned'}}\n🔗 View: {{$json[\"issue\"][\"html_url\"]}}"
          },
          "id": "slack-node",
          "name": "Send Slack Message",
          "type": "n8n-nodes-base.slack",
          "position": [680, 300],
          "credentials": {
            "slackApi": {
              "id": "1",
              "name": "Slack API"
            }
          }
        }
      ],
      "connections": {
        "GitHub Trigger": {
          "main": [[{
            "node": "Filter: Issue Opened",
            "type": "main",
            "index": 0
          }]]
        },
        "Filter: Issue Opened": {
          "main": [[{
            "node": "Send Slack Message",
            "type": "main",
            "index": 0
          }]]
        }
      },
      "settings": {
        "timezone": "America/New_York"
      },
      "active": false
    }
  },
  
  zapier: {
    github_slack: {
      "title": "GitHub Issue to Slack Notification",
      "description": "Send Slack notification when new GitHub issue is created",
      "steps": [
        {
          "meta": {
            "app": "github",
            "action": "new_issue"
          },
          "params": {
            "repository": "owner/repo-name",
            "trigger_fields": {
              "state": "open"
            }
          }
        },
        {
          "meta": {
            "app": "filter",
            "action": "only_continue_if"
          },
          "params": {
            "conditions": [
              {
                "field": "issue.labels",
                "operation": "contains",
                "value": "high priority"
              }
            ]
          }
        },
        {
          "meta": {
            "app": "slack",
            "action": "send_message"
          },
          "params": {
            "channel": "#general",
            "message": "🚨 High Priority Issue Created!\n\nTitle: {{issue.title}}\nDescription: {{issue.body}}\nCreated by: {{issue.user.login}}\nURL: {{issue.html_url}}"
          }
        }
      ]
    }
  },

  make: {
    github_slack: {
      "name": "GitHub to Slack Automation",
      "modules": [
        {
          "id": 1,
          "module": "github:watchIssues",
          "version": 1,
          "parameters": {
            "repository": "owner/repository",
            "events": ["opened"]
          },
          "pos": {
            "top": 100,
            "left": 100
          }
        },
        {
          "id": 2,
          "module": "builtin:filter",
          "version": 1,
          "parameters": {
            "condition": "{{1.labels}} contains high priority"
          },
          "pos": {
            "top": 100,
            "left": 300
          }
        },
        {
          "id": 3,
          "module": "slack:createMessage",
          "version": 1,
          "parameters": {
            "channel": "general",
            "text": "🚨 New high priority issue: {{1.title}}\n\nDescription: {{1.body}}\nAssignee: {{1.assignee.login}}\nURL: {{1.html_url}}"
          },
          "pos": {
            "top": 100,
            "left": 500
          }
        }
      ],
      "connections": [
        {
          "id": 1,
          "srcModuleId": 1,
          "srcPortName": "default",
          "dstModuleId": 2,
          "dstPortName": "default"
        },
        {
          "id": 2,
          "srcModuleId": 2,
          "srcPortName": "default",
          "dstModuleId": 3,
          "dstPortName": "default"
        }
      ]
    }
  },

  power_automate: {
    github_slack: {
      "definition": {
        "$schema": "https://schema.management.azure.com/providers/Microsoft.Logic/schemas/2016-06-01/workflowdefinition.json#",
        "contentVersion": "1.0.0.0",
        "triggers": {
          "When_a_new_issue_is_created": {
            "type": "ApiConnectionWebhook",
            "inputs": {
              "host": {
                "connection": {
                  "name": "@parameters('$connections')['github']['connectionId']"
                }
              },
              "body": {
                "events": ["issues"],
                "config": {
                  "url": "@{listCallbackUrl()}"
                }
              },
              "path": "/repos/@{encodeURIComponent('owner')}/@{encodeURIComponent('repo')}/hooks"
            }
          }
        },
        "actions": {
          "Condition": {
            "type": "If",
            "expression": {
              "and": [
                {
                  "contains": [
                    "@triggerBody()?['issue']?['labels']",
                    "high priority"
                  ]
                }
              ]
            },
            "actions": {
              "Post_message_in_chat_or_channel": {
                "type": "ApiConnection",
                "inputs": {
                  "host": {
                    "connection": {
                      "name": "@parameters('$connections')['teams']['connectionId']"
                    }
                  },
                  "method": "post",
                  "path": "/v1.0/teams/@{encodeURIComponent('team-id')}/channels/@{encodeURIComponent('general')}/messages",
                  "body": {
                    "body": {
                      "content": "🚨 High Priority GitHub Issue Created!\n\nTitle: @{triggerBody()?['issue']?['title']}\nDescription: @{triggerBody()?['issue']?['body']}\nCreated by: @{triggerBody()?['issue']?['user']?['login']}\nURL: @{triggerBody()?['issue']?['html_url']}"
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
};

// Mock AI workflow generation (simulates GPT-4 response)
const generateWorkflowMock = async (request: WorkflowGenerationRequest): Promise<any> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1500 + Math.random() * 2000));

  // Determine workflow type based on input
  let workflowType = 'github_slack'; // Default

  if (request.input.toLowerCase().includes('trello') && request.input.toLowerCase().includes('email')) {
    workflowType = 'email_trello';
  } else if (request.input.toLowerCase().includes('database') && request.input.toLowerCase().includes('backup')) {
    workflowType = 'database_backup';
  } else if (request.input.toLowerCase().includes('csv') && request.input.toLowerCase().includes('customer')) {
    workflowType = 'csv_processing';
  }

  // Get template for platform
  const template = workflowTemplates[request.platform]?.[workflowType] || workflowTemplates[request.platform]?.github_slack;

  if (!template) {
    throw new Error(`No template available for platform: ${request.platform}`);
  }

  return template;
};

// Calculate complexity based on workflow
const calculateComplexity = (workflow: any): 'simple' | 'medium' | 'complex' => {
  let nodeCount = 0;
  
  if (workflow.nodes) {
    nodeCount = workflow.nodes.length;
  } else if (workflow.steps) {
    nodeCount = workflow.steps.length;
  } else if (workflow.modules) {
    nodeCount = workflow.modules.length;
  } else if (workflow.definition?.actions) {
    nodeCount = Object.keys(workflow.definition.actions).length;
  }

  if (nodeCount <= 3) return 'simple';
  if (nodeCount <= 6) return 'medium';
  return 'complex';
};

// Generate workflow endpoint
export const handleGenerateWorkflow: RequestHandler = async (req, res) => {
  try {
    const { input, platform, userId } = req.body as WorkflowGenerationRequest;

    if (!input || !platform || !userId) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: input, platform, userId'
      });
    }

    if (input.length < 10) {
      return res.status(400).json({
        success: false,
        error: 'Please provide a more detailed workflow description (at least 10 characters)'
      });
    }

    const startTime = Date.now();

    // Generate workflow using mock AI
    const workflow = await generateWorkflowMock({ input, platform, userId });
    
    const generationTime = (Date.now() - startTime) / 1000;
    const complexity = calculateComplexity(workflow);

    let nodeCount = 0;
    if (workflow.nodes) nodeCount = workflow.nodes.length;
    else if (workflow.steps) nodeCount = workflow.steps.length;
    else if (workflow.modules) nodeCount = workflow.modules.length;
    else if (workflow.definition?.actions) nodeCount = Object.keys(workflow.definition.actions).length;

    const response: WorkflowGenerationResponse = {
      success: true,
      workflow,
      metadata: {
        platform,
        nodesCount: nodeCount,
        complexity,
        generationTime
      }
    };

    res.json(response);

  } catch (error: any) {
    console.error('Workflow generation error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Workflow generation failed'
    });
  }
};

// Check usage limits endpoint
export const handleCheckUsage: RequestHandler = async (req, res) => {
  try {
    const { userId, platform } = req.query;

    if (!userId || !platform) {
      return res.status(400).json({
        success: false,
        error: 'Missing userId or platform'
      });
    }

    // Mock usage check - in real implementation, this would check Firestore
    // For demo purposes, always allow with some remaining usage
    const mockUsage = {
      used: Math.floor(Math.random() * 3), // Random usage 0-2
      limit: 10 // Default limit for demo
    };

    const remaining = mockUsage.limit - mockUsage.used;
    const allowed = remaining > 0;

    const response: UsageLimitResponse = {
      allowed,
      remaining,
      willTriggerConversion: remaining <= 1,
      message: allowed ? 
        `${remaining} workflows remaining this month` : 
        'Usage limit reached. Upgrade to Pro for unlimited workflows!',
      reason: allowed ? undefined : 'monthly_limit_reached'
    };

    res.json(response);

  } catch (error: any) {
    console.error('Usage check error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Usage check failed'
    });
  }
};
