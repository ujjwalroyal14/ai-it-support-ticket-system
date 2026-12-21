import { useEffect, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  Activity,
  AlertCircle,
  ArrowUpRight,
  BarChart3,
  Bell,
  Bot,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Command,
  Filter,
  Inbox,
  Layers3,
  LifeBuoy,
  LogIn,
  LogOut,
  Menu,
  MessageCircle,
  MoreHorizontal,
  Paperclip,
  Plus,
  RefreshCw,
  Search,
  Send,
  Settings2,
  ShieldCheck,
  Sparkles,
  Tag,
  Ticket,
  UserRound,
  UsersRound,
  X,
  Zap,
} from 'lucide-react'
import { addComment, assignTicket, createTicket, getSummary, getTickets, login, register, Ticket as TicketType, TicketStatus, updateStatus, Summary } from './api'
import './styles.css'

const demoTickets: TicketType[] = [
  { id: 12, title: 'Final ML verification', description: 'Testing the complete trained machine learning ticket workflow.', status: 'OPEN', category: 'SOFTWARE', priority: 'LOW', createdByEmail: 'ujjwal4@example.com', assignedTeam: null, createdAt: '2026-12-18T22:35:35', assignedAt: null, resolvedAt: null, closedAt: null },
  { id: 4, title: 'Unable to connect to office Wi-Fi', description: 'My laptop cannot connect to the office Wi-Fi network.', status: 'ASSIGNED', category: 'NETWORK', priority: 'HIGH', createdByEmail: 'ujjwal4@example.com', assignedTeam: 'Network Support', createdAt: '2026-12-03T02:52:51', assignedAt: '2026-12-03T03:13:11', resolvedAt: null, closedAt: null },
  { id: 9, title: 'Printer is not working', description: 'The office printer does not print documents.', status: 'CLOSED', category: 'HARDWARE', priority: 'HIGH', createdByEmail: 'ujjwal4@example.com', assignedTeam: 'Hardware Support', createdAt: '2026-12-03T03:42:05', assignedAt: '2026-12-03T03:42:59', resolvedAt: '2026-12-03T03:43:55', closedAt: '2026-12-03T03:44:05' },
  { id: 10, title: 'Email notification test', description: 'Testing support ticket email notifications.', status: 'OPEN', category: 'OTHER', priority: 'LOW', createdByEmail: 'ujjwal4@example.com', assignedTeam: null, createdAt: '2026-12-03T04:10:58', assignedAt: null, resolvedAt: null, closedAt: null },
]

const demoSummary: Summary = { totalTickets: 12, openTickets: 7, assignedTickets: 1, inProgressTickets: 1, resolvedTickets: 0, closedTickets: 3, reopenedTickets: 0, averageResolutionHours: 0.4 }
const statusOrder: TicketStatus[] = ['OPEN', 'ASSIGNED', 'IN_PROGRESS', 'RESOLVED', 'CLOSED']
const statusLabels: Record<TicketStatus, string> = { OPEN: 'Open', ASSIGNED: 'Assigned', IN_PROGRESS: 'In progress', RESOLVED: 'Resolved', CLOSED: 'Closed' }
const teams = ['Network Support', 'Hardware Support', 'Software Support', 'Security Team']

function formatDate(value: string) {
  return new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(value))
}

function formatTime(value: string) {
  return new Intl.DateTimeFormat('en', { hour: 'numeric', minute: '2-digit' }).format(new Date(value))
}

