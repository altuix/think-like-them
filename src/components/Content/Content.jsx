import React, { useState, useCallback } from 'react'
import {
  init,
  useFocusable,
  FocusContext
} from '@noriginmedia/norigin-spatial-navigation'
import { ContentRow } from './ContentRow'
import styles from './Content.module.css'

init({
  debug: false,
  visualDebug: false
})

export function Content({ rows, focusKey: focusKeyParam, onAssetPress: onAssetPressExternal }) {
  const { ref, focusKey } = useFocusable({
    focusKey: focusKeyParam
  })

  const [selectedAsset, setSelectedAsset] = useState(null)

  const onAssetPress = useCallback((asset, focusKey) => {
    setSelectedAsset(asset)
    if (onAssetPressExternal) {
      onAssetPressExternal(asset, focusKey)
    }
  }, [onAssetPressExternal])

  const onRowFocus = useCallback(
    ({ y }) => {
      if (ref.current) {
        ref.current.scrollTop = y
        ref.current.style.scrollBehavior = 'smooth'
      }
    },
    [ref]
  )

  return (
    <FocusContext.Provider value={focusKey}>
      <div className={styles.wrapper}>
        <div className={styles.title}>TV Navigation App</div>
        <div className={styles.selectedWrapper}>
          <div
            className={styles.selectedBox}
            style={{ backgroundColor: selectedAsset ? selectedAsset.color : '#565b6b' }}
          />
          <div className={styles.selectedTitle}>
            {selectedAsset
              ? selectedAsset.title
              : 'Press "Enter" to select an asset'}
          </div>
        </div>
        <div ref={ref} className={styles.scrollingRows}>
          <div>
            {rows.map(({ title, assets, assetType }) => (
              <ContentRow
                assets={assets}
                key={title}
                title={title}
                assetType={assetType}
                onAssetPress={onAssetPress}
                onFocus={onRowFocus}
              />
            ))}
          </div>
        </div>
      </div>
    </FocusContext.Provider>
  )
}
