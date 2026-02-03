import React, { useEffect, useRef } from 'react'
import {
  useFocusable,
  init,
  FocusContext
} from '@noriginmedia/norigin-spatial-navigation'
import { MenuItem } from './MenuItem'
import styles from './Menu.module.css'

init({
  debug: false,
  visualDebug: false
})

export function Menu({ focusKey: focusKeyParam, items, autoFocus = true }) {
  const {
    ref,
    focusSelf,
    hasFocusedChild,
    focusKey
  } = useFocusable({
    focusable: true,
    saveLastFocusedChild: false,
    trackChildren: true,
    autoRestoreFocus: true,
    isFocusBoundary: false,
    focusKey: focusKeyParam,
    preferredChildFocusKey: undefined,
    onEnterPress: () => {},
    onEnterRelease: () => {},
    onArrowPress: () => true,
    onFocus: () => {},
    onBlur: () => {}
  })

  const hasInitialized = useRef(false)

  useEffect(() => {
    if (autoFocus && !hasInitialized.current) {
      hasInitialized.current = true
      focusSelf()
    }
  }, [focusSelf, autoFocus])

  return (
    <FocusContext.Provider value={focusKey}>
      <div
        ref={ref}
        className={`${styles.wrapper} ${hasFocusedChild ? styles.focused : ''}`}
      >
        <h1 className={styles.logo}>TV App</h1>
        {items.map((item) => (
          <MenuItem key={item} label={item} />
        ))}
      </div>
    </FocusContext.Provider>
  )
}
