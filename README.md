# Sheetwise

An offline print planner for copy shops, students and anyone checking a print job before using paper.

Download and extract the repository. Open **index.html** with **planner.js** in the same folder. No installation, network connection or document upload is required.

Enter the page count, copies, pages per side and printing mode. Use Next and Previous to inspect the front and back of each sheet within one copy.

**Example** — 13 pages, 2 copies, 2 pages per side, duplex. Each copy needs 7 printed sides across 4 sheets. Sheet 4 holds page 13 on the front and a blank back. Totals are 8 sheets and 14 printed sides.

## Assumptions

Every copy begins on a new sheet. Pages run in sequence. The preview shows page ranges, not printer orientation, booklet imposition or the actual document. Match the printer settings to the selected layout.

## Reuse and testing

Run `node test.js` with Node.js 18 or later. No packages needed.

```js
const plan = require('./planner')
const job = plan(13, 2, 2, true)
console.log(job.sheet(4)) // ['13', 'Blank']
```

Report bugs with page count, copy count, layout and expected sheet numbers. Please omit customer documents. Pull requests should include a regression test.

MIT licensed.

## Bulk jobs and paper weight

Jump to any sheet by entering its number and leaving the field. Try the last sheet before committing to a large run. The savings figure compares your job with printing one document page per sheet, single-sided.

The weight estimate uses physical sheet count × area in square metres × GSM. For example, 500 A4 sheets at 80 GSM weigh about 2.495 kg. The planner rounds up to the nearest gram and approximates US Letter as 216 × 279 mm. Weigh the finished parcel separately for shipping.

| Input | Supported values |
| --- | --- |
| Pages per copy | 1–100,000 |
| Copies | 1–10,000 |
| Pages per side | 1, 2, 4, 6 or 9 |
| Paper | A3, A4, A5 or US Letter |
| GSM | 30–500 |

The automated suite covers 1,000 layout combinations plus invalid inputs, large jobs and paper weight calculations. No external packages, tracking scripts or third-party fonts are used.
