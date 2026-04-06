"use client";

import { useMemo, useState } from "react";

type Role = "Admin" | "Manager" | "Operator" | "CSM";
type Stage = "Kickoff" | "Setup" | "Adoption" | "Expansion";

const roleCopy: Record<Role, [string, string, string]> = {
  Admin: [
    "Short-form video, live kickoff, and a security-ready checklist.",
    "Step-by-step flows for permissions, templates, approvals, and admin controls.",
    "Plain-language explanation snippets with examples for webhooks, tokens, and syncs."
  ],
  Manager: [
    "Role expectations, reporting overview, and a team-ready checklist.",
    "How to coach adoption, review handoffs, and spot process drift.",
    "Integration snippets framed around visibility, alerts, and outcome tracking."
  ],
  Operator: [
    "How to get started fast, with a lightweight walkthrough and job-aid.",
    "Daily usage flows, exception handling, and practical shortcuts.",
    'API basics translated into "what do I click?" operational terms.'
  ],
  CSM: [
    "Customer kickoff, success criteria, and value milestones.",
    "Adoption playbooks, escalation paths, and renewal-friendly workflows.",
    "Integration context designed to help customers unblock launch plans."
  ]
};

const stages: { title: Stage; status: string; tone: "good" | "warn" | "info" | "bad"; detail: string }[] = [
  { title: "Kickoff", status: "Complete", tone: "good", detail: "Goals, timeline, and stakeholder map are in place." },
  { title: "Setup", status: "In progress", tone: "warn", detail: "Workspace config and permissions are being finalized." },
  { title: "Adoption", status: "Next", tone: "info", detail: "Core training and first workflow activation land here." },
  { title: "Expansion", status: "Blocked", tone: "bad", detail: "Advanced use cases wait on the first value milestone." }
];

const metrics = [
  { value: "72%", label: "onboarding completion within 14 days" },
  { value: "41%", label: "drop in support tickets after academy launch" },
  { value: "18 min", label: "avg. time to first workflow activation" }
];

const adoptionSeries = [
  { label: "Wk 1", value: 34 },
  { label: "Wk 2", value: 52 },
  { label: "Wk 3", value: 68 },
  { label: "Wk 4", value: 78 }
];

const academySignals = [
  { label: "Feature activation", value: "78%", tone: "good" as const },
  { label: "Session attendance", value: "24/30", tone: "info" as const },
  { label: "Ticket deflection", value: "41%", tone: "warn" as const }
];

const moduleStates = ["All", "Recorded", "Live", "On-site"] as const;

