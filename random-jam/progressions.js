export const modes=[[0,2,4,5,7,9,11],[0,2,3,5,7,9,10],[0,1,3,5,7,8,10],[0,2,4,6,7,9,11],[0,2,4,5,7,9,10],[0,2,3,5,7,8,10],[0,1,3,5,6,8,10],[0,2,3,5,7,9,11],[0,1,3,5,7,9,10],[0,2,4,6,8,9,11],[0,2,4,6,7,9,10],[0,2,4,5,7,8,10],[0,2,3,5,6,8,10],[0,1,3,4,6,8,10],[0,2,3,5,7,8,11],[0,1,3,5,6,9,10],[0,2,4,5,8,9,11],[0,2,3,6,7,9,10],[0,1,4,5,7,8,10],[0,3,4,6,7,9,11],[0,1,3,4,6,8,9]];
export const modeNames=['Ionian','Dorian','Phrygian','Lydian','Mixolydian','Aeolian','Locrian','Melodic Minor','Dorian b2','Lydian Augmented','Lydian Dominant','Mixolydian b6','Locrian natural2','Altered','Harmonic Minor','Locrian natural6','Ionian #5','Dorian #4','Phrygian Dominant','Lydian #2','Super Locrian bb7'];
export const patterns=[
[[0,'M'],[9,'m'],[5,'M'],[7,'M']],
[[2,'m9'],[7,'13'],[0,'M9'],[0,'M7']],
[[2,'m7b5'],[7,'7alt'],[0,'m9'],[0,'m6']],
[[0,'M7'],[9,'7b13'],[2,'m9'],[7,'13']],
[[2,'m9'],[1,'7#11'],[0,'M9'],[9,'7alt']],
[[4,'7'],[9,'7'],[2,'7'],[7,'7']],
[[0,'M9'],[8,'M7'],[5,'m9'],[0,'M7']],
[[0,'M7'],[1,'dim7'],[2,'m7'],[7,'7']],
[[0,'M7'],[3,'7'],[8,'M7'],[11,'7'],[4,'M7'],[7,'7'],[0,'M7'],[0,'M7']]];
export function generate(key=0,bars=8,level=5){const pool=patterns.slice(0,[1,3,4,8,9][level-1]||9);const p=pool[Math.floor(Math.random()*pool.length)];return Array.from({length:bars},(_,i)=>({root:(key+p[i%p.length][0])%12,quality:p[i%p.length][1]}))}
export function modal(key,mode,bars=8){const s=modes[mode];return Array.from({length:bars},()=>({root:key,intervals:[0,s[2],s[4],s[6],s[1]+12,s[3]+12,s[5]+12],mode:modeNames[mode]}))}
