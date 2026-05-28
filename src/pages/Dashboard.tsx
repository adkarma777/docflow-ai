import { useEffect, useState, useCallback, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '@/lib/supabase'
import type { User } from '@supabase/supabase-js'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  FileText,
  LayoutDashboard,
  Sparkles,
  BarChart2,
  Settings,
  LogOut,
  Plus,
  Clock,
  ChevronDown,
  TrendingUp,
  Zap,
  Loader2,
  MoreHorizontal,
  Pencil,
  Trash2,
  Menu,
  X,
} from 'lucide-react'

interface Doc {
  id: string
  title: string
  content: string
  status: string
  updated_at: string
}

const statusColor: Record<string, string> = {
  Draft: 'bg-muted text-muted-foreground',
  Published: 'bg-primary/10 text-primary',
  Review: 'bg-accent/20 text-accent-foreground',
}

const navItems = [
  { label: 'Overview', icon: LayoutDashboard, active: true },
  { label: 'Documents', icon: FileText, active: false },
  { label: 'AI Studio', icon: Sparkles, active: false },
  { label: 'Analytics', icon: BarChart2, active: false },
  { label: 'Settings', icon: Settings, active: false },
]

function wordCount(text: string) {
  return text.trim() ? text.trim().split(/\s+/).length : 0
}

function computeStreak(docs: Doc[]): number {
  const days = new Set(docs.map((d) => new Date(d.updated_at).toDateString()))
  let streak = 0
  const today = new Date()
  for (let i = 0; i < 365; i++) {
    const d = new Date(today)
    d.setDate(today.getDate() - i)
    if (days.has(d.toDateString())) streak++
    else break
  }
  return streak
}

function relativeTime(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'Just now'
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  const days = Math.floor(hrs / 24)
  if (days < 7) return `${days}d ago`
  return new Date(dateStr).toLocaleDateString()
}

