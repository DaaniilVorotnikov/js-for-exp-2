function slowFunction(timeout) {
    const start = performance.now();
    let x = 0, i = 0;
    do {
        i++;
        x += (Math.random() - 0.5) * i;
    } while (performance.now() - start < timeout);
    return x;
}

self.addEventListener('message', (evt) => {
    const timeout = evt.data.timeout ?? 3000;
    try {
        const result = slowFunction(timeout);
        self.postMessage({ result: result });
    } catch (err) {
        self.postMessage({ error: err.message });
    }
});