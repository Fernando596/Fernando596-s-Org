import { useState, useCallback } from 'react';
import { ContentItem, ContentStatus, ContentEditorialComment } from '../types/content';
import { ContentService } from '../content/contentService';
import { ContentIndexingService } from '../content/contentIndexingService';

export function useContentReview(contentId?: string) {
  const [comments, setComments] = useState<ContentEditorialComment[]>(
    contentId ? ContentService.getComments(contentId) : []
  );

  const refreshComments = useCallback(() => {
    if (contentId) {
      setComments(ContentService.getComments(contentId));
    }
  }, [contentId]);

  const addComment = (commentText: string, authorName: string = 'Revisor', severity: 'info' | 'minor' | 'major' | 'critical' = 'info') => {
    if (!contentId) return null;
    const newComment = ContentService.addComment(contentId, commentText, authorName, severity);
    refreshComments();
    return newComment;
  };

  const resolveComment = (commentId: string, resolvedByName: string = 'Editor') => {
    const success = ContentService.resolveComment(commentId, resolvedByName);
    if (success) {
      refreshComments();
    }
    return success;
  };

  const changeStatus = (newStatus: ContentStatus, reviewerName: string = 'Revisor'): ContentItem | null => {
    if (!contentId) return null;
    const updated = ContentService.updateItem(contentId, { status: newStatus }, reviewerName);
    if (updated) {
      if (newStatus === 'published') {
        ContentIndexingService.indexContent(updated);
      } else if (newStatus === 'archived' || newStatus === 'rejected') {
        ContentIndexingService.removeFromIndex(contentId);
      }
    }
    return updated;
  };

  return {
    comments,
    addComment,
    resolveComment,
    changeStatus,
    refreshComments
  };
}
