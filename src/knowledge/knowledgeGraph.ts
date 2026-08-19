// /src/knowledge/knowledgeGraph.ts
// Knowledge Graph: Relational connections, entity graph traversals, and multi-hop lookups

import { KnowledgeRelationship } from './types';
import { SEED_RELATIONSHIPS, SEED_CHARACTERS, SEED_PLACES, SEED_PERIODS, SEED_FESTIVALS } from './seedData';

export interface GraphNode {
  id: string;
  type: string;
  label: string;
  subtitle?: string;
}

export interface GraphEdge {
  id: string;
  source: string;
  target: string;
  relationship: string;
  description?: string;
}

export interface EntityGraphView {
  rootNode: GraphNode;
  connectedNodes: GraphNode[];
  edges: GraphEdge[];
}

export class KnowledgeGraphService {
  private static relationships: KnowledgeRelationship[] = [...SEED_RELATIONSHIPS];

  /**
   * Get all connected entities for a specific entity ID
   */
  public static getEntityGraph(entityId: string, entityType: string = 'character'): EntityGraphView {
    const directEdges = this.relationships.filter(
      (r) =>
        (r.source_entity_id === entityId && r.source_entity_type === entityType) ||
        (r.target_entity_id === entityId && r.target_entity_type === entityType)
    );

    const connectedNodeIds = new Set<string>();
    directEdges.forEach((e) => {
      if (e.source_entity_id !== entityId) connectedNodeIds.add(e.source_entity_id);
      if (e.target_entity_id !== entityId) connectedNodeIds.add(e.target_entity_id);
    });

    const rootLabel = this.resolveEntityLabel(entityId, entityType);
    const rootNode: GraphNode = {
      id: entityId,
      type: entityType,
      label: rootLabel,
    };

    const connectedNodes: GraphNode[] = Array.from(connectedNodeIds).map((id) => {
      const type = this.resolveEntityType(id);
      return {
        id,
        type,
        label: this.resolveEntityLabel(id, type),
      };
    });

    const edges: GraphEdge[] = directEdges.map((e) => ({
      id: e.id,
      source: e.source_entity_id,
      target: e.target_entity_id,
      relationship: e.relationship,
      description: e.description,
    }));

    return {
      rootNode,
      connectedNodes,
      edges,
    };
  }

  /**
   * Resolve friendly label for an entity ID
   */
  public static resolveEntityLabel(id: string, type: string): string {
    if (type === 'character' || id.startsWith('char-')) {
      const char = SEED_CHARACTERS.find((c) => c.id === id);
      if (char) return char.name;
    }
    if (type === 'place' || id.startsWith('place-')) {
      const place = SEED_PLACES.find((p) => p.id === id);
      if (place) return place.name;
    }
    if (type === 'period' || id.startsWith('per-')) {
      const period = SEED_PERIODS.find((p) => p.id === id);
      if (period) return period.name;
    }
    if (type === 'festival' || id.startsWith('fest-')) {
      const fest = SEED_FESTIVALS.find((f) => f.id === id);
      if (fest) return fest.name;
    }
    return id;
  }

  /**
   * Helper to resolve entity type from ID prefix
   */
  public static resolveEntityType(id: string): string {
    if (id.startsWith('char-')) return 'character';
    if (id.startsWith('place-')) return 'place';
    if (id.startsWith('per-')) return 'period';
    if (id.startsWith('fest-')) return 'festival';
    if (id.startsWith('evt-')) return 'event';
    if (id.startsWith('theo-')) return 'theology';
    return 'entity';
  }
}
