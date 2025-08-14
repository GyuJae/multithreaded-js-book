console.log("hello from main.js");

const worker = new Worker("worker.js");

worker.onmessage = (msg) => {
  console.log('message received from worker', msg.data);
};

worker.postMessage('message sent to worker');

console.log("hello from end of main.js");

// 워커는 별도 스레드에서 동작하므로 DOM에 직접 접근할 수 없음. -> <script> 태그 사용 불가