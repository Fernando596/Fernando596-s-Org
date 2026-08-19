import { useAuth } from './useAuth';

export function useContentPermissions() {
  const { user } = useAuth();
  const role = user?.role || 'user';

  const isSuperAdmin = role === 'super_admin';
  const isAdmin = role === 'admin' || isSuperAdmin;
  const isEditor = role === 'editor' || isAdmin;
  const isReviewer = role === 'reviewer' || isAdmin;
  const isContentCreator = role === 'content_creator' || isEditor;

  const canAccessCMS = isAdmin || isEditor || isReviewer || isContentCreator;
  const canCreate = isContentCreator;
  const canEdit = isEditor || isContentCreator;
  const canReview = isReviewer;
  const canApprove = isReviewer || isAdmin;
  const canPublish = isEditor || isAdmin;
  const canArchive = isEditor || isAdmin;
  const canHardDelete = isSuperAdmin;
  const canManageCategories = isAdmin;
  const canManageJobs = isAdmin;

  return {
    role,
    canAccessCMS,
    canCreate,
    canEdit,
    canReview,
    canApprove,
    canPublish,
    canArchive,
    canHardDelete,
    canManageCategories,
    canManageJobs
  };
}
