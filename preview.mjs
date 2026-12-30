import http from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname } from 'node:path'
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.webp': 'image/webp', '.xml': 'application/xml', '.txt': 'text/plain' }
http.createServer(async (req,res) => {
  const path = new URL(req.url, 'http://localhost').pathname
  const file = 'dist' + path + (path.endsWith('/') ? 'index.html' : '')
  try {
    const body = await readFile(file)
    res.writeHead(200, { 'Content-Type': types[extname(file)] || 'application/octet-stream' })
    res.end(body)
  } catch {
    res.writeHead(404)
    res.end()
  }
}).listen(4173, '127.0.0.1', () => console.log('http://127.0.0.1:4173'))
