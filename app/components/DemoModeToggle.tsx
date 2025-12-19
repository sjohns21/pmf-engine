'use client'

import { useState } from 'react'
import { Toggle } from './Toggle'

export function DemoModeToggle({ onToggle }: { onToggle: (enabled: boolean) => void }) {
    const [enabled, setEnabled] = useState(false)

    const handleToggle = (checked: boolean) => {
        setEnabled(checked)
        onToggle(checked)
    }

    return (
        <div className="flex items-center space-x-2 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
            <Toggle checked={enabled} onCheckedChange={handleToggle} />
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Demo Mode
            </label>
            <span className="text-xs text-gray-500 dark:text-gray-400">
                (Use prefilled demo data)
            </span>
        </div>
    )
}

