import type { PromptTemplate } from '@/lib/prompt'

const finish = 'Read the related code first. Follow the existing patterns, tokens, and components. When done, list the files you changed and how to test them.'

export default [
  {
    group: 'Build',
    title: 'Landing page',
    description: 'A marketing page from scratch, with a clear visual direction.',
    text: `Build a landing page for {{product name}} using {{technology}}.

What it does: {{what this product does}}
Main visitors: {{who visits}}
The one action I want: {{primary action}}
Visual direction: {{style, colors, and sites you like}}

Before writing code, propose the order of the page sections and why each one is there. Remove any section that does not help visitors decide.

Requirements:
- The main heading states a specific benefit, not a generic slogan.
- Only one primary button per screen.
- Do not invent testimonials, numbers, or customer logos. Mark the spot with [fill in].
- Looks right from 375 px to 1440 px, with no horizontal scrolling.
- Text contrast meets WCAG AA, and everything works with a keyboard.
- Images have fixed dimensions so the layout does not shift.`,
  },
  {
    group: 'Build',
    title: 'Dashboard',
    description: 'A data view that answers questions, not just a pile of charts.',
    text: `Design and build the {{dashboard name}} dashboard using {{technology}}.

Users: {{user role}}
Questions it must answer in 5 seconds: {{main questions}}
Available data: {{list of data and its shape}}

For each chart, explain which question it answers and why you chose that form. Drop any chart that answers nothing.

Requirements:
- The most important numbers come first, with something to compare them to.
- Include loading, empty, and error states.
- Series colors stay consistent across charts and are never the only difference.
- Bar value axes start at zero, and units are always shown.
- Tables and filters still work on a phone.`,
  },
  {
    group: 'Build',
    title: 'Reusable component',
    description: 'A component with a small API and every state covered.',
    text: `Build a {{component name}} component using {{technology}}.

Used for: {{need}}
Variants that are truly needed: {{variants}}

First check whether the project already has a similar component or a primitive to build on.

Requirements:
- As few props as possible, with sensible defaults.
- Handle hover, focus, active, disabled, loading, and error states where relevant.
- Follow the keyboard patterns and ARIA attributes in the WAI-ARIA APG.
- Long text and empty content do not break the layout.
- Include one usage example and tests for its most important behavior.

${finish}`,
  },
  {
    group: 'Build',
    title: 'Form',
    description: 'A short form with helpful validation.',
    text: `Build a {{form purpose}} form using {{technology}}.

Data needed: {{list of fields}}
What happens after submitting: {{result}}

Challenge every field first: is it needed now, can it be filled in automatically, or can it be asked later?

Requirements:
- Labels are always visible. A placeholder is not a label.
- Validate after the user leaves a field, not on the first letter.
- Error messages name the problem and how to fix it, linked with aria-describedby.
- Use the right type, inputmode, and autocomplete.
- Input is kept if submitting fails, and the button cannot submit twice.

${finish}`,
  },
  {
    group: 'Build',
    title: 'Animation or transition',
    description: 'Movement with a purpose that stays light.',
    text: `Add a {{animation name or description}} animation to {{element}} using {{animation technology}}.

Trigger: {{scroll, hover, click, or on appear}}
Purpose: {{what users should understand from this movement}}

Requirements:
- Animate transform and opacity where possible.
- Responses to user actions finish in about 200 to 300 ms.
- The animation can be interrupted midway without jumping.
- Under prefers-reduced-motion, use an instant change or a short fade instead.
- Content stays readable if JavaScript fails to load.
- Clean up listeners and observers when the component unmounts.

Explain the duration and easing values you chose so I can adjust them easily.`,
  },
  {
    group: 'Improve',
    title: 'Page redesign',
    description: 'Improve how it looks without changing what it does.',
    text: `Improve the look of {{page}} without changing what it does.

What feels wrong: {{complaints}}
Desired impression: {{three adjectives}}
What must not change: {{constraints}}

Steps:
1. Look at the running page on phone and desktop.
2. List the problems, most distracting first: hierarchy, spacing, typography, color, then details.
3. Fix them in that order with the smallest changes possible.
4. Compare before and after.

Avoid decoration without a purpose: random gradients, heavy shadows, empty badges, and an icon on every heading.`,
  },
  {
    group: 'Improve',
    title: 'Mobile layout',
    description: 'Adapt a desktop page to small screens.',
    text: `Make {{page}} comfortable to use on a phone.

The most important task on a phone: {{main task}}

Check at 320, 375, and 768 px wide:
- No horizontal scrolling or cut-off text.
- Touch targets are at least 44 x 44 px and not crowded.
- The main action is easy to reach with a thumb.
- Inputs use text of at least 16 px so iOS does not zoom in.
- Anything that only appears on hover has another way in.
- Content is not hidden by the notch, bottom bar, or keyboard.

Prefer flexible layouts and container queries before adding breakpoints.`,
  },
  {
    group: 'Improve',
    title: 'Page performance',
    description: 'Find what is slow by measuring it.',
    text: `Speed up {{page or URL}}.

Symptoms: {{what feels slow}}

Measure first, do not guess:
1. Record the current LCP, INP, CLS, and JavaScript size, along with the test conditions.
2. Find the biggest cause and show the evidence.
3. Fix one cause, then measure again under the same conditions.
4. Stop when the target is met: {{target}}.

Report the numbers before and after. Also mention fixes that turned out not to help.`,
  },
  {
    group: 'Improve',
    title: 'Dark mode',
    description: 'A dark theme built on tokens, not inverted colors.',
    text: `Add dark mode to {{project}}, which uses {{technology}}.

Requirements:
- Use semantic tokens such as background, foreground, muted, and border. Do not write colors directly in components.
- Separate surfaces with lightness, not shadows.
- Recheck the contrast of text, icons, borders, focus, and charts in both themes.
- Follow the system setting, remember the user's choice, and prevent a theme flash while the page loads.
- Set color-scheme so native scrollbars and inputs change too.

${finish}`,
  },
  {
    group: 'Review',
    title: 'Accessibility audit',
    description: 'Findings you can act on, based on WCAG.',
    text: `Audit the accessibility of {{page or flow}} against WCAG 2.2 level AA.

Check: heading structure and landmarks, the name of every control, focus order and traps, keyboard use, contrast, 200% zoom, motion, error messages, and announcements when content changes.

For each finding, write:
- Location and WCAG criterion
- Who is affected and what they cannot do
- The simplest fix, with code

Put findings that block a task first. Separate what you tested from what still needs a screen reader. Do not change code until I agree.`,
  },
  {
    group: 'Review',
    title: 'Design critique',
    description: 'Honest feedback on a screenshot or page.',
    text: `Critique the design of {{page or attached image}}.

Users: {{users}}
Goal of this screen: {{goal}}

Answer in order:
1. What do people see first? Is that what they should see?
2. What makes them hesitate or stop?
3. What can be removed?
4. Which three fixes would have the most impact?

Tie every opinion to the user's goal. Separate real problems from taste, and say what already works so it is not changed too.`,
  },
  {
    group: 'Review',
    title: 'Interface copy review',
    description: 'Clear buttons, error messages, and empty states.',
    text: `Review all interface text in {{page or feature}}.

Readers: {{users}}
Tone of voice: {{brand tone}}

Requirements:
- Buttons name the outcome, such as "Save changes" instead of "OK".
- Error messages explain what happened and what to do next, without blaming the user.
- Empty states explain what will appear and how to start.
- One thing always has one name.
- Remove words that add no meaning.

Show the result as a table: old text, new text, reason.`,
  },
  {
    group: 'Plan',
    title: 'Design tokens',
    description: 'A consistent base for color, spacing, and typography.',
    text: `Create design tokens for {{product}} with {{technology}}.

Brand color: {{color}}
Brand impression: {{impression}}

Make two layers: base tokens (raw values) and semantic tokens (roles). Components only use semantic tokens.

Cover light and dark colors, typography, spacing, radius, shadows, duration, and easing. Start with what is actually used.

Include the contrast ratio of every text and background pair, then show examples on a button, a card, and an input.`,
  },
  {
    group: 'Plan',
    title: 'User flow',
    description: 'Map the steps and states before designing screens.',
    text: `Map the {{user task}} flow in {{product}}.

Users start from: {{starting point}}
It succeeds when: {{result}}

For each step, write the user's goal, the information they need, the decision they make, and what can go wrong.

Then:
1. Merge or remove steps that are not needed.
2. List every state: initial, loading, empty, partial, failed, and successful.
3. Mark assumptions that need testing with users.

Draw the flow as a Mermaid diagram. No screens yet.`,
  },
  {
    group: 'Plan',
    title: 'Find the name of an effect',
    description: 'For an effect you have seen but cannot name.',
    text: `I am looking for the name of an interface effect or pattern.

What I see: {{describe its movement and shape}}
It happens when: {{trigger}}
I have seen it on: {{site or app}}

List up to five possible names, best match first. For each, explain what sets it apart, its other names, and keywords for finding examples. If two effects are combined, name both.`,
  },
] satisfies PromptTemplate[]
