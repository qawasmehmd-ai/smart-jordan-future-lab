'use strict';
const plans={
'STOP THE LEAK':[['tank','WATER TANK'],['pipe','LEAK TUBE'],['float','FLOAT ALERT'],'Unnoticed leak'],
'Rainwater for Plants':[['roof','ROOF'],['pipe','GUTTER'],['tank','COLLECTION JAR'],'Runoff lost'],
'Tap Timer Reminder':[['tap','TAP'],['clock','TIMER CARD'],['cup','MEASURING JUG'],'Tap left running'],
'FIND THE BEST SOLAR ANGLE':[['sun','LIGHT'],['panel','TILTING PANEL'],['meter','VOLT METER'],'Fixed panel angle'],
'Sunlight Window Shade':[['sun','SUNLIGHT'],['house','SHADED ROOM'],['meter','THERMOMETER'],'Open window'],
'Daylight Desk Design':[['window','WINDOW'],['panel','REFLECTOR'],['desk','STUDY DESK'],'Dim desk'],
'LESS IDLING AT OUR SCHOOL':[['car','TOY CARS'],['road','PICK-UP BAYS'],['clock','WAIT TIMER'],'One stopping bay'],
'No-Idling School Sign':[['car','ARRIVING CAR'],['sign','NO-IDLING SIGN'],['school','SCHOOL GATE'],'No reminder'],
'Green Walking Route':[['house','HOME'],['road','SAFE CROSSING'],['school','SCHOOL'],'Unsafe route'],
'EVERY DROP TO THE ROOTS':[['tank','WATER BOTTLE'],['pipe','DRIP TUBE'],['plant','ROOT ZONE'],'Pour from above'],
'Soil Moisture Flag':[['plant','SOIL CUP'],['flag','MOISTURE FLAG'],['cup','WATER MEASURE'],'Water without check'],
'Mulch Saves Moisture':[['plant','SOIL'],['leaf','MULCH COVER'],['meter','SCALE'],'Bare soil'],
'DESIGN A BETTER RECYCLING STATION':[['card','ITEM CARDS'],['bin','PICTURE BINS'],['meter','SORTING TALLY'],'Text-only labels'],
'Bin Fullness Flag':[['bin','COLLECTION BIN'],['flag','FULLNESS FLAG'],['card','ALERT MARK'],'No fill indicator'],
'Reuse Exchange Shelf':[['card','USABLE ITEMS'],['shelf','EXCHANGE SHELF'],['card','NEW OWNER'],'Throw supplies away'],
'TRAFFIC LIGHTS THAT RESPOND':[['car','QUEUED CARS'],['signal','SMART SIGNAL'],['clock','WAIT TIMER'],'Fixed light timing'],
'Safe Crossing Countdown':[['road','CROSSING'],['clock','COUNTDOWN'],['signal','ALL-RED LIGHT'],'No time display'],
'Bus Stop Bay':[['car','TOY BUS'],['road','SIDE BAY'],['clock','WAIT TIMER'],'Bus in travel lane'],
'WARN BEFORE WATER REACHES HOMES':[['tank','RISING WATER'],['float','FLOAT ALERT'],['house','MODEL HOMES'],'No early alert'],
'Drain Blockage Alert':[['leaf','CLEAN LITTER'],['pipe','DRAIN GRATE'],['flag','WATER ALERT'],'Blocked drain'],
'Flood Barrier Test':[['tank','WATER FLOW'],['wall','CLAY BARRIER'],['house','MODEL HOUSE'],'No barrier'],
'USE FIRST, WASTE LESS':[['card','DATE CARDS'],['shelf','USE FIRST SHELF'],['clock','SEARCH TIMER'],'Mixed fridge'],
'Fridge Door Reminder':[['house','FRIDGE'],['sign','DOOR CHECKLIST'],['clock','OPEN TIME'],'No reminder'],
'Portion Planner':[['card','FOOD TOKENS'],['cup','PORTION GUIDE'],['meter','LEFTOVER COUNT'],'Free choice serving']
};
function drawSymbol(type,cx,cy,color,t){v.save();v.translate(cx,cy);v.strokeStyle=color;v.fillStyle=color;v.lineWidth=5;v.lineCap='round';v.lineJoin='round';const line=(...p)=>{v.beginPath();v.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)v.lineTo(p[i],p[i+1]);v.stroke()};const rect=(x,y,w,h)=>{v.strokeRect(x,y,w,h)};switch(type){
case 'tank':rect(-24,-28,48,56);v.fillRect(-20,8+Math.sin(t/500)*4,40,16);break;
case 'pipe':line(-27,-20,0,-20,0,13,25,13);v.beginPath();v.arc(22,27+Math.sin(t/400)*4,5,0,7);v.fill();break;
case 'float':v.beginPath();v.arc(0,14+Math.sin(t/500)*4,18,0,7);v.stroke();line(0,-4,0,-32,15,-32);break;
case 'roof':line(-30,8,0,-26,30,8);rect(-22,9,44,24);break;
case 'tap':line(-25,-15,0,-15,0,10,22,10);line(-7,-23,7,-23);v.beginPath();v.arc(22,27,5,0,7);v.fill();break;
case 'clock':v.beginPath();v.arc(0,0,25,0,7);v.stroke();line(0,-1,0,-17);line(0,0,14,7);break;
case 'sun':v.beginPath();v.arc(0,0,17,0,7);v.stroke();for(let a=0;a<8;a++){let q=a*Math.PI/4;line(Math.cos(q)*25,Math.sin(q)*25,Math.cos(q)*34,Math.sin(q)*34)}break;
case 'panel':v.save();v.rotate(-.3);rect(-30,-19,60,38);for(let i=-12;i<20;i+=16)line(i,-19,i,19);v.restore();break;
case 'meter':rect(-28,-24,56,49);rect(-19,-13,38,19);line(-14,15,14,15);break;
case 'house':case 'school':line(-30,-2,0,-30,30,-2);rect(-23,-2,46,34);rect(-7,10,14,22);break;
case 'window':rect(-27,-25,54,50);line(0,-25,0,25);line(-27,0,27,0);break;
case 'desk':line(-28,4,28,4);line(-22,4,-22,27);line(22,4,22,27);break;
case 'car':v.strokeRect(-30,-3,60,24);line(-18,-3,-6,-19,16,-19,27,-3);for(let x of [-18,18]){v.beginPath();v.arc(x,22,6,0,7);v.stroke()}break;
case 'road':line(-31,-16,31,-16);line(-31,21,31,21);for(let x=-25;x<25;x+=22)line(x,2,x+10,2);break;
case 'signal':rect(-13,-30,26,60);for(let y of [-19,0,19]){v.beginPath();v.arc(0,y,6,0,7);v.stroke()}break;
case 'sign':line(0,5,0,30);rect(-27,-27,54,33);line(-17,-16,17,-16);break;
case 'plant':line(0,25,0,-12);v.beginPath();v.ellipse(-13,-8,16,8,-.5,0,7);v.stroke();v.beginPath();v.ellipse(13,-17,16,8,.5,0,7);v.stroke();break;
case 'leaf':v.beginPath();v.ellipse(0,0,24,13,-.6,0,7);v.stroke();line(-17,14,18,-18);break;
case 'flag':line(-22,29,-22,-27,23,-27,12,-8,-22,-8);break;
case 'cup':line(-23,-24,-17,27,17,27,23,-24);line(-25,-24,25,-24);break;
case 'bin':rect(-25,-18,50,49);line(-32,-20,32,-20);line(-18,-28,18,-28);break;
case 'shelf':rect(-29,-27,58,55);line(-29,0,29,0);break;
case 'card':rect(-25,-26,50,52);line(-15,-11,15,-11);line(-15,1,15,1);line(-15,13,8,13);break;
case 'wall':rect(-27,-27,54,55);line(-27,0,27,0);line(0,-27,0,0);break;
}v.restore()}
diagram=function(x,phase,t){const c=colors[x.issue],plan=plans[x.title]||plans[x.issue],nodes=plan.slice(0,3);rounded(42,115,515,480,'#11312d');v.strokeStyle='#467864';v.lineWidth=3;v.strokeRect(55,128,490,454);v.fillStyle=c;v.font='700 18px Consolas';v.fillText(x.issue.toUpperCase()+' / IDEA '+(active%3+1),72,165);v.fillStyle='#d7f4e4';v.font='700 23px Arial';v.fillText(phase==='trial'?'THE EXPERIMENT':phase==='build'?'BUILD THIS MODEL':'THE DESIGN',72,203);
 if(phase==='trial'){rounded(75,230,210,230,'#26393b');rounded(315,230,210,230,'#1c5c47');v.fillStyle='#d9f3e7';v.font='700 18px Arial';v.fillText('A · BASELINE',90,260);v.fillText('B · SOLUTION',329,260);drawSymbol(nodes[0][0],180,342,'#9dbab1',t);drawSymbol(nodes[1][0],421,342,c,t);v.font='16px Arial';lines(plan[3],90,408,180,16,2);lines(x.title,330,408,170,16,2);v.fillStyle='#7cf4cf';v.font='700 18px Consolas';v.fillText('KEEP THE TEST FAIR · MEASURE BOTH',78,523)}
 else{nodes.forEach((n,i)=>{const bx=75+i*155;rounded(bx,245,135,215,'#174237');drawSymbol(n[0],bx+67,322,c,t);v.fillStyle='#e5fff1';v.font='700 15px Arial';v.textAlign='center';v.fillText(n[1],bx+67,416);v.textAlign='left';if(i<2){v.fillStyle=c;v.font='26px Arial';v.fillText('→',bx+138,350)}});v.fillStyle='#94c6b0';v.font='17px Consolas';v.fillText(phase==='build'?'ASSEMBLE ONE PART AT A TIME':'A PHYSICAL MODEL YOU CAN MAKE',75,523)}};
