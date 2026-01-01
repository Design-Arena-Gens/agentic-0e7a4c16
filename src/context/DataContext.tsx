'use client';

import { createContext, useContext, useMemo } from 'react';
import {
  AutomationCadence,
  AutomationRule,
  BrandVoice,
  ContentIdea,
  ContentTemplate,
  DashboardAnalytics,
  Integration,
  ScheduledPost,
  SocialAccount,
  SocialPlatform,
} from '@/lib/types';
import { usePersistentState } from '@/hooks/usePersistentState';
import {
  seedAccounts,
  seedAutomations,
  seedBrandVoice,
  seedIdeas,
  seedIntegrations,
  seedPosts,
  seedTemplates,
} from '@/data/seed';
import { add, formatISO, nextDay, setHours, setMinutes } from 'date-fns';

const STORAGE_VERSION = 'v1-';

const STORAGE_KEYS = {
  accounts: `${STORAGE_VERSION}accounts`,
  templates: `${STORAGE_VERSION}templates`,
  posts: `${STORAGE_VERSION}posts`,
  automations: `${STORAGE_VERSION}automations`,
  brandVoice: `${STORAGE_VERSION}brandVoice`,
  integrations: `${STORAGE_VERSION}integrations`,
  ideas: `${STORAGE_VERSION}ideas`,
};

type DataContextShape = {
  accounts: SocialAccount[];
  templates: ContentTemplate[];
  posts: ScheduledPost[];
  automations: AutomationRule[];
  integrations: Integration[];
  brandVoice: BrandVoice;
  ideas: ContentIdea[];
  analytics: DashboardAnalytics;
  addAccount: (account: Omit<SocialAccount, 'id' | 'lastSyncedAt'>) => void;
  toggleAutoPublish: (accountId: string) => void;
  connectIntegration: (platform: SocialPlatform, tokenLabel?: string) => void;
  recordIntegrationIssue: (platform: SocialPlatform, issues: string[]) => void;
  createTemplate: (template: Omit<ContentTemplate, 'id'>) => void;
  updateTemplate: (templateId: string, updates: Partial<ContentTemplate>) => void;
  composePost: (post: Omit<ScheduledPost, 'id' | 'createdAt'>) => void;
  updatePostStatus: (postId: string, status: ScheduledPost['status']) => void;
  schedulePost: (postId: string, scheduledAt: string) => void;
  removePost: (postId: string) => void;
  createAutomation: (automation: Omit<AutomationRule, 'id' | 'lastRunAt' | 'nextRunAt'>) => void;
  toggleAutomation: (automationId: string) => void;
  runAutomationNow: (automationId: string) => void;
  updateBrandVoice: (voice: Partial<BrandVoice>) => void;
  addIdea: (idea: Omit<ContentIdea, 'id' | 'createdAt'>) => void;
  removeIdea: (ideaId: string) => void;
};

const DataContext = createContext<DataContextShape | undefined>(undefined);

const randomId = (prefix: string) => `${prefix}-${crypto.randomUUID()}`;

const cadenceToDays = (cadence: AutomationCadence) => {
  switch (cadence) {
    case 'Daily':
      return 1;
    case 'Weekly':
      return 7;
    case 'Biweekly':
      return 14;
    case 'Monthly':
      return 30;
    default:
      return 7;
  }
};

const calculateAnalytics = (posts: ScheduledPost[]) => {
  const now = new Date();
  const startOfWeek = add(now, { days: -now.getDay() });
  const postsThisWeek = posts.filter((post) => {
    if (!post.scheduledAt) return false;
    const scheduledDate = new Date(post.scheduledAt);
    return scheduledDate >= startOfWeek && scheduledDate <= add(startOfWeek, { days: 7 });
  }).length;

  const scheduled = posts.filter((post) => post.status === 'Scheduled').length;
  const posted = posts.filter((post) => post.status === 'Posted');
  const averageEngagement = posted.length
    ? Math.round(
        posted.reduce((acc, post) => acc + (post.performance?.engagements ?? 0), 0) / posted.length
      )
    : 0;

  const channelBreakdown = posts.reduce<DashboardAnalytics['channelBreakdown']>((acc, post) => {
    const entry = acc.find((item) => item.platform === post.platform);
    if (entry) {
      if (post.status === 'Scheduled') entry.scheduled += 1;
      if (post.status === 'Posted') entry.posted += 1;
    } else {
      acc.push({
        platform: post.platform,
        scheduled: post.status === 'Scheduled' ? 1 : 0,
        posted: post.status === 'Posted' ? 1 : 0,
      });
    }
    return acc;
  }, []);

  return {
    totalScheduled: scheduled,
    postsThisWeek,
    automationCoverage: Math.min(100, scheduled * 10 + 40),
    averageEngagement,
    channelBreakdown,
  } satisfies DashboardAnalytics;
};

