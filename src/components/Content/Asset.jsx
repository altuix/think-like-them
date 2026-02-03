import React from 'react'
import { useFocusable } from '@noriginmedia/norigin-spatial-navigation'
import styles from './Asset.module.css'

export function Asset({ asset, type = 'vertical', onEnterPress, onFocus, focusKey: focusKeyParam }) {
  const { ref, focused, focusKey } = useFocusable({
    focusKey: focusKeyParam,
    onEnterPress: () => onEnterPress && onEnterPress(asset, focusKey),
    onFocus,
    extraProps: { asset }
  })

  if (type === 'horizontal') {
    return (
      <div
        ref={ref}
        className={`${styles.horizontalWrapper} ${focused ? styles.focused : ''}`}
      >
        <div
          className={styles.horizontalThumbnail}
          style={{ backgroundColor: asset.color }}
        />
        <div className={styles.horizontalInfo}>
          <div className={styles.horizontalTitle}>{asset.title}</div>
          <div className={styles.horizontalMeta}>
            {asset.year} | {asset.rating} | {asset.duration}
          </div>
          <div className={styles.horizontalDescription}>
            {asset.description?.substring(0, 80)}...
          </div>
        </div>
      </div>
    )
  }

  // Vertical (poster) type
  return (
    <div ref={ref} className={styles.verticalWrapper}>
      <div
        className={`${styles.verticalPoster} ${focused ? styles.focused : ''}`}
        style={{ backgroundColor: asset.color }}
      >
        <div className={styles.verticalOverlay}>
          <div className={styles.verticalRating}>{asset.rating}</div>
        </div>
      </div>
      <div className={styles.verticalTitle}>{asset.title}</div>
      <div className={styles.verticalMeta}>{asset.year} • {asset.genre}</div>
    </div>
  )
}
