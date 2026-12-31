const filled=s=>typeof s==='string' && s.trim().length>0
function unique(items){
 return items.every(i=>filled(i.id)) && new Set(items.map(i=>i.id)).size===items.length
}
export function validate({id,cues},duration){
 if(!filled(id)||!Number.isFinite(duration)||!cues.length||!unique(cues)) throw Error('Data demonstrasi tidak lengkap.')
 let last=0
 for(const {at,replayFrom,question,choices} of cues){
  if(!Number.isFinite(at)||at<=last||at>=duration||!Number.isFinite(replayFrom)||replayFrom<0||replayFrom>=at||
     !filled(question)||choices.length<2||!unique(choices)||choices.filter(c=>c.correct).length!==1||
     !choices.every(c=>filled(c.label)&&filled(c.why)&&typeof c.correct==='boolean'))
    throw Error('Periksa waktu dan pilihan demonstrasi.')
  last=at
 }
}
export function session(cues){
 const done=new Set()
 let active=null, answered=false, seeking=null
 return {
  tick(time){
   if(active) return
   if(seeking!==null && time>=seeking) return
   seeking=null
   const cue=cues.find(c=>time>=c.at&&!done.has(c.id))
   if(!cue)return
   active=cue
   return {cue,missed:time-cue.at>0.65}
  },
  answer(id){
   const choice=active?.choices.find(c=>c.id===id)
   if(!choice||answered)return
   done.add(active.id)
   answered=true
   return choice
  },
  resume(replay){
   if(!active||(!answered&&!replay))return
   const from=replay?active.replayFrom:null
   if(!answered)seeking=active.at
   active=null
   answered=false
   return from
  },
  reset(){
   done.clear()
   active=null
   answered=false
   seeking=cues[0].at
  }
 }
}
