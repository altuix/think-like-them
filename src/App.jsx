import React, { useState, useCallback, useRef, useEffect } from "react";
import { SpatialNavigation } from "@noriginmedia/norigin-spatial-navigation";
import { Menu } from "./components/Menu";
import { Content } from "./components/Content";
import { DetailPage } from "./components/DetailPage";
import styles from "./App.module.css";

const menuItems = [
  "Home",
  "Movies",
  "TV Shows",
  "Sports",
  "Music",
  "News",
  "Kids",
  "Lifestyle",
  "Entertainment",
  "More",
];

const assets = [
  {
    id: "asset-1",
    title: "The Grand Adventure",
    description: "An epic journey across uncharted territories, following a group of explorers as they discover ancient secrets and face incredible challenges.",
    year: 2024,
    rating: "PG-13",
    duration: "2h 15m",
    genre: "Adventure",
    color: "#714ADD",
  },
  {
    id: "asset-2",
    title: "Midnight Mystery",
    description: "A detective thriller that keeps you on the edge of your seat. Follow Detective Sarah as she unravels a complex web of lies and deceit.",
    year: 2023,
    rating: "R",
    duration: "1h 58m",
    genre: "Thriller",
    color: "#AB8DFF",
  },
  {
    id: "asset-3",
    title: "Space Odyssey",
    description: "Humanity's first mission to the distant stars. A crew of astronauts must overcome impossible odds to save Earth from extinction.",
    year: 2024,
    rating: "PG-13",
    duration: "2h 32m",
    genre: "Sci-Fi",
    color: "#512EB0",
  },
  {
    id: "asset-4",
    title: "Love in Paris",
    description: "A heartwarming romantic comedy about two strangers who meet by chance in the City of Love and discover that fate has bigger plans.",
    year: 2023,
    rating: "PG",
    duration: "1h 45m",
    genre: "Romance",
    color: "#714ADD",
  },
  {
    id: "asset-5",
    title: "The Last Stand",
    description: "Action-packed blockbuster featuring intense battles and heroic sacrifices. One soldier's mission to protect what matters most.",
    year: 2024,
    rating: "R",
    duration: "2h 08m",
    genre: "Action",
    color: "#AB8DFF",
  },
  {
    id: "asset-6",
    title: "Haunted Manor",
    description: "A terrifying horror experience that will make you question what's real. The old mansion holds secrets better left undiscovered.",
    year: 2023,
    rating: "R",
    duration: "1h 52m",
    genre: "Horror",
    color: "#512EB0",
  },
  {
    id: "asset-7",
    title: "Comedy Central",
    description: "A hilarious comedy that follows a group of friends through their misadventures. Laugh out loud moments guaranteed.",
    year: 2024,
    rating: "PG-13",
    duration: "1h 38m",
    genre: "Comedy",
    color: "#714ADD",
  },
  {
    id: "asset-8",
    title: "Nature's Call",
    description: "A breathtaking documentary exploring the world's most remote and beautiful locations. Witness nature like never before.",
    year: 2024,
    rating: "G",
    duration: "1h 30m",
    genre: "Documentary",
    color: "#AB8DFF",
  },
  {
    id: "asset-9",
    title: "Future World",
    description: "Set in 2150, this sci-fi epic explores what humanity might become. Technology, society, and human nature collide.",
    year: 2023,
    rating: "PG-13",
    duration: "2h 20m",
    genre: "Sci-Fi",
    color: "#512EB0",
  },
];

const rows = [
  { title: "Recommended", assets, assetType: "horizontal" },
  { title: "Movies", assets, assetType: "vertical" },
  { title: "Series", assets, assetType: "vertical" },
  { title: "TV Channels", assets, assetType: "horizontal" },
  { title: "Sport", assets, assetType: "vertical" },
];

// Page types
const PAGES = {
  HOME: "HOME",
  DETAIL: "DETAIL",
};

function App() {
  const containerRef = useRef(null);
  const lastFocusedKey = useRef(null);
  const isFirstMount = useRef(true);

  // Navigation state
  const [currentPage, setCurrentPage] = useState(PAGES.HOME);
  const [selectedAsset, setSelectedAsset] = useState(null);

  // Navigate to detail page
  const handleAssetPress = useCallback((asset, focusKey) => {
    // Save the current focus key before navigating
    if (focusKey) {
      lastFocusedKey.current = focusKey;
    } else {
      lastFocusedKey.current = SpatialNavigation.getCurrentFocusKey();
    }
    setSelectedAsset(asset);
    setCurrentPage(PAGES.DETAIL);
  }, []);

  // Navigate back to home
  const handleBack = useCallback(() => {
    const savedFocusKey = lastFocusedKey.current;
    setCurrentPage(PAGES.HOME);

    // Restore focus to last focused asset after page transition
    setTimeout(() => {
      if (savedFocusKey) {
        SpatialNavigation.setFocus(savedFocusKey);
      } else {
        SpatialNavigation.setFocus("CONTENT");
      }
    }, 100);
  }, []);

  // Get related assets for detail page (exclude current asset)
  const getRelatedAssets = useCallback((currentAsset) => {
    return assets.filter((a) => a.id !== currentAsset?.id).slice(0, 6);
  }, []);

  // Track first mount
  useEffect(() => {
    isFirstMount.current = false;
  }, []);

  return (
    <div ref={containerRef} className={styles.container}>
      {currentPage === PAGES.HOME && (
        <>
          <Menu focusKey="MENU" items={menuItems} autoFocus={isFirstMount.current} />
          <Content
            rows={rows}
            focusKey="CONTENT"
            onAssetPress={handleAssetPress}
          />
        </>
      )}

      {currentPage === PAGES.DETAIL && selectedAsset && (
        <DetailPage
          focusKey="DETAIL_PAGE"
          asset={selectedAsset}
          relatedAssets={getRelatedAssets(selectedAsset)}
          onBack={handleBack}
          onAssetPress={handleAssetPress}
        />
      )}
    </div>
  );
}

export default App;
