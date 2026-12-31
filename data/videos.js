export const oil = {
 id:'oli', topic:'pelumasan', mode:'uji', youtubeId:'iKvONDNBLTA', credit:'Ford UK',
 language:'Inggris', version:1, simulationDuration:12,
 cues:[{
  id:'oli-uji-1', at:5, replayFrom:0,
  question:'Apa yang diperiksa dengan batang pengukur oli?',
  choices:[
   {id:'level',label:'Ketinggian oli',correct:true,why:'Jejak oli dibandingkan dengan dua tanda pada batang.'},
   {id:'grade',label:'Kelas kekentalan oli',correct:false,why:'Kelas kekentalan dibaca pada label SAE di kemasan. Batang pengukur menunjukkan ketinggian oli.'}
  ]
 }]
}
export const source='https://www.youtube.com/watch?v='+oil.youtubeId
