export async function submitContact(payload) {
  const res = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.ok) {
    const err = new Error(data.error || 'Please check the highlighted fields and try again.');
    err.errors = data.errors || {};
    err.status = res.status;
    throw err;
  }
  return data;
}
