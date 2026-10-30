# Top-tier design, development, and management

Use this for the quality bar and the way the work is run. It applies on top of the platform references.

## Design

- One job per screen. The title says what this place is. The first control does the next useful thing.
- A short type scale (four sizes is enough) and a short space scale. Headlines may be expressive. Body text stays readable, at least about 16px on the web and the platform body style on native.
- Color: a paper, an ink, one accent. Status color is not the accent. Check contrast for text and for the accent on both themes.
- Motion explains a change. It does not loop for atmosphere. Respect reduced motion.
- Empty, loading, error, and denied-permission states are designed. A blank screen is a defect.
- Icons are one set, one stroke. Labels exist where the icon is not universal. Do not ship five styles of button.
- Phone first. Then the width where a side column earns its place. Nothing clips at 320px wide. Nothing floats in a sea of margin at 1400px without a max width.
- Brand is consistent and quiet. Credit the maker once. Do not watermark every card.

## Development

- Build the path a person can finish today. Leave a seam for the next platform. Do not scaffold accounts, analytics, and a design system nobody asked to maintain.
- Name data honestly. A sample chart is labeled as a sample. An estimate is labeled as an estimate.
- Secrets stay out of the client and out of the repository. A key in a screenshot is a leaked key.
- Dependencies are few. Add one to remove a real problem, not to sound current.
- Accessibility is part of the build: focus, labels, contrast, text size, and a way to use the primary task without a gesture that has no button.
- Verify. A passing compile is not a finished screen. Look at the phone frame and the wide frame. Read the console. If a native SDK is missing, the result is source plus a sentence, not a pretended store file.

## Management

- Write the outcome, the constraint, and the non-goal before the work. A non-goal prevents a second product appearing inside the task.
- Definition of done: the flow exists in the product the person can open, the failure states are real, authorization or privacy limits are kept, and the claim about platforms matches what was actually built.
- Sequence: prove the core loop, then the second platform, then payment, then scale. Payment before a useful free loop is how products die.
- Reviews look for the person's path, not for novelty. Cut anything that does not serve the job.
- A release has a rollback. A migration can be re-run. A crash on launch blocks the release.
- Speak in product language to the owner. Tooling, ports, and file paths stay in the work notes unless they asked.

## Review checklist

- Can a new person finish the main job without a guide sitting beside them?
- Do the landing page, onboarding, settings, and tutorial all exist and match the real product?
- Is the free or first-run experience honest, and is the sample labeled as a sample?
- Do phone and wide layouts both hold?
- Are permissions, payments, and personal data limited to what the job needs, and explained in plain words?
- Did we claim a binary, a price, or a metric we did not verify?
