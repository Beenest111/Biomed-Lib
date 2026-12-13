function countDrops(samples, low=0.35, high=0.65, minGapMs=120) {
  if (!Number.isFinite(low)||!Number.isFinite(high)||low>=high||!Number.isFinite(minGapMs)||minGapMs<0) throw new RangeError("Invalid thresholds or gap");
  let armed=false, last=-Infinity, previous=-Infinity;
  const events=[];
  for (const {ms,level} of samples) {
    if (!Number.isFinite(ms)||ms<=previous||!Number.isFinite(level)) throw new RangeError("Samples must be finite and strictly time ordered");
    previous=ms;
    if (level>=high) armed=true;
    else if (level<=low && armed) {
      armed=false;
      if(ms-last>=minGapMs){events.push(ms);last=ms;}
    }
  }
  return events;
}

function syntheticSamples() {
  const samples=[];
  for(let ms=0;ms<60000;ms+=10){
    const phase=ms%1000;
    const level=phase>=200&&phase<260?0.2:phase>=280&&phase<300?0.25:0.85;
    samples.push({ms,level});
  }
  return samples;
}

function selfTest(){
  const eq=(actual,expected)=>{if(JSON.stringify(actual)!==JSON.stringify(expected))throw new Error("Expected "+JSON.stringify(expected)+", got "+JSON.stringify(actual));};
  eq(countDrops(syntheticSamples()).length,60);
  eq(countDrops([{ms:0,level:0.1},{ms:10,level:0.2}]),[]);
  eq(countDrops([{ms:0,level:0.9},{ms:10,level:0.2},{ms:20,level:0.4},{ms:30,level:0.2}]),[10]);
  eq(countDrops([{ms:0,level:0.9},{ms:10,level:0.2},{ms:20,level:0.9},{ms:130,level:0.2}]),[10,130]);
  let rejected=false;try{countDrops([{ms:10,level:1},{ms:10,level:0}]);}catch(e){rejected=e instanceof RangeError;}eq(rejected,true);
  return "5 tests passed";
}

console.log(selfTest());
console.log('Synthetic drops in 60 seconds:', countDrops(syntheticSamples()).length);