export const DataProvider = ({ children }: { children: React.ReactNode }) => {
  const [accounts, setAccounts] = usePersistentState<SocialAccount[]>(STORAGE_KEYS.accounts, seedAccounts);
  const [templates, setTemplates] = usePersistentState<ContentTemplate[]>(
    STORAGE_KEYS.templates,
    seedTemplates
  );
  const [posts, setPosts] = usePersistentState<ScheduledPost[]>(STORAGE_KEYS.posts, seedPosts);
  const [automations, setAutomations] = usePersistentState<AutomationRule[]>(
    STORAGE_KEYS.automations,
    seedAutomations
  );
  const [brandVoice, setBrandVoice] = usePersistentState<BrandVoice>(
    STORAGE_KEYS.brandVoice,
    seedBrandVoice
  );
  const [integrations, setIntegrations] = usePersistentState<Integration[]>(
    STORAGE_KEYS.integrations,
    seedIntegrations
  );
  const [ideas, setIdeas] = usePersistentState<ContentIdea[]>(STORAGE_KEYS.ideas, seedIdeas);

  const analytics = useMemo(() => calculateAnalytics(posts), [posts]);

  const addAccount: DataContextShape['addAccount'] = (account) => {
    setAccounts((prev) => [
      ...prev,
      {
        ...account,
        id: randomId('acct'),
        lastSyncedAt: new Date().toISOString(),
      },
    ]);
  };

  const toggleAutoPublish: DataContextShape['toggleAutoPublish'] = (accountId) => {
    setAccounts((prev) =>
      prev.map((account) =>
        account.id === accountId
          ? {
              ...account,
              autoPublish: !account.autoPublish,
              lastSyncedAt: new Date().toISOString(),
            }
          : account
      )
    );
  };

  const connectIntegration: DataContextShape['connectIntegration'] = (platform, tokenLabel) => {
    setAccounts((prev) =>
      prev.map((account) =>
        account.platform === platform
          ? {
              ...account,
              connected: true,
              tokenLabel: tokenLabel ?? account.tokenLabel,
              lastSyncedAt: new Date().toISOString(),
            }
          : account
      )
    );

    setIntegrations((prev) =>
      prev.map((integration) =>
        integration.platform === platform
          ? {
              ...integration,
              status: 'Connected',
              issues: [],
              lastCheckedAt: new Date().toISOString(),
            }
          : integration
      )
    );
  };

  const recordIntegrationIssue: DataContextShape['recordIntegrationIssue'] = (platform, issues) => {
    setIntegrations((prev) =>
      prev.map((integration) =>
        integration.platform === platform
          ? {
              ...integration,
              status: 'Requires Action',
              issues,
              lastCheckedAt: new Date().toISOString(),
            }
          : integration
      )
    );
  };

  const createTemplate: DataContextShape['createTemplate'] = (template) => {
    setTemplates((prev) => [
      ...prev,
      {
        ...template,
        id: randomId('tpl'),
      },
    ]);
  };

  const updateTemplate: DataContextShape['updateTemplate'] = (templateId, updates) => {
    setTemplates((prev) =>
      prev.map((template) => (template.id === templateId ? { ...template, ...updates } : template))
    );
  };

  const composePost: DataContextShape['composePost'] = (post) => {
    setPosts((prev) => [
      {
        ...post,
        id: randomId('post'),
        createdAt: new Date().toISOString(),
      },
      ...prev,
    ]);
  };

  const updatePostStatus: DataContextShape['updatePostStatus'] = (postId, status) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              status,
            }
          : post
      )
    );
  };

  const schedulePost: DataContextShape['schedulePost'] = (postId, scheduledAt) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              scheduledAt,
              status: 'Scheduled',
            }
          : post
      )
    );
  };

  const removePost: DataContextShape['removePost'] = (postId) => {
    setPosts((prev) => prev.filter((post) => post.id !== postId));
  };

  const addIdea: DataContextShape['addIdea'] = (idea) => {
    setIdeas((prev) => [
      {
        ...idea,
        id: randomId('idea'),
        createdAt: new Date().toISOString(),
      },
      ...prev,
    ]);
  };

  const removeIdea: DataContextShape['removeIdea'] = (ideaId) => {
    setIdeas((prev) => prev.filter((idea) => idea.id !== ideaId));
  };

  const createAutomation: DataContextShape['createAutomation'] = (automation) => {
    const now = new Date();
    const baseDate = automation.dayOfWeek
      ? nextDay(now, automation.dayOfWeek as unknown as Day)
      : add(now, { days: cadenceToDays(automation.cadence) });

    const [hours, minutes] = automation.timeOfDay.split(':').map(Number);
    const nextRun = formatISO(setMinutes(setHours(baseDate, hours), minutes));

    setAutomations((prev) => [
      ...prev,
      {
        ...automation,
        id: randomId('auto'),
        lastRunAt: undefined,
        nextRunAt: nextRun,
      },
    ]);
  };

  const toggleAutomation: DataContextShape['toggleAutomation'] = (automationId) => {
    setAutomations((prev) =>
      prev.map((automation) =>
        automation.id === automationId
          ? {
              ...automation,
              active: !automation.active,
            }
          : automation
      )
    );
  };

  const runAutomationNow: DataContextShape['runAutomationNow'] = (automationId) => {
    const automation = automations.find((item) => item.id === automationId);
    if (!automation) return;

    const template = automation.templateId
      ? templates.find((tpl) => tpl.id === automation.templateId)
      : undefined;

    const content = template
      ? `${template.headlineFormula}\n\n${template.bodyStructure}\n\n${template.callToAction}`
      : `Automation ${automation.name} executed at ${new Date().toLocaleString()}`;

    const scheduledDate = add(new Date(), {
      days: cadenceToDays(automation.cadence),
    });
    const [hour, minute] = automation.timeOfDay.split(':').map(Number);
    const scheduledAt = formatISO(setMinutes(setHours(scheduledDate, hour), minute));

    composePost({
      title: automation.name,
      content,
      platform: automation.targetPlatform,
      status: 'Scheduled',
      scheduledAt,
      automationId,
      templateId: automation.templateId,
    });

    setAutomations((prev) =>
      prev.map((item) =>
        item.id === automationId
          ? {
              ...item,
              lastRunAt: new Date().toISOString(),
              nextRunAt: scheduledAt,
            }
          : item
      )
    );
  };

  const updateBrandVoice: DataContextShape['updateBrandVoice'] = (voice) => {
    setBrandVoice((prev) => ({
      ...prev,
      ...voice,
      keywords: voice.keywords ?? prev.keywords,
      doList: voice.doList ?? prev.doList,
      dontList: voice.dontList ?? prev.dontList,
    }));
  };

  const value: DataContextShape = {
    accounts,
    templates,
    posts,
    automations,
    integrations,
    brandVoice,
    ideas,
    analytics,
    addAccount,
    toggleAutoPublish,
    connectIntegration,
    recordIntegrationIssue,
    createTemplate,
    updateTemplate,
    composePost,
    updatePostStatus,
    schedulePost,
    removePost,
    createAutomation,
    toggleAutomation,
    runAutomationNow,
    updateBrandVoice,
    addIdea,
    removeIdea,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};

export const useDataContext = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useDataContext must be used within DataProvider');
  }
  return context;
};

type Day = 0 | 1 | 2 | 3 | 4 | 5 | 6;
