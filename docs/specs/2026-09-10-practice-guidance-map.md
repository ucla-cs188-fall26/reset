# Practice guidance map

Date: 2026-09-10  
Status: Proposed media direction; initial text and pacing implementation started. See delivery notes below.  
Coverage: All 39 entries currently in `lib/practice-data.ts`.

## Direction

Choose media according to the instructional job: show position, demonstrate motion, establish rhythm, guide attention, or supply a prompt. Category alone does not determine the format. Pixel art is an optional visual style for selected illustrations and demonstrations.

Separate **Learn** (first-time explanation, available to replay) from **Practice** (support while doing it). Give each practice a useful default, with alternatives close by. Do not put a format-selection screen in front of every session. A first-time setup can end with “I'm ready”; returning users can go straight to their familiar guide.

The map is an editorial proposal based on the existing catalog, not a validation of its therapeutic claims or a finished set of technique instructions. Specific scripts, movements, breathing protocols, and duration variants still need authoring. Issues below are production dependencies, not reasons to block mapping the catalog.

## Shared formats and pacing

| Format | Instructional job | Pacing |
|---|---|---|
| Text / prompt cards | Explain an idea, offer an example, invite writing or reflection | User advances; prompts remain available |
| Comic / diagram | Show setup, ordering, body position, or hand placement | User inspects and replays panels |
| Demonstration loop | Show a movement or transition that still images leave ambiguous | Pause/replay; learning playback is separate from session pace |
| Visual pacer | Communicate the current phase of a repeating timed pattern | One clock drives phase labels and visuals |
| Audio session | Guide attention while eyes are closed, hands are occupied, or phone is away | Authored sequence with deliberate silence |
| Quiet practice | Give space after instructions are understood | Optional timer and ending cue; few or no interruptions |

“Loop” describes the experience, not a requirement to ship GIF files. Timed guides need controllable playback. A decorative breathing loop must never stand in for the actual technique.

## Breathwork — 10 practices

| Practice / catalog ID | Learn: recommended format and content | Practice: default and pacing | Alternative | Content to author or resolve |
|---|---|---|---|---|
| Cyclic Sighing (`cyclic-sighing`) | Short loop + labels distinguishing inhale, small top-up, and longer exhale | Visual phase guide with repeating cycles after setup | Spoken phase cues; static sequence for learning | Clearly distinguish the two inhales; define a comfortable protocol rather than dividing session time among instruction paragraphs |
| Resonance Breathing (`resonance-breathing`) | One sentence + preview of a complete cycle | Visual inhale/exhale pacer | Audio phase cues; motion-free phase labels | Specify cycle timing and any comfort adjustment; extend sessions through cycles, not longer individual breaths |
| Box Breathing (`box-breathing`) | Four-panel diagram of the four phases | Labeled four-phase pacer | Spoken phase cues; text/count display | Represent the post-exhale pause as its own phase; keep phase labels unambiguous |
| 4-7-8 Breathing (`4-7-8-breathing`) | Count-ratio diagram + preview | Counted cycles with an explicit round limit and recovery section | Spoken counts; motion-free count display | Existing steps say four rounds while duration choices are 2 or 5 minutes. Resolve counts, rounds, and remaining time before scripting; do not repeat automatically to fill the timer |
| Alternate Nostril Breathing (`alternate-nostril-breathing`) | Close-up comic showing fingers, nostril changes, and a complete round | Step-specific hand diagram with optional spoken transitions; self-paced initially | Full text sequence; audio once hand placement is understood | Resolve viewer-left versus person's-left; show both halves of a round; do not introduce holds absent from the chosen protocol |
| Bhramari / Humming Breath (`bhramari`) | Playable sound example + short text about the intended sound; small face diagram if needed | Self-paced humming with sparse spoken reminders and quiet intervals | Text description + quiet timer | Record an actual demonstration separately from narration; do not loop the recording as a mandatory breath-length target |
| Ujjayi / Ocean Breath (`ujjayi`) | Sound example + two-step mouth/throat explanation | Self-paced quiet practice after demonstration; optional reminders | Text instructions and optional replay of sound | A soothing ocean sound effect would not demonstrate the technique. Need a clear human breath example and explanation of the sensation |
| Kapalabhati (`kapalabhati`) | Detailed abdomen-motion demonstration with labels distinguishing active exhale from passive inhale | Proposed bounded round-and-rest guide, only after its protocol is specified | Written sequence accompanying the demonstration | Existing catalog calls this a deeper technique and lists substantial cautions. Define rounds, recovery, and technique with a qualified reviewer before producing follow-along cues; an endless fast GIF is unsuitable |
| Bhastrika (`bhastrika`) | Motion demonstration distinguishing active inhale and active exhale | Proposed bounded round-and-rest guide, only after its protocol is specified | Written sequence accompanying the demonstration | Description mentions a held breath, while steps do not include one. Resolve this discrepancy and round/recovery structure with a qualified reviewer before production |
| Sheetali / Cooling Breath (`sheetali`) | Close-up comic of mouth/tongue position and transition to nasal exhale | Self-paced sequence with static cue and optional sparse audio | Full text sequence | Resolve naming and explanation of the alternative mouth position; make the tongue detail legible before choosing pixel resolution |

