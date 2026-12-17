export function decode(value) {
    const s = value.trim().replace(/^data:[^,]*;base64,/i, '').replace(/\s/g, '').replace(/-/g, '+').replace(/_/g, '/')
    if (!s || !/^[A-Za-z0-9+/]+={0,2}$/.test(s)) throw Error()
    const raw = atob(s)
    return Uint8Array.from(raw, c => c.charCodeAt(0))
}
