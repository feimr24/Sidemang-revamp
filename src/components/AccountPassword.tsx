'use client'

import { Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'

export function AccountPassword({ name, label, minLength }: { name: string; label: string; minLength?: number }) {
  const [visible, setVisible] = useState(false)
  const Icon = visible ? EyeOff : Eye

  return (
    <div className="account-password">
      <input
        id={name}
        name={name}
        type={visible ? 'text' : 'password'}
        autoComplete="new-password"
        autoCapitalize="off"
        spellCheck={false}
        minLength={minLength}
        required
      />
      <button
        type="button"
        aria-label={`${visible ? 'Sembunyikan' : 'Tampilkan'} ${label.toLowerCase()}`}
        aria-controls={name}
        onClick={() => setVisible((previous) => !previous)}
      >
        <Icon aria-hidden="true" />
      </button>
    </div>
  )
}
