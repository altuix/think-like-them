import React, { useRef, useCallback } from 'react'
import {
  FocusContext,
  useFocusable
} from '@noriginmedia/norigin-spatial-navigation'
import { Asset } from './Asset'
import styles from './ContentRow.module.css'

export function ContentRow({
  title: rowTitle,
  assets,
  assetType = 'vertical',
  onAssetPress,
  onFocus
}) {
  const { ref, focusKey } = useFocusable({
    onFocus
  })

  const scrollingRef = useRef(null)

  const onAssetFocus = useCallback(
    ({ x }) => {
      if (scrollingRef.current) {
        scrollingRef.current.scrollLeft = x
        scrollingRef.current.style.scrollBehavior = 'smooth'
      }
    },
    [scrollingRef]
  )

  return (
    <FocusContext.Provider value={focusKey}>
      <div ref={ref} className={styles.wrapper}>
        <div className={styles.title}>{rowTitle}</div>
        <div ref={scrollingRef} className={styles.scrollingWrapper}>
          <div className={styles.scrollingContent}>
            {assets.map((asset) => (
              <Asset
                key={asset.id}
                focusKey={`ASSET-${rowTitle}-${asset.id}`}
                asset={asset}
                type={assetType}
                onEnterPress={onAssetPress}
                onFocus={onAssetFocus}
              />
            ))}
          </div>
        </div>
      </div>
    </FocusContext.Provider>
  )
}
