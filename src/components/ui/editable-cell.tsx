import React, { useState, useRef, useEffect } from "react"
import { cn } from "@/lib/utils"

interface EditableCellProps {
  value: string
  onSave: (value: string) => void
  className?: string
  multiline?: boolean
  placeholder?: string
}

export function EditableCell({ value, onSave, className, multiline = false, placeholder = "点击编辑" }: EditableCellProps) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(value)
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null)

  useEffect(() => {
    setDraft(value)
  }, [value])

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus()
      inputRef.current.select()
    }
  }, [editing])

  const handleSave = () => {
    setEditing(false)
    if (draft !== value) {
      onSave(draft)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSave()
    }
    if (e.key === "Escape") {
      setDraft(value)
      setEditing(false)
    }
  }

  if (editing) {
    const sharedProps = {
      value: draft,
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setDraft(e.target.value),
      onBlur: handleSave,
      onKeyDown: handleKeyDown,
      className: cn(
        "w-full rounded border border-primary/30 bg-card px-2 py-1 text-sm text-foreground outline-none ring-1 ring-primary/20 focus:ring-primary/40",
        className
      ),
    }

    if (multiline) {
      return <textarea ref={inputRef as React.RefObject<HTMLTextAreaElement>} rows={3} {...sharedProps} />
    }
    return <input ref={inputRef as React.RefObject<HTMLInputElement>} type="text" {...sharedProps} />
  }

  return (
    <div
      className={cn("editable-cell min-h-[28px] text-sm", !value && "text-muted-foreground italic", className)}
      onClick={() => setEditing(true)}
      title="点击编辑"
    >
      {value || placeholder}
    </div>
  )
}