function App() {
  const [token, setToken] = useState(() => sessionStorage.getItem('supportdesk_token'))
  const [email, setEmail] = useState(() => sessionStorage.getItem('supportdesk_email') || 'ujjwal4@example.com')
  const [role, setRole] = useState(() => sessionStorage.getItem('supportdesk_role') || '')
  const [tickets, setTickets] = useState<TicketType[]>(demoTickets)
  const [summary, setSummary] = useState<Summary>(demoSummary)
  const [view, setView] = useState<'overview' | 'tickets'>('overview')
  const [selected, setSelected] = useState<TicketType | null>(null)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<'ALL' | TicketStatus>('ALL')
  const [showLogin, setShowLogin] = useState(false)
  const [showRegister, setShowRegister] = useState(false)
  const [showNew, setShowNew] = useState(false)
  const [showMenu, setShowMenu] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [toast, setToast] = useState('')
  const [loginForm, setLoginForm] = useState({ email: 'ujjwal4@example.com', password: 'password123' })
  const [registrationForm, setRegistrationForm] = useState({ name: '', email: '', password: '', confirmPassword: '' })
  const [newTicket, setNewTicket] = useState({ title: '', description: '' })
  const [comment, setComment] = useState('')

  const isDemo = !token

  const loadData = async (authToken: string) => {
    setIsLoading(true)
    try {
      const [nextTickets, nextSummary] = await Promise.all([getTickets(authToken), getSummary(authToken)])
      setTickets(nextTickets)
      setSummary(nextSummary)
    } catch {
      setToast('Connected, but the dashboard data could not be loaded.')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    if (token) void loadData(token)
  }, [token])

  useEffect(() => {
    if (!toast) return
    const timeout = window.setTimeout(() => setToast(''), 3600)
    return () => window.clearTimeout(timeout)
  }, [toast])

  const filteredTickets = useMemo(() => tickets.filter((ticket) => {
    const matchesFilter = filter === 'ALL' || ticket.status === filter
    const normalized = `${ticket.title} ${ticket.description} ${ticket.category || ''} ${ticket.assignedTeam || ''}`.toLowerCase()
    return matchesFilter && normalized.includes(query.toLowerCase())
  }), [tickets, filter, query])

  const handleLogin = async (event: React.FormEvent) => {
    event.preventDefault()
    setIsLoading(true)
    try {
      const result = await login(loginForm.email, loginForm.password)
      sessionStorage.setItem('supportdesk_token', result.token)
      sessionStorage.setItem('supportdesk_email', result.email || loginForm.email)
      sessionStorage.setItem('supportdesk_role', result.role || 'USER')
      setToken(result.token)
      setEmail(result.email || loginForm.email)
      setRole(result.role || 'USER')
      setShowLogin(false)
      setToast('You are now connected to the support workspace.')
    } catch {
      setToast('Login failed. Check your email and password.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleRegister = async (event: React.FormEvent) => {
    event.preventDefault()
    if (registrationForm.password !== registrationForm.confirmPassword) {
      setToast('Passwords do not match. Please try again.')
      return
    }
    setIsLoading(true)
    try {
      await register(registrationForm.name, registrationForm.email, registrationForm.password)
      setLoginForm({ email: registrationForm.email, password: registrationForm.password })
      setRegistrationForm({ name: '', email: '', password: '', confirmPassword: '' })
      setShowRegister(false)
      setShowLogin(true)
      setToast('Account created. Sign in to connect to the workspace.')
    } catch {
      setToast('Registration failed. That email may already be registered.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleLogout = () => {
    sessionStorage.removeItem('supportdesk_token')
    sessionStorage.removeItem('supportdesk_email')
    sessionStorage.removeItem('supportdesk_role')
    setToken(null)
    setRole('')
    setTickets(demoTickets)
    setSummary(demoSummary)
    setSelected(null)
    setToast('Signed out. Preview mode is available.')
  }

  const handleCreate = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!newTicket.title.trim() || !newTicket.description.trim()) return
    if (!token) {
      setToast('Sign in to create a real ticket. Preview data is read-only.')
      setShowLogin(true)
      return
    }
    try {
      const created = await createTicket(token, newTicket.title, newTicket.description)
      setTickets((current) => [created, ...current])
      setNewTicket({ title: '', description: '' })
      setShowNew(false)
      setToast(`Ticket #${created.id} created. AI triage is complete.`)
      await loadData(token)
    } catch {
      setToast('The ticket could not be created. Please try again.')
    }
  }

  const handleAssign = async (team: string) => {
    if (!selected) return
    if (!token) {
      setToast('Sign in to change ticket assignments.')
      setShowLogin(true)
      return
    }
    try {
      const updated = await assignTicket(token, selected.id, team)
      setSelected(updated)
      setTickets((current) => current.map((ticket) => ticket.id === updated.id ? updated : ticket))
      setToast(`Ticket #${updated.id} assigned to ${team}.`)
    } catch {
      setToast('Assignment failed. Make sure you are signed in as an admin.')
    }
  }

  const handleStatus = async (status: TicketStatus) => {
    if (!selected) return
    if (!token) {
      setToast('Sign in to advance the ticket workflow.')
      setShowLogin(true)
      return
    }
    try {
      const updated = await updateStatus(token, selected.id, status)
      setSelected(updated)
      setTickets((current) => current.map((ticket) => ticket.id === updated.id ? updated : ticket))
      setSummary((current) => ({ ...current, [status.toLowerCase() + 'Tickets']: (current as unknown as Record<string, number>)[status.toLowerCase() + 'Tickets'] + 1 }))
      setToast(`Ticket #${updated.id} moved to ${statusLabels[status]}.`)
    } catch {
      setToast('That workflow transition was rejected by the backend.')
    }
  }

  const handleComment = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!selected || !comment.trim()) return
    if (!token) {
      setToast('Sign in to add a real comment.')
      setShowLogin(true)
      return
    }
    try {
      await addComment(token, selected.id, comment.trim())
      setComment('')
      setToast('Comment added to the ticket timeline.')
    } catch {
      setToast('The comment could not be added.')
    }
  }

  const openTicket = (ticket: TicketType) => setSelected(ticket)

  return (
    <div className="app-shell">
      <aside className={`sidebar ${showMenu ? 'sidebar-open' : ''}`}>
        <div className="brand-lockup">
          <div className="brand-mark"><span /></div>
          <div><strong>Support Desk</strong><small>AI operations</small></div>
        </div>
        <div className="workspace-switcher"><div className="workspace-icon">U</div><div><small>Workspace</small><strong>Ujjwal’s team</strong></div><ChevronDown size={15} /></div>
        <div className="sidebar-section"><span className="eyebrow">Workspace</span>
          <button className={`nav-item ${view === 'overview' ? 'active' : ''}`} onClick={() => { setView('overview'); setShowMenu(false) }}><BarChart3 size={18} /><span>Overview</span><kbd>1</kbd></button>
          <button className={`nav-item ${view === 'tickets' ? 'active' : ''}`} onClick={() => { setView('tickets'); setShowMenu(false) }}><Inbox size={18} /><span>All tickets</span><b className="nav-count">{summary.totalTickets}</b></button>
          <button className="nav-item" onClick={() => { setFilter('OPEN'); setView('tickets'); setShowMenu(false) }}><Zap size={18} /><span>Needs attention</span><b className="nav-count warm">{summary.openTickets + summary.assignedTickets}</b></button>
        </div>
        <div className="sidebar-section"><span className="eyebrow">Manage</span>
          <button className="nav-item"><UsersRound size={18} /><span>Support teams</span></button>
          <button className="nav-item"><ShieldCheck size={18} /><span>Security</span></button>
          <button className="nav-item"><Settings2 size={18} /><span>Settings</span></button>
        </div>
        <div className="sidebar-bottom">
          <div className="ai-status"><div className="ai-orb"><Sparkles size={15} /></div><div><strong>AI triage online</strong><small>Models responding normally</small></div><span className="online-dot" /></div>
          <div className="profile-mini"><div className="avatar">UK</div><div><strong>{email.split('@')[0]}</strong><small>{isDemo ? 'Preview mode' : role === 'ADMIN' ? 'Administrator' : 'Requester'}</small></div><button onClick={isDemo ? () => setShowLogin(true) : handleLogout} aria-label={isDemo ? 'Sign in' : 'Sign out'}>{isDemo ? <LogIn size={16} /> : <LogOut size={16} />}</button></div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setShowMenu((current) => !current)}><Menu size={20} /></button>
          <div className="breadcrumbs"><span>Workspace</span><span>/</span><strong>{view === 'overview' ? 'Overview' : 'Tickets'}</strong></div>
          <div className="topbar-actions"><div className="global-search"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search tickets..." /><kbd>⌘ K</kbd></div><button className="icon-button"><Bell size={18} /><span className="notification-dot" /></button><button className="avatar top-avatar" onClick={isDemo ? () => setShowLogin(true) : undefined}>UK</button></div>
        </header>

        <div className="content-wrap">
          {isDemo && <div className="preview-banner"><div><Sparkles size={17} /><span><strong>Preview mode</strong> — explore the workspace with sample tickets, or sign in to connect your Spring Boot API.</span></div><button onClick={() => setShowLogin(true)}>Connect workspace <ArrowUpRight size={15} /></button></div>}
          {view === 'overview' ? <Overview summary={summary} tickets={tickets} isLoading={isLoading} onNew={() => setShowNew(true)} onTicket={openTicket} onViewAll={() => setView('tickets')} /> : <TicketsView tickets={filteredTickets} total={tickets.length} filter={filter} setFilter={setFilter} onTicket={openTicket} onNew={() => setShowNew(true)} />}
        </div>
      </main>

      {selected && <TicketDrawer ticket={selected} token={token} comment={comment} setComment={setComment} onClose={() => setSelected(null)} onAssign={handleAssign} onStatus={handleStatus} onComment={handleComment} />}
      {showLogin && !showRegister && <LoginModal form={loginForm} setForm={setLoginForm} loading={isLoading} onClose={() => setShowLogin(false)} onSubmit={handleLogin} onRegister={() => setShowRegister(true)} />}
      {showRegister && <RegisterModal form={registrationForm} setForm={setRegistrationForm} loading={isLoading} onClose={() => { setShowRegister(false); setShowLogin(false) }} onBack={() => setShowRegister(false)} onSubmit={handleRegister} />}
      {showNew && <NewTicketModal ticket={newTicket} setTicket={setNewTicket} onClose={() => setShowNew(false)} onSubmit={handleCreate} />}
      {toast && <div className="toast"><CheckCircle2 size={17} /><span>{toast}</span><button onClick={() => setToast('')}><X size={15} /></button></div>}
    </div>
  )
}

