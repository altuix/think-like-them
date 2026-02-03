import React from 'react'
import { useFocusable } from '@noriginmedia/norigin-spatial-navigation'
import styles from './ActionButton.module.css'

export function ActionButton({ focusKey, label, primary, onPress }) {
  const { ref, focused } = useFocusable({
    focusKey,
    onEnterPress: onPress
  })

  return (
    <button
      ref={ref}
      className={`
        ${styles.button}
        ${primary ? styles.primary : styles.secondary}
        ${focused ? styles.focused : ''}
      `}
    >
      <span className={styles.label}>{label}</span>
    </button>
  )
}
