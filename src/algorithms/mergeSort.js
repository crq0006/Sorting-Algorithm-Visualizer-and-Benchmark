function runMergeSort(array, onStep) {
    const n = array.length;

    function merge(left, mid, right) {
        const leftArr = array.slice(left, mid + 1);
        const rightArr = array.slice(mid + 1, right + 1);
        let i = 0;
        let j = 0;
        let k = left;

        while (i < leftArr.length && j < rightArr.length) {
            onStep?.({ array: [...array], comparing: [left + i, mid + 1 + j], swapping: [], sorted: [] });

            if (leftArr[i] <= rightArr[j]) {
                array[k] = leftArr[i];
                i++;
            } else {
                array[k] = rightArr[j];
                j++;
            }
            onStep?.({ array: [...array], comparing: [], swapping: [k], sorted: [] });
            k++;
        }

        while (i < leftArr.length) {
            array[k] = leftArr[i];
            onStep?.({ array: [...array], comparing: [], swapping: [k], sorted: [] });
            i++;
            k++;
        }

        while (j < rightArr.length) {
            array[k] = rightArr[j];
            onStep?.({ array: [...array], comparing: [], swapping: [k], sorted: [] });
            j++;
            k++;
        }
    }

    function mergeSortHelper(left, right) {
        if (left >= right) return;
        const mid = Math.floor((left + right) / 2);
        mergeSortHelper(left, mid);
        mergeSortHelper(mid + 1, right);
        merge(left, mid, right);
    }

    if (n > 0) {
        mergeSortHelper(0, n - 1);
    }
    onStep?.({
        array: [...array],
        comparing: [],
        swapping: [],
        sorted: Array.from({ length: n }, (_, i) => i)
    });
    return array;
}

export function sortMerge(array) {
    return runMergeSort(array, null)
}

export function getMergeSortSteps(inputArray) {
    const steps = [];
    runMergeSort([...inputArray], (step) => steps.push(step));
    return steps;
}