function Overview({ summary, tickets, isLoading, onNew, onTicket, onViewAll }: { summary: Summary; tickets: TicketType[]; isLoading: boolean; onNew: () => void; onTicket: (ticket: TicketType) => void; onViewAll: () => void }) {
  const metrics = [
    { label: 'Total tickets', value: summary.totalTickets, delta: '+12%', note: 'vs. last month', icon: Ticket, tone: 'cyan' },
    { label: 'Open queue', value: summary.openTickets, delta: '4 urgent', note: 'need attention', icon: Inbox, tone: 'coral' },
    { label: 'In progress', value: summary.inProgressTickets + summary.assignedTickets, delta: 'On track', note: 'active right now', icon: Activity, tone: 'violet' },
    { label: 'Avg. resolution', value: `${summary.averageResolutionHours || 0}h`, delta: '−18%', note: 'faster this month', icon: Clock3, tone: 'green' },
  ]
  return <>
    <section className="page-heading"><div><div className="eyebrow heading-eyebrow"><span className="pulse-dot" /> Thursday, December 18, 2026</div><h1>Keep every issue <em>moving.</em></h1><p>Your support operation at a glance. Here’s what deserves your team’s attention today.</p></div><button className="primary-button" onClick={onNew}><Plus size={18} /> New ticket</button></section>
    <section className="metric-grid">{metrics.map(({ label, value, delta, note, icon: Icon, tone }) => <div className="metric-card" key={label}><div className={`metric-icon ${tone}`}><Icon size={19} /></div><div className="metric-label">{label}<MoreHorizontal size={16} /></div><div className="metric-value">{isLoading ? <span className="skeleton-line" /> : value}</div><div className="metric-footer"><span className={`metric-delta ${tone}`}>{delta}</span><span>{note}</span></div></div>)}</section>
    <section className="pulse-strip"><div className="pulse-illustration"><div className="pulse-ring one" /><div className="pulse-ring two" /><div className="pulse-ring three" /><Sparkles size={23} /></div><div className="pulse-copy"><span className="eyebrow">Operational pulse</span><h2>AI triage is ready for the next request.</h2><p>Your trained model is classifying category and priority as tickets arrive.</p></div><div className="pulse-stat"><strong>80.66%</strong><span>category accuracy</span></div><div className="pulse-stat"><strong>61.45%</strong><span>priority accuracy</span></div><button className="ghost-button">View model <ArrowUpRight size={15} /></button></section>
    <div className="overview-grid"><section className="panel recent-panel"><div className="panel-heading"><div><span className="eyebrow">Live queue</span><h2>Recent tickets</h2></div><button className="text-button" onClick={onViewAll}>View all <ArrowUpRight size={15} /></button></div><div className="ticket-list">{tickets.slice(0, 4).map((ticket) => <TicketRow key={ticket.id} ticket={ticket} onClick={() => onTicket(ticket)} />)}</div></section><section className="panel workflow-panel"><div className="panel-heading"><div><span className="eyebrow">Workflow health</span><h2>Ticket distribution</h2></div><button className="icon-button subtle"><MoreHorizontal size={18} /></button></div><div className="distribution"><DistributionRow label="Open" value={summary.openTickets} total={summary.totalTickets} tone="cyan" /><DistributionRow label="Assigned" value={summary.assignedTickets} total={summary.totalTickets} tone="violet" /><DistributionRow label="In progress" value={summary.inProgressTickets} total={summary.totalTickets} tone="amber" /><DistributionRow label="Resolved" value={summary.resolvedTickets} total={summary.totalTickets} tone="green" /><DistributionRow label="Closed" value={summary.closedTickets} total={summary.totalTickets} tone="slate" /></div><div className="workflow-foot"><span><span className="online-dot" /> System healthy</span><span>Updated just now</span></div></section></div>
  </>
}

