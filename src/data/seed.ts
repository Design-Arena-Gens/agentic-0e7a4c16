import {
  AutomationRule,
  BrandVoice,
  ContentIdea,
  ContentTemplate,
  Integration,
  ScheduledPost,
  SocialAccount,
} from '@/lib/types';

const now = new Date();
const todayIso = now.toISOString();

export const seedAccounts: SocialAccount[] = [
  {
    id: 'acct-twitter',
    platform: 'Twitter',
    handle: '@agentic_co',
    displayName: 'Agentic Co. Twitter',
    autoPublish: true,
    connected: true,
    tokenLabel: 'Prod automation key',
    lastSyncedAt: todayIso,
  },
  {
    id: 'acct-linkedin',
    platform: 'LinkedIn',
    handle: 'agentic-co',
    displayName: 'Agentic Co. LinkedIn',
    autoPublish: false,
    connected: true,
    tokenLabel: 'Marketing Ops user',
    lastSyncedAt: todayIso,
  },
  {
    id: 'acct-instagram',
    platform: 'Instagram',
    handle: '@agentic.creative',
    displayName: 'Agentic Creative IG',
    autoPublish: false,
    connected: false,
    lastSyncedAt: todayIso,
  },
];

export const seedTemplates: ContentTemplate[] = [
  {
    id: 'tpl-launch',
    name: 'Feature Launch Spotlight',
    description: 'Announce a new feature with benefit-driven copy and CTA.',
    tone: 'Professional',
    useCases: ['Feature launch', 'Product update'],
    headlineFormula: 'New [Feature] that helps you [Benefit] ✨',
    bodyStructure:
      'Hook with the problem → Introduce how the feature solves it → Share a specific scenario → Invite to try it with a CTA.',
    callToAction: 'Discover how it works →',
    examplePost:
      'New AI Publishing Assistant that slashes scheduling time in half ✨\n\nStop copy-pasting across channels. Agentic auto-formats for every network so you can launch campaigns in minutes.\n\nReady to reclaim your calendar? Discover how it works → agentic.co/assistant',
  },
  {
    id: 'tpl-educational',
    name: 'Educational Carousel',
    description: 'Break down a complex topic into a carousel-friendly format.',
    tone: 'Informative',
    useCases: ['Educational thread', 'Carousel content'],
    headlineFormula: '3 signals your [audience] is ready for [solution]',
    bodyStructure:
      'Slide 1 sets up tension → Slides 2-4 share rapid fire insights → Final slide invites conversation or CTA.',
    callToAction: 'Save this playbook ✅',
    examplePost:
      '3 signals your RevOps team is ready for automation:\n1/ Targets keep slipping because content is bottlenecked\n2/ Brand voice changes every launch\n3/ Nobody knows what was actually published last week\n\nSave this playbook ✅',
  },
];

export const seedBrandVoice: BrandVoice = {
  persona: 'Strategic marketing partner for B2B startups scaling demand gen.',
  keywords: ['clarity', 'momentum', 'automation', 'ops-ready'],
  doList: ['Lead with outcomes', 'Ground in evidence', 'Invite collaboration'],
  dontList: ['Overpromise results', 'Use jargon for flair', 'Sound cold or robotic'],
};

export const seedPosts: ScheduledPost[] = [
  {
    id: 'post-1',
    title: 'Automation Uptime Update',
    content:
      'Automation uptime stayed at 99.98% last quarter. Teams scheduled 1,420 posts with zero manual handoffs. Here’s the checklist we use to keep every launch on track 👇',
    platform: 'LinkedIn',
    status: 'Scheduled',
    scheduledAt: new Date(now.getFullYear(), now.getMonth(), now.getDate() + 2, 14, 0).toISOString(),
    createdAt: todayIso,
    templateId: 'tpl-launch',
    campaign: 'Q1 Product Momentum',
  },
  {
    id: 'post-2',
    title: 'Ops Behind The Scenes',
    content:
      'Publishing an educational carousel this Friday. Walkthrough covers our automation QA workflow so every channel goes live without surprises. Want the checklist when it drops? 👇',
    platform: 'Twitter',
    status: 'Draft',
    createdAt: todayIso,
    templateId: 'tpl-educational',
    campaign: 'Behind The Scenes',
  },
  {
    id: 'post-3',
    title: 'Integration Reminder',
    content:
      'PSA: Meta Business Suite users—new webhook scopes go live Monday. Head to Integrations → Facebook to re-authorize so scheduled posts stay live. Takes 60 seconds.',
    platform: 'Facebook',
    status: 'Posted',
    createdAt: todayIso,
    scheduledAt: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 3, 11, 0).toISOString(),
    performance: {
      impressions: 18200,
      clicks: 1220,
      engagements: 940,
    },
  },
];

export const seedAutomations: AutomationRule[] = [
  {
    id: 'auto-ops-digest',
    name: 'Weekly Ops Digest',
    description: 'Share operations win + metric every Tuesday morning.',
    targetPlatform: 'LinkedIn',
    cadence: 'Weekly',
    dayOfWeek: 2,
    timeOfDay: '09:15',
    templateId: 'tpl-launch',
    active: true,
    lastRunAt: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 7, 9, 15).toISOString(),
    nextRunAt: new Date(now.getFullYear(), now.getMonth(), now.getDate() + (2 - now.getDay() + 7) % 7, 9, 15).toISOString(),
  },
  {
    id: 'auto-tip-friday',
    name: 'Friday Automation Tip',
    description: 'Share a tactical automation idea every other week.',
    targetPlatform: 'Twitter',
    cadence: 'Biweekly',
    dayOfWeek: 5,
    timeOfDay: '10:30',
    templateId: 'tpl-educational',
    active: true,
    lastRunAt: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 14, 10, 30).toISOString(),
    nextRunAt: new Date(now.getFullYear(), now.getMonth(), now.getDate() + (5 - now.getDay() + 14) % 14, 10, 30).toISOString(),
  },
];

export const seedIntegrations: Integration[] = [
  {
    id: 'int-twitter',
    platform: 'Twitter',
    status: 'Connected',
    lastCheckedAt: todayIso,
  },
  {
    id: 'int-linkedin',
    platform: 'LinkedIn',
    status: 'Connected',
    lastCheckedAt: todayIso,
  },
  {
    id: 'int-facebook',
    platform: 'Facebook',
    status: 'Requires Action',
    lastCheckedAt: todayIso,
    issues: ['Token expires in 3 days', 'Re-authentication required for auto publish'],
  },
  {
    id: 'int-instagram',
    platform: 'Instagram',
    status: 'Not Connected',
    lastCheckedAt: todayIso,
  },
];

export const seedIdeas: ContentIdea[] = [
  {
    id: 'idea-1',
    idea: 'Founder AMA recapping how we shipped the automation reliability dashboard.',
    category: 'Leadership',
    keywords: ['founder', 'automation reliability', 'behind the scenes'],
    createdAt: todayIso,
  },
  {
    id: 'idea-2',
    idea: 'Customer spotlight: How LoopOps uses Agentic to cut launch prep from 3 days to 3 hours.',
    category: 'Customer Story',
    keywords: ['case study', 'loopops', 'efficiency'],
    createdAt: todayIso,
  },
  {
    id: 'idea-3',
    idea: 'Thread: 5 checkpoints for stress-testing social automation before a product launch.',
    category: 'Education',
    keywords: ['checklist', 'product launch', 'automation'],
    createdAt: todayIso,
  },
];
