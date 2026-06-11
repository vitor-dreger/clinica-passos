# Design

## Identity

Clínica Passos deve parecer uma clínica boutique de estética avançada:
silenciosa, precisa, acolhedora e altamente confiável. O sistema visual nasce
do símbolo dourado da marca, mas evita transformar tudo em dourado. A página
deve parecer lapidada, não decorada.

## Color

Use OKLCH tokens no CSS, com equivalentes aproximados:

- Ink: `oklch(18% 0.025 70)` / #1d1a16
- Deep: `oklch(24% 0.035 83)` / #2d2519
- Ivory: `oklch(97% 0.008 90)` / #fbfaf6
- Warm surface: `oklch(94% 0.025 86)` / #f4efe5
- Gold: `oklch(67% 0.105 82)` / #b99855
- Soft gold: `oklch(84% 0.055 84)` / #dec991
- Sage contrast: `oklch(57% 0.055 155)` / #6f8a76
- Line: `oklch(86% 0.02 84)`

Color strategy: restrained committed. Let ivory and ink carry legibility; let
gold appear as signature, CTA, rules and precise highlights.

## Typography

Avoid default AI choices. Use a refined serif for display and a humanist sans
for body. Preferred web pairing:

- Display: `Marcellus`
- Body/UI: `Manrope`

Headlines should breathe. No cramped tracking, no huge screaming type. Body
measure should stay under 75ch.

## Composition

One dominant idea per section. Hero should combine logo, confident headline,
trust proof and WhatsApp action. Later sections should alternate between
editorial rhythm and structured service comparison, without falling into a grid
of identical cards.

Use slim rules, generous whitespace, precise alignment and asymmetry. Cards are
allowed only for repeated service groups and testimonials. No nested cards.

## Components

- Header: transparent-to-solid sticky treatment, logo left, nav/CTA right.
- CTA: solid deep/ink or gold with clear hover/focus state.
- Proof strip: Google rating, review count, Campinas, private care.
- Treatment groups: clear categories with concise examples.
- Testimonial quotes: anonymized, short, dignity-preserving.
- Location alert: discreetly note that address/contact must be validated.

## Motion

Subtle entrance motion only. Use transform/opacity, 180-320ms, ease-out. Never
hide content if JavaScript fails. Respect prefers-reduced-motion.

## Imagery

Use the official logo asset. Until clinic photos are available, avoid fake
before/after or fake patient imagery. Use abstract clinical composition,
material texture, logo geometry and proof/social evidence instead of pretending
we have real clinic photography.

## Do Not

- Do not use gradient text.
- Do not use glass cards as decoration.
- Do not repeat tiny uppercase eyebrows above every section.
- Do not use emojis as icons.
- Do not promise guaranteed aesthetic or clinical results.
- Do not expose private WhatsApp prints.
