export interface Tag {
  id: string | number;
  label: string;
}

export interface CreateTagResult {
  createTag: Tag;
}

export interface GetMyTagsResult {
  myTags: readonly Tag[];
}
