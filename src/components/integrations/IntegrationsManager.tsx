'use client';

import { useState } from 'react';
import { formatDistanceToNow, parseISO } from 'date-fns';
import { useDataContext } from '@/context/DataContext';
import { Integration, SocialPlatform } from '@/lib/types';

const statusTag = (integration: Integration) => {
  if (integration.status === 'Connected') return 'tag tag--success';
  if (integration.status === 'Requires Action') return 'tag tag--warning';
  return 'tag tag--danger';
};

export const IntegrationsManager = () => {
  const { integrations, accounts, toggleAutoPublish, connectIntegration, recordIntegrationIssue } = useDataContext();
  const [selectedPlatform, setSelectedPlatform] = useState<SocialPlatform>('Twitter');
  const [tokenLabel, setTokenLabel] = useState('');
  const [issues, setIssues] = useState('');

  const handleConnect = () => {
    connectIntegration(selectedPlatform, tokenLabel);
    setTokenLabel('');
  };

  const handleFlagIssue = () => {
    if (!issues.trim()) return;
    recordIntegrationIssue(selectedPlatform, issues.split('\n').map((issue) => issue.trim()).filter(Boolean));
    setIssues('');
  };

  return (
    <div className="grid grid--two">
      <section className="card">
        <div className="card__header">
          <div>
            <h2 className="card__title">Channel connections</h2>
            <p className="card__subtitle">Control automation access per account.</p>
          </div>
        </div>
        <div className="integrations-list">
          {accounts.map((account) => (
            <article key={account.id} className="integrations-list__item">
              <div>
                <p className="timeline__title">{account.displayName}</p>
                <p className="timeline__meta">
                  {account.platform} • Last synced {formatDistanceToNow(parseISO(account.lastSyncedAt), { addSuffix: true })}
                </p>
              </div>
              <div className="integrations-list__actions">
                <label className="toggle">
                  <input
                    type="checkbox"
                    checked={account.autoPublish}
                    onChange={() => toggleAutoPublish(account.id)}
                  />
                  <span>Auto publish</span>
                </label>
                <span className={`tag ${account.connected ? 'tag--success' : 'tag--warning'}`}>
                  {account.connected ? 'Connected' : 'Pending'}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="card">
        <div className="card__header">
          <div>
            <h2 className="card__title">Integration status</h2>
            <p className="card__subtitle">Reconnect tokens, verify scopes, and track health checks.</p>
          </div>
        </div>
        <div className="integration-status">
          {integrations.map((integration) => (
            <article key={integration.id} className="integration-status__item">
              <header>
                <div>
                  <h3>{integration.platform}</h3>
                  <p className="timeline__meta">Checked {formatDistanceToNow(parseISO(integration.lastCheckedAt), { addSuffix: true })}</p>
                </div>
                <span className={statusTag(integration)}>{integration.status}</span>
              </header>
              {integration.issues && integration.issues.length > 0 && (
                <ul className="integration-issues">
                  {integration.issues.map((issue) => (
                    <li key={issue}>{issue}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
        <div className="integration-actions">
          <div className="form-grid form-grid--two">
            <label className="form-field">
              <span>Platform</span>
              <select value={selectedPlatform} onChange={(event) => setSelectedPlatform(event.target.value as SocialPlatform)}>
                {['Twitter', 'LinkedIn', 'Instagram', 'Facebook', 'TikTok', 'YouTube'].map((platform) => (
                  <option key={platform} value={platform}>
                    {platform}
                  </option>
                ))}
              </select>
            </label>
            <label className="form-field">
              <span>Token label</span>
              <input value={tokenLabel} onChange={(event) => setTokenLabel(event.target.value)} placeholder="Descriptor for audit trail" />
            </label>
          </div>
          <div className="form-actions">
            <button className="btn btn--primary" type="button" onClick={handleConnect}>
              Mark as connected
            </button>
          </div>
          <label className="form-field">
            <span>Flag issues</span>
            <textarea value={issues} onChange={(event) => setIssues(event.target.value)} placeholder="One issue per line" />
          </label>
          <div className="form-actions">
            <button className="btn btn--secondary" type="button" onClick={handleFlagIssue}>
              Record issue
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
