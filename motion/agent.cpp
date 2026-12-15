// SPDX-License-Identifier: MIT
// Optional renderer for the duck close-up. The web demo uses duck.js instead.
// Compile with a C++17 compiler. See motion/README.md for the two output modes.
#include <algorithm>
#include <cmath>
#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <fstream>
#include <string>
#include <vector>

namespace rig {
using namespace std;
using F = double;
using RGB = uint32_t;
constexpr F PI = 3.14159265358979323846;
static F mix(F a, F b, F p) { return a + (b-a)*p; }
static F sat(F x) { return clamp(x, 0., 1.); }
static F smooth(F a, F b, F t) {
 F x = sat((t-a)/(b-a)); return x*x*(3-2*x);
}

struct Key { F source, at; };
static constexpr Key cut[]={{0,0},{1.42,.85},{2.62,1.67},{4.24,2.38},{6.06,3.43},{8.72,5.40},{10.26,6.20},{14.45,8.78},{16.85,10.18},{17.85,10.85},{22.80,13.93},{23.50,14.33},{24.94,15.28},{26.25,16.18},{26.55,16.48}};
static constexpr Key sequence[]={{13.,16.2},{13.28,16.48},{14.48,17.68},{15.10,18.33},{15.88,19.17},{17.82,21.21},{19.75,23.28},{20.02,23.58},{20.56,24.14},{21.47,25.18},{24.96,28.96},{25.76,29.76},{26.,30.}};
// Monotone cubic remap, sampled directly in the scene graph.
template<size_t N> static F remap(F t,const Key (&curve)[N]){
 constexpr int n=int(N);
 auto speed=[&](int k){return (curve[k+1].source-curve[k].source)/(curve[k+1].at-curve[k].at);};
 auto slope=[&](int k){
  if(k==0)return speed(0);
  if(k==n-1)return speed(n-2);
  return 2./(1/speed(k-1)+1/speed(k));
 };
 for(int k=0;k<n-1;k++){
  if(curve[k+1].at<t)continue;
  F h=curve[k+1].at-curve[k].at,u=sat((t-curve[k].at)/h);
  return mix(curve[k].source,curve[k+1].source,u*u*(3-2*u))+h*u*(1-u)*((1-u)*slope(k)-u*slope(k+1));
 }
 return curve[n-1].source;
}
static F old(F t){return remap(t,cut);}
static F chapter(F t){return remap(t,sequence);}
// Front-projected texture on a depth mesh. Local beak and eye depth are carried
// through the camera transform so the bill leads the face as the gaze changes.
struct Pose {F yaw,pitch,roll,blink,point,flap,sightX,sightY;};
struct V {F x,y,z,u,v;};
static F sq(F x){return x*x;}
static F dome(F x,F y,F cx,F cy,F rx,F ry){
 F d=sq((x-cx)/rx)+sq((y-cy)/ry);return d>=1.?0:pow(1-d,.78);
}
static F envelope(F x,F y,F cx,F cy,F rx,F ry){
 return 1.-smooth(.48,1.,sq((x-cx)/rx)+sq((y-cy)/ry));
}
static void rotate(F &x,F &y,F a){
 F m=cos(a),n=sin(a);F old=x;x=x*m-y*n;y=old*n+y*m;
}
static V vertex(F u,F v,const Pose &p){
 F x=u,y=v;
 F face=1-smooth(518.,626.,v);
 F leftWing=smooth(535,592,v)*(1-smooth(201.,267.,u));
 F rightWing=smooth(551,607,v)*smooth(495.,555.,u);
 face*=1-max(leftWing,rightWing);
 F feather=dome(u,v,382.,390.,294,282);
 F muzzle=envelope(u,v,326,507,108,78);
 F depth=mix(218*feather,185.+.04*(v-507),muzzle);
 face=mix(face,1.,muzzle);
 for(int side=0;side<2;side++){
  F ex=side?475.:220.,ey=side?458.:420.;
  F edge=envelope(u,v,ex,ey,side?109:94,102);
  F distance=(u-ex)/(side?52:42.);
  F eyelid=ey+.093*(u-ex)+6.*cos(distance*1.98);
  y+=edge*((eyelid-v)*.94*p.blink+p.sightY*(1-.63*p.blink));
  x+=edge*p.sightX;
  depth+=12*dome(u,v,ex,ey,side?58.:50.,76.);
 }
 F rX=x-380.,rY=y-395.,rZ=depth;
 rotate(rX,rZ,-p.yaw*face);
 rotate(rY,rZ,-p.pitch*face);
 rotate(rX,rY,p.roll*face);
 // Neck lean and the topknot following the head.
 x=380.+rX+12*p.yaw*face;
 y=395.+rY+11*p.pitch*face;
 F fluffy=1-smooth(154.,255.,v);
 x+=fluffy*83*p.yaw;y+=fluffy*(30*p.pitch+6*p.yaw);
 auto fin=[&](F cx,F cy,F weight,F angle){
  if(weight<=0)return;
  F a=u-cx,b=v-cy;
  rotate(a,b,angle);
  x+=weight*(a+cx-u);y+=weight*(b+cy-v);
 };
 fin(235,594,leftWing,.59*p.point+.45*p.flap);
 fin(518,610,rightWing,-.40*p.flap);
 return {x,y,rZ,u,v};
}
constexpr int width=736,height=848,step=4;
static constexpr int nx=width/step+1;
struct Stage {
 vector<RGB> texels,rgba;
 vector<float> z;
 vector<V> verts;
 Stage():texels(width*height),rgba(width*height),z(width*height),verts(nx*(height/step+1)){
 }
 RGB sample(F u,F v){
  u=clamp(u-.5,0.,width-1.01);v=clamp(v-.5,0.,height-1.01);
  int x=int(u),y=int(v);F fx=u-x,fy=v-y;
  auto s=&texels[y*width+x];RGB a=0;
  for(int j=0;j<=24;j+=8){
   auto l=[&](int off){return F((s[off]>>j)&255);};
   a|=RGB(mix(mix(l(0),l(1),fx),mix(l(width),l(width+1),fx),fy)+.5)<<j;
  }
  return a;
 }
 void tri(V a,V b,V c){
  F dx=b.x-a.x,dy=b.y-a.y,ex=c.x-a.x,ey=c.y-a.y,D=dx*ey-dy*ex;
  if(abs(D)<.001)return;
  F d=1./D;
  int i=max(0,(int)floor(min({a.x,b.x,c.x}))),k=min(width-1,(int)ceil(max({a.x,b.x,c.x})));
  int lo=max(0,(int)floor(min({a.y,b.y,c.y}))),hi=min(height-1,(int)ceil(max({a.y,b.y,c.y})));
  for(int y=lo;y<=hi;y++)for(int x=i;x<=k;x++){
   F u=x+.5-a.x,v=y+.5-a.y,fb=(u*ey-v*ex)*d,fc=(v*dx-u*dy)*d,fa=1-fb-fc;
   if(min({fa,fb,fc})<-.00001)continue;
   int slot=y*width+x;F z0=a.z*fa+b.z*fb+c.z*fc;
   if(z0<z[slot])continue;
   RGB color=sample(a.u*fa+b.u*fb+c.u*fc,a.v*fa+b.v*fb+c.v*fc);
   if(color>>24){rgba[slot]=color;z[slot]=z0;}
  }
 }
 void draw(Pose p){
  fill_n(rgba.data(),rgba.size(),0);fill_n(z.data(),z.size(),-1000.f);
  for(int j=0;j<=height/step;j++)for(int i=0;i<nx;i++)verts[j*nx+i]=vertex(i*step,j*step,p);
  for(int j=0;j<height/step;j++)for(int i=0;i<nx-1;i++){
   V* a=&verts[j*nx+i];
   tri(a[0],a[1],a[nx]);tri(a[nx],a[1],a[nx+1]);
  }
 }
};
static Pose motion(F t){
 auto range=[&](F a,F b,F c,F d){return smooth(a,b,t)*(1-smooth(c,d,t));};
 auto s=[&](F a,F b){return smooth(a,b,t);};
 auto blink=[&](F at){return range(at-.069,at-.008,at+.029,at+.104);};
 F start=s(18.14,18.64);
 F ask=range(19.49,20.23,20.45,20.75);
 F think=range(20.46,20.80,21.08,21.47);
 F read=s(21.28,21.75);
 F focus=range(24.26,24.76,25.19,25.53);
 F nod=sin(PI*s(23.97,24.38));
 F scan=range(21.93,22.30,22.38,22.58)+range(22.60,22.99,23.05,23.22)+.73*range(23.27,23.61,23.72,24.07);
 F yaw=start*.082+.136*ask-.19*think-.145*read+.196*scan-.041*focus;
 F pitch=.200*start+.064*ask-.302*think+.026*read+.071*nod+.046*focus;
 F roll=-.114*start-.079*ask+.154*think+.071*read-.074*scan+.053*focus;
 F blinkNow=max({blink(18.51),blink(20.53),blink(21.30),blink(23.06),blink(24.42)});
 F cue=range(24.34,24.81,25.16,25.52);
 F flap=.75*range(18.13,18.39,18.43,18.75)+.81*think+.36*nod;
 F lookX=3.0*start+4*ask-6*think-6*read+6*scan;
 F lookY=6*start+1.5*ask-10*think+read;
 return {yaw,pitch,roll,blinkNow,cue,flap,lookX,lookY};
}

} // namespace rig

