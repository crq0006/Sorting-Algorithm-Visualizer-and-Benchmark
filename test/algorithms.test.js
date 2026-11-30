import test from 'node:test'
import assert from 'node:assert/strict'

import { getBubbleSortSteps, sortBubble } from '../src/algorithms/bubbleSort.js'
import { getInsertionSortSteps, sortInsertion } from '../src/algorithms/insertionSort.js'
import { getSelectionSortSteps, sortSelection } from '../src/algorithms/selectionSort.js'
import { getMergeSortSteps, sortMerge } from '../src/algorithms/mergeSort.js'
import { getQuickSortSteps, sortQuick } from '../src/algorithms/quickSort.js'

const algorithms = [
  ['bubble sort', getBubbleSortSteps, sortBubble],
  ['insertion sort', getInsertionSortSteps, sortInsertion],
  ['selection sort', getSelectionSortSteps, sortSelection],
  ['merge sort', getMergeSortSteps, sortMerge],
  ['quick sort', getQuickSortSteps, sortQuick],
]

// exercise each implementation against the same edge cases
const cases = [
  { name: 'empty array', input: [] },
  { name: 'single element', input: [7] },
  { name: 'sorted array', input: [1, 2, 3, 4, 5] },
  { name: 'reverse-sorted array', input: [5, 4, 3, 2, 1] },
  { name: 'array with duplicates', input: [3, 1, 3, 2, 1, 2] },
]

for (const [algorithmName, getSteps, sort] of algorithms) {
  for (const testCase of cases) {
    test(`${algorithmName} sorts ${testCase.name}`, () => {
      const original = [...testCase.input]
      const workingCopy = [...testCase.input]
      const sortedArray = sort(workingCopy)
      const steps = getSteps(testCase.input)
      const finalArray = steps.at(-1).array
      const expected = [...testCase.input].sort((a, b) => a - b)

      assert.equal(sortedArray, workingCopy)
      assert.deepEqual(sortedArray, expected)
      assert.deepEqual(finalArray, expected)
      assert.deepEqual(testCase.input, original)
    })
  }
}
