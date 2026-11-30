import test from 'node:test'
import assert from 'node:assert/strict'

import { runBenchmark } from '../src/benchmarking/benchmark.js'

test('benchmarks all algorithms and returns median times', () => {
    const results = runBenchmark({ size: 20, type: 'reversed', runs: 3 })

    assert.deepEqual(results.map((result) => result.key), [
        'bubble',
        'insertion',
        'selection',
        'merge',
        'quick',
    ])
    assert.ok(results.every((result) => (
        result.size === 20 &&
        result.type === 'reversed' &&
        Number.isFinite(result.medianMs) &&
        result.medianMs >= 0
    )))
})

test('rejects invalid run counts', () => {
    assert.throws(() => runBenchmark({ runs: 0 }), RangeError)
})