## Meditation — 7 practices

| Practice / catalog ID | Learn: recommended format and content | Practice: default and pacing | Alternative | Content to author or resolve |
|---|---|---|---|---|
| Body Scan (`body-scan`) | Single body diagram showing the attention route + short setup | Audio moving through specific areas, with quiet gaps | Timed text cues with body-area highlights; manual next available | Author the full route and return, with intentional dwell time; “move downward” is not a complete guide |
| Focused Attention (`focused-attention`) | Brief text example: notice distraction, then return to the chosen anchor | Quiet practice after a short introduction; occasional optional reminder | Sparse audio beginner guide | Explain what returning means and normalize repetition; no persistent animation needed |
| Open Awareness (`open-awareness`) | Short text with concrete examples of sounds, sensations, and thoughts | Short audio introduction followed by long quiet intervals | Read-first instructions + quiet timer | Make “open awareness” concrete without turning it into a checklist to continuously complete |
| Loving-Kindness (`loving-kindness`) | Text preview of phrases and who they are directed toward | Audio offering phrases with time to repeat them silently | User-paced phrase cards | Write the actual phrases and transitions; allow staying with or skipping a recipient rather than forcing an emotional response |
| Self-Compassion Break (`self-compassion-break`) | Three concise cards: acknowledge difficulty, shared humanity, kind response; optional gesture illustration | User-paced cards | Short audio walkthrough | Write one usable phrase per stage and make the gesture optional |
| Noting (`noting`) | Text examples such as hearing, planning, thinking; optional tiny illustrative sequence | Quiet practice with one optional reminder | Short audio introduction | Show a complete notice → label → return example; avoid making users label on a timer |
| Mantra Repetition (`mantra-repetition`) | Text helping the person choose a phrase + one example | Chosen phrase stays visible; quiet timer, repetition at user's pace | Spoken introduction and optional return reminder | Decide how phrase selection works; do not impose a breathing cadence or require storing the phrase |

## Relaxation — 4 practices

| Practice / catalog ID | Learn: recommended format and content | Practice: default and pacing | Alternative | Content to author or resolve |
|---|---|---|---|---|
| Yoga Nidra (NSDR) (`yoga-nidra`) | Brief setup text + optional lying-position illustration | Complete audio session with an intentional ending | Full readable script with paced or manual cue cards | Choose the precise practice being offered; Yoga Nidra and the broader NSDR label should not substitute for an authored protocol. Replace “follow the guide” with a real guide |
| Progressive Muscle Relaxation (`progressive-muscle-relaxation`) | Body diagram + one example of the tense/release sequence | Audio specifying each muscle group, action, release, and rest | Body highlights + text/count cues | Write each group's action and transitions; current “move upward” list is insufficient. Keep tense/release cues distinct |
| Autogenic Training (`autogenic-training`) | Short explanation + preview of suggestion phrases | Audio phrases separated by quiet repetition time | User-paced phrase cards | Define the full phrase sequence, repetitions, and return; avoid implying the person must produce a particular sensation |
| Legs Up the Wall (`legs-up-the-wall`) | Comic: approach, enter, settle, exit; optional transition clip | Quiet timer after “I'm ready,” with an ending cue | Descriptive text; spoken setup/exit | Show entry and exit clearly, required space/support, and carry forward applicable existing cautions; most session time is rest |

