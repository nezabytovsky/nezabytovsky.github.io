var e=`// Shared paper grain for Ink on Paper and Living Ink.
float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
  q += dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
float noise(vec2 p) {
  vec2 i=floor(p), f=fract(p);
  f=f*f*(3.0-2.0*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
             mix(hash(i+vec2(0,1)),hash(i+1.0),f.x),f.y);
}

vec2 fibreCoordinates(vec2 p) {
  float bend=.038*noise(p*10.0)+.054*sin(p.x*6.1);
  return vec2(p.x,p.y+.32*p.x+bend);
}
`;export{e as t};