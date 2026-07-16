import { useEffect, useMemo, useState } from 'react'
import { defaultFictionBrief, type CreatedProject, type ProjectBrief } from './domain/project'
import { providerOptions, type AiProvider } from './domain/provider'
import {
  chooseWorkspaceFolder,
  createProject,
  isTauriRuntime,
  readProjectFile,
  writeProjectFile,
} from './lib/projectClient'
import { WritingEditor } from './components/WritingEditor'
import './App.css'

type Mode = 'flow' | 'review' | 'ask'
type Severity = 'whisper' | 'note' | 'flag' | 'critical'

interface ReviewNote {
  id: string
  severity: Severity
  title: string
  category: string
  message: string
  source: string
}

const reviewNotes: ReviewNote[] = [
  {
    id: '1',
    severity: 'whisper',
    title: 'Possible repetition',
    category: 'Repetition',
    message: '“quiet” appears several times nearby. It may be rhythmic, or it may be worth revisiting later.',
    source: 'Chapter 01.md, paragraph 4',
  },
  {
    id: '2',
    severity: 'note',
    title: 'Clarity check',
    category: 'Clarity',
    message: 'The pronoun “he” could refer to either Sir Liay or Élion in this sentence.',
    source: 'Chapter 01.md, paragraph 6',
  },
  {
    id: '3',
    severity: 'flag',
    title: 'Possible continuity conflict',
    category: 'Continuity',
    message: 'Earlier notes say Sir Liay respects locked doors. This scene has him entering without permission. Is this a deliberate breaking point?',
    source: 'Élion.md + Chapter 01.md',
  },
]

const sampleText = `# Chapter 01

The house kept its quiet like a held breath.

Élion stood before the locked door and listened to the quiet inside it. The brass key was warm in his palm, though no fire had touched it.

Sir Liay waited behind him, patient as old stone.

"You do not have to open it," he said.

Élion laughed once, softly. "That has never been true."`

