function plan(pages, copies, perSide, duplex) {
  if (!Number.isInteger(pages) || pages < 1 || pages > 100000 ||
      !Number.isInteger(copies) || copies < 1 || copies > 10000 ||
      ![1,2,4,6,9].includes(perSide) || typeof duplex !== 'boolean')
    throw new RangeError('Check page count, copies and layout.')
  const sides = Math.ceil(pages / perSide)
  const sheets = duplex ? Math.ceil(sides / 2) : sides
  function face(i) {
    const first = i * perSide + 1
    const last = Math.min(first + perSide - 1, pages)
    return first > pages ? 'Blank' : first === last ? String(first) : first + '–' + last
  }
  return {
    sheets: sheets * copies, printedSides: sides * copies, perCopy: sheets,
    sheet(number) {
      if (!Number.isInteger(number) || number < 1 || number > sheets) throw new RangeError('Invalid sheet')
      const i = (number - 1) * (duplex ? 2 : 1)
      return [face(i), duplex ? face(i + 1) : 'Blank']
    }
  }
}
if (typeof module !== 'undefined') module.exports = plan

// Round up to the next whole gram once, after summing the entire print run.
function paperGrams(sheets, widthMm, heightMm, gsm) {
  const inputs = [sheets, widthMm, heightMm, gsm]
  const product = inputs.reduce((a,b) => a*b, 1)
  if (!inputs.every(x => Number.isSafeInteger(x) && x > 0) || !Number.isSafeInteger(product))
    throw new RangeError('Invalid paper dimensions, sheet count or paper weight.')
  return Math.ceil(product / 1000000)
}
if (typeof module !== 'undefined') module.exports.paperGrams = paperGrams
