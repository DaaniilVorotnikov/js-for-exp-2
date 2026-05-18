const slowFunction = (timeout) => {
    let start = performance.now();
    let x = 0;
    let i = 0;
    do {
        i += 1;
        x += (Math.random() - 0.5) * i;
    } while (performance.now() - start < timeout);
    return x; 
};

self.addEventListener('message', (evt) => {
    const timeout = evt.data.timeout || 3000;
    const result = slowFunction(timeout);
    self.postMessage(result);
})