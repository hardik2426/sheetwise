const assert = require('node:assert/strict')
const plan = require('./planner')
const example = plan(13,2,2,true)
assert.equal(example.sheets,8)
assert.equal(example.printedSides,14)
assert.deepEqual(example.sheet(4),['13','Blank'])
assert.throws(()=>example.sheet(5),RangeError)
for(const bad of [0,-1,1.2,NaN,100001])assert.throws(()=>plan(bad,1,1,true),RangeError)
for(const duplex of [true,false])for(const size of [1,2,4,6,9])for(let pages=1;pages<=100;pages++){
  const p=plan(pages,3,size,duplex)
  let count=0, sides=0
  for(let i=1;i<=p.perCopy;i++){
    const faces=p.sheet(i)
    if(!duplex)assert.equal(faces[1],'Blank')
    for(const face of faces){
      if(face==='Blank')continue
      sides++
      const [a,b=a]=face.split('–').map(Number)
      assert.equal(a,count+1)
      assert.equal(b,Math.min(count+size,pages))
      count=b
    }
  }
  assert.equal(count,pages)
  assert.equal(p.printedSides,3*sides)
  assert.equal(p.sheets,3*Math.ceil(pages/(size*(duplex?2:1))))
}
console.log('1,000 layout cases and boundary checks passed')
const {paperGrams} = plan
assert.equal(paperGrams(500,210,297,80),2495)
assert.equal(paperGrams(1,210,297,100),7)
assert.equal(paperGrams(100,297,420,100),1248)
assert.throws(()=>paperGrams(0,210,297,80),RangeError)
assert.throws(()=>paperGrams(10,210,297,-90),RangeError)
assert.equal(plan(100000,10000,1,false).sheets,1000000000)
console.log('Paper weight and large job checks passed')
