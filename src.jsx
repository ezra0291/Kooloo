import React, { useState, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import { Theme, Tooltip, IconButton } from '@radix-ui/themes'
import { Moon, Sun, Clipboard, Copy, Download, Trash2, ArrowRight, ShieldCheck, FileUp, UploadCloud, BookOpen, ChevronDown, Braces, TextAlignStart, Check } from 'lucide-react'
import '@radix-ui/themes/styles.css'
import '@fontsource-variable/manrope'
import '@fontsource/ibm-plex-mono/400.css'
import './style.css'
import { decode } from './decode'

function Art() {
    return <svg className="art" viewBox="0 0 400 200" aria-hidden="true">
        <defs><pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".85" fill="currentColor" opacity=".25" /></pattern>
            <linearGradient id="orange" x2=".85" y2="1"><stop stopColor="#ffae57" /><stop offset="1" stopColor="#ff530b" /></linearGradient></defs>
        <path fill="url(#dots)" d="M0 17H400V190H0z" />
        <g fill="none" stroke="currentColor" strokeWidth="1.3" strokeDasharray="5 4"><path d="M25 78h72l80 44M238 99l69-40h65M72 161h45l64-35M230 115l78 44h39" /></g>
        {[[25, 78], [372, 59], [72, 161], [347, 159]].map(([x, y], i) => <circle key={x} cx={x} cy={y} r="5" fill={i % 2 ? '#ff6319' : 'white'} stroke="currentColor" strokeWidth="1.6" />)}
        {[2, 1, 0].map(i => <g key={i} transform={'translate(204 ' + (63 + i * 33) + ')'} stroke="#21201e" strokeWidth="2" strokeLinejoin="round">
            <path fill={i === 1 ? '#d6d3cc' : '#f4520b'} d="M-84 0v10q0 4 6 7L-8 55q8 4 16 0l70-38q6-3 6-7V0Z" />
            <path fill="#24221f" d="M0 48v9l78-40q6-3 6-7V0Z" />
            <path fill={i === 0 ? 'url(#orange)' : i === 1 ? '#fffdf7' : '#ff8645'} d="M-80-5L-8-44q8-4 16 0L80-5q9 5 0 10L8 44q-8 4-16 0L-80 5q-9-5 0-10Z" />
            {[25, 34, 43].map(x => <circle key={x} cx={x} cy={52 - x * .54} r="1.8" stroke="none" fill="#fff" />)}
        </g>)}
        <g transform="matrix(1 .54 -1 .54 204 64)" fill="#fff" fontFamily="monospace" fontWeight="bold" fontSize="40" textAnchor="middle"><text y="13">64</text></g>
        <g fill="currentColor" fontFamily="monospace" fontSize="13"><text x="36" y="67">0101</text><text x="315" y="48">Ab9=</text></g>
        <path d="M110 22v18m-9-9h18m177 72v16m-8-8h16" stroke="#ff6219" strokeWidth="3" /></svg>
}
function Tool({ label, icon: Icon, action, disabled }) {
    return <Tooltip content={label}><IconButton variant="ghost" color="gray" aria-label={label} disabled={disabled} onClick={action}><Icon size={18} /></IconButton></Tooltip>
}
function save(data, name) {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([data]))
    a.download = name
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 30000)
}
const guide = [
    ['What is Base64?', 'Base64 represents binary data using printable characters. It lets images, documents and other bytes travel through systems designed for text, such as email.'],
    ['How does Base64 work?', 'Each group of three bytes becomes four characters. Each character represents six bits. The standard alphabet uses A–Z, a–z, 0–9, + and /. A final = or == pads a short group. For example, SGVsbG8= decodes to Hello.'],
    ['Why does Base64 make files larger?', 'Four characters carry three bytes, so a large encoded file takes about 33% more space. Decoding restores the original bytes.'],
    ['Is Base64 encryption?', 'No. Anyone can reverse the encoding without a key. This tool processes data locally in your browser.'],
    ['Which formats can I decode?', 'Standard Base64, URL-safe Base64 and Base64 data URLs are supported. Use the text decoder for UTF-8. For binary data, upload a text file containing the Base64 string and save the result with its original extension.']
]
function App() {
    const [dark, D] = useState(false), [input, I] = useState(''), [output, O] = useState(''), [error, E] = useState(''), [copied, C] = useState(false), [file, F] = useState(null), [drag, G] = useState(false), [active, A] = useState(location.hash || '#text')
    const field = useRef(), job = useRef(0)
    function edit(s) { I(s); O(''); E(''); C(false) }
    function run() {
        try {
            const bytes = decode(input)
            try {
                const result = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(bytes)
                if (result.includes('\0')) throw Error()
                O(result); E('')
            } catch { E('This looks like binary data. Use the file decoder below.') }
        } catch { E('Enter a valid Base64 string. Check the characters and padding.') }
    }
    async function upload(f) {
        if (!f) return
        const id = ++job.current
        F({ name: f.name })
        try {
            const data = decode(await f.text())
            if (id === job.current) F({ name: f.name, data })
        } catch { if (id === job.current) F({ name: f.name, error: true }) }
    }
    return <Theme appearance={dark ? 'dark' : 'light'} accentColor="orange" grayColor="sand">
        <header><div className="wrap bar"><a href="#text" onClick={() => A('#text')} className="logo"><svg width="36" height="36" viewBox="0 0 36 36"><path fill="#ff6319" d="M18 1 36 11 18 21 0 11ZM0 18l4-2 14 8 14-8 4 2-18 10ZM0 25l4-2 14 8 14-8 4 2-18 10Z" /></svg>Basekit</a>
            <nav>{['Text decoder', 'File decoder', 'Base64 guide'].map((t, i) => { let h = ['#text', '#file', '#guide'][i]; return <a key={t} href={h} className={active === h ? 'active' : ''} onClick={() => A(h)}>{t}</a> })}</nav>
            <button className="mode" aria-label="Toggle dark mode" onClick={() => D(!dark)}>{dark ? <Sun /> : <Moon />}</button></div></header>
        <main className="wrap" id="text">
            <section className="hero"><div><h1>Base64 Decoder<span>.</span></h1><p>Decode Base64 strings into readable text. For binary data like images or documents, use the <a href="#file" onClick={() => A('#file')}>file decoder</a> below.</p></div><Art /></section>
            <section className="card">
                <div className="panels">{[false, true].map(out => <div className="panel" key={String(out)}>
                    <div className="row"><strong>{out ? <TextAlignStart /> : <Braces />}{out ? 'Decoded text' : 'Base64 input'}</strong>
                        {out ? <><Tool label={copied ? 'Copied' : 'Copy text'} icon={copied ? Check : Copy} disabled={!output} action={async () => { try { await navigator.clipboard.writeText(output); C(true); setTimeout(() => C(false), 1800) } catch { E('Select the output and copy manually.') } }} /><Tool label="Download text" icon={Download} disabled={!output} action={() => save(output, 'decoded.txt')} /></> : <>
                            <button className="sample" onClick={() => edit('SGVsbG8sIHdvcmxkIQ==')}>Try example</button><Tool label="Paste" icon={Clipboard} action={async () => { try { edit(await navigator.clipboard.readText()) } catch { E('Clipboard unavailable. Paste directly into the input.') } }} /><Tool label="Clear" icon={Trash2} action={() => edit('')} /></>}</div>
                    <textarea aria-label={out ? 'Decoded text' : 'Base64 input'} readOnly={out} value={out ? output : input} spellCheck="false" onChange={e => edit(e.target.value)} placeholder={out ? 'Decoded text will appear here…' : 'Paste your Base64 string here…'} />
                    <small>{Array.from(out ? output : input).length.toLocaleString()} characters</small></div>)}</div>
                {error && <div role="alert">{error}</div>}
                <div className="actions"><button className="primary" onClick={run}>Decode <ArrowRight /></button><div className="privacy"><ShieldCheck />Processed locally in your browser</div></div></section>
            <section id="file"><h2><FileUp />File decoder</h2><p>Upload a Base64-encoded file to recover the original binary data.</p>
                <input hidden type="file" ref={field} onChange={e => { upload(e.target.files[0]); e.target.value = '' }} />
                <button className={'drop ' + (drag ? 'drag' : '')} onClick={() => field.current.click()} onDragOver={e => { e.preventDefault(); G(true) }} onDragLeave={() => G(false)} onDrop={e => { e.preventDefault(); G(false); upload(e.dataTransfer.files[0]) }}><UploadCloud /><b>Drop your file here or <u>browse files</u></b></button>
                {file && <div className="actions" aria-live="polite">{file.name}{file.error ? <span role="alert">Invalid Base64 file</span> : file.data ? <button className="primary" onClick={() => save(file.data, file.name.replace(/\.(txt|b64|base64)$/i, '') + '.decoded')}>Download <Download /></button> : 'Decoding…'}</div>}</section>
            <section id="guide"><h2><BookOpen />Base64 guide</h2>{guide.map(([q, a], i) => <details key={q} open={!i}><summary>{q}<ChevronDown /></summary><p>{a}</p></details>)}</section>
        </main></Theme>
}
createRoot(document.getElementById('root')).render(<App />)
