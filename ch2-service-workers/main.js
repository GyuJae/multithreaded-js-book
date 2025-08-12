navigator.serviceWorker.register('/sw.js', {
  scope: '/' // 서비스 워커가 제어권을 가지는 범위
});

// 서비스 워커가 페이지에 영향을 미치는 시점과 어떤 페이지에 영향을 미치는지 파악하기 위한 목적
navigator.serviceWorker.oncontrollerchange = () => {
  console.log('controller change');
};

async function makeRequest() {
  const result = await fetch('/data.json');
  const payload = await result.json();
  console.log(payload);
}