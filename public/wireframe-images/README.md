# JugnuClip Desktop Pro — Wireframe Images Folder

Save all wireframe PNG images inside this exact folder:

```text
public/wireframe-images/
```

Because Vite serves files inside `public/` directly from the site root, any file placed here is automatically loaded by the `/wireframes` tutorial page at:

```text
/wireframe-images/<filename>
```

> **Note:** We intentionally use `public/wireframe-images/` (instead of `public/wireframes/`) so static assets never collide with the `/wireframes` page route.

---

## Complete Filename Mapping (Blank Screen → Pro Level V26)

### Chapter 1 — Blank Screen & Core Shell (Foundation)

| Step | Title | Exact Filename |
| --- | --- | --- |
| `01` | Blank Canvas & Launch Screen | `phase1_01_blank_screen.png` |
| `02` | Project Hub & Media Bin | `phase2_01_project_hub.png` |
| `03` | Core Timeline & Transport Shell | `phase1_02_core_timeline.png` |

### Chapter 2 — Core Studio Panels & AI Entry (Phase 2)

| Step | Title | Exact Filename |
| --- | --- | --- |
| `04` | AI Auto-Caption & Entry Flow | `phase2_02_ai_autocaption.png` |
| `05` | Video Inspector (4 Tabs) | `phase2_03_video_inspector.png` |
| `06` | Keyframe Graph Editor | `phase2_04_keyframe_graph.png` |
| `07` | Audio Mixer, Context Menu & Proxy Polish | `phase2_05_audio_mixer_polish.png` |

### Chapter 3 — Pro Color, Framing & Tracking (Phase 3 · PDF Exact Names)

| Step | Title | Exact Filename (from V26 PDF) |
| --- | --- | --- |
| `52` | Video Scopes | `watermarked_img_9976550223512000432.png` |
| `53` | Auto-Reframe / Smart Crop | `watermarked_img_14324987185277593962.png` |
| `54` | Motion Tracking | `watermarked_img_8213243221911516485.png` |

### Chapter 4 — Pro Timeline, AI & Multi-Cam (Phase 3 · PDF Exact Names)

| Step | Title | Exact Filename (from V26 PDF) |
| --- | --- | --- |
| `55` | Text-Based Editing | `watermarked_img_11083773491467288717.png` |
| `56` | Scene Cut Detection | `watermarked_img_6953087718149485747.png` |
| `57` | Multi-Cam Sync | `watermarked_img_12704626650211062705.png` |
| `58` | Auto Audio Ducking | `watermarked_img_16966816860223404484.png` |
| `59` | Nested Sequences & Timeline Tabs | `watermarked_img_15648366761094943642.png` |
| `60` | Beat / Chapter Markers Panel | `watermarked_img_4086669115210961947.png` |

### Chapter 5 — Delivery, Batch & Team Export (Phase 3 · PDF Exact Names)

| Step | Title | Exact Filename (from V26 PDF) |
| --- | --- | --- |
| `61` | Export Queue & Batch Export | `watermarked_img_13877974867289661112.png` |
| `62` | XML / Project Package Export *(Pending)* | `xml_project_package_export_62.png` |

---

Until an image file is copied into this folder, the `/wireframes` page automatically renders a crisp Dark Pro interactive blueprint schematic for that lesson with zero broken image icons. The moment you drop the PNG file with the matching filename above and refresh the page, the real wireframe screenshot appears automatically with click-to-zoom inspection.

---

## Note on Phase 1 & Phase 2 Images in the V26 PDF

The attached V26 PDF only provides a summary for **Phase 1 (41 wireframes)** and **Phase 2 (10 wireframes)** saved in Google Drive—it does **not** list individual filenames or embed images for them. Exact filenames (`watermarked_img_*.png`) are only provided for **Phase 3 (`#52–#61`)**, and **`#62`** is marked **PENDING**.

Use the ready-to-paste prompts below to generate matching **16:9 Dark Pro UI wireframe images** for Steps `01–07` and `#62`. Save each generated image with the exact filename shown.

