// Apply the saved theme before first paint, even when storage is unavailable.
{
  let preference
  try { preference = localStorage.getItem('6owen-ui:theme') } catch {}
  document.documentElement.dataset.theme = preference === 'light' || preference === 'dark'
    ? preference : matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}
