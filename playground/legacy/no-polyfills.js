import DynamicWorker from './worker-dynamic?worker'

document.querySelector('main').innerHTML = '👋'

const worker = new DynamicWorker()
worker.postMessage('ping')
worker.addEventListener('message', (ev) => {
  document.querySelector('.worker-message').textContent = ev.data
})
