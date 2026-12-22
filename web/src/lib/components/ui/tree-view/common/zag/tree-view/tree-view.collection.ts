import { type FilePathTreeNode } from "../../../../_spark/common/zag/collection/types.ts";
import { TreeCollection } from "../../../../_spark/common/zag/collection/tree-collection.ts";
import { type TreeCollectionOptions } from "../../../../_spark/common/zag/collection/types.ts";
import { filePathToTree } from "../../../../_spark/common/zag/collection/tree-collection.ts";

export const collection = <T>(options: TreeCollectionOptions<T>): TreeCollection<T> => {
  return new TreeCollection(options)
}

collection.empty = (): TreeCollection => {
  return new TreeCollection({ rootNode: { children: [] } })
}

export function filePathCollection(paths: string[]): TreeCollection<FilePathTreeNode> {
  return filePathToTree(paths)
}
