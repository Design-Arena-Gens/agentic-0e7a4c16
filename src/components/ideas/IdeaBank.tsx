'use client';

import { FormEvent, useState } from 'react';
import { formatDistanceToNow, parseISO } from 'date-fns';
import { useDataContext } from '@/context/DataContext';

const emptyIdea = {
  idea: '',
  category: 'Campaign',
  keywords: '',
};

export const IdeaBank = () => {
  const { ideas, addIdea, removeIdea } = useDataContext();
  const [form, setForm] = useState(emptyIdea);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    addIdea({
      idea: form.idea,
      category: form.category,
      keywords: form.keywords.split(',').map((item) => item.trim()).filter(Boolean),
    });
    setForm(emptyIdea);
  };

  return (
    <div className="grid grid--two">
      <section className="card">
        <div className="card__header">
          <div>
            <h2 className="card__title">Add campaign idea</h2>
            <p className="card__subtitle">Capture prompts that automation can convert into copy later.</p>
          </div>
        </div>
        <form className="form-grid" onSubmit={handleSubmit}>
          <label className="form-field">
            <span>Idea</span>
            <textarea value={form.idea} onChange={(event) => setForm((prev) => ({ ...prev, idea: event.target.value }))} required />
          </label>
          <div className="form-grid form-grid--two">
            <label className="form-field">
              <span>Category</span>
              <input value={form.category} onChange={(event) => setForm((prev) => ({ ...prev, category: event.target.value }))} />
            </label>
            <label className="form-field">
              <span>Keywords</span>
              <input value={form.keywords} onChange={(event) => setForm((prev) => ({ ...prev, keywords: event.target.value }))} placeholder="Comma separated" />
            </label>
          </div>
          <div className="form-actions">
            <button className="btn btn--primary" type="submit">
              Save idea
            </button>
          </div>
        </form>
      </section>

      <section className="card">
        <div className="card__header">
          <div>
            <h2 className="card__title">Idea backlog</h2>
            <p className="card__subtitle">{ideas.length} ready for production.</p>
          </div>
        </div>
        <div className="idea-list">
          {ideas.map((idea) => (
            <article key={idea.id} className="idea-list__item">
              <div>
                <p className="timeline__title">{idea.idea}</p>
                <p className="timeline__meta">
                  {idea.category} • Added {formatDistanceToNow(parseISO(idea.createdAt), { addSuffix: true })}
                </p>
                <div className="badge-stack">
                  {idea.keywords.map((keyword) => (
                    <span key={keyword} className="tag">
                      #{keyword}
                    </span>
                  ))}
                </div>
              </div>
              <button className="btn btn--ghost" onClick={() => removeIdea(idea.id)}>
                Remove
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
