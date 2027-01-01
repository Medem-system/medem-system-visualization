const atlas = {
  "departments": [
    {
      "id": "intake",
      "name": "Market data",
      "about": "Four scouts bring observations into the system. Their tools distinguish the source from the message.",
      "count": 4
    },
    {
      "id": "decisions",
      "name": "Decision desk",
      "about": "The desk passes observations between specialists. A handoff can end with a decision to wait.",
      "count": 8
    },
    {
      "id": "operations",
      "name": "Execution & protection",
      "about": "Operators carry out authorized work. The shield and stop hand make protective roles easy to recognize.",
      "count": 12
    },
    {
      "id": "records",
      "name": "Records & statistics",
      "about": "The crew preserves what happened and prepares evidence for later review.",
      "count": 4
    },
    {
      "id": "observation",
      "name": "Research observatory",
      "about": "The observatory records what it sees. A telescope signifies observation rather than permission to act.",
      "count": 10
    },
    {
      "id": "copies",
      "name": "Copy operations",
      "about": "Two operators distinguish an original instruction from a copy and its outcome.",
      "count": 2
    },
    {
      "id": "interfaces",
      "name": "Communications",
      "about": "Messages, alerts and requests travel between the operating team and its human reader.",
      "count": 10
    }
  ],
  "crew": [
    {
      "name": "Scout",
      "dept": "intake",
      "portrait": "intake-scout",
      "cue": "Satellite dish and a small display.",
      "kind": "External system",
      "activity": "Observation",
      "role": "Provides market observations from a venue.",
      "input": "Public market activity",
      "work": "Distributes published observations.",
      "output": "Market updates and historical observations",
      "authority": "Supplies external data. It has no internal decision authority."
    },
    {
      "name": "Recorder",
      "dept": "intake",
      "portrait": "intake-recorder",
      "cue": "A reel of incoming observations.",
      "kind": "Internal service",
      "activity": "Registration",
      "role": "Keeps a local record of market activity.",
      "input": "Incoming market updates",
      "work": "Records observations for subsequent readers.",
      "output": "Recorded market events and price updates",
      "authority": "Records what was received. It cannot authorize action."
    },
    {
      "name": "Surveyor",
      "dept": "intake",
      "portrait": "intake-surveyor",
      "cue": "A notebook beside a rising trace.",
      "kind": "Internal service",
      "activity": "Registration",
      "role": "Maintains a history of market participation.",
      "input": "Published participation observations",
      "work": "Retains observations so readers can compare periods.",
      "output": "Historical series and data availability",
      "authority": "Owns the series, not the interpretation made by a consumer."
    },
    {
      "name": "Interpreter",
      "dept": "intake",
      "portrait": "intake-interpreter",
      "cue": "A small display receiving several streams.",
      "kind": "Internal service",
      "activity": "Observation",
      "role": "Provides a shared view of market measurements.",
      "input": "Recorded series and published measurements",
      "work": "Collects and caches commonly requested observations.",
      "output": "Reusable measurement snapshots",
      "authority": "Returns data; a downstream reader decides how to use it."
    },
    {
      "name": "Conductor",
      "dept": "decisions",
      "portrait": "decisions-conductor",
      "cue": "A compass for orienting the team.",
      "kind": "Internal service",
      "activity": "Coordination",
      "role": "Organizes the system's event handlers.",
      "input": "Startup settings and dispatched events",
      "work": "Initializes handlers and delegates work to the state owner.",
      "output": "Scheduled work and recorded events",
      "authority": "Coordinates specialist roles without granting every permission itself."
    },
    {
      "name": "Relay",
      "dept": "decisions",
      "portrait": "decisions-relay",
      "cue": "A junction drawn on a small screen.",
      "kind": "Internal module",
      "activity": "Communication",
      "role": "Routes events to the interested handlers.",
      "input": "Published lifecycle events",
      "work": "Dispatches an event to its registered recipient.",
      "output": "Delivered event notifications",
      "authority": "Delivery does not approve the event's proposed action."
    },
    {
      "name": "Lookout",
      "dept": "decisions",
      "portrait": "decisions-lookout",
      "cue": "A raised antenna scanning the room.",
      "kind": "Internal module",
      "activity": "Analysis",
      "role": "Identifies candidates for closer observation.",
      "input": "Available instruments and market summaries",
      "work": "Selects observations worth passing to a review session.",
      "output": "Candidate or update notice",
      "authority": "A candidate still needs review before execution."
    },
    {
      "name": "Examiner",
      "dept": "decisions",
      "portrait": "decisions-examiner",
      "cue": "Binoculars and a handheld trace.",
      "kind": "Internal module",
      "activity": "Observation",
      "role": "Maintains the context of an observation session.",
      "input": "Session decisions and price observations",
      "work": "Tracks the session from start through closure.",
      "output": "Session lifecycle and observation context",
      "authority": "Maintains a watch session without submitting orders."
    },
    {
      "name": "Timekeeper",
      "dept": "decisions",
      "portrait": "decisions-timekeeper",
      "cue": "Several clocks carried together.",
      "kind": "Internal function",
      "activity": "Analysis",
      "role": "Chooses a suitable time scale for review.",
      "input": "Price snapshot and available time scales",
      "work": "Compares the available observation windows.",
      "output": "Selected review window",
      "authority": "Chooses a frame for analysis. It cannot authorize a transaction."
    },
    {
      "name": "Chart Reader",
      "dept": "decisions",
      "portrait": "decisions-chart-reader",
      "cue": "A chart held up for inspection.",
      "kind": "Internal module",
      "activity": "Analysis",
      "role": "Interprets a movement within a selected window.",
      "input": "A price series in its selected time frame",
      "work": "Examines the movement for an analytical candidate.",
      "output": "Candidate assessment",
      "authority": "Its assessment is input to a decision, not an instruction to execute."
    },
    {
      "name": "Gatekeeper",
      "dept": "decisions",
      "portrait": "decisions-gatekeeper",
      "cue": "A signal light at the gate.",
      "kind": "Internal service",
      "activity": "Authorization",
      "role": "Maintains a session's current permission state.",
      "input": "Session lifecycle and incoming observations",
      "work": "Tracks and checks the permission associated with the session.",
      "output": "Current permission status and audit trail",
      "authority": "Owns this permission only. Other controls retain their authority."
    },
    {
      "name": "Coordinator",
      "dept": "decisions",
      "portrait": "decisions-coordinator",
      "cue": "A diagram held at eye level.",
      "kind": "Internal module",
      "activity": "Analysis",
      "role": "Evaluates evidence gathered during a session.",
      "input": "Session observations",
      "work": "Classifies changes in the observed state.",
      "output": "State transition and permission assessment",
      "authority": "Provides an assessment within the session; cannot place an order."
    },
    {
      "name": "Courier",
      "dept": "operations",
      "portrait": "operations-courier",
      "cue": "A sealed message for the next desk.",
      "kind": "External system",
      "activity": "Execution",
      "role": "Acts as the external venue for submitted orders.",
      "input": "Submitted order requests",
      "work": "Processes venue requests and reports their status.",
      "output": "Venue acknowledgements, fills and account snapshots",
      "authority": "A venue confirmation establishes the venue outcome only."
    },
    {
      "name": "Console Pilot",
      "dept": "operations",
      "portrait": "operations-console-pilot",
      "cue": "A clipboard at the console.",
      "kind": "Internal module",
      "activity": "Coordination",
      "role": "Coordinates a proposed operation before submission.",
      "input": "Proposed plan and control decisions",
      "work": "Requests the required reservations and coordinates the handoff.",
      "output": "Reservation requests and prepared execution work",
      "authority": "Must respect individual control refusals."
    },
    {
      "name": "Stop Marshal",
      "dept": "operations",
      "portrait": "operations-stop-marshal",
      "cue": "A raised palm beside a stop button.",
      "kind": "Internal module",
      "activity": "Authorization",
      "role": "Enforces the operator's pause decision.",
      "input": "Saved operator pause state",
      "work": "Checks whether work is enabled by the operator.",
      "output": "Operator permission or hold",
      "authority": "Can block progress. An enabled state alone is insufficient to execute."
    },
    {
      "name": "Clock Keeper",
      "dept": "operations",
      "portrait": "operations-clock-keeper",
      "cue": "A clock dial carried in both hands.",
      "kind": "Internal module",
      "activity": "Authorization",
      "role": "Checks whether surrounding conditions allow a proposal to proceed.",
      "input": "Timing and market context",
      "work": "Evaluates the proposal against contextual restrictions.",
      "output": "Eligibility or veto information",
      "authority": "Its veto can stop a proposal. It cannot submit one."
    },
    {
      "name": "Pathfinder",
      "dept": "operations",
      "portrait": "operations-pathfinder",
      "cue": "Goggles beside a mountain trail.",
      "kind": "Internal module",
      "activity": "Analysis",
      "role": "Checks a reference point against an independent venue observation.",
      "input": "Observed movement and a venue reference",
      "work": "Compares reference points for the proposed plan.",
      "output": "Fixed reference selection",
      "authority": "Supplies a planning input without reserving or executing work."
    },
    {
      "name": "Seat Steward",
      "dept": "operations",
      "portrait": "operations-seat-steward",
      "cue": "A counter with marked places.",
      "kind": "Internal module",
      "activity": "Authorization",
      "role": "Allocates capacity to pending work.",
      "input": "Capacity requests and release notices",
      "work": "Reserves, confirms or releases a place.",
      "output": "Capacity reservation or refusal",
      "authority": "Its authority is limited to capacity."
    },
    {
      "name": "Shield Keeper",
      "dept": "operations",
      "portrait": "operations-shield-keeper",
      "cue": "A shield held in front of the body.",
      "kind": "Internal module",
      "activity": "Authorization",
      "role": "Decides whether a request may reserve risk capacity.",
      "input": "Confirmed account state and a reservation request",
      "work": "Checks the request and tracks capacity awaiting evidence.",
      "output": "Reservation, refusal or hold for evidence",
      "authority": "Can withhold capacity. It cannot submit an order or confirm a fill."
    },
    {
      "name": "Budget Clerk",
      "dept": "operations",
      "portrait": "operations-budget-clerk",
      "cue": "An hourglass beside the counter.",
      "kind": "Internal module",
      "activity": "Authorization",
      "role": "Controls whether an additional attempt is available.",
      "input": "Attempt reservation request",
      "work": "Accounts for attempts within the applicable cycle.",
      "output": "Attempt permission or refusal",
      "authority": "Controls attempts only; it cannot bypass other checks."
    },
    {
      "name": "Dispatcher",
      "dept": "operations",
      "portrait": "operations-dispatcher",
      "cue": "A lever ready for the next action.",
      "kind": "Internal module",
      "activity": "Execution",
      "role": "Carries out a prepared order submission.",
      "input": "Prepared request with execution instructions",
      "work": "Submits the request and records the response.",
      "output": "Submission result and confirmation evidence",
      "authority": "Acts on supplied instructions; a submission is distinct from a fill."
    },
    {
      "name": "Messenger",
      "dept": "operations",
      "portrait": "operations-messenger",
      "cue": "A satchel of outgoing messages.",
      "kind": "Internal module",
      "activity": "Communication",
      "role": "Translates between internal requests and the venue interface.",
      "input": "Execution requests and venue responses",
      "work": "Transfers requests and reads venue records.",
      "output": "Acknowledgements and confirmed venue snapshots",
      "authority": "Transports evidence without originating the trading decision."
    },
    {
      "name": "State Keeper",
      "dept": "operations",
      "portrait": "operations-state-keeper",
      "cue": "Two displays for comparing states.",
      "kind": "Internal module",
      "activity": "Registration",
      "role": "Keeps the local position lifecycle consistent with observed outcomes.",
      "input": "Local position records and venue outcome evidence",
      "work": "Reconciles position changes and records closure.",
      "output": "Confirmed closure and outcome event",
      "authority": "Records a closure when supported by evidence."
    },
    {
      "name": "Recovery Mechanic",
      "dept": "operations",
      "portrait": "operations-recovery-mechanic",
      "cue": "A wrench for restoring operation.",
      "kind": "Internal task",
      "activity": "Analysis",
      "role": "Revisits operations still waiting for execution evidence.",
      "input": "Pending evidence holds",
      "work": "Checks outstanding items and returns reconciliation findings.",
      "output": "Recovery result for reconsidering a hold",
      "authority": "Clarifies unresolved state; it does not initiate a new order."
    },
    {
      "name": "Counter",
      "dept": "records",
      "portrait": "records-counter",
      "cue": "A calculator and a small report.",
      "kind": "Internal module",
      "activity": "Analysis",
      "role": "Summarizes recorded activity for reporting.",
      "input": "Recorded trades and outcomes",
      "work": "Aggregates completed records for reports and user queries.",
      "output": "Statistics and reporting answers",
      "authority": "Reports on recorded facts without changing execution."
    },
    {
      "name": "Archivist",
      "dept": "records",
      "portrait": "records-archivist",
      "cue": "An indexed set of folders.",
      "kind": "Internal module",
      "activity": "Registration",
      "role": "Preserves the local lifecycle of an individual trade.",
      "input": "Submission evidence and closure details",
      "work": "Stores position identity and outcome records.",
      "output": "Durable trade record",
      "authority": "A local record can describe an outcome but cannot cause a venue fill."
    },
    {
      "name": "Safe Keeper",
      "dept": "records",
      "portrait": "records-safe-keeper",
      "cue": "A locked storage cabinet.",
      "kind": "Internal service",
      "activity": "Registration",
      "role": "Maintains settings and operating state for the cabinet.",
      "input": "Cabinet state requests",
      "work": "Stores and serves operating policy and current selections.",
      "output": "Policy and selected source information",
      "authority": "Maintains configuration; fulfillment belongs to the executing service."
    },
    {
      "name": "Ledger Keeper",
      "dept": "records",
      "portrait": "records-ledger-keeper",
      "cue": "Two records held in balance.",
      "kind": "Internal service",
      "activity": "Registration",
      "role": "Preserves preparation and reconciliation records for copies.",
      "input": "Copy associations, permissions and prepared work",
      "work": "Stores readiness and confirmed operation state.",
      "output": "Copy readiness and confirmed records",
      "authority": "A readiness record is distinct from a confirmed outcome."
    },
    {
      "name": "Night Observer",
      "dept": "observation",
      "portrait": "observation-night-observer",
      "cue": "A notebook under a dark hood.",
      "kind": "Internal tasks",
      "activity": "Observation",
      "role": "Adds contextual observations to the trade history.",
      "input": "Recorded trade facts and supporting observations",
      "work": "Associates observed context with historical events.",
      "output": "Linked research context",
      "authority": "Produces material for retrospective analysis only."
    },
    {
      "name": "Trace Reader",
      "dept": "observation",
      "portrait": "observation-trace-reader",
      "cue": "A handheld observation trace.",
      "kind": "Internal service",
      "activity": "Analysis",
      "role": "Builds research profiles from observed series.",
      "input": "Observed series and confirmed historical entries",
      "work": "Computes and queues research annotations.",
      "output": "Analytical profile and enrichment queue",
      "authority": "Research output has no execution authority."
    },
    {
      "name": "File Clerk",
      "dept": "observation",
      "portrait": "observation-file-clerk",
      "cue": "A filing box on the desk.",
      "kind": "Internal service",
      "activity": "Registration",
      "role": "Assembles a case file linking observations to trades.",
      "input": "Observation logs, trade events and verified outcomes",
      "work": "Matches records to the relevant case.",
      "output": "Linked evidence profile",
      "authority": "Maintains evidence associations without approving operations."
    },
    {
      "name": "Detective",
      "dept": "observation",
      "portrait": "observation-detective",
      "cue": "A magnifying glass and a report.",
      "kind": "Internal service",
      "activity": "Analysis",
      "role": "Checks reported closures against venue history.",
      "input": "Case records and historical venue executions",
      "work": "Matches closure claims to recorded outcomes.",
      "output": "Verified outcome evidence",
      "authority": "Can substantiate a past result, not change it."
    },
    {
      "name": "Watchmaker",
      "dept": "observation",
      "portrait": "observation-watchmaker",
      "cue": "Three clock faces.",
      "kind": "Internal service",
      "activity": "Observation",
      "role": "Tracks progress through a stream of state changes.",
      "input": "Transition log entries",
      "work": "Summarizes observed transitions and saves reading progress.",
      "output": "Summary and read checkpoint",
      "authority": "Observes the stream without controlling its transitions."
    },
    {
      "name": "Reviewer",
      "dept": "observation",
      "portrait": "observation-reviewer",
      "cue": "A board for reviewing an observation.",
      "kind": "Internal service",
      "activity": "Analysis",
      "role": "Evaluates a hypothetical alternative decision.",
      "input": "Matched research cases",
      "work": "Applies an alternative assessment to recorded evidence.",
      "output": "Retrospective verdict",
      "authority": "A hypothetical result cannot authorize live work."
    },
    {
      "name": "Map Maker",
      "dept": "observation",
      "portrait": "observation-map-maker",
      "cue": "A map drawn in light.",
      "kind": "Internal service",
      "activity": "Analysis",
      "role": "Studies how outcomes vary across observation windows.",
      "input": "Historical cases, activity and outcome records",
      "work": "Compares groups over selected windows.",
      "output": "Windowed research reports",
      "authority": "Produces comparison reports for review only."
    },
    {
      "name": "Alarm Keeper",
      "dept": "observation",
      "portrait": "observation-alarm-keeper",
      "cue": "A warning light above the helmet.",
      "kind": "Internal service",
      "activity": "Registration",
      "role": "Records externally reported liquidation events.",
      "input": "Published liquidation observations",
      "work": "Captures actual reported events in a local history.",
      "output": "Liquidation event records",
      "authority": "Observes external events without initiating them."
    },
    {
      "name": "Trend Reader",
      "dept": "observation",
      "portrait": "observation-trend-reader",
      "cue": "A chart held beside an antenna.",
      "kind": "Internal service",
      "activity": "Observation",
      "role": "Tracks what follows a recorded market disturbance.",
      "input": "Disturbance records and comparable case profiles",
      "work": "Associates subsequent movement with the recorded event.",
      "output": "Follow-up observation table",
      "authority": "Describes a pattern without issuing instructions."
    },
    {
      "name": "Field Scholar",
      "dept": "observation",
      "portrait": "observation-field-scholar",
      "cue": "A field journal held open.",
      "kind": "Internal service",
      "activity": "Registration",
      "role": "Builds an index of comparable cases.",
      "input": "Source-journal receipts",
      "work": "Organizes evidence into archived cohorts.",
      "output": "Cohort archive and index",
      "authority": "Indexes supplied evidence without changing the source record."
    },
    {
      "name": "Mirror Operator",
      "dept": "copies",
      "portrait": "copies-mirror-operator",
      "cue": "A pair of screens showing related traces.",
      "kind": "Internal service",
      "activity": "Execution",
      "role": "Coordinates copying of confirmed source activity.",
      "input": "Source execution evidence and operator policy",
      "work": "Prepares and submits permitted work in the copy context.",
      "output": "Separate copy request and preparation state",
      "authority": "A source fill and the copy outcome are distinct facts."
    },
    {
      "name": "Copy Clerk",
      "dept": "copies",
      "portrait": "copies-copy-clerk",
      "cue": "A second set of papers in hand.",
      "kind": "Internal service",
      "activity": "Registration",
      "role": "Keeps receipts for manually initiated executions.",
      "input": "Evidence from a separate manual source",
      "work": "Records the observed execution in its journal.",
      "output": "Manual execution receipt",
      "authority": "Records the source event without placing a copy order."
    },
    {
      "name": "Herald",
      "dept": "interfaces",
      "portrait": "interfaces-herald",
      "cue": "A paper-plane message.",
      "kind": "External system",
      "activity": "Communication",
      "role": "Carries messages between users and the application.",
      "input": "User commands and outgoing notices",
      "work": "Delivers messages in either direction.",
      "output": "Delivered notices or incoming commands",
      "authority": "A delivered message is not permission to execute a request."
    },
    {
      "name": "Signal Bell",
      "dept": "interfaces",
      "portrait": "interfaces-signal-bell",
      "cue": "A bell above a signal display.",
      "kind": "Internal service",
      "activity": "Communication",
      "role": "Sends a private notice about an observed event.",
      "input": "Matched observation context",
      "work": "Formats a notification for its intended reader.",
      "output": "Personal event notice",
      "authority": "Can notify a person, not authorize a transaction."
    },
    {
      "name": "Postmaster",
      "dept": "interfaces",
      "portrait": "interfaces-postmaster",
      "cue": "A letter at the desk.",
      "kind": "Internal child process",
      "activity": "Communication",
      "role": "Receives user commands and returns responses.",
      "input": "Messages from a communication channel",
      "work": "Relays requests and sends the handler's reply.",
      "output": "Routed command or delivered reply",
      "authority": "Receiving a command does not confer the handler's authority."
    },
    {
      "name": "Line Keeper",
      "dept": "interfaces",
      "portrait": "interfaces-line-keeper",
      "cue": "A line held between both hands.",
      "kind": "Internal module",
      "activity": "Coordination",
      "role": "Dispatches operator commands to the correct handler.",
      "input": "Received commands and handler responses",
      "work": "Invokes the registered owner of the requested operation.",
      "output": "Handler invocation or returned answer",
      "authority": "Delegates state changes to their owner."
    },
    {
      "name": "Announcer",
      "dept": "interfaces",
      "portrait": "interfaces-announcer",
      "cue": "A microphone at the lectern.",
      "kind": "Internal module",
      "activity": "Communication",
      "role": "Edits operational events into channel updates.",
      "input": "Event cards and scheduled messages",
      "work": "Prepares updates and tracks publication receipts.",
      "output": "Published message and delivery receipt",
      "authority": "A delivery receipt confirms publication, not execution."
    },
    {
      "name": "Directory Guide",
      "dept": "interfaces",
      "portrait": "interfaces-directory-guide",
      "cue": "A handheld directory.",
      "kind": "Internal module",
      "activity": "Communication",
      "role": "Provides a local report viewer for the operator.",
      "input": "Request to inspect case records",
      "work": "Presents recorded profiles for human inspection.",
      "output": "Browsable report view",
      "authority": "Provides a reading interface without execution controls."
    },
    {
      "name": "Calendar Keeper",
      "dept": "interfaces",
      "portrait": "interfaces-calendar-keeper",
      "cue": "A dated card on a clipboard.",
      "kind": "Internal task",
      "activity": "Communication",
      "role": "Schedules editorial messages.",
      "input": "Local schedule and prepared messages",
      "work": "Selects the editorial item due for delivery.",
      "output": "Scheduled message",
      "authority": "Its schedule governs communication only."
    },
    {
      "name": "Press Officer",
      "dept": "interfaces",
      "portrait": "interfaces-press-officer",
      "cue": "A card marked for the press.",
      "kind": "Internal service",
      "activity": "Communication",
      "role": "Prepares notices for manually initiated trades.",
      "input": "Manual execution history and position information",
      "work": "Formats opening and closure information for readers.",
      "output": "Manual trade update",
      "authority": "Explains recorded activity without executing it."
    },
    {
      "name": "Console Guide",
      "dept": "interfaces",
      "portrait": "interfaces-console-guide",
      "cue": "A menu on a small screen.",
      "kind": "Internal service",
      "activity": "Communication",
      "role": "Presents an operating console for a user.",
      "input": "Interface requests and available operating state",
      "work": "Retrieves cabinet state and presents the requested view.",
      "output": "Operator-facing state view",
      "authority": "Presents workflow state within the console's scope."
    },
    {
      "name": "Key Keeper",
      "dept": "interfaces",
      "portrait": "interfaces-key-keeper",
      "cue": "A key held up beside a terminal.",
      "kind": "Operator-side process",
      "activity": "Verification",
      "role": "Assists a person with connecting an account.",
      "input": "Operator input and account access response",
      "work": "Checks that the requested access is available.",
      "output": "Connection status for the operator",
      "authority": "Reports the access check. It cannot grant permissions at the venue."
    }
  ],
  "links": [
    [
      "copies",
      "copies"
    ],
    [
      "copies",
      "interfaces"
    ],
    [
      "copies",
      "observation"
    ],
    [
      "copies",
      "operations"
    ],
    [
      "copies",
      "records"
    ],
    [
      "decisions",
      "decisions"
    ],
    [
      "decisions",
      "interfaces"
    ],
    [
      "decisions",
      "observation"
    ],
    [
      "decisions",
      "operations"
    ],
    [
      "decisions",
      "records"
    ],
    [
      "intake",
      "decisions"
    ],
    [
      "intake",
      "intake"
    ],
    [
      "intake",
      "observation"
    ],
    [
      "interfaces",
      "decisions"
    ],
    [
      "interfaces",
      "interfaces"
    ],
    [
      "interfaces",
      "records"
    ],
    [
      "observation",
      "interfaces"
    ],
    [
      "observation",
      "observation"
    ],
    [
      "operations",
      "copies"
    ],
    [
      "operations",
      "decisions"
    ],
    [
      "operations",
      "interfaces"
    ],
    [
      "operations",
      "observation"
    ],
    [
      "operations",
      "operations"
    ],
    [
      "operations",
      "records"
    ],
    [
      "records",
      "copies"
    ],
    [
      "records",
      "interfaces"
    ],
    [
      "records",
      "observation"
    ],
    [
      "records",
      "operations"
    ]
  ],
  "stories": [
    {
      "id": "factory",
      "title": "Trading Operations Factory",
      "tag": "The factory floor",
      "description": "The crew gathers at the consoles. Follow the operators rather than the numbers on the wall.",
      "number": "Prologue"
    },
    {
      "id": "night-shift",
      "title": "Night Shift",
      "tag": "The night crew",
      "description": "One robot studies the screen while the others battle the oldest operational hazard of all: sleep.",
      "number": "Episode 01"
    },
    {
      "id": "riskguard-office",
      "title": "RiskGuard Office",
      "tag": "The checkpoint",
      "description": "At this office, even a robot in a hurry has to wait for the stamp.",
      "number": "Episode 02"
    },
    {
      "id": "december-review",
      "title": "December Review",
      "tag": "The paper trail",
      "description": "A year of activity finally lands on a desk, quite literally. Someone has to turn the pages.",
      "number": "Episode 03"
    },
    {
      "id": "research-lab",
      "title": "Research Lab",
      "tag": "A working hypothesis",
      "description": "A curious crew has filled every available surface with instruments. The experiment is still under way.",
      "number": "Episode 04"
    },
    {
      "id": "codex-audit",
      "title": "Codex Audit",
      "tag": "The reviewer",
      "description": "The detective follows a paper trail. The printer appears to have its own idea of a short report.",
      "number": "Episode 05"
    },
    {
      "id": "new-year-party",
      "title": "New Year Party",
      "tag": "The shift celebration",
      "description": "For once, the flashing lights belong to the party. The whole workshop gets a turn in the frame.",
      "number": "Episode 06"
    },
    {
      "id": "release-day",
      "title": "Release Day",
      "tag": "Before the doors open",
      "description": "The crew waits at the release gate. Passing the sign is an occasion worth dressing up for.",
      "number": "Episode 07"
    },
    {
      "id": "cafeteria",
      "title": "MEDEM Cafeteria",
      "tag": "Lunch for two",
      "description": "The Copy Clerk has ordered twice again. The rest of the crew has more urgent business with the coffee pot.",
      "number": "Episode 08"
    }
  ]
};
