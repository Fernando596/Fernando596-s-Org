import { useState, useEffect, useCallback } from 'react';
import { FavoriteItem } from '../types';
import { favoriteService } from '../services/favoriteService';

export function useFavorites(userId?: string) {
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const refreshFavorites = useCallback(async () => {
    setLoading(true);
    const data = await favoriteService.getFavorites(userId);
    setFavorites(data);
    setLoading(false);
  }, [userId]);

  useEffect(() => {
    refreshFavorites();
  }, [refreshFavorites]);

  const addFavorite = useCallback(
    async (item: Omit<FavoriteItem, 'id' | 'createdAt'>) => {
      const created = await favoriteService.addFavorite(item, userId);
      setFavorites((prev) => [created, ...prev.filter((f) => f.id !== created.id)]);
      return created;
    },
    [userId]
  );

  const removeFavorite = useCallback(
    async (id: string) => {
      await favoriteService.removeFavorite(id, userId);
      setFavorites((prev) => prev.filter((f) => f.id !== id));
    },
    [userId]
  );

  const isFavorite = useCallback(
    (referenceOrTitle: string) => {
      return favorites.some(
        (f) => f.reference === referenceOrTitle || f.title === referenceOrTitle || f.data?.reference === referenceOrTitle
      );
    },
    [favorites]
  );

  return {
    favorites,
    loading,
    refreshFavorites,
    addFavorite,
    removeFavorite,
    isFavorite,
  };
}
