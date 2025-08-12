let counter = 0;

self.oninstall = (event) => {
  console.log('service worker install');
};

self.onactivate = (event) => {
  console.log('service worker activate');
  event.waitUntil(self.clients.claim()); // 서비스 워커가 index.html 파일을 제어할 수 있도록 활성화합니다.
};

self.onfetch = (event) => {
  console.log('fetch', event.request.url);

  if (event.request.url.endsWith('/data.json')) {
    counter++;
    event.respondWith( // /data.json 관련 요청을 처리하는 코드
      new Response(JSON.stringify({ counter }), {
        headers: {
          'Content-Type': 'application/json'
        }
      })
    );

    return;
  };

  event.respondWith(fetch(event.request)); // 그 밖에 다른 요청은 일반적은 HTTP요청으로
}