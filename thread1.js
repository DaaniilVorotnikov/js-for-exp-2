const bc = new BroadcastChannel('test_channel1');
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

const result = slowFunction(3000);
bc.postMessage({ id: workerId, result: result });
bc.close();
self.close(); 