import type { ChapterMap } from '../shared/world.js';
/** 本批各章独立地图的注册。 */
import { basicsReturnMap } from './basics-return-map.js';
import { measurementsMap } from './measurements-map.js';
import { decisionsMap } from './decisions-map.js';
import { schedulingMap } from './scheduling-map.js';
import { patrolToolsMap } from './patrol-tools-map.js';
import { linearSearchMap } from './linear-search-map.js';
import { bubbleStepMap } from './bubble-step-map.js';
import { bubbleSortMap } from './bubble-sort-map.js';
import { selectionSortMap } from './selection-sort-map.js';
import { insertionSortMap } from './insertion-sort-map.js';
import { binaryWindowMap } from './binary-window-map.js';
import { binarySearchMap } from './binary-search-map.js';
export const progressionMaps: Record<string, ChapterMap> = {
  "basics_return": basicsReturnMap,
  "measurements": measurementsMap,
  "decisions": decisionsMap,
  "scheduling": schedulingMap,
  "patrol_tools": patrolToolsMap,
  "linear_search": linearSearchMap,
  "bubble_step": bubbleStepMap,
  "bubble_sort": bubbleSortMap,
  "selection_sort": selectionSortMap,
  "insertion_sort": insertionSortMap,
  "binary_window": binaryWindowMap,
  "binary_search": binarySearchMap
};
