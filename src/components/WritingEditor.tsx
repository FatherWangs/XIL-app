import { EditorContent, useEditor } from '@tiptap/react'
import { Markdown } from '@tiptap/markdown'
import StarterKit from '@tiptap/starter-kit'

interface WritingEditorProps {
  initialMarkdown: string
  onChange: (markdown: string) => void
}

export function WritingEditor({ initialMarkdown, onChange }: WritingEditorProps) {
  const editor = useEditor({
    extensions: [StarterKit, Markdown],
    content: initialMarkdown,
    contentType: 'markdown',
    editorProps: {
      attributes: {
        'aria-label': 'Manuscript editor',
        class: 'writing-editor',
        spellcheck: 'true',
      },
    },
    onUpdate: ({ editor: updatedEditor }) => {
      onChange(updatedEditor.getMarkdown())
    },
  })

  if (!editor) {
    return <p className="muted">Preparing editor…</p>
  }

  return (
    <>
      <div className="format-bar" role="toolbar" aria-label="Text formatting">
        <button
          className={editor.isActive('paragraph') ? 'active' : ''}
          type="button"
          onClick={() => editor.chain().focus().setParagraph().run()}
        >
          Normal text
        </button>
        <button
          className={editor.isActive('heading', { level: 2 }) ? 'active' : ''}
          type="button"
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        >
          Heading
        </button>
        <button
          className={editor.isActive('bold') ? 'active' : ''}
          type="button"
          aria-pressed={editor.isActive('bold')}
          onClick={() => editor.chain().focus().toggleBold().run()}
        >
          Bold
        </button>
        <button
          className={editor.isActive('italic') ? 'active' : ''}
          type="button"
          aria-pressed={editor.isActive('italic')}
          onClick={() => editor.chain().focus().toggleItalic().run()}
        >
          Italic
        </button>
        <button type="button" onClick={() => editor.chain().focus().setHorizontalRule().run()}>
          Scene break
        </button>
      </div>
      <EditorContent editor={editor} />
    </>
  )
}
