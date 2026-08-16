/*
 * DESIGN: Desert Modernism — editorial intake panel with blueprint precision
 * PALETTE: Charcoal foundation, sandstone action, terracotta labels, cream copy
 * BEHAVIOR: Connected to tRPC quote.submit mutation backed by Resend API
 */

import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Send, AlertCircle } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';

type QuoteFormState = {
  name: string;
  email: string;
  location: string;
  lotSize: string;
  domeMix: string;
  brief: string;
};

const initialState: QuoteFormState = {
  name: '',
  email: '',
  location: '',
  lotSize: '',
  domeMix: 'Mixed 3m / 6m / 9m configuration',
  brief: '',
};

const fieldClassName =
  'mt-2 w-full rounded-sm border border-border bg-background/60 px-3 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/50 focus:border-sandstone focus:ring-1 focus:ring-sandstone/40';

export default function QuoteRequestForm() {
  const [form, setForm] = useState<QuoteFormState>(initialState);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [errors, setErrors] = useState<Partial<Record<keyof QuoteFormState, string>>>({});

  const submitMutation = trpc.quote.submit.useMutation({
    onSuccess: (data) => {
      setSubmittedMessage(data.message);
      toast.success("Quote brief submitted successfully!");
    },
    onError: (error) => {
      toast.error(error.message || "Failed to submit quote brief.");
    },
  });

  function updateField(field: keyof QuoteFormState, value: string) {
    setSubmittedMessage(null);
    setForm(current => ({ ...current, [field]: value }));
    setErrors(current => ({ ...current, [field]: undefined }));
  }

  function validate() {
    const nextErrors: Partial<Record<keyof QuoteFormState, string>> = {};
    if (!form.name.trim()) nextErrors.name = 'Please add your name.';
    if (!form.email.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email.';
    }
    if (!form.location.trim()) nextErrors.location = 'Please add the project location.';
    if (!form.lotSize.trim()) nextErrors.lotSize = 'Please add the approximate lot size.';
    if (!form.brief.trim()) nextErrors.brief = 'Tell us a little about the project.';
    return nextErrors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    submitMutation.mutate(form);
  }

  return (
    <div className="grid lg:grid-cols-[0.8fr,1.2fr] gap-8 lg:gap-12 items-start">
      <div className="space-y-6">
        <div className="border-l border-sandstone/60 pl-5">
          <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-terracotta">Project intake</div>
          <h3 className="font-display text-3xl text-foreground mt-3 leading-tight">Start with the land, then shape the dome.</h3>
          <p className="text-sm text-muted-foreground leading-relaxed mt-4 max-w-md">
            Share the first constraints of your site and we’ll submit your brief directly via Resend to our project team.
            Add your <code className="text-xs bg-secondary px-1 py-0.5 font-mono text-sandstone">RESEND_API_KEY</code> in Project Settings to enable live email delivery.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {[
            { value: '3m', label: 'small utility' },
            { value: '6m', label: 'living scale' },
            { value: '9m', label: 'gathering scale' },
            { value: '1 ha', label: 'reference lot' },
          ].map(item => (
            <div key={item.value} className="border border-border/70 bg-card/70 px-4 py-4">
              <div className="font-display text-xl text-sandstone">{item.value}</div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mt-1">{item.label}</div>
            </div>
          ))}
        </div>

        <div className="flex items-start gap-3 text-xs text-muted-foreground">
          <ArrowUpRight size={15} className="mt-0.5 shrink-0 text-terracotta" />
          <p>Powered by Resend API backend routing with automatic fallback logging.</p>
        </div>
      </div>

      <div className="border border-border bg-card/80 p-5 sm:p-7 shadow-[0_18px_60px_rgba(0,0,0,0.16)]">
        {submittedMessage ? (
          <div className="min-h-[360px] flex flex-col justify-center items-start">
            <div className="w-12 h-12 rounded-full border border-sandstone/60 flex items-center justify-center text-sandstone mb-5">
              <Check size={22} />
            </div>
            <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-terracotta">Brief transmitted</div>
            <h3 className="font-display text-3xl text-foreground mt-3">Your project brief has been received.</h3>
            <p className="text-sm text-muted-foreground leading-relaxed mt-3 max-w-md">
              {submittedMessage}
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmittedMessage(null);
                setForm(initialState);
              }}
              className="mt-7 inline-flex items-center gap-2 border border-border px-4 py-2 font-mono text-xs uppercase tracking-wider text-foreground transition-colors hover:border-sandstone hover:text-sandstone focus:outline-none focus:ring-2 focus:ring-sandstone/50"
            >
              Submit another brief
              <ArrowUpRight size={14} />
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <label className="block">
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Your name *</span>
                <input
                  type="text"
                  value={form.name}
                  onChange={event => updateField('name', event.target.value)}
                  className={fieldClassName}
                  placeholder="Name or studio"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'quote-name-error' : undefined}
                />
                {errors.name && <span id="quote-name-error" className="mt-1 block text-xs text-terracotta">{errors.name}</span>}
              </label>

              <label className="block">
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Email *</span>
                <input
                  type="email"
                  value={form.email}
                  onChange={event => updateField('email', event.target.value)}
                  className={fieldClassName}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'quote-email-error' : undefined}
                />
                {errors.email && <span id="quote-email-error" className="mt-1 block text-xs text-terracotta">{errors.email}</span>}
              </label>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <label className="block">
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Project location *</span>
                <input
                  type="text"
                  value={form.location}
                  onChange={event => updateField('location', event.target.value)}
                  className={fieldClassName}
                  placeholder="Region, country"
                  aria-invalid={Boolean(errors.location)}
                  aria-describedby={errors.location ? 'quote-location-error' : undefined}
                />
                {errors.location && <span id="quote-location-error" className="mt-1 block text-xs text-terracotta">{errors.location}</span>}
              </label>

              <label className="block">
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Approx. lot size *</span>
                <input
                  type="text"
                  value={form.lotSize}
                  onChange={event => updateField('lotSize', event.target.value)}
                  className={fieldClassName}
                  placeholder="e.g. 100m × 100m"
                  aria-invalid={Boolean(errors.lotSize)}
                  aria-describedby={errors.lotSize ? 'quote-lot-error' : undefined}
                />
                {errors.lotSize && <span id="quote-lot-error" className="mt-1 block text-xs text-terracotta">{errors.lotSize}</span>}
              </label>
            </div>

            <label className="block">
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Preferred dome mix</span>
              <select
                value={form.domeMix}
                onChange={event => updateField('domeMix', event.target.value)}
                className={fieldClassName}
              >
                <option>Mixed 3m / 6m / 9m configuration</option>
                <option>Mostly 3m utility domes</option>
                <option>Mostly 6m living domes</option>
                <option>Mostly 9m gathering domes</option>
                <option>Not sure yet — recommend a mix</option>
              </select>
            </label>

            <label className="block">
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Project brief *</span>
              <textarea
                value={form.brief}
                onChange={event => updateField('brief', event.target.value)}
                className={`${fieldClassName} min-h-32 resize-y`}
                placeholder="What should the complex include? Think rooms, climate, access, phasing, or community use."
                aria-invalid={Boolean(errors.brief)}
                aria-describedby={errors.brief ? 'quote-brief-error' : undefined}
              />
              {errors.brief && <span id="quote-brief-error" className="mt-1 block text-xs text-terracotta">{errors.brief}</span>}
            </label>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <p className="text-[11px] leading-relaxed text-muted-foreground max-w-xs">
                Required fields are marked *. Submissions are processed through Resend backend routing.
              </p>
              <button
                type="submit"
                disabled={submitMutation.isPending}
                className="inline-flex items-center justify-center gap-2 bg-sandstone px-5 py-3 font-mono text-xs uppercase tracking-wider text-background transition-all hover:bg-foreground hover:text-background active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-sandstone/70 disabled:opacity-50"
              >
                {submitMutation.isPending ? 'Sending brief...' : 'Send quote brief'}
                <Send size={14} />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
