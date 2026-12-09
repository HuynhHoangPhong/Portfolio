import { useState, type FormEvent } from 'react'
import type { PortfolioContent } from '../../data/portfolio'
import { readLocalPreview, writeLocalPreview } from '../../data/local-preview'
import { AdminBackdrop, AdminButton, AdminField, AdminHeading, AdminSprite } from './AdminGameArt'
import { PixelFrameCorners } from '../ui/PixelFrameCorners'
import { useAdminNavigation } from './useAdminNavigation'
import './portfolio-admin.css'

const sections = [
  { key: 'projects', label: 'Projects', singular: 'project' },
  { key: 'skillGroups', label: 'Skills', singular: 'skill group' },
  { key: 'research', label: 'Research', singular: 'research entry' },
] as const

type Section = typeof sections[number]['key']
type FilePicker = (options: { suggestedName: string }) => Promise<FileSystemFileHandle>

export default function PortfolioAdmin() {
  const [soundEnabled, setSoundEnabled] = useState(() => {
    try { return localStorage.getItem('portfolio-admin-sound') !== 'off' } catch { return true }
  })
  const navigation = useAdminNavigation(soundEnabled)
  const [data, setData] = useState(readLocalPreview)
  const [section, setSection] = useState<Section>('projects')
  const [selected, setSelected] = useState<string>()
  const [collapsed, setCollapsed] = useState(false)
  const [message, setMessage] = useState('')
  const [saving, setSaving] = useState(false)
  const [file, setFile] = useState<FileSystemFileHandle>()
  const [formVersion, setFormVersion] = useState(0)
  const [deleteTarget, setDeleteTarget] = useState<string>()
  const active = sections.find((item) => item.key === section)!
  const project = data.projects.find((item) => item.id === selected)
  const group = data.skillGroups.find((item) => item.id === selected)
  const research = data.research.find((item) => item.id === selected)
  const selectedName = project?.title ?? group?.label ?? research?.title

  function updateContent(next: PortfolioContent, message: string) {
    setData(next)
    const synced = writeLocalPreview(next)
    setMessage(synced
      ? `${message} Local preview updated. Save content to update the project file.`
      : `${message} Preview storage is unavailable. Save content to update the project file.`)
  }

  function saveEntry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const read = (key: string) => String(fields.get(key) ?? '').trim()
    const title = read('title')
    const description = read('description')
    const skills = [...new Set(read('skills').split(/\r?\n/).map((skill) => skill.trim()).filter(Boolean))]
    if (!title || (section === 'projects' && !description) || (section === 'skillGroups' && !skills.length)) {
      setMessage('Fill in the required fields before saving.')
      return
    }
    const id = selected ?? crypto.randomUUID()
    const upsert = <T extends { id: string }>(entries: T[], entry: T) =>
      entries.some((item) => item.id === id) ? entries.map((item) => item.id === id ? entry : item) : [...entries, entry]

    let next: PortfolioContent
    if (section === 'projects') {
      const src = read('image')
      next = { ...data, projects: upsert(data.projects, {
        id, title, description, repositoryUrl: read('repository') || undefined, demoUrl: read('demo') || undefined,
        image: src ? { src, alt: read('alt') || title } : undefined,
      }) }
    } else if (section === 'skillGroups') {
      next = { ...data, skillGroups: upsert(data.skillGroups, { id, label: title, skills }) }
    } else {
      next = { ...data, research: upsert(data.research, { id, title, description: description || undefined, url: read('url') || undefined }) }
    }
    setSelected(id)
    updateContent(next, 'Entry saved.')
  }

  async function saveContent() {
    setSaving(true)
    const json = JSON.stringify(data, null, 2) + '\n'
    try {
      const picker = (window as Window & { showSaveFilePicker?: FilePicker }).showSaveFilePicker
      if (!picker) {
        const url = URL.createObjectURL(new Blob([json], { type: 'application/json' }))
        const link = document.createElement('a')
        link.href = url
        link.download = 'portfolio-content.json'
        link.click()
        setTimeout(() => URL.revokeObjectURL(url), 1000)
        setMessage('Downloaded. Replace src/data/portfolio-content.json with this file.')
        return
      }
      const target = file ?? await picker.call(window, { suggestedName: 'portfolio-content.json' })
      if (target.name !== 'portfolio-content.json') {
        setMessage('Choose the file named portfolio-content.json in src/data.')
        return
      }
      const writer = await target.createWritable()
      await writer.write(json)
      await writer.close()
      setFile(target)
      setMessage('File saved. Refresh View Profile to check your changes.')
    } catch (error) {
      if (!(error instanceof DOMException && error.name === 'AbortError')) setMessage('Could not save the file. Your changes are still in the editor.')
    } finally {
      setSaving(false)
    }
  }

  const resetForm = () => {
    setDeleteTarget(undefined)
    setSelected(undefined)
    setFormVersion((version) => version + 1)
  }

  function deleteEntry() {
    if (!selected || selected !== deleteTarget || !selectedName) return
    updateContent({
      ...data,
      [section]: data[section].filter((item) => item.id !== selected),
    }, `${selectedName} removed.`)
    resetForm()
  }
  const urlPattern = 'https?://.+'

  return (
    <div className="admin-layout" data-collapsed={collapsed} {...navigation}>
      <PixelFrameCorners />
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <button className="admin-toggle" type="button" aria-expanded={!collapsed} aria-controls="admin-navigation"
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} onClick={() => setCollapsed(!collapsed)}>
            <AdminSprite name={collapsed ? 'expand' : 'menu'} />
          </button>
          <h1 className="admin-sidebar-label">Portfolio<br />Admin</h1>
        </div>
        <AdminSprite className="admin-brand-divider" name="sidebarDivider" />
        <nav id="admin-navigation" aria-label="Content sections">
          {sections.map(({ key, label }) => (
            <button key={key} type="button" aria-label={label} aria-pressed={key === section}
              onClick={() => { setSection(key); resetForm() }}>
              <AdminSprite name={key} /><span className="admin-sidebar-label">{label}</span>
            </button>
          ))}
        </nav>
        <AdminSprite className="admin-castle" name="castle" />
        <AdminButton className="admin-sound-toggle" tone="cream" type="button" data-admin-sound-toggle
          aria-label="Admin interface sound" aria-pressed={soundEnabled}
          title={soundEnabled ? 'Mute admin sounds' : 'Enable admin sounds'}
          onClick={() => {
            const next = !soundEnabled
            setSoundEnabled(next)
            try { localStorage.setItem('portfolio-admin-sound', next ? 'on' : 'off') } catch { /* Browser storage is optional. */ }
          }}>
          <span className="admin-sound-icon" aria-hidden="true" />
          <span className="admin-sidebar-label">Sound {soundEnabled ? 'on' : 'off'}</span>
        </AdminButton>
        <a className="admin-profile" href="/" target="_blank" rel="noreferrer" aria-label="View Profile">
          <AdminSprite name={collapsed ? 'profileCompact' : 'profileButton'} />
        </a>
      </aside>
      <main className="admin-main">
        <AdminBackdrop />
        <div className="admin-workspace">
          <section className="admin-panel admin-journal" aria-labelledby="admin-section-title">
            <PixelFrameCorners inset />
            <header className="admin-toolbar">
              <AdminHeading id="admin-section-title">{active.label}</AdminHeading>
              <AdminButton tone="wood" type="button" onClick={resetForm}>+ New {active.singular}</AdminButton>
            </header>
            {data[section].length === 0 && (
              <div className="admin-empty">
                <AdminSprite name={section === 'projects' ? 'laptop' : section} />
                <p>No {active.label.toLowerCase()} yet.</p>
              </div>
            )}
            <ul className="admin-list">
              {data[section].map((item) => (
                <li key={item.id}>
                  <button type="button" aria-pressed={item.id === selected}
                    onClick={() => { setDeleteTarget(undefined); setSelected(item.id) }}>
                    <AdminSprite name={section === 'projects' ? 'laptop' : section} />{'title' in item ? item.title : item.label}
                  </button>
                </li>
              ))}
            </ul>
            <AdminSprite className="admin-forest" name="forest" />
          </section>
          <section className="admin-panel admin-editor" aria-labelledby="admin-form-title">
            <PixelFrameCorners inset />
            <header className="admin-editor-title">
              <AdminHeading id="admin-form-title">
                {selected ? 'Edit' : 'New'} {active.singular}
              </AdminHeading>
            </header>
            <form key={section + ':' + selected + ':' + formVersion} onSubmit={saveEntry}>
              <AdminField label={section === 'skillGroups' ? 'Group name' : 'Title'}>
                <input name="title" required defaultValue={project?.title ?? research?.title ?? group?.label} />
              </AdminField>
              {section === 'skillGroups' ? (
                <AdminField label="Skills (one per line)"><textarea name="skills" required rows={6} defaultValue={group?.skills.join('\n')} /></AdminField>
              ) : (
                <AdminField label="Description"><textarea name="description" required={section === 'projects'} rows={4}
                  defaultValue={project?.description ?? research?.description} /></AdminField>
              )}
              {section === 'projects' && (
                <>
                  <div className="admin-fields">
                    <AdminField label="Repository URL"><input name="repository" type="url" pattern={urlPattern} defaultValue={project?.repositoryUrl} /></AdminField>
                    <AdminField label="Demo URL"><input name="demo" type="url" pattern={urlPattern} defaultValue={project?.demoUrl} /></AdminField>
                  </div>
                  <div className="admin-cover">
                    <span>Cover image</span>
                    <details open={Boolean(project?.image)}>
                      <summary>
                        {project?.image ? <img src={project.image.src} alt={project.image.alt} /> :
                          <AdminSprite name="cover" />}
                        {project?.image ? 'Change image' : '+ Add image'}
                      </summary>
                      <AdminField label="Image URL"><input name="image" defaultValue={project?.image?.src} /></AdminField>
                      <AdminField label="Image description"><input name="alt" defaultValue={project?.image?.alt} /></AdminField>
                    </details>
                  </div>
                </>
              )}
              {section === 'research' && <AdminField label="Research URL"><input name="url" type="url" pattern={urlPattern} defaultValue={research?.url} /></AdminField>}
              <div className="admin-actions">
                {selectedName && (
                  <AdminButton className="admin-delete" tone="cream" type="button"
                    aria-expanded={deleteTarget === selected} onClick={() => setDeleteTarget(selected)}>
                    Delete
                  </AdminButton>
                )}
                <AdminButton tone="cream" type="submit">Save entry</AdminButton>
                <AdminButton type="button" disabled={saving} onClick={saveContent}>Save content</AdminButton>
              </div>
              {deleteTarget && deleteTarget === selected && (
                <div className="admin-delete-prompt" role="group" aria-label="Confirm deletion">
                  <p>Remove <strong>{selectedName}</strong> from the editor?</p>
                  <div className="admin-actions">
                    <AdminButton tone="cream" type="button" onClick={() => setDeleteTarget(undefined)}>Cancel</AdminButton>
                    <AdminButton className="admin-delete" tone="cream" type="button" onClick={deleteEntry}>Confirm delete</AdminButton>
                  </div>
                </div>
              )}
              <p className="admin-hint">Save entries, then save content to <code>src/data/portfolio-content.json</code>.</p>
              <p role="status">{message}</p>
            </form>
            <AdminSprite name="editorGroundLeft" />
            <AdminSprite name="editorGroundRight" />
          </section>
        </div>
      </main>
    </div>
  )
}
