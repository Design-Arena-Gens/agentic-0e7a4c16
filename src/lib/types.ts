export type SocialPlatform = 'Twitter' | 'LinkedIn' | 'Instagram' | 'Facebook' | 'TikTok' | 'YouTube';

export type SocialAccount = {
  id: string;
  platform: SocialPlatform;
  handle: string;
  displayName: string;
  autoPublish: boolean;
  connected: boolean;
  tokenLabel?: string;
  lastSyncedAt: string;
};

export type ContentTemplate = {
  id: string;
  name: string;
  description: string;
  tone: 'Professional' | 'Playful' | 'Inspirational' | 'Informative' | 'Conversational';
  useCases: string[];
  headlineFormula: string;
  bodyStructure: string;
  callToAction: string;
  examplePost: string;
};

export type BrandVoice = {
  persona: string;
  keywords: string[];
  doList: string[];
  dontList: string[];
};

export type PostStatus = 'Draft' | 'Scheduled' | 'Posted';

export type ScheduledPost = {
  id: string;
  title: string;
  content: string;
  platform: SocialPlatform;
  status: PostStatus;
  scheduledAt?: string;
  createdAt: string;
  templateId?: string;
  automationId?: string;
  campaign?: string;
  performance?: {
    impressions: number;
    clicks: number;
    engagements: number;
  };
};

export type AutomationCadence = 'Daily' | 'Weekly' | 'Biweekly' | 'Monthly';

export type AutomationRule = {
  id: string;
  name: string;
  description: string;
  targetPlatform: SocialPlatform;
  cadence: AutomationCadence;
  dayOfWeek?: number;
  timeOfDay: string;
  templateId?: string;
  active: boolean;
  lastRunAt?: string;
  nextRunAt: string;
};

export type Integration = {
  id: string;
  platform: SocialPlatform;
  status: 'Connected' | 'Requires Action' | 'Not Connected';
  lastCheckedAt: string;
  issues?: string[];
};

export type ContentIdea = {
  id: string;
  idea: string;
  category: string;
  keywords: string[];
  createdAt: string;
};

export type DashboardAnalytics = {
  totalScheduled: number;
  postsThisWeek: number;
  automationCoverage: number;
  averageEngagement: number;
  channelBreakdown: Array<{
    platform: SocialPlatform;
    scheduled: number;
    posted: number;
  }>;
};

export type ContentCalendarDay = {
  date: string;
  posts: ScheduledPost[];
};
