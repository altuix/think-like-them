import React, { useEffect, useCallback } from 'react'
import {
  useFocusable,
  FocusContext
} from '@noriginmedia/norigin-spatial-navigation'
import { ActionButton } from './ActionButton'
import { ContentRow } from '../Content/ContentRow'
import styles from './DetailPage.module.css'

export function DetailPage({
  asset,
  relatedAssets,
  onBack,
  onAssetPress,
  focusKey: focusKeyParam
}) {
  const { ref, focusKey, setFocus } = useFocusable({
    focusKey: focusKeyParam,
    isFocusBoundary: true,
    focusBoundaryDirections: ['left']
  })

  // Focus the first action button when detail page mounts
  useEffect(() => {
    setTimeout(() => {
      setFocus('PLAY_BUTTON')
    }, 100)
  }, [setFocus])

  // Handle back navigation via keyboard
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Backspace' || event.key === 'Escape') {
        event.preventDefault()
        event.stopPropagation()
        onBack()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onBack])

  const handleRelatedAssetFocus = useCallback(() => {
    // Could add scroll behavior here if needed
  }, [])

  const handleRelatedAssetPress = useCallback((newAsset) => {
    if (onAssetPress) {
      onAssetPress(newAsset)
    }
  }, [onAssetPress])

  return (
    <FocusContext.Provider value={focusKey}>
      <div ref={ref} className={styles.container}>
        {/* Background Hero */}
        <div
          className={styles.backdrop}
          style={{ backgroundColor: asset.color }}
        >
          <div className={styles.gradient} />
        </div>

        {/* Content Overlay */}
        <div className={styles.content}>
          {/* Info Section */}
          <div className={styles.infoSection}>
            <h1 className={styles.title}>{asset.title}</h1>
            <div className={styles.meta}>
              <span className={styles.year}>{asset.year}</span>
              <span className={styles.rating}>{asset.rating}</span>
              <span className={styles.duration}>{asset.duration}</span>
              <span className={styles.genre}>{asset.genre}</span>
            </div>
            <p className={styles.description}>{asset.description}</p>

            {/* Action Buttons */}
            <div className={styles.actions}>
              <ActionButton
                focusKey="PLAY_BUTTON"
                label="Play"
                primary
              />
              <ActionButton
                focusKey="ADD_LIST_BUTTON"
                label="Add to List"
              />
              <ActionButton
                focusKey="MORE_INFO_BUTTON"
                label="More Info"
              />
            </div>
          </div>

          {/* Back hint */}
          <div className={styles.backHint}>
            Press <span className={styles.key}>Backspace</span> to go back
          </div>

          {/* Related Content */}
          {relatedAssets && relatedAssets.length > 0 && (
            <div className={styles.relatedSection}>
              <ContentRow
                title="Related"
                assets={relatedAssets}
                assetType="vertical"
                onAssetPress={handleRelatedAssetPress}
                onFocus={handleRelatedAssetFocus}
              />
            </div>
          )}
        </div>
      </div>
    </FocusContext.Provider>
  )
}
