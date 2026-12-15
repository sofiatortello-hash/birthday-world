// Coordinates traced against preset-1.png (256 x 256).
export function lilyDressMask(source:ImageData):ImageData{
 const {width,height,data}=source;
 if(width!==256||height!==256)throw new Error("Expected original Lily sprite");
 const polygon=[[150,146],[170,138],[184,145],[190,169],[204,192],[201,206],[180,214],[153,211],[140,201],[146,180]];
 const mask=new ImageData(width,height);
 for(let y=138;y<215;y++)for(let x=140;x<205;x++){
 let inside=false;
 for(let i=0,j=polygon.length-1;i<polygon.length;j=i++){
 const [a,b]=polygon[i],[c,d]=polygon[j];
 if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)inside=!inside;
 }
 const k=(y*width+x)*4;const [r,g,b]=[data[k],data[k+1],data[k+2]];
 if(inside&&data[k+3]&&r>110&&g>75&&r>g&&g>b*1.35&&g/r>.53)mask.data[k+3]=255;
 }
 return mask;
}
export function tintLilyDress(source:ImageData,target:readonly [number,number,number]):ImageData{
 const mask=lilyDressMask(source);const result=new ImageData(new Uint8ClampedArray(source.data),source.width,source.height);
 for(let i=0;i<result.data.length;i+=4){if(!mask.data[i+3])continue;const light=(source.data[i]*.299+source.data[i+1]*.587+source.data[i+2]*.114)/170;for(let c=0;c<3;c++)result.data[i+c]=Math.min(255,Math.round(target[c]*light));}
 return result;
}

export function tintLilyHair(source:ImageData,target:readonly [number,number,number]):ImageData{
 if(source.width!==256||source.height!==256)throw Error("Expected original Lily sprite");
 const result=new ImageData(new Uint8ClampedArray(source.data),256,256);
 for(let y=30;y<161;y++)for(let x=49;x<211;x++){
 const i=(y*256+x)*4;const [r,g,b,a]=source.data.slice(i,i+4);
 const face=x>=139&&x<=190&&y>=99;
 if(!a||face||r<75||r<g*1.38||g<b*1.12||g/r>.72||b/r>.59)continue;
 if(y>132&&x>137&&x<193)continue;
 const light=(r*.299+g*.587+b*.114)/112;
 for(let c=0;c<3;c++)result.data[i+c]=Math.min(255,Math.round(target[c]*light));
 }
 return result;
}

export function tintLilyFace(source:ImageData,part:"skin"|"eyes",target:readonly [number,number,number]):ImageData{
 if(source.width!==256||source.height!==256)throw Error("Expected original Lily sprite");
 const result=new ImageData(new Uint8ClampedArray(source.data),256,256);
 for(let y=90;y<150;y++)for(let x=137;x<194;x++){
 const i=(y*256+x)*4;const r=source.data[i],g=source.data[i+1],b=source.data[i+2];
 if(!source.data[i+3])continue;
 const skin=r>155&&g>100&&r>g&&g>b&&g/r>.59&&b/r>.36;
 const eyes=y>=105&&y<=132&&g>r*1.08&&g>b*1.08&&g>45;
 if(part==="skin"?!skin:!eyes)continue;
 const light=(r*.299+g*.587+b*.114)/(part==="skin"?190:100);
 for(let c=0;c<3;c++)result.data[i+c]=Math.min(255,Math.round(target[c]*light));
 }
 return result;
}
