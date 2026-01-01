'use client';

import { FormEvent, useMemo, useState } from 'react';
import { format } from 'date-fns';
import { useDataContext } from '@/context/DataContext';
import { ContentTemplate, SocialPlatform } from '@/lib/types';

const defaultSchedule = () => {
  const target = new Date();
  target.setDate(target.getDate() + 1);
  target.setHours(9, 0, 0, 0);
  return format(target, "yyyy-MM-dd'T'HH:mm");
};

const CHANNEL_OPTIONS: SocialPlatform[] = ['Twitter', 'LinkedIn', 'Instagram', 'Facebook', 'TikTok', 'YouTube'];

const extractTemplatePreview = (template: ContentTemplate | undefined) => {
  if (!template) return '';
  return [template.headlineFormula, '', template.bodyStructure, '', template.callToAction].join('\n');
};

export const PostComposer = () => {
  const { templates, composePost } = useDataContext();
  const [templateId, setTemplateId] = useState<string>(templates[0]?.id ?? '');
  const selectedTemplate = useMemo(
    () => templates.find((tpl) => tpl.id === templateId) ?? templates[0],
    [templateId, templates]
  );
  const [platform, setPlatform] = useState<SocialPlatform>('LinkedIn');
  const [title, setTitle] = useState('Campaign update');
  const [content, setContent] = useState(extractTemplatePreview(selectedTemplate));
  const [scheduledAt, setScheduledAt] = useState(defaultSchedule());
  const [isScheduling, setIsScheduling] = useState(true);

  const handleTemplateChange = (id: string) => {
    setTemplateId(id);
    const template = templates.find((tpl) => tpl.id === id);
    if (template) {
      setContent(extractTemplatePreview(template));
      setTitle(template.name);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    composePost({
      title,
      content,
      platform,
      status: isScheduling ? 'Scheduled' : 'Draft',
      scheduledAt: isScheduling ? new Date(scheduledAt).toISOString() : undefined,
      templateId: selectedTemplate?.id,
    });
    setContent(extractTemplatePreview(selectedTemplate));
  };

  return (
    <section className="card" id="post-composer">
      <div className="card__header">
        <div>
          <p className="tag">Composer</p>
          <h2 className="card__title">Create post</h2>
          <p className="card__subtitle">Generate channel-ready copy from your template library.</p>
        </div>
        <div className="badge-stack">
          <span className="tag">Templates {templates.length}</span>
        </div>
      </div>
      <form className="form-grid" onSubmit={handleSubmit}>
        <div className="form-grid form-grid--two">
          <label className="form-field">
            <span>Template</span>
            <select value={templateId} onChange={(event) => handleTemplateChange(event.target.value)}>
              {templates.map((template) => (
                <option key={template.id} value={template.id}>
                  {template.name}
                </option>
              ))}
            </select>
          </label>
          <label className="form-field">
            <span>Channel</span>
            <select value={platform} onChange={(event) => setPlatform(event.target.value as SocialPlatform)}>
              {CHANNEL_OPTIONS.map((channel) => (
                <option key={channel} value={channel}>
                  {channel}
                </option>
              ))}
            </select>
          </label>
        </div>
        <label className="form-field">
          <span>Post title</span>
          <input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Internal label" />
        </label>
        <label className="form-field">
          <span>Content</span>
          <textarea value={content} onChange={(event) => setContent(event.target.value)} />
        </label>
        <div className="form-grid form-grid--two">
          <label className="form-field">
            <span>Scheduling</span>
            <select value={isScheduling ? 'scheduled' : 'draft'} onChange={(event) => setIsScheduling(event.target.value === 'scheduled')}>
              <option value="scheduled">Schedule for later</option>
              <option value="draft">Save as draft</option>
            </select>
          </label>
          {isScheduling && (
            <label className="form-field">
              <span>Publish at</span>
              <input type="datetime-local" value={scheduledAt} onChange={(event) => setScheduledAt(event.target.value)} />
            </label>
          )}
        </div>
        <div className="form-actions">
          <button type="button" className="btn btn--ghost" onClick={() => setContent(extractTemplatePreview(selectedTemplate))}>
            Reset copy
          </button>
          <button type="submit" className="btn btn--primary">
            {isScheduling ? 'Schedule post' : 'Save draft'}
          </button>
        </div>
      </form>
    </section>
  );
};