export function Dashboard() {
  const [role, setRole] = useState<Role>("Admin");
  const [moduleState, setModuleState] = useState<(typeof moduleStates)[number]>("All");
  const [selectedStage, setSelectedStage] = useState<Stage>("Setup");

  const journey = roleCopy[role];
  const liveModules = useMemo(() => {
    const base = [
      { title: "Workflow cards", copy: "Goal, demo, check-for-understanding, and next step." },
      { title: "Integration examples", copy: "CRM sync, webhook trigger, approval chain, reporting export." },
      { title: "API explanation snippet", copy: "Plain-English analogy for how systems exchange work." }
    ];

    if (moduleState === "All") return base;
    return base.filter((_, index) => (moduleState === "Recorded" ? index !== 1 : moduleState === "Live" ? index !== 2 : index !== 0));
  }, [moduleState]);

  return (
    <main className="shell">
      <div className="grid-noise" />
      <section className="hero">
        <div className="hero-card">
          <div className="hero-orb hero-orb-one" />
          <div className="hero-orb hero-orb-two" />
          <div className="brand-row">
            <div className="wordmark">
              <span className="wordmark-mark">E</span>
              <div>
                <div className="wordmark-name">EnableLoop</div>
                <div className="wordmark-tag">Customer education, sharpened.</div>
              </div>
            </div>
            <div className="brand-chip">MIT licensed</div>
          </div>
          <div className="eyebrow">Customer training platform</div>
          <h1>Turn product complexity into a clean learning engine.</h1>
          <p className="lede">
            A premium SaaS training hub for onboarding, academy content, role-based paths, live enablement,
            adoption metrics, and AI-assisted content creation.
          </p>
          <p className="credit">
            Built as a collaboration between one human and Codex from OpenAI. <a href="https://openai.com/codex" target="_blank" rel="noreferrer">Codex</a>
          </p>
          <div className="hero-actions">
            <button className="button">Launch training academy</button>
            <button className="button secondary">Preview onboarding journey</button>
          </div>
          <div className="hero-grid">
            <div className="hero-metrics">
              {metrics.map((metric) => (
                <div className="metric" key={metric.label}>
                  <div className="value">{metric.value}</div>
                  <div className="label">{metric.label}</div>
                </div>
              ))}
            </div>
            <div className="hero-visual">
              <div className="hero-visual-top">
                <div>
                  <div className="kicker">Adoption pulse</div>
                  <div className="big">Momentum curve</div>
                </div>
                <span className="badge good">Healthy</span>
              </div>
              <div className="chart" aria-label="Adoption chart">
                {adoptionSeries.map((point) => (
                  <div className="bar-wrap" key={point.label}>
                    <span className="bar" style={{ height: `${point.value}%` }} />
                    <span className="bar-label">{point.label}</span>
                  </div>
                ))}
              </div>
              <div className="signal-row">
                {academySignals.map((signal) => (
                  <div className="signal" key={signal.label}>
                    <span className={`badge ${signal.tone}`}>{signal.value}</span>
                    <span>{signal.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <aside className="sidebar">
          <Panel title="Onboarding Snapshot" badge="Live" badgeTone="good">
            <div className="status-list">
              {stages.map((stage) => (
                <button
                  key={stage.title}
                  className={`status-row ${selectedStage === stage.title ? "active" : ""}`}
                  onClick={() => setSelectedStage(stage.title)}
                >
                  <span>{stage.title}</span>
                  <span className={`badge ${stage.tone}`}>{stage.status}</span>
                </button>
              ))}
            </div>
            <p className="subtle-copy">{stages.find((stage) => stage.title === selectedStage)?.detail}</p>
          </Panel>

          <Panel title="Common Blockers" badge="AI suggested" badgeTone="warn">
            <div className="blocker-list">
              <MiniCard title="API authentication not confirmed" copy="Show a 90-second secure setup walkthrough and a fallback CSV import path." />
              <MiniCard title="Workflow ownership unclear" copy="Assign one admin and one operational owner before the first live session." />
              <MiniCard title="Integration scope too wide" copy="Reduce to one must-have integration and one stretch goal for launch week." />
            </div>
          </Panel>
        </aside>
      </section>

      <section className="main">
        <Panel title="Learning Journey Builder" subtitle="Structured by role, stage, and complexity so training stays scalable." badge="Drag, sequence, assign" badgeTone="good">
          <div className="tabs">
            {(["Admin", "Manager", "Operator", "CSM"] as Role[]).map((item) => (
              <button key={item} className={`tab ${role === item ? "active" : ""}`} onClick={() => setRole(item)}>
                {item}
              </button>
            ))}
          </div>

          <div className="journey-banner">
            <div>
              <div className="kicker">Selected role</div>
              <div className="big">{role}</div>
            </div>
            <div className="journey-meta">
              <span className="badge info">3 modules</span>
              <div className="journey-stream">
                <span />
                <span />
                <span />
              </div>
            </div>
          </div>

          <div className="workflow-list">
            <WorkflowCard number="01" title="Welcome + product orientation" copy={journey[0]} badge="2 modules" tone="good" lane="foundation" />
            <WorkflowCard number="02" title="Core workflows" copy={journey[1]} badge="4 lessons" tone="info" lane="workflow" />
            <WorkflowCard number="03" title="Integrations + API basics" copy={journey[2]} badge="Needs review" tone="warn" lane="integration" />
          </div>

          <div className="faint-rule" />

          <div className="matrix">
            <MiniStat kicker="Onboarding milestone" value="First value delivered" copy="Customer completes one live workflow and one automated handoff." />
            <MiniStat kicker="Time to value" value="Day 4" copy="Target achieved through a tighter sequence, not more content." />
          </div>
        </Panel>

        <Panel title="Training Stack" subtitle="Live, recorded, and on-site enablement in one view." badge="All channels" badgeTone="info">
          <div className="module-toolbar">
            {moduleStates.map((state) => (
              <button key={state} className={`pill ${moduleState === state ? "active" : ""}`} onClick={() => setModuleState(state)}>
                {state}
              </button>
            ))}
          </div>

          <div className="stack-glance">
            <div>
              <div className="kicker">Current filter</div>
              <div className="big">{moduleState}</div>
            </div>
            <div className="small-copy">The library shifts by channel without losing the structure of the academy.</div>
          </div>

          <div className="cards">
            <MiniCard title="Live training session panel" copy="Agenda, attendance, Q&A, and follow-up actions for the next session." />
            <MiniCard title="Recorded learning" copy="Loom-style clips, searchable playbooks, and recap links for each milestone." />
            <MiniCard title="On-site enablement" copy="Workshop outline, checklist, and stakeholder brief for in-person rollout days." />
            <div className="copilot-card">
              <div className="copilot-glow" />
              <div className="copilot-top">
                <div>
                  <div className="kicker">AI copilot</div>
                  <div className="card-title">Draft lesson assets in seconds</div>
                </div>
                <span className="badge good">Ready for API key</span>
              </div>
              <div className="copilot-grid">
                <div className="copilot-pane">
                  <div className="small-copy">Model</div>
                  <div className="copilot-value">training-content-assistant</div>
                </div>
                <div className="copilot-pane">
                  <div className="small-copy">API key</div>
                  <div className="copilot-value">sk-••••••••••••••••</div>
                </div>
              </div>
              <div className="code">
                <div>Prompt: "Turn this workflow into a 5-minute lesson, a checklist, and 3 common mistakes."</div>
                <div>Output: lesson outline, facilitator notes, customer handout, quiz prompts.</div>
              </div>
            </div>
          </div>
        </Panel>
      </section>

      <section className="footer-panels">
        <Panel title="Academy Module Library" subtitle="Reusable training blocks that can be assembled into role-based paths." badge="Scalable" badgeTone="good">
          <div className="integration-list">
            {liveModules.map((module) => (
              <MiniCard key={module.title} title={module.title} copy={module.copy} />
            ))}
          </div>
        </Panel>

        <Panel title="Sample Role Paths" subtitle="Different users need different depth, not different platforms." badge="Mapped" badgeTone="warn">
          <div className="pill-row">
            <span className="pill">Admin: setup + security</span>
            <span className="pill">Ops: workflows + automation</span>
            <span className="pill">Manager: reporting + approvals</span>
            <span className="pill">CSM: adoption + expansion</span>
            <span className="pill">Support: triage + troubleshooting</span>
          </div>

          <div className="faint-rule" />

          <div className="metric-block">
            <div className="card-title">Adoption Metrics</div>
            <div className="card-copy">Track content completion, session attendance, feature activation, and ticket deflection.</div>
            <div className="metric-radar">
              <div className="radar-core">
                <span>78%</span>
                <small>core activation</small>
              </div>
              <div className="radar-ring radar-one" />
              <div className="radar-ring radar-two" />
            </div>
            <div className="progress">
              <span style={{ width: "78%" }} />
            </div>
            <div className="small-copy">78% of customers reach core workflow activation by week two.</div>
          </div>
        </Panel>
      </section>
    </main>
  );
}

function Panel({
  title,
  subtitle,
  badge,
  badgeTone,
  children
}: {
  title: string;
  subtitle?: string;
  badge: string;
  badgeTone: "good" | "warn" | "info";
  children: React.ReactNode;
}) {
  return (
    <section className="panel">
      <div className="section-title">
        <div>
          <h2>{title}</h2>
          {subtitle ? <p className="sub">{subtitle}</p> : null}
        </div>
        <span className={`badge ${badgeTone}`}>{badge}</span>
      </div>
      {children}
    </section>
  );
}

function WorkflowCard({
  number,
  title,
  copy,
  badge,
  tone,
  lane
}: {
  number: string;
  title: string;
  copy: string;
  badge: string;
  tone: "good" | "warn" | "info";
  lane: "foundation" | "workflow" | "integration";
}) {
  return (
    <div className={`workflow-card lane-${lane}`}>
      <div className="node">{number}</div>
      <div>
        <div className="card-title">{title}</div>
        <div className="small-copy">{copy}</div>
      </div>
      <span className={`badge ${tone}`}>{badge}</span>
    </div>
  );
}

function MiniCard({ title, copy }: { title: string; copy: string }) {
  return (
    <div className="card">
      <div className="card-title">{title}</div>
      <div className="card-copy">{copy}</div>
    </div>
  );
}

function MiniStat({ kicker, value, copy }: { kicker: string; value: string; copy: string }) {
  return (
    <div className="mini">
      <div className="kicker">{kicker}</div>
      <div className="big">{value}</div>
      <div className="small-copy">{copy}</div>
    </div>
  );
}
