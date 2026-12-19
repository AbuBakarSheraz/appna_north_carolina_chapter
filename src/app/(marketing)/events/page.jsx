
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  CalendarDays,
  Loader2,
  MapPin,
  Ticket,
} from 'lucide-react';
import { listEvents } from '../../../lib/events';

function formatDate(value) {
  return new Date(value).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export default function EventsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;

    async function fetchEvents() {
      try {
        const { data } = await listEvents();

        if (mounted) {
          setEvents(data || []);
        }
      } catch (err) {
        console.error('Failed to fetch events:', err);

        if (mounted) {
          setError('Unable to load events. Please try again later.');
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }

    fetchEvents();

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <main className="min-h-screen bg-[#f8f9fb] px-4 py-10 sm:px-8">
      <section className="mx-auto max-w-6xl">

        {/* Page Header */}
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-widest text-[#7a1f3d]">
            APPNA NC
          </p>

          <h1 className="mt-1 text-3xl font-semibold text-gray-950 sm:text-4xl">
            Event Tickets
          </h1>

          <p className="mt-2 text-gray-600">
            Explore our upcoming events and reserve your tickets.
          </p>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="flex h-56 items-center justify-center">
            <Loader2 className="animate-spin text-[#7a1f3d]" size={32} />
          </div>

        ) : error ? (
          <div className="rounded-lg border border-red-200 bg-white p-10 text-center text-red-600">
            {error}
          </div>

        ) : events.length === 0 ? (
          <section className="mx-auto flex max-w-6xl flex-col items-center justify-center py-24 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gray-100">
              <CalendarDays className="h-7 w-7 text-gray-500" />
            </div>

            <h2 className="text-2xl font-bold text-gray-900">
              No Upcoming Events
            </h2>

            <p className="mt-2 text-gray-600">
              There are no published ticketed events at the moment.
              Please check back soon!
            </p>
          </section>

        ) : (
          /* Events Grid */
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <Link
                key={event.id}
                href={`/events/${event.slug}`}
                className="group overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                {/* Event Banner */}
                <div className="aspect-[16/9] bg-gray-100">
                  {event.bannerImage ? (
                    <img
                      src={event.bannerImage}
                      alt={event.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-[#7a1f3d]/10 text-[#7a1f3d]">
                      <Ticket size={38} />
                    </div>
                  )}
                </div>

                {/* Event Details */}
                <div className="p-5">
                  <div className="mb-3 inline-flex rounded-full bg-[#7a1f3d]/10 px-3 py-1 text-xs font-semibold text-[#7a1f3d]">
                    ${event.ticketPrice} USD
                  </div>

                  <h2 className="text-lg font-semibold text-gray-950 transition group-hover:text-[#7a1f3d]">
                    {event.title}
                  </h2>

                  <div className="mt-3 space-y-2 text-sm text-gray-500">
                    <p className="flex items-center gap-2">
                      <CalendarDays size={15} />
                      {formatDate(event.date)} | {event.startTime}
                    </p>

                    <p className="flex items-center gap-2">
                      <MapPin size={15} />
                      {event.venue}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-gray-100 pt-4 text-sm font-semibold text-[#7a1f3d]">
                    View Event & Get Tickets →
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
