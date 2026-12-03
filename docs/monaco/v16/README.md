# Declarative Spec Studio · V12

V12 keeps the original Monaco V10 visual arrangement and adds a compact specification-control band beneath the existing Home / Render navigation.

## Layout

- The original dark Bootstrap navigation header remains at the top.
- Home and Render retain their icon-over-label presentation.
- A narrow control band below the header contains the specification dropdown and Render button.
- The two Monaco editors remain side by side: complete declarative specification on the left and sample data on the right.
- Rendering opens the separate `output.html` page, preserving the existing output-page workflow.

## Source files

- Left editor: `https://raw.githubusercontent.com/keshavsoft/declarative-spec/main/docs/json/v8/spec.json`
- Right editor: `data/data.json`
- Dropdown: generated dynamically from the top-level keys in the left editor.
- Render: selects the chosen key, prepares its template against each supplied data record, and delegates DOM creation to `json-to-dom` V42.

The sample's record repetition and `${fieldName}` interpolation are in `js/spec/prepare.js`. This is a Studio-level data preparation step; the V8 specification catalogue itself is not assumed to define a universal iteration instruction for every key.

## Run locally

From the repository root:

```bash
npx http-server .
```

Open:

```text
http://localhost:8080/docs/monaco/v12/
```

Do not open the page using `file://`; the editors load JSON with `fetch()` and use ES modules.

## Try it

1. The left editor loads the complete V7 specification.
2. The right editor loads three sample field records.
3. Select `buildFormField` in the dropdown.
4. Click the Render button in the control band.
5. The output page renders one prepared instance per record.

The original V10 folder is unchanged. V12 has its own state key and BroadcastChannel name so it does not collide with earlier versions.
