
const cache = {
    result: null
};

function slowFunction(timeout) {
    const start = performance.now();
    let x = 0, i = 0;
    do {
        i++;
        x += (Math.random() - 0.5) * i;
    } while (performance.now() - start < timeout);
    return x;
}


 
const recalculate = (timeout) => {
    console.log(timeout)
    cache.result = slowFunction(timeout);
    return cache.result;
}
 
const getCachedResult = (timeout) => {
    const cachedResult = cache.result;
    if (cachedResult) {
        return cachedResult;
    } 
    else {
        return recalculate(timeout);
    }
}
 
const broadcast = async (msg) => {
    const clients = await self.clients.matchAll();
    for (const client of clients) {
        client.postMessage(msg);
    }
}
 
self.addEventListener('message', async (evt) => {
    evt.waitUntil(self.clients.claim());
    console.log(evt)

    const { type, payload = {} } = evt.data;
    const { timeout = 2000 } = payload;

  switch (type) {
    case 'GET_CACHED':
      {
        const resultData = getCachedResult(timeout);
        await broadcast({
          type: 'RESULT',
          payload: resultData
        });
      }
      break;

    case 'RECALCULATE':
      {
        const resultData = recalculate(timeout);
        await broadcast({
          type: 'RESULT',
          payload: resultData
        });
      }
      break;

    case 'UNREGISTER':
      {
        const registration = await self.registration;
        await registration.unregister();
        console.log('Регистрация удалена');
        evt.source.postMessage({ type: 'UNREGISTERED' });
      }
      break;

    default:
      console.warn('Неизвестный тип сообщения:', type);
  }
 });



 self.addEventListener('install', (event) => {
  console.log('Установлен');
  self.skipWaiting();
});

self.addEventListener('activate', async (event) => {
  await self.clients.claim();
  console.log('Контроль над всеми вкладками установлен');
});