### Common Style Prefix (Included in every prompt)
- **Theme:** Matte Charcoal `#0F0F12` background, Slate `#1C1C22` panels, crisp `1px` borders `#2A2A33`, Active Yellow `#FFD60A` buttons/selection highlights, Cyan `#00E5FF` playhead and developer callouts.
- **Format:** Flat 16:9 desktop UI/UX wireframe specification sheet (no laptop mockup frame, no 3D tilt, high readability, clean developer callout lines).

---

## Image Generation Prompts (Steps `01–07` & Backlog `#62`)

### Step `01` — `phase1_01_blank_screen.png`
```text
Flat 16:9 developer-ready desktop UI/UX wireframe for a professional video editor app named "JugnuClip Desktop Pro" — Blank Canvas & Launch Screen (Empty State). Dark Pro theme: Matte Charcoal #0F0F12 main background, Slate #1C1C22 cards, Active Yellow #FFD60A primary accent, Cyan #00E5FF callout lines and numbered annotations. Top slim bar with logo and settings icon. Large centered dashed drop-zone canvas inviting users to "Drop Raw Footage or Scripts" with a bright yellow "New Project" button and subtle "Open Existing" secondary button. Row of quick starter ratio presets: 9:16 Reels, 16:9 YouTube, 1:1 Square, Custom 4K. Bottom clean strip showing empty Recent Projects placeholders and local offline folder status. Crisp sans-serif typography, clean spacing, flat 2D UI spec diagram, no device frame.
```

### Step `02` — `phase2_01_project_hub.png`
```text
Flat 16:9 developer-ready desktop UI/UX wireframe for "JugnuClip Desktop Pro" — Project Hub & Media Bin screen. Dark Pro theme: Matte Charcoal #0F0F12 background, Slate #1C1C22 panels, Active Yellow #FFD60A selection highlights, Cyan #00E5FF annotation callouts. Three-column workspace: left sidebar showing structured folder bins (Footage, Audio, Graphics, LUTs, Sequences) with search input; center grid displaying video clip thumbnail cards with duration badges and resolution tags (4K 60fps, 1080p); right inspector pane showing selected clip metadata (Codec, Frame Rate, Color Space Rec.709, Audio Channels) plus a yellow "Generate Proxy" toggle switch. Top toolbar with Import, New Sequence, and List/Grid view toggle. Crisp flat 2D technical wireframe spec, no laptop frame.
```

### Step `03` — `phase1_02_core_timeline.png`
```text
Flat 16:9 developer-ready desktop UI/UX wireframe for "JugnuClip Desktop Pro" — Core Timeline & Transport Shell. Dark Pro theme: Matte Charcoal #0F0F12 canvas, Slate #1C1C22 panels, Active Yellow #FFD60A active tool highlight and selected clip outline, Cyan #00E5FF vertical playhead line and callouts. Upper area split between left compact Media Bin, center Program Monitor preview showing a vertical 9:16 frame with transport bar (Play, Prev/Next frame, J/K/L hints, timecode 00:01:14:08), and right collapsed Inspector stub. Bottom full-width multi-lane timeline with time ruler, Video tracks V1/V2 showing segmented clips, Audio tracks A1/A2 showing clean waveforms, Razor/Split/Snap toolbar icons, and Cyan drag-resize divider rails. Flat 2D developer wireframe diagram, no device mockup.
```

### Step `04` — `phase2_02_ai_autocaption.png`
```text
Flat 16:9 developer-ready desktop UI/UX wireframe for "JugnuClip Desktop Pro" — AI Auto-Caption & Entry Flow. Dark Pro theme: Matte Charcoal #0F0F12 background, Slate #1C1C22 panels, Active Yellow #FFD60A CTA button and active pill, Cyan #00E5FF safe-zone outline and callout arrows. Center vertical 9:16 video preview showing dashed cyan safe-zone guides and a clean bilingual caption overlay card ("मुंडेश्वरी मंदिर / Hindi + English"). Right dedicated AI Auto-Caption panel with language selector (English, Hindi, Hinglish), caption length slider, typography style preset cards, and prominent yellow "Generate Subtitles" button. Left panel displaying word-level timestamped caption blocks ready for editing. Flat 2D clean UI specification image, no frame.
```

