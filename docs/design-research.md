# Portfolio design research and audit

Reviewed December 14, 2026. Site audited: https://yazen-amer.github.io/. This report distinguishes published research, practitioner opinion, and my own design judgement. A visual style cannot establish whether a person used AI.

## What the research supports

### 1. Repeated defaults are recognisable, but are not an AI detector

Design practitioners repeatedly point to centered oversized heroes, rounded feature-card grids, ornamental icons, gradients, identical section spacing, and generic promises. [Oversight’s practitioner guide](https://supply.madebyoversight.com/guides/ai-generated-websites-less-generic) describes these as defaults that emerge when the author has not made specific content and hierarchy decisions. This is useful critique, not a controlled identification study. Its claim that three defaults identify an AI site is not a validated threshold.

The stronger counterweight is the [HTTP Archive 2025 Generative AI chapter](https://almanac.httparchive.org/en/2025/generative-ai#ai-colors). Its CSS analysis found no noticeable increase in the selected purple colours within Tailwind sites; increases across the web could reflect Tailwind adoption. It also found no statistically significant increases in gradients, shadows, or particular fonts. The authors describe limitations in their colour detection. Removing purple is therefore not evidence of improvement. Addressing an interchangeable page structure is a more useful design task.

### 2. Hierarchy and alignment matter more than adding decoration

[Nielsen Norman Group’s visual-design guide](https://www.nngroup.com/articles/good-visual-design/) recommends consistent grids, meaningful differences in type scale, intentional colour, and imagery with a purpose. A page can have plenty of polished components yet lack a clear reading order. Different font sizes alone do not help when every section competes for the same attention.

Application: use one reading column, a quiet navigation rail, a short introduction, and clearly named sections. Let the active scheduler and an actual RecruitDrop screenshot receive more attention than secondary metadata. Use a regular serif for headings and a familiar sans-serif for body text. Keep the palette restrained so screenshots carry the visual information.

### 3. Scanning is a real behaviour; slogans spend attention without informing

[NN/G’s review of online-reading studies](https://www.nngroup.com/articles/how-people-read-online/) covers multiple studies over thirteen years and finds that scanning remains prevalent. Descriptive headings and plain language help people find relevant material without requiring a full read.

Application: replace “Built to be understood” with “Projects” and “Building with a team” with “Experience.” Start project descriptions with what the tool does. Put languages, project status, and links where they can be found quickly. Keep deeper technical material available without making every homepage visitor read it.

### 4. Credibility comes from accuracy and verification, as well as appearance

The [Stanford Web Credibility guidelines](https://credibility.stanford.edu/guidelines/index.html), published in 2002, emphasise verifiable information, appropriate professional presentation, direct contact information, maintained content, and avoiding errors. This is foundational credibility research, not a current study of generative AI.

Application: retain real product screenshots and their provenance. Keep the resume and Cornell email accessible. Correct the scheduler description: worker recovery was described as future work even though Phase 4 is implemented. Describe actual recovery checks and their limits rather than inventing impressive traffic or performance metrics. Keep the private source private; publish an explanatory project note instead of linking visitors to an inaccessible repository.

### 5. Attractive is not the same as usable

[NN/G’s aesthetic-usability explanation](https://www.nngroup.com/articles/aesthetic-usability-effect/) describes how appealing visuals can make users more tolerant of small interaction problems. That is a reason to check interactions independently, not a reason to hide them with polish.

Application: check navigation, disclosures, theme persistence, images, the resume, and mobile layouts. Keep project links visible. Use ordinary anchors and native details elements, with no scroll interception or entrance animation. The content remains readable with JavaScript disabled.

### 6. Small-screen craft is part of quality

[W3C’s reflow guidance](https://www.w3.org/WAI/WCAG22/Understanding/reflow) explains that ordinary content should work at a width equivalent to 320 CSS pixels without two-direction scrolling. This is an accessibility requirement, not an aesthetic preference.

Application: turn the sidebar into a short mobile header; keep navigation visible; let metadata wrap; remove sticky positioning at narrow widths; keep images proportional. A desktop composition squeezed into a phone is not a completed responsive design.

## Reference sites and what I took from them

[Julia Evans](https://jvns.ca/) puts recognisable topics and a direct personal introduction ahead of marketing language. [Dan Luu](https://danluu.com/) makes the work itself the navigation. These are examples, not evidence that every portfolio should be a bare link list. The useful principle is that a reader can identify the author’s actual interests from the content. I used that principle without copying their typography or layout.

## Audit of the previous site

| Observed issue                                                             | Why it weakened this portfolio                                        | Change                                                                            |
| -------------------------------------------------------------------------- | --------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| “Backend systems. Useful interfaces.” and several abstract section slogans | Could describe thousands of applicants; says little about this person | Brief personal introduction, actual studies and current work                      |
| Large hero, repeated large section headers, large contact finish           | Product-marketing rhythm on a student portfolio; work arrives late    | Short opening and compact, descriptive section headings                           |
| A prominent simulated architecture panel                                   | Useful explanation, but consumed attention before demonstrating work  | Short observed recovery trace; architecture described on a dedicated notes page   |
| Three equal engineering-note columns                                       | Imposed equal weight on unrelated decisions                           | One specific failure case on the homepage, deeper explanation on the notes page   |
| Alternating product blocks and paired project tiles                        | Too much layout apparatus for four projects                           | Projects share an alignment; visual weight varies with available evidence         |
| Long technical prose and a broad skills inventory                          | Readers must extract the important facts themselves                   | Short project summaries and technology lines; relevant details stay with the work |
| Recovery described as the next step                                        | Outdated after Phase 4; harms confidence                              | Updated recovery, cancellation, and verification notes                            |
| Contact written as a sales-style invitation                                | Adds little to a personal page                                        | Plain email, professional profiles, resume                                        |

## Design decisions and trade-offs

The palette is warm paper, dark ink, and a muted red accent. Headings use Georgia; body text uses the operating system’s UI font. These are deliberate, available fonts with no external font request. Colour alone is not the redesign: the important changes are editorial order, specific content, consistent alignment, and reduced repetition.

The light presentation is the initial editorial choice; an explicit saved theme choice is respected and the dark presentation remains available. With JavaScript unavailable the theme control stays hidden and both pages still function. No theme, tracking, or font service is added.

RecruitDrop has the main product image because its interface explains the project. GymRAG and Marketplace retain expandable screenshots. This reduces page length, at the cost of an extra action to see the secondary interfaces. Their descriptions and destination links remain visible.

The scheduler’s small recovery trace describes a real functional test, not a live dashboard. The public note summarises existing evidence without publishing internal tokens or changing repository visibility. The test count is dated, and is not presented as an assurance of production readiness.

I have not invented hobbies, a personal anecdote, a portrait, customer testimonials, or project adoption numbers. Those would add surface personality at the expense of accuracy. Further personal detail should come from Yazen’s own words and photographs.

## How to judge the result

Ask a fresh visitor to find what Yazen studies, identify the current project, explain what one project does, open its code or demo, and find the resume and email. Then ask which project they remember and why. Do not ask only whether it “looks AI.” Automated and manual checks can catch mechanical defects; they cannot establish that an aesthetic feels personal to this user. No user study or conversion improvement is claimed here.
