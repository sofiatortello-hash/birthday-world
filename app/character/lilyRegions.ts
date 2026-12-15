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
