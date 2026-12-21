import test from 'node:test';
import assert from 'node:assert/strict';
import {ranked} from '../site/core.mjs';

test('display budget includes delivery and fees before applying the row limit',()=>{
  const now=Date.parse('2026-12-21T08:00:00Z');
  const offer={player:'zidane',category:'card',title:'Signed card',currency:'EUR',
    price:360,shipping:10,fees:5,shipsToPL:true,saleType:'fixed',lastSeen:new Date(now).toISOString()};
  const data={rates:{values:{EUR:4}},offers:[
    {...offer,id:'at-limit'},
    {...offer,id:'over-limit',fees:5.01},
    {...offer,id:'partial',price:350,shipping:null,fees:null},
  ]};
  const filters={player:'zidane',category:'card',maxPLN:1500};
  assert.deepEqual(ranked(data,filters,now).map(row=>row.id),['partial','at-limit']);
});
