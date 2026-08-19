import { getSupabase } from './supabaseClient';
import { FavoriteItem } from '../types';
import { LocalStorageService } from './storage';

export const favoriteService = {
  async getFavorites(userId?: string): Promise<FavoriteItem[]> {
    const client = getSupabase();
    if (!client || !userId || userId === 'local-demo-user') {
      return LocalStorageService.getFavorites();
    }

    try {
      const { data, error } = await client
        .from('favorites')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (error || !data) {
        return LocalStorageService.getFavorites();
      }

      const items: FavoriteItem[] = data.map((d: any) => ({
        id: d.id,
        type: d.item_type,
        title: d.title,
        subtitle: d.subtitle,
        snippet: d.snippet || '',
        reference: d.reference,
        data: d.metadata || {},
        createdAt: d.created_at,
      }));

      // Cache locally
      LocalStorageService.saveFavorites(items);
      return items;
    } catch {
      return LocalStorageService.getFavorites();
    }
  },

  async addFavorite(
    item: Omit<FavoriteItem, 'id' | 'createdAt'>,
    userId?: string
  ): Promise<FavoriteItem> {
    const client = getSupabase();
    const localAdded = LocalStorageService.toggleFavorite(item);
    const localList = LocalStorageService.getFavorites();
    const created = localList[0] || {
      id: `fav-${Date.now()}`,
      ...item,
      createdAt: new Date().toISOString(),
    };

    if (!client || !userId || userId === 'local-demo-user') {
      return created;
    }

    try {
      const { data, error } = await client
        .from('favorites')
        .insert({
          user_id: userId,
          item_type: item.type,
          item_id: item.data?.reference || item.reference || item.title,
          reference: item.reference,
          title: item.title,
          subtitle: item.subtitle,
          snippet: item.snippet,
          metadata: item.data || {},
        })
        .select()
        .single();

      if (!error && data) {
        return {
          id: data.id,
          type: data.item_type,
          title: data.title,
          subtitle: data.subtitle,
          snippet: data.snippet,
          reference: data.reference,
          data: data.metadata,
          createdAt: data.created_at,
        };
      }
    } catch (e) {
      console.warn('Erro ao salvar favorito no Supabase:', e);
    }

    return created;
  },

  async removeFavorite(id: string, userId?: string): Promise<void> {
    const client = getSupabase();
    const current = LocalStorageService.getFavorites();
    LocalStorageService.saveFavorites(current.filter((f) => f.id !== id));

    if (!client || !userId || userId === 'local-demo-user') {
      return;
    }

    try {
      await client.from('favorites').delete().eq('id', id).eq('user_id', userId);
    } catch (e) {
      console.warn('Erro ao remover favorito no Supabase:', e);
    }
  },
};
