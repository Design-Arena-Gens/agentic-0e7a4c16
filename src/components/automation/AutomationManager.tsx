'use client';

import { FormEvent, useMemo, useState } from 'react';
import { format, parseISO } from 'date-fns';
import { useDataContext } from '@/context/DataContext';
import { AutomationCadence, AutomationRule, SocialPlatform } from '@/lib/types';

const CADENCE_OPTIONS: AutomationCadence[] = ['Daily', 'Weekly', 'Biweekly', 'Monthly'];
const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const emptyAutomation = {
  name: 'Automation name',
  description: '',
  targetPlatform: 'LinkedIn' as SocialPlatform,
  cadence: 'Weekly' as AutomationCadence,
  dayOfWeek: 2,
  timeOfDay: '09:00',
  templateId: '' as string | undefined,
  active: true,
};

export const AutomationManager = () => {
  const { automations, templates, createAutomation, toggleAutomation, runAutomationNow } = useDataContext();
  const [form, setForm] = useState(emptyAutomation);

  const canSelectDay = useMemo(() => form.cadence !== 'Daily', [form.cadence]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    createAutomation({
      name: form.name,
      description: form.description,
      targetPlatform: form.targetPlatform,
      cadence: form.cadence,
      dayOfWeek: canSelectDay ? form.dayOfWeek : undefined,
      timeOfDay: form.timeOfDay,
      templateId: form.templateId || undefined,
      active: form.active,
    });
    setForm(emptyAutomation);
  };

  const getTemplateName = (templateId?: string) => templates.find((tpl) => tpl.id === templateId)?.name ?? 'Free form';

  return (
    <div className="grid">
      <section className="card">
        <div className="card__header">
          <div>
            <h2 className="card__title">New automation</h2>
            <p className="card__subtitle">Define a repeatable sequence to keep channels up to date.</p>
          </div>
        </div>
        <form className="form-grid" onSubmit={handleSubmit}>
          <div className="form-grid form-grid--two">
            <label className="form-field">
              <span>Name</span>
              <input value={form.name} onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))} required />
            </label>
            <label className="form-field">
              <span>Target channel</span>
              <select
                value={form.targetPlatform}
                onChange={(event) => setForm((prev) => ({ ...prev, targetPlatform: event.target.value as SocialPlatform }))}
              >
                {['Twitter', 'LinkedIn', 'Instagram', 'Facebook', 'TikTok', 'YouTube'].map((platform) => (
                  <option key={platform} value={platform}>
                    {platform}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <label className="form-field">
            <span>Description</span>
            <textarea
              value={form.description}
              onChange={(event) => setForm((prev) => ({ ...prev, description: event.target.value }))}
              placeholder="What content should this rule publish?"
            />
          </label>
          <div className="form-grid form-grid--two">
            <label className="form-field">
              <span>Cadence</span>
              <select
                value={form.cadence}
                onChange={(event) => setForm((prev) => ({ ...prev, cadence: event.target.value as AutomationCadence }))}
              >
                {CADENCE_OPTIONS.map((cadence) => (
                  <option key={cadence} value={cadence}>
                    {cadence}
                  </option>
                ))}
              </select>
            </label>
            {canSelectDay && (
              <label className="form-field">
                <span>Day</span>
                <select
                  value={form.dayOfWeek ?? 1}
                  onChange={(event) => setForm((prev) => ({ ...prev, dayOfWeek: Number(event.target.value) }))}
                >
                  {DAY_NAMES.map((day, index) => (
                    <option key={day} value={index}>
                      {day}
                    </option>
                  ))}
                </select>
              </label>
            )}
          </div>
          <div className="form-grid form-grid--two">
            <label className="form-field">
              <span>Run at</span>
              <input type="time" value={form.timeOfDay} onChange={(event) => setForm((prev) => ({ ...prev, timeOfDay: event.target.value }))} />
            </label>
            <label className="form-field">
              <span>Template</span>
              <select
                value={form.templateId}
                onChange={(event) => setForm((prev) => ({ ...prev, templateId: event.target.value }))}
              >
                <option value="">Free form</option>
                {templates.map((template) => (
                  <option key={template.id} value={template.id}>
                    {template.name}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <label className="form-field form-field--inline">
            <input
              type="checkbox"
              checked={form.active}
              onChange={(event) => setForm((prev) => ({ ...prev, active: event.target.checked }))}
            />
            <span>Enable immediately</span>
          </label>
          <div className="form-actions">
            <button type="submit" className="btn btn--primary">
              Create automation
            </button>
          </div>
        </form>
      </section>

      <section className="card">
        <div className="card__header">
          <div>
            <h2 className="card__title">Automation rules</h2>
            <p className="card__subtitle">{automations.length} routines powering your publishing engine.</p>
          </div>
        </div>
        <div className="automation-table">
          {automations.map((automation) => (
            <article key={automation.id} className="automation-table__item">
              <header>
                <div>
                  <h3>{automation.name}</h3>
                  <p className="timeline__meta">{automation.description || 'No description yet'}</p>
                </div>
                <div className="automation-table__actions">
                  <button className="btn btn--ghost" onClick={() => runAutomationNow(automation.id)}>
                    Run now
                  </button>
                  <button className="btn btn--secondary" onClick={() => toggleAutomation(automation.id)}>
                    {automation.active ? 'Pause' : 'Activate'}
                  </button>
                </div>
              </header>
              <div className="automation-table__meta">
                <span className="tag">{automation.targetPlatform}</span>
                <span className="tag">{automation.cadence}</span>
                <span className="tag">Template: {getTemplateName(automation.templateId)}</span>
              </div>
              <div className="automation-table__schedule">
                <p className="timeline__meta">
                  Next run: {format(parseISO(automation.nextRunAt), 'EEE MMM d, h:mmaaa')}
                </p>
                {automation.lastRunAt && (
                  <p className="timeline__meta">
                    Last run: {format(parseISO(automation.lastRunAt), 'EEE MMM d, h:mmaaa')}
                  </p>
                )}
              </div>
              <div className="automation-table__status">
                <span className={`tag ${automation.active ? 'tag--success' : 'tag--warning'}`}>
                  {automation.active ? 'Active' : 'Paused'}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
