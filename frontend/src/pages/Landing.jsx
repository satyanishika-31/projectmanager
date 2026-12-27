import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Activity,
  AlertCircle,
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  CircleCheck,
  Clock,
  Flag,
  FolderKanban,
  KanbanSquare,
  Layers,
  LayoutDashboard,
  Menu,
  MessageSquare,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';

const capabilities = [
  { icon: KanbanSquare, label: 'Kanban boards' },
  { icon: RotateCcw, label: 'Sprint planning' },
  { icon: AlertCircle, label: 'Issue tracking' },
  { icon: Flag, label: 'Milestones' },
  { icon: Users, label: 'Team workload' },
  { icon: Activity, label: 'Activity feed' },
];

const previewTabs = [
  { id: 'board', label: 'Kanban Board', icon: KanbanSquare },
  { id: 'sprint', label: 'Sprint Overview', icon: RotateCcw },
  { id: 'issues', label: 'Issue Tracker', icon: AlertCircle },
];

const boardColumns = [
  {
    name: 'To Do',
    dot: 'bg-slate-400',
    count: 3,
    tasks: [
      {
        id: 'PP-142',
        title: 'Finalize onboarding checklist flow',
        tag: 'Design',
        tagStyle: 'bg-[#f5e9ee] text-[#923b5b]',
        priority: 'Medium',
        priorityStyle: 'text-amber-700 bg-amber-50 border-amber-200/80',
        initials: 'AR',
        avatarBg: 'bg-[#4e2538]',
      },
      {
        id: 'PP-145',
        title: 'Add webhook retry policies',
        tag: 'Backend',
        tagStyle: 'bg-slate-100 text-slate-700',
        priority: 'High',
        priorityStyle: 'text-rose-700 bg-rose-50 border-rose-200/80',
        initials: 'MK',
        avatarBg: 'bg-slate-800',
      },
    ],
  },
  {
    name: 'In Progress',
    dot: 'bg-[#923b5b]',
    count: 2,
    tasks: [
      {
        id: 'PP-138',
        title: 'Ship sprint velocity chart widgets',
        tag: 'Frontend',
        tagStyle: 'bg-violet-50 text-violet-700',
        priority: 'High',
        priorityStyle: 'text-rose-700 bg-rose-50 border-rose-200/80',
        initials: 'SN',
        avatarBg: 'bg-[#923b5b]',
        comments: 4,
      },
      {
        id: 'PP-140',
        title: 'Refine team role permission checks',
        tag: 'Security',
        tagStyle: 'bg-emerald-50 text-emerald-700',
        priority: 'Medium',
        priorityStyle: 'text-amber-700 bg-amber-50 border-amber-200/80',
        initials: 'JD',
        avatarBg: 'bg-slate-700',
        comments: 2,
      },
    ],
  },
  {
    name: 'Done',
    dot: 'bg-emerald-500',
    count: 5,
    tasks: [
      {
        id: 'PP-131',
        title: 'Migrate notification badge polling',
        tag: 'API',
        tagStyle: 'bg-sky-50 text-sky-700',
        priority: 'Done',
        priorityStyle: 'text-emerald-700 bg-emerald-50 border-emerald-200/80',
        initials: 'MK',
        avatarBg: 'bg-slate-800',
      },
      {
        id: 'PP-133',
        title: 'Publish Q3 milestone roadmap',
        tag: 'Planning',
        tagStyle: 'bg-[#f5e9ee] text-[#923b5b]',
        priority: 'Done',
        priorityStyle: 'text-emerald-700 bg-emerald-50 border-emerald-200/80',
        initials: 'AR',
        avatarBg: 'bg-[#4e2538]',
      },
    ],
  },
];

const previewIssues = [
  {
    id: 'ISS-48',
    title: 'Sprint filter resets after editing task status',
    severity: 'High',
    severityStyle: 'bg-rose-50 text-rose-700 border-rose-200',
    status: 'In Progress',
    statusStyle: 'bg-amber-50 text-amber-700',
    owner: 'MK',
    time: '2h ago',
  },
  {
    id: 'ISS-47',
    title: 'Milestone due date timezone drift in summary view',
    severity: 'Medium',
    severityStyle: 'bg-amber-50 text-amber-700 border-amber-200',
    status: 'Open',
    statusStyle: 'bg-slate-100 text-slate-700',
    owner: 'SN',
    time: '5h ago',
  },
  {
    id: 'ISS-44',
    title: 'Missing confirmation toast on member invite removal',
    severity: 'Low',
    severityStyle: 'bg-slate-100 text-slate-600 border-slate-200',
    status: 'Resolved',
    statusStyle: 'bg-emerald-50 text-emerald-700',
    owner: 'AR',
    time: '1d ago',
  },
  {
    id: 'ISS-42',
    title: 'Kanban drag target flickers on narrow laptop viewports',
    severity: 'Medium',
    severityStyle: 'bg-amber-50 text-amber-700 border-amber-200',
    status: 'Resolved',
    statusStyle: 'bg-emerald-50 text-emerald-700',
    owner: 'JD',
    time: '2d ago',
  },
];