int main(int argc, char **argv) {
 using namespace rig;
 if (argc == 1) {
  puts("frame,seconds,source_seconds,yaw,pitch,roll,blink,point,flap,sight_x,sight_y");
  for(int i=0;i<1800;i++){
   const F t=i/60.;
   const bool intro=t<16.2;
   const F base=intro?old(t):chapter(t);
   const Pose p=intro||base<17.93||base>25.755?Pose{}:motion(base);
   printf("%d,%.6f,%.6f,%.6f,%.6f,%.6f,%.6f,%.6f,%.6f,%.6f,%.6f\n",
          i,t,base,p.yaw,p.pitch,p.roll,p.blink,p.point,p.flap,p.sightX,p.sightY);
  }
  return 0;
 }
 if (argc!=3) {
  fputs("Usage: agent [texture.rgba seconds]\n",stderr);
  return 2;
 }
 char *end=nullptr;
 const F t=strtod(argv[2], &end);
 if(end==argv[2] || *end || !isfinite(t) || t<0 || t>=30) {
  fputs("Expected a time in [0,30).\n",stderr);
  return 2;
 }
 Stage stage;
 ifstream in(argv[1], ios::binary);
 const size_t count=stage.texels.size()*sizeof(RGB);
 if(!in.read(reinterpret_cast<char*>(stage.texels.data()),count) || in.peek()!=EOF) {
  fputs("Expected one 736 by 848 RGBA frame.\n",stderr);
  return 2;
 }
 const F base=chapter(t);
 stage.draw(base<17.93 || base>25.755 ? Pose{} : motion(base));
 return fwrite(stage.rgba.data(),1,count,stdout)==count ? 0 : 1;
}