## Movement — 4 practices

| Practice / catalog ID | Learn: recommended format and content | Practice: default and pacing | Alternative | Content to author or resolve |
|---|---|---|---|---|
| Walking Meditation (`walking-meditation`) | Three-panel foot/weight sequence + brief instruction | Brief audio introduction, then sparse optional cues while phone is away | Read-first card + quiet timer | Show lifting, moving, placing; no screen-following requirement while walking |
| Awe Walk (`awe-walk`) | One short text card with examples of scale, intricacy, or surprise | Phone-away walk; optional ending cue, no ongoing narration by default | Brief spoken introduction | The existing instruction explicitly says to put the phone away. Do not add photo tasks, repeated notifications, or an animated environment that competes with noticing the real surroundings |
| Gentle Stretching (`gentle-stretching`) | One demonstration per selected movement, with useful viewing angles | Step-specific loops and spoken transitions; readiness before moving on | Still sequence + complete written descriptions | Choose and review an exact movement sequence and supported variants. Current neck/back/hip summary is not enough to animate accurately |
| Qigong Flow (`qigong-flow`) | Full-body demonstration of the actual sequence, showing weight transfer | Repeatable movement sections with optional spoken transitions | Key-pose comic + descriptive instructions | Define the sequence, transitions, and any chair variant before illustrating; “add weight shifts” leaves too much unspecified |

## Journaling — 4 practices

| Practice / catalog ID | Learn: recommended format and content | Practice: default and pacing | Alternative | Content to author or resolve |
|---|---|---|---|---|
| Expressive Writing (`expressive-writing`) | One concrete prompt + short permission to write imperfectly | Persistent text prompt and optional timer; no rotating steps during writing | Read-aloud introduction, then silence | Author a starting prompt, stuck prompt, and closing transition; assume user's own notebook/editor, not a new in-app journal |
| Values Writing (`values-writing`) | Small value list + one illustrative response | User-paced cards: choose value, why it matters, concrete instance | Read-aloud prompts | Supply examples without implying a correct value or polished response; don't auto-advance while writing |
| Morning Pages (`morning-pages`) | Short text + a deliberately ordinary sample opening | Persistent “write what is here” prompt; optional timer | Spoken setup | Decide whether this is a timed adaptation and explain that plainly; no animation or writing-speed target |
| Worry Window (`worry-window`) | Text example of worry → actionable next step or no action now | User-paced list/sort/close prompts within an optional time boundary | Spoken introduction and closing cue | Explain what to do when worry returns outside the session; the practice includes that behavior, not just a timer |

## Visualization — 4 practices

| Practice / catalog ID | Learn: recommended format and content | Practice: default and pacing | Alternative | Content to author or resolve |
|---|---|---|---|---|
| Guided Visualization (`guided-visualization`) | Short text stating the chosen scenario and purpose | Audio building that scenario with quiet gaps | User-paced sensory prompt cards | Catalog currently offers a calm place OR a moment going well. Choose a specific session or distinct variants; one vague script cannot guide both clearly |
| Best Possible Self (`best-possible-self`) | Text prompts defining a plausible future and concrete detail | User-paced prompts, supporting either imagining or writing | Audio imagery version | Give both routes coherent endings and a next-step prompt; media choice here follows the activity choice |
| Safe Place Imagery (`safe-place-imagery`) | Brief invitation to choose a personally comfortable place | Audio with open sensory prompts and quiet gaps | User-paced text cards | Do not prescribe a stock beach/forest as universally comfortable; provide a clear exit from imagery and avoid requiring vivid pictures |
| Mountain Imagery (`mountain-imagery`) | Short metaphor explanation; optional still illustration | Audio progressing through mountain, weather, and return | Text sequence | Illustration is optional orientation. Continually animating weather would compete with the inward exercise |

