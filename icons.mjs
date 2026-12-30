const paths = {
  right: 'M4 12h16m-7-7 7 7-7 7',
  up: 'M12 20V4m-7 7 7-7 7 7',
  external: 'M5 19 19 5M6 5h13v13',
  menu: 'M2 8h20M2 16h20',
  close: 'M4 4l16 16M4 20 20 4',
  person: 'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1',
  ai: 'M10 3c1.2 6 2.6 7.7 8 9-5.4 1.3-6.8 3-8 9-1.2-6-2.6-7.7-8-9 5.4-1.3 6.8-3 8-9ZM19 2v6m-3-3h6m-3 11v5m-2.5-2.5h5',
  compare: 'M4 5h16v14H4zM12 5v14M7 9h2m-2 4h2m6-4h2m-2 4h2',
  paths: 'M3 12h5c5 0 3-7 8-7h5m-4-4 4 4-4 4M8 12c5 0 3 7 8 7h5m-4-4 4 4-4 4',
  target: 'M21 12a9 9 0 1 1-9-9m5 9a5 5 0 1 1-5-5m0 5 9-9m-4 0v4h4'
}
export const icon = name => `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`
