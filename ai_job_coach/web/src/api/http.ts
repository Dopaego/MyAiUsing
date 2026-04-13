const API_BASE_URL = 'http://localhost:3001'

export async function httpPost<T>(path: string, body: unknown): Promise<T> {
    const resp = await fetch(`${API_BASE_URL}${path}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(body),
    })
    const data = await resp.json()

    if (!resp.ok || data?.ok === false) {
        throw new Error(data?.message || '请求失败')
    }
    return data as T
}