function DistributionRow({ label, value, total, tone }: { label: string; value: number; total: number; tone: string }) { return <div className="distribution-row"><div><span className={`legend-dot ${tone}`} />{label}</div><strong>{value}<small> / {total}</small></strong><div className="bar"><span className={tone} style={{ width: `${total ? Math.max((value / total) * 100, value ? 4 : 0) : 0}%` }} /></div></div> }

function TicketsView({ tickets, total, filter, setFilter, onTicket, onNew }: { tickets: TicketType[]; total: number; filter: 'ALL' | TicketStatus; setFilter: (value: 'ALL' | TicketStatus) => void; onTicket: (ticket: TicketType) => void; onNew: () => void }) { return <><section className="page-heading compact"><div><div className="eyebrow heading-eyebrow"><Layers3 size={14} /> Ticket operations</div><h1>All tickets <span className="heading-count">{total}</span></h1><p>Search, triage and move work through the support workflow.</p></div><button className="primary-button" onClick={onNew}><Plus size={18} /> New ticket</button></section><section className="panel tickets-panel"><div className="ticket-toolbar"><div className="filter-pills">{(['ALL', 'OPEN', 'ASSIGNED', 'IN_PROGRESS', 'RESOLVED', 'CLOSED'] as const).map((item) => <button key={item} className={filter === item ? 'selected' : ''} onClick={() => setFilter(item)}>{item === 'ALL' ? 'All tickets' : statusLabels[item]}</button>)}</div><button className="secondary-button"><Filter size={16} /> More filters</button></div><div className="table-head"><span>Ticket</span><span>Classification</span><span>Status</span><span>Owner</span><span>Created</span><span /></div>{tickets.length ? <div className="ticket-table">{tickets.map((ticket) => <TicketTableRow key={ticket.id} ticket={ticket} onClick={() => onTicket(ticket)} />)}</div> : <div className="empty-state"><Inbox size={28} /><h3>No tickets found</h3><p>Try a different filter or search phrase.</p></div>}</section></> }

