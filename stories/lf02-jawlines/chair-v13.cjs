// Original ink drawings. Chair proportions and joinery after the Amsterdam 1781
// plate reproduced in Van Deinsen and Dietz, Fig 5.2. Close-ups are schematic.
const {Path2D}=require('@napi-rs/canvas')
const ink='#211f1c',paper='#faf5e9', cache=new Map()
function path(d){
 if(!cache.has(d))cache.set(d,new Path2D(d))
 return cache.get(d)
}
module.exports=function(g,mode,t){
 const ease=(a,b)=>{let u=Math.min(1,Math.max(0,(t-a)/(b-a)));return u*u*(3-2*u)}
 const group=(x,y,z,f,alpha=1,r=0)=>{
   if(alpha<=0)return
   g.save();g.translate(x,y);g.scale(z,z);g.rotate(r);g.globalAlpha*=alpha;f();g.restore()
 }
 const pen=(d,w=1.65,fill=null,col=ink)=>{
   const p=path(d)
   if(fill){g.fillStyle=fill;g.fill(p)}
   if(w){g.lineWidth=w;g.strokeStyle=col;g.stroke(p)}
 }
 const white=(d,w)=>pen(d,w,paper),solid=d=>pen(d,0,ink)
 const stroke=(x,y,a,b,w=1,col=ink)=>{
   g.beginPath();g.moveTo(x,y);g.lineTo(a,b);g.lineWidth=w;g.strokeStyle=col;g.stroke()
 }
 const dot=(x,y,r,c=ink)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()}
 const clip=(d,f)=>{g.save();g.clip(path(d));f();g.restore()}
 const hatch=(d,x,y,width,height,step=4,tilt=-.48,w=.8)=>{
   clip(d,()=>{for(let i=-Math.abs(height*tilt);i<width+Math.abs(height*tilt);i+=step)
   stroke(x+i+.39*Math.sin(i*31),y,x+i+height*tilt+.26*Math.cos(i),y+height,w*(1+.25*Math.sin(i)))})
 }
 const wood=(d,x,y,w,h)=>{
   white(d,2.3);hatch(d,x,y,w,h,5,.017,.55)
   clip(d,()=>{for(let i=0;i<h;i+=5)stroke(x+w*.52,y+i,x+w+1,y+i-5,.8)})
 }
 function man(){
   // Bust. Shoulder farthest left at -173, ear at -74.
   white('M-42 147 Q-36 186 -50 197 C-98 223 -158 210 -169 250 Q-176 267 -173 316 C-94 351 100 327 174 310 C171 267 166 236 139 228 Q63 210 47 195 Q40 173 44 146Z',2.35)
   hatch('M-41 147 L-43 193 Q-29 218 31 205 L43 148Z',-50,140,100,78,3,.33)
   solid('M-41 150 Q-15 194 41 153 Q22 185 -12 191Z')
   pen('M-37 161 Q-32 186 -21 198 M36 169 Q29 192 17 200 M-22 203L-2 212 14 208',.8)
   const shirt='M-52 194 C-82 217 -155 204 -168 246 Q-176 269 -173 316 Q-15 353 174 310 Q170 234 136 226 L49 195 Q42 254 -52 194Z'
   white(shirt,2.3)
   hatch('M-166 246 L-129 222 Q-157 246 -127 323 L-172 315Z M-126 322 L-95 266 -113 324 M136 226 Q151 260 133 316L174 309 Q175 233 136 226 M63 327 L100 283 88 324Z',-180,210,360,119,3.6,.45,1.05)
   solid('M-138 234 Q-165 253 -153 306 Q-155 261 -138 234 M-120 286L-132 323 -139 322Z M138 264 Q147 278 136 315L143 315Z M-48 200 Q5 269 63 205 Q31 252 4 252 Q-34 246 -48 200')
   pen('M-58 197 C-49 232 22 272 61 200 M-126 225 Q-108 223 -87 215 M123 232 L78 217 M124 246L95 229 M-159 249Q-168 273 -165 296 M-146 245L-152 264 M-138 308L-122 264 M-113 291L-83 255 M151 251 Q163 267 160 302 M92 318L107 297 M119 263 L130 281',1.15)
   for(let i=0;i<18;i++)stroke(-45+i*5.5,214+21*Math.sin(i*.179),-47+i*5.55,218+21*Math.sin(i*.179),.9)
   // Ears, face, brow and planes of the cheek.
   white('M-56 95 C-82 65 -77 126 -57 130 L-49 121 M54 94 C78 68 79 129 52 129',2)
   pen('M-69 100 Q-66 91 -60 112 L-64 114 -59 120 M68 99Q62 93 58 110 L62 111 58 119',1.2)
   white('M-58 86 C-72 -8 61 -4 60 66 L56 115 Q52 145 42 153 L18 173 Q1 182 -16 174 L-43 154 Q-56 142 -58 86Z',2.2)
   hatch('M-60 58 L-39 48 Q-63 84 -35 129 L-44 118 Q-39 155 -5 175 L-42 155 -53 130Z M53 84 L59 81 L54 127 L44 150 22 165 Q51 126 53 84Z M-11 160 L11 159 3 164Z',-64,40,125,140,3.2,.4,.78)
   solid('M-45 87Q-34 77 -13 85L-10 90Q-31 84 -45 87 M11 89Q14 79 38 83L44 87 Q28 85 11 89')
   for(let s of [-1,1]){
     g.save();g.scale(s,1)
     pen('M15 100 Q24 92 38 98 M17 101Q27 104 33 101 M18 94Q31 89 38 95 M23 108L34 105 M42 98L46 96 M37 115L46 108',1.05)
     dot(26,98.9,3.55);dot(25,98,1,paper)
     g.restore()
   }
   pen('M-7 95 Q-6 107 -12 119 Q-16 126 -6 126 L0 129 7 126 Q16 127 12 120 M-5 120L2 101 M-17 130Q-26 137 -25 145 M17 129L24 139 M-12 150Q-4 154 9 151 M-15 72 Q0 70 15 72 M-29 66Q-2 63 6 65',1)
   solid('M-20 145 Q-4 139 0 142 Q5 140 20 145 Q9 144 1 146Z M-9 126Q-7 122 0 128 M5 127 Q8 122 11 125')
   const hair='M-59 99 Q-70 77 -65 57 C-79 33 -56 19 -48 22 Q-48 8 -26 13 Q-12 -3 8 8 Q34 -1 42 17 Q70 19 60 44 Q72 56 56 96 L50 66 Q39 61 37 43 Q6 55 -22 48 Q-36 48 -42 45 Q-43 65 -51 66L-54 101Z'
   solid(hair)
   clip(hair,()=>{for(let i=0;i<25;i++){
     group(-60+i*5.5,11+Math.abs(i-13)*1.5,1,()=>pen('M0 25Q-16 8 12 -5 M-1 32 Q3 26 7 26 M-4 42L-6 58',.76,null,paper),.92,.23*Math.sin(i*.56))
   }})
   pen('M-64 39Q-74 25 -54 20 M-30 12Q-25 1 -10 5 M33 14Q53 8 55 20 M32 42Q16 59 -14 53 M-49 44 Q-44 57 -51 61',1.1)
 }
 function wall(){
   const arrive=ease(.35,2.6),bump=14*(ease(2.62,2.82)-ease(2.82,3.26))
   group(1202-214*arrive+bump,103,1.95,man)
   pen('M647 104 L650 428 648 757 M622 132L621 707',5)
   for(let i=0;i<65;i++){
     let y=171+8.8*i
     stroke(644,y,546+29*Math.sin(i*.5),y+44+Math.cos(i)*20,2)
   }
   group(651,303,1,()=>{stroke(10,0,171,0,2.6);solid('M4 0L27 -8 24 0 27 8Z M180 0L156 -8 160 0 156 8Z')},ease(2.9,3.35))
   group(649,627,1,()=>pen('M-26 -20L-66 -59 M-34 0L-94 0 M-24 14L-55 48',5),ease(2.48,2.61)*(1-ease(3.26,3.7)))
 }
 function chair(){
   for(let i=0;i<17;i++)stroke(27+38*Math.sin(i*15),439+i*.95,164+39*Math.cos(i),433+i*.97,.78)
   solid('M-20 424L3 430 34 426 4 421Z M113 459L145 466 158 463 140 456Z M167 446L211 443 202 436Z')
   white('M4 408L99 391 199 427 199 436 98 401 5 417Z')
   hatch('M4 408L99 391 199 427 199 436 98 401 5 417Z',1,391,200,45,3,-.4)
   white('M101 396L106 211 Q117 215 119 201 L120 190 Q142 184 179 200 L181 218 Q181 225 203 231 L201 445 190 445 190 238 Q168 234 168 214 L168 207 Q146 198 130 201 Q132 225 116 223 L113 400Z',2.4)
   hatch('M104 398 L106 211 114 216 113 398 M190 230 L198 232 195 444 189 444 M120 191Q146 186 178 201L178 205Q150 194 120 197Z',99,185,110,265,3.15,-.5,1.1)
   white('M0 44 C-1 3 103 -9 104 36L99 37C100 1 4 8 5 45Z',2)
   wood('M-4 40L7 40 7 429 -5 430Z',-5,40,13,390)
   wood('M95 34L106 33 102 405 92 402Z',93,33,14,375)
   for(let x of [2,100]){dot(x,48,2.6);dot(x-.6,47.4,.84,paper)}
   const panel='M8 89 Q51 41 95 80L94 178 74 180 C74 134 28 138 29 184L7 186Z'
   white(panel,2.1);hatch(panel,5,60,92,130,3.25,.015,.74)
   pen('M10 92 Q51 48 93 83 M50 68L50 148 M7 153L94 147 M7 149L94 143 M24 184Q25 152 44 151 M59 150Q75 154 78 178',1.25)
   dot(51,114,10);dot(51,114,8.6,paper)
   pen('M49 107Q38 120 56 121',1)
   white('M-4 324L96 308 198 345 142 366 -4 331Z',2.3)
   white('M-4 331L142 366 198 345 198 352 142 375 -4 339Z',1.7)
   hatch('M-4 331L142 366 198 345 198 352 142 375 -4 339Z',-4,328,205,50,3,.37,1.25)
   pen('M10 326L95 313 169 339 M31 329L101 319 M66 335L127 326 M80 343L117 336 M118 351L165 340 M138 378L138 460',.8)
   wood('M132 312 C151 329 113 343 136 369 L134 465 146 466 148 367 C129 349 160 335 143 308Z',129,307,19,162)
   white('M129 317C158 322 154 296 204 287L204 297 C164 303 166 332 130 326Z',2.1)
   pen('M136 322C160 326 166 298 201 293 M137 364Q124 345 140 333',1.2)
   pen('M3 148L136 317 M101 141L196 285',2)
   for(let [x,y] of [[3,148],[136,317],[101,141],[196,285]])dot(x,y,2.65)
 }
 function fitting(){
   group(1340-106*ease(5.4,7.8),142,1.72,man,ease(3.4,4.7))
   group(1108,129,1,()=>{
    white('M0 0L-14 2 -15 350 -1 348Z',4)
    pen('M-13 82L0 67 M-13 93L0 78 M-14 303L0 284 M-14 312L0 294',1.8)
    white('M-36 6L-13 0 -14 356 -38 359Z',4)
    hatch('M-36 6L-13 0 -14 356 -38 359Z',-40,0,30,360,6,-.62,2)
    pen('M-128 352Q-130 312 -91 311L-36 312 -36 359 -94 360Q-129 366 -128 352Z',3)
    pen('M-115 350L-63 345 M-101 338L-44 331 M-74 353L-46 350',1.8)
   },ease(3.2,4.1))
   group(0,0,1,()=>{g.setLineDash([9,12]);pen('M575 343Q803 275 981 447',2.7)},ease(4,4.8)*(1-ease(7.7,8.5)))
 }
 function candle(){
   const k=2*Math.sin(t*15)
   group(1510,257,1.27,()=>{
    for(let i=0;i<16;i++){let a=i*Math.PI/8;stroke(Math.cos(a)*35,Math.sin(a)*42,Math.cos(a)*(i%2?50:69+k),Math.sin(a)*(i%2?57:73),1.5)}
    group(0,3,1,()=>{solid('M0 27C-33 15 2 -13 -6 -48 Q30 21 0 27');white('M0 26Q-11 20 0 -6 Q10 18 0 26',0)},1,.04*k)
    pen('M0 19L-2 41',3)
    white('M-17 40 Q-2 46 16 38 L18 199 -18 199Z',3)
    hatch('M-16 42L-6 47 -9 199 -18 199Z',-20,40,25,165,4,-.45)
    pen('M-16 57Q-10 46 -3 56L1 75Q5 82 7 60L14 53 M10 88L11 178',1.4)
    white('M-38 186Q0 196 38 185 L35 201Q9 210 9 232 Q36 248 13 265 Q5 303 61 315 Q96 338 0 341 Q-99 335 -61 315 Q-6 309 -13 265 Q-34 248 -9 232 Q-9 211 -35 201Z',3)
    hatch('M-39 188L3 198 -2 287 -18 314 39 320 -67 331 -66 314 -16 283 -24 241 -15 219Z',-70,188,120,164,4,-.55,1.4)
    pen('M-35 200Q0 207 32 200 M-13 230L11 230 M-17 265L13 265 M-56 314Q0 326 57 314 M-65 329Q0 342 66 326',2)
   })
 }
 function portrait(trace){
   // External paper and lead, with the contour resolved in pen order.
   white('M-33 -24L237 -25 240 273 -36 270Z',2.5)
   white('M-25 -17 L230 -18 232 265 -28 264Z',1.3)
   white('M-14 0L205 -8 212 235 197 251 -7 256Z',1.4)
   pen('M212 235L194 237 197 251 M-24 23L-15 11 M-23 32L-15 21 M212 72L229 51 M212 81L229 60',1)
   const edge='M51 224 C57 204 63 188 50 171 Q42 168 43 157 C-30 48 86 -6 138 34 Q163 39 158 56 Q170 73 169 88 L166 95 Q168 104 186 122 Q189 130 170 131 L171 139 Q177 143 166 147 Q174 152 168 155 Q164 159 167 165 C175 186 160 184 135 183 Q111 184 133 218'
   const a=trace?ease(1.6,2.5)*(1-.94*ease(7.5,9)):1
   group(0,0,1,()=>solid(edge+'Z'),a)
   let u=trace?ease(2.45,7.94):1
   if(trace){
    // Sample the actual Bezier segments so the tip tracks the trace even
    // around the small changes of direction at the lips.
    const marks=[],seg=edge.match(/[MCQL][^MCQL]*/g)
    let x=0,y=0,length=0
    for(const p of seg){
      const coords=p.slice(1).trim().split(/ +/).map(Number),start=[x,y]
      for(let j=1;j<=24;j++){
        let v=[...start,...coords],a=j/24
        while(v.length>2)v=v.slice(0,-2).map((n,k)=>n*(1-a)+a*v[k+2])
        if(p[0]!=='M')length+=Math.hypot(x-v[0],y-v[1])
        ;[x,y]=v
        marks.push([length,x,y])
      }
    }
    const [,tx,ty]=marks.find(m=>m[0]>=length*u)
    x=tx;y=ty
    g.save();g.setLineDash([length*u+.01,1000]);pen(edge,2.4);g.restore()
    group(x,y,1,()=>{white('M0 0L25 -15 147 -15 148 -1 25 -1Z',1.5);solid('M0 0L11 -7 12 -1Z M26 -1L25 -6 147 -6 147 -1Z');pen('M24 -14L28 -11 24 -6 M28 -11L145 -11',.9)},ease(2,2.45)*(1-ease(7.8,8.3)),-.09-.5*Math.max(0,1-u*2))
   }
 }
 function book(y,x){
   group(x,y,1,()=>{
    white('M0 0 L251 -18 329 10 330 60 73 81 Q-17 66 0 0Z',4)
    white('M77 36L323 15 324 53 76 74Z',2.5)
    pen('M0 0L77 29 329 10 M76 30Q62 50 74 79 M12 1Q-13 42 18 65 M62 28Q43 55 60 76',2.6)
    for(let i=0;i<9;i++)stroke(79+9*Math.sin(i),40+i*3.6,277+39*Math.sin(i*2),24+i*3.6,1)
    hatch('M12 7L64 27Q43 53 62 74L14 63Q-3 42 12 7Z',0,0,80,78,4,.3,1.6)
   })
 }
 function tape(){
   // Window and floor in the same light direction as the taper.
   group(1270,126,1,()=>{
     white('M0 0L337 -23 335 409 -3 438Z',4)
     pen('M17 15L320 -4 318 394 15 420Z M28 25L158 15 158 183 28 194Z M176 14L307 6 307 172 176 182Z M27 212L158 200 158 394 27 405Z M177 199L306 190 306 382 177 393Z',3)
     for(let i=0;i<7;i++)stroke(42+i*5,122+i*6,98+i*8,50+i*3,1.6)
     pen('M210 328L289 234 M236 311L291 246 M192 131L262 43 M193 142L238 85',1.5)
     white('M-3 438L335 409 389 422 389 442 34 472 -36 453Z',3.7)
     pen('M-36 453L389 422 M34 472L34 450',2)
     hatch('M-36 453L389 422 389 442 34 472Z',-36,420,430,60,5,-.65,1.7)
   })
   pen('M205 626L780 592 M338 731L846 675 M482 775L934 720 M320 663L860 616 M308 623L391 658 M615 708L722 752 M1160 612L1627 580 M1294 657L1700 612',2)
   white('M786 444L1108 425 1250 478 1250 510 875 543 786 495Z',4)
   pen('M786 444L875 509 1250 478 M875 509L875 543',3)
   wood('M794 499L833 521 833 694 794 677Z',794,499,40,200)
   wood('M875 543L922 539 922 744 875 749Z',875,540,48,210)
   wood('M1199 516L1244 511 1244 703 1200 711Z',1199,510,48,205)
   hatch('M787 445L875 509 875 542 786 495Z',780,441,100,102,5,-.45,1.6)
   book(415,833);book(356,819)
   let s=ease(7.95,9.3)
   group(996+127*(1-s),373-12*(1-s)-8*Math.sin(s*Math.PI),1,()=>{
     white('M-60 0L-64 -232Q-65 -251 -47 -254L53 -263Q74 -264 75 -241 L80 -18Q80 -3 64 -2L-42 9Q-60 10 -60 0Z',4)
     solid('M-53 -7L-56 -235 Q-56 -245 -46 -246L46 -254Q61 -255 61 -243 L67 -22 Q66 -10 54 -10L-42 0Q-52 0 -53 -7')
     white('M-47 -32L-51 -223 55 -230 60 -42Z',0)
     dot(5,-238,4,paper);dot(7,-21,8,paper)
     pen('M-38 -155L1 -205 M-35 -145L-6 -184 M7 -63L46 -113 M31 -73L43 -87',1.8)
   },s,.48*(1-s)-.12)
   for(let i=0;i<2;i++){
     let p=ease(10.35+i*.96,11.2+i*1.23)
     group(358+120*i,640+89*i,1,()=>{
       clip('M-10 -60H'+(231*p)+'V48H-10Z',()=>{
         solid('M0 -14L206 -34 211 -31 212 -36 224 -36 221 -10 8 9Z M192 -52L217 -54 230 15 205 19Z')
         pen('M10 -8L157 -20 M37 1L119 -8 M210 -45L220 4',1.45,null,paper)
       })
     },p)
   }
 }
 g.save();g.lineJoin='round';g.lineCap='round'
 g.beginPath();g.rect(125,75,1670,710);g.clip()
 if(mode==='wall')wall()
 if(mode==='arch'){group(493,95,1.44,chair);fitting()}
 if(mode==='trace'||mode==='chair'){
   const show=mode==='trace'?ease(1.07,1.98):1
   candle()
   for(let i=0;i<6;i++)stroke(1452,244+i*5,595+347*show,188+i*26,1.3)
   group(522+347*show,95,1.44,chair)
   group(305,155,2.07,()=>portrait(mode==='trace'),show,mode==='chair'?-.038*ease(1.5,6):0)
 }
 if(mode==='tape')tape()
 g.restore()
}