function App() {
  const [createdProject, setCreatedProject] = useState<CreatedProject | null>(null)
  const [mode, setMode] = useState<Mode>('flow')
  const [provider, setProvider] = useState<AiProvider>('OpenAI')
  const [showSetup, setShowSetup] = useState(false)
  const [activeFile, setActiveFile] = useState<string | null>(null)
  const [manuscript, setManuscript] = useState(sampleText)
  const [saveState, setSaveState] = useState<'saved' | 'saving' | 'error'>('saved')

  useEffect(() => {
    if (!createdProject || activeFile) return
    const firstFile = createdProject.files[0]
    if (!firstFile) return

    setActiveFile(firstFile.relativePath)
    void readProjectFile(createdProject, firstFile.relativePath).then(setManuscript)
  }, [activeFile, createdProject])

  useEffect(() => {
    if (!createdProject || !activeFile) return
    setSaveState('saving')
    const timeout = window.setTimeout(() => {
      void writeProjectFile(createdProject, activeFile, manuscript)
        .then(() => setSaveState('saved'))
        .catch(() => setSaveState('error'))
    }, 600)
    return () => window.clearTimeout(timeout)
  }, [activeFile, createdProject, manuscript])

  async function openProjectFile(relativePath: string) {
    if (!createdProject || relativePath === activeFile) return
    try {
      if (activeFile) await writeProjectFile(createdProject, activeFile, manuscript)
      const content = await readProjectFile(createdProject, relativePath)
      setActiveFile(relativePath)
      setManuscript(content)
      setSaveState('saved')
    } catch {
      setSaveState('error')
    }
  }

  const wordCount = useMemo(() => {
    return manuscript.trim().split(/\s+/).filter(Boolean).length
  }, [manuscript])

  if (!createdProject) {
    return <Onboarding provider={provider} onProviderChange={setProvider} onProjectCreated={setCreatedProject} />
  }

  return (
    <main className="app-shell" aria-label="XIL writing workspace">
      <aside className="sidebar sidebar-left" aria-label="Project files">
        <header className="brand-block">
          <div className="wordmark" aria-label="XIL">XIL</div>
          <p>Local writing companion</p>
        </header>

        <section className="workspace-card">
          <p className="eyebrow">Workspace</p>
          <h2>{createdProject.name}</h2>
          <p className="muted">{createdProject.rootPath}</p>
        </section>

        <nav className="file-tree" aria-label="Project tree">
          <p className="section-label">Project files</p>
          {createdProject.files.map((file) => (
            <button
              className={activeFile === file.relativePath ? 'file-row active' : 'file-row'}
              key={file.relativePath}
              type="button"
              onClick={() => void openProjectFile(file.relativePath)}
            >
              <span>{file.relativePath.split('/').at(-1)}</span>
              <small>{file.relativePath}</small>
            </button>
          ))}
        </nav>
      </aside>

      <section className="editor-column" aria-label="Editor">
        <header className="topbar">
          <div className="mode-switcher" role="group" aria-label="Writing mode">
            {(['flow', 'review', 'ask'] as const).map((item) => (
              <button
                className={mode === item ? 'mode-button active' : 'mode-button'}
                key={item}
                type="button"
                onClick={() => setMode(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="topbar-actions">
            <span className={`save-state ${saveState}`}>{saveState === 'saved' ? 'Saved locally' : saveState}</span>
            <span>{wordCount} words</span>
            <button className="ghost-button" type="button" onClick={() => setShowSetup(true)}>
              {provider} setup
            </button>
          </div>
        </header>

        <article className="editor-surface">
          {activeFile ? (
            <WritingEditor key={activeFile} initialMarkdown={manuscript} onChange={setManuscript} />
          ) : (
            <p className="muted">Choose a Markdown file to begin writing.</p>
          )}
        </article>
      </section>

      <aside className="sidebar sidebar-right" aria-label="Assistant panel">
        <section className="assistant-header">
          <p className="eyebrow">Assistant</p>
          <h2>{modeLabel(mode)}</h2>
          <p className="muted">Active provider: {provider}. AI calls happen only when you ask or start review.</p>
        </section>

        {mode === 'flow' && <FlowPanel />}
        {mode === 'review' && <ReviewPanel notes={reviewNotes} />}
        {mode === 'ask' && <AskPanel provider={provider} />}
      </aside>

      {showSetup && (
        <ProviderSetup
          provider={provider}
          onProviderChange={setProvider}
          onClose={() => setShowSetup(false)}
        />
      )}
    </main>
  )
}

function Onboarding({
  provider,
  onProviderChange,
  onProjectCreated,
}: {
  provider: AiProvider
  onProviderChange: (provider: AiProvider) => void
  onProjectCreated: (project: CreatedProject) => void
}) {
  const [workspacePath, setWorkspacePath] = useState('')
  const [projectName, setProjectName] = useState('Night Orchard')
  const [brief, setBrief] = useState<ProjectBrief>(() => defaultFictionBrief())
  const [error, setError] = useState<string | null>(null)
  const [isCreating, setIsCreating] = useState(false)

  async function handleChooseWorkspace() {
    const selected = await chooseWorkspaceFolder()
    if (selected) setWorkspacePath(selected)
  }

  async function handleCreateProject() {
    setIsCreating(true)
    setError(null)

    try {
      const project = await createProject({ workspacePath, projectName, brief })
      onProjectCreated(project)
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : 'Could not create project.')
    } finally {
      setIsCreating(false)
    }
  }

  return (
    <main className="onboarding-shell">
      <section className="onboarding-card">
        <div className="wordmark" aria-label="XIL">XIL</div>
        <p className="eyebrow">Safe · Quality · Amazing</p>
        <h1>Set up your local writing workspace</h1>
        <p className="muted">Choose where your projects live. XIL creates organized Markdown project folders and keeps AI optional.</p>

        <div className="onboarding-grid">
          <label>
            Workspace folder
            <span className="folder-input-row">
              <input
                value={workspacePath}
                readOnly={isTauriRuntime()}
                onChange={(event) => setWorkspacePath(event.target.value)}
                placeholder="Choose where XIL projects will live"
              />
              {isTauriRuntime() && (
                <button className="ghost-button folder-button" type="button" onClick={() => void handleChooseWorkspace()}>
                  Choose…
                </button>
              )}
            </span>
          </label>
          <label>
            Project name
            <input value={projectName} onChange={(event) => setProjectName(event.target.value)} />
          </label>
          <label>
            Genre
            <input value={brief.genre} onChange={(event) => setBrief({ ...brief, genre: event.target.value })} placeholder="Dark fantasy, literary horror..." />
          </label>
          <label>
            Target audience
            <input value={brief.targetAudience} onChange={(event) => setBrief({ ...brief, targetAudience: event.target.value })} placeholder="Adult, YA, custom..." />
          </label>
        </div>

        <section className="provider-choice-block">
          <p className="section-label">Optional AI provider</p>
          <div className="provider-grid" role="group" aria-label="Provider choice">
            {providerOptions.map((option) => (
              <button
                className={provider === option.id ? 'provider-card active' : 'provider-card'}
                key={option.id}
                type="button"
                onClick={() => onProviderChange(option.id)}
              >
                <strong>{option.label}</strong>
                <span>{option.description}</span>
              </button>
            ))}
          </div>
        </section>

        {error && <p className="error-text">{error}</p>}
        <button className="primary-button" type="button" onClick={handleCreateProject} disabled={isCreating}>
          {isCreating ? 'Creating project...' : 'Create local project'}
        </button>
        <p className="fine-print">In browser preview, project creation is simulated. In the desktop app, XIL writes the folder structure to disk through Tauri.</p>
      </section>
    </main>
  )
}

function modeLabel(mode: Mode) {
  if (mode === 'flow') return 'Flow mode'
  if (mode === 'review') return 'Review mode'
  return 'Ask mode'
}

function FlowPanel() {
  return (
    <section className="panel-card calm-card">
      <h3>Quiet drafting</h3>
      <p>XIL is watching the door, not reaching for the pen. Review notes stay tucked away until you ask for them.</p>
      <div className="session-goal">
        <span>Session goal</span>
        <strong>500 words</strong>
      </div>
    </section>
  )
}

function ReviewPanel({ notes }: { notes: ReviewNote[] }) {
  return (
    <section className="review-list">
      <div className="panel-card">
        <h3>Soft flags</h3>
        <p>Grouped by urgency. Nothing changes unless you choose it.</p>
      </div>
      {notes.map((note) => (
        <article className={`review-note ${note.severity}`} key={note.id}>
          <div className="note-meta">
            <span>{note.severity}</span>
            <span>{note.category}</span>
          </div>
          <h3>{note.title}</h3>
          <p>{note.message}</p>
          <small>Source: {note.source}</small>
          <div className="note-actions">
            <button type="button">Intentional</button>
            <button type="button">Review later</button>
            <button type="button">Dismiss</button>
          </div>
        </article>
      ))}
    </section>
  )
}

function AskPanel({ provider }: { provider: AiProvider }) {
  return (
    <section className="panel-card ask-card">
      <h3>Ask with context</h3>
      <p>Ask about the selected scene, continuity, character behavior, or tone. XIL will cite project evidence when relevant.</p>
      <label htmlFor="ask-input">Question</label>
      <textarea id="ask-input" placeholder="Does this scene land emotionally?" />
      <div className="context-preview">
        <span>Context preview</span>
        <p>Selected passage + 3 retrieved snippets would be sent to {provider}.</p>
      </div>
      <button className="primary-button" type="button">Ask {provider}</button>
    </section>
  )
}

function ProviderSetup({
  provider,
  onProviderChange,
  onClose,
}: {
  provider: AiProvider
  onProviderChange: (provider: AiProvider) => void
  onClose: () => void
}) {
  const selectedProvider = providerOptions.find((option) => option.id === provider) ?? providerOptions[0]

  return (
    <div className="modal-backdrop" role="presentation">
      <section className="setup-modal" role="dialog" aria-modal="true" aria-labelledby="setup-title">
        <button className="close-button" type="button" onClick={onClose} aria-label="Close setup">×</button>
        <p className="eyebrow">Lead me through setup</p>
        <h2 id="setup-title">Connect your AI provider</h2>
        <p className="muted">Choose the provider you already use. You can add another later. Keys are stored in your operating system credential store, never in project files.</p>

        <div className="provider-grid" role="group" aria-label="Provider choice">
          {providerOptions.map((option) => (
            <button
              className={provider === option.id ? 'provider-card active' : 'provider-card'}
              key={option.id}
              type="button"
              onClick={() => onProviderChange(option.id)}
            >
              <strong>{option.label}</strong>
              <span>{option.description}</span>
            </button>
          ))}
        </div>

        <a className="provider-link" href={selectedProvider.keyUrl} target="_blank" rel="noreferrer">
          Open {selectedProvider.label} API key page
        </a>
        <label htmlFor="api-key">Paste API key</label>
        <input id="api-key" type="password" placeholder={`${provider} API key`} />
        <button className="primary-button" type="button">Validate key gently</button>
      </section>
    </div>
  )
}

export default App
