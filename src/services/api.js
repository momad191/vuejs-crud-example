const BASE = 'https://jsonplaceholder.typicode.com'

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json; charset=UTF-8' },
    ...options
  })

  // JSONPlaceholder returns JSON for GET/POST/PUT/PATCH responses
  const contentType = res.headers.get('content-type') || ''
  const data = contentType.includes('application/json') ? await res.json() : null

  // total count header is useful for pagination: X-Total-Count
  const total = res.headers.get('x-total-count')
  return { ok: res.ok, status: res.status, data, total }
}

export default {
  get(path) { return request(path) },
  post(path, body) { return request(path, { method: 'POST', body: JSON.stringify(body) }) },
  put(path, body) { return request(path, { method: 'PUT', body: JSON.stringify(body) }) },
  patch(path, body) { return request(path, { method: 'PATCH', body: JSON.stringify(body) }) },
  delete(path) { return request(path, { method: 'DELETE' }) }
}
