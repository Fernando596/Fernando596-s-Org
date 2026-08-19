import { useState, useEffect, useCallback } from 'react';
import { ContentItem, ContentCategory, ContentTag, ContentFilterParams } from '../types/content';
import { ContentService } from '../content/contentService';

export function useContent(initialParams?: ContentFilterParams) {
  const [items, setItems] = useState<ContentItem[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [categories, setCategories] = useState<ContentCategory[]>([]);
  const [tags, setTags] = useState<ContentTag[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [params, setParams] = useState<ContentFilterParams>(initialParams || {});
  const [stats, setStats] = useState(ContentService.getCMSStats());

  const refreshContent = useCallback(() => {
    setLoading(true);
    try {
      const res = ContentService.getItems(params);
      setItems(res.items);
      setTotal(res.total);
      setCategories(ContentService.getCategories());
      setTags(ContentService.getTags());
      setStats(ContentService.getCMSStats());
    } finally {
      setLoading(false);
    }
  }, [params]);

  useEffect(() => {
    refreshContent();
  }, [refreshContent]);

  const updateFilters = (newParams: Partial<ContentFilterParams>) => {
    setParams(prev => ({ ...prev, ...newParams, page: 1 }));
  };

  const setPage = (page: number) => {
    setParams(prev => ({ ...prev, page }));
  };

  return {
    items,
    total,
    categories,
    tags,
    loading,
    params,
    stats,
    updateFilters,
    setPage,
    refreshContent
  };
}
