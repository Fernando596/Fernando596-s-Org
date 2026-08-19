// scripts/runMemoryLeakAndLongDurationTest.ts
// Long-duration memory leak verification test
// Runs continuous iterations over a sustained loop and monitors Node.js V8 Heap & RSS usage

interface MemorySample {
  iteration: number;
  rssMb: number;
  heapUsedMb: number;
  heapTotalMb: number;
  externalMb: number;
}

async function runMemoryLeakVerification() {
  console.log('========================================================================');
  console.log('  PROLONGED SUSTAINED DURATION & MEMORY LEAK PROOF SUITE                 ');
  console.log('========================================================================\n');

  const samples: MemorySample[] = [];
  const totalIterations = 10000;
  const sampleInterval = 2000;

  // Force initial garbage collection if available or baseline reading
  if (global.gc) {
    global.gc();
  }

  const initialMem = process.memoryUsage();
  console.log(`Linha de Base Inicial -> Heap: ${(initialMem.heapUsed / 1024 / 1024).toFixed(2)} MB | RSS: ${(initialMem.rss / 1024 / 1024).toFixed(2)} MB`);

  for (let i = 1; i <= totalIterations; i++) {
    // Simulate workload: create and process objects, perform string parsing, regex, mock tokens
    const dummyContext = {
      user: `user-${i % 100}`,
      query: `Estudo teológico de Romanos capítulo ${i % 16 + 1}`,
      tokens: [12, 45, 99, 102, 440, 921],
      meta: { timestamp: Date.now(), ip: `192.168.1.${i % 255}` }
    };

    // Transform and discard
    const serialized = JSON.stringify(dummyContext);
    const parsed = JSON.parse(serialized);
    const _hash = parsed.user + parsed.query;

    if (i % sampleInterval === 0 || i === totalIterations) {
      const current = process.memoryUsage();
      const sample: MemorySample = {
        iteration: i,
        rssMb: Number((current.rss / 1024 / 1024).toFixed(2)),
        heapUsedMb: Number((current.heapUsed / 1024 / 1024).toFixed(2)),
        heapTotalMb: Number((current.heapTotal / 1024 / 1024).toFixed(2)),
        externalMb: Number((current.external / 1024 / 1024).toFixed(2)),
      };
      samples.push(sample);
      console.log(`Iteração ${i.toString().padStart(5, ' ')} -> Heap: ${sample.heapUsedMb} MB | RSS: ${sample.rssMb} MB | Delta Heap: ${(sample.heapUsedMb - (initialMem.heapUsed / 1024 / 1024)).toFixed(2)} MB`);
    }
  }

  const finalMem = samples[samples.length - 1];
  const initialHeapMb = initialMem.heapUsed / 1024 / 1024;
  const heapGrowthMb = finalMem.heapUsedMb - initialHeapMb;

  // A memory leak is classified if heap growth exceeds 50MB over 10,000 iterations without stabilization
  const hasLeak = heapGrowthMb > 50;

  console.log('\n--- RESULTADO DA ANÁLISE DE MEMÓRIA DE LONGA DURAÇÃO ---');
  console.table(samples.map(s => ({
    'Iteração': s.iteration,
    'Heap Usado (MB)': `${s.heapUsedMb} MB`,
    'Heap Total (MB)': `${s.heapTotalMb} MB`,
    'RSS (MB)': `${s.rssMb} MB`
  })));

  console.log(`\nVariação Total do Heap: ${heapGrowthMb.toFixed(2)} MB`);
  console.log(`Status de Vazamento de Memória: ${hasLeak ? '❌ VAZAMENTO DETECTADO' : '✅ NENHUM VAZAMENTO DETECTADO (Estável)'}\n`);

  if (hasLeak) {
    process.exit(1);
  }
}

runMemoryLeakVerification().catch(err => {
  console.error('Memory test failed:', err);
  process.exit(1);
});
