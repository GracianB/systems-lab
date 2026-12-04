# Design refresh

The public Systems Lab page now uses a compact, token-based visual foundation rather than a long chain of competing CSS overrides.

## Design principles

- **Editorial hierarchy:** expressive display typography, quieter technical labels and readable body copy.
- **Ice is an interaction signal:** the cyan accent is reserved for links, focus, active controls and key project metadata.
- **Native theme surfaces:** dark and light modes share layout and spacing while retaining purpose-built contrast tokens.
- **Progressive enhancement:** the project catalogue remains HTML-first; optional canvas and embedded previews do not block navigation.
- **Responsive by construction:** layouts adapt across wide desktop, tablet, compact mobile and very narrow viewports.
- **Accessible motion and input:** visible keyboard focus, large touch targets, reduced-motion handling and the existing keyboard-safe menu behavior are preserved.

## Verification

Run `npm run check` for JavaScript, runtime, strict repository, visual source-contract and performance checks. Run `npm run test:browser` for the cross-browser Playwright and accessibility suite, then `npm run build` to validate the static publication output.