const steps = [
  {
    number: '01',
    icon: Building2,
    title: 'Set up your workspace',
    description:
      'Create an organization, invite your teams, and spin up projects with clear owners and milestones from day one.',
  },
  {
    number: '02',
    icon: Layers,
    title: 'Plan sprints & prioritize',
    description:
      'Organize the backlog, pull work into focused sprints, and move cards across the Kanban board as progress unfolds.',
  },
  {
    number: '03',
    icon: TrendingUp,
    title: 'Track health & ship',
    description:
      'Spot overdue tasks, resolve issues early, and monitor team workload and live activity until every release lands.',
  },
];

const teamBenefits = [
  {
    icon: ShieldCheck,
    title: 'Clear roles & ownership',
    description: 'Every organization, project, and team keeps members aligned with focused access.',
  },
  {
    icon: Users,
    title: 'Balanced workload',
    description: 'See active assignments across contributors before anyone gets overloaded.',
  },
  {
    icon: Activity,
    title: 'Full audit trail',
    description: 'Every status change, comment, and issue update stays logged in one timeline.',
  },
];

const workloadPreview = [
  { name: 'Aisha Rao', role: 'Lead', active: 4, total: 9, pct: 74, initials: 'AR', color: 'bg-[#4e2538]' },
  { name: 'Maya Kapoor', role: 'Backend', active: 3, total: 7, pct: 58, initials: 'MK', color: 'bg-[#923b5b]' },
  { name: 'Sam Nair', role: 'Frontend', active: 5, total: 8, pct: 82, initials: 'SN', color: 'bg-slate-800' },
];

const activityPreview = [
  { initials: 'SN', text: 'moved PP-138 to In Progress', time: '8m ago', bg: 'bg-[#923b5b]' },
  { initials: 'AR', text: 'marked milestone Beta Launch on track', time: '34m ago', bg: 'bg-[#4e2538]' },
  { initials: 'MK', text: 'resolved issue ISS-44 in Core API', time: '1h ago', bg: 'bg-slate-800' },
];

