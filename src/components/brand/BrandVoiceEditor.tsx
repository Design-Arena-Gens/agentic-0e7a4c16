'use client';

import { FormEvent, useState } from 'react';
import { useDataContext } from '@/context/DataContext';

export const BrandVoiceEditor = () => {
  const { brandVoice, updateBrandVoice } = useDataContext();
  const [persona, setPersona] = useState(brandVoice.persona);
  const [keywords, setKeywords] = useState(brandVoice.keywords.join(', '));
  const [doList, setDoList] = useState(brandVoice.doList.join('\n'));
  const [dontList, setDontList] = useState(brandVoice.dontList.join('\n'));

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    updateBrandVoice({
      persona,
      keywords: keywords.split(',').map((item) => item.trim()).filter(Boolean),
      doList: doList.split('\n').map((item) => item.trim()).filter(Boolean),
      dontList: dontList.split('\n').map((item) => item.trim()).filter(Boolean),
    });
  };

  return (
    <section className="card">
      <div className="card__header">
        <div>
          <h2 className="card__title">Brand voice playbook</h2>
          <p className="card__subtitle">Lock in tone, language, and guardrails so automation stays on-brand.</p>
        </div>
      </div>
      <form className="form-grid" onSubmit={handleSubmit}>
        <label className="form-field">
          <span>Persona</span>
          <textarea value={persona} onChange={(event) => setPersona(event.target.value)} />
        </label>
        <label className="form-field">
          <span>Keywords</span>
          <input value={keywords} onChange={(event) => setKeywords(event.target.value)} placeholder="comma separated" />
        </label>
        <div className="form-grid form-grid--two">
          <label className="form-field">
            <span>Do this</span>
            <textarea value={doList} onChange={(event) => setDoList(event.target.value)} placeholder="One bullet per line" />
          </label>
          <label className="form-field">
            <span>Avoid this</span>
            <textarea value={dontList} onChange={(event) => setDontList(event.target.value)} placeholder="One bullet per line" />
          </label>
        </div>
        <div className="form-actions">
          <button className="btn btn--primary" type="submit">
            Save voice profile
          </button>
        </div>
      </form>
    </section>
  );
};
