import React, { useState } from 'react';
import { Copy, Link as LinkIcon, MessageCircle } from 'lucide-react';
import { Toaster, toast } from 'sonner';
import { coupleNames } from './config';
import {
  PREFIXES,
  buildInviteLink,
  buildInviteMessage,
  getDisplayName,
  type PrefixCode,
} from './lib/guest';

const fieldClass =
  'w-full px-4 py-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-brand-beige-deep focus:border-transparent outline-none transition-all bg-white';
const copyButtonClass =
  'flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-full border border-brand-beige-deep text-brand-beige-deep text-sm font-medium hover:bg-brand-beige-deep hover:text-white transition-colors disabled:opacity-40 disabled:pointer-events-none';

export function AdminPage() {
  const [prefix, setPrefix] = useState<PrefixCode>('mr');
  const [guestName, setGuestName] = useState('');
  const [link, setLink] = useState('');

  const displayName = getDisplayName(prefix, guestName);
  const message = link ? buildInviteMessage(displayName, link) : '';

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (displayName) setLink(buildInviteLink(window.location.origin, prefix, guestName));
  };

  const copy = async (text: string, successMessage: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success(successMessage);
    } catch (err) {
      console.error('Failed to copy: ', err);
      toast.error('Could not copy. Please select the text and copy it manually.');
    }
  };

  return (
    <div className="min-h-screen bg-brand-ivory py-10 px-4 font-sans text-stone-800 flex items-center justify-center">
      <Toaster position="top-center" richColors />
      <main className="w-full max-w-lg bg-white rounded-2xl shadow-[0_8px_30px_rgba(59,28,34,0.1)] border border-stone-200 px-6 py-8 sm:px-8">
        <header className="text-center mb-8">
          <p className="text-4xl font-display mb-2">{coupleNames}</p>
          <h1 className="text-sm text-stone-600">Invitation link generator</h1>
        </header>

        <form onSubmit={handleGenerate} className="space-y-5">
          <div>
            <label htmlFor="prefix" className="block text-sm font-medium mb-1">
              Select Prefix
            </label>
            {/* Changing an input clears the link, so an outdated one can't be copied. */}
            <select
              id="prefix"
              value={prefix}
              onChange={(e) => {
                setPrefix(e.target.value as PrefixCode);
                setLink('');
              }}
              className={fieldClass}
            >
              {PREFIXES.map((p) => (
                <option key={p.label} value={p.code}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="guestName" className="block text-sm font-medium mb-1">
              Guest Name
            </label>
            <input
              type="text"
              id="guestName"
              autoComplete="off"
              value={guestName}
              onChange={(e) => {
                setGuestName(e.target.value);
                setLink('');
              }}
              placeholder="e.g. Sanjaya"
              className={fieldClass}
            />
          </div>

          <button
            type="submit"
            disabled={!displayName}
            className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-brand-beige-deep text-white font-medium hover:bg-brand-mocha transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <LinkIcon className="w-5 h-5" />
            Generate Link
          </button>
        </form>

        {link && (
          <section className="mt-6 space-y-4" aria-label="Generated invitation">
            <div>
              <h2 className="text-sm font-medium mb-1">Generated link</h2>
              <p className="px-4 py-3 rounded-lg bg-brand-ivory border border-stone-200 text-sm break-all select-all">
                {link}
              </p>
            </div>
            <div>
              <h2 className="text-sm font-medium mb-1">Message preview</h2>
              <p className="px-4 py-3 rounded-lg bg-brand-ivory border border-stone-200 text-sm leading-relaxed whitespace-pre-wrap break-words">
                {message}
              </p>
            </div>
          </section>
        )}

        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            disabled={!link}
            onClick={() => copy(link, 'Link copied!')}
            className={copyButtonClass}
          >
            <Copy className="w-4 h-4" />
            Copy Link Only
          </button>
          <button
            type="button"
            disabled={!link}
            onClick={() => copy(message, 'Message copied!')}
            className={copyButtonClass}
          >
            <MessageCircle className="w-4 h-4" />
            Copy Full Message
          </button>
        </div>
      </main>
    </div>
  );
}
