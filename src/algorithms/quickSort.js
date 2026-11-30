function runQuickSort(array, onStep) {
    const sorted = new Set();
    const n = array.length;

    function partition(low, high){
        const pivotalVal = array[high];
        let i = low - 1;

        for (let j = low; j < high; j++){
            onStep?.({ array: [...array], comparing: [j, high], swapping: [], pivot: high, sorted: [...sorted] });

            // move values smaller than the pivot to the left partition
            if (array[j] < pivotalVal){
                i++;
                [array[i], array[j]] = [array[j], array[i]];
                onStep?.({ array: [...array], comparing: [], swapping: [i, j], pivot: high, sorted: [...sorted]});
            }
        }
        [array[i + 1], array[high]] = [array[high], array[i + 1]];
        onStep?.({ array:[...array], comparing: [], swapping: [i + 1, high], pivot: i + 1, sorted: [...sorted] });
        return i + 1;
    }
    function quickSortHelper(low, high){
        if (low < high){
            const pi = partition(low, high);
            sorted.add(pi);
            quickSortHelper(low, pi - 1);
            quickSortHelper(pi + 1, high);
        }
        else if (low == high){
            sorted.add(low);
        }
    }
    quickSortHelper(0, n - 1);
    onStep?.({ array: [...array], comparing: [], swapping: [], sorted: Array.from({ length: n }, (_, i) => i) });
    return array;
}

export function sortQuick(array) {
    return runQuickSort(array, null)
}

export function getQuickSortSteps(inputArray) {
    const steps = [];
    runQuickSort([...inputArray], (step) => steps.push(step));
    return steps;
}