export default function Dashboard() {
  const navigate = useNavigate()
  const [user, setUser] = useState<User | null>(null)
  const [docs, setDocs] = useState<Doc[]>([])
  const [loading, setLoading] = useState(true)
  const [creating, setCreating] = useState(false)
  const [renamingId, setRenamingId] = useState<string | null>(null)
  const [renameValue, setRenameValue] = useState('')
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const renameInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) { navigate('/login'); return }
      setUser(session.user)
      fetchDocs()
    })
  }, [navigate])

  const fetchDocs = useCallback(async () => {
    const { data } = await supabase
      .from('documents')
      .select('id, title, content, status, updated_at')
      .order('updated_at', { ascending: false })
    setDocs(data ?? [])
    setLoading(false)
  }, [])

  const handleNewDocument = async () => {
    setCreating(true)
    const { data: { user: currentUser } } = await supabase.auth.getUser()
    const { data, error } = await supabase
      .from('documents')
      .insert({ user_id: currentUser?.id, title: 'Untitled', content: '', status: 'Draft' })
      .select('id')
      .single()
    setCreating(false)
    if (!error && data) navigate(`/editor/${data.id}`)
  }

  const startRename = (doc: Doc, e: React.MouseEvent) => {
    e.stopPropagation()
    setRenamingId(doc.id)
    setRenameValue(doc.title)
    setTimeout(() => renameInputRef.current?.focus(), 50)
  }

  const commitRename = async (id: string) => {
    const trimmed = renameValue.trim() || 'Untitled'
    setDocs((prev) => prev.map((d) => d.id === id ? { ...d, title: trimmed } : d))
    setRenamingId(null)
    await supabase.from('documents').update({ title: trimmed }).eq('id', id)
  }

  const handleRenameKey = (e: React.KeyboardEvent, id: string) => {
    if (e.key === 'Enter') commitRename(id)
    if (e.key === 'Escape') setRenamingId(null)
  }

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    setDeletingId(id)
    await supabase.from('documents').delete().eq('id', id)
    setDocs((prev) => prev.filter((d) => d.id !== id))
    setDeletingId(null)
  }

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    navigate('/login')
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
          <p className="text-sm text-muted-foreground">Loading…</p>
        </div>
      </div>
    )
  }

  const initials = user?.email?.slice(0, 2).toUpperCase() ?? 'SS'
  const emailLabel = user?.email ?? ''
  const totalWords = docs.reduce((sum, d) => sum + wordCount(d.content), 0)
  const streak = computeStreak(docs)
  const aiSuggestions = parseInt(localStorage.getItem('ai_suggestions') ?? '0', 10)

  const statsData = [
    { label: 'Documents', value: docs.length.toString(), icon: FileText, trend: 'Total created' },
    { label: 'Words Written', value: totalWords.toLocaleString(), icon: TrendingUp, trend: 'Across all docs' },
    { label: 'AI Suggestions', value: aiSuggestions.toString(), icon: Sparkles, trend: 'Accepted this session' },
    { label: 'Day Streak', value: streak.toString(), icon: Zap, trend: streak > 1 ? `${streak} days running` : streak === 1 ? 'Keep it up!' : 'Start today!' },
  ]

  const sidebarContent = (
    <>
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.label}
            onClick={() => setSidebarOpen(false)}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
              item.active
                ? 'bg-primary/10 text-primary font-medium'
                : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
            }`}
          >
            <item.icon size={16} />
            {item.label}
          </button>
        ))}
      </nav>

      <Separator />

      <div className="p-3">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-muted/50 transition-colors">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-xs font-bold text-primary-foreground shrink-0">
                {initials}
              </div>
              <span className="text-xs text-muted-foreground truncate flex-1 text-left">{emailLabel}</span>
              <ChevronDown size={14} className="text-muted-foreground shrink-0" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent side="top" align="start" className="w-48">
            <DropdownMenuItem onClick={handleSignOut} className="text-destructive focus:text-destructive gap-2">
              <LogOut size={14} />
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </>
  )

  return (
    <div className="min-h-screen flex bg-background">
      {/* Sidebar — desktop */}
      <aside className="hidden md:flex w-56 shrink-0 border-r border-border/50 flex-col">
        <div className="h-16 flex items-center px-5 border-b border-border/50">
          <span className="font-display text-lg font-bold text-gradient">Soar Scribe</span>
        </div>
        {sidebarContent}
      </aside>

      {/* Sidebar — mobile overlay */}
      {sidebarOpen && (
        <div className="md:hidden fixed inset-0 z-40 flex">
          <div className="fixed inset-0 bg-black/40" onClick={() => setSidebarOpen(false)} />
          <aside className="relative z-50 w-64 bg-background border-r border-border/50 flex flex-col">
            <div className="h-16 flex items-center justify-between px-5 border-b border-border/50">
              <span className="font-display text-lg font-bold text-gradient">Soar Scribe</span>
              <button onClick={() => setSidebarOpen(false)} className="text-muted-foreground hover:text-foreground">
                <X size={18} />
              </button>
            </div>
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main content */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <div className="h-16 border-b border-border/50 flex items-center justify-between px-4 md:px-6 shrink-0">
          <div className="flex items-center gap-3">
            <button
              className="md:hidden text-muted-foreground hover:text-foreground"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={20} />
            </button>
            <div>
              <h1 className="text-lg font-semibold text-foreground">Overview</h1>
              <p className="text-xs text-muted-foreground hidden sm:block">Welcome back, {emailLabel.split('@')[0]}</p>
            </div>
          </div>
          <Button variant="hero" size="sm" className="gap-2" onClick={handleNewDocument} disabled={creating}>
            {creating ? <Loader2 size={15} className="animate-spin" /> : <Plus size={15} />}
            <span className="hidden sm:inline">New Document</span>
            <span className="sm:hidden">New</span>
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {statsData.map((stat) => (
              <div key={stat.label} className="rounded-xl border border-border/50 bg-card/40 p-4">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                  <stat.icon size={15} className="text-primary" />
                </div>
                <p className="font-display text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{stat.trend}</p>
              </div>
            ))}
          </div>

          {/* Recent documents */}
          <div className="rounded-xl border border-border/50 bg-card/40">
            <div className="flex items-center justify-between px-5 py-4 border-b border-border/50">
              <div className="flex items-center gap-2">
                <Clock size={15} className="text-muted-foreground" />
                <h2 className="text-sm font-semibold text-foreground">Recent Documents</h2>
              </div>
            </div>

            {docs.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 gap-3 text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <FileText size={20} className="text-primary" />
                </div>
                <p className="text-sm font-medium text-foreground">No documents yet</p>
                <p className="text-xs text-muted-foreground">Click "New Document" to create your first one.</p>
              </div>
            ) : (
              <div className="divide-y divide-border/40">
                {docs.map((doc) => (
                  <div
                    key={doc.id}
                    onClick={() => renamingId !== doc.id && navigate(`/editor/${doc.id}`)}
                    className="flex items-center gap-4 px-5 py-3.5 hover:bg-muted/20 transition-colors cursor-pointer group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <FileText size={14} className="text-primary" />
                    </div>

                    <div className="flex-1 min-w-0">
                      {renamingId === doc.id ? (
                        <input
                          ref={renameInputRef}
                          value={renameValue}
                          onChange={(e) => setRenameValue(e.target.value)}
                          onBlur={() => commitRename(doc.id)}
                          onKeyDown={(e) => handleRenameKey(e, doc.id)}
                          onClick={(e) => e.stopPropagation()}
                          className="w-full text-sm font-medium bg-transparent border-b border-primary outline-none text-foreground"
                        />
                      ) : (
                        <p className="text-sm font-medium text-foreground truncate">{doc.title || 'Untitled'}</p>
                      )}
                      <p className="text-xs text-muted-foreground">
                        {wordCount(doc.content).toLocaleString()} words · {relativeTime(doc.updated_at)}
                      </p>
                    </div>

                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium shrink-0 ${statusColor[doc.status] ?? statusColor.Draft}`}>
                      {doc.status}
                    </span>

                    {/* Three-dot menu */}
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button
                          onClick={(e) => e.stopPropagation()}
                          className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-muted/60 text-muted-foreground hover:text-foreground"
                        >
                          {deletingId === doc.id
                            ? <Loader2 size={14} className="animate-spin" />
                            : <MoreHorizontal size={14} />
                          }
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-36">
                        <DropdownMenuItem
                          onClick={(e) => startRename(doc, e)}
                          className="gap-2 text-xs"
                        >
                          <Pencil size={13} />
                          Rename
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={(e) => handleDelete(doc.id, e)}
                          className="gap-2 text-xs text-destructive focus:text-destructive"
                        >
                          <Trash2 size={13} />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
