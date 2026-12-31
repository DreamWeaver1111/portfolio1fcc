const paths = {
 book:'M12 6C9 4 5 3 2 4v15c3-1 7 0 10 2 3-2 7-3 10-2V4c-3-1-7 0-10 2Zm0 0v15',
 restart:'M3 10a9 9 0 1 1 1.4 7M3 4v6h6',
 folder:'M3 19V5a1 1 0 0 1 1-1h6l2 3h8a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Zm0-9h18',
 pin:'M19.6 10c0 5.3-7.6 12-7.6 12S4.4 15.3 4.4 10a7.6 7.6 0 1 1 15.2 0ZM15 10a3 3 0 1 0-6 0 3 3 0 1 0 6 0Z',
 calendar:'M6 5H4q-1.5 0-1.5 2v12q0 2 2 2h15q2 0 2-2V7q0-2-2-2H6ZM7.5 3v4m9-4v4M3 10.5h18',
 coffee:'M3 9h14v5c0 4-2 7-7 7s-7-3-7-7zM17 10h1a3.5 3.5 0 0 1 0 7h-1M6 2v3m4-3v3m4-3v3',
 building:'M2 21h20M4 21V4q0-1 1-1h10q1 0 1 1v17M16 8h4v13M8 7h1m3 0h.5M8 11h1m3 0h.5M8 21v-6h4v6',
 transfer:'M3 7h17l-4-4M21 17H4l4 4',
 news:'M20 21H5a3 3 0 0 1-3-3V4h16v14a3 3 0 0 0 2 3Zm0 0q2 0 2-3V8h-4M6 8h4v5H6Zm7 0h1m-1 4h1m-8 5h8',
 files:'M6 17H4a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1h9v3M8 6h8l5 5v10a1 1 0 0 1-1 1H8ZM16 6v5h5m-10 3h6m-6 4h6',
 file:'M5 21V3a1 1 0 0 1 1-1h8l5 5v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1ZM14 2v6h5M9 12h6m-6 4h6',
 flag:'M5 22V4c5-4 9 4 15 0v11c-6 4-10-4-15 0',
 notebook:'M7 3h11q2 0 2 2v14q0 2-2 2H7q-2 0-2-2V5q0-2 2-2ZM3 7h4m-4 5h4m-4 5h4M11 8h5m-5 4h5m-5 4h3',
 pencil:'m15 5 4 4M4 17 17.4 3.6a2.8 2.8 0 1 1 4 4L8 21l-5 1z',
 mail:'M4 5h16q2 0 2 2v11q0 2-2 2H4q-2 0-2-2V7q0-2 2-2ZM3 7l9 7 9-7',
 plus:'M5 12h14M12 5v14',
 check:'M4 12l5 5L20 6',
 done:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM8 12l3 3 5-6',
 clipboard:'M8 5H6q-2 0-2 2v13q0 2 2 2h12q2 0 2-2V7q0-2-2-2h-2M8 3h8v4H8ZM8.5 14l2.5 2.5 5-5',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5',
 scan:'M14 20H5V3h9l5 5v3m-6-8v6h6m-1 6.5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0Zm-1 2.5 4 4',
 cloud:'M6 18a5 5 0 0 1-1-9.8A7 7 0 0 1 18.3 9a4.5 4.5 0 0 1 .2 9M8 15l3 3 5-6',
 close:'M6 6l12 12M6 18 18 6',right:'M9 5l7 7-7 7',down:'M5 9l7 7 7-7',
 info:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 11v5m0-9v.5',
 remove:'M3 6h18m-16 0 1 14q0 1 1 1h10q1 0 1-1l1-14M9 6V3h6v3M10 10v7m4-7v7',
 print:'M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6ZM17 11.5h1',
 download:'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
 sort:'M8 20V4L4 8m12-4v16l4-4',
 list:'M3 6h1m4 0h13M3 12h1m4 0h13M3 18h1m4 0h13'
}
export const icon=(name,size=19,cls='')=>`<svg aria-hidden="true" class="icon ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`


