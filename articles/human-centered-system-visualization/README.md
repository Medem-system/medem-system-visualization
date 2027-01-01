# From System Architecture to Human Understanding: The MEDEM Visualization Case

**Jelena Fjodorova · Product owner and visualization methodology designer**  
[Читать по-русски](README_RU.md) · [Open the atlas locally](../../index.html)

Imagine joining an operating team and reading that a request has been accepted. Can you tell whether someone reserved capacity, submitted an order or confirmed its outcome? All three events might fit under a green checkmark. Acting on the wrong interpretation could mean reporting success while the request is still on hold.

That ambiguity was the design problem behind MEDEM’s visual atlas. The source system already had components, records and diagrams. What a newcomer needed was a way to ask a precise question about any one role: **what is this component entitled to decide, and what evidence does it pass on?**

## A snapshot with three different counting units

The 1 January 2027 atlas recorded **50 components, 98 directed relationships and 21 registered services**. The components describe responsibilities. They include internal functions and modules, plus three external systems: a source of market observations, an execution venue and a communication channel. A service registration answers a different question about what was registered to run. Counting registrations cannot tell a reader how many distinct responsibilities the software implements.

For the visual catalogue, each component was assigned to one of seven primary departments. This gave each character a stable location even when an episode brought together a cast from several teams. The date remains visible because a reader should know whether a view describes a historical configuration or a system they can operate today. [Source scope and architecture](../../docs/architecture-overview.md)

## A visual method that preserves authority

The transformation followed five steps: **source architecture → structured knowledge → functional mapping → interactive interface → visual storytelling**. At the second step, a short technical passport captured the input, the work performed, the resulting output and the boundary of authority. This made it possible to give two similar-looking components quite different descriptions.

| Source | In the atlas |
|---|---|
| A component passport | **A named portrait with individual input, work, output and authority fields.** Which decision belongs to this role. |
| A directed record between two endpoints | **A marked cell at the intersection of two departments.** At least one handoff in this direction. |
| A registered service in a dated inventory | **A separately labelled service count.** The number of registrations in that snapshot. |
| An audited event with an observation and event markers | **A written walkthrough.** Which facts were recorded and which conclusions would require further evidence. |

Reducing 98 relationships to 28 occupied cells makes the matrix legible, at a cost. Several links can occupy the same cell. A mark on the diagonal stays within one team. An arrow cannot tell the reader that one particular component called another at a particular moment. The interface states that limit beside the matrix, where a mistaken inference is most likely. [Inspect the matrix](../../architecture/README.md)

## One responsibility, six representations

Follow **Shield Keeper** through the case.

1. **Source passport.** The dated record describes a control receiving confirmed account state and a request to reserve capacity.
2. **Functional role.** Its possible results include a reservation, a refusal and a hold pending evidence. A hold is a meaningful outcome a reader should be able to name.
3. **Visual character.** The shield gives the reader a way to find the protective role again. The costume cannot tell them how far that authority extends.
4. **Interactive card.** The authority field supplies the missing detail. Shield Keeper can withhold capacity. Dispatcher handles submission of a prepared request. Neither step, by itself, confirms that an external venue filled it.
5. **Department relationship.** The Decision desk → Execution & protection cell places this kind of question in its organizational context. The cell reveals the direction of a recorded team handoff and leaves the individual endpoints unspecified.
6. **Animated scene.** In *RiskGuard Office*, the line at the checkpoint makes waiting visible. A small, gruff electronic utterance gives the person at the gate a voice. The scene offers an image to recall when reopening the passport.

This sequence also works backwards. Someone who remembers the checkpoint can find the shield, open the card and check exactly what the role controls. [See the six forms together](../../docs/shield-keeper.md)

## A product a reviewer can operate

Select a department to browse its portraits, open a card with Enter and return to it with Escape. The matrix writes the selected direction in words, so color carries only part of the information. On a narrow screen, the matrix can scroll inside its own region. A reviewer can also open the entire atlas from an extracted folder. Images, scripts and films use relative files; the browser needs no account or access to the operating system behind the case.

The public projection intentionally omits the private component-level routes. The separate REDUSDT example explains a complementary distinction. A recorded observation and an overlaid audit marker can appear next to one another without demonstrating that the first caused the second. Both the reading order and the wording of the interface follow from that distinction. [Dated event example](../../docs/case-study.md)

## Why the crew went to lunch

The Copy Clerk orders twice. The joke works because duplication is recognizable. In the actual copy workflow, a source event and its copy have separate outcomes. The card supplies that qualification when the reader needs it. *The Robot Chronicles* uses this relationship between memory and precision across eight episodes and a separate factory prologue.

The release soundtrack was composed and synthesized for these scenes. Radar asks questions in short upward chirps. The recorder answers evenly. At the cafeteria table, a doubled syllable and a glass clink make a tiny exchange audible without speech. Scene descriptions offer a second route through the story when the sound is off. Workshop counters, release signs and financial figures in the art belong to a fictional simulation. [Watch or read the scenes](../../animation/README.md)

## Where the method might help

In an AI workflow, the same fields could distinguish the system that recommends an action from the reviewer authorized to approve it. A logistics handover could separate dispatch, observation and proof of delivery. In manufacturing, recognizing who can stop a line may matter more to a new colleague than learning every service name. Enterprise documentation, infrastructure monitoring, product training and technical communication could use the same test: can the reader identify who knows, who decides and who acts? These are proposed applications. The implementation and evidence in this case concern MEDEM.

## Ownership and evidence

Jelena Fjodorova set the engineering question and product requirements, defined the functional structure, designed the visual method, coordinated the AI-assisted workflow and directed the creative work. She set the acceptance criteria and reviewed the outcomes. AI tools assisted analysis, writing, software implementation, illustration and multimedia production. The release includes the audio synthesis source so a reviewer can inspect how the machine voices and music were made.

The validation checks cover 50 role dialogs, seven departments, 28 selectable directions, nine individual clips and the full film. They exercise keyboard navigation, playback speed, local static hosting and mobile-width layout. They establish what the interface did in the test environment. We have no measured onboarding-time reduction, productivity gain or physical iPhone result. A future study could ask new readers to distinguish permission, submission and confirmation, record their errors, and compare the results with an ordinary system diagram. That would test the human understanding this design was built to support. [Verification record](../../evidence/README.md) · [Media provenance](../../MEDIA_RIGHTS.md)
