import {
  Bot,
  Workflow,
  Target,
  Headset,
  Search,
  Plug,
} from 'lucide-react'

export const services = [
  {
    id: 'ai-agents-chatbots',
    title: 'AI Agents and Chatbots',
    description:
      'Always-on assistants that answer questions, qualify visitors and hand over to your team when a person is needed.',
    highlights: [
      'Website and messaging support at any hour',
      'Lead qualification and meeting booking',
      'Smooth handoff to your team when needed',
    ],
    icon: Bot,
  },
  {
    id: 'workflow-automation',
    title: 'Business Workflow Automation',
    description:
      'Replace repetitive manual tasks with reliable automated workflows across the tools your team already uses.',
    highlights: [
      'Data entry and document processing',
      'Approval and notification flows',
      'Connections between your existing tools',
    ],
    icon: Workflow,
  },
  {
    id: 'lead-generation',
    title: 'AI Lead Generation',
    description:
      'Find, enrich and prioritise potential customers so your sales team spends time on the most promising leads.',
    highlights: [
      'Prospect research and list building',
      'Lead enrichment and scoring',
      'Outreach sequences that stay on brand',
    ],
    icon: Target,
  },
  {
    id: 'sales-support',
    title: 'Sales and Customer Support Automation',
    description:
      'Respond faster to enquiries, follow up consistently and keep customers informed without adding headcount.',
    highlights: [
      'Instant first response to enquiries',
      'Automated follow-up reminders',
      'Ticket triage and routing',
    ],
    icon: Headset,
  },
  {
    id: 'research-automation',
    title: 'Business Research Automation',
    description:
      'Collect, summarise and organise market and competitor information so decisions rest on current data.',
    highlights: [
      'Competitor and market monitoring',
      'Summaries delivered where your team works',
      'Structured reports from scattered sources',
    ],
    icon: Search,
  },
  {
    id: 'custom-integrations',
    title: 'Custom AI Integrations',
    description:
      'Connect AI models to your software, data and internal systems with solutions built around your business.',
    highlights: [
      'Links to your CRM, databases and internal tools',
      'Custom AI features inside your products',
      'Designed around your data and access rules',
    ],
    icon: Plug,
  },
]