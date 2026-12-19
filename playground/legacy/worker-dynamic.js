self.onmessage = async () => {
  const { module } = await import('./module')
  self.postMessage(module)
}
