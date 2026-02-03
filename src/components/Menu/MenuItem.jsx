import React from 'react'
import { useFocusable } from '@noriginmedia/norigin-spatial-navigation'
import styles from './MenuItem.module.css'

export function MenuItem({ label }) {
  const { ref, focused } = useFocusable()

  return (
    <div
      ref={ref}
      className={`${styles.item} ${focused ? styles.focused : ''}`}
    >
      {label}
    </div>
  )
}