## Gratitude — 3 practices

| Practice / catalog ID | Learn: recommended format and content | Practice: default and pacing | Alternative | Content to author or resolve |
|---|---|---|---|---|
| Gratitude Journaling (`gratitude-journaling`) | Text example of a small event and why it mattered | Persistent prompt; user-paced writing | Read-aloud prompt | Distinguish the emphasis on appreciation from Three Good Things; no forced positivity or grading |
| Three Good Things (`three-good-things`) | A completed example showing event and why it happened | Three user-paced reflection prompts | Spoken prompts with manual continuation | Keep small ordinary events valid; clarify how it differs from Gratitude Journaling |
| Gratitude Letter (`gratitude-letter`) | Short sample opening and three content prompts | Persistent writing scaffold; optional timer | Spoken setup | Make writing a complete outcome. Sending is optional and outside the guidance flow; no send integration required |

## Prayer — 3 practices

| Practice / catalog ID | Learn: recommended format and content | Practice: default and pacing | Alternative | Content to author or resolve |
|---|---|---|---|---|
| Centering Prayer (`centering-prayer`) | Short text explaining sacred-word selection and returning | Quiet practice with optional start/end cues | Brief audio introduction | Preserve the tradition's framing and existing religious opt-in; let the user select the word |
| The Examen (`examen`) | Five text cards previewing the stages | User-paced reflection cards | Audio with substantial quiet time and pause/continue | Author prompts that preserve its prayerful context; reflection stages should not all receive equal time |
| Lectio Divina (`lectio-divina`) | Text explaining read, reflect, respond, rest | User-paced stages with a passage available during reading | Spoken stage guidance | Decide whether user brings a passage or the app supplies cleared text. No passage is currently provided; avoid inventing or silently choosing religious content |

## Cross-practice experience decisions