### Step `05` — `phase2_03_video_inspector.png`
```text
Flat 16:9 developer-ready desktop UI/UX wireframe for "JugnuClip Desktop Pro" — Video Inspector (4 Tabs). Dark Pro theme: Matte Charcoal #0F0F12 background, Slate #1C1C22 panels, Active Yellow #FFD60A active tab underline and slider thumbs, Cyan #00E5FF keyframe diamond markers and callout lines. Center Program Monitor displaying a selected video clip with cyan transform bounding box handles. Right prominent Video Inspector panel clearly structured into exactly 4 top tabs: "Transform" (active in yellow), "Color", "Effects", and "Speed". Inside Transform tab: numeric scrubbers and horizontal sliders for Position X/Y, Scale (108%), Rotation, Crop, and Opacity, each with a tiny reset arrow and cyan keyframe diamond icon beside it. Flat 2D technical wireframe sheet, no device frame.
```

### Step `06` — `phase2_04_keyframe_graph.png`
```text
Flat 16:9 developer-ready desktop UI/UX wireframe for "JugnuClip Desktop Pro" — Keyframe Graph Editor. Dark Pro theme: Matte Charcoal #0F0F12 background, Slate #1C1C22 panels, Active Yellow #FFD60A keyframe nodes and Bezier handle dots, Cyan #00E5FF smooth S-curve animation spline and callouts. Upper viewer showing subtle motion path trajectory. Lower expanded Keyframe Graph Editor panel spanning full width: left property tree (Position X, Scale, Opacity, AI Reframe), center dark coordinate grid plotting a crisp smooth cyan cubic Bezier curve with glowing yellow tangent handles and easing toolbar icons (Linear, Ease-In, Ease-Out, Custom Bezier). Clean developer annotations marking velocity and smoothness controls. Flat 2D UI spec diagram, no mockup frame.
```

### Step `07` — `phase2_05_audio_mixer_polish.png`
```text
Flat 16:9 developer-ready desktop UI/UX wireframe for "JugnuClip Desktop Pro" — Audio Mixer, Right-Click Context Menu & Proxy/Render Polish. Dark Pro theme: Matte Charcoal #0F0F12 background, Slate #1C1C22 panels, Active Yellow #FFD60A fader indicators and warning icon, Cyan #00E5FF render status bar and callouts. Left side vertical Audio Mixer with 4 channel strips (VO, BGM, SFX, Master) featuring decibel scale ticks, green/yellow/red peak meters, and "-14 LUFS" target readout. Center floating Timeline Right-Click Context Menu displaying Nest Sequence, Unlink Audio, Replace Media, and Sync Clips. Right upper corner compact Proxy/Render progress card ("Proxy Render 92%") and a clean inline Warning/Error dialog card example. Flat 2D developer wireframe blueprint, no laptop frame.
```

### Backlog `#62` — `xml_project_package_export_62.png`
```text
Flat 16:9 developer-ready desktop UI/UX wireframe for "JugnuClip Desktop Pro" — XML / Project Package Export dialog (#62 Pending Spec). Dark Pro theme: Matte Charcoal #0F0F12 background, Slate #1C1C22 modal panel, Active Yellow #FFD60A primary Export Package button and selected checkbox, Cyan #00E5FF XML code accents and annotation callouts. Centered wide modal dialog divided into two columns: left column shows "Package Bundle" checklist (Include Video Media, Include Audio, Bundle LUTs & Fonts, Relative Path Remapping) with estimated archive size; right column shows format selector (FCPXML, Premiere XML, Resolve Interchange) plus a compact monospace XML preview block (<fcpxml>, <resources />, <sequence />) and a Compatibility Report strip flagging unsupported effects. Flat 2D technical wireframe spec, no device frame.
```

