const model=require('./model.js');
const assert=require('node:assert/strict');
const run=(cost, grant, share, money)=>model.run([cost, grant, share, money]);
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-8);
const base=run(30,60,75,145);
const taxOnly=run(30,60,0,145);
// At 60% coverage the changes in the six outside options are 0, 12, 18, 18, 18, 18.
assert.deepEqual(base.metrics.map(m=>m[1]),['€120.00k','€33.60k','€153.60k']);
assert.deepEqual(taxOnly.metrics.map(m=>m[1]),['€120.00k','€8.40k','€128.40k']);
assert.equal(base.verdict,'Lost receipts put the programme over budget');
assert.equal(taxOnly.verdict,'The budget covers both costs');
assert.equal(run(30,60,0,120).verdict,'Lost receipts put the programme over budget');
assert.equal(run(5,100,100,57).verdict,'The budget covers both costs');
assert.match(run(50,0,100,0).detail,/reservation fee exceeds/);
for(let c=5;c<=50;c+=5){
  const paths=[0,50,100].map(share=>run(c,0,share,145).lines);
  for(const [i,pct] of base.labels.entries()){
    const [tax,half,full]=paths.map(lines=>lines[0][1][i]);
    const direct=12+6*c*pct/100;
    near(paths[0][1][1][i],direct);
    near((tax+full)/2,half);
    near(tax-direct,0.2*(full-direct));
    assert.ok(full>=tax&&tax>=direct);
    if(i>0)assert.ok(full>paths[2][0][1][i-1]);
  }
}
