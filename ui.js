const $=s=>document.querySelector(s), main=$('#main'),dlg=$('#dlg')
const paths={
 book:'M12 6Q8 3 2 5v15q6-2 10 1 4-3 10-1V5q-6-2-10 1v15',
 test:'M9 5H5v16h14V5h-4 M9 3h6v4H9zM8 12h8M8 16h5',
 retry:'M3 11a9 9 0 1 1 2 7M3 4v7h7M12 7v5l3 2',
 bookmark:'M6 3h12a1 1 0 0 1 1 1v17l-7-5-7 5V4a1 1 0 0 1 1-1z',
 layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
 moon:'M20.8 14A9 9 0 0 1 10 3a9 9 0 1 0 10.8 11Z',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
 bars:'M4 19V9m8 10V4m8 15v-7',
 filter:'M3 6h6m4 0h8M3 12h12m4 0h2M3 18h3m4 0h11M9 4v4m6 2v4m-5 2v4',
 down:'M6 9l6 6 6-6',
 check:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M8 12l3 3 5-6',
 cross:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M9 9l6 6m0-6-6 6',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 cap:'M1 9l11-5 11 5-11 5zM5 11v5q7 6 14 0v-5m3 0v6',
 pen:'M4 16L17 3l4 4-13 13-5 1 1-5zM14 6l4 4',
 close:'M5 5l14 14M19 5L5 19',
 shuffle:'M3 6h3q2 0 4 3l4 6q2 3 4 3h3m-3-3 3 3-3 3M3 18h3q2 0 4-3m4-6q2-3 4-3h3m-3-3 3 3-3 3',
 list:'M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1',
 lamp:'M9 21h6M10 17h4c0-4 5-5 5-9a7 7 0 0 0-14 0c0 4 5 5 5 9Z',
 clock:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 7v5l3 2',
 file:'M14 3H5v18h14V8l-5-5v5h5M9 12h6m-6 4h5',
 target:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 12h.1'
}
function icon(n,sz=20){return '<svg aria-hidden="true" width="'+sz+'" height="'+sz+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[n]+'"/></svg>'}
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
Object.assign(paths,{
 shield:"M12 2L3 6v5q0 7 9 11 9-4 9-11V6L12 2z M8 12l3 3 5-6",
 lock:"M5 10h14v11H5z M8 10V7a4 4 0 0 1 8 0v3 M12 14v3",
 find:"M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0M16 16l5 5",
 screen:"M3 4h18v13H3zM9 21h6m-3-4v4",
 flag:"M5 22V4c4-5 10 4 15-1v11c-6 5-9-4-15 1",
 signal:"M2 12h5l3-8 4 16 3-8h5",
 zoom:"M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0M16 16l5 5M7 10.5h7M10.5 7v7",
 cards:"M3 7h16v14H3zM7 3h15v13M7 12h8M7 16h4",
 wifi:"M2 8q10-10 20 0m-17 4q7-7 14 0M8 16q4-4 8 0M12 20h.1"
})
