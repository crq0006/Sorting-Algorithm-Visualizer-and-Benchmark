function runBubbleSort(array, onStep) {
    const sorted = [];
    const n = array.length;

    for (let i = 0; i < n; i++){
        for (let j = 0; j < n - i - 1; j++){
            onStep?.({ array: [...array], comparing: [j, j + 1], swapping: [], sorted: [...sorted] });

            if (array[j] > array[j + 1]){
                [array[j], array[j + 1]] = [array[j + 1], array[j]];
                onStep?.({ array: [...array], comparing: [], swapping: [j, j + 1], sorted: [...sorted] });
            }
        }
        sorted.push(n - i - 1);
    }
    onStep?.({ array: [...array], comparing: [], swapping: [], sorted: Array.from({ length: n }, (_, i) => i) });
    return array;
}

export function sortBubble(array) {
    return runBubbleSort(array, null)
}

export function getBubbleSortSteps(inputArray) {
    const steps = [];
    runBubbleSort([...inputArray], (step) => steps.push(step));
    return steps;
}
