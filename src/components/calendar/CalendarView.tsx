'use client';

import { eachDayOfInterval, endOfMonth, format, isSameDay, isSameMonth, parseISO, startOfMonth, startOfWeek, addMonths, subMonths } from 'date-fns';
import { useMemo, useState } from 'react';
import { useDataContext } from '@/context/DataContext';
import { ScheduledPost } from '@/lib/types';

const buildDays = (reference: Date) => {
  const monthStart = startOfMonth(reference);
  const monthEnd = endOfMonth(reference);
  const interval = eachDayOfInterval({ start: startOfWeek(monthStart, { weekStartsOn: 1 }), end: startOfWeek(addMonths(monthEnd, 1), { weekStartsOn: 1 }) });
  return interval;
};

export const CalendarView = () => {
  const { posts } = useDataContext();
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());

  const days = useMemo(() => buildDays(currentMonth), [currentMonth]);

  const postsByDay = useMemo(() => {
    const map = new Map<string, ScheduledPost[]>();
    posts.forEach((post) => {
      if (!post.scheduledAt) return;
      const dayKey = format(parseISO(post.scheduledAt), 'yyyy-MM-dd');
      const existing = map.get(dayKey) ?? [];
      map.set(dayKey, [...existing, post]);
    });
    return map;
  }, [posts]);

  const selectedKey = format(selectedDate, 'yyyy-MM-dd');
  const selectedPosts = postsByDay.get(selectedKey) ?? [];

  return (
    <div className="card calendar">
      <div className="card__header">
        <div>
          <h2 className="card__title">Publishing calendar</h2>
          <p className="card__subtitle">Spot content gaps and balance channel cadence.</p>
        </div>
        <div className="calendar__actions">
          <button className="btn btn--ghost" onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}>
            ← Previous
          </button>
          <p className="calendar__month">{format(currentMonth, 'MMMM yyyy')}</p>
          <button className="btn btn--ghost" onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}>
            Next →
          </button>
        </div>
      </div>

      <div className="calendar__grid" role="grid">
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
          <div key={day} className="calendar__weekday" role="columnheader">
            {day}
          </div>
        ))}
        {days.map((day) => {
          const key = format(day, 'yyyy-MM-dd');
          const dailyPosts = postsByDay.get(key) ?? [];
          const isSelected = isSameDay(day, selectedDate);
          return (
            <button
              key={key}
              type="button"
              className={`calendar__cell ${isSameMonth(day, currentMonth) ? '' : 'calendar__cell--muted'} ${isSelected ? 'calendar__cell--selected' : ''}`}
              onClick={() => setSelectedDate(day)}
            >
              <span className="calendar__date">{format(day, 'd')}</span>
              {dailyPosts.length > 0 && <span className="calendar__badge">{dailyPosts.length}</span>}
              <div className="calendar__post-preview">
                {dailyPosts.slice(0, 2).map((post) => (
                  <span key={post.id} className="calendar__chip">
                    {post.platform}
                  </span>
                ))}
              </div>
            </button>
          );
        })}
      </div>

      <section className="calendar__details">
        <header>
          <h3>{format(selectedDate, 'EEEE, MMMM d')}</h3>
          <p className="card__subtitle">{selectedPosts.length} scheduled post(s)</p>
        </header>
        <div className="calendar__list">
          {selectedPosts.map((post) => (
            <article key={post.id} className="calendar__list-item">
              <div>
                <p className="timeline__title">{post.title}</p>
                <p className="timeline__meta">
                  {post.platform} • {post.status}
                </p>
              </div>
              <p className="timeline__meta">{post.scheduledAt ? format(parseISO(post.scheduledAt), 'h:mmaaa') : 'Unscheduled'}</p>
            </article>
          ))}
          {selectedPosts.length === 0 && <p className="card__subtitle">No posts on this day yet. Use the composer to schedule one.</p>}
        </div>
      </section>
    </div>
  );
};
