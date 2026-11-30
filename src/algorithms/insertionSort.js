function runInsertionSort(array, onStep) {
    const n = array.length;

    for (let i = 1; i < n; i++){
        const key = array[i];
        let j = i - 1;

        onStep?.({ array: [...array], comparing: [i, j], swapping: [], sorted: [] });

        while (j >= 0 && array[j] > key){
            onStep?.({ array: [...array], comparing: [j, j + 1], swapping: [], sorted: [] });
            array[j + 1] = array[j];
            onStep?.({ array: [...array], comparing: [], swapping: [j, j + 1], sorted: [] });
            j--;
        }
        array[j + 1] = key;
        onStep?.({ array: [...array], comparing: [], swapping: [j + 1], sorted: [] });
    }
    onStep?.({ array: [...array], comparing: [], swapping: [], sorted: Array.from({ length: n }, (_, i) => i) });
    return array;
}

export function sortInsertion(array) {
    return runInsertionSort(array, null)
}

export function getInsertionSortSteps(inputArray) {
    const steps = [];
    runInsertionSort([...inputArray], (step) => steps.push(step));
    return steps;
}
