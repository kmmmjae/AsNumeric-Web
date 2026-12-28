const paths = {
  pause: 'M8 5v14m8-14v14',
  play: 'M7 5v14l12-7z',
  right: 'M4 12h16m-7-7 7 7-7 7',
  up: 'M12 20V4m-7 7 7-7 7 7',
  external: 'M5 19 19 5M6 5h13v13',
  menu: 'M2 8h20M2 16h20',
  close: 'M4 4l16 16M4 20 20 4',
  check: 'm4 12 5 5L20 6',
  question: 'M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9l-5 4v-4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm4 7h.1m3.9 0h.1m3.9 0h.1',
  response: 'M5 3h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm2 5h10M7 12h6M6 21h12',
  sources: 'M11 7H7a5 5 0 0 0 0 10h4m2-10h4a5 5 0 0 1 0 10h-4m-5-5h8',
  analyze: 'M3 3v18h18M8 16v-4m5 4V6m5 10V9',
  improve: 'M4 20v-5l12-12 5 5L9 20zM13 6l5 5M4 20h16'
}
export const icon = name => `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`
