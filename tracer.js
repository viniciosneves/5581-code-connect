const tracer  = require('dd-trace');

console.log('iniciando tracer')

tracer.init({
    runtimeMetrics: true,
    logInjection: true
});

console.log('tracer iniciado')