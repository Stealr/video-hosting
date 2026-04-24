export const PUBLICATION_STORAGE = Symbol('PUBLICATION_STORAGE');

export interface PublicationStorage {
  deletePublicationMedia(videoId: bigint): Promise<void>;
}
