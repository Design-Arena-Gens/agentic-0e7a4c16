'use client';

import { FormEvent, useState } from 'react';
import { useDataContext } from '@/context/DataContext';
import { ContentTemplate } from '@/lib/types';

const emptyTemplate = {
  name: 'Campaign snapshot',
  description: '',
  tone: 'Professional' as ContentTemplate['tone'],
  useCases: 'Launch recap, Monthly report',
  headlineFormula: 'How [Audience] shipped [Result] with [Feature]',
  bodyStructure: 'Start with impact → Show the steps → Highlight metric → Invite to learn more',
  callToAction: 'See the playbook →',
  examplePost: '',
};

export const TemplatesManager = () => {
  const { templates, createTemplate, updateTemplate } = useDataContext();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyTemplate);

  const resetForm = () => {
    setForm(emptyTemplate);
    setEditingId(null);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const payload = {
      ...form,
      useCases: form.useCases.split(',').map((item) => item.trim()).filter(Boolean),
    };

    if (editingId) {
      updateTemplate(editingId, payload as Omit<ContentTemplate, 'id'>);
    } else {
      createTemplate(payload as Omit<ContentTemplate, 'id'>);
    }

    resetForm();
  };

  const startEditing = (template: ContentTemplate) => {
    setEditingId(template.id);
    setForm({
      name: template.name,
      description: template.description,
      tone: template.tone,
      useCases: template.useCases.join(', '),
      headlineFormula: template.headlineFormula,
      bodyStructure: template.bodyStructure,
      callToAction: template.callToAction,
      examplePost: template.examplePost,
    });
  };

  return (
    <div className="grid">
      <section className="card">
        <div className="card__header">
          <div>
            <h2 className="card__title">{editingId ? 'Update template' : 'Create new template'}</h2>
            <p className="card__subtitle">
              Define reusable structures for on-brand copy. Save best performers for future campaigns.
            </p>
          </div>
          {editingId && (
            <button type="button" className="btn btn--ghost" onClick={resetForm}>
              Cancel edit
            </button>
          )}
        </div>
        <form className="form-grid" onSubmit={handleSubmit}>
          <div className="form-grid form-grid--two">
            <label className="form-field">
              <span>Name</span>
              <input value={form.name} onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))} required />
            </label>
            <label className="form-field">
              <span>Tone</span>
              <select
                value={form.tone}
                onChange={(event) => setForm((prev) => ({ ...prev, tone: event.target.value as ContentTemplate['tone'] }))}
              >
                <option value="Professional">Professional</option>
                <option value="Playful">Playful</option>
                <option value="Inspirational">Inspirational</option>
                <option value="Informative">Informative</option>
                <option value="Conversational">Conversational</option>
              </select>
            </label>
          </div>
          <label className="form-field">
            <span>Description</span>
            <input
              value={form.description}
              onChange={(event) => setForm((prev) => ({ ...prev, description: event.target.value }))}
              placeholder="How should teammates use this template?"
            />
          </label>
          <label className="form-field">
            <span>Use cases</span>
            <input
              value={form.useCases}
              onChange={(event) => setForm((prev) => ({ ...prev, useCases: event.target.value }))}
              placeholder="Separate with commas"
            />
          </label>
          <label className="form-field">
            <span>Headline formula</span>
            <input
              value={form.headlineFormula}
              onChange={(event) => setForm((prev) => ({ ...prev, headlineFormula: event.target.value }))}
            />
          </label>
          <label className="form-field">
            <span>Body structure</span>
            <textarea
              value={form.bodyStructure}
              onChange={(event) => setForm((prev) => ({ ...prev, bodyStructure: event.target.value }))}
            />
          </label>
          <label className="form-field">
            <span>Call to action</span>
            <input
              value={form.callToAction}
              onChange={(event) => setForm((prev) => ({ ...prev, callToAction: event.target.value }))}
            />
          </label>
          <label className="form-field">
            <span>Example post</span>
            <textarea
              value={form.examplePost}
              onChange={(event) => setForm((prev) => ({ ...prev, examplePost: event.target.value }))}
            />
          </label>
          <div className="form-actions">
            <button type="submit" className="btn btn--primary">
              {editingId ? 'Save template' : 'Add template'}
            </button>
          </div>
        </form>
      </section>

      <section className="card">
        <div className="card__header">
          <div>
            <h2 className="card__title">Template library</h2>
            <p className="card__subtitle">{templates.length} structures ready to plug into automation flows.</p>
          </div>
        </div>
        <div className="template-list">
          {templates.map((template) => (
            <article key={template.id} className="template-list__item">
              <header>
                <div>
                  <h3>{template.name}</h3>
                  <p className="timeline__meta">Tone: {template.tone}</p>
                </div>
                <button className="btn btn--ghost" onClick={() => startEditing(template)}>
                  Edit
                </button>
              </header>
              <p className="card__subtitle">{template.description}</p>
              <div className="badge-stack">
                {template.useCases.map((useCase) => (
                  <span key={useCase} className="tag">
                    {useCase}
                  </span>
                ))}
              </div>
              <div className="template-list__section">
                <p className="template-label">Headline formula</p>
                <p>{template.headlineFormula}</p>
              </div>
              <div className="template-list__section">
                <p className="template-label">Structure</p>
                <p>{template.bodyStructure}</p>
              </div>
              <div className="template-list__section">
                <p className="template-label">Call to action</p>
                <p>{template.callToAction}</p>
              </div>
              {template.examplePost && (
                <div className="template-list__section">
                  <p className="template-label">Example</p>
                  <pre>{template.examplePost}</pre>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
