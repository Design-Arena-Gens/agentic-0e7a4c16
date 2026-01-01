'use client';

import { useMemo } from 'react';
import { useDataContext } from '@/context/DataContext';
import { ScheduledPost } from '@/lib/types';

const calcPerformance = (posts: ScheduledPost[]) => {
  const posted = posts.filter((post) => post.status === 'Posted' && post.performance);
  const grouped = posted.reduce<Record<string, { count: number; engagements: number; impressions: number }>>(
    (acc, post) => {
      const key = post.platform;
      const base = acc[key] ?? { count: 0, engagements: 0, impressions: 0 };
      acc[key] = {
        count: base.count + 1,
        engagements: base.engagements + (post.performance?.engagements ?? 0),
        impressions: base.impressions + (post.performance?.impressions ?? 0),
      };
      return acc;
    },
    {}
  );

  return Object.entries(grouped).map(([platform, data]) => ({
    platform,
    avgEngagements: Math.round(data.engagements / data.count),
    avgImpressions: Math.round(data.impressions / data.count),
  }));
};

export const AnalyticsView = () => {
  const { analytics, posts, automations } = useDataContext();

  const performance = useMemo(() => calcPerformance(posts), [posts]);
  const automationImpact = useMemo(() => {
    const byAutomation = posts.reduce<Record<string, number>>((acc, post) => {
      if (!post.automationId) return acc;
      acc[post.automationId] = (acc[post.automationId] ?? 0) + 1;
      return acc;
    }, {});
    return automations.map((automation) => ({
      name: automation.name,
      count: byAutomation[automation.id] ?? 0,
      active: automation.active,
    }));
  }, [posts, automations]);

  const maxScheduled = Math.max(...analytics.channelBreakdown.map((channel) => channel.scheduled), 1);

  return (
    <div className="grid">
      <section className="card">
        <div className="grid grid--three">
          <article className="stat-card">
            <p className="tag">Scheduled</p>
            <p className="stat-card__value">{analytics.totalScheduled}</p>
            <p className="stat-card__label">Ready to publish</p>
          </article>
          <article className="stat-card">
            <p className="tag">This week</p>
            <p className="stat-card__value">{analytics.postsThisWeek}</p>
            <p className="stat-card__label">Across channels next 7 days</p>
          </article>
          <article className="stat-card">
            <p className="tag">Avg engagements</p>
            <p className="stat-card__value">{analytics.averageEngagement}</p>
            <p className="stat-card__label">Per recently published post</p>
          </article>
        </div>
      </section>

      <section className="card">
        <div className="card__header">
          <div>
            <h2 className="card__title">Channel coverage</h2>
            <p className="card__subtitle">Where your scheduled content is concentrated.</p>
          </div>
        </div>
        <div className="channel-coverage">
          {analytics.channelBreakdown.map((channel) => (
            <div key={channel.platform} className="channel-coverage__item">
              <div className="channel-coverage__label">
                <span className="timeline__title">{channel.platform}</span>
                <span className="timeline__meta">{channel.scheduled} scheduled • {channel.posted} published</span>
              </div>
              <div className="channel-coverage__bar" aria-hidden>
                <span style={{ width: `${(channel.scheduled / maxScheduled) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="card">
        <div className="card__header">
          <div>
            <h2 className="card__title">Performance by channel</h2>
            <p className="card__subtitle">Average engagements and impressions per live post.</p>
          </div>
        </div>
        <div className="performance-table">
          <div className="performance-table__header">
            <span>Channel</span>
            <span>Avg engagements</span>
            <span>Avg impressions</span>
          </div>
          {performance.map((row) => (
            <div key={row.platform} className="performance-table__row">
              <span>{row.platform}</span>
              <span>{row.avgEngagements.toLocaleString()}</span>
              <span>{row.avgImpressions.toLocaleString()}</span>
            </div>
          ))}
          {performance.length === 0 && <p className="card__subtitle">Publish posts to unlock performance insights.</p>}
        </div>
      </section>

      <section className="card">
        <div className="card__header">
          <div>
            <h2 className="card__title">Automation impact</h2>
            <p className="card__subtitle">How rules contribute to total scheduled posts.</p>
          </div>
        </div>
        <div className="automation-impact">
          {automationImpact.map((item) => (
            <article key={item.name} className="automation-impact__item">
              <div>
                <p className="timeline__title">{item.name}</p>
                <p className="timeline__meta">{item.count} scheduled posts</p>
              </div>
              <span className={`tag ${item.active ? 'tag--success' : 'tag--warning'}`}>
                {item.active ? 'Active' : 'Paused'}
              </span>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
