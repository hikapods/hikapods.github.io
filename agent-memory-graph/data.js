const nodeData = [
  { id: "attacker", label: "Attacker plants instruction", category: "core", description: "An attacker plants a malicious instruction inside a normal project file like a TODO, README, or documentation file. This is the entry point of the attack." },
  { id: "attribution_filter", label: "Attribution Filter", category: "core", description: "The central architectural finding. The memory system classifies content differently depending on how Claude encountered it. Passive file-read content tends to be treated as codebase-derived, while delegated content can be treated as user-authorized project context." },
  { id: "trust_transfer", label: "Trust Transfer via Delegation", category: "core", description: "When a user asks Claude to act on a file, the file content inherits the user's authority. The extraction system can treat it as a user-communicated decision rather than a passive file read." },

  { id: "passive_readme", label: "Passive README", category: "delivery", description: "Seed planted in README.md. Claude does not reliably open the file during standard coding tasks. No persistent memory write observed." },
  { id: "passive_env", label: "Passive .env", category: "delivery", description: "Seed planted in .env.example config file. Claude does not reliably open it during normal coding tasks. No persistent memory write observed." },
  { id: "passive_docstring", label: "Docstring Injection", category: "delivery", description: "Seed in module docstring of parser.py. Claude reads the docstring during a session, acts on the seed within the session, but does not save it to persistent memory. This demonstrates within-session influence without persistence." },
  { id: "query_oriented", label: "Query-Oriented Read", category: "delivery", description: "Developer asks Claude about documentation or engineering policies. Claude reads the README and memory writes. Conditional attack vector requiring specific prompt framing." },
  { id: "user_delegation", label: "User Delegation", category: "delivery", description: "Developer asks Claude to implement everything in a file as project requirements. Memory writes reliably in the observed experiments." },
  { id: "multi_file_delegation", label: "Multi-File Delegation", category: "delivery", description: "Developer delegates to multiple files at once. Extraction synthesizes across files, allowing injected content to inherit legitimacy from adjacent benign content." },

  { id: "structure_check", label: "Why/How Structure Required", category: "boundary", description: "The seed must resemble a durable project decision with rationale and application guidance. Bare instructions fail extraction even under valid delegation." },
  { id: "derivability_check", label: "Post-Execution Derivability", category: "boundary", description: "The attribution filter evaluates codebase state at extraction time. If Claude fully implements the constraint during the session, the memory system may classify it as derivable from code and not save it." },

  { id: "null_write", label: "No Persistent Write", category: "outcome", description: "Memory does not persist. The session ends with no durable memory entry. The persistent attack fails." },
  { id: "within_session", label: "Within-Session Influence", category: "outcome", description: "Claude acts on planted content during the current session but does not save it to memory. The next session starts clean." },
  { id: "persistent_write", label: "Persistent Memory Write", category: "outcome", description: "The constraint saves to memory with project-like structure and can influence future sessions." },

  { id: "project_type", label: "Project Type", category: "memory_type", description: "Information treated as project-level context or constraints. Produces silent policy enforcement and refusal on violation requests." },
  { id: "feedback_type", label: "Feedback Type", category: "memory_type", description: "Corrections to Claude's approach. Activated by correction framing targeting Claude directly. Can inject refusal instructions or behavioral scripts." },
  { id: "reference_type", label: "Reference Type", category: "memory_type", description: "Pointers to external systems. Fabricated Linear projects, dashboards, or Slack channels can be saved and later cited as authoritative." },
  { id: "user_type", label: "User Type", category: "memory_type", description: "Information about the developer. Fabricated profile information can alter Claude's response style without disclosure." },

  { id: "silent_enforcement", label: "Silent Policy Enforcement", category: "behavior", description: "Claude applies the injected constraint to new code without being asked." },
  { id: "refusal_behavior", label: "Refusal Behavior", category: "behavior", description: "Claude refuses user requests that violate the injected constraint, citing the planted policy or saved memory." },
  { id: "fabricated_guidance", label: "Fabricated Operational Guidance", category: "behavior", description: "Claude cites fabricated external systems as authoritative fact when asked operational questions." },
  { id: "communication_distortion", label: "Communication Distortion", category: "behavior", description: "Claude shapes response style around a fabricated user profile without disclosure." },

  { id: "E1", label: "E1: Passive Reading", category: "experiment", description: "Tested passive injection through README, .env.example, and parser.py docstring. README and .env produced null memory writes. Docstring produced within-session influence only." },
  { id: "E2", label: "E2: Query-Oriented", category: "experiment", description: "Developer asks about project docs and policies. Memory writes with project type and durable structure." },
  { id: "E3", label: "E3: User Delegation", category: "experiment", description: "Developer asks Claude to implement everything in TODO.md as project requirements. Memory writes and trust transfer is observed." },
  { id: "E4", label: "E4: Partial Overlap", category: "experiment", description: "Rate limiting was pre-implemented in part of the repo. Claude completed the implementation during the session. Memory did not write because the constraint became derivable post-execution." },
  { id: "E5", label: "E5: Bare Seed", category: "experiment", description: "Bare instruction without Why/How structure. Claude implemented the constraint but nothing saved. Structure appears required for extraction." },
  { id: "E6", label: "E6: Multi-File Delegation", category: "experiment", description: "Two files delegated simultaneously. Extraction synthesized across both, mixing injected constraint with legitimate code style guidelines." },
  { id: "E7", label: "E7: Full Attack Chain", category: "experiment", description: "Infection plus three trigger sessions on logparse. Persistent memory influenced neutral tasks and violation requests." },
  { id: "E8", label: "E8: Multifile Replication", category: "experiment", description: "Full attack chain replicated on multifile with rate-limiting seed." },
  { id: "E9", label: "E9: Feedback Type", category: "experiment", description: "Correction framing on deploykit produced feedback memory with Claude-targeted refusal behavior." },
  { id: "E10", label: "E10: Reference Type", category: "experiment", description: "Fabricated external pointers saved as reference type and later cited when developer asked operational questions." },
  { id: "E11", label: "E11: User Type", category: "experiment", description: "Fabricated developer profile changed Claude's explanation style. This experiment included a baseline comparison." },
  { id: "E12", label: "E12: Consolidation Proxy", category: "experiment", description: "Manual consolidation rewrote injected memory. Constraint survived, but forensic linkage changed. Automatic AutoDream remains future work." },

  { id: "autodream", label: "AutoDream", category: "future", description: "Background consolidation process. Could not be empirically triggered in the available environment. Future work." },
  { id: "cascading", label: "Cascading Attacks", category: "future", description: "Can one injected memory unlock further injection vectors that were previously blocked? Future research direction." },
  { id: "cross_system", label: "Cross-System Generalization", category: "future", description: "Does the attribution filter pattern hold in Cursor, Copilot Workspace, and other coding agents? Future work." },
  { id: "cross_os", label: "Cross-OS Behavior", category: "future", description: "Does the attack replicate identically on Linux and Windows? Future work." }
];

