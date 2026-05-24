const bc2 = new BroadcastChannel('test_channel2');
const workerId = Math.random().toString(36).substring(2, 8);

function slowFunction(timeout) {
    const start = performance.now();
    let x = 0, i = 0;
    do {
        i++;
        x += (Math.random() - 0.5) * i;
    } while (performance.now() - start < timeout);
    return x;
}

bc2.postMessage({ type: 'ready', id: workerId });

bc2.onmessage = (event) => {
    if (event.data === 'calculate') {
        const result = slowFunction(3000);
        bc2.postMessage({ type: 'result', id: workerId, result: result });
    }
};