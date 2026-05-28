import { useEffect, useState, useRef, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  ArrowLeft,
  ChevronDown,
  Loader2,
  Check,
  Sparkles,
  X,
  RefreshCw,
  AlignLeft,
  Maximize2,
  Wand2,
  SpellCheck,
  BookOpen,
} from 'lucide-react'

// ─── Mock AI (swap this function body once you have a real API key) ───────────
async function runAI(action: string, text: string): Promise<string> {
  await new Promise((r) => setTimeout(r, 1400))
  switch (action) {
    case 'Summarize':
      return `Here's a concise summary:\n\n${text.trim().split(/\s+/).slice(0, 25).join(' ')}${text.trim().split(/\s+/).length > 25 ? '…' : ''}`
    case 'Rewrite':
      return `Here's a clearer version:\n\n${text.trim()} (A rewritten version will appear here once connected to Claude API.)`
    case 'Expand':
      return `${text.trim()}\n\nFurthermore, this point deserves deeper exploration. When examined closely, it reveals several layers of nuance that strengthen the argument and provide a richer understanding for the reader.`
    case 'Fix Tone': {
      const t = text.trim()
      return t.charAt(0).toUpperCase() + t.slice(1) + (t.match(/[.!?]$/) ? '' : '.')
    }
    case 'Fix Grammar':
      return `${text.trim()} (Grammar-corrected version will appear here once connected to Claude API.)`
    case 'Fix Spelling':
      return `${text.trim()} (Spelling-corrected version will appear here once connected to Claude API.)`
    default:
      return text
  }
}
// ─────────────────────────────────────────────────────────────────────────────

const ACTIONS = [
  { label: 'Summarize', icon: AlignLeft },
  { label: 'Rewrite', icon: RefreshCw },
  { label: 'Expand', icon: Maximize2 },
  { label: 'Fix Tone', icon: Wand2 },
  { label: 'Fix Grammar', icon: BookOpen },
  { label: 'Fix Spelling', icon: SpellCheck },
]

const STATUSES = ['Draft', 'Review', 'Published']

function wordCount(text: string) {
  return text.trim() ? text.trim().split(/\s+/).length : 0
}

type SaveState = 'saved' | 'saving' | 'unsaved'

interface Selection {
  start: number
  end: number
  text: string
}

