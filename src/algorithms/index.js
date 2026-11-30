import { getBubbleSortSteps, sortBubble } from './bubbleSort.js'
import { getInsertionSortSteps, sortInsertion } from './insertionSort.js'
import { getSelectionSortSteps, sortSelection } from './selectionSort.js'
import { getMergeSortSteps, sortMerge } from './mergeSort.js'
import { getQuickSortSteps, sortQuick } from './quickSort.js'

export const ALGORITHMS = {

  bubble: { name: 'Bubble Sort', complexity: 'O(n^2)', getSteps: getBubbleSortSteps, sort: sortBubble },
  insertion: { name: 'Insertion Sort', complexity: 'O(n^2)', getSteps: getInsertionSortSteps, sort: sortInsertion },
  selection: { name: 'Selection Sort', complexity: 'O(n^2)', getSteps: getSelectionSortSteps, sort: sortSelection },
  merge: { name: 'Merge Sort', complexity: 'O(n log n)', getSteps: getMergeSortSteps, sort: sortMerge },
  quick: { name: 'Quick Sort', complexity: 'O(n log n) average', getSteps: getQuickSortSteps, sort: sortQuick },

}