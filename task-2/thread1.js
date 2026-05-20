
self.addEventListener('message', (mainEvent) => {
    let worker2 = null;
    let responded = false;

    function sendAndCleanup(data, isError = false) {
        if (responded) {
            return
        };
        responded = true;
        self.postMessage(isError ? { error: data } : data);
        if (worker2) {
            worker2.terminate();
            worker2 = null;
        }
    }

    if (!self.Worker) {
        sendAndCleanup('Worker not supported', true);
        return;
    }

    try {
        worker2 = new Worker('./thread2.js');
        worker2.addEventListener('message', (evt) => {
            if (evt.data.result !== undefined) {
                sendAndCleanup(evt.data.result);
            } else if (evt.data.error) {
                sendAndCleanup(evt.data.error, true);
            }
        });
        worker2.addEventListener('error', (err) => {
            sendAndCleanup(err.message, true);
        });
        const timeout = mainEvent.data.timeout ?? 3000;
        worker2.postMessage({ timeout: timeout });
    } catch (err) {
        sendAndCleanup(err.message, true);
    }
});
