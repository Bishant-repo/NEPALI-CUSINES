import { createContext, useContext, useEffect, useState } from 'react';

const FAVORITES_KEY = 'nfe_favorite_dishes_v1';
const CHECKLIST_KEY = 'nfe_recipe_checklist_v1';
const QUIZ_BEST_KEY = 'nfe_quiz_best_v1';

const PreferencesContext = createContext(null);

function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function PreferencesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => readStorage(FAVORITES_KEY, ['dal-bhat-tarkari', 'yomari']));
  const [checkedIngredients, setCheckedIngredients] = useState(() => readStorage(CHECKLIST_KEY, {}));
  const [bestQuizScore, setBestQuizScore] = useState(() => readStorage(QUIZ_BEST_KEY, null));

  useEffect(() => {
    try {
      window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    } catch {
      // ignore storage quota errors
    }
  }, [favorites]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CHECKLIST_KEY, JSON.stringify(checkedIngredients));
    } catch {
      // ignore
    }
  }, [checkedIngredients]);

  useEffect(() => {
    if (bestQuizScore !== null) {
      try {
        window.localStorage.setItem(QUIZ_BEST_KEY, JSON.stringify(bestQuizScore));
      } catch {
        // ignore
      }
    }
  }, [bestQuizScore]);

  const toggleFavorite = (slug) => {
    setFavorites((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  };

  const isFavorite = (slug) => favorites.includes(slug);

  const toggleIngredientCheck = (dishSlug, index) => {
    const key = `${dishSlug}:${index}`;
    setCheckedIngredients((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const isIngredientChecked = (dishSlug, index) => Boolean(checkedIngredients[`${dishSlug}:${index}`]);

  const clearDishChecklist = (dishSlug) => {
    setCheckedIngredients((prev) => {
      const next = { ...prev };
      Object.keys(next).forEach((k) => {
        if (k.startsWith(`${dishSlug}:`)) delete next[k];
      });
      return next;
    });
  };

  const recordQuizScore = (score, total) => {
    setBestQuizScore((prev) => {
      if (!prev || score >= prev.score) {
        return { score, total, date: new Date().toISOString().slice(0, 10) };
      }
      return prev;
    });
  };

  return (
    <PreferencesContext.Provider
      value={{
        favorites,
        toggleFavorite,
        isFavorite,
        toggleIngredientCheck,
        isIngredientChecked,
        clearDishChecklist,
        bestQuizScore,
        recordQuizScore,
      }}
    >
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  const ctx = useContext(PreferencesContext);
  if (!ctx) throw new Error('usePreferences must be used within PreferencesProvider');
  return ctx;
}