function TicketRow({ ticket, onClick }: { ticket: TicketType; onClick: () => void }) { return <button className="ticket-row" onClick={onClick}><div className={`priority-rail ${ticket.priority?.toLowerCase() || 'low'}`} /><div className="ticket-row-main"><div className="ticket-row-title"><span className="ticket-id">#{ticket.id}</span><strong>{ticket.title}</strong></div><p>{ticket.description}</p><div className="ticket-row-meta"><span><CalendarDays size={13} />{formatDate(ticket.createdAt)}</span>{ticket.assignedTeam && <span><UsersRound size={13} />{ticket.assignedTeam}</span>}</div></div><div className="ticket-row-side"><Badge type="category" value={ticket.category || 'OTHER'} /><StatusBadge status={ticket.status} /><ChevronDown size={17} className="row-chevron" /></div></button> }

function TicketTableRow({ ticket, onClick }: { ticket: TicketType; onClick: () => void }) { return <button className="ticket-table-row" onClick={onClick}><div className="table-ticket"><div className={`mini-priority ${ticket.priority?.toLowerCase() || 'low'}`} /><div><strong>{ticket.title}</strong><span>#{ticket.id} · {ticket.createdByEmail}</span></div></div><div className="classification"><Badge type="category" value={ticket.category || 'OTHER'} /><Badge type="priority" value={ticket.priority || 'LOW'} /></div><StatusBadge status={ticket.status} /><span className="owner-cell">{ticket.assignedTeam || 'Unassigned'}</span><span className="date-cell">{formatDate(ticket.createdAt)}</span><ArrowUpRight size={17} /></button> }

function Badge({ type, value }: { type: 'category' | 'priority'; value: string }) { return <span className={`badge ${type} ${value.toLowerCase()}`}>{type === 'category' && <Tag size={12} />}{type === 'priority' && <Zap size={12} />}{value}</span> }
function StatusBadge({ status }: { status: TicketStatus }) { return <span className={`status-badge ${status.toLowerCase()}`}><span />{statusLabels[status]}</span> }

function TicketDrawer({ ticket, token, comment, setComment, onClose, onAssign, onStatus, onComment }: { ticket: TicketType; token: string | null; comment: string; setComment: (value: string) => void; onClose: () => void; onAssign: (team: string) => void; onStatus: (status: TicketStatus) => void; onComment: (event: React.FormEvent) => void }) { const nextStatus = statusOrder[statusOrder.indexOf(ticket.status) + 1]; return <div className="drawer-backdrop" onClick={onClose}><aside className="ticket-drawer" onClick={(event) => event.stopPropagation()}><div className="drawer-header"><div><span className="eyebrow">Ticket #{ticket.id}</span><h2>{ticket.title}</h2></div><button className="icon-button" onClick={onClose}><X size={19} /></button></div><div className="drawer-content"><div className="drawer-summary"><StatusBadge status={ticket.status} /><Badge type="category" value={ticket.category || 'OTHER'} /><Badge type="priority" value={ticket.priority || 'LOW'} /><span className="ai-confidence"><Sparkles size={13} /> AI classified</span></div><p className="drawer-description">{ticket.description}</p><div className="drawer-section"><div className="section-heading"><h3>Workflow</h3><span>{statusOrder.indexOf(ticket.status) + 1} of {statusOrder.length}</span></div><div className="workflow-steps">{statusOrder.map((status, index) => <div className={`workflow-step ${index <= statusOrder.indexOf(ticket.status) ? 'done' : ''} ${status === ticket.status ? 'current' : ''}`} key={status}><div className="step-dot">{index < statusOrder.indexOf(ticket.status) ? <Check size={12} /> : index === statusOrder.indexOf(ticket.status) ? <span /> : null}</div><span>{statusLabels[status]}</span></div>)}</div>{nextStatus && <button className="primary-button full" onClick={() => onStatus(nextStatus)}><ArrowUpRight size={17} /> Move to {statusLabels[nextStatus]}</button>}</div><div className="drawer-grid"><div><span className="meta-label">Assigned team</span><div className="select-like"><UsersRound size={15} /><select value={ticket.assignedTeam || ''} onChange={(event) => event.target.value && onAssign(event.target.value)}><option value="">Unassigned</option>{teams.map((team) => <option value={team} key={team}>{team}</option>)}</select><ChevronDown size={14} /></div></div><div><span className="meta-label">Created</span><strong className="meta-value">{formatDate(ticket.createdAt)}</strong></div></div><div className="drawer-section"><div className="section-heading"><h3>Activity</h3><button className="text-button">View history</button></div><div className="activity-timeline"><div className="activity-item"><div className="activity-icon cyan"><Sparkles size={14} /></div><div><p><strong>AI triage</strong> classified this ticket as {ticket.category} with {ticket.priority} priority.</p><span>{formatDate(ticket.createdAt)} at {formatTime(ticket.createdAt)}</span></div></div><div className="activity-item"><div className="activity-icon"><UserRound size={14} /></div><div><p>Created by <strong>{ticket.createdByEmail}</strong></p><span>{formatDate(ticket.createdAt)} at {formatTime(ticket.createdAt)}</span></div></div></div></div><div className="drawer-section comments-section"><div className="section-heading"><h3>Comments</h3><span className="comment-count"><MessageCircle size={14} /> 0</span></div><div className="comment-empty"><MessageCircle size={20} /><span>No comments yet. Start the conversation.</span></div><form className="comment-form" onSubmit={onComment}><input value={comment} onChange={(event) => setComment(event.target.value)} placeholder={token ? 'Add a comment...' : 'Sign in to comment'} disabled={!token} /><button className="icon-button cyan-button" disabled={!token || !comment.trim()}><Send size={16} /></button></form></div></div></aside></div> }

function LoginModal({ form, setForm, loading, onClose, onSubmit, onRegister }: { form: { email: string; password: string }; setForm: (form: { email: string; password: string }) => void; loading: boolean; onClose: () => void; onSubmit: (event: React.FormEvent) => void; onRegister: () => void }) { return <div className="modal-backdrop"><div className="login-modal"><button className="modal-close" onClick={onClose}><X size={18} /></button><div className="login-brand"><div className="brand-mark"><span /></div><span>Support Desk <b>AI</b></span></div><span className="eyebrow">Private workspace</span><h2>Welcome back.</h2><p>Connect to your Spring Boot support workspace to manage real tickets.</p><form onSubmit={onSubmit}><label>Email<input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required /></label><label>Password<input type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} required /></label><button className="primary-button full" disabled={loading}>{loading ? <RefreshCw className="spin" size={17} /> : <LogIn size={17} />} {loading ? 'Connecting...' : 'Sign in to workspace'}</button></form><div className="auth-switch">New to Support Desk? <button type="button" onClick={onRegister}>Create an account</button></div><div className="login-note"><ShieldCheck size={15} /> JWT-secured connection · API stays on your machine</div></div></div> }

function RegisterModal({ form, setForm, loading, onClose, onBack, onSubmit }: { form: { name: string; email: string; password: string; confirmPassword: string }; setForm: (form: { name: string; email: string; password: string; confirmPassword: string }) => void; loading: boolean; onClose: () => void; onBack: () => void; onSubmit: (event: React.FormEvent) => void }) { return <div className="modal-backdrop"><div className="login-modal register-modal"><button className="modal-close" onClick={onClose}><X size={18} /></button><div className="login-brand"><div className="brand-mark"><span /></div><span>Support Desk <b>AI</b></span></div><span className="eyebrow">New workspace member</span><h2>Create your account.</h2><p>Register as a support requester and start raising AI-triaged tickets.</p><form onSubmit={onSubmit}><label>Full name<input type="text" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Your name" required /></label><label>Email<input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="you@example.com" required /></label><label>Password<input type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} placeholder="At least 8 characters" minLength={8} required /></label><label>Confirm password<input type="password" value={form.confirmPassword} onChange={(event) => setForm({ ...form, confirmPassword: event.target.value })} placeholder="Re-enter your password" minLength={8} required /></label><button className="primary-button full" disabled={loading}>{loading ? <RefreshCw className="spin" size={17} /> : <UserRound size={17} />} {loading ? 'Creating account...' : 'Create account'}</button></form><div className="auth-switch">Already registered? <button type="button" onClick={onBack}>Back to sign in</button></div><div className="login-note"><ShieldCheck size={15} /> Your account is secured by Spring Boot and BCrypt</div></div></div> }

function NewTicketModal({ ticket, setTicket, onClose, onSubmit }: { ticket: { title: string; description: string }; setTicket: (ticket: { title: string; description: string }) => void; onClose: () => void; onSubmit: (event: React.FormEvent) => void }) { return <div className="modal-backdrop"><div className="new-ticket-modal"><div className="modal-header"><div><span className="eyebrow"><Sparkles size={13} /> AI-assisted intake</span><h2>Create a support ticket</h2><p>Describe the issue naturally. The trained model will predict category and priority.</p></div><button className="icon-button" onClick={onClose}><X size={19} /></button></div><form onSubmit={onSubmit}><label>What’s the issue? <span>Required</span><input autoFocus value={ticket.title} onChange={(event) => setTicket({ ...ticket, title: event.target.value })} placeholder="e.g. Unable to connect to office Wi-Fi" required /></label><label>Give us a little more context <span>Required</span><textarea value={ticket.description} onChange={(event) => setTicket({ ...ticket, description: event.target.value })} placeholder="Tell the support team what happened, when it started, and what you have tried..." rows={5} required /></label><div className="intake-hint"><Bot size={18} /><div><strong>AI triage is ready</strong><span>Category and priority will be predicted automatically after submission.</span></div></div><div className="modal-actions"><button type="button" className="secondary-button" onClick={onClose}>Cancel</button><button className="primary-button"><Send size={17} /> Submit ticket</button></div></form></div></div> }

function main() { const root = document.getElementById('root'); if (root) createRoot(root).render(<App />) }
main()
