# JugnuClip Mobile App — Wireframe & Final UI Images Folder

Save all **Mobile (Android)** wireframe spec sheets (`16:9` / `4:5`) and Final UI screens (`9:16`) inside this exact folder:

```text
public/mobile-wireframe-images/
```

Vite serves files inside `public/` directly from the site root, so every file placed here loads automatically on `/wireframes?platform=mobile` at:

```text
/mobile-wireframe-images/<filename>
```

> **Note:** Desktop Pro (`V30`) assets stay separate in `public/wireframe-images/`. Overlay **V3** supersedes Overlay **V2**. `Sound` menu appears in the 8-tool bottom bar (`Text, Sound, Overlay, Sticker, Captions, Voiceover, BG, Ratio`) and does not yet have a dedicated PDF.

---

## Global Design Tokens & Rules (V4 + Rule #8)

- **Background:** `#0F0F12` · **Sheet Surface:** `#1C1C22` · **Active Yellow:** `#FFD60A` · **Cyan Transform / Accents:** `#38BDF8`
- **Track Tints:** Overlay/PIP `#4C3A78` · Audio/Voiceover `#1B4D4B` · Main Video `#27272E`
- **Fonts:** `Noto Sans Devanagari` + `Inter` / `Roboto` (tabular numbers; toolbar `fontScale` capped at `1.15f`)
- **Rules:** Zero UI Duplication (single `60dp` bottom strip), True Edge-to-Edge Immersive Mode, Wide 16:9 Wireframe + Hindi Guide, Consistent Frame (Rule #7 reference: `watermarked_img_13801184597048045095.png`), Screen Purpose description on every screen (Rule #8).

---

## Complete Mobile Asset Registry (85 Verified Filenames + Empty Screen Spec)

### 01. Empty Screen V2 *(Responsive Geometry Spec — No Individual PNG Filename)*
- Custom optional slot: `mobile_empty_screen.png`
- Prompt: `Flat 9:16 dark pro mobile video editor empty state wireframe for "JugnuClip", matte charcoal #0F0F12 canvas, edge-to-edge immersive mode (hidden Android status bar), translucent floating top pills ("JugnuClip", "Export" dimmed, 3-dot menu), centered dashed card ("Drop media or tap +"), Playback & Quick bar (44dp), 3-track timeline starting at center white playhead with cyan handle (Overlay #4C3A78, Audio #1B4D4B, Main Video #27272E with glowing yellow + button), 8-item bottom toolbar (Text, Sound, Overlay, Sticker, Captions, Voiceover, BG, Ratio). Clean Noto Sans Devanagari + Inter typography.`

### 02. Text Menu V1 — 7 Final UI (9:16) + 7 Wireframes (4:5)
| Sub-Screen | Final UI (9:16) | Wireframe (4:5) |
| --- | --- | --- |
| Main / Style | `watermarked_img_6694431654062351351.png` *(Text_Style_Final.png)* | `watermarked_img_654782112200964990.png` *(Text_Main_Wireframe.png)* |
| Font | `watermarked_img_1644784016400402713.png` *(Text_Font_Final.png)* | `watermarked_img_7299849116365172489.png` *(Text_Font_Wireframe.png)* |
| Color | `watermarked_img_13378465672154201309.png` *(Text_Color_Final.png)* | `watermarked_img_788454824431826554.png` *(Text_Color_Wireframe.png)* |
| Animation | `watermarked_img_2903357162891658101.png` *(Text_Animation_Final.png)* | `watermarked_img_12154232797901652979.png` *(Text_Animation_Wireframe.png)* |
| Bubble | `watermarked_img_16639469841671382338.png` *(Text_Bubble_Final.png)* | `watermarked_img_2046853188979930396.png` *(Text_Bubble_Wireframe.png)* |
| Effects | `watermarked_img_9596410959715472348.png` *(Text_Effects_Final.png)* | `watermarked_img_6305312362640494230.png` *(Text_Effects_Wireframe.png)* |
| Shadow | `watermarked_img_16692579519852064792.png` *(Text_Shadow_Final.png)* | `watermarked_img_12171764491855236571.png` *(Text_Shadow_Wireframe.png)* |

### 03. Overlay / PIP Menu V3 *(Supersedes V2)* — 7 Final UI (9:16) + 8 Wireframes (16:9)
| Sub-Screen | Final UI (9:16) | Wireframe (16:9) |
| --- | --- | --- |
| Main (Single Strip) | `watermarked_img_3601142502350526715.png` | `watermarked_img_5913908110432209492.png` *(HI)* · `watermarked_img_8432666378742572592.png` *(EN)* |
| Chroma Key | `watermarked_img_13173498428863903822.png` | `watermarked_img_11039923909806786200.png` |
| Blend Mode | `watermarked_img_18380253777379622.png` | `watermarked_img_229304141086721911.png` |
| Mask | `watermarked_img_6626966226339585050.png` | `watermarked_img_12723686453491949406.png` |
| Opacity | `watermarked_img_3392311608823550013.png` | `watermarked_img_4473706216288625693.png` |
| Replace *(Rule #7 Ref)* | `watermarked_img_13426347520858764319.png` | `watermarked_img_13801184597048045095.png` |
| Transform | `watermarked_img_16547361129489195698.png` | `watermarked_img_4088971477838380061.png` |

### 04. Sticker Menu V1 — 6 Final UI (9:16) + 6 Wireframes (16:9)
| Sub-Screen | Final UI (9:16) | Wireframe (16:9) |
| --- | --- | --- |
| Add Sticker | `watermarked_img_8714232647080979747.png` | `watermarked_img_4315491826207192297.png` |
| Animation | `watermarked_img_10471896810079386187.png` | `watermarked_img_12741378218887169200.png` |
| Opacity | `watermarked_img_11880000944260397475.png` | `watermarked_img_1456505638092132338.png` |
| Transform | `watermarked_img_13226745082465761577.png` | `watermarked_img_3314328641038772878.png` |
| Duplicate | `watermarked_img_6598549649327348613.png` | `watermarked_img_3739985068403882305.png` |
| Delete | `watermarked_img_6688361053239373859.png` | `watermarked_img_3269905394110122300.png` |

### 05. Captions / Subtitles Menu V1 — 6 Final UI (9:16) + 6 Wireframes (16:9)
| Sub-Screen | Final UI (9:16) | Wireframe (16:9) |
| --- | --- | --- |
| Auto Captions | `watermarked_img_15103018562054278806.png` | `watermarked_img_18256352776788088019.png` |
| See All Styles | `watermarked_img_15012639073171220240.png` | `watermarked_img_16790827195302561265.png` |
| Animation | `watermarked_img_6223373589099556764.png` | `watermarked_img_6199334403533451405.png` |
| Edit Text | `watermarked_img_4454046630235994364.png` | `watermarked_img_14598992406117283932.png` |
| Bilingual | `watermarked_img_9431312250729769183.png` | `watermarked_img_8742120332168927012.png` |
| Delete | `watermarked_img_1373832667997956881.png` | `watermarked_img_6281281374160683451.png` |

### 06. Voiceover Menu V1 — 7 Final UI (9:16) + 7 Wireframes (16:9)
| Sub-Screen | Final UI (9:16) | Wireframe (16:9) |
| --- | --- | --- |
| Record | `watermarked_img_2532285023424241219.png` | `watermarked_img_9765466332820287978.png` |
| Moveable Teleprompter | `watermarked_img_1584978752766357622.png` | `watermarked_img_2565197418060599314.png` |
| Enhance | `watermarked_img_4440412922403206454.png` | `watermarked_img_6135418697863351702.png` |
| Volume | `watermarked_img_5102060324693314511.png` | `watermarked_img_8695514724923614055.png` |
| Speed | `watermarked_img_172794497414507132.png` | `watermarked_img_15413085773924506184.png` |
| Fade | `watermarked_img_1089420817861339796.png` | `watermarked_img_7589337716042902668.png` |
| Delete | `watermarked_img_409864648577172074.png` | `watermarked_img_14109955727430238671.png` |

### 07. BG (Background) Menu V1 — 7 Final UI (9:16) + 7 Wireframes (16:9)
| Sub-Screen | Final UI (9:16) | Wireframe (16:9) |
| --- | --- | --- |
| Color | `watermarked_img_9929098830488143866.png` | `watermarked_img_5525869810477863239.png` |
| Custom Color Picker | `watermarked_img_8721587611976698127.png` | `watermarked_img_9228291337892680596.png` |
| Eyedropper Picker | `watermarked_img_10429694863559559482.png` | `watermarked_img_11075805856427000596.png` |
| Blur | `watermarked_img_4524721014766145875.png` | `watermarked_img_11981700760748091614.png` |
| Pattern | `watermarked_img_9578220274568774285.png` | `watermarked_img_10325106729726437921.png` |
| Image | `watermarked_img_14182230020540343156.png` | `watermarked_img_10653325726515714545.png` |
| Reset | `watermarked_img_6461884929920333958.png` | `watermarked_img_4656668915198800847.png` |

### 08. Ratio (Aspect Ratio) Menu V1 — 2 Final UI (9:16) + 2 Wireframes (16:9)
| Sub-Screen | Final UI (9:16) | Wireframe (16:9) |
| --- | --- | --- |
| 9:16 Default | `watermarked_img_12542777732110351504.png` | `watermarked_img_13607925374978667522.png` |
| 16:9 Widescreen Preview | `watermarked_img_1828568992107594653.png` | `watermarked_img_7075163802183876279.png` |