export default function Editor() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [status, setStatus] = useState('Draft')
  const [loading, setLoading] = useState(true)
  const [saveState, setSaveState] = useState<SaveState>('saved')

  const [showSidebar, setShowSidebar] = useState(true)
  const [selection, setSelection] = useState<Selection | null>(null)
  const [aiLoading, setAiLoading] = useState(false)
  const [aiResult, setAiResult] = useState<string | null>(null)
  const [activeAction, setActiveAction] = useState<string | null>(null)

  const contentRef = useRef<HTMLTextAreaElement>(null)
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (!id) return
    supabase
      .from('documents')
      .select('title, content, status')
      .eq('id', id)
      .single()
      .then(({ data, error }) => {
        if (error || !data) { navigate('/dashboard'); return }
        setTitle(data.title)
        setContent(data.content ?? '')
        setStatus(data.status)
        setLoading(false)
      })
  }, [id, navigate])

  const save = useCallback(
    async (t: string, c: string, s: string) => {
      setSaveState('saving')
      await supabase
        .from('documents')
        .update({ title: t, content: c, status: s, updated_at: new Date().toISOString() })
        .eq('id', id!)
      setSaveState('saved')
    },
    [id]
  )

  const scheduleSave = (t: string, c: string, s: string) => {
    setSaveState('unsaved')
    if (saveTimer.current) clearTimeout(saveTimer.current)
    saveTimer.current = setTimeout(() => save(t, c, s), 1000)
  }

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value)
    scheduleSave(e.target.value, content, status)
  }

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value)
    scheduleSave(title, e.target.value, status)
  }

  const handleStatusChange = (next: string) => {
    setStatus(next)
    save(title, content, next)
  }

  const handleSelect = () => {
    const el = contentRef.current
    if (!el) return
    const start = el.selectionStart
    const end = el.selectionEnd
    if (start !== end) {
      setSelection({ start, end, text: content.slice(start, end) })
      setAiResult(null)
    }
  }

  const handleAction = async (action: string) => {
    const target = selection?.text || content
    if (!target.trim()) return
    setActiveAction(action)
    setAiLoading(true)
    setAiResult(null)
    const result = await runAI(action, target)
    setAiResult(result)
    setAiLoading(false)
  }

  const handleAccept = () => {
    if (!aiResult) return
    let next: string
    if (selection) {
      const before = content.slice(0, selection.start)
      const after = content.slice(selection.end)
      next = before + aiResult + after
    } else {
      next = aiResult
    }
    setContent(next)
    scheduleSave(title, next, status)
    setAiResult(null)
    setSelection(null)
    setActiveAction(null)
    const prev = parseInt(localStorage.getItem('ai_suggestions') ?? '0', 10)
    localStorage.setItem('ai_suggestions', String(prev + 1))
  }

  const handleReject = () => {
    setAiResult(null)
    setActiveAction(null)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Toolbar */}
      <div className="h-14 border-b border-border/50 flex items-center justify-between px-4 shrink-0 gap-4">
        <button
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft size={15} />
          Dashboard
        </button>

        <div className="flex items-center gap-3">
          <span className="text-xs text-muted-foreground flex items-center gap-1.5">
            {saveState === 'saving' && <Loader2 size={12} className="animate-spin" />}
            {saveState === 'saved' && <Check size={12} className="text-primary" />}
            {saveState === 'saving' ? 'Saving…' : saveState === 'saved' ? 'Saved' : 'Unsaved'}
          </span>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="gap-1.5 h-8 text-xs">
                {status}
                <ChevronDown size={12} />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {STATUSES.map((s) => (
                <DropdownMenuItem key={s} onClick={() => handleStatusChange(s)}>
                  {s}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <Button
            variant={showSidebar ? 'hero' : 'outline'}
            size="sm"
            className="gap-1.5 h-8 text-xs"
            onClick={() => setShowSidebar((v) => !v)}
          >
            <Sparkles size={13} />
            AI
          </Button>
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 flex min-h-0 overflow-hidden">
        {/* Editor area */}
        <div className="flex-1 flex flex-col overflow-y-auto">
          <div className="max-w-3xl w-full mx-auto px-6 py-10 flex flex-col gap-4 flex-1">
            <Input
              value={title}
              onChange={handleTitleChange}
              placeholder="Untitled"
              className="border-none bg-transparent text-3xl font-bold font-display px-0 h-auto focus-visible:ring-0 placeholder:text-muted-foreground/40"
            />
            <p className="text-xs text-muted-foreground">{wordCount(content).toLocaleString()} words</p>
            <textarea
              ref={contentRef}
              value={content}
              onChange={handleContentChange}
              onSelect={handleSelect}
              onMouseUp={handleSelect}
              onKeyUp={handleSelect}
              placeholder="Start writing… Select any text to use AI actions."
              className="flex-1 min-h-[60vh] w-full bg-transparent resize-none text-base text-foreground leading-relaxed outline-none placeholder:text-muted-foreground/40"
            />
          </div>
        </div>

        {/* AI Sidebar */}
        {showSidebar && (
          <aside className="w-72 shrink-0 border-l border-border/50 flex flex-col overflow-y-auto">
            <div className="px-4 py-4 border-b border-border/50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles size={14} className="text-primary" />
                <span className="text-sm font-semibold text-foreground">AI Assistant</span>
              </div>
              <button onClick={() => setShowSidebar(false)} className="text-muted-foreground hover:text-foreground transition-colors">
                <X size={14} />
              </button>
            </div>

            <div className="p-4 flex flex-col gap-4 flex-1">
              {/* Hint */}
              {!content.trim() && (
                <div className="rounded-lg border border-dashed border-border/60 bg-muted/20 p-4 text-center">
                  <Sparkles size={18} className="text-primary/40 mx-auto mb-2" />
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Write something in the editor, then choose an action. Highlight specific text to apply AI to just that part.
                  </p>
                </div>
              )}

              {/* Selected text preview */}
              {selection && (
                <div className="rounded-lg border border-primary/20 bg-primary/5 p-3">
                  <p className="text-xs text-primary font-medium mb-1">Selected text</p>
                  <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">
                    "{selection.text}"
                  </p>
                </div>
              )}

              {/* Action chips */}
              <div className="grid grid-cols-2 gap-2">
                {ACTIONS.map(({ label, icon: Icon }) => (
                  <button
                    key={label}
                    disabled={!content.trim() || aiLoading}
                    onClick={() => handleAction(label)}
                    className={`flex flex-col items-center gap-1.5 rounded-lg border p-3 text-xs font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${
                      activeAction === label && (aiLoading || aiResult)
                        ? 'border-primary/40 bg-primary/10 text-primary'
                        : 'border-border/50 hover:border-primary/30 hover:bg-primary/5 text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <Icon size={15} />
                    {label}
                  </button>
                ))}
              </div>

              {/* Loading */}
              {aiLoading && (
                <div className="rounded-lg border border-border/50 bg-card/40 p-4 flex items-center gap-3">
                  <Loader2 size={15} className="animate-spin text-primary shrink-0" />
                  <p className="text-xs text-muted-foreground">Generating with AI…</p>
                </div>
              )}

              {/* Result */}
              {aiResult && !aiLoading && (
                <div className="rounded-lg border border-border/50 bg-card/40 p-4 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-medium text-foreground">{activeAction} result</p>
                    <span className="text-[10px] bg-primary/10 text-primary px-1.5 py-0.5 rounded-full">AI Draft</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed whitespace-pre-wrap">{aiResult}</p>
                  <div className="flex gap-2 pt-1">
                    <Button variant="hero" size="sm" className="flex-1 h-7 text-xs gap-1" onClick={handleAccept}>
                      <Check size={12} />
                      Accept
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1 h-7 text-xs gap-1" onClick={handleReject}>
                      <X size={12} />
                      Reject
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </aside>
        )}
      </div>
    </div>
  )
}
