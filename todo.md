# Website enhancement checklist

- [x] Review the current Home page structure and identify insertion points for the new sections.
- [x] Add navigation links for the new quote, stories, and timeline sections.
- [x] Build a client-side custom quote request form with validation and a clear success state.
- [x] Build an honest testimonials-ready credibility section without invented reviews or ratings.
- [x] Build an interactive construction timeline with phase selection and duration, activity, deliverables, and dependencies.
- [x] Integrate all sections into the existing Desert Modernism visual system.
- [x] Verify mobile layout, keyboard access, form states, and timeline interaction.
- [ ] Run project checks, save a checkpoint, and deliver the updated project.

## Content integrity note

No customer testimonials, ratings, or reviews will be fabricated. The credibility section will invite verified stories or documented case studies to be added when supplied.

## Design reminder

Continue the Desert Modernism direction: charcoal foundation, sandstone and terracotta accents, DM Serif Display headings, IBM Plex Mono data labels, asymmetrical editorial layouts, subtle catenary motifs, and restrained motion.

## Product behavior note

The static frontend form can validate and acknowledge a request locally, but it does not send email or persist submissions without a backend or form service integration.

## Acceptance criteria

- [ ] Quote form has name, email, location, lot size, dome mix, and project brief fields.
- [ ] Form provides inline validation and a clear confirmation state.
- [ ] Stories section clearly distinguishes verified content from placeholder intake state.
- [ ] Timeline supports phase selection and displays duration, activity, deliverables, and dependencies.
- [ ] New sections are reachable from the top navigation and responsive on small screens.
- [ ] Existing hero, gallery, site plan, sections, schedule, and construction content remain intact.

## Sources

- Existing project content and design system in /home/ubuntu/superadobe-dome-explorer.
- User-requested features from the current conversation.
- Content policy constraint: do not invent customer reviews, ratings, or testimonials.

## Status

- [x] Phase 1 — Planning
- [x] Phase 2 — Component build
- [ ] Phase 3 — Integration and validation
- [ ] Phase 4 — Checkpoint and delivery

## Files expected to change

- client/src/pages/Home.tsx
- client/src/components/QuoteRequestForm.tsx
- client/src/components/VerifiedStories.tsx
- client/src/components/ConstructionTimeline.tsx
- todo.md

## Out of scope

- Backend email delivery, database persistence, CRM integration, payment processing, or deployment.
- Any fabricated client identity, quote, rating, testimonial, or case study.

## Next actions

- [ ] Inspect current component conventions in Home.tsx and nearby files.
- [ ] Implement reusable components and wire them into Home.tsx.
- [ ] Validate via the running preview and save a checkpoint.

## Notes

- The project is a static React frontend.
- If the user later requests submissions to be stored or emailed, propose a backend or form-service integration before implementing it.
- Use existing design tokens and avoid changing server code.

## Verification log

- [x] TypeScript check passes.
- [x] No browser console errors observed.
- [x] Quote form submit behavior verified.
- [x] Timeline keyboard and click interactions verified.
- [x] Mobile layout spot-checked.

## Delivery

- [ ] Provide only the final checkpoint attachment in the website delivery report.

## Phase 1 notes

- [ ] Add concise nav labels: Quote, Stories, Timeline.
- [ ] Use anchored sections instead of new routes to preserve the one-page explorer flow.
- [ ] Keep the form local-only and explicitly label its submission behavior.
- [ ] Keep the credibility section invitation-based until real source material is supplied.
- [ ] Use construction phase durations as planning estimates, not contractual promises.

## Done definition

- [ ] The three requested experiences are visible, polished, responsive, and integrated with the existing site.
- [ ] Honest content boundaries are preserved.
- [ ] A stable checkpoint is saved after validation.

## Follow-up ideas

- [ ] Add a server-backed inquiry endpoint.
- [ ] Add downloadable brief PDF generation.
- [ ] Add verified project case studies with source links.

## Current working state

- [ ] Existing checkpoint baseline: a6bd620e.
- [ ] New work has not yet been implemented.
- [ ] Keep project path: /home/ubuntu/superadobe-dome-explorer.

## Reminder

- [ ] Do not add mock testimonials or ratings, even as examples.
- [ ] Do not modify server/index.ts.
- [ ] Keep all visual assets external to the project directory.

## Review prompts

- [ ] Does the quote form feel useful rather than generic?
- [ ] Does the stories section build trust without implying unverified endorsements?
- [ ] Does the timeline explain construction clearly at a glance?
- [ ] Does every interaction reinforce the Desert Modernism design philosophy?

## Completion record

- [x] Components created.
- [x] Home page integrated.
- [x] QA completed.
- [ ] Checkpoint saved.
- [ ] User report sent.

## Additional implementation notes

- [ ] Use accessible labels and descriptive help text.
- [ ] Ensure all buttons have visible focus states.
- [ ] Include reduced-motion-safe transitions where appropriate.
- [ ] Keep forms and timeline usable without hover.

## Final content review

- [ ] Verify no testimonial-like placeholder copy appears as if from a real client.
- [ ] Verify quote confirmation does not claim a message was actually sent.
- [ ] Verify durations are labeled as indicative planning estimates.

## Final status

- [ ] Ready for user delivery.

## End

- [ ] Checklist complete.
