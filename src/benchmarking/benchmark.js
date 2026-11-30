import { ALGORITHMS } from '../algorithms/index.js'
import { generateArray } from '../data/arrayGenerator.js'

function median(values) {
    const middle = Math.floor(values.length / 2)
    if (values.length % 2 === 1) return values[middle]
    return (values[middle - 1] + values[middle]) / 2
}

function verifySorted(result, expected, algorithmName) {
    if (!Array.isArray(result) || result.length !== expected.length) {
        throw new Error(`${algorithmName} did not return an array with the expected length.`)
    }
    for (let i = 0; i < expected.length; i++) {
        if (result[i] !== expected[i]) {
            throw new Error(`${algorithmName} made an incorrect result.`)
        }
    }
}

export function runBenchmark({ size = 100, type = 'random', min = 1, max = 500, runs = 5 } = {}) {
    if (!Number.isSafeInteger(runs) || runs < 1) {
        throw new RangeError('Benchmark runs must be a positive safe integer.')
    }
    if (typeof globalThis.performance?.now !== 'function') {
        throw new Error('High-resolution timing is not available in this environment.')
    }

    const input = generateArray(size, { type, min, max })
    const expected = [...input].sort((a, b) => a - b)

    return Object.entries(ALGORITHMS).map(([key, algorithm]) => {
        const warmup = [...input]
        verifySorted(algorithm.sort(warmup), expected, algorithm.name)

        const times = []
        for (let run = 0; run < runs; run++) {
            const workingCopy = [...input]
            const start = globalThis.performance.now()
            const result = algorithm.sort(workingCopy)
            const elapsed = globalThis.performance.now() - start

            verifySorted(result, expected, algorithm.name)
            times.push(elapsed)
        }

        times.sort((a, b) => a - b)
        return {
            key,
            algorithm: algorithm.name,
            size,
            type,
            medianMs: median(times),
        }
    })
}
