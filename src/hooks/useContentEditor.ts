import { useState, useEffect, useCallback } from 'react';
import { ContentItem, ContentVersion } from '../types/content';
import { ContentService } from '../content/contentService';
import { FactCheckService, FactCheckReport } from '../content/factCheckService';
import { ContentIndexingService } from '../content/contentIndexingService';

export function useContentEditor(initialId?: string) {
  const [item, setItem] = useState<Partial<ContentItem>>({
    title: '',
    slug: '',
    subtitle: '',
    summary: '',
    content: '',
    contentType: 'article',
    status: 'draft',
    visibility: 'public',
    isPremium: false,
    featured: false,
    difficultyLevel: 'intermediario',
    tags: [],
    bibleReferences: [],
    sources: [],
    entities: []
  });

  const [versions, setVersions] = useState<ContentVersion[]>([]);
  const [factCheckReport, setFactCheckReport] = useState<FactCheckReport | null>(null);
  const [saving, setSaving] = useState<boolean>(false);
  const [qualityScore, setQualityScore] = useState<number>(0);

  useEffect(() => {
    if (initialId) {
      const existing = ContentService.getItemById(initialId);
      if (existing) {
        setItem(existing);
        setVersions(ContentService.getVersions(initialId));
        setQualityScore(existing.qualityScore || ContentService.calculateQualityScore(existing));
      }
    }
  }, [initialId]);

  // Recalcular score sempre que campos-chave mudarem
  useEffect(() => {
    setQualityScore(ContentService.calculateQualityScore(item));
  }, [item.title, item.content, item.summary, item.bibleReferences, item.sources, item.factCheckStatus]);

  const updateField = (field: keyof ContentItem, value: any) => {
    setItem(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const saveItem = useCallback(async (editorName: string = 'Editor') => {
    setSaving(true);
    try {
      if (item.id) {
        const updated = ContentService.updateItem(item.id, item, editorName);
        if (updated) {
          setItem(updated);
          setVersions(ContentService.getVersions(updated.id));
          if (updated.status === 'published') {
            ContentIndexingService.indexContent(updated);
          } else {
            ContentIndexingService.removeFromIndex(updated.id);
          }
          return updated;
        }
      } else {
        const created = ContentService.createItem(item, editorName);
        setItem(created);
        setVersions(ContentService.getVersions(created.id));
        if (created.status === 'published') {
          ContentIndexingService.indexContent(created);
        }
        return created;
      }
    } finally {
      setSaving(false);
    }
    return null;
  }, [item]);

  const runFactCheck = useCallback(() => {
    if (item) {
      const report = FactCheckService.runFactCheck(item as ContentItem);
      setFactCheckReport(report);
      setItem(prev => ({
        ...prev,
        factCheckStatus: report.overallStatus
      }));
      return report;
    }
    return null;
  }, [item]);

  const restoreVersion = (version: ContentVersion) => {
    setItem(prev => ({
      ...prev,
      title: version.title,
      subtitle: version.subtitle || '',
      summary: version.summary || '',
      content: version.content
    }));
  };

  return {
    item,
    versions,
    saving,
    qualityScore,
    factCheckReport,
    updateField,
    saveItem,
    runFactCheck,
    restoreVersion,
    setItem
  };
}