function WorkspacePreview() {
  const [activeTab, setActiveTab] = useState('board');

  return (
    <div className="relative mx-auto mt-14 max-w-[1160px] lg:mt-16">
      {/* Subtle ambient glow */}
      <div
        className="pointer-events-none absolute -inset-x-6 -top-8 bottom-6 -z-10 rounded-[40px] opacity-70 blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 50% 25%, rgba(146,59,91,0.18), rgba(184,117,145,0.08) 50%, transparent 80%)',
        }}
      />

      {/* App window frame */}
      <div className="overflow-hidden rounded-2xl border border-[#e3d9dd] bg-white shadow-[0_28px_80px_-24px_rgba(38,20,31,0.22),0_4px_16px_-4px_rgba(38,20,31,0.06)]">
        {/* Top window bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ece5e7] bg-[#fbf9f8] px-4 py-2.5 sm:px-5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#e2d4d8]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#e2d4d8]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#e2d4d8]" />
            <span className="ml-2 hidden font-mono text-[11px] text-[#8a7d86] sm:inline">
              app.projectpulse / q3-product-launch
            </span>
          </div>

          <div className="flex items-center gap-1 rounded-lg border border-[#e6dde0] bg-white p-0.5">
            {previewTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-semibold transition ${
                    isActive
                      ? 'bg-[#923b5b] text-white shadow-xs'
                      : 'text-[#6c6069] hover:bg-[#f7f1f3] hover:text-[#231b21]'
                  }`}
                >
                  <Icon className="h-3 w-3" />
                  <span className="hidden sm:inline">{tab.label}</span>
                  <span className="sm:hidden">{tab.label.split(' ')[0]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* App shell */}
        <div className="grid min-h-[420px] md:grid-cols-[200px_1fr]">
          {/* Mini Sidebar matching actual app */}
          <aside className="hidden flex-col border-r border-slate-800 bg-[#141118] p-4 text-slate-300 md:flex">
            <div className="flex items-center gap-2.5 pb-4">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-tr from-[#923b5b] to-[#b87591] text-xs font-extrabold text-white">
                P
              </div>
              <div className="leading-tight">
                <div className="text-xs font-bold text-white">
                  Project<span className="text-[#d69ab2]">Pulse</span>
                </div>
                <div className="text-[9px] uppercase tracking-wider text-slate-400">Agile Suite</div>
              </div>
            </div>

            <div className="mb-3 rounded-lg border border-white/10 bg-white/[0.04] p-2.5">
              <div className="text-[9px] font-semibold uppercase tracking-wider text-slate-400">
                Active Project
              </div>
              <div className="mt-1 flex items-center justify-between gap-2">
                <span className="truncate text-[11px] font-semibold text-white">Q3 Launch</span>
                <span className="rounded bg-[#923b5b]/30 px-1.5 py-0.5 text-[9px] font-bold uppercase text-rose-200">
                  Active
                </span>
              </div>
            </div>

            <div className="space-y-1 text-[11px] font-medium">
              {[
                { label: 'Dashboard', icon: LayoutDashboard, key: 'sprint' },
                { label: 'Kanban Board', icon: KanbanSquare, key: 'board' },
                { label: 'Backlog', icon: Layers, key: 'board' },
                { label: 'Issues', icon: AlertCircle, key: 'issues' },
                { label: 'Milestones', icon: Flag, key: 'sprint' },
              ].map((item) => {
                const Icon = item.icon;
                const highlight =
                  (activeTab === 'board' && item.label === 'Kanban Board') ||
                  (activeTab === 'sprint' && item.label === 'Dashboard') ||
                  (activeTab === 'issues' && item.label === 'Issues');
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => setActiveTab(item.key)}
                    className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left transition ${
                      highlight
                        ? 'bg-[#923b5b] text-white'
                        : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-auto border-t border-white/10 pt-3">
              <div className="flex items-center justify-between text-[10px] text-slate-400">
                <span>Sprint 14</span>
                <span className="font-mono text-emerald-400">72%</span>
              </div>
              <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-[72%] rounded-full bg-gradient-to-r from-[#b87591] to-[#923b5b]" />
              </div>
            </div>
          </aside>

          {/* Main Workspace Area */}
          <div className="flex flex-col bg-[#f8f7f5] p-4 sm:p-6">
            {/* Workspace subheader */}
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold text-[#1f1820] sm:text-base">
                    {activeTab === 'board' && 'Sprint 14 — Kanban Board'}
                    {activeTab === 'sprint' && 'Q3 Product Launch — Overview'}
                    {activeTab === 'issues' && 'Open Issues & Blockers'}
                  </h3>
                  <span className="rounded-md border border-[#923b5b]/20 bg-[#f5e9ee] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#923b5b]">
                    {activeTab === 'issues' ? '2 Active' : 'In Progress'}
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] text-[#7a6d77]">
                  {activeTab === 'board' && 'Drag-free clarity across 10 tracked tasks · Updated moments ago'}
                  {activeTab === 'sprint' && 'Jul 14 – Jul 28 · 18 of 25 story points completed'}
                  {activeTab === 'issues' && 'Triage bugs and blockers directly alongside sprint deliverables'}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[
                    { i: 'AR', c: 'bg-[#4e2538]' },
                    { i: 'MK', c: 'bg-slate-800' },
                    { i: 'SN', c: 'bg-[#923b5b]' },
                    { i: 'JD', c: 'bg-slate-600' },
                  ].map((m) => (
                    <span
                      key={m.i}
                      className={`flex h-6 w-6 items-center justify-center rounded-full border-2 border-white text-[9px] font-bold text-white ${m.c}`}
                    >
                      {m.i}
                    </span>
                  ))}
                </div>
                <span className="hidden rounded-lg border border-[#e3d9dd] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#5e525b] sm:inline-flex">
                  + Invite
                </span>
              </div>
            </div>

            {/* Tab Content */}
            {activeTab === 'board' && (
              <div className="grid flex-1 gap-3 sm:grid-cols-3">
                {boardColumns.map((col) => (
                  <div
                    key={col.name}
                    className="flex flex-col rounded-xl border border-[#e8e0e3] bg-[#f2eeef]/75 p-2.5"
                  >
                    <div className="mb-2.5 flex items-center justify-between px-1">
                      <div className="flex items-center gap-1.5">
                        <span className={`h-2 w-2 rounded-full ${col.dot}`} />
                        <span className="text-[11px] font-bold text-[#2f262e]">{col.name}</span>
                      </div>
                      <span className="rounded bg-white px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#7b6f78]">
                        {col.count}
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      {col.tasks.map((task) => (
                        <div
                          key={task.id}
                          className="rounded-lg border border-[#e6dde0] bg-white p-3 shadow-[0_1px_2px_rgba(31,24,32,0.04)] transition hover:border-[#cfaeba] hover:shadow-xs"
                        >
                          <div className="mb-2 flex items-center justify-between gap-2">
                            <span className="font-mono text-[10px] font-medium text-[#8b7e87]">
                              {task.id}
                            </span>
                            <span
                              className={`rounded border px-1.5 py-0.5 text-[9px] font-semibold ${task.priorityStyle}`}
                            >
                              {task.priority}
                            </span>
                          </div>
                          <p className="text-[12px] font-semibold leading-snug text-[#231b21]">
                            {task.title}
                          </p>
                          <div className="mt-3 flex items-center justify-between">
                            <span
                              className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${task.tagStyle}`}
                            >
                              {task.tag}
                            </span>
                            <div className="flex items-center gap-2">
                              {task.comments && (
                                <span className="inline-flex items-center gap-0.5 text-[10px] text-[#8b7e87]">
                                  <MessageSquare className="h-3 w-3" />
                                  {task.comments}
                                </span>
                              )}
                              <span
                                className={`flex h-5 w-5 items-center justify-center rounded-full text-[9px] font-bold text-white ${task.avatarBg}`}
                              >
                                {task.initials}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'sprint' && (
              <div className="grid flex-1 gap-3 lg:grid-cols-[1.35fr_1fr]">
                <div className="space-y-3">
                  {/* KPI row */}
                  <div className="grid grid-cols-3 gap-2.5">
                    {[
                      { label: 'Progress', value: '72%', sub: 'On schedule', accent: 'text-emerald-600' },
                      { label: 'Tasks Done', value: '18/25', sub: '5 in review', accent: 'text-[#923b5b]' },
                      { label: 'Open Issues', value: '2', sub: '0 critical', accent: 'text-amber-600' },
                    ].map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-xl border border-[#e6dde0] bg-white p-3.5"
                      >
                        <div className="text-[10px] font-semibold uppercase tracking-wider text-[#8a7d86]">
                          {stat.label}
                        </div>
                        <div className="mt-1.5 text-xl font-extrabold tracking-tight text-[#1f1820] sm:text-2xl">
                          {stat.value}
                        </div>
                        <div className={`mt-0.5 text-[10px] font-semibold ${stat.accent}`}>
                          {stat.sub}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Sprint progress chart card */}
                  <div className="rounded-xl border border-[#e6dde0] bg-white p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <div>
                        <div className="text-xs font-bold text-[#1f1820]">Sprint Velocity</div>
                        <div className="text-[10px] text-[#8a7d86]">
                          Tasks completed across the last 6 sprints
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                        <TrendingUp className="h-3 w-3" /> +18%
                      </span>
                    </div>
                    <div className="flex h-28 items-end gap-2.5 pt-2">
                      {[
                        { s: 'S9', h: 42 },
                        { s: 'S10', h: 55 },
                        { s: 'S11', h: 48 },
                        { s: 'S12', h: 68 },
                        { s: 'S13', h: 78 },
                        { s: 'S14', h: 92, active: true },
                      ].map((bar) => (
                        <div key={bar.s} className="flex flex-1 flex-col items-center gap-1.5">
                          <div className="flex h-22 w-full items-end overflow-hidden rounded-t-md bg-[#f6eff2]">
                            <div
                              className={`w-full rounded-t-md transition-all ${
                                bar.active
                                  ? 'bg-gradient-to-t from-[#652d59] to-[#b4627d]'
                                  : 'bg-[#d9bcc8]'
                              }`}
                              style={{ height: `${bar.h}%` }}
                            />
                          </div>
                          <span className="font-mono text-[10px] text-[#8a7d86]">{bar.s}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Milestones */}
                <div className="flex flex-col rounded-xl border border-[#e6dde0] bg-white p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-xs font-bold text-[#1f1820]">
                      <Flag className="h-3.5 w-3.5 text-[#923b5b]" />
                      Upcoming Milestones
                    </span>
                    <span className="text-[10px] font-semibold text-[#923b5b]">Q3</span>
                  </div>
                  <div className="space-y-2.5">
                    {[
                      { name: 'API v2 Freeze', date: 'Jul 22', pct: 90, status: 'Almost done' },
                      { name: 'Customer Beta Launch', date: 'Jul 28', pct: 64, status: 'In progress' },
                      { name: 'Public GA Release', date: 'Aug 12', pct: 30, status: 'Planned' },
                    ].map((m) => (
                      <div
                        key={m.name}
                        className="rounded-lg border border-[#ede6e9] bg-[#fbf9fa] p-3"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[12px] font-semibold text-[#231b21]">{m.name}</span>
                          <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#8a7d86]">
                            <Calendar className="h-3 w-3" />
                            {m.date}
                          </span>
                        </div>
                        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#e9dfe3]">
                          <div
                            className="h-full rounded-full bg-[#923b5b]"
                            style={{ width: `${m.pct}%` }}
                          />
                        </div>
                        <div className="mt-1.5 flex items-center justify-between text-[10px] text-[#7a6d77]">
                          <span>{m.status}</span>
                          <span className="font-mono font-medium">{m.pct}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'issues' && (
              <div className="flex-1 overflow-hidden rounded-xl border border-[#e6dde0] bg-white">
                <div className="hidden grid-cols-[72px_1fr_92px_92px_56px_64px] gap-3 border-b border-[#ece5e7] bg-[#fbf9fa] px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-[#8a7d86] sm:grid">
                  <span>Key</span>
                  <span>Title</span>
                  <span>Severity</span>
                  <span>Status</span>
                  <span>Owner</span>
                  <span className="text-right">Updated</span>
                </div>
                <div className="divide-y divide-[#f0e9ec]">
                  {previewIssues.map((issue) => (
                    <div
                      key={issue.id}
                      className="grid grid-cols-[1fr_auto] items-center gap-3 px-4 py-3 text-xs transition hover:bg-[#fcfafb] sm:grid-cols-[72px_1fr_92px_92px_56px_64px]"
                    >
                      <span className="hidden font-mono text-[11px] font-medium text-[#8a7d86] sm:block">
                        {issue.id}
                      </span>
                      <div className="min-w-0">
                        <span className="mr-2 font-mono text-[10px] text-[#8a7d86] sm:hidden">
                          {issue.id}
                        </span>
                        <span className="truncate font-semibold text-[#231b21]">{issue.title}</span>
                      </div>
                      <span
                        className={`hidden w-fit rounded border px-2 py-0.5 text-[10px] font-semibold sm:inline-block ${issue.severityStyle}`}
                      >
                        {issue.severity}
                      </span>
                      <span
                        className={`w-fit rounded px-2 py-0.5 text-[10px] font-semibold ${issue.statusStyle}`}
                      >
                        {issue.status}
                      </span>
                      <span className="hidden h-6 w-6 items-center justify-center rounded-full bg-[#4e2538] text-[9px] font-bold text-white sm:flex">
                        {issue.owner}
                      </span>
                      <span className="hidden text-right font-mono text-[10px] text-[#8a7d86] sm:block">
                        {issue.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Landing() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-[#faf8f6] font-sans text-[#1f1820] antialiased selection:bg-[#f2dae3] selection:text-[#4e2538]">
      {/* Sticky Navbar */}
      <header className="sticky top-0 z-40 border-b border-[#ebe3e5]/85 bg-[#faf8f6]/88 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between px-5 sm:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 text-[17px] font-extrabold tracking-[-0.03em] text-[#1f1820] no-underline"
            aria-label="ProjectPulse home"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#923b5b] to-[#5d2546] text-[17px] font-extrabold text-white shadow-[0_6px_16px_-4px_rgba(146,59,91,0.45)]">
              P
            </span>
            <span>
              Project<span className="text-[#923b5b]">Pulse</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
            <a
              href="#features"
              className="text-[13.5px] font-semibold text-[#5c515a] transition hover:text-[#1f1820]"
            >
              Features
            </a>
            <a
              href="#workflow"
              className="text-[13.5px] font-semibold text-[#5c515a] transition hover:text-[#1f1820]"
            >
              How it works
            </a>
            <a
              href="#teams"
              className="text-[13.5px] font-semibold text-[#5c515a] transition hover:text-[#1f1820]"
            >
              For teams
            </a>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            {isAuthenticated ? (
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#923b5b] px-4 py-2 text-[13.5px] font-semibold text-white shadow-[0_6px_16px_-4px_rgba(146,59,91,0.4)] transition hover:bg-[#652d59]"
              >
                Go to Dashboard
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="rounded-lg px-3.5 py-2 text-[13.5px] font-semibold text-[#4c424b] transition hover:bg-[#f1eaec] hover:text-[#1f1820]"
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#923b5b] px-4 py-2 text-[13.5px] font-semibold text-white shadow-[0_6px_16px_-4px_rgba(146,59,91,0.4)] transition hover:bg-[#652d59]"
                >
                  Get started
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#e5dce0] bg-white text-[#231b21] transition hover:bg-[#f4eef0] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="border-t border-[#ebe3e5] bg-white px-5 pb-5 pt-3 shadow-lg md:hidden">
            <div className="flex flex-col space-y-1">
              <a
                href="#features"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-semibold text-[#2e252d] hover:bg-[#f7f1f3]"
              >
                Features
              </a>
              <a
                href="#workflow"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-semibold text-[#2e252d] hover:bg-[#f7f1f3]"
              >
                How it works
              </a>
              <a
                href="#teams"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-semibold text-[#2e252d] hover:bg-[#f7f1f3]"
              >
                For teams
              </a>
            </div>
            <div className="mt-3 flex items-center gap-3 border-t border-[#efe8ea] pt-4">
              {isAuthenticated ? (
                <Link
                  to="/dashboard"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#923b5b] px-4 py-2.5 text-sm font-semibold text-white"
                >
                  Go to Dashboard
                  <ArrowRight className="h-4 w-4" />
                </Link>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setMenuOpen(false)}
                    className="flex-1 rounded-lg border border-[#ddd2d6] bg-white px-4 py-2.5 text-center text-sm font-semibold text-[#2e252d]"
                  >
                    Log in
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMenuOpen(false)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#923b5b] px-4 py-2.5 text-sm font-semibold text-white"
                  >
                    Get started
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden px-5 pb-20 pt-14 sm:px-8 sm:pb-24 sm:pt-20">
          {/* Soft grid background fading outward */}
          <div
            className="pointer-events-none absolute inset-0 -z-10 opacity-[0.45]"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(146,59,91,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(146,59,91,0.06) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
              maskImage: 'radial-gradient(ellipse 80% 55% at 50% 0%, #000 35%, transparent 100%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 80% 55% at 50% 0%, #000 35%, transparent 100%)',
            }}
          />

          <div className="mx-auto max-w-[780px] text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#e6d5dc] bg-white/90 px-3.5 py-1.5 text-[12px] font-semibold text-[#7b3050] shadow-xs">
              <Sparkles className="h-3.5 w-3.5 text-[#923b5b]" />
              <span>Agile project management, built for clarity</span>
            </div>

            <h1 className="mt-7 text-[clamp(2.65rem,6vw,4.65rem)] font-extrabold leading-[1.04] tracking-[-0.04em] text-[#1f1820]">
              Plan, track, and ship{' '}
              <span className="bg-gradient-to-r from-[#923b5b] via-[#b45879] to-[#652d59] bg-clip-text text-transparent">
                without the chaos.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-[590px] text-[16px] leading-[1.68] text-[#5c515a] sm:text-[18px]">
              ProjectPulse brings your Kanban boards, sprints, milestones, and issue tracking into
              one calm workspace so every team knows what matters next.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
              <Link
                to={isAuthenticated ? '/dashboard' : '/register'}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#923b5b] to-[#652d59] px-7 py-3.5 text-[14.5px] font-bold text-white shadow-[0_10px_28px_-8px_rgba(146,59,91,0.55)] transition hover:-translate-y-0.5 hover:brightness-105 sm:w-auto"
              >
                {isAuthenticated ? 'Open your dashboard' : 'Start your workspace'}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#workflow"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#dfd4d8] bg-white px-7 py-3.5 text-[14.5px] font-semibold text-[#2a2128] shadow-xs transition hover:border-[#c9b7be] hover:bg-[#fcfafb] sm:w-auto"
              >
                See how it works
              </a>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[12.5px] font-medium text-[#7f727c]">
              <span className="inline-flex items-center gap-1.5">
                <CircleCheck className="h-4 w-4 text-[#923b5b]" /> Free to start
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CircleCheck className="h-4 w-4 text-[#923b5b]" /> No credit card required
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CircleCheck className="h-4 w-4 text-[#923b5b]" /> Ready for teams of any size
              </span>
            </div>
          </div>

          {/* Interactive Product Preview */}
          <WorkspacePreview />
        </section>

        {/* Capabilities Strip */}
        <section
          className="border-y border-[#eae2e4] bg-white/70"
          aria-label="Core platform capabilities"
        >
          <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-center gap-x-8 gap-y-4 px-5 py-6 sm:justify-between sm:px-8">
            {capabilities.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#5b4f58]"
              >
                <Icon className="h-4 w-4 text-[#923b5b]" />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Bento Features Section */}
        <section id="features" className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-[640px] text-center">
            <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#923b5b]">
              Everything in one place
            </p>
            <h2 className="mt-3 text-[clamp(2rem,4vw,3rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#1f1820]">
              Built around how real teams ship.
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.68] text-[#5c515a]">
              Replace scattered spreadsheets and status chats with a structured suite designed for
              momentum from kickoff to release.
            </p>
          </div>

          <div className="mt-14 grid gap-5 lg:grid-cols-6">
            {/* Wide Card 1: Kanban & Backlog */}
            <article className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#e7dfe2] bg-white p-6 shadow-[0_2px_12px_-4px_rgba(31,24,32,0.05)] transition hover:border-[#d3bac3] sm:p-8 lg:col-span-4">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f5e9ee] text-[#923b5b]">
                  <FolderKanban className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-xl font-bold tracking-[-0.02em] text-[#1f1820]">
                  Kanban boards & prioritized backlogs
                </h3>
                <p className="mt-2 max-w-[520px] text-[14.5px] leading-[1.65] text-[#5c515a]">
                  Move tasks seamlessly from backlog to done with clear status columns, due dates,
                  labels, and inline comments everyone can follow at a glance.
                </p>
              </div>

              <div className="mt-7 grid gap-3 rounded-xl border border-[#efe7ea] bg-[#faf8f9] p-4 sm:grid-cols-3">
                {[
                  {
                    col: 'Backlog',
                    items: ['Search filters v2', 'Audit export CSV'],
                    badge: 'bg-slate-200/80 text-slate-700',
                  },
                  {
                    col: 'In Progress',
                    items: ['Role switcher UI', 'API rate limiting'],
                    badge: 'bg-[#f3dfe6] text-[#923b5b]',
                  },
                  {
                    col: 'Completed',
                    items: ['Auth token refresh', 'Sprint burndown'],
                    badge: 'bg-emerald-100 text-emerald-700',
                  },
                ].map((group) => (
                  <div key={group.col} className="space-y-2">
                    <span
                      className={`inline-block rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${group.badge}`}
                    >
                      {group.col}
                    </span>
                    {group.items.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2 rounded-lg border border-[#e9e1e4] bg-white px-2.5 py-2 text-[12px] font-semibold text-[#2a2128]"
                      >
                        <CheckCircle2
                          className={`h-3.5 w-3.5 shrink-0 ${
                            group.col === 'Completed' ? 'text-emerald-500' : 'text-[#cbbcc2]'
                          }`}
                        />
                        <span className="truncate">{item}</span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </article>

            {/* Card 2: Sprints & Milestones */}
            <article className="flex flex-col justify-between rounded-2xl border border-[#e7dfe2] bg-white p-6 shadow-[0_2px_12px_-4px_rgba(31,24,32,0.05)] transition hover:border-[#d3bac3] sm:p-8 lg:col-span-2">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f5e9ee] text-[#923b5b]">
                  <Flag className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-xl font-bold tracking-[-0.02em] text-[#1f1820]">
                  Sprints & milestones
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.65] text-[#5c515a]">
                  Set sprint goals, track target dates, and watch project completion update in real
                  time.
                </p>
              </div>

              <div className="mt-7 rounded-xl border border-[#efe7ea] bg-[#faf8f9] p-4">
                <div className="flex items-center justify-between text-xs font-bold text-[#231b21]">
                  <span>Sprint 14 Goal</span>
                  <span className="font-mono text-[#923b5b]">72%</span>
                </div>
                <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#e8dee2]">
                  <div className="h-full w-[72%] rounded-full bg-gradient-to-r from-[#923b5b] to-[#c47391]" />
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#ece4e7] pt-3 text-[11px] text-[#6d606a]">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <Clock className="h-3.5 w-3.5 text-[#923b5b]" />4 days remaining
                  </span>
                  <span className="font-semibold text-emerald-600">On track</span>
                </div>
              </div>
            </article>

            {/* Card 3: Issue Tracker */}
            <article className="flex flex-col justify-between rounded-2xl border border-[#e7dfe2] bg-white p-6 shadow-[0_2px_12px_-4px_rgba(31,24,32,0.05)] transition hover:border-[#d3bac3] sm:p-8 lg:col-span-2">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
                  <AlertCircle className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-xl font-bold tracking-[-0.02em] text-[#1f1820]">
                  Issue tracking
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.65] text-[#5c515a]">
                  Log bugs and blockers alongside tasks so nothing slips past release day.
                </p>
              </div>

              <div className="mt-7 space-y-2">
                {[
                  { title: 'Filter state reset', tag: 'High', cls: 'bg-rose-50 text-rose-700' },
                  { title: 'Timezone label mismatch', tag: 'Medium', cls: 'bg-amber-50 text-amber-700' },
                  { title: 'Toast copy cleanup', tag: 'Resolved', cls: 'bg-emerald-50 text-emerald-700' },
                ].map((row) => (
                  <div
                    key={row.title}
                    className="flex items-center justify-between rounded-lg border border-[#efe7ea] bg-[#faf8f9] px-3 py-2.5 text-[12px]"
                  >
                    <span className="truncate font-semibold text-[#2a2128]">{row.title}</span>
                    <span className={`ml-2 shrink-0 rounded px-2 py-0.5 text-[10px] font-bold ${row.cls}`}>
                      {row.tag}
                    </span>
                  </div>
                ))}
              </div>
            </article>

            {/* Card 4: Team Workload */}
            <article className="flex flex-col justify-between rounded-2xl border border-[#e7dfe2] bg-white p-6 shadow-[0_2px_12px_-4px_rgba(31,24,32,0.05)] transition hover:border-[#d3bac3] sm:p-8 lg:col-span-2">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f5e9ee] text-[#923b5b]">
                  <Users className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-xl font-bold tracking-[-0.02em] text-[#1f1820]">
                  Workload visibility
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.65] text-[#5c515a]">
                  Balance assignments across your team with clear active vs. total task views.
                </p>
              </div>

              <div className="mt-7 space-y-3 rounded-xl border border-[#efe7ea] bg-[#faf8f9] p-4">
                {workloadPreview.map((m) => (
                  <div key={m.name}>
                    <div className="mb-1.5 flex items-center justify-between text-[11.5px]">
                      <div className="flex items-center gap-2">
                        <span
                          className={`flex h-5 w-5 items-center justify-center rounded-full text-[9px] font-bold text-white ${m.color}`}
                        >
                          {m.initials}
                        </span>
                        <span className="font-semibold text-[#231b21]">{m.name}</span>
                      </div>
                      <span className="font-mono text-[10px] text-[#7a6d77]">
                        {m.active}/{m.total}
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#e8dee2]">
                      <div
                        className="h-full rounded-full bg-[#923b5b]"
                        style={{ width: `${m.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </article>

            {/* Card 5: Live Activity */}
            <article className="flex flex-col justify-between rounded-2xl border border-[#e7dfe2] bg-white p-6 shadow-[0_2px_12px_-4px_rgba(31,24,32,0.05)] transition hover:border-[#d3bac3] sm:p-8 lg:col-span-2">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f5e9ee] text-[#923b5b]">
                  <Activity className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-xl font-bold tracking-[-0.02em] text-[#1f1820]">
                  Activity & alerts
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.65] text-[#5c515a]">
                  Stay updated on every assignment, comment, and issue resolution automatically.
                </p>
              </div>

              <div className="mt-7 space-y-2.5 rounded-xl border border-[#efe7ea] bg-[#faf8f9] p-4">
                {activityPreview.map((item) => (
                  <div key={item.text} className="flex items-start gap-2.5 text-[11.5px]">
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[9px] font-bold text-white ${item.bg}`}
                    >
                      {item.initials}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="leading-snug text-[#2a2128]">{item.text}</p>
                      <span className="font-mono text-[10px] text-[#8a7d86]">{item.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </section>

        {/* How It Works */}
        <section id="workflow" className="border-y border-[#ebe2e5] bg-[#f4eff1]">
          <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 sm:py-28">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-[540px]">
                <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#923b5b]">
                  How it works
                </p>
                <h2 className="mt-3 text-[clamp(2rem,3.8vw,2.85rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#1f1820]">
                  From first idea to final release in three steps.
                </h2>
              </div>
              <Link
                to="/register"
                className="inline-flex w-fit items-center gap-1.5 text-[14px] font-bold text-[#923b5b] transition hover:text-[#652d59]"
              >
                Create your first project
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {steps.map((step) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.number}
                    className="relative rounded-2xl border border-[#e3d7dc] bg-white p-7 shadow-[0_2px_10px_-4px_rgba(31,24,32,0.04)]"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#923b5b] to-[#652d59] text-white shadow-sm shadow-[#923b5b]/25">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-mono text-sm font-semibold text-[#c5aeb7]">
                        {step.number}
                      </span>
                    </div>
                    <h3 className="mt-6 text-lg font-bold tracking-[-0.015em] text-[#1f1820]">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.65] text-[#5c515a]">
                      {step.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Teams Alignment Section */}
        <section id="teams" className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 sm:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr]">
            <div>
              <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#923b5b]">
                Made for organizations & teams
              </p>
              <h2 className="mt-3 text-[clamp(2rem,3.8vw,2.85rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#1f1820]">
                One rhythm across every squad and project.
              </h2>
              <p className="mt-4 max-w-[500px] text-[15.5px] leading-[1.68] text-[#5c515a]">
                Switch cleanly between organizations and projects while keeping ownership, sprint
                velocity, and issue resolution transparent for everyone involved.
              </p>

              <div className="mt-8 space-y-5">
                {teamBenefits.map(({ icon: Icon, title, description }) => (
                  <div key={title} className="flex items-start gap-4">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#f5e9ee] text-[#923b5b]">
                      <Icon className="h-[18px] w-[18px]" />
                    </div>
                    <div>
                      <h3 className="text-[15px] font-bold text-[#1f1820]">{title}</h3>
                      <p className="mt-1 text-[13.5px] leading-[1.6] text-[#5c515a]">{description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Structured Org / Teams Card Stack */}
            <div className="rounded-2xl border border-[#e7dfe2] bg-white p-6 shadow-[0_18px_50px_-24px_rgba(38,20,31,0.16)] sm:p-8">
              <div className="flex items-center justify-between border-b border-[#efe7ea] pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#4e2538] text-white">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#1f1820]">Northstar Studio</div>
                    <div className="text-xs text-[#7c6f79]">3 teams · 5 active projects</div>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                  Synced
                </span>
              </div>

              <div className="mt-5 space-y-3">
                {[
                  {
                    team: 'Core Platform',
                    project: 'API Gateway v2',
                    progress: 84,
                    members: ['MK', 'JD', 'AL'],
                    status: 'Sprint 14',
                  },
                  {
                    team: 'Product Design',
                    project: 'Design System 3.0',
                    progress: 68,
                    members: ['AR', 'ER'],
                    status: 'Review',
                  },
                  {
                    team: 'Growth Engineering',
                    project: 'Self-Serve Onboarding',
                    progress: 52,
                    members: ['SN', 'KT', 'RP'],
                    status: 'In Progress',
                  },
                ].map((item) => (
                  <div
                    key={item.team}
                    className="rounded-xl border border-[#ede5e8] bg-[#fbf9fa] p-4 transition hover:border-[#d7c0c8]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-[13.5px] font-bold text-[#1f1820]">{item.team}</div>
                        <div className="text-xs text-[#736670]">{item.project}</div>
                      </div>
                      <span className="rounded-md border border-[#e5dce0] bg-white px-2 py-0.5 text-[10px] font-semibold text-[#5b4f58]">
                        {item.status}
                      </span>
                    </div>

                    <div className="mt-3.5 flex items-center gap-3">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#e8dee2]">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#923b5b] to-[#c47391]"
                          style={{ width: `${item.progress}%` }}
                        />
                      </div>
                      <span className="font-mono text-[11px] font-semibold text-[#5b4f58]">
                        {item.progress}%
                      </span>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex -space-x-1.5">
                        {item.members.map((initials, idx) => (
                          <span
                            key={initials}
                            className={`flex h-6 w-6 items-center justify-center rounded-full border-2 border-white text-[9px] font-bold text-white ${
                              idx % 3 === 0
                                ? 'bg-[#4e2538]'
                                : idx % 3 === 1
                                  ? 'bg-[#923b5b]'
                                  : 'bg-slate-700'
                            }`}
                          >
                            {initials}
                          </span>
                        ))}
                      </div>
                      <span className="text-[11px] font-medium text-[#8a7d86]">Active workspace</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="mx-auto max-w-[1200px] px-5 pb-20 sm:px-8 sm:pb-28">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#4e2538] via-[#3d1c2d] to-[#24131d] px-7 py-14 text-center text-white shadow-[0_24px_70px_-20px_rgba(45,18,34,0.45)] sm:px-14 sm:py-20">
            <div
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(255,255,255,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.18) 1px, transparent 1px)',
                backgroundSize: '44px 44px',
                maskImage: 'radial-gradient(ellipse 75% 75% at 50% 50%, #000, transparent)',
                WebkitMaskImage: 'radial-gradient(ellipse 75% 75% at 50% 50%, #000, transparent)',
              }}
            />
            <div className="relative mx-auto max-w-[620px]">
              <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#e8b0c4]">
                Ready when you are
              </p>
              <h2 className="mt-4 text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold leading-[1.06] tracking-[-0.035em]">
                Give your next release a clearer pulse.
              </h2>
              <p className="mx-auto mt-4 max-w-[460px] text-[15px] leading-[1.65] text-[#e3d2da]">
                Start organizing projects, planning sprints, and tracking issues in minutes.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link
                  to="/register"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 text-[14.5px] font-bold text-[#4e2538] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#fcf6f8] sm:w-auto"
                >
                  Get started for free
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/login"
                  className="inline-flex w-full items-center justify-center rounded-xl border border-white/25 bg-white/10 px-7 py-3.5 text-[14.5px] font-semibold text-white backdrop-blur-xs transition hover:bg-white/18 sm:w-auto"
                >
                  Log in
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#2b2029] bg-[#19121a] text-[#b4a5b0]">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-8 px-5 py-10 sm:flex-row sm:items-center sm:px-8">
          <Link to="/" className="inline-flex items-center gap-2.5 text-[15px] font-bold text-white">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#923b5b] to-[#652d59] text-sm font-extrabold text-white">
              P
            </span>
            <span>
              Project<span className="text-[#d69ab2]">Pulse</span>
            </span>
          </Link>

          <div className="flex flex-wrap items-center gap-6 text-[13px] font-medium">
            <a href="#features" className="transition hover:text-white">
              Features
            </a>
            <a href="#workflow" className="transition hover:text-white">
              How it works
            </a>
            <a href="#teams" className="transition hover:text-white">
              For teams
            </a>
            <Link to="/login" className="transition hover:text-white">
              Log in
            </Link>
            <Link to="/register" className="transition hover:text-white">
              Sign up
            </Link>
          </div>

          <p className="text-[12px] text-[#8d7f8a]">© 2026 ProjectPulse</p>
        </div>
      </footer>
    </div>
  );
}

export default Landing;