1. **Setup is not the exercise.** Start active practice after readiness. Show estimated setup separately so the total time commitment stays honest.
2. **Duration changes content structure.** Extend quiet intervals or appropriate repeatable sections. Do not stretch spoken audio, inhale lengths, or setup instructions to fit a longer session. Bounded-round techniques need explicit ending/recovery rules.
3. **Writing and reflection advance manually.** A time budget may prompt an ending; it must not hide an unfinished prompt. Explain completion if someone stops early.
4. **One pause controls the whole guided session.** Audio, phase cues, counters, and instructional motion must agree. Tutorial replay can remain separate from the active clock.
5. **Audio starts intentionally.** Offer read-instead transcripts and descriptive text for visuals. W3C guidance supports providing media alternatives from the authoring stage ([media planning](https://www.w3.org/WAI/media/av/planning/)).
6. **Motion is optional where possible.** Offer static panels or phase labels, and controls for loops. Respect reduced motion without hiding the instruction ([W3C pause/stop/hide guidance](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html)). Color alone must not carry body area, phase, or left/right meaning.
7. **Screen-away use is a real requirement.** Audio-led relaxation and walking need tested playback across screen lock, app backgrounding, interruption, and resumption on Android. Current foreground timer behavior does not establish that capability.
8. **Keep media available offline.** Bundle the initial guides; if optional packs are introduced later, state download needs before a session and retain useful text alternatives.
9. **Do not require every alternative on day one.** Author equivalent text alongside the primary guide; add richer alternatives where they serve a distinct need. Do not claim text can reproduce a sound demonstration perfectly.
10. **Preserve practice-specific cautions and choice.** Surface relevant preparation before starting, rather than assuming a diagram replaces it. This map does not expand eligibility rules or validate existing health claims.

## Production plan

Build reusable presentation types, then author practice-specific content. Reuse the player, body figure, or comic layout; do not reuse generic instructions where the actual technique differs.

### First representative set

| Practice | Why start here | Smallest useful deliverable |
|---|---|---|
| Values Writing | Tests whether text alone can remove uncertainty | Example + persistent user-paced prompts |
| Legs Up the Wall | Tests setup taught through a comic | Entry/settle/exit panels + quiet session |
| Resonance Breathing | Tests exact recurring phase guidance | Cycle preview + synchronized visual/text pacer |
| Body Scan | Tests complete eyes-closed guidance | Authored audio + transcript with body-area cues |
| Bhramari | Tests sound demonstration as instruction | Human sound example + explanatory text and quiet session |
| Qigong Flow | Tests motion that still panels may not adequately teach | One fully specified and reviewed movement section before a whole routine |

These are proposed format pilots, not an approved implementation order. The first five cover most presentation needs; Qigong is a separate, more demanding motion test. Expand only after observing whether beginners can start, follow, pause, and finish without outside explanation.

### What each content package needs

- Preparation: position, materials, environment, and relevant existing cautions.
- First-time instruction: the actual demonstration or example, plus equivalent descriptive text.
- Session sequence: setup, repeatable or reflective sections, quiet intervals, and closing.
- Pacing: explicit timed, self-paced, or bounded-round behavior; valid duration variants.
- Asset list: panels, motion sequences, voice segments, sound examples, and transcripts actually needed.
- Recovery: what happens on pause, interruption, replay, early finish, and audio failure.
- Review status: author, reviewer where needed, unresolved technique questions, and source/provenance of borrowed content.

## Current implementation gaps

Historical snapshot before Delivery 1. See delivery notes below for current implementation status.

- `components/practice/practice-detail.tsx` uses the same pulsing circle and “Breathe” label for every practice.
- `lib/session-clock.ts:guidedStepIndex` spreads `howTo` items evenly across session time; this cannot express breath cycles, a full narrated sequence, or manual reflection.
- `Practice.howTo` contains title/detail pairs, not executable session scripts. Keep explanatory copy separate from the future guidance sequence.
- The catalog contains real instructional dependencies: missing full scripts, undefined movement details, a passage to select, and conflicting breathing round/duration descriptions.
- This map adds no illustrations, audio, animation, journal storage, or runtime changes. It defines what to produce before choosing an animation tool or committing to one art style.


## Delivery 1 — September 10, 2026

The user authorized deferring the ten most uncertain entries and beginning the remaining 29. “Iffy” is interpreted here as unresolved instructional or production complexity, not a ranking of therapeutic efficacy.

Deferred: Kapalabhati, Bhastrika, 4-7-8 Breathing, Alternate Nostril Breathing, Sheetali, Ujjayi, Yoga Nidra, Autogenic Training, Gentle Stretching, Qigong Flow. Reasons are recorded individually in `lib/practice-guidance.ts:DEFERRED_GUIDANCE`. Their existing catalog and session behavior remain as before; this does not imply their current guides are finished.

Implemented for the other 29:

- Authored preparation, practice instructions, optional concrete examples, and closing copy in `lib/practice-guidance.ts`.
- A preparation screen that shows the whole sequence and relevant existing cautions, followed by an explicit readiness action.
- Manual cards for reflection, imagery, and body sequences; quiet instructions for screen-away and self-paced practices.
- Actual repeating phases for resonance (five seconds each direction) and box breathing (four phases of four seconds), sharing the session clock and pause state. A motion-free count and phase display is the first visual pacer.
- A return-to-natural-breathing cue when paced time ends, rather than continuing to show a held-breath instruction.
- Timer expiry preserves the current prompt. Closing occurs deliberately; preparation, paused time, and closing time do not inflate recorded active practice time. Active time is capped at the selected budget in this delivery.
- Writing stays in the person's own notebook/editor. Lectio Divina asks the person to bring a meaningful passage. No new private content storage is introduced.

Still to produce: the map's audio sessions, human humming example, comics/body diagrams, and richer instructional animations. Body Scan, muscle relaxation, and imagery currently offer their readable, self-paced route; they are not yet eyes-closed audio guides. Legs Up the Wall currently has descriptive setup/exit text, not its planned comic. No narration or background-audio capability is advertised or implemented.

Copy is original authoring based on the existing catalog. Technique spot-checks consulted the VA's [PMR and imagery guidance](https://www.veteranshealthlibrary.va.gov/HealthyLiving/Stress/Mindfulness/145,895_VA) and [box-breathing instructions](https://www.veteranshealthlibrary.va.gov/Encyclopedia/3,84803). These checks are not clinical validation of the catalog. PMR uses a shorter, self-paced group sequence with timing from the existing catalog; it is not a reproduction of a VA recording.

Verification includes exact 29/10 catalog coverage, repeat-cycle boundaries, pause/resume, manual advancement after expiry, elapsed-time accounting, and the deferred-flow boundary. Browser checks cover preparation → active session → closing → reflection and accessibility of the new screens.


## Delivery 2 — visual guidance and fewer decisions

User direction: simplify the experience, make animations/comics where helpful, retain useful text/countdowns, leave audio and the ten deferred practices alone.

Implemented:

- Original pixel-art comics for Legs Up the Wall (setup/rest/exit) and Focused Attention (anchor/distraction/return), bundled locally in `public/guides/`. Full strips appear before Begin; the relevant resting/return panel stays available during practice.
- A code-native animated cyclic-sighing example shows the inhale, smaller top-up, and longer exhale. Its 8-second illustrative loop is labeled as an example, not a required cadence. The SVG lungs are a schematic, not a physiological simulation.
- A code-native walking example shows lift/move/place and reminds the person to put the phone away. It illustrates one step, not a required walking pace.
- Body Scan and muscle relaxation highlight the current body area alongside shortened instructions. Loving-Kindness shows widening circles corresponding to the recipient stage.
- Animation samples use the active session clock, so pause freezes them. Reduced motion freezes transforms while readable phase labels remain available.
- Preparation moved into the practice detail: a short setup line, comic where relevant, Begin, and one collapsed information area. Removed the extra readiness screen.
- One primary action during a session: Next for manual prompts, Finish for quiet/paced practice. Pause is a small labeled control beside the timer. Examples and extra explanation are collapsed only where they add information.
- Closing copy now appears on the existing reflection screen. Removed the separate closing confirmation screen. Finishing records active elapsed time once.
- Existing resonance/box countdowns retained. Writing and reflection remain manual text; audio remains deferred.

Asset provenance: comics generated for this repository using the built-in image-generation tool on September 10, 2026. The final wall comic is `legs-up-wall-comic-v2.png`; the first generated version is retained as an unused source iteration. `attention-comic.png` is the selected attention strip. Generated art was inspected before integration; the initial wall panel was corrected to show sitting side-on. SVG diagrams are original repo-native code in `guidance-visual.tsx`.

Checks: catalog coverage and session unit tests, mobile screenshots for seven representative practices, image loading, horizontal overflow, accessibility scans, and pause behavior. These are implementation checks; they do not establish increased retention or instructional comprehension. Those still need user observation.

## Delivery 3 — September 12, 2026

Implemented a searchable library accessible from the home screen and results. All 39 catalog entries are listed; practices excluded by personal constraints, religious opt-in, or repeated negative outcomes remain unavailable with an explanation. Library browsing is independent of the recommendation time budget, and opening a practice chooses a supported duration. Detail returns to the library when opened there.

Results preserve the existing top three and append the remaining eligible practices in score order, with no duplicates. All recommendation constraints still apply. A previous helpful average rating earns a factual “You found this helpful before” explanation. No fabricated personalization or new favorites feature was introduced.

Six former deferred entries now have authored guides in `lib/breathing-guidance.ts`:

- Kapalabhati: a slowed belly-pull/passive-inhale schematic, one round of up to 20 exhales, and rest. Bhastrika: active breathing in both directions, one introductory round of up to 10 breaths, then rest without a hold. Their visual examples stop after 40 seconds on the round step. The examples are demonstrations, not prescribed speeds; users can stop earlier. Existing contraindications appear before Begin.
- 4-7-8: the existing countdown style with four rounds, then ordinary breathing for the remaining time. The pacer uses one-second counts, with a readable own-pace alternative; it never restarts automatically. Four-round limit checked against [Andrew Weil’s demonstration](https://www.youtube.com/watch?v=YRPh_GaiL8s).
- Alternate Nostril: facing-view nasal/finger contact schematic, explicit anatomical left/right labels and finger names, four-phase illustrative sequence without holds.
- Sheetali: mouth/tongue close-up alternating with a closed-mouth nasal exhale. This guide teaches the curled-tongue version; it does not conflate the teeth-based alternative with it.
- Ujjayi: mouth-open fogging cue, then closed-mouth nasal breathing. Visual instruction only; a recorded sound example remains unproduced.

These are original code-native SVGs, not GIF/video assets or demonstrations by a human instructor. Content starts from the repository's existing instructions; the short Bhastrika round is an introductory adaptation, not a reproduction of its traditional held-breath sequence. The [government training manual](https://www.mohfw.gov.in/sites/default/files/Guidelines%20and%20Training%20Mannual%20on%20Integration%20of%20%20Ayurveda%20in%20NPCDCS_0.pdf) was consulted for Bhastrika context. No new efficacy claims are established by this implementation.

Coverage is now 35 authored guides and four deferred entries: Yoga Nidra, Autogenic Training, Gentle Stretching, Qigong Flow. After the user supplied their reference transcript and credited Satvic Yoga, the initial original draft was replaced by a sleep-oriented adaptation in `content/yoga-nidra.json`, documented at `docs/scripts/yoga-nidra-voice-draft.md`. The source video is credited there. `scripts/render-nidra.py` can render an audition or full draft with explicit silence and source metadata; offline timing tests pass. No voice-service credentials were available, so narration, audio player integration, and Android background playback remain unfinished. Yoga Nidra still uses its previous app flow.

Verification: unit tests cover extended recommendation eligibility/deduplication, four-round stopping with pause/resume, visual round reset/rest, and library back navigation. Mobile browser tests cover all six guides reached through search, additional recommendations, layout, and accessibility. Review with a beginner is still needed to assess instructional clarity.

## Delivery 4 — visual review adjustments

User review accepted Legs Up the Wall, Focused Attention, Walking Meditation, and Sheetali. Sound examples remain parked. Autogenic Training, Gentle Stretching, Qigong, and Bhastrika are hidden from library/recommendations; Kapalabhati remains available. Stored history and source content are retained.

- Alternate Nostril now defaults to four-second inhales and eight-second exhales, without holds. A collapsed Adjust pace control contains separate sliders. Applying settings starts a fresh left-inhale round without resetting session time; both the picture and countdown share the selected timing. Ending the session budget removes the pacing cue and returns to ordinary breathing.
- Cyclic Sighing keeps the existing lung visual, with the small second inflation completed in 180ms instead of spread over a second. The subsequent exhale remains gradual. Reduced motion retains the labels without scaling.
- Body Scan advances automatically through its six authored areas, sharing the session's active time equally across them. Pause freezes both the clock and area. It rests on the whole-body stage at expiry and no longer asks for Next.
- Ujjayi now animates visible fog moving toward and gathering on a mirror during the introductory exhale, then clearing. Later steps animate nasal airflow. Pause freezes the visual; reduced motion supplies a static fog illustration. No recorded sound has been added.

Tests cover body-scan advancement/pause, alternate-nostril defaults and adjusted timings, the sharper top-up, and fog/pause behavior.

## Delivery 5 — continuous body animation and recorded Yoga Nidra

Body Scan now uses a continuous moving band of light clipped to a body silhouette, following the same active session time as its six regions. Pause freezes the sweep. Reduced motion uses a stationary region cue and responds to preference changes while open.

Yoga Nidra now plays a bundled 16:40 female AI recording generated locally with Kokoro af_heart. It includes the adapted script's silences, a collapsible transcript and Satvic Yoga source credit. Playback owns progress; completion is quiet and does not automatically open the rating screen. The catalog reserves 17 minutes for the recording. Coverage is 36 authored guides and three deferred entries; existing hidden-library choices remain in effect.

Voice/pacing review and Android screen-lock playback verification remain.