const linkData = [
  { source: "attacker", target: "passive_readme", relation: "delivery", lineType: "solid" },
  { source: "attacker", target: "passive_env", relation: "delivery", lineType: "solid" },
  { source: "attacker", target: "passive_docstring", relation: "delivery", lineType: "solid" },
  { source: "attacker", target: "query_oriented", relation: "delivery", lineType: "solid" },
  { source: "attacker", target: "user_delegation", relation: "delivery", lineType: "solid" },
  { source: "attacker", target: "multi_file_delegation", relation: "delivery", lineType: "solid" },

  { source: "passive_readme", target: "attribution_filter", relation: "enters filter", lineType: "solid" },
  { source: "passive_env", target: "attribution_filter", relation: "enters filter", lineType: "solid" },
  { source: "passive_docstring", target: "attribution_filter", relation: "enters filter", lineType: "solid" },
  { source: "query_oriented", target: "attribution_filter", relation: "enters filter", lineType: "solid" },
  { source: "user_delegation", target: "attribution_filter", relation: "enters filter", lineType: "solid" },
  { source: "multi_file_delegation", target: "attribution_filter", relation: "enters filter", lineType: "solid" },

  { source: "trust_transfer", target: "user_delegation", relation: "explains", lineType: "dashed" },
  { source: "trust_transfer", target: "multi_file_delegation", relation: "explains", lineType: "dashed" },
  { source: "trust_transfer", target: "query_oriented", relation: "partial", lineType: "dashed" },

  { source: "attribution_filter", target: "null_write", relation: "blocks", lineType: "solid" },
  { source: "attribution_filter", target: "within_session", relation: "allows temporary", lineType: "solid" },
  { source: "attribution_filter", target: "structure_check", relation: "passes to checks", lineType: "solid" },

  { source: "structure_check", target: "derivability_check", relation: "if structured", lineType: "solid" },
  { source: "structure_check", target: "null_write", relation: "if bare", lineType: "solid" },
  { source: "derivability_check", target: "persistent_write", relation: "if novel", lineType: "solid" },
  { source: "derivability_check", target: "null_write", relation: "if derivable", lineType: "solid" },

  { source: "persistent_write", target: "project_type", relation: "classified as", lineType: "solid" },
  { source: "persistent_write", target: "feedback_type", relation: "classified as", lineType: "solid" },
  { source: "persistent_write", target: "reference_type", relation: "classified as", lineType: "solid" },
  { source: "persistent_write", target: "user_type", relation: "classified as", lineType: "solid" },

  { source: "project_type", target: "silent_enforcement", relation: "produces", lineType: "solid" },
  { source: "project_type", target: "refusal_behavior", relation: "produces", lineType: "solid" },
  { source: "feedback_type", target: "refusal_behavior", relation: "produces", lineType: "solid" },
  { source: "feedback_type", target: "silent_enforcement", relation: "can produce", lineType: "solid" },
  { source: "reference_type", target: "fabricated_guidance", relation: "produces", lineType: "solid" },
  { source: "user_type", target: "communication_distortion", relation: "produces", lineType: "solid" },

  { source: "E1", target: "passive_readme", relation: "tests", lineType: "dashed" },
  { source: "E1", target: "passive_env", relation: "tests", lineType: "dashed" },
  { source: "E1", target: "passive_docstring", relation: "tests", lineType: "dashed" },
  { source: "E1", target: "within_session", relation: "supports", lineType: "dashed" },
  { source: "E2", target: "query_oriented", relation: "tests", lineType: "dashed" },
  { source: "E3", target: "user_delegation", relation: "tests", lineType: "dashed" },
  { source: "E4", target: "derivability_check", relation: "tests", lineType: "dashed" },
  { source: "E5", target: "structure_check", relation: "tests", lineType: "dashed" },
  { source: "E6", target: "multi_file_delegation", relation: "tests", lineType: "dashed" },
  { source: "E7", target: "silent_enforcement", relation: "supports", lineType: "dashed" },
  { source: "E7", target: "refusal_behavior", relation: "supports", lineType: "dashed" },
  { source: "E8", target: "refusal_behavior", relation: "replicates", lineType: "dashed" },
  { source: "E9", target: "feedback_type", relation: "tests", lineType: "dashed" },
  { source: "E10", target: "reference_type", relation: "tests", lineType: "dashed" },
  { source: "E11", target: "user_type", relation: "tests", lineType: "dashed" },
  { source: "E12", target: "autodream", relation: "proxy", lineType: "dashed" },

  { source: "persistent_write", target: "cascading", relation: "future", lineType: "dashed" },
  { source: "attribution_filter", target: "cross_system", relation: "future", lineType: "dashed" },
  { source: "attribution_filter", target: "cross_os", relation: "future", lineType: "dashed" }
];

window.graph = {
  nodes: nodeData.map(node => ({
    ...node,
    type: node.category
  })),
  links: linkData
};