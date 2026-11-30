function runSelectionSort(array, onStep) {
    const sorted = [];
    const n = array.length;

    for (let i = 0; i < n; i++){
        let minIdx = i;

        for (let j = i + 1; j < n; j++){
            onStep?.({ array: [...array], comparing: [minIdx, j], swapping: [], sorted: [...sorted] });
            if (array[j] < array[minIdx]){
                minIdx = j;
            }
        }
        if (minIdx !== i){
            [array[i], array[minIdx]] = [array[minIdx], array[i]];
            onStep?.({ array: [...array], comparing: [], swapping: [i, minIdx], sorted: [...sorted] });
        }
        sorted.push(i);
    }
    onStep?.({ array: [...array], comparing: [], swapping: [], sorted: Array.from({ length: n }, (_, i) => i) });
    return array;
}

export function sortSelection(array) {
    return runSelectionSort(array, null)
}

export function getSelectionSortSteps(inputArray) {
    const steps = [];
    runSelectionSort([...inputArray], (step) => steps.push(step));
    return steps;
}
