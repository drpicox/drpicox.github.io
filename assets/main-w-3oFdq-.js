function Rp(t){const e=new Map,n=new Map;return t.changes.map(s=>{for(const a of s.removed)e.delete(a);for(const[a,o,r,i,l]of s.added)e.set(a,l?{id:a,path:o,lines:r,test:i,typesOnly:l}:{id:a,path:o,lines:r,test:i});for(const[a,o]of s.moved){const r=e.get(a);r&&e.set(a,{...r,path:o})}for(const[a,o]of s.resized){const r=e.get(a);r&&e.set(a,{...r,lines:o})}for(const[a,o]of s.retyped){const r=e.get(a);if(!r)continue;const{typesOnly:i,...l}=r;e.set(a,o?{...l,typesOnly:o}:l)}for(const[a,o]of s.unlinked)n.delete(`${a}>${o}`);for(const[a,o,r]of s.linked)n.set(`${a}>${o}`,r);return{modules:[...e.values()].sort((a,o)=>a.id-o.id),dependencies:[...n].map(([a,o])=>{const[r=0,i=0]=a.split(">").map(Number);return{from:r,to:i,typeOnly:o}}).sort((a,o)=>a.from-o.from||a.to-o.to)}})}function qu(t){const e=new Map,n=(s,a)=>{const o=e.get(s);o&&Object.assign(o,a)};return t.changes.forEach((s,a)=>{for(const[o,r,i,l,c=!1]of s.added)e.set(o,{id:o,path:r,lines:i,test:l,typesOnly:c,born:a,changed:[]});for(const[o,r]of s.moved)n(o,{path:r});for(const[o,r]of s.resized)n(o,{lines:r});for(const[o,r]of s.retyped)n(o,{typesOnly:r});for(const o of s.changed)e.get(o)?.changed.push(a);for(const o of s.removed)n(o,{went:a})}),[...e.values()].sort((s,a)=>s.id-a.id)}let Ao;function gs(t){if(Ao?.text===t)return Ao.read;const e=JSON.parse(t),n={history:e,snapshots:Rp(e),lives:qu(e)};return Ao={text:t,read:n},n}const Dp={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"};function S(t){return t.replace(/[&<>"]/g,e=>Dp[e]??e)}function mt(t){return t.includes("/")?t.split("/")[0]??t:"src"}function oe(t){const e=t.split("/");return e.length<=2?t:`${e[0]}/${e[1]}`}const Ml=t=>[...t].map(([e,n])=>({box:e,files:n.size})).sort((e,n)=>n.files-e.files||e.box.localeCompare(n.box));function ro(t,e){const n=new Map(t.modules.filter(c=>!c.test).map(c=>[c.id,oe(c.path)])),s=[...n].filter(([,c])=>c===e).map(([c])=>c),a=new Map,o=new Map,r=new Set;for(const{from:c,to:h}of t.dependencies){const[d,u]=[n.get(c),n.get(h)];d===void 0||u===void 0||d===u||(u===e&&a.set(d,(a.get(d)??new Set).add(c)),d===e&&(r.add(c),o.set(u,(o.get(u)??new Set).add(c))))}const i=new Set([...a.values()].flatMap(c=>[...c])).size,l=r.size;return{box:e,files:s,neededBy:Ml(a),needing:[...r].sort((c,h)=>c-h),needs:Ml(o),ca:i,ce:l,instability:i+l>0?l/(i+l):null}}const Wp=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function Ye(t){const[,e=1,n=1]=t.date.slice(0,10).split("-").map(Number);return`${n} ${Wp[e-1]??""}`}function io(t,e=1/0){const n=new Map;for(const{at:s,distance:a,changed:o}of t){if(s>e)continue;const r=n.get(a)??{seen:0,changed:0};n.set(a,{seen:r.seen+1,changed:r.changed+(o?1:0)})}return[...n].map(([s,a])=>({distance:s,...a})).sort((s,a)=>(s.distance??1/0)-(a.distance??1/0))}const Hp=3,Al=t=>t===null?null:Math.min(t,Hp);function Wi(t,e,n=1/0){const s=new Map;for(const{distance:r,seen:i,changed:l}of e){const c=Al(r),h=s.get(c)??{seen:0,changed:0};s.set(c,{seen:h.seen+i,changed:h.changed+l})}const a=new Map([...s].map(([r,{seen:i,changed:l}])=>[r,i>0?l/i:0])),o=new Map;for(const{at:r,id:i,distance:l,changed:c}of t){if(r>n)continue;const h=o.get(i)??{expected:0,actual:0};h.expected+=a.get(Al(l))??0,h.actual+=c?1:0,o.set(i,h)}return o}function Hi(t,e,n=6,s=new Set){return new Map(t.map(a=>[a.id,a.changed.filter(o=>o<=e&&!s.has(o)).reduce((o,r)=>o+.5**((e-r)/n),0)]))}let Ds;function nn(t,e){if(Ds?.read===t&&Ds.at===e)return Ds.then;const n=Math.max(0,Math.min(e,t.history.commits.length-1))+1,s={commits:t.history.commits.slice(0,n),changes:t.history.changes.slice(0,n)},a=n===t.history.commits.length?t:{history:s,snapshots:t.snapshots.slice(0,n),lives:qu(s)};return Ds={read:t,at:e,then:a},a}function qp(t){const e=t.modules.filter(d=>!d.test).map(d=>d.id),n=new Map(e.map((d,u)=>[d,u])),s=e.length,a=Array.from({length:s},()=>new Set);for(const{from:d,to:u}of t.dependencies){const[m,f]=[n.get(d),n.get(u)];m===void 0||f===void 0||m===f||(a[m]?.add(f),a[f]?.add(m))}const o=a.map(d=>[...d]),r=new Float64Array(s),i=new Float64Array(s),l=new Int32Array(s),c=new Float64Array(s),h=new Int32Array(s);for(let d=0;d<s;d+=1){i.fill(0),l.fill(-1),c.fill(0),i[d]=1,l[d]=0;let[u,m]=[0,0];for(h[m++]=d;u<m;){const f=h[u++]??0;for(const p of o[f]??[])l[p]===-1&&(l[p]=(l[f]??0)+1,h[m++]=p),l[p]===(l[f]??0)+1&&(i[p]=(i[p]??0)+(i[f]??0))}for(let f=m-1;f>0;f-=1){const p=h[f]??0;for(const g of o[p]??[])l[g]===(l[p]??0)-1&&(c[g]=(c[g]??0)+(i[g]??0)/(i[p]??1)*(1+(c[p]??0)));r[p]=(r[p]??0)+(c[p]??0)}}return new Map(e.map((d,u)=>[d,(r[u]??0)/2]))}function Ct(t){const e=t.modules.filter(s=>!s.test).map(s=>s.id),n=new Map(e.map(s=>[s,new Map]));for(const{from:s,to:a}of t.dependencies){const[o,r]=[n.get(s),n.get(a)];!o||!r||s===a||(o.set(a,(o.get(a)??0)+1),r.set(s,(r.get(s)??0)+1))}return{ids:e,weights:n}}function zp(t){const{ids:e,weights:n}=Ct(t),s=new Map;let[a,o]=[0,0];for(const i of e){const l=[...n.get(i)?.keys()??[]],c=l.length*(l.length-1)/2;let h=0;l.forEach((d,u)=>{for(const m of l.slice(u+1))n.get(d)?.has(m)&&(h+=1)}),s.set(i,c>0?h/c:0),[a,o]=[a+h,o+c]}const r=[...s.values()];return{local:s,average:r.length>0?r.reduce((i,l)=>i+l,0)/r.length:0,transitivity:o>0?a/o:0}}function El(t){const e=t.links.length,n=t.links.map((i,l)=>2*(t.inside[l]??0)+[...i.values()].reduce((c,h)=>c+h,0)),s=n.reduce((i,l)=>i+l,0),a=Array.from({length:e},(i,l)=>l),o=[...n];let r=!1;for(let i=!0;i&&s>0;){i=!1;for(let l=0;l<e;l+=1){const c=a[l]??l,h=new Map;for(const[p,g]of t.links[l]??[]){const w=a[p]??p;h.set(w,(h.get(w)??0)+g)}const d=n[l]??0;o[c]=(o[c]??0)-d;const u=p=>(h.get(p)??0)-(o[p]??0)*d/s;let m=c,f=u(c);for(const p of[...h.keys()].sort((g,w)=>g-w)){const g=u(p);g>f+1e-12&&([m,f]=[p,g])}o[m]=(o[m]??0)+d,a[l]=m,m!==c&&(i=r=!0)}}return r?a:null}function Gp(t,e){const n=new Map,s=e.map(r=>(n.has(r)||n.set(r,n.size),n.get(r)??0)),a=Array.from({length:n.size},()=>new Map),o=Array.from({length:n.size},()=>0);return t.links.forEach((r,i)=>{const l=s[i]??0;o[l]=(o[l]??0)+(t.inside[i]??0);for(const[c,h]of r){const d=s[c]??0;l===d?o[l]=(o[l]??0)+h/2:a[l]?.set(d,(a[l]?.get(d)??0)+h)}}),{level:{links:a,inside:o},renamed:s}}function _p(t){const{ids:e,weights:n}=Ct(t),s=new Map(e.map((i,l)=>[i,l]));let a={links:e.map(i=>new Map([...n.get(i)??[]].map(([l,c])=>[s.get(l)??0,c]))),inside:e.map(()=>0)},o=e.map((i,l)=>l);for(let i=El(a);i;i=El(a)){const l=Gp(a,i);o=o.map(c=>l.renamed[c]??c),a=l.level}const r=new Map;return new Map(e.map((i,l)=>{const c=o[l]??l;return r.has(c)||r.set(c,r.size),[i,r.get(c)??0]}))}function Up(t){const{ids:e,weights:n}=Ct(t),s=new Map(e.map(r=>[r,n.get(r)?.size??0])),a=new Map,o=new Set(e);for(let r=0;o.size>0;){const i=Math.min(...[...o].map(c=>s.get(c)??0));r=Math.max(r,i);const l=[...o].filter(c=>(s.get(c)??0)<=r);for(const c of l){o.delete(c),a.set(c,r);for(const h of n.get(c)?.keys()??[])o.has(h)&&s.set(h,(s.get(h)??0)-1)}}return new Map(e.map(r=>[r,a.get(r)??0]))}function qi(t,e){let n=0;const s=new Map,a=new Map,o=[],r=new Set,i=[],l=c=>{s.set(c,n),a.set(c,n),n+=1,o.push(c),r.add(c);for(const d of e(c))s.has(d)?r.has(d)&&a.set(c,Math.min(a.get(c)??0,s.get(d)??0)):(l(d),a.set(c,Math.min(a.get(c)??0,a.get(d)??0)));if(a.get(c)!==s.get(c))return;const h=[];for(let d=o.pop();d!==void 0&&(r.delete(d),h.push(d),d!==c);d=o.pop());i.push(h)};for(const c of t)s.has(c)||l(c);return i}function Yp(t){const e=t.modules.filter(r=>!r.test).map(r=>r.id),n=new Set(e),s=new Map(e.map(r=>[r,[]]));for(const{from:r,to:i}of t.dependencies)n.has(r)&&n.has(i)&&r!==i&&s.get(r)?.push(i);const a=new Map,o=[];return qi(e,r=>s.get(r)??[]).forEach((r,i)=>{for(const c of r)a.set(c,i);const l=r.flatMap(c=>(s.get(c)??[]).map(h=>a.get(h))).filter(c=>c!==void 0&&c!==i);o[i]=l.length>0?1+Math.max(...l.map(c=>o[c]??0)):0}),new Map(e.map(r=>[r,o[a.get(r)??0]??0]))}function Jp(t,e=.85){const n=t.modules.filter(i=>!i.test).map(i=>i.id),s=new Map(n.map((i,l)=>[i,l])),a=n.length,o=Array.from({length:a},()=>new Set);for(const{from:i,to:l}of t.dependencies){const[c,h]=[s.get(i),s.get(l)];c!==void 0&&h!==void 0&&c!==h&&o[c]?.add(h)}let r=new Float64Array(a).fill(a>0?1/a:0);for(let i=0;i<100;i+=1){const l=new Float64Array(a).fill((1-e)/Math.max(1,a));let c=0;o.forEach((d,u)=>{const m=r[u]??0;if(d.size===0)c+=m;else for(const f of d)l[f]=(l[f]??0)+e*m/d.size});for(let d=0;d<a;d+=1)l[d]=(l[d]??0)+e*c/a;const h=l.reduce((d,u,m)=>d+Math.abs(u-(r[m]??0)),0);if(r=l,h<1e-12)break}return new Map(n.map((i,l)=>[i,r[l]??0]))}function Kp(t){const{ids:e,weights:n}=Ct(t),s=new Map(e.map((u,m)=>[u,m])),a=e.map(u=>[...n.get(u)?.keys()??[]].map(m=>s.get(m)??0)),o=new Int32Array(e.length),r=new Int32Array(e.length),i=new Map,l=[];for(const[u,m]of e.entries()){o.fill(-1),o[u]=0,r[0]=u;let[f,p,g]=[1,0,0];for(let w=0;w<f;w+=1){const b=r[w]??0,v=(o[b]??0)+1;for(const k of a[b]??[])(o[k]??0)>=0||(o[k]=v,r[f]=k,f+=1,p+=v,g=v)}l.push({reached:f,total:p,farthest:g}),i.set(m,p>0?(f-1)/p:0)}const c=Math.max(0,...l.map(({reached:u})=>u)),h=l.filter(({reached:u})=>u===c),d=h.length*(c-1);return{diameter:Math.max(0,...h.map(({farthest:u})=>u)),mean:d>0?h.reduce((u,{total:m})=>u+m,0)/d:0,closeness:i}}function zi(t){const e=new Set(t.modules.filter(a=>!a.test).map(a=>a.id)),n=new Map;for(const{from:a,to:o}of t.dependencies)e.has(a)&&e.has(o)&&n.set(o,[...n.get(o)??[],a]);const s=new Map;for(const a of e){const o=new Set([a]),r=[a];for(let i=r.pop();i!==void 0;i=r.pop())for(const l of n.get(i)??[])o.has(l)||(o.add(l),r.push(l));s.set(a,o.size-1)}return s}const sn=30;function Vp(t,e,n){const s=new Set([t]);let a=[t];for(let o=1;a.length>0;o+=1){const r=[];for(const i of a)for(const l of e.get(i)??[])if(!s.has(l)){if(n.has(l))return o;s.add(l),r.push(l)}a=r}return null}function zu(t,e,n=sn){const s=[];return t.changes.forEach((a,o)=>{const r=e[o-1];if(!r||a.changed.length===0||a.changed.length>n)return;const i=new Set(r.modules.filter(d=>!d.test).map(d=>d.id)),l=new Set(a.removed),c=new Set(a.changed.filter(d=>i.has(d))),h=new Map;for(const{from:d,to:u}of r.dependencies)i.has(d)&&i.has(u)&&h.set(d,[...h.get(d)??[],u]);for(const d of i)l.has(d)||s.push({at:o,id:d,distance:Vp(d,h,c),changed:c.has(d)})}),s}function ot(t){const e=new WeakMap;return n=>{if(e.has(n))return e.get(n);const s=t(n);return e.set(n,s),s}}const Q={standings:ot(t=>zu(t.history,t.snapshots)),bridges:ot(t=>qp(t)),reach:ot(t=>zi(t)),groups:ot(t=>_p(t)),pageRank:ot(t=>Jp(t)),cores:ot(t=>Up(t)),heights:ot(t=>Yp(t)),paths:ot(t=>Kp(t)),clustering:ot(t=>zp(t))};function pt(t,e=sn){return new Set(t.changes.flatMap((n,s)=>n.changed.length>e?[s]:[]))}function Gu(t,e=sn,n=2){const s=new Map;for(const{changed:a}of t.changes){if(a.length>e)continue;const o=[...a].sort((r,i)=>r-i);o.forEach((r,i)=>{for(const l of o.slice(i+1).map(c=>`${r}:${c}`))s.set(l,(s.get(l)??0)+1)})}return[...s].filter(([,a])=>a>=n).map(([a,o])=>{const[r=0,i=0]=a.split(":").map(Number);return{a:r,b:i,together:o}}).sort((a,o)=>o.together-a.together||a.a-o.a||a.b-o.b)}function ws(t,e,n,s){const a=new Map;for(const[i,l]of t){const[c,h]=s==="needs"?[i,l]:[l,i];a.set(c,[...a.get(c)??[],h])}const o=new Map;let r=[e];for(let i=1;i<=n&&r.length>0;i+=1){const l=[];for(const c of r)for(const h of a.get(c)??[])h!==e&&!o.has(h)&&(o.set(h,i),l.push(h));r=l}return o}function _u(t,e,n){const s=Math.min(ws(t,e,1/0,"needs").get(n)??1/0,ws(t,n,1/0,"needs").get(e)??1/0);return s===1?"arrow":Number.isFinite(s)?"through":"none"}function Uu(t,e,n=2){const s=new Set(e.modules.filter(o=>!o.test).map(o=>o.id)),a=e.dependencies.map(({from:o,to:r})=>[o,r]);return Gu(t,void 0,n).filter(({a:o,b:r})=>s.has(o)&&s.has(r)).map(({a:o,b:r,together:i})=>({a:o,b:r,together:i,joined:_u(a,o,r)}))}const Xp=5;function Zp(t,e,n){const s=nn(t,e),a=s.lives.find(d=>d.id===n),o=t.history.commits,r=pt(s.history),i=a?.born??0,l=Q.standings(t),c=t.snapshots[e]??{modules:[],dependencies:[]},h=new Map(c.modules.map(d=>[d.id,d.path]));return{born:{at:i,commit:o[i]??{sha:"",date:"",subject:""}},changes:(a?.changed??[]).map(d=>({at:d,commit:o[d]??{sha:"",date:"",subject:""},sweep:r.has(d)})),heat:Math.min(1,Hi(s.lives,e,void 0,r).get(n)??0),ground:Wi(l,io(l,e),e).get(n)??null,partners:Uu(s.history,c).flatMap(({a:d,b:u,together:m,joined:f})=>d===n||u===n?[{id:d===n?u:d,together:m,joined:f}]:[]).sort((d,u)=>u.together-d.together||d.id-u.id).slice(0,Xp).map(d=>({...d,path:h.get(d.id)??""}))}}function Qp(t){const{ids:e,weights:n}=Ct(t),s=new Map(e.map(h=>[h,n.get(h)?.size??0]));let[a,o,r,i]=[0,0,0,0];for(const h of e)for(const d of n.get(h)?.keys()??[]){if(d<h)continue;const[u,m]=[s.get(h)??0,s.get(d)??0];a+=1,o+=u*m,r+=(u+m)/2,i+=(u*u+m*m)/2}if(a===0)return 0;const l=r/a,c=i/a-l*l;return c>0?(o/a-l*l)/c:0}function eg(t){const{ids:e,weights:n}=Ct(t),s=new Set,a=[];for(const o of e){if(s.has(o))continue;const r=[o];s.add(o);for(let i=0;i<r.length;i+=1)for(const l of n.get(r[i]??o)?.keys()??[])s.has(l)||(s.add(l),r.push(l));a.push(r.sort((i,l)=>i-l))}return a.sort((o,r)=>r.length-o.length||(o[0]??0)-(r[0]??0))}function Gi(t){const e=t.modules.filter(w=>!w.test).map(w=>w.id),n=new Set(e),s=new Map(e.map(w=>[w,new Set])),a=new Map(e.map(w=>[w,new Set]));for(const{from:w,to:b}of t.dependencies)!n.has(w)||!n.has(b)||w===b||(s.get(w)?.add(b),a.get(b)?.add(w));const o=e.length,r=[...s.values()].reduce((w,b)=>w+b.size,0),{weights:i}=Ct(t),l=[...i.values()].reduce((w,b)=>w+b.size,0)/2,c=o>0?2*l/o:0,h=eg(t),d=qi(e,w=>s.get(w)??[]).filter(w=>w.length>1),u=Q.paths(t),m=Q.clustering(t),f=o>1?c/(o-1):0,p=c>1?Math.log(o)/Math.log(c):0,g=f>0&&p>0&&u.mean>0?m.average/f/(u.mean/p):0;return{files:o,arrows:r,links:l,density:o>1?r/(o*(o-1)):0,meanDegree:c,parts:h.length,largestPart:h[0]?.length??0,circles:d.length,inCircles:d.reduce((w,b)=>w+b.length,0),diameter:u.diameter,meanPath:u.mean,clustering:m.average,transitivity:m.transitivity,assortativity:Qp(t),deepestCore:Math.max(0,...Q.cores(t).values()),tallest:Math.max(0,...Q.heights(t).values()),sources:e.filter(w=>(a.get(w)?.size??0)===0).length,sinks:e.filter(w=>(s.get(w)?.size??0)===0).length,randomClustering:f,randomPath:p,smallWorld:g,neededBy:e.map(w=>a.get(w)?.size??0),needs:e.map(w=>s.get(w)?.size??0)}}function fe(t,e){if(e===0)return"–";const n=t/e*100;return`${n>=10?Math.round(n):Math.round(n*10)/10}%`}function z(t,e,n=`${e}s`){return`${t} ${t===1?e:n}`}function tg(t,e){const n=new Map(t.modules.filter(f=>!f.test).map(f=>[f.id,f.path])),s=new Set(t.modules.filter(f=>f.test).map(f=>f.id)),a=t.dependencies.filter(({from:f,to:p})=>n.has(f)&&n.has(p)).map(({from:f,to:p})=>[f,p]),o=(f,p)=>ws(a,e,p,f).size,r=n.size-1,i=r*(r-1)/2,l=[...Q.pageRank(t).values()],c=Q.pageRank(t).get(e)??0,h=f=>Math.abs(f-c)<=1e-9*Math.max(f,c),d=Q.groups(t),u=d.get(e),m=new Map;for(const[f,p]of d){if(p!==u)continue;const g=oe(n.get(f)??"");m.set(g,(m.get(g)??0)+1)}return{needs:o("needs",1),neededBy:o("neededBy",1),reaches:o("neededBy",1/0),dependsOn:o("needs",1/0),bridge:i>0?(Q.bridges(t).get(e)??0)/i:0,rank:{place:1+l.filter(f=>f>c&&!h(f)).length,of:l.length,share:c,tied:l.filter(h).length-1},links:new Set(a.flatMap(([f,p])=>f===p?[]:f===e?[p]:p===e?[f]:[])).size,closeness:Q.paths(t).closeness.get(e)??0,core:Q.cores(t).get(e)??0,height:Q.heights(t).get(e)??0,clustering:Q.clustering(t).local.get(e)??0,tests:new Set(t.dependencies.filter(({from:f,to:p})=>p===e&&s.has(f)).map(({from:f})=>f)).size,group:{files:[...m.values()].reduce((f,p)=>f+p,0),boxes:[...m].sort((f,p)=>p[1]-f[1]||f[0].localeCompare(p[0]))}}}const A=t=>t.toFixed(1),Ol=300,Bn=12,Il=3;function Yu(t,e,n=e){const s=r=>A(Il+r/Math.max(1,n-1)*(Ol-Il*2)),a=t.went??e-1,o=t.changed.map(r=>`<line class="change" x1="${s(r)}" x2="${s(r)}" y1="1.5" y2="${Bn-1.5}"/>`).join("");return`<svg class="life" viewBox="0 0 ${Ol} ${Bn}" role="img" aria-label="written at commit ${t.born+1}, changed at ${t.changed.length} commits after"><line class="lived" x1="${s(t.born)}" x2="${s(a)}" y1="${Bn/2}" y2="${Bn/2}"/>${o}<circle class="written" cx="${s(t.born)}" cy="${Bn/2}" r="2.4"/></svg>`}const ng="https://github.com/drpicox/david-rodenas.com";function Ju(t,e,n="file"){const s=n==="box"&&!/\.[a-z]+$/.test(e);return`${ng}/${s?"tree":"blob"}/${t}/src/${e}`}function lo(t,e,n=new Set){const s=t.modules.filter(c=>!c.test),a=new Map(s.map(c=>[c.id,oe(c.path)])),o=new Map(e.map(c=>[c.id,c.changed.filter(h=>!n.has(h)).length])),r=new Map,i=new Map;for(const{from:c,to:h}of t.dependencies){const[d,u]=[a.get(c),a.get(h)];d===void 0||u===void 0||d===u||(i.set(d,(i.get(d)??new Set).add(c)),r.set(u,(r.get(u)??new Set).add(c)))}return[...new Set(a.values())].sort((c,h)=>c.localeCompare(h)).map(c=>{const h=s.filter(m=>a.get(m.id)===c),[d,u]=[r.get(c)?.size??0,i.get(c)?.size??0];return{box:c,files:h.length,neededBy:d,needs:u,instability:d+u>0?u/(d+u):null,abstractness:h.filter(m=>m.typesOnly).length/h.length,changes:h.reduce((m,f)=>m+(o.get(f.id)??0),0)}})}const _i={modules:[],dependencies:[]},ys=3,et=t=>t.toFixed(2).replace("-","−"),Ku=t=>t.split("/").pop()??t,sg=t=>`${t}${t%100>=11&&t%100<=13?"th":["th","st","nd","rd"][t%10]??"th"}`,Z=(t,e)=>`<dt>${t}</dt><dd>${e}</dd>`,za=t=>`<span class="details-by">${t}</span>`,Vu=(t,e,n,s=`${n}s`)=>`${t.join(", ")}${e>0?` and ${e} more ${e===1?n:s}`:""}`,Xu=(t,e)=>`<a href="${S(t)}" target="_blank" rel="noopener noreferrer">${e}</a>`,Ui=t=>`<button type="button" data-file="${S(t)}">${S(Ku(t))}</button>`,Ga=(t,e=t)=>`<button type="button" data-box="${S(t)}">${S(e)}</button>`,_a='<button type="button" class="details-back" data-back>← the whole network</button>',Cl=t=>Vu(t.slice(0,ys).map(({box:e,files:n})=>`${Ga(e)} ${n}`),t.length-ys,"box","boxes");function ag(t){const e=Gi(t),n=new Map(t.modules.filter(h=>!h.test).map(h=>[h.id,h.path])),s=h=>[...h].filter(([d,u])=>n.has(d)&&u>0).sort((d,u)=>u[1]-d[1]||d[0]-u[0]).slice(0,ys).map(([d])=>Ui(n.get(d)??"")).join(", ")||"none",a=Math.abs(e.assortativity),o=a<.05?"files with many links lean neither way":`files with many links lean to files with ${e.assortativity<0?"few":"many"}${a<.2?", a little":""}`,r=[...Q.cores(t).values()].filter(h=>h===e.deepestCore).length,i=e.randomPath>0&&e.meanPath>0,[l,c]=[e.clustering/(e.randomClustering||1),e.meanPath/(e.randomPath||1)];return'<h3>The network</h3><p class="details-hint">Click a file or a box for its details, and a way to its code.</p><dl>'+Z("files",`${e.files}, joined by ${z(e.arrows,"arrow")}: ${fe(e.density,1)} of those there could be`)+Z("links",`${et(e.meanDegree)} a file, on average, the arrows read either way`)+Z("parts",e.parts===1?"one: every file is joined to every other, some way":`${e.parts}; the largest holds ${z(e.largestPart,"file")}`)+Z("circles",e.circles===0?"none: no files need each other round in a circle":`${e.circles}, holding ${z(e.inCircles,"file")}`)+Z("apart",e.meanPath>0?`${et(e.meanPath)} arrows between two files${e.parts>1?" of the largest part":""}, on average, and ${e.diameter} at most${i?`; ${et(e.randomPath)} in a random network as big`:""}`:"no two files joined yet")+Z("clustering",`${et(e.clustering)}: of the pairs of files joined to a file, the share joined to each other too, on average over the files${i?`; ${e.randomClustering.toPrecision(2)} in a random network as big`:""}`)+Z("small-world-ness",i?`${e.smallWorld.toFixed(1)}: ${Math.round(l)} times as clustered as chance, with ways ${c.toFixed(1)} times as long${e.smallWorld>1?": a small world":""}`:"none yet: too few links to set against chance")+Z("assortativity",`${et(e.assortativity)}: ${o}`)+Z("deepest core",`${e.deepestCore}, ${z(r,"file")}: what is left when every file with fewer links than that is taken away, again and again`)+Z("tallest stack",`${z(e.tallest,"arrow")}: the longest chain of what needs what`)+Z("needed by none",z(e.sources,"file"))+Z("needing none",z(e.sinks,"file"))+"</dl><h4>The files it hinges on</h4><dl>"+Z("most needed",`${s(Q.pageRank(t))} ${za("by PageRank")}`)+Z("most between",s(Q.bridges(t)))+Z("reaching furthest",s(Q.reach(t)))+"</dl>"}function og(t,e,n){const s=tg(t,e),a=ro(t,oe(n)),o=Math.max(0,...Q.cores(t).values()),{boxes:r,files:i}=s.group;return"<h4>In the network</h4><dl>"+Z("needs",`${s.needs} directly, ${s.dependsOn} near or far`)+Z("needed by",`${s.neededBy} directly; a change to it could reach ${z(s.reaches,"file")}`)+Z("between",s.bridge===0?"on none of the shortest ways between two others":`on ${s.bridge<.001?"under 0.1%":fe(s.bridge,1)} of the shortest ways between two others`)+Z("PageRank",`${s.rank.tied>0?"joint ":""}${sg(s.rank.place)} of ${s.rank.of}${s.rank.tied>0?`, with ${z(s.rank.tied,"other")}`:""}`)+Z("apart",s.closeness>0?`${et(1/s.closeness)} arrows from the rest of its part, on average`:"joined to nothing")+Z("core",s.core===o?`${s.core}, the deepest there is`:`${s.core}; the deepest is ${o}`)+Z("stack under it",z(s.height,"arrow"))+Z("clustering",s.links<2?"none: fewer than two files joined to it":`${et(s.clustering)}: of the pairs of files joined to it, the share joined to each other too`)+Z("its group",`${z(i,"file")}: ${Vu(r.slice(0,ys).map(([l,c])=>`${Ga(l,Ku(l))} ${c}`),r.length-ys,"box","boxes")}`)+Z("its box",`${Ga(a.box)}: Ca ${a.ca}, Ce ${a.ce}, I ${a.instability===null?"none":et(a.instability)}`)+Z("tests",s.tests===0?"no test imports it":`${z(s.tests,"test")} ${s.tests===1?"imports":"import"} it`)+"</dl>"}function rg(t,e,n,s){const a=t.snapshots[e]??_i,o=a.modules.find(g=>g.path===n),r=t.history.commits[e];if(!o||!r)return`${_a}<p class="details-hint"><code>${S(n)}</code> is not there at this commit.</p>`;const i=Zp(t,e,o.id),l=nn(t,e),c=l.lives.find(g=>g.id===o.id),h=s?.sha===r.sha?s.lines[n]:void 0,d=i.changes.filter(g=>g.sweep).length,u=i.changes.at(-1),m=i.partners.map(({path:g,together:w,joined:b})=>`${Ui(g)} ${w}×${b==="none"?` ${za("no arrow")}`:""}`),f=[...i.changes].reverse().map(({commit:g,sweep:w})=>`<li>${Ye(g)} · ${S(g.subject)}${w?` ${za("a sweep")}`:""}</li>`).join(""),p=a.dependencies.filter(({from:g})=>g===o.id).length;return`${_a}<h3 class="details-name"><code>${S(n)}</code></h3><p class="details-where">${o.test?"a test":Ga(oe(n))} · ${z(o.lines,"line")}${h===void 0?"":` · tests run ${Math.round(h)}% of it`} · ${Xu(Ju(r.sha,n),"its code")}</p>`+(o.test?`<p class="details-hint">A test, which imports ${z(p,"file")}: the network is what ships, and a test stands outside it.</p>`:og(a,o.id,n))+"<h4>In the history</h4><dl>"+Z("written",`${Ye(i.born.commit)}, commit ${i.born.at+1}: ${S(i.born.commit.subject)}`)+Z("changed",`${i.changes.length===0?"not since":z(i.changes.length,"time")}${d>0?`, ${d} of them in a sweep`:""}${c?Yu(c,l.history.commits.length,t.history.commits.length):""}`)+(u?Z("last changed",`${Ye(u.commit)}, ${u.at===e?"at the commit shown":`${z(e-u.at,"commit")} back`}`):"")+(i.ground?Z("its ground",`would lead one to expect ${i.ground.expected.toFixed(1)} changes; it had ${i.ground.actual}${d>0?", the sweeps left out":""}`):"")+(o.test?"":Z("changed with",m.length>0?m.join(", "):"no file twice"))+"</dl>"+(f?`<details class="details-commits"><summary>the ${z(i.changes.length,"commit")} that changed it</summary><ol reversed>${f}</ol></details>`:"")}function ig(t,e,n){const s=t.snapshots[e]??_i,a=t.history.commits[e],o=ro(s,n);if(!a||o.files.length===0)return`${_a}<p class="details-hint"><code>${S(n)}</code> is not there at this commit.</p>`;const r=nn(t,e),i=pt(r.history),l=lo(s,r.lives,i).find(v=>v.box===n),{ca:c,ce:h,instability:d}=o,u=l?.abstractness??0,m=new Map(s.modules.map(v=>[v.id,v.path])),f=new Map(r.lives.map(v=>[v.id,v.changed.filter(k=>!i.has(k)).length])),p=[...o.files].sort((v,k)=>(f.get(k)??0)-(f.get(v)??0)||(m.get(v)??"").localeCompare(m.get(k)??"")),g=mt(n)==="platform"?"a box of the frame":mt(n)==="features"?"a feature":"the top of the source",w=/\.[a-z]+$/.test(n),b=d===null?null:Math.abs(u+d-1);return`${_a}<h3 class="details-name"><code>${S(n)}</code></h3><p class="details-where">${g} · ${z(o.files.length,"file")} · ${Xu(Ju(a.sha,n,"box"),w?"its code":"its folder")}</p><h4>As Robert C. Martin measures it</h4><dl>`+Z("Ca",`${c}: files elsewhere that need it${o.neededBy.length>0?`, in ${Cl(o.neededBy)}`:""}`)+Z("Ce",`${h}: its files that need elsewhere${o.needs.length>0?`, needing ${Cl(o.needs)}`:""}`)+Z("instability",d===null?"none: it neither needs nor is needed":`I = Ce / (Ca + Ce) = ${h} / (${c} + ${h}) = ${Math.round(d*100)/100}`)+Z("abstractness",`A = ${et(u)}, the share of its files of nothing but types`)+(b===null?"":Z("distance",`D = |A + I − 1| = ${et(b)}${u+(d??0)<.5?": in the zone of pain":""}`))+"</dl><h4>In the history</h4><dl>"+Z("changes",`${l?.changes??0} to its files, ${((l?.changes??0)/o.files.length).toFixed(1)} a file, the sweeps left out`)+'</dl><h4>Its files, the most changed first</h4><ol class="details-files">'+p.map(v=>`<li>${Ui(m.get(v)??"")} ${za(z(f.get(v)??0,"change"))}</li>`).join("")+"</ol>"}function Zu(t,e,n,s){return n&&"file"in n?rg(t,e,n.file,s):n&&"box"in n?ig(t,e,n.box):ag(t.snapshots[e]??_i)}function Qu(t){const e=new Map;for(const{from:n,to:s}of t.dependencies){const[a,o]=[oe(n),oe(s)];a!==o&&(e.has(a)||e.set(a,new Set),e.has(o)||e.set(o,new Set),e.get(a)?.add(o))}return qi([...e.keys()],n=>e.get(n)??[]).filter(n=>n.length>1).map(n=>n.sort()).sort((n,s)=>(n[0]??"").localeCompare(s[0]??""))}function Ms(t,e=!1){const n=new Map(t.modules.filter(a=>e||!a.test).map(a=>[a.id,oe(a.path)])),s=new Map;for(const{from:a,to:o,typeOnly:r}of t.dependencies){const[i,l]=[n.get(a),n.get(o)];if(i===void 0||l===void 0||i===l)continue;const c=s.get(`${i}>${l}`)??{from:i,to:l,count:0,typeOnly:!0};s.set(`${i}>${l}`,{...c,count:c.count+1,typeOnly:c.typeOnly&&r})}return[...s.values()].sort((a,o)=>a.from.localeCompare(o.from)||a.to.localeCompare(o.to))}const hn=12,Eo=6,em=14,Ua=14,Oo=12,lg=14,Nl=40,Rn=10,hg=16,cg=t=>Math.min(6,2.2+Math.sqrt(t)/4),tm=t=>t.split("/").pop()?.replace(/\.ts$/,"")??t;function jl(t,e){const n=new Map,s=a=>{const o=n.get(a);if(o!==void 0)return o;n.set(a,0);const r=Math.max(-1,...[...e.get(a)??[]].map(s))+1;return n.set(a,r),r};for(const a of t)s(a);return n}function dg(t,e,n){const s=new Map(t.map(u=>[u,u]));for(const u of n)for(const m of u)s.set(m,u[0]??m);const a=u=>s.get(u)??u,o=new Map,r=new Map;for(const{from:u,to:m}of e){const[f,p]=[mt(u),mt(m)];f!==p?o.set(f,(o.get(f)??new Set).add(p)):a(u)!==a(m)&&r.set(a(u),(r.get(a(u))??new Set).add(a(m)))}const i=[...new Set(t.map(mt))],l=jl(i,o);i.sort((u,m)=>(l.get(m)??0)-(l.get(u)??0)||u.localeCompare(m));const c=jl([...new Set(t.map(a))],r),h=i.flatMap(u=>{const m=t.filter(p=>mt(p)===u);return[...new Set(m.map(p=>c.get(a(p))??0))].sort((p,g)=>g-p).map(p=>({band:u,boxes:m.filter(g=>(c.get(a(g))??0)===p).sort()}))}),d=new Map;for(const u of h){const m=f=>{const p=e.filter(g=>g.to===f&&d.has(g.from)).map(g=>d.get(g.from)??.5);return p.length?p.reduce((g,w)=>g+w,0)/p.length:.5};u.boxes.sort((f,p)=>m(f)-m(p)||f.localeCompare(p)),u.boxes.forEach((f,p)=>d.set(f,p/Math.max(1,u.boxes.length-1)))}return h}function Io(t,e){const n=Math.max(1,Math.ceil(Math.sqrt(e*2.2))),s=n*Ua;return{columns:n,inner:s,width:Math.max(s+Eo*2,tm(t).length*6+Eo*2),height:em+Math.ceil(e/n)*Ua+Eo}}function ug(t,e){const n=a=>{const o=e.get(a);return o?o.x+o.width/2:0},s=(a,o,r)=>a?a.x+a.width*(o+1)/(r+1):0;return t.map(a=>{const[o,r]=[e.get(a.from),e.get(a.to)],i=t.filter(c=>c.from===a.from).sort((c,h)=>n(c.to)-n(h.to)),l=t.filter(c=>c.to===a.to).sort((c,h)=>n(c.from)-n(h.from));return{...a,x1:s(o,i.indexOf(a),i.length),y1:o?o.y+o.height:0,x2:s(r,l.indexOf(a),l.length),y2:r?r.y:0}})}function ho(t,{tests:e=!1,width:n=1100}={}){const s=t.modules.filter(f=>e||!f.test),a=new Map(s.map(f=>[f.id,f])),o=new Map;for(const f of[...s].sort((p,g)=>p.path.localeCompare(g.path))){const p=oe(f.path);o.set(p,[...o.get(p)??[],f])}const r=Ms(t,e),i=Qu({dependencies:t.dependencies.flatMap(({from:f,to:p,typeOnly:g})=>{const[w,b]=[a.get(f),a.get(p)];return w&&b?[{from:w.path,to:b.path,typeOnly:g}]:[]})}),l=new Set(i.flat()),c=dg([...o.keys()],r,i),h=[],d=new Map,u=[];let m=hn;return c.forEach((f,p)=>{const g=p===0||c[p-1]?.band!==f.band,w=c[p+1]?.band!==f.band;g&&(h.push({name:f.band,x:hn,y:m,width:n-hn*2,height:0}),m+=hg+Rn);const b=n-(hn+Rn)*2,v=[[]];let k=0;for(const T of f.boxes){const $=Io(T,o.get(T)?.length??0).width;k>0&&k+$>b&&(v.push([]),k=0),v[v.length-1]?.push(T),k+=$+Oo}let x=0;if(v.forEach((T,$)=>{$>0&&(m+=x+lg);const E=T.map(N=>Io(N,o.get(N)?.length??0)),I=E.reduce((N,M)=>N+M.width,0)+Oo*(T.length-1);let P=hn+Rn+(b-I)/2;x=0,T.forEach((N,M)=>{const F=E[M]??Io(N,0);d.set(N,{name:N,label:tm(N),x:P,y:m,width:F.width,height:F.height,rank:c.length-p,cyclic:l.has(N)});const C=P+(F.width-F.inner)/2;(o.get(N)??[]).forEach((L,D)=>{const[H,q]=[D%F.columns,Math.floor(D/F.columns)];u.push({id:L.id,path:L.path,box:N,x:C+(H+.5)*Ua,y:m+em+(q+.5)*Ua,radius:cg(L.lines),test:L.test,typesOnly:L.typesOnly??!1})}),P+=F.width+Oo,x=Math.max(x,F.height)})}),m+=x,w){const T=h[h.length-1];T&&(h[h.length-1]={...T,height:m+Rn-T.y}),m+=Rn}m+=Nl}),{width:n,height:m-Nl+hn,bands:h,boxes:[...d.values()],balls:u,links:ug(r,d)}}function mg(t,e=!1){const n=t.modules.filter(a=>!e||!a.test),s=new Map(n.map(a=>[a.id,a.path]));return{modules:n.map(({path:a,lines:o,test:r,typesOnly:i=!1})=>({path:a,lines:o,test:r,typesOnly:i})),dependencies:t.dependencies.flatMap(({from:a,to:o,typeOnly:r})=>{const[i,l]=[s.get(a),s.get(o)];return i!==void 0&&l!==void 0?[{from:i,to:l,typeOnly:r}]:[]})}}function Yi(t){const e=new Set(t.modules.filter(n=>n.test).map(n=>n.id));return new Set(t.dependencies.filter(n=>e.has(n.from)&&!e.has(n.to)).map(n=>n.to))}function bs(t){const e=mg(t,!0),n=new Set(t.modules.filter(a=>!a.test&&!a.typesOnly).map(a=>a.id)),s=e.dependencies.filter(a=>oe(a.from)!==oe(a.to));return{files:e.modules.length,tests:t.modules.length-e.modules.length,lines:e.modules.reduce((a,o)=>a+o.lines,0),boxes:new Set(e.modules.map(a=>oe(a.path))).size,arrows:e.dependencies.length,crossing:s.length,typeOnly:e.dependencies.filter(a=>a.typeOnly).length,inCycles:Qu(e).flat().length,testable:n.size,tested:[...Yi(t)].filter(a=>n.has(a)).length}}const fg=new Intl.DateTimeFormat("en-GB",{day:"numeric",month:"long",year:"numeric",timeZone:"Europe/Madrid"});function nm(t,e){const n=[`${z(e.files,"file")} in ${z(e.boxes,"box","boxes")}, ${z(e.tests,"test")}`,`${z(e.crossing,"arrow")} between boxes, ${e.typeOnly} of all ${e.arrows} onto a type`,`a test reaches ${e.tested} of the ${e.testable} files with something to test`,e.inCycles?`${z(e.inCycles,"box","boxes")} in a circle`:"no boxes in a circle"].join(" · "),s=S(t.sha);return`<a href="https://github.com/drpicox/david-rodenas.com/commit/${s}" target="_blank" rel="noopener noreferrer"><code>${s}</code></a> ${fg.format(new Date(t.date))} — ${S(t.subject)}<br><span class="measured">${n}</span>`}const he=t=>Math.round(t*10)/10;function pg({x1:t,y1:e,x2:n,y2:s}){const a=Math.max(18,(s-e)/2);return`M${he(t)} ${he(e)} C${he(t)} ${he(e+a)} ${he(n)} ${he(s-a)} ${he(n)} ${he(s)}`}function sm(t,e={}){const n=t.bands.map(i=>`<g class="band" data-band="${S(i.name)}"><rect x="${he(i.x)}" y="${he(i.y)}" width="${he(i.width)}" height="${he(i.height)}" rx="6"/><text x="${he(i.x+8)}" y="${he(i.y+12)}">${S(i.name)}</text></g>`).join(""),s=t.links.map(i=>{const l=he(Math.min(4,.8+Math.log2(i.count)*.7));return`<path class="link${i.typeOnly?" type-only":""}" stroke-width="${l}" d="${pg(i)}" marker-end="url(#arrowhead)"><title>${S(`${i.from} → ${i.to}: ${i.count}`)}</title></path>`}).join(""),a=t.boxes.map(i=>`<g class="box${i.cyclic?" cyclic":""}" data-box="${S(i.name)}"><rect x="${he(i.x)}" y="${he(i.y)}" width="${he(i.width)}" height="${he(i.height)}" rx="4"/><text x="${he(i.x+6)}" y="${he(i.y+10)}">${S(i.label)}</text></g>`).join(""),o=t.balls.map(i=>{const l=e.classes?.get(i.id),c=e.fills?.get(i.id);return`<circle class="ball${i.test?" test":""}${l?` ${S(l)}`:""}" cx="${he(i.x)}" cy="${he(i.y)}" r="${he(e.radii?.get(i.id)??i.radius)}"${c?` style="fill: ${S(c)}"`:""}><title>${S(i.path)}</title></circle>`}).join(""),r=`${t.boxes.length} boxes, ${t.balls.length} files, ${t.links.length} arrows between boxes`;return`<svg class="architecture" viewBox="0 0 ${t.width} ${he(t.height)}" role="img" aria-label="${r}"><defs><marker id="arrowhead" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z"/></marker></defs><g class="bands">${n}</g><g class="links">${s}</g><g class="boxes">${a}</g><g class="balls">${o}</g></svg>`}const Co=600,Dn=60,Rt=4;function am(t,e){const n=i=>Rt+i/Math.max(1,t.length-1)*(Co-Rt*2),s=(i,l)=>{const c=Math.max(1,...t.map(i)),h=t.map((d,u)=>`${n(u).toFixed(1)},${(Dn-Rt-i(d)/c*(Dn-Rt*2)).toFixed(1)}`).join(" ");return`<polyline class="${l}" points="${h}"/>`},a=(Co-Rt*2)/Math.max(1,t.length-1),o=t.map((i,l)=>i.inCycles?`<rect class="cycle" x="${(n(l)-a/2).toFixed(1)}" y="0" width="${a.toFixed(1)}" height="${Dn}"/>`:"").join(""),r=n(e).toFixed(1);return`<svg class="sparks" viewBox="0 0 ${Co} ${Dn}" role="img" aria-label="Files and arrows between boxes, commit by commit">${o}${s(i=>i.files,"files")}${s(i=>i.crossing,"crossing")}<line class="now" x1="${r}" x2="${r}" y1="0" y2="${Dn}"/><text x="${Rt}" y="11" class="files">files</text><text x="${Rt+34}" y="11" class="crossing">arrows between boxes</text></svg>`}function gg(t,e){const[n,s]=[t.snapshots[e],t.history.commits[e]];return!n||!s?"":`<figure class="architecture-figure"><div class="architecture-stage"><div class="architecture-view">${sm(ho(n))}</div><aside class="architecture-details" aria-label="Details">${Zu(t,e,null,null)}</aside></div><figcaption>${nm(s,bs(n))}</figcaption>${am(t.snapshots.map(bs),e)}</figure>`}const om=t=>{const e=gs(t("/data/architecture.json"));return gg(e,e.history.commits.length-1)};function Ji(t,e){const n=new Map(e.map(s=>[s.box,s.instability]));return t.flatMap(({from:s,to:a,count:o})=>{const[r,i]=[n.get(s),n.get(a)];return r!=null&&i!==void 0&&i!==null&&i>r?[{from:s,to:a,count:o,rise:i-r}]:[]}).sort((s,a)=>a.rise-s.rise||a.count-s.count||s.from.localeCompare(a.from))}function wg(t,e,n=sn){return io(zu(t,e,n))}function rm(t){const e=[...zi(t).values()];return e.length>0?e.reduce((n,s)=>n+s+1,0)/e.length**2:0}function yg(t){const e=new Map(t.ratchets??[]);let n=null;return t.changes.map((s,a)=>(n=e.get(a)??n,n))}function vs(t){return S(t).replaceAll("/","/<wbr>")}const bg=8;function vg(t,e){const n=t.modules.filter(m=>!m.test),s=new Map(n.map(m=>[m.id,m.path])),a=m=>f=>new Set(t.dependencies.filter(p=>p[m]===f&&s.has(m==="from"?p.to:p.from)).map(p=>m==="from"?p.to:p.from)).size,[o,r]=[a("from"),a("to")],i=n.length-1,l=i*(i-1)/2,c=[...e].filter(([m,f])=>f>0&&s.has(m)).sort((m,f)=>f[1]-m[1]).slice(0,bg),h=c.map(([m,f])=>`<tr><td><code>${vs(s.get(m)??"")}</code></td><td>${fe(f,l)}</td><td>${o(m)}</td><td>${r(m)}</td></tr>`).join(""),[d]=c,u=d?`${s.get(d[0])} stands on ${fe(d[1],l)} of the shortest ways between two other files that ship, the arrows read either way; where several ways are as short, each counts for its share.`:"No file stands between two others: nothing needs anything.";return`<figure class="changes-figure"><table class="bridges"><thead><tr><th>file</th><th>of the ways between two others</th><th>needs</th><th>needed by</th></tr></thead><tbody>${h}</tbody></table><figcaption>${S(u)}</figcaption></figure>`}const Ll=640,Ws=180,Pl=26,No=14,kg=150,$g=4,Fl=t=>t.reduce((e,n)=>({seen:e.seen+n.seen,changed:e.changed+n.changed}),{seen:0,changed:0});function xg(t,e){const n=f=>Fl(t.filter(p=>p.distance===f)),s=[["a file it needs changed",n(1)],["two arrows down",n(2)],["three",n(3)],["four or more",Fl(t.filter(f=>f.distance!==null&&f.distance>=$g))],["nothing it needs changed",n(null)]],a=({seen:f,changed:p})=>f>0?p/f:0,o=Math.max(1e-4,...s.map(([,f])=>a(f))),r=Ll-Ws-kg,i=s.map(([f,p],g)=>{const w=8+g*Pl,b=Math.max(1,a(p)/o*r);return`<text class="label" x="${Ws-8}" y="${A(w+No-3)}" text-anchor="end">${f}</text><rect class="bar${g===s.length-1?" none":""}" x="${Ws}" y="${A(w)}" width="${A(b)}" height="${No}" rx="2"/><text class="value" x="${A(Ws+b+6)}" y="${A(w+No-3)}">${fe(p.changed,p.seen)} · ${p.changed} of ${p.seen}</text>`}).join(""),l=8+s.length*Pl,c=`<svg class="cascade" viewBox="0 0 ${Ll} ${l}" role="img" aria-label="The share of files that changed with a change below them, by how far below it was">${i}</svg>`,[h,d,,,u]=s.map(([,f])=>fe(f.changed,f.seen)),m=`In theory, a change to one file can reach ${fe(e,1)} of the source, on average: itself, what needs it, and what needs that, as far as the arrows go. In the history, of the times something a file needs changed, the file changed too in ${h}; when the nearest change was two arrows down, in ${d}; when nothing it needs changed, in ${u}.`;return`<figure class="changes-figure">${c}<figcaption>${m}</figcaption></figure>`}function im(t){return t.went===void 0?oe(t.path):null}function Tg(t,e){const n=new Map,s=(o,r,i,l)=>{const[,c,h]=o.cells.get(r)??[r,0,0];o.cells.set(r,[r,c+i,h+l])};for(const o of t){if(o.test)continue;const r=im(o),i=n.get(r)??{born:o.born,cells:new Map};i.born=Math.min(i.born,o.born),n.set(r,i),s(i,o.born,0,1);for(const l of o.changed)s(i,l,1,0)}const a=o=>o===null?1/0:e.includes(o)?e.indexOf(o):e.length;return[...n].map(([o,{born:r,cells:i}])=>({box:o,band:o===null?null:mt(o),born:r,cells:[...i.values()].sort((l,c)=>l[0]-c[0])})).sort((o,r)=>a(o.band)-a(r.band)||o.born-r.born||(o.box??"").localeCompare(r.box??"")).map(({box:o,band:r,cells:i})=>({box:o,band:r,cells:i}))}const Bl=1100,Na=150,Sg=6,as=11,Mg=16,Ag=8,Eg=20,Og=t=>Math.min(1,.25+.25*Math.log2(t)),Ig=t=>t.box===null?"gone":t.box.slice(t.box.indexOf("/")+1);function Cg(t,e,n){const s=[];let a=0,o;for(const r of t){r.band!==o&&(a+=o===void 0?0:Ag,r.band!==null&&(s.push(`<text class="band" x="0" y="${A(a+11)}">${S(r.band)}</text>`),a+=Mg),o=r.band);const i=r.cells.reduce((h,[,d])=>h+d,0),l=r.cells.reduce((h,[,,d])=>h+d,0),c=`${r.box??"the files that are gone"}: ${z(i,"change")}, ${z(l,"file")} written`;s.push(`<text class="row" data-box="${S(r.box??"")}" data-top="${A(a)}" x="${Na-6}" y="${A(a+as-2.5)}" text-anchor="end">${S(Ig(r))}<title>${S(c)}</title></text>`);for(const[h,d,u]of r.cells)d>0&&s.push(`<rect class="changed" x="${A(e(h)+.5)}" y="${A(a+.5)}" width="${A(Math.max(1,n-1))}" height="${as-2}" rx="1" style="--v:${Og(d).toFixed(2)}"/>`),u>0&&s.push(`<circle class="written" cx="${A(e(h)+n/2)}" cy="${A(a+as/2-.5)}" r="1.7"/>`);a+=as}return{markup:s.join(""),bottom:a}}function Ng(t,e,n){const s=[];let a=-1/0;return t.forEach((o,r)=>{const i=Ye(o);r>0&&Ye(t[r-1]??o)===i||e(r)-a<36||(a=e(r),s.push(`<line class="day" x1="${A(e(r))}" x2="${A(e(r))}" y1="${A(n+2)}" y2="${A(n+6)}"/><text class="day" x="${A(e(r))}" y="${A(n+16)}">${i}</text>`))}),s.join("")}function jg(t,e,n,s=e.length-1){const a=(Bl-Na-Sg)/Math.max(1,e.length),o=h=>Na+h*a,{markup:r,bottom:i}=Cg(t,o,a),l=s<e.length-1?`<rect class="future" x="${A(o(s+1))}" y="0" width="${A(o(e.length)-o(s+1))}" height="${A(i)}"/><line class="now" x1="${A(o(s)+a/2)}" x2="${A(o(s)+a/2)}" y1="0" y2="${A(i+4)}"/>`:"",c=[...n].map(h=>{const d=e[h];return d?`<rect class="sweep" x="${A(o(h))}" y="0" width="${A(a)}" height="${A(i)}"><title>${S(`${Ye(d)}, a sweep: ${d.subject}`)}</title></rect>`:""}).join("");return`<svg class="change-matrix" data-left="${Na}" data-step="${Number(a.toFixed(3))}" data-row="${as}" viewBox="0 0 ${Bl} ${A(i+Eg)}" role="img" aria-label="${t.length} boxes over ${e.length} commits: where each commit changed files, and where it wrote new ones">${c}${r}${l}${Ng(e,o,i)}</svg>`}const Rl=["January","February","March","April","May","June","July","August","September","October","November","December"];function Lg(t,e){const[n,s=1,a]=t.date.slice(0,10).split("-").map(Number),[o,r=1,i]=e.date.slice(0,10).split("-").map(Number),[l,c]=[Rl[s-1],Rl[r-1]];return n!==o?`from ${a} ${l} ${n} to ${i} ${c} ${o}`:s!==r?`from ${a} ${l} to ${i} ${c} ${o}`:a===i?`on ${a} ${l} ${n}`:`from ${a} to ${i} ${c} ${o}`}function Pg(t,e=t.history.commits.length-1){const{history:n,snapshots:s,lives:a}=t,o=s.at(-1)??{modules:[],dependencies:[]},r=ho(o).bands.map(w=>w.name),i=pt(n),l=nn(t,e),c=l.lives.filter(w=>!w.test),h=c.reduce((w,b)=>w+b.changed.length,0),[d,u]=[n.commits[0],l.history.commits.at(-1)],m=l.history.commits.length===n.commits.length?z(n.commits.length,"commit"):`${l.history.commits.length} of ${z(n.commits.length,"commit")}`,f=d&&u?`${m}, ${Lg(d,u)}`:"no commits",p=(w,b)=>`<span class="key ${w}"></span>${b}`,g=(w,b)=>`<span class="key shade" style="--v:${w}"></span>${b}`;return`<figure class="changes-figure">${jg(Tg(a,r),n.commits,i,l.history.commits.length-1)}<p class="changes-pointed" aria-live="polite"></p><p class="changes-legend">${g(.25,"one file changed")}${g(.5,"two")}${g(.75,"four")}${g(1,"eight or more")}${p("written","a file written")}${p("sweep",`a sweep, over ${sn} files at once`)}</p><figcaption>${f}: ${z(h,"change")} to files that ship, and ${z(c.length,"file")} written.</figcaption></figure>`}const Hs=720,cn=220,rt={x:300,width:120},dn=34,qs=22,zs=13,Dl=8;function Fg(t){const e=[...new Set(t.modules.filter(a=>!a.test).map(a=>oe(a.path)))].map(a=>ro(t,a)),n=e.filter(({ca:a,ce:o})=>a>=3&&o>=2);return[...n.length>0?n:e].sort((a,o)=>Math.abs((a.instability??1)-.5)-Math.abs((o.instability??1)-.5)||o.files.length-a.files.length||a.box.localeCompare(o.box))[0]?.box??""}function Wl(t){const e=t.slice(0,Dl).map(({box:s,files:a})=>`${s} · ${z(a,"file")}`),n=t.slice(Dl);return n.length>0&&e.push(`and ${z(n.length,"box","boxes")} more · ${z(n.reduce((s,a)=>s+a.files,0),"file")}`),e}const Bg=t=>t===null?"Neither needed nor needing, it has no instability to speak of.":t<.3?"Stable: much stands on it, and it stands on little — hard to change, and seldom made to.":t>.7?"Unstable: it stands on much, and little stands on it — often made to change, and free to.":"Between the two: it is needed, and it needs.";function Rg(t){const[e,n]=[Wl(t.neededBy),Wl(t.needs)],s=Math.max(1,Math.min(8,Math.ceil(Math.sqrt(t.files.length*1.6)))),a=Math.max(qs*2,24+Math.ceil(t.files.length/s)*zs+8),o=dn+Math.max(e.length*qs,n.length*qs,a)+12,r=new Set(t.needing),i=(p,g)=>dn+a*(g+1)/(p+1),l=p=>dn+12+p*qs,c=(p,g,w,b)=>`M${A(p)} ${A(g)} C${A((p+w)/2)} ${A(g)} ${A((p+w)/2)} ${A(b)} ${A(w)} ${A(b)}`,h=e.map((p,g)=>{const w=l(g);return`<text class="coupled in" x="${cn-8}" y="${A(w+4)}" text-anchor="end">${S(p)}</text><path class="arrow in" d="${c(cn,w,rt.x-3,i(e.length,g))}" marker-end="url(#coupled-in)"/>`}).join(""),d=n.map((p,g)=>{const w=l(g);return`<path class="arrow out" d="${c(rt.x+rt.width,i(n.length,g),Hs-cn-3,w)}" marker-end="url(#coupled-out)"/><text class="coupled out" x="${Hs-cn+8}" y="${A(w+4)}">${S(p)}</text>`}).join(""),u=rt.x+(rt.width-s*zs)/2,m=t.files.map((p,g)=>`<circle class="file${r.has(p)?" needing":""}" cx="${A(u+(g%s+.5)*zs)}" cy="${A(dn+22+Math.floor(g/s)*zs)}" r="4"/>`).join(""),f=p=>`<marker id="coupled-${p}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="head ${p}" d="M0 0 L10 5 L0 10 z"/></marker>`;return`<svg class="coupling" data-box="${S(t.box)}" viewBox="0 0 ${Hs} ${A(o)}" role="img" aria-label="${S(`${t.box}: ${t.ca} files elsewhere need it, ${t.ce} of its files need elsewhere`)}"><defs>${f("in")}${f("out")}</defs><text class="side in" x="${cn-8}" y="14" text-anchor="end">Ca = ${t.ca}: files elsewhere that need it</text><text class="side out" x="${Hs-cn+8}" y="14">Ce = ${t.ce}: its files that need elsewhere</text><rect class="box" x="${rt.x}" y="${dn}" width="${rt.width}" height="${A(a)}" rx="5"/><text class="box-name" x="${rt.x+rt.width/2}" y="${dn+11}" text-anchor="middle">${S(t.box.split("/").pop()??t.box)}</text>${m}${h}${d}</svg>`}function lm(t,e=Fg(t)){const n=ro(t,e),{ca:s,ce:a,instability:o}=n,r=o===null?"I has nothing to divide":`I = Ce / (Ca + Ce) = ${a} / (${s} + ${a}) = ${Math.round(o*100)/100}`;return`<figure class="changes-figure coupling-figure">${Rg(n)}<figcaption><strong>${S(e)}</strong>: Ca = ${s}, the files elsewhere that need something in it; Ce = ${a}, its own files that need something elsewhere. ${r}. ${Bg(o)}</figcaption></figure>`}function Dg(t,e,n,s=12){const a=new Map(e.map(p=>[p.id,p])),o=new Set(n.modules.map(p=>p.id)),r=p=>o.has(p)&&a.get(p)?.test===!1,i=n.dependencies.map(({from:p,to:g})=>[p,g]),l={arrow:"an arrow",through:"arrows through others",none:"no arrow at all"},c=(p,g)=>l[_u(i,p,g)],d=t.filter(({a:p,b:g})=>r(p)&&r(g)).slice(0,s).map(({a:p,b:g,together:w})=>({together:w,a:a.get(p)?.path??"",b:a.get(g)?.path??"",joined:c(p,g)})),u=d.filter(p=>p.joined==="no arrow at all").length,m=d.map(p=>`<tr${p.joined==="no arrow at all"?' class="hidden"':""}><td>${p.together}</td><td><code>${vs(p.a)}</code></td><td><code>${vs(p.b)}</code></td><td>${p.joined}</td></tr>`).join(""),f=`The ${d.length} pairs of files that changed together most, the tests and the sweeps left out, and what joins them in the source now. ${u} of them ${u===1?"has":"have"} no arrow between them, near or far.`;return`<figure class="changes-figure"><table class="together"><thead><tr><th>commits</th><th>one file</th><th>and the other</th><th>between them</th></tr></thead><tbody>${m}</tbody></table><figcaption>${f}</figcaption></figure>`}const Hl=560,Gs=400,Ne={left:44,right:16,top:12,bottom:44},Wg=[0,1,2,5,10,20,50,100],jo=3,_s=t=>`${Math.round(t*10)/10}`,Lo=t=>t.length>1?`${t.slice(0,-1).join(", ")} and ${t.at(-1)}`:t[0]??"";function Hg(t,e){const n=new Map(e.filter(k=>!k.test&&k.went===void 0).map(k=>[k.id,k.path])),s=[...t].flatMap(([k,x])=>{const T=n.get(k);return T===void 0?[]:[{path:T,...x}]}),a=Math.max(1,...s.map(({expected:k,actual:x})=>Math.max(k,x))),[o,r]=[Hl-Ne.left-Ne.right,Gs-Ne.top-Ne.bottom],i=k=>Ne.left+Math.sqrt(k/a)*o,l=k=>Ne.top+r-Math.sqrt(k/a)*r,c=s.filter(({expected:k,actual:x})=>x>=2*k&&x-k>=2).sort((k,x)=>x.actual-x.expected-(k.actual-k.expected)),h=s.filter(({expected:k,actual:x})=>x<=k/2&&k-x>=1).sort((k,x)=>x.expected-x.actual-(k.expected-k.actual)),d=[...s].sort((k,x)=>x.expected-k.expected).slice(0,jo),u=Wg.filter(k=>k<=a).map(k=>`<text x="${A(i(k))}" y="${A(Gs-Ne.bottom+14)}" text-anchor="middle">${k}</text><text x="${A(Ne.left-6)}" y="${A(l(k)+3)}" text-anchor="end">${k}</text>`).join(""),m=s.map(k=>`<circle class="file${c.includes(k)?" above":h.includes(k)?" below":""}" cx="${A(i(k.expected))}" cy="${A(l(k.actual))}" r="3.2"><title>${S(`${k.path}: ${k.actual} changes, ${_s(k.expected)} from its ground`)}</title></circle>`).join(""),f=(k,x,T)=>{const $=l(k.actual)+(x==="above"?-4:12)+T*11,E=$>Ne.top+r-3?l(k.actual)-6-T*11:$;return`<text class="name ${x}" x="${A(i(k.expected)+6)}" y="${A(E)}">${S(k.path.split("/").pop()??k.path)}</text>`},p=[...c.slice(0,2).map((k,x)=>f(k,"above",x)),...h.slice(0,2).map((k,x)=>f(k,"below",x))].join(""),g=`<svg class="ground" viewBox="0 0 ${Hl} ${Gs}" role="img" aria-label="Every file by the changes its ground would lead one to expect and the changes it had"><rect class="frame" x="${Ne.left}" y="${Ne.top}" width="${o}" height="${r}"/><line class="even" x1="${A(i(0))}" y1="${A(l(0))}" x2="${A(i(a))}" y2="${A(l(a))}"/><text class="even-name" x="${A(i(a*.62))}" y="${A(l(a*.62)+14)}">as its ground would lead one to expect</text>${m}${p}${u}<text class="axis" x="${A(Ne.left+o/2)}" y="${Gs-8}" text-anchor="middle">what its ground would lead one to expect, in changes</text><text class="axis" transform="translate(12 ${A(Ne.top+r/2)}) rotate(-90)" text-anchor="middle">the changes it had</text></svg>`,w=[`The files whose ground would lead one to expect the most changes: ${Lo(d.map(k=>`${k.path} (${_s(k.expected)})`))}.`,c.length>0?`The ones that changed far more than theirs would: ${Lo(c.slice(0,jo).map(k=>`${k.path} (${k.actual} against ${_s(k.expected)})`))}.`:"",h.length>0?`The ones that changed far less: ${Lo(h.slice(0,jo).map(k=>`${k.path} (${k.actual} against ${_s(k.expected)})`))}.`:""].filter(Boolean).join(" "),b=(k,x)=>`<span class="key dot ${k}"></span>${x}`,v=`<p class="changes-legend">${b("above","changed far more than its ground would lead one to expect")}${b("below","far less")}${b("even","about as much")}</p>`;return`<figure class="changes-figure">${g}${v}<figcaption>${S(w)}</figcaption></figure>`}function ri(t,e){const{ids:n,weights:s}=Ct(t),a=l=>[...s.get(l)?.values()??[]].reduce((c,h)=>c+h,0),o=n.reduce((l,c)=>l+a(c),0);if(o===0)return 0;const r=new Map,i=new Map;for(const l of n){const c=e.get(l)??-1-l;i.set(c,(i.get(c)??0)+a(l));for(const[h,d]of s.get(l)??[])(e.get(h)??-1-h)===c&&r.set(c,(r.get(c)??0)+d)}return[...i].reduce((l,[c,h])=>l+(r.get(c)??0)/o-(h/o)**2,0)}const qg=720,ql=240,zl=20,Gl=12,_l=3,Po=3,zg={platform:"frame",features:"feature"};function Gg(t,e){const n=new Map(t.modules.map(v=>[v.id,v.path])),s=new Map;for(const[v,k]of e){const x=oe(n.get(v)??""),T=s.get(k)??new Map;T.set(x,(T.get(x)??0)+1),s.set(k,T)}const a=[...s.values()].map(v=>({boxes:[...v].sort((k,x)=>x[1]-k[1]||k[0].localeCompare(x[0])),files:[...v.values()].reduce((k,x)=>k+x,0)})).sort((v,k)=>k.files-v.files||(v.boxes[0]?.[0]??"").localeCompare(k.boxes[0]?.[0]??"")),o=a.filter(v=>v.files>=_l),r=Math.max(1,...o.map(v=>v.files)),i=o.map((v,k)=>{const x=6+k*zl;let T=0;const $=v.boxes.map(([P,N])=>{const M=N/r*ql,F=`<rect class="part ${zg[mt(P)]??"root"}" x="${A(T)}" y="${A(x)}" width="${A(Math.max(1,M-2))}" height="${Gl}" rx="2"><title>${S(`${P}: ${N}`)}</title></rect>`;return T+=M,F}).join(""),E=v.boxes.slice(0,Po).map(([P,N])=>`${P.split("/").pop()} ${N}`).join(", "),I=v.boxes.length>Po?` and ${v.boxes.length-Po} more`:"";return`${$}<text class="group" x="${ql+12}" y="${A(x+Gl-2)}">${S(`${z(v.files,"file")}: ${E}${I}`)}</text>`}).join(""),l=6+o.length*zl+4,c=`<svg class="groups" viewBox="0 0 ${qg} ${l}" role="img" aria-label="The groups the arrows make of the files, each as the boxes its files are in">${i}</svg>`,h=new Map(t.modules.filter(v=>!v.test).map(v=>[v.id,oe(v.path)])),d=[...new Set(h.values())],u=new Map([...h].map(([v,k])=>[v,d.indexOf(k)])),m=new Map;for(const v of h.values())m.set(v,(m.get(v)??0)+1);const f=[...m.keys()].filter(v=>mt(v)==="features"&&v.includes("/")&&!v.endsWith(".ts")),p=f.filter(v=>a.some(k=>k.boxes.length===1&&k.boxes[0]?.[0]===v&&k.files===m.get(v))),g=a.length-o.length,w=`The arrows alone, with no box said, gather the ${z(e.size,"file")} that ship into ${z(a.length,"group")}${g>0?`, ${z(g,"group")} of fewer than ${_l} files among them, not drawn`:""}. ${p.length} of the ${z(f.length,"feature")} ${p.length===1?"is a group to itself":"are a group to themselves"}: all of ${p.length===1?"its":"their"} files, and nothing else. Drawn as the boxes say, the source has a modularity of ${ri(t,u).toFixed(2)}; drawn as the arrows would, ${ri(t,e).toFixed(2)}.`,b=(v,k)=>`<span class="key ${v}"></span>${k}`;return`<figure class="changes-figure">${c}<p class="changes-legend">${b("frame","a box of the frame")}${b("feature","a feature")}${b("root","the top of the source")}</p><figcaption>${S(w)}</figcaption></figure>`}function _g(t,e,n,s=12,a=e){const o=t.filter(h=>!h.test&&h.went===void 0).sort((h,d)=>d.changed.length-h.changed.length||d.lines-h.lines||h.path.localeCompare(d.path)).slice(0,s),r=h=>n?.lines[h.path],i=o.map(h=>{const d=r(h);return`<tr><td><code>${vs(h.path)}</code></td><td>${h.changed.length}</td><td>${h.lines}</td><td>${d===void 0?"–":`${Math.round(d)}%`}</td><td>${Yu(h,e,a)}</td></tr>`}).join(""),l=o.filter(h=>r(h)===0).length,c=[`The ${o.length} files changed most, each one's life on the same line of commits, from the first to the last: a dot where it was written, and a mark for every commit that changed it.`,n?`${l} of them ${l===1?"has":"have"} no line a test runs.`:""].join(" ");return`<figure class="changes-figure"><table class="hotspots"><thead><tr><th>file</th><th>changes</th><th>lines</th><th>tests run</th><th>its life, commit by commit</th></tr></thead><tbody>${i}</tbody></table><figcaption>${c.trim()}</figcaption></figure>`}const Fo={width:440,height:290},me={left:52,right:428,top:14,bottom:238},ii={width:250,height:214,bar:130},Ug=[1,2,5,10,20,50,100,200,500],Yg=[1,.1,.01,.001],Ul=t=>t>=10?`${Math.round(t)}`:t.toFixed(1),Ya=t=>t.split("/").pop()??t;function Yl(t){const e=new Map;for(const s of t)s>0&&e.set(s,(e.get(s)??0)+1);let n=[...e.values()].reduce((s,a)=>s+a,0);return[...e].sort((s,a)=>s[0]-a[0]).map(([s,a])=>{const o={degree:s,files:n};return n-=a,o})}function Ja(t,e){const n=Math.max(0,...t);return{degree:n,path:e[t.indexOf(n)]?.path??""}}function Jl(t,e,n,s,a){const o=Math.max(n,s)||1,r=(i,l,c,h)=>{const d=Math.max(1.5,i/o*ii.bar);return`<rect class="bar ${l}" x="4" y="${c}" width="${A(d)}" height="11" rx="2"/><text class="value" x="${A(4+d+6)}" y="${c+9}">${a(i)} ${h}</text>`};return`<text class="pair" x="4" y="${t}">${e}</text>${r(n,"mine",t+7,"here")}${r(s,"chance",t+22,"at random")}`}function Jg(t,e){const n=Math.max(2,...t.neededBy,...t.needs),s=Math.max(2,t.files),a=d=>me.left+Math.log(d)/Math.log(n)*(me.right-me.left),o=d=>me.top+-Math.log(d)/Math.log(s)*(me.bottom-me.top),r=(d,u,m)=>{const f=d.map(({degree:w,files:b})=>`${A(a(w))},${A(o(b/t.files))}`),p=f.length>1?`<polyline class="tail ${u}" points="${f.join(" ")}"/>`:"",g=d.map(({degree:w,files:b})=>`<circle class="dot ${u}" cx="${A(a(w))}" cy="${A(o(b/t.files))}" r="3"><title>${m} ${w} or more: ${z(b,"file")}, ${fe(b,t.files)}</title></circle>`).join("");return p+g},[i,l]=[Ja(t.neededBy,e),Ja(t.needs,e)],c=[{end:i,kind:"in",words:`${Ya(i.path)}, needed by ${i.degree}`},{end:l,kind:"out",words:`${Ya(l.path)}, needing ${l.degree}`}].filter(({end:d})=>d.degree>0).map(({kind:d,words:u},m)=>`<circle class="dot ${d}" cx="${me.right-9}" cy="${me.top+13+m*15}" r="3"/><text class="end" x="${me.right-17}" y="${me.top+16.5+m*15}" text-anchor="end">${S(u)}</text>`).join(""),h=Ug.filter(d=>d<=n).map(d=>`<text class="tick" x="${A(a(d))}" y="${me.bottom+14}" text-anchor="middle">${d}</text>`).join("")+Yg.filter(d=>d>=1/s).map(d=>`<text class="tick" x="${me.left-6}" y="${A(o(d)+3)}" text-anchor="end">${d*100}%</text>`).join("");return`<svg class="network tails" viewBox="0 0 ${Fo.width} ${Fo.height}" role="img" aria-label="The share of files needed by so many others or more, and the share needing so many or more, on log scales"><rect class="frame" x="${me.left}" y="${me.top}" width="${me.right-me.left}" height="${me.bottom-me.top}"/>${h}${r(Yl(t.needs),"out","needing")}${r(Yl(t.neededBy),"in","needed by")}${c}<text class="axis" x="${(me.left+me.right)/2}" y="${Fo.height-22}" text-anchor="middle">how many others: needed by, or needing (a log scale)</text><text class="axis" transform="translate(12 ${(me.top+me.bottom)/2}) rotate(-90)" text-anchor="middle">the share of files (a log scale)</text></svg>`}function Kg(t){return`<svg class="network chance" viewBox="0 0 ${ii.width} ${ii.height}" role="img" aria-label="The network's clustering and paths against a random network as big"><text class="side-title" x="4" y="22">against a random network as big</text>`+Jl(52,"clustering",t.clustering,t.randomClustering,e=>e.toPrecision(2))+Jl(112,"mean way between two files, in arrows",t.meanPath,t.randomPath,e=>e.toFixed(2))+`<text class="pair" x="4" y="176">small-world-ness</text><text class="hero" x="4" y="206">${t.smallWorld.toFixed(1)}</text></svg>`}function Vg(t){const e=Gi(t),n=t.modules.filter(c=>!c.test),s=e.randomPath>0&&e.meanPath>0,[a,o]=[Ja(e.neededBy,n),Ja(e.needs,n)],r=e.neededBy.filter(c=>c<=2).length,i=e.arrows===0?`The ${z(e.files,"file")} that ship need nothing of each other yet.`:`Of the ${z(e.files,"file")} that ship, ${fe(r,e.files)} are needed by two others or fewer, and ${Ya(a.path)} is needed by ${a.degree}, the most; ${Ya(o.path)} needs ${o.degree}, the most. `+(s?`The network is ${Ul(e.clustering/e.randomClustering)} times as clustered as a random network of as many files and links, and the ways between its files are ${Ul(e.meanPath/e.randomPath)} times as long: a small-world-ness of ${e.smallWorld.toFixed(1)}.`:"It has too few links yet to set against a random network."),l=(c,h)=>`<span class="key ${c}"></span>${h}`;return`<figure class="changes-figure"><div class="network-drawings">${Jg(e,n)}${s?Kg(e):""}</div><p class="changes-legend">${l("needed-by","needed by so many or more")}${l("needing","needing so many or more")}</p><figcaption>${S(i)}</figcaption></figure>`}const Kl=240,Us=36,Ys=4,Xg=new Intl.DateTimeFormat("en-GB",{day:"numeric",month:"long",year:"numeric",timeZone:"Europe/Madrid"}),On=[{key:"againstStability",name:"arrows against stability",counts:"box arrows from a box to one less stable than itself, by Robert C. Martin's measure; the composition's aside, which has to point at every feature",said:t=>`${t} box ${t===1?"arrow":"arrows"} against stability`},{key:"deepestCore",name:"deepest core",counts:"how deep the knot of files goes: what is left when every file with fewer links than that is taken away, again and again",said:t=>`a core ${t} deep`},{key:"tallestStack",name:"tallest stack",counts:"the longest chain of what needs what, in arrows",said:t=>`a stack ${t} ${t===1?"arrow":"arrows"} tall`},{key:"untested",name:"untested files",counts:"files that ship with something in them to run that no test imports",said:t=>`${t} ${t===1?"file":"files"} with something to run that no test imports`}],co=t=>t.length>1?`${t.slice(0,-1).join(", ")} and ${t.at(-1)}`:t[0]??"",li=t=>co(On.map(({key:e,said:n})=>n(t[e]??0))),hi=t=>Xg.format(new Date(t??""));function Zg(t,e,n,s,a){const o=Math.max(1,...t,...e.filter(h=>h!==null)),r=h=>Ys+h/Math.max(1,t.length-1)*(Kl-Ys*2),i=h=>Us-Ys-h/o*(Us-Ys*2),l=(h,d)=>t.slice(h,d+1).map((u,m)=>`${A(r(h+m))},${A(i(u))}`).join(" ");let c="";if(s!==null){c=`M${A(r(s))} ${A(i(e[s]??0))}`;for(let h=s+1;h<e.length;h+=1)c+=` H${A(r(h))} V${A(i(e[h]??0))}`;c+=" h0.1"}return`<svg class="ratchet-line" viewBox="0 0 ${Kl} ${Us}" role="img" aria-label="${a}: measured at every commit, and held by the ratchet from where it began">`+(s===null?"":`<line class="began" x1="${A(r(s))}" x2="${A(r(s))}" y1="0" y2="${Us}"/><path class="held-band" d="${c}"/>`)+`<polyline class="after" points="${l(n,t.length-1)}"/><polyline class="measured" points="${l(0,n)}"/><circle class="now" cx="${A(r(n))}" cy="${A(i(t[n]??0))}" r="2.5"/></svg>`}function Qg(t,e,n,s){if(!e)return n===null?"":`The ratchet began on ${hi(s[n])}, after this commit.`;const a=On.filter(({key:r})=>t[r]!==(e[r]??t[r]));if(a.length===0)return`At this commit, the ratchet holds ${li(e)}, and the source measures the same.`;const o=a.map(({key:r,said:i})=>`${i(t[r])}, ${t[r]>(e[r]??0)?"above":"below"} what it holds`);return`At this commit, the ratchet holds ${li(e)}; the source measures ${co(o)}.`}function ew(t,e,n,s){const a=t.slice(s,n+1).flatMap((r,i)=>{const l=e[s+i],c=On.filter(({key:h})=>l&&r[h]>(l[h]??r[h]));return c.length>0?[c]:[]});if(a.length===0)return"At no commit since it began has the source measured more than the ratchet held.";const o=On.filter(r=>a.some(i=>i.includes(r))).map(({name:r})=>`the ${r}`);return`At ${z(a.length,"commit")} since it began, the source measured more than the ratchet held: ${co(o)}.`}function tw(t,e,n){const s=[];return t.slice(0,e+1).forEach((a,o)=>{const r=t[o-1]??null;if(!a||JSON.stringify(a)===JSON.stringify(r))return;if(!r){s.push(`${hi(n[o])}: began, holding ${li(a)}`);return}const i=On.filter(({key:h})=>a[h]!==r[h]),l=i.filter(({key:h})=>(a[h]??0)<(r[h]??0)).length,c=l===i.length?"tightened":l===0?"loosened":"changed";s.push(`${hi(n[o])}: ${c}, ${co(i.map(({key:h,name:d})=>`the ${d} from ${r[h]} to ${a[h]}`))}`)}),s.length>0?`<p class="ratchet-log-title">How the ratchet went</p><ol class="ratchet-log">${s.map(a=>`<li>${a}</li>`).join("")}</ol>`:""}function nw(t,e,n,s){const a=t[e]??t.at(-1);if(!a)return"";const o=n.findIndex(h=>h!==null),r=o<0?null:o,i=On.map(({key:h,name:d,counts:u})=>{const m=n.map(f=>f?f[h]??null:null);return`<tr><td><strong>${d}</strong><br><span class="ratchet-counts">${u}</span></td><td>${Zg(t.map(f=>f[h]),m,e,r,d)}</td><td class="held">${m[e]??"–"}</td><td class="now">${a[h]}</td></tr>`}).join(""),l=[Qg(a,n[e]??null,r,s),r!==null&&e>=r?ew(t,n,e,r):""].filter(Boolean).join(" "),c=(h,d)=>`<span class="key ${h}"></span>${d}`;return`<figure class="changes-figure"><table class="ratchet"><thead><tr><th>what the ratchet holds</th><th>over the history</th><th>held</th><th>measured</th></tr></thead><tbody>${i}</tbody></table><p class="changes-legend">${c("ratchet-measured","measured at every commit")}${c("ratchet-held","held by the ratchet")}</p>${tw(n,e,s)}${l?`<figcaption>${l}</figcaption>`:""}</figure>`}function uo(t){if(t<=0)return[0];const e=10**Math.floor(Math.log10(t)),n=t/e>=5?e:t/e>=2?e/2:e/5,s=[];for(let a=0;a<=t;a+=n)s.push(Math.round(a*100)/100);return s}const Bo=600,Js=150,it={top:12,right:12,bottom:22,left:40},sw=3,Vl=new WeakMap,aw=t=>{const e=Vl.get(t);if(e!==void 0)return e;const n=rm(t);return Vl.set(t,n),n};function ow(t,e){const n=t.slice(0,e+1),s=n.map(aw),a=Math.max(.01,...s),o=p=>it.left+p/Math.max(1,t.length-1)*(Bo-it.left-it.right),r=p=>it.top+(1-p/a)*(Js-it.top-it.bottom),i=s.map((p,g)=>`${A(o(g))},${A(r(p))}`).join(" "),l=uo(Math.round(a*1e3)/10).map(p=>p/100).map(p=>`<line class="grid" x1="${it.left}" x2="${Bo-it.right}" y1="${A(r(p))}" y2="${A(r(p))}"/><text x="${it.left-6}" y="${A(r(p)+3)}" text-anchor="end">${fe(p,1)}</text>`).join(""),c=`<svg class="reach" viewBox="0 0 ${Bo} ${Js}" role="img" aria-label="The share of the source a change to one file could reach, commit by commit">${l}<polyline class="reach" points="${i}"/><text x="${A(o(0))}" y="${Js-6}">the first commit</text><text x="${A(o(t.length-1))}" y="${Js-6}" text-anchor="end">the last</text></svg>`,h=n.at(-1)??{modules:[],dependencies:[]},d=new Map(h.modules.map(p=>[p.id,p.path])),m=[...zi(h)].sort((p,g)=>g[1]-p[1]||(d.get(p[0])??"").localeCompare(d.get(g[0])??"")).slice(0,sw).map(([p,g])=>`${d.get(p)}, whose change could reach ${z(g,"file")}`),f=`In theory a change to one file could reach ${fe(s.at(-1)??0,1)} of the source, on average; at the first commit, ${fe(s[0]??0,1)}. The farthest reaching: ${m.length>1?`${m.slice(0,-1).join("; ")}; and ${m.at(-1)}`:m[0]??"none"}.`;return`<figure class="changes-figure">${c}<figcaption>${S(f)}</figcaption></figure>`}function Xl(t,e){const[n,s]=[fe(t.carried,t.changes),fe(e.carried,e.changes)],[a,o]=[t.carried/Math.max(1,t.changes),e.carried/Math.max(1,e.changes)];return{how:n===s?"as often":a<o?"less often":"more often",shares:`${n} against ${s}`}}function rw(t){const{most:e}=t;if(!e||e.changes*2<=t.changes)return"";const n={changes:t.changes-e.changes,carried:t.carried-e.carried};return` But ${e.changes} of those ${t.changes} were changes to one file, ${S(e.path)}, and carried ${fe(e.carried,e.changes)}; the rest carried ${fe(n.carried,n.changes)}.`}function iw(t){const e=(r,i)=>t.find(l=>l.across===r&&l.typeOnly===i)??{across:r,typeOnly:i,changes:0,carried:0,most:null},n=r=>`<td>${fe(r.carried,r.changes)} · ${r.carried} of ${r.changes}</td>`,s=(r,i)=>`<tr><th scope="row">${i}</th>${n(e(r,!1))}${n(e(r,!0))}</tr>`,a=Xl(e(!0,!0),e(!0,!1)),o=Xl(e(!1,!0),e(!1,!1));return`<figure class="changes-figure"><table class="ripples"><thead><tr><th></th><th>onto a value</th><th>onto only a type</th></tr></thead><tbody>${s(!1,"inside a box")}${s(!0,"across two boxes")}</tbody></table><figcaption>Across boxes, an arrow onto a type carried a change ${a.how} ${a.how==="as often"?"as":"than"} one onto a value: ${a.shares}.${rw(e(!0,!0))} Inside a box, ${o.how}: ${o.shares}.</figcaption></figure>`}function lw(t,e){const n=o=>(o.went??e)-1-o.born,s=Math.max(0,...t.map(n)),a=[];for(let o=1,r=1;o<=s;o=r+1,r*=2){const i=Math.min(r,s),l=t.reduce((h,d)=>h+Math.max(0,Math.min(i,n(d))-o+1),0),c=t.reduce((h,d)=>h+d.changed.filter(u=>u-d.born>=o&&u-d.born<=i).length,0);a.push({from:o,to:i,lived:l,changed:c})}return a}const Ks=600,Ro=190,Dt={top:18,right:8,bottom:36,left:8},hw=34,cw=({from:t,to:e})=>t===e?`${t}`:`${t}–${e}`,Zl=t=>t.reduce((e,n)=>({lived:e.lived+n.lived,changed:e.changed+n.changed}),{lived:0,changed:0});function dw(t,e){const n=t.filter(w=>!w.test),s=lw(n,e),a=w=>w.lived>0?w.changed/w.lived:0,o=Math.max(1e-4,...s.map(a)),r=(Ks-Dt.left-Dt.right)/Math.max(1,s.length),i=Math.min(hw,r*.6),l=Ro-Dt.bottom,c=s.map((w,b)=>{const v=a(w)/o*(l-Dt.top),[k,x]=[Dt.left+r*b+(r-i)/2,l-v];return`<rect class="bar" x="${A(k)}" y="${A(x)}" width="${A(i)}" height="${A(v)}" rx="2"><title>${w.changed} of ${w.lived}</title></rect><text class="value" x="${A(k+i/2)}" y="${A(x-4)}" text-anchor="middle">${fe(w.changed,w.lived)}</text><text class="age" x="${A(k+i/2)}" y="${A(l+13)}" text-anchor="middle">${cw(w)}</text>`}).join(""),h=`<svg class="settling" viewBox="0 0 ${Ks} ${Ro}" role="img" aria-label="The share of commits that changed a file, by how many commits old it was"><line class="base" x1="${Dt.left}" x2="${Ks-Dt.right}" y1="${A(l)}" y2="${A(l)}"/>${c}<text class="axis" x="${Ks/2}" y="${Ro-6}" text-anchor="middle">its age: the commits since the one that wrote it</text></svg>`,d=n.filter(w=>w.went===void 0),u=d.filter(w=>w.changed.length===0).length,m=Zl(s.filter(w=>w.to<=2)),f=Zl(s.filter(w=>w.from>8)),p=[`${u} of the ${z(d.length,"file")} that ship have not changed since the commit that wrote them.`];if(m.lived>0){const w=f.lived>0?`, and in ${fe(f.changed,f.lived)} of those after its eighth`:"";p.push(`A file changed in ${fe(m.changed,m.lived)} of the first two commits it lived through${w}.`)}const g=p.join(" ");return`<figure class="changes-figure">${h}<figcaption>${g}</figcaption></figure>`}const Ql=560,Vs=420,Ke={left:46,right:14,top:14,bottom:44},uw=2.5,Et=t=>t.changes/Math.max(1,t.files),hm=t=>`${Math.round(t*10)/10}`,mw=t=>Math.abs(t.abstractness+(t.instability??0)-1),cm=t=>t.instability!==null&&t.abstractness+t.instability<.5,dm=t=>t.filter(e=>cm(e)&&e.changes>0).sort((e,n)=>Et(n)-Et(e)||n.changes-e.changes);function fw(t){const[e,n]=[Ql-Ke.left-Ke.right,Vs-Ke.top-Ke.bottom],s=u=>Ke.left+u*e,a=u=>Ke.top+(1-u)*n,o=(u,m)=>`<polygon class="zone ${u}" points="${m.map(([f,p])=>`${A(s(f))},${A(a(p))}`).join(" ")}"/>`,i=t.filter(u=>u.instability!==null).sort((u,m)=>Et(u)-Et(m)||m.files-u.files).map(u=>{const m=`${u.box}: needed by ${z(u.neededBy,"file")} elsewhere, needs ${u.needs}; ${z(u.changes,"change")} to its ${z(u.files,"file")}`;return`<circle class="box" data-box="${S(u.box)}" cx="${A(s(u.instability??0))}" cy="${A(a(u.abstractness))}" r="${A(2.5+Math.sqrt(u.files)*.9)}" style="--v:${Math.min(1,Et(u)/uw).toFixed(2)}"><title>${S(m)}</title></circle>`}).join(""),l=dm(t).slice(0,4).sort((u,m)=>m.abstractness-u.abstractness||(u.instability??0)-(m.instability??0)).map((u,m)=>({box:u,x:s(.17),y:a(.44)+m*14})),c=l.map(({box:u,x:m,y:f})=>`<line class="leader" x1="${A(m-3)}" y1="${A(f-3)}" x2="${A(s(u.instability??0))}" y2="${A(a(u.abstractness))}"/>`).join(""),h=l.map(({box:u,x:m,y:f})=>`<text class="name" x="${A(m)}" y="${A(f)}">${S(u.box)}</text>`).join(""),d=[0,.5,1].map(u=>`<text x="${A(s(u))}" y="${A(Vs-Ke.bottom+14)}" text-anchor="middle">${u}</text>${u===0?"":`<text x="${A(Ke.left-6)}" y="${A(a(u)+3)}" text-anchor="end">${u}</text>`}`).join("");return`<svg class="stability" viewBox="0 0 ${Ql} ${Vs}" role="img" aria-label="Every box by how unstable and how abstract it is, and how often it changed">`+o("pain",[[0,0],[.5,0],[0,.5]])+o("useless",[[1,1],[.5,1],[1,.5]])+`<rect class="frame" x="${Ke.left}" y="${Ke.top}" width="${e}" height="${n}"/><line class="sequence" x1="${A(s(0))}" y1="${A(a(1))}" x2="${A(s(1))}" y2="${A(a(0))}"/><text class="zone-name" x="${A(s(.01))}" y="${A(a(.5)-5)}">zone of pain</text><text class="zone-name" x="${A(s(.99))}" y="${A(a(.5)+13)}" text-anchor="end">zone of uselessness</text><text class="zone-name" transform="translate(${A(s(.62))} ${A(a(.38)-6)}) rotate(${A(Math.atan2(n,e)*180/Math.PI)})" text-anchor="middle">the main sequence</text>${c}${i}${h}${d}<text class="axis" x="${A(s(.5))}" y="${Vs-8}" text-anchor="middle">instability: how little needs it, so how free it is to change</text><text class="axis" transform="translate(12 ${A(a(.5))}) rotate(-90)" text-anchor="middle">abstractness: its files of nothing but types</text></svg>`}function pw(t){const[e]=t;if(!e)return" No arrow between boxes goes against his rule of stable dependencies.";const n=new Map;for(const{from:r}of t)n.set(r,(n.get(r)??0)+1);const[s,a=0]=[...n].sort((r,i)=>i[1]-r[1])[0]??[],o=s&&a*2>t.length?` ${a} of them leave ${s}.`:"";return` ${z(t.length,"arrow")} between boxes ${t.length===1?"goes":"go"} from a box to a less stable one, against his rule of stable dependencies; the steepest, from ${e.from} to ${e.to}.${o}`}function gw(t){const e=t.filter(cm).length,n=dm(t).map((a,o)=>`${a.box} (${hm(Et(a))}${o===0?` ${Et(a)===1?"change":"changes"} a file`:""})`),s=n.length>1?`${n.slice(0,-1).join(", ")} and ${n.at(-1)}`:n[0]??"none of them";return`${z(e,"box","boxes")} ${e===1?"stands":"stand"} in the zone of pain. The ones there that have changed, the most first: ${s}.`}function ww(t){return`<details class="numbers"><summary>every box's figures</summary><table><thead><tr><th>box</th><th>files</th><th>needed by</th><th>needs</th><th>I</th><th>A</th><th>D</th><th>changes a file</th></tr></thead><tbody>${[...t].sort((n,s)=>n.box.localeCompare(s.box)).map(n=>`<tr><td><code>${vs(n.box)}</code></td><td>${n.files}</td><td>${n.neededBy}</td><td>${n.needs}</td><td>${n.instability===null?"–":n.instability.toFixed(2)}</td><td>${n.abstractness.toFixed(2)}</td><td>${n.instability===null?"–":mw(n).toFixed(2)}</td><td>${hm(Et(n))}</td></tr>`).join("")}</tbody></table></details>`}function yw(t,e=[]){return`<figure class="changes-figure">${fw(t)}<figcaption>${gw(t)}${pw(e)}</figcaption>${ww(t)}</figure>`}function bw({tested:t,withTest:e,untested:n}){return`<figure class="changes-figure tested"><p class="figure-number"><strong>${fe(e,t)}</strong> of the changes to a file a test imports came with its test</p><figcaption>${e} of the ${t} changes to a file a test imports came with a change to that test, or a new one, in the same commit. Another ${n} changes went to files with something to run that no test imports.</figcaption></figure>`}function vw(t,e,n=sn){const s=[!1,!0].flatMap(a=>[!1,!0].map(o=>({across:a,typeOnly:o,changes:0,carried:0,heads:new Map})));return t.changes.forEach((a,o)=>{const r=e[o-1];if(!r||a.changed.length===0||a.changed.length>n)return;const i=new Map(r.modules.filter(h=>!h.test).map(h=>[h.id,h.path])),l=new Set(a.changed),c=new Set(a.removed);for(const{from:h,to:d,typeOnly:u}of r.dependencies){const[m,f]=[i.get(h),i.get(d)];if(m===void 0||f===void 0||c.has(h)||!l.has(d))continue;const p=oe(m)!==oe(f),g=s.find(v=>v.across===p&&v.typeOnly===u);if(!g)continue;const w=l.has(h)?1:0,b=g.heads.get(d)??{changes:0,carried:0};g.heads.set(d,{path:f,changes:b.changes+1,carried:b.carried+w}),g.changes+=1,g.carried+=w}}),s.map(({heads:a,...o})=>({...o,most:[...a.values()].sort((r,i)=>i.changes-r.changes||r.path.localeCompare(i.path))[0]??null}))}const kw=["main.ts","features/allFeatures.ts"];function $w(t){const e=new Set(kw.map(oe)),n=Yi(t);return{againstStability:Ji(Ms(t),lo(t,[])).filter(({from:s})=>!e.has(s)).length,deepestCore:Math.max(0,...Q.cores(t).values()),tallestStack:Math.max(0,...Q.heights(t).values()),untested:t.modules.filter(s=>!s.test&&!s.typesOnly&&!n.has(s.id)).length}}const eh=new WeakMap;function xw(t){const e=eh.get(t);if(e)return e;const n=t.snapshots.map($w);return eh.set(t,n),n}function Tw(t,e,n=sn){const s={tested:0,withTest:0,untested:0};return t.changes.forEach((a,o)=>{const r=e[o];if(!r||a.changed.length>n)return;const i=new Map(r.modules.map(h=>[h.id,h])),l=new Map;for(const{from:h,to:d}of r.dependencies)i.get(h)?.test&&!i.get(d)?.test&&l.set(d,[...l.get(d)??[],h]);const c=new Set([...a.changed,...a.added.map(([h])=>h)]);for(const h of a.changed){const d=i.get(h);if(!d||d.test||d.typesOnly)continue;const u=l.get(h)??[];u.length===0?s.untested+=1:(s.tested+=1,u.some(m=>c.has(m))&&(s.withTest+=1))}}),s}const Sw={modules:[],dependencies:[]},Be=(t,e)=>{const n=nn(t,e);return{...n,source:n.snapshots.at(-1)??Sw}},um={"change-matrix":(t,e)=>Pg(t,e),"change-settling":(t,e)=>{const{history:n,lives:s}=Be(t,e);return dw(s,n.commits.length)},"change-hotspots":(t,e,n)=>{const{history:s,lives:a}=Be(t,e),o=n?.sha===s.commits.at(-1)?.sha?n:null;return _g(a,s.commits.length,o,12,t.history.commits.length)},"change-stability":(t,e)=>{const{history:n,source:s,lives:a}=Be(t,e),o=lo(s,a,pt(n));return yw(o,Ji(Ms(s),o))},"change-cascade":(t,e)=>{const{history:n,snapshots:s,source:a}=Be(t,e);return xg(wg(n,s),rm(a))},"change-ripples":(t,e)=>{const{history:n,snapshots:s}=Be(t,e);return iw(vw(n,s))},"change-together":(t,e)=>{const{history:n,lives:s,source:a}=Be(t,e);return Dg(Gu(n),s,a)},"change-tests":(t,e)=>{const{history:n,snapshots:s}=Be(t,e);return bw(Tw(n,s))},"change-ground":(t,e)=>{const n=Q.standings(t);return Hg(Wi(n,io(n,e),e),Be(t,e).lives)},"change-coupling":(t,e)=>lm(Be(t,e).source),"tangle-network":(t,e)=>Vg(Be(t,e).source),"tangle-groups":(t,e)=>{const{source:n}=Be(t,e);return Gg(n,Q.groups(n))},"tangle-bridges":(t,e)=>{const{source:n}=Be(t,e);return vg(n,Q.bridges(n))},"tangle-reach":(t,e)=>ow(t.snapshots,e),ratchet:(t,e)=>nw(xw(t),e,yg(t.history),t.history.commits.map(n=>n.date))};function y(t,e={},...n){const s=document.createElement(t);for(const[a,o]of Object.entries(e))o===void 0||o===!1||(typeof o=="function"?s.addEventListener(a.slice(2).toLowerCase(),o):o===!0?s.setAttribute(a,""):s.setAttribute(a,String(o)));for(const a of n)a==null||a===!1||s.append(a);return s}function mo(t){let e=!0;if(typeof IntersectionObserver!="function")return{onScreen:()=>e,stop:()=>{}};const n=new IntersectionObserver(s=>{for(const a of s)e=a.isIntersecting},{rootMargin:"100px"});return n.observe(t),{onScreen:()=>e,stop:()=>n.disconnect()}}function mm(t,e,n=new Set){return new Map(t.map(s=>[s.id,s.changed.filter(a=>a<=e&&!n.has(a)).length]))}const Mw=6,th=2.2;function Aw(t,e){const n=new Map;for(const{from:s,to:a}of t.dependencies){const[o,r]=e==="neededBy"?[a,s]:[s,a];n.set(o,(n.get(o)??new Set).add(r))}return new Map([...n].map(([s,a])=>[s,a.size]))}function Ew(t,e,n){if(e==="lines")return null;const s=e==="neededBy"||e==="needs"?Aw(t,e):n?.counts??new Map,a=Math.max(1,n?.most??0,...s.values());return new Map(t.modules.map(o=>[o.id,th+(Mw-th)*Math.sqrt((s.get(o.id)??0)/a)]))}const Ow={modules:[],dependencies:[]},Iw={neededBy:"a ball as big as the files that need it",needs:"a ball as big as the files it needs",reachedBy:"a ball as big as all the files a change to it could reach",bridges:"a ball as big as it stands between the others",changes:"a ball as big as the commits that changed it so far",lines:"a ball as big as its lines"},Cw={plain:"",heat:"warm as it changed lately, cooling by half every six commits",exposure:"warm as often as files that stood where it stood changed",stability:"as deep as its box is stable, by Robert C. Martin's measure, with the box arrows that go against it in red"},Nw={1:"point at a file for what it needs and what needs it, keyed on the line over the picture",2:"point at a file for what it needs and what needs it, two arrows out",3:"point at a file for what it needs and what needs it, three arrows out",all:"point at a file for everything it needs and everything that needs it",group:"point at a file for its group: the files the arrows gather with it, whatever their box",together:"point at a file for what changed with it"};function jw(t){const e=Math.max(0,...t.values());return new Map([...t].map(([n,s])=>[n,e>0?s/e:0]))}function Lw(t,e,n,s){const a={tones:null,ramp:null,against:new Set};if(n==="plain")return a;if(n==="heat")return{...a,ramp:"warm",tones:new Map([...Hi(t.lives,e,void 0,pt(t.history))].map(([h,d])=>[h,Math.min(1,d)]))};if(n==="exposure"){const h=Q.standings(t),d=Wi(h,io(h,e),e),u=new Set(s.modules.map(m=>m.id));return{...a,ramp:"warm",tones:jw(new Map([...d].filter(([m])=>u.has(m)).map(([m,{expected:f}])=>[m,f])))}}const o=nn(t,e),r=lo(s,o.lives,pt(o.history)),i=new Map(r.map(h=>[h.box,h.instability])),l=new Map(s.modules.flatMap(h=>{const d=i.get(oe(h.path));return d==null?[]:[[h.id,1-d]]})),c=new Set(Ji(Ms(s),r).map(({from:h,to:d})=>`${h}>${d}`));return{tones:l,ramp:"cool",against:c}}function Pw(t,e,n){const s=t.snapshots[e]??Ow,a={changes:()=>{const l=pt(t.history);return{counts:mm(t.lives,e,l),most:Math.max(0,...t.lives.map(c=>c.changed.filter(h=>!l.has(h)).length))}},reachedBy:()=>({counts:Q.reach(s)}),bridges:()=>({counts:Q.bridges(s)})},o=Ew(s,n.sizing,a[n.sizing]?.()),r=n.together?Uu(nn(t,e).history,s):[],i=[Iw[n.sizing],Cw[n.colour],n.together?"a warm thread for two files that changed together twice or more, dashed where no arrow joins them":"",Nw[n.pointing]];return{sizes:o,...Lw(t,e,n.colour,s),threads:r,groups:n.pointing==="group"?Q.groups(s):null,said:i.filter(Boolean).join(" · ")}}const Ka=3,Fw={1:1,2:2,3:3,all:1/0},nh=t=>t.split("/").pop()??t,sh=t=>t>Ka?` and ${t-Ka} more`:"";function Bw(t,e,n,s,a){const o=a===void 0?"":` · tests run ${Math.round(a)}% of it`,r=`<code>${S(t)}</code> · `;if(e==="group"){const c=new Map;for(const u of n.tied){const m=oe(s.get(u)??"");c.set(m,(c.get(m)??0)+1)}const h=[...c].sort((u,m)=>m[1]-u[1]||u[0].localeCompare(m[0])),d=h.slice(0,Ka).map(([u,m])=>`${nh(u)} ${m}`).join(", ");return`${r}<span class="key group"></span>${S(`its group: ${n.tied.size} files in ${h.length} ${h.length===1?"box":"boxes"}: ${d}${sh(h.length)}`)}${o}`}if(e==="together"){const c=n.partners.slice(0,Ka).map(([h,d])=>`${nh(s.get(h)??"")} ${d}×`).join(", ");return`${r}<span class="key together"></span>${S(n.partners.length>0?`changed with ${c}${sh(n.partners.length)}`:"changed with no file twice")}${o}`}const i=Fw[e]??1,l=c=>{const h=[...c.values()].filter(d=>d===1).length;return i>1&&c.size>h?`${h} (${c.size} within ${Number.isFinite(i)?i:"any"})`:`${h}`};return`${r}<span class="key needs"></span>needs ${l(n.needs)} · <span class="key needed-by"></span>needed by ${l(n.neededBy)}${o}`}function Rw(t,e,n,s){const a=(o,r)=>r===e?0:o.get(r);return t.flatMap(([o,r])=>{const[i,l]=[a(n,o),a(s,r)];return[...i!==void 0&&n.get(r)===i+1?[{from:o,to:r,kind:"needs",distance:i+1}]:[],...l!==void 0&&s.get(o)===l+1?[{from:o,to:r,kind:"neededBy",distance:l+1}]:[]]})}const Dw={1:1,2:2,3:3,all:1/0};function Ww(t,e,n,s,a){const o={needs:new Map,neededBy:new Map,partners:[]};if(e==="group"){const c=s?.get(t);return{...o,tied:new Set([t,...[...s??[]].filter(([,h])=>h===c).map(([h])=>h)])}}if(e==="together"){const c=a.flatMap(({a:h,b:d,together:u})=>h===t?[[d,u]]:d===t?[[h,u]]:[]).sort((h,d)=>d[1]-h[1]||h[0]-d[0]);return{...o,partners:c,tied:new Set([t,...c.map(([h])=>h)])}}const r=Dw[e]??1,i=ws(n,t,r,"needs"),l=ws(n,t,r,"neededBy");return{...o,needs:i,neededBy:l,tied:new Set([t,...i.keys(),...l.keys()])}}function ah(t){const e=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(t.trim())?.[1];if(!e)return null;const n=e.length===3?[...e].map(s=>s+s).join(""):e;return[0,2,4].map(s=>parseInt(n.slice(s,s+2),16))}function Hw(t,e){const n=Math.min(1,Math.max(0,e))*Math.max(0,t.length-1),s=Math.min(t.length-2,Math.floor(n)),[a,o]=[t[Math.max(0,s)]??"#000000",t[Math.max(0,s)+1]??t[0]??"#000000"],r=t.length>1?n-Math.max(0,s):0,[i,l]=[ah(a),ah(o)];return!i||!l?r<.5?a:o:`#${i.map((c,h)=>Math.round(c+((l[h]??c)-c)*r).toString(16).padStart(2,"0")).join("")}`}const oh=90,rh=15;function ih(t,e,n,s){const a=Math.min(s,.03333333333333333);t.vx+=((e-t.x)*oh-t.vx*rh)*a,t.vy+=((n-t.y)*oh-t.vy*rh)*a,t.x+=t.vx*a,t.y+=t.vy*a}const qw=900,zw=34,Gw=.02,lh=.004,hh=.82,_w=100,Uw=12;function fm(t,e,{width:n,height:s,heat:a=1}){const o=new Float64Array(t.length),r=new Float64Array(t.length);for(let l=0;l<t.length;l+=1){const c=t[l];for(let h=l+1;h<t.length;h+=1){const d=t[h];let u=c.x-d.x,m=c.y-d.y;u===0&&m===0&&([u,m]=[l%7-3||1,h%5-2||1]);const f=Math.max(_w,u*u+m*m),p=qw/f,g=Math.sqrt(f);o[l]=(o[l]??0)+u/g*p,r[l]=(r[l]??0)+m/g*p,o[h]=(o[h]??0)-u/g*p,r[h]=(r[h]??0)-m/g*p}}for(const[l,c]of e){const[h,d]=[t[l],t[c]];if(!h||!d)continue;const u=d.x-h.x,m=d.y-h.y,f=Math.hypot(u,m)||1,p=(f-zw)*Gw;o[l]=(o[l]??0)+u/f*p,r[l]=(r[l]??0)+m/f*p,o[c]=(o[c]??0)-u/f*p,r[c]=(r[c]??0)-m/f*p}const i=Uw*a;t.forEach((l,c)=>{l.vx=(l.vx+(o[c]??0)+(n/2-l.x)*lh)*hh,l.vy=(l.vy+(r[c]??0)+(s/2-l.y)*lh)*hh;const h=Math.hypot(l.vx,l.vy);h>i&&([l.vx,l.vy]=[l.vx/h*i,l.vy/h*i]);const[d,u]=[l.x+l.vx,l.y+l.vy];l.x=Math.min(n,Math.max(0,d)),l.y=Math.min(s,Math.max(0,u)),l.x!==d&&(l.vx=0),l.y!==u&&(l.vy=0)})}const Do=760,ch=260,Yw=10,St=(t,e,n,s=8)=>t+(e-t)*(1-Math.exp(-s*n)),Jw=(t,e,n)=>{t.x=St(t.x,e.x,n),t.y=St(t.y,e.y,n),t.width=St(t.width,e.width,n),t.height=St(t.height,e.height,n)};class Kw{constructor(e,n){this.width=e,this.still=n}width;still;balls=new Map;boxes=new Map;bands=new Map;layout=null;mode="boxes";time=0;boxAlpha=1;fileLinks=[];hovered={};selected={};pointing="1";seen={tones:null,ramp:null,threads:[],against:new Set,groups:null};height=Do;get wanted(){const e=this.layout?.height??Do;return this.mode==="tangle"?Math.max(e,Do):e}reached=null;coverage=null;show(e,n,{untangling:s=!1,reached:a=null,coverage:o=null,sizes:r=null,changed:i=null,seen:l=null}={}){l&&(this.seen=l),this.reached=a,this.coverage=o,this.layout=n,this.mode==="tangle"&&(this.tangleClock=Math.min(this.tangleClock,1.2)),(this.still||this.balls.size===0)&&(this.height=this.wanted);const c=Math.max(0,...n.boxes.map(f=>f.rank)),h=new Map(n.boxes.map(f=>[f.name,f.rank])),d=new Set;for(const f of n.balls){d.add(f.id);const p=this.balls.get(f.id),g=s?(c-(h.get(f.box)??0))*.07+Math.random()*.12:0,w=r?.get(f.id)??f.radius;if(p)Object.assign(p,{leaving:!1,box:f.box,path:f.path,test:f.test,typesOnly:f.typesOnly,radius:w,wait:g}),i?.has(f.id)&&(p.touchedAt=this.time);else{const[b,v]=this.mode==="tangle"?[this.width/2+(Math.random()-.5)*80,this.height/2+(Math.random()-.5)*80]:[f.x,f.y];this.balls.set(f.id,{id:f.id,body:{x:b,y:v,vx:0,vy:0},size:{x:this.still?w:0,y:0,vx:0,vy:0},radius:w,alpha:this.still?1:0,leaving:!1,box:f.box,path:f.path,test:f.test,typesOnly:f.typesOnly,wait:g,trail:[],bornAt:this.time,touchedAt:-1/0})}}for(const[f,p]of this.balls)d.has(f)||(p.leaving=!0);const u=(f,p)=>{const g=new Set(p.map(w=>w.name));for(const w of p){const b={x:w.x,y:w.y,width:w.width,height:w.height},v=f.get(w.name);v?Object.assign(v,{target:b,leaving:!1,cyclic:w.cyclic??!1,label:w.label??w.name}):f.set(w.name,{...b,target:b,label:w.label??w.name,alpha:this.still?1:0,leaving:!1,cyclic:w.cyclic??!1})}for(const[w,b]of f)g.has(w)||(b.leaving=!0)};u(this.boxes,n.boxes),u(this.bands,n.bands);const m=new Map(n.balls.map((f,p)=>[f.id,p]));this.fileLinks=e.dependencies.flatMap(({from:f,to:p})=>m.has(f)&&m.has(p)?[[f,p]]:[])}setMode(e){e==="tangle"&&this.mode!=="tangle"&&(this.tangleClock=0),this.mode=e}tangleClock=0;get heat(){return Math.exp(-this.tangleClock/1.8)}step(e){this.time+=e,this.height=this.still?this.wanted:St(this.height,this.wanted,e,6);const n=new Map(this.layout?.balls.map(s=>[s.id,s])??[]);if(this.boxAlpha=St(this.boxAlpha,this.mode==="boxes"?1:0,e,5),this.mode==="tangle"){this.tangleClock+=e;const s=[...this.balls.entries()].filter(([,i])=>!i.leaving),a=new Map(s.map(([i],l)=>[i,l])),r=[...this.fileLinks,...this.seen.threads.map(({a:i,b:l})=>[i,l])].flatMap(([i,l])=>{const[c,h]=[a.get(i),a.get(l)];return c!==void 0&&h!==void 0?[[c,h]]:[]});fm(s.map(([,i])=>i.body),r,{width:this.width,height:this.height,heat:this.heat})}for(const[s,a]of this.balls){const o=n.get(s);this.mode==="boxes"&&o&&(a.wait>0?a.wait-=e:this.still?Object.assign(a.body,{x:o.x,y:o.y,vx:0,vy:0}):ih(a.body,o.x,o.y,e)),ih(a.size,a.leaving?0:a.radius,0,e),a.alpha=St(a.alpha,a.leaving?0:1,e,6);const r=Math.hypot(a.body.vx,a.body.vy);r>ch&&this.mode==="boxes"&&a.trail.push({x:a.body.x,y:a.body.y}),(a.trail.length>Yw||r<ch&&a.trail.length)&&a.trail.shift(),a.leaving&&a.alpha<.02&&this.balls.delete(s)}for(const s of[this.boxes,this.bands])for(const[a,o]of s)this.still?Object.assign(o,o.target):Jw(o,o.target,e),o.alpha=St(o.alpha,o.leaving?0:1,e,6),o.leaving&&o.alpha<.02&&s.delete(a)}hit(e,n){for(const s of this.balls.values())if(Math.hypot(s.body.x-e,s.body.y-n)<=Math.max(5,s.size.x+2))return{path:s.path,box:s.box};if(this.mode==="boxes"){for(const[s,a]of this.boxes)if(e>=a.x&&e<=a.x+a.width&&n>=a.y&&n<=a.y+a.height)return{box:s}}return{}}draw(e,n){e.clearRect(0,0,this.width,this.height),e.lineCap="round";const s=.5+.5*Math.sin(this.time*4);e.font="bold 10px ui-monospace, Menlo, monospace";for(const h of this.bands.values())e.globalAlpha=h.alpha*this.boxAlpha*.9,e.setLineDash([2,4]),e.strokeStyle=n.rule,e.lineWidth=1,e.beginPath(),e.roundRect(h.x,h.y,h.width,h.height,6),e.stroke(),e.setLineDash([]),e.fillStyle=n.dim,e.fillText(h.label,h.x+8,h.y+12);e.font="9px ui-monospace, Menlo, monospace";const a=this.pointer;for(const[h,d]of this.boxes){const u=a.box===h||this.selected.box===h;e.globalAlpha=d.alpha*this.boxAlpha,e.fillStyle=n.sunken,e.strokeStyle=d.cyclic?n.warn:u?n.accent:n.rule,e.lineWidth=d.cyclic?1.5+s*1.5:u?1.5:1,d.cyclic&&(e.shadowColor=n.warn,e.shadowBlur=6+s*10),e.beginPath(),e.roundRect(d.x,d.y,d.width,d.height,4),e.fill(),e.stroke(),e.shadowBlur=0,e.fillStyle=u?n.accent:n.dim,e.fillText(d.label,d.x+6,d.y+10)}const{focus:o,pointed:r}=this.focusOf(a.path),i=r?.tied??new Set;this.drawLinks(e,n,o!==void 0,a.box),this.drawThreads(e,n,o?.id,r),o&&r&&this.drawFileArrows(e,n,o,r.needs,r.neededBy);const l=this.seen.ramp==="warm"?[n.dim,n.heat,n.heatTop]:[n.rule,n.soft,n.accent],c=h=>this.seen.tones&&!h.test?Hw(l,this.seen.tones.get(h.id)??0):n.accent;for(const h of this.balls.values()){const d=Math.max(0,h.size.x);if(h.trail.length>1){e.strokeStyle=n.accent;for(let b=1;b<h.trail.length;b+=1)e.globalAlpha=b/h.trail.length*.35*h.alpha,e.lineWidth=d*(b/h.trail.length)*1.4,e.beginPath(),e.moveTo(h.trail[b-1].x,h.trail[b-1].y),e.lineTo(h.trail[b].x,h.trail[b].y),e.stroke()}const u=this.time-h.bornAt;u<.8&&!this.still&&(e.globalAlpha=(1-u/.8)*.6,e.strokeStyle=n.accent,e.lineWidth=1.2,e.beginPath(),e.arc(h.body.x,h.body.y,d+u*22,0,Math.PI*2),e.stroke());const m=this.time-h.touchedAt;m<.9&&!this.still&&(e.globalAlpha=(1-m/.9)*.8,e.strokeStyle=n.heat,e.lineWidth=1.8,e.beginPath(),e.arc(h.body.x,h.body.y,d+1.5+m*14,0,Math.PI*2),e.stroke());const f=this.hovered.path===h.path,p=o!==void 0&&!i.has(h.id),g=this.reached!==null&&!h.test&&!h.typesOnly&&!this.reached.has(h.id),w=!h.test&&!h.typesOnly?this.coverage?.get(h.path):void 0;if(e.globalAlpha=h.alpha*(p?.22:1),e.beginPath(),e.arc(h.body.x,h.body.y,f?d+2:Math.max(0,g||w!==void 0?d-.6:d),0,Math.PI*2),w!==void 0)e.strokeStyle=w>=99.5?n.accent:n.warn,e.lineWidth=1.2,e.stroke(),e.fillStyle=c(h),e.beginPath(),e.moveTo(h.body.x,h.body.y),e.arc(h.body.x,h.body.y,Math.max(0,d-.6),-Math.PI/2,-Math.PI/2+Math.PI*2*w/100),e.closePath(),e.fill();else if(h.test){const b=Math.max(0,(f?d+2:d)*1.6);e.beginPath(),e.rect(h.body.x-b/2,h.body.y-b/2,b,b),e.fillStyle=n.test,e.fill()}else g?(e.strokeStyle=n.warn,e.lineWidth=1.2,e.stroke()):(e.fillStyle=c(h),e.fill());f&&(e.strokeStyle=n.ink,e.lineWidth=1.5,e.stroke()),this.selected.path===h.path&&(e.globalAlpha=h.alpha,e.strokeStyle=n.ink,e.lineWidth=1.5,e.beginPath(),e.arc(h.body.x,h.body.y,d+4.5,0,Math.PI*2),e.stroke())}e.globalAlpha=1}get pointer(){return this.hovered.path||this.hovered.box?this.hovered:this.selected}focusOf(e){const n=e?[...this.balls.values()].find(s=>s.path===e):void 0;return{focus:n,pointed:n?Ww(n.id,this.pointing,this.fileLinks,this.seen.groups,this.seen.threads):null}}focused(){const{focus:e,pointed:n}=this.focusOf(this.pointer.path);return e&&n?{path:e.path,test:e.test,typesOnly:e.typesOnly,pointed:n}:null}drawThreads(e,n,s,a){if(this.seen.threads.length===0)return;const o=this.pointing==="together"&&a!==null;e.strokeStyle=n.heat;for(const{a:r,b:i,together:l,joined:c}of this.seen.threads){const[h,d]=[this.balls.get(r),this.balls.get(i)];if(!h||!d)continue;const u=o&&(r===s||i===s);e.globalAlpha=Math.min(h.alpha,d.alpha)*(s===void 0?c==="none"?.75:.45:u?.95:.06),e.lineWidth=.8+Math.log2(l)*.9,e.setLineDash(c==="none"?[4,3]:[]),e.beginPath(),e.moveTo(h.body.x,h.body.y),e.lineTo(d.body.x,d.body.y),e.stroke()}e.setLineDash([])}drawFileArrows(e,n,s,a,o){const r=(l,c,h,d)=>{const[u,m]=[c.body.x-l.body.x,c.body.y-l.body.y],f=Math.hypot(u,m)||1,[p,g]=[u/f,m/f],w={x:c.body.x-p*(c.size.x+2),y:c.body.y-g*(c.size.x+2)},b={x:(l.body.x+w.x)/2-g*f*.12,y:(l.body.y+w.y)/2+p*f*.12};e.globalAlpha=d,e.strokeStyle=h,e.fillStyle=h,e.lineWidth=1.4,e.beginPath(),e.moveTo(l.body.x,l.body.y),e.quadraticCurveTo(b.x,b.y,w.x,w.y),e.stroke();const[v,k]=[w.x-b.x,w.y-b.y],x=Math.atan2(k,v);e.beginPath(),e.moveTo(w.x,w.y),e.lineTo(w.x-7*Math.cos(x-.4),w.y-7*Math.sin(x-.4)),e.lineTo(w.x-7*Math.cos(x+.4),w.y-7*Math.sin(x+.4)),e.closePath(),e.fill()},i=l=>Math.max(.25,.95-(l-1)*.25);for(const{from:l,to:c,kind:h,distance:d}of Rw(this.fileLinks,s.id,a,o)){const[u,m]=[this.balls.get(l),this.balls.get(c)];u&&m&&r(u,m,h==="needs"?n.accent:n.arrowIn,i(d))}}drawLinks(e,n,s,a){if(this.boxAlpha<.98){e.globalAlpha=(1-this.boxAlpha)*.22,e.strokeStyle=n.accent,e.lineWidth=.7,e.beginPath();for(const[o,r]of this.fileLinks){const[i,l]=[this.balls.get(o),this.balls.get(r)];!i||!l||(e.moveTo(i.body.x,i.body.y),e.lineTo(l.body.x,l.body.y))}e.stroke()}if(!(!this.layout||this.boxAlpha<.02))for(const o of this.layout.links){const[r,i]=[this.boxes.get(o.from),this.boxes.get(o.to)],[l,c]=[this.layout.boxes.find(v=>v.name===o.to),this.layout.boxes.find(v=>v.name===o.from)];if(!r||!i||!l||!c)continue;const h=r.x+(o.x1-c.x)/c.width*r.width,d=r.y+r.height,u=i.x+(o.x2-l.x)/l.width*i.width,m=i.y,f=a!==void 0&&(o.from===a||o.to===a),p=a!==void 0&&!f,g=this.seen.ramp==="cool"&&this.seen.against.has(`${o.from}>${o.to}`),w=this.seen.threads.length>0?.2:.4;e.globalAlpha=this.boxAlpha*Math.min(r.alpha,i.alpha)*(s?.06:f?.95:p?.08:g?.85:w),e.strokeStyle=g?n.warn:f?n.accent:n.soft,e.lineWidth=Math.min(4,.8+Math.log2(o.count)*.7)*(f||g?1.4:1),e.setLineDash(o.typeOnly?[4,3]:[]);const b=Math.max(18,(m-d)/2);e.beginPath(),e.moveTo(h,d),e.bezierCurveTo(h,d+b,u,m-b,u,m-4),e.stroke(),e.setLineDash([]),e.fillStyle=e.strokeStyle,e.beginPath(),e.moveTo(u,m),e.lineTo(u-3.5,m-7),e.lineTo(u+3.5,m-7),e.closePath(),e.fill()}}}let Wo;function fo(){return Wo??=Promise.all([fetch("/data/architecture.json").then(t=>{if(!t.ok)throw new Error(`the history: ${t.status}`);return t.text()}),fetch("/data/coverage.json").then(t=>t.ok?t.json():null).catch(()=>null)]).then(([t,e])=>({read:gs(t),coverage:e})).catch(t=>{throw Wo=void 0,t}),Wo}const Vw=60;function Xw(t,e,n){const s=y("aside",{class:"architecture-details","aria-label":"Details"});let a="",o=0;s.addEventListener("click",i=>{const l=i.target instanceof Element?i.target.closest("button"):null;if(!l)return;const{file:c,box:h}=l.dataset;l.hasAttribute("data-back")?n(null):c?n({file:c}):h&&n({box:h})});const r=(i,l)=>{const c=`${i}|${JSON.stringify(l)}`;if(c===a)return;const h=s.querySelector("details")?.open??!1;s.innerHTML=Zu(t,i,l,e);const d=s.querySelector("details");d&&h&&a.endsWith(`|${JSON.stringify(l)}`)&&(d.open=!0),a=c};return{element:s,tell(i,l,c=!1){window.clearTimeout(o),c?r(i,l):o=window.setTimeout(()=>r(i,l),Vw)},stop:()=>window.clearTimeout(o)}}const Wt=1100,Zw=.45,dh="Point at a file for what it brings out; click a file or a box for its details.",Qw={sizing:"neededBy",colour:"plain",together:!1,pointing:"1"};function uh(t){const e=getComputedStyle(t),n=(s,a)=>e.getPropertyValue(s).trim()||a;return{ink:n("--ink","#16181c"),dim:n("--dim","#6b7280"),rule:n("--rule","#d8dbe1"),sunken:n("--sunken","#f2f4f8"),accent:n("--accent","#1a4b9c"),soft:n("--accent-soft","#6b83b8"),warn:n("--warn","#b4443c"),test:n("--hl-string","#2f6f4e"),arrowIn:n("--arrow-in","#c96a24"),heat:n("--heat-warm","#e08a5b"),heatTop:n("--heat-warm-top","#5c1609")}}function pm(t={}){return e=>{let n=!1,s=()=>{n=!0};return t.lead?.set(null),fo().then(({read:a,coverage:o})=>{n||(s=ey(e,a,o,t))}).catch(()=>{}),()=>s()}}function ey(t,e,n,s){const{history:a,snapshots:o}=e,r=n&&a.commits.findIndex(R=>R.sha===n.sha),i=n?new Map(Object.entries(n.lines)):null,l=o.map(bs),c=new Map,h=(R,G)=>{const ce=`${R}:${G}`;let ue=c.get(ce);return ue||(ue=ho(o[R]??{modules:[],dependencies:[]},{tests:G,width:Wt}),c.set(ce,ue)),ue},d=o.length-1,u=window.matchMedia("(prefers-reduced-motion: reduce)").matches,m=new Kw(Wt,u),{follow:f}=s;let p=f?.get()??d,g=!1,w={...Qw,...s.lenses},b="boxes",v=!1,k=0,x=null,T=-1;m.pointing=w.pointing;const $=y("canvas",{class:"architecture-canvas","aria-label":"The source of this site: its files as balls, its folders as boxes, and arrows for what needs what"}),E=y("figcaption"),I=y("div",{class:"sparks-host"}),P=y("input",{type:"range",min:0,max:d,step:1,value:p,"aria-label":"Commit",hidden:f!==void 0}),N=y("button",{type:"button",hidden:f!==void 0},"▶ play the history"),M=y("button",{type:"button"},"tangle it"),F=y("input",{type:"checkbox"}),C=y("input",{type:"checkbox",checked:w.together}),L=(R,G)=>y("option",{value:R,selected:!1},G),D=(R,G,ce)=>{const ue=y("select",{"aria-label":R},...ce.map(([ze,Mo])=>L(ze,Mo)));return ue.value=G,ue},H=D("What a ball's size says",w.sizing,[["neededBy","needed by"],["needs","needs"],["reachedBy","reach"],["bridges","bridges"],["changes","changes"],["lines","lines"]]),q=D("What a ball's colour says",w.colour,[["plain","plain"],["heat","heat"],["exposure","exposure"],["stability","stability"]]),_=D("What pointing at a file shows",w.pointing,[["1","its arrows"],["2","arrows, 2 out"],["3","arrows, 3 out"],["all","all its arrows"],["group","its group"],["together","what changed with it"]]),ae=y("div",{class:"architecture-controls"},N,M,y("label",{},F," the tests"),y("label",{},C," what changed together"),P),$e=y("div",{class:"architecture-controls lenses"},y("label",{},"size: ",H),y("label",{},"colour: ",q),y("label",{},"pointing shows: ",_)),W=y("p",{class:"architecture-legend lenses-said"}),pe=y("p",{class:"architecture-status"},dh),xe=Xw(e,n,R=>ne(R)),O=y("p",{class:"architecture-legend",hidden:!0},y("span",{class:"key file"}),"a file, as full as the tests run it",y("span",{class:"key untested"}),"a file no test reaches",y("span",{class:"key test"}),"a test"),B=(R,G=!1)=>{p=Math.max(0,Math.min(d,R)),P.value=String(p);const ce=o[p],ue=a.commits[p];if(!ce||!ue)return;const ze=Pw(e,p,w);m.show(ce,h(p,g),{untangling:G,reached:g?Yi(ce):null,coverage:g&&p===r?i:null,sizes:ze.sizes,changed:p===T?null:new Set(a.changes[p]?.changed??[]),seen:ze}),T=p,s.lead?.set(p>=d?null:p),xe.tell(p,x),Y(),W.textContent=ze.said,E.innerHTML=nm(ue,l[p]??bs(ce)),I.innerHTML=am(l,p)},U=()=>new Map((o[p]?.modules??[]).map(R=>[R.id,R.path])),re=R=>"file"in R?R.file:R.box,Y=()=>{const R=m.focused(),G=m.hovered.path?void 0:m.hovered.box,ce=R&&!R.test&&!R.typesOnly&&p===r?i?.get(R.path):void 0,ue=x?' · <span class="architecture-chosen">chosen: click it again, or press Esc, to let it go</span>':"";R&&(m.hovered.path||x&&"file"in x)?pe.innerHTML=Bw(R.path,w.pointing,R.pointed,U(),ce)+(m.hovered.path?"":ue):G?pe.innerHTML=`<code>${S(G)}</code> · click for its details`:x?pe.innerHTML=`<code>${S(re(x))}</code>${ue}`:pe.textContent=dh},ee=()=>getComputedStyle(Fs).gridTemplateColumns.trim().split(/\s+/).length>1,ne=(R,G=!1)=>{x=R,m.selected=R===null?{}:"file"in R?{path:R.file}:{box:R.box},xe.tell(p,x,!0),Y(),G&&R&&!ee()&&xe.element.scrollIntoView({block:"start",behavior:u?"auto":"smooth"})},ie=R=>{w={...w,...R},m.pointing=w.pointing,B(p)},Se=R=>f?f.set(R>=d?null:R):B(R),an=R=>{v=R,N.textContent=v?"❚❚ pause":"▶ play the history",v&&p===d&&B(0),k=0};N.addEventListener("click",()=>an(!v)),M.addEventListener("click",()=>{b=b==="boxes"?"tangle":"boxes",m.setMode(b),M.textContent=b==="boxes"?"tangle it":"untangle it",b==="boxes"&&B(p,!0)}),F.addEventListener("change",()=>{g=F.checked,O.hidden=!g,B(p)}),C.addEventListener("change",()=>ie({together:C.checked})),H.addEventListener("change",()=>ie({sizing:H.value})),q.addEventListener("change",()=>ie({colour:q.value})),_.addEventListener("change",()=>ie({pointing:_.value})),P.addEventListener("input",()=>{an(!1),B(Number(P.value))});let Pt=p;const To=f?.on(R=>{Pt=R??d})??(()=>{}),So=R=>{const G=I.querySelector("svg"),ce=G?.getScreenCTM();if(!G||!ce)return null;const ue=new DOMPoint(R.clientX,R.clientY).matrixTransform(ce.inverse()).x,{x:ze,width:Mo}=G.viewBox.baseVal,Sl=4;return Math.round((ue-ze-Sl)/(Mo-Sl*2)*d)},js=R=>{const G=So(R);G!==null&&(an(!1),Math.max(0,Math.min(d,G))!==p&&Se(Math.max(0,Math.min(d,G))))};I.addEventListener("pointerdown",R=>{I.setPointerCapture(R.pointerId),js(R)}),I.addEventListener("pointermove",R=>{I.hasPointerCapture(R.pointerId)&&js(R)});const Ls=R=>{const G=$.getBoundingClientRect();return[(R.clientX-G.left)/G.width*Wt,(R.clientY-G.top)/G.height*m.height]};$.addEventListener("mousemove",R=>{const[G,ce]=Ls(R),ue=$.dataset.hovered;m.hovered=m.hit(G,ce),$.style.cursor=m.hovered.path||m.hovered.box?"pointer":"",$.dataset.hovered=m.hovered.path??m.hovered.box??"",$.dataset.hovered!==ue&&Y()}),$.addEventListener("mouseleave",()=>{m.hovered={},$.dataset.hovered="",Y()}),$.addEventListener("click",R=>{const[G,ce]=Ls(R),ue=m.hit(G,ce),ze=ue.path?{file:ue.path}:ue.box?{box:ue.box}:null;ne(ze&&x&&re(ze)===re(x)?null:ze,!0)});const Ps=R=>{R.key==="Escape"&&x&&ne(null)};document.addEventListener("keydown",Ps);const Fs=y("div",{class:"architecture-stage"},y("div",{class:"architecture-view"},pe,$,W,O),xe.element);t.replaceChildren(y("figure",{class:"architecture-figure"},ae,$e,Fs,E,I)),B(p),xe.tell(p,x,!0);const Bs=()=>{To(),xe.stop(),document.removeEventListener("keydown",Ps)},yt=$.getContext("2d");if(!yt)return Bs;const Ft=mo($);let on=uh(t),Pn=0,Rs=performance.now(),rn=0,ln={width:0,height:0};const Bt=()=>{const R=window.devicePixelRatio||1,G=$.clientWidth||Wt,ce=Math.round(G*m.height/Wt);G===ln.width&&Math.abs(ce-ln.height)<1||(ln={width:G,height:ce},$.width=Math.round(G*R),$.height=Math.round(ce*R),$.style.height=`${ce}px`)};Bt(),window.addEventListener("resize",Bt);const Fn=R=>{rn=requestAnimationFrame(Fn);const G=Math.min(.05,(R-Rs)/1e3);Rs=R,Ft.onScreen()&&(Pn++%30===0&&(on=uh(t)),f&&Pt!==p&&B(Pt),v&&(k+=G,k>=Zw&&(k=0,p>=d?an(!1):B(p+1))),m.step(G),Bt(),yt.setTransform($.width/Wt,0,0,$.width/Wt,0,0),m.draw(yt,on))};return rn=requestAnimationFrame(Fn),()=>{cancelAnimationFrame(rn),Ft.stop(),Bs(),window.removeEventListener("resize",Bt)}}class gm{listeners=new Set;send(e){for(const n of[...this.listeners])n(e)}on(e){return this.listeners.add(e),()=>{this.listeners.delete(e)}}}class ty{at=null;moved=new gm;get(){return this.at}set(e){e!==this.at&&(this.at=e,this.moved.send(e))}on(e){return this.moved.on(e)}}const ke=new ty;function ny(t,e){return n=>{let s=null,a=null,o=!0,r=!1,i=()=>{};const l=(d=!1)=>{if(!s||r||!o&&!d)return;const u=ke.get()??s.read.history.commits.length-1;u!==a&&(n.innerHTML=t(s.read,u,s.coverage),a=u)},c=typeof IntersectionObserver=="function"?new IntersectionObserver(d=>{for(const u of d)o=u.isIntersecting;l()},{rootMargin:"200px"}):null;c?.observe(n);const h=ke.on(()=>l());return fo().then(d=>{r||(s=d,n.querySelector("figure")&&ke.get()===null&&(a=d.read.history.commits.length-1),l(!0),e&&(i=e(n,d.read)))}).catch(()=>{}),()=>{r=!0,h(),c?.disconnect(),i()}}}const sy=new Intl.DateTimeFormat("en-GB",{day:"numeric",month:"long",year:"numeric",timeZone:"Europe/Madrid"});function wm(t,e){const n=t[e];if(!n)return"";const s=e===t.length-1?`the last of ${t.length} commits`:`commit ${e+1} of ${t.length}`,a=S(n.sha);return`${s}: <a href="https://github.com/drpicox/david-rodenas.com/commit/${a}" target="_blank" rel="noopener noreferrer"><code>${a}</code></a> ${sy.format(new Date(n.date))} — ${S(n.subject)}`}const ay=450;function oy(t){ke.set(null);let e=[],n,s=!1;const a=y("p",{class:"shown-commit"});a.innerHTML=t.querySelector(".shown-commit")?.innerHTML??"";const o=y("button",{type:"button"},"▶ play the history"),r=y("input",{type:"range",min:0,max:0,step:1,value:0,"aria-label":"The commit every figure below shows"});t.replaceChildren(y("div",{class:"change-player"},o,r,a));const i=()=>e.length-1,l=u=>{const m=u??i();r.value=String(m),a.innerHTML=wm(e,m)},c=u=>{if(clearTimeout(n),s=u,o.textContent=u?"❚❚ pause":"▶ play the history",!u)return;(ke.get()??i())>=i()&&ke.set(0);const m=()=>{n=setTimeout(()=>{const f=(ke.get()??i())+1;ke.set(f>=i()?null:f),f>=i()?c(!1):m()},ay)};m()},h=ke.on(l);o.addEventListener("click",()=>c(!s)),r.addEventListener("input",()=>{c(!1);const u=Number(r.value);ke.set(u>=i()?null:u)});let d=!1;return fo().then(({read:u})=>{d||(e=u.history.commits,r.max=String(i()),l(ke.get()))}).catch(()=>{o.disabled=!0,r.disabled=!0}),()=>{d=!0,clearTimeout(n),h()}}function ry(t){let e=!1,n=null,s=null,a="";const o=y("select",{"aria-label":"The box whose couplings are drawn"}),r=y("div",{class:"coupling-picture"}),i=()=>{if(!n||e)return;const c=n.snapshots[ke.get()??n.snapshots.length-1];if(!c)return;const h=[...new Set(c.modules.filter(d=>!d.test).map(d=>oe(d.path)))].sort((d,u)=>d.localeCompare(u));h.join()!==a&&(o.replaceChildren(...h.map(d=>y("option",{value:d},d))),a=h.join()),r.innerHTML=lm(c,s&&h.includes(s)?s:void 0),o.value=r.querySelector("svg.coupling")?.dataset.box??""};o.addEventListener("change",()=>{s=o.value,i()});const l=ke.on(i);return fo().then(c=>{e||(n=c.read,t.replaceChildren(y("label",{class:"coupling-choice"},"the box: ",o),r),i())}).catch(()=>{}),()=>{e=!0,l()}}const Ho=3;function mh(t){const e=t.map(n=>n.split("/").pop()??n);return e.length>Ho?`${e.slice(0,Ho).join(", ")} and ${e.length-Ho} more`:e.length>1?`${e.slice(0,-1).join(", ")} and ${e.at(-1)}`:e[0]??""}function iy(t,e,{changed:n,written:s}){const a=[n.length>0?`changed ${mh(n)}`:"",s.length>0?`wrote ${mh(s)}`:""].filter(Boolean).join("; ");return`${t??"the files now gone"}, ${Ye(e)}: ${a||"nothing"} — ${e.subject}`}function ly(t){const e=new Map,n=(a,o)=>{const r=`${a??""}@${o}`,i=e.get(r)??{changed:[],written:[]};return e.set(r,i),i};for(const a of t){if(a.test)continue;const o=im(a);n(o,a.born).written.push(a.path);for(const r of a.changed)n(o,r).changed.push(a.path)}const s=({changed:a,written:o})=>({changed:[...a].sort(),written:[...o].sort()});return{get:(a,o)=>s(e.get(`${a??""}@${o}`)??{changed:[],written:[]})}}const hy="http://www.w3.org/2000/svg";function cy(t,e){const n=ly(e.lives),s=e.history.commits,a=h=>{const d=t.querySelector("svg.change-matrix"),u=d?.getScreenCTM();if(!d||!u)return null;const m=new DOMPoint(h.clientX,h.clientY).matrixTransform(u.inverse()),[f,p,g]=[Number(d.dataset.left),Number(d.dataset.step),Number(d.dataset.row)],w=Math.floor((m.x-f)/p);if(!(w>=0&&w<s.length))return null;const b=[...d.querySelectorAll("text.row")].find(v=>m.y>=Number(v.dataset.top)&&m.y<Number(v.dataset.top)+g);return{svg:d,at:w,x:f+w*p,row:b?{box:b.dataset.box||null}:null}},o=h=>{const d=t.querySelector(".changes-pointed");d&&(d.textContent=h)},r=(h,d,u)=>{if(t.querySelector("rect.pointed")?.remove(),!h)return;const m=document.createElementNS(hy,"rect");m.setAttribute("class","pointed"),m.setAttribute("x",String(d)),m.setAttribute("y","0"),m.setAttribute("width",String(u)),m.setAttribute("height",String(h.viewBox.baseVal.height-20)),h.prepend(m)},i=h=>{const d=a(h),u=d&&s[d.at];if(!d||!u)return r(null,0,0),o("");r(d.svg,d.x,Number(d.svg.dataset.step)),o(d.row?iy(d.row.box,u,n.get(d.row.box,d.at)):`${Ye(u)} — ${u.subject}`)},l=()=>{r(null,0,0),o("")},c=h=>{const d=a(h);d&&ke.set(d.at>=s.length-1?null:d.at)};return t.addEventListener("pointermove",i),t.addEventListener("pointerleave",l),t.addEventListener("pointerdown",c),()=>{t.removeEventListener("pointermove",i),t.removeEventListener("pointerleave",l),t.removeEventListener("pointerdown",c)}}const dy={"change-matrix":cy},uy={"change-player":oy,"change-graph":pm({follow:ke,lenses:{sizing:"changes",colour:"heat",together:!0,pointing:"together"}}),...Object.fromEntries(Object.entries(um).map(([t,e])=>[t,ny(e,dy[t])])),"change-coupling":ry},fh="/data/architecture.json",my="/data/coverage.json";function fy(t){try{return JSON.parse(t(my))}catch{return null}}const py={"change-graph":om,"change-player":t=>{const{history:e}=gs(t(fh));return`<p class="shown-commit">${wm(e.commits,e.commits.length-1)}</p>`},...Object.fromEntries(Object.entries(um).map(([t,e])=>[t,n=>{const s=gs(n(fh));return e(s,s.history.commits.length-1,fy(n))}]))};function po(t,e){return{...t,snapshot:{modules:t.snapshot.modules.filter(n=>e.has(n.id)),dependencies:t.snapshot.dependencies.filter(({from:n,to:s})=>e.has(n)&&e.has(s))},...t.members&&{members:new Map([...t.members].filter(([n])=>e.has(n)))}}}const gy={name:"around",title:"Around a file",role:"step",shelf:"This site",summary:"One file and the files around it, as many arrows out as asked: what it needs, what needs it, or both.",inputs:[{name:"graph",label:"graph",type:"graph"},{name:"file",label:"file",type:"text",initial:"Feature.ts",hint:"words its path contains: the first file that does"},{name:"steps",label:"arrows out",type:"number",initial:1,editor:{kind:"number",min:1,max:12,step:1}},{name:"way",label:"along",type:"text",initial:"both",editor:{kind:"choice",choices:[{value:"needs",label:"what it needs"},{value:"needed",label:"what needs it"},{value:"both",label:"both"}]}}],outputs:[{name:"graph",label:"graph",type:"graph"}],run:t=>{const e=t.graph,n=String(t.file??""),s=e.snapshot.modules.find(l=>l.path.endsWith(`/${n}`)||l.path===n)??e.snapshot.modules.find(l=>l.path.includes(n));if(!s||n==="")throw new Error(`file: no ${e.of==="boxes"?"box":"file"}'s path has ${n||"nothing"} in it`);const a=String(t.way),o=new Map;for(const{from:l,to:c}of e.snapshot.dependencies)a!=="needed"&&o.set(l,[...o.get(l)??[],c]),a!=="needs"&&o.set(c,[...o.get(c)??[],l]);const r=new Set([s.id]);let i=[s.id];for(let l=0;l<Math.round(Number(t.steps))&&i.length>0;l+=1){i=i.flatMap(c=>(o.get(c)??[]).filter(h=>!r.has(h)));for(const c of i)r.add(c)}return{outputs:{graph:po(e,r)},said:`${s.path} and ${r.size-1} around it`,settled:{file:s.path}}}},wy={name:"arrows",title:"Its arrows",role:"step",shelf:"This site",summary:"A graph as the table of its arrows: what needs what, between which boxes, and whether all it needs is a type.",inputs:[{name:"graph",label:"graph",type:"graph"}],outputs:[{name:"table",label:"table",type:"table"}],run:t=>{const e=t.graph,n=new Map(e.snapshot.modules.map(r=>[r.id,r.path])),s=r=>e.of==="boxes"?r:oe(r),a=e.snapshot.dependencies.map(({from:r,to:i,typeOnly:l})=>{const[c,h]=[n.get(r)??"",n.get(i)??""];return{from:c,to:h,"from box":s(c),"to box":s(h),crossing:s(c)===s(h)?"no":"yes","types only":l?"yes":"no"}});return{outputs:{table:{columns:[{name:"from",kind:"text",key:!0},{name:"to",kind:"text",key:!0},{name:"from box",kind:"text"},{name:"to box",kind:"text"},{name:"crossing",kind:"text",about:"yes when it goes from one box into another"},{name:"types only",kind:"text",about:"yes when all it needs is a type: an interface, not what implements it"}],rows:a}}}}},yy={name:"boxes",title:"Into boxes",role:"step",shelf:"This site",summary:"Every file gathered into its box — a folder of the frame, or a feature — and the arrows between boxes, its files' measures added up.",inputs:[{name:"graph",label:"graph",type:"graph"}],outputs:[{name:"graph",label:"graph",type:"graph"}],run:t=>{const e=t.graph;if(e.of==="boxes")return{outputs:{graph:e}};const n=[...new Set(e.snapshot.modules.map(c=>oe(c.path)))].sort((c,h)=>c.localeCompare(h)),s=new Map(n.map((c,h)=>[c,h])),a=new Map(n.map((c,h)=>[h,[]]));for(const c of e.snapshot.modules)a.get(s.get(oe(c.path))??0)?.push(c.id);const o=new Map(e.snapshot.modules.map(c=>[c.id,c.lines])),r=n.map((c,h)=>({id:h,path:c,lines:(a.get(h)??[]).reduce((d,u)=>d+(o.get(u)??0),0),test:!1})),i=Ms(e.snapshot,!0).map(c=>({from:s.get(c.from)??0,to:s.get(c.to)??0,typeOnly:c.typeOnly})),l=e.measured.filter(c=>c.column.kind==="number").map(c=>({column:{...c.column,about:`its files' ${c.column.name}, added up`},values:new Map([...a].map(([h,d])=>[h,d.reduce((u,m)=>u+Number(c.values.get(m)??0),0)]))}));return{outputs:{graph:{snapshot:{modules:r,dependencies:i},of:"boxes",members:a,measured:l,read:e.read,at:e.at}}}}};function ci(t){return gs(t("/data/architecture.json"))}const by=t=>{const e=t.split(new RegExp("(?<=\\.)\\s"))[0]??t;return e.length>90?`${e.slice(0,89)}…`:e},vy={name:"commits",title:"Commits",role:"source",shelf:"This site",summary:"This site's history, a row a commit: when, what it said, how many files it changed, and the files, tests, lines and arrows after it.",inputs:[],outputs:[{name:"table",label:"table",type:"table"}],run:(t,{read:e})=>{const{history:n,snapshots:s}=ci(e),a=n.commits.map((r,i)=>{const l=bs(s[i]??{modules:[],dependencies:[]});return{commit:i,date:r.date.slice(0,10),changed:n.changes[i]?.changed.length??0,files:l.files,tests:l.tests,lines:l.lines,arrows:l.arrows,crossing:l.crossing,tested:l.tested,subject:by(r.subject)}});return{outputs:{table:{columns:[{name:"commit",kind:"number",key:!0,about:"its place in the history, from 0"},{name:"date",kind:"text"},{name:"changed",kind:"number",about:"the files it changed"},{name:"files",kind:"number",about:"the files that ship, after it"},{name:"tests",kind:"number"},{name:"lines",kind:"number"},{name:"arrows",kind:"number",about:"the arrows between files that ship"},{name:"crossing",kind:"number",about:"the arrows from one box into another"},{name:"tested",kind:"number",about:"the files a test imports directly"},{name:"subject",kind:"text"}],rows:a,credits:[{said:"This site's own history, read by the TypeScript compiler at every commit."}]}}}}};function ky(t){const e=new Map,n=new Map;for(const{from:a,to:o}of t.dependencies)a!==o&&(e.set(o,(e.get(o)??new Set).add(a)),n.set(a,(n.get(a)??new Set).add(o)));const s=a=>new Map(t.modules.map(o=>[o.id,a.get(o.id)?.size??0]));return{neededBy:s(e),needs:s(n)}}function ks(t){const{snapshot:e}=t,{neededBy:n,needs:s}=ky(e),a=t.of==="boxes",o=[a?{name:"box",kind:"text",key:!0}:{name:"file",kind:"text",key:!0},...a?[{name:"files",kind:"number"}]:[{name:"box",kind:"text"}],{name:"lines",kind:"number"},...a?[]:[{name:"test",kind:"text"}],{name:"needed",kind:"number",about:`the ${t.of} that need it`},{name:"needs",kind:"number",about:`the ${t.of} it needs`},...t.measured.map(l=>l.column)],r=e.modules.map(l=>({...a?{box:l.path,files:t.members?.get(l.id)?.length??0}:{file:l.path,box:oe(l.path)},lines:l.lines,...!a&&{test:l.test?"yes":"no"},needed:n.get(l.id)??0,needs:s.get(l.id)??0,...Object.fromEntries(t.measured.map(c=>[c.column.name,c.values.get(l.id)??null]))})),i=t.read.history.commits[t.at];return{columns:o,rows:r,credits:i?[{said:`This site's source at commit ${i.sha.slice(0,7)}, of ${Ye(i)} ${i.date.slice(0,4)}.`}]:[]}}const $y={name:"files",title:"As a table",role:"step",shelf:"This site",summary:"A graph as the table of its files, or boxes: path, box, lines, how many need it and it needs, and every column measured on the way.",inputs:[{name:"graph",label:"graph",type:"graph"}],outputs:[{name:"table",label:"table",type:"table"}],run:t=>({outputs:{table:ks(t.graph)}})},un=(t,e)=>typeof t=="number"?t-Number(e):t.localeCompare(e),Ge=t=>t!=null&&t!=="",ph=t=>t.split(/[\s,]+/).filter(Boolean),qo=(t,e)=>typeof t=="number"?t===Number(e):t===e,st={equals:{label:"equals",asks:"one",test:(t,e)=>Ge(t)&&qo(t,e.trim())},differs:{label:"differs from",asks:"one",test:(t,e)=>Ge(t)&&!qo(t,e.trim())},below:{label:"is below",asks:"one",test:(t,e)=>Ge(t)&&un(t,e)<0},"at-most":{label:"is at most",asks:"one",test:(t,e)=>Ge(t)&&un(t,e)<=0},above:{label:"is above",asks:"one",test:(t,e)=>Ge(t)&&un(t,e)>0},"at-least":{label:"is at least",asks:"one",test:(t,e)=>Ge(t)&&un(t,e)>=0},between:{label:"is between",asks:"two",test:(t,e)=>{if(!Ge(t))return!1;const[n="",s=""]=ph(e),a=r=>r===""||un(t,r)>=0,o=r=>r===""||un(t,r)<=0;return a(n)&&o(s)||s!==""&&a(s)&&o(n)}},"one-of":{label:"is one of",asks:"several",test:(t,e)=>Ge(t)&&ph(e).some(n=>qo(t,n))},contains:{label:"contains",asks:"words",test:(t,e)=>Ge(t)&&String(t).toLowerCase().includes(e.toLowerCase())},"has-a-value":{label:"has a value",asks:"nothing",test:t=>Ge(t)},"is-empty":{label:"is empty",asks:"nothing",test:t=>!Ge(t)}};function Ki(t,e,n,s){const a=st[String(n)];if(!a)throw new Error(`is: there is no test ${String(n)}: there are ${Object.keys(st).join(", ")}`);const o=String(s??"");return a.asks!=="nothing"&&o.trim()===""?{rows:t,asked:!1}:{rows:t.filter(r=>a.test(r[e],o)),asked:!0}}function ym(t,e){let n;for(const s of t.rows){const a=s[e];typeof a=="number"&&(n===void 0||a<n)&&(n=a)}return n}function di(t,e){try{return e(t===void 0||t===""?void 0:String(t))}catch{return}}function bm(t,e,n,s,a){if(e==="column")return xy(t,n.column,s,a);if(e==="is")return Ty(t,n,s,a)}function xy(t,e,n,s){const a=st[String(n.is)],o=String(n.value??"").trim();if(!a||a.asks==="nothing"||o==="")return;const r=di(n.column,s),i=di(e,s);if(!i||i.name===r?.name)return;const l=ja(r?.name??String(n.column??""),String(n.is),o),c=t.rows.every(d=>st["has-a-value"]?.test(d[i.name],""))?"keeping every row":`keeping every row with a value of ${i.name}`,h=i.kind==="number"?ym(t,i.name):void 0;return h===void 0?{values:{is:"has-a-value",value:void 0},was:l,now:`${ja(i.name,"has-a-value")}, ${c}`}:{values:{is:"at-least",value:String(h)},was:l,now:`${ja(i.name,"at-least",String(h))}, ${c}`}}function Ty(t,e,n,s){const a=st[String(e.is)],o=String(e.value??"").trim();if(!a||a.asks==="nothing"||o===""||t.rows.length===0)return;const r=di(e.column,s);if(!(!r||Ki(t.rows,r.name,e.is,o).rows.length>0))return{values:{value:void 0},was:ja(r.name,String(n.is),String(n.value??"").trim()),now:`keeping every row until a value is chosen, as no row's ${r.name} ${a.label} ${o}`}}function ja(t,e,n=""){const s=st[e]?.asks==="two"?n.split(/[\s,]+/).filter(Boolean):[];return s.length===1?`${t} is from ${s[0]} on`:[t,st[e]?.label??e,s.length>1?s.slice(0,2).join(" and "):n].filter(a=>a!=="").join(" ")}function X(t,e,n,s={}){if(e!==void 0&&e!==""){const r=t.columns.find(i=>i.name===e);if(!r)throw new Error(`${n}: the table has no column ${e} — it has ${t.columns.map(i=>i.name).join(", ")}`);if(s.numeric&&r.kind!=="number")throw new Error(`${n}: ${e} holds words, and this needs numbers`);return r}const a=t.columns.filter(r=>(!s.numeric||r.kind==="number")&&!s.besides?.includes(r.name)),o=(s.measured?a.find(r=>!r.key):void 0)??a[0];if(!o)throw new Error(`${n}: the table has no column ${s.numeric?"of numbers":"left"}`);return o}const Sy={name:"keep-files",title:"Keep files",role:"step",shelf:"This site",summary:"Only the files whose column is as asked — changed ten times or more, of one group, needed by many — kept as a graph, to measure and draw.",words:["filter","where","select"],inputs:[{name:"graph",label:"graph",type:"graph"},{name:"column",label:"column",type:"text",optional:!0,editor:{kind:"column",of:"graph"}},{name:"is",label:"is",type:"text",initial:"at-least",editor:{kind:"choice",choices:Object.entries(st).map(([t,e])=>({value:t,label:e.label}))}},{name:"value",label:"value",type:"text",initial:"",editor:{kind:"values",of:"graph",column:"column",test:"is"},hint:"a number or a word; two, for between; several, for one of"}],outputs:[{name:"graph",label:"graph",type:"graph"}],run:t=>{const e=t.graph,n=ks(e),s=X(n,t.column,"column",{measured:!0}),{rows:a,asked:o}=Ki(n.rows,s.name,t.is,t.value),r=n.columns[0]?.name??"file",i=new Map(e.snapshot.modules.map(c=>[c.path,c.id])),l=new Set(a.flatMap(c=>i.get(String(c[r]))??[]));return{outputs:{graph:po(e,l)},said:`${l.size} of ${e.snapshot.modules.length} ${e.of}${o?"":" · choose a value"}`,settled:{column:s.name}}},refit:(t,e,n)=>{const s=n.graph;if(!s)return;const a=ks(s);return bm(a,t,e,n,o=>X(a,o,"column",{measured:!0}))}},My={name:"knot",title:"The knot",role:"step",shelf:"This site",summary:"Only the files of a core at least as deep as asked — the deepest, left to it: the files that hold each other up (Seidman, 1983).",inputs:[{name:"graph",label:"graph",type:"graph"},{name:"depth",label:"at least",type:"number",optional:!0,editor:{kind:"number",min:1,max:20,step:1}}],outputs:[{name:"graph",label:"graph",type:"graph"}],run:t=>{const e=t.graph,n=Q.cores(e.snapshot),s=Math.max(0,...n.values()),a=t.depth===void 0?s:Math.round(Number(t.depth)),o=new Set([...n].filter(([,r])=>r>=a).map(([r])=>r));return{outputs:{graph:po(e,o)},said:`core ${a} or deeper: ${o.size} ${e.of}; the deepest is ${s}`,settled:{depth:a}}}},Ht=t=>e=>t(e.snapshot),gh=t=>e=>{const n=t(e);return e.of==="files"||!e.members?n:new Map([...e.members].map(([s,a])=>[s,a.reduce((o,r)=>o+(n.get(r)??0),0)]))},zo={pagerank:{label:"PageRank",about:"how much it is needed by what is itself needed (Brin and Page, 1998)",of:Ht(Q.pageRank)},bridges:{label:"bridges",about:"the share of the shortest ways between two others that pass through it (Freeman, 1978)",of:Ht(Q.bridges)},reach:{label:"reach",about:"how many others a change to it could reach, as far as the arrows go",of:Ht(Q.reach)},core:{label:"core",about:"how deep in the knot it sits: its core number (Seidman, 1983)",of:Ht(Q.cores)},stack:{label:"stack",about:"the arrows of the longest chain of what it needs",of:Ht(Q.heights)},closeness:{label:"closeness",about:"how near it is to the rest, the arrows read either way (Freeman, 1978)",of:Ht(t=>Q.paths(t).closeness)},clustering:{label:"clustering",about:"the share of its neighbours that are neighbours of each other",of:Ht(t=>Q.clustering(t).local)},group:{label:"group",about:"the group the arrows gather it into, found by the Louvain method (Blondel and others, 2008)",kind:"text",of:t=>new Map([...Q.groups(t.snapshot)].map(([e,n])=>[e,`group ${n+1}`]))},changes:{label:"changes",about:"the commits that changed it so far, sweeps left out",of:gh(t=>mm(t.read.lives,t.at,pt(t.read.history)))},heat:{label:"heat",about:"how lately it changed: a change counts one, halving every six commits",of:gh(t=>Hi(t.read.lives,t.at,6,pt(t.read.history)))}},Ay={name:"measure",title:"Measure",role:"statistic",shelf:"This site",summary:"One more column for every file: PageRank, bridges, reach, core, stack, closeness, clustering, group — or how often and how lately it changed.",inputs:[{name:"graph",label:"graph",type:"graph"},{name:"what",label:"what",type:"text",initial:"pagerank",editor:{kind:"choice",choices:Object.entries(zo).map(([t,e])=>({value:t,label:e.label}))}}],outputs:[{name:"graph",label:"graph",type:"graph"}],run:t=>{const e=t.graph,n=String(t.what),s=zo[n];if(!s)throw new Error(`what: there is no measure ${n}: there are ${Object.keys(zo).join(", ")}`);const a={name:n,kind:s.kind??"number",about:s.about},o=new Map(e.snapshot.modules.map(r=>[r.id,s.of(e).get(r.id)??null]));return{outputs:{graph:{...e,measured:[...e.measured.filter(r=>r.column.name!==n),{column:a,values:o}]}},said:`+ ${s.label}`}}};function se(t){if(!Number.isFinite(t))return"—";const e=Math.abs(t),n=Number.isInteger(t)?0:e>=100?1:e>=1?2:Math.max(0,2-Math.floor(Math.log10(e))),s=String(Number(e.toFixed(n)));return t<0&&s!=="0"?`−${s}`:s}const wh=[["files","files","the files that ship"],["arrows","arrows","files that need another, each pair once"],["density","density","the arrows there are over the arrows there could be"],["clustering","clustering","how much a file's neighbours are neighbours of each other, on average"],["path","mean path","the mean of the shortest ways between two files"],["small-world","small world","the clustering over a random network's, over the paths over a random network's (Humphries and Gurney, 2008)"],["core","deepest core","how deep the knot is"],["stack","tallest stack","the longest chain of what needs what, in arrows"],["modularity","modularity","how much the groups the arrows make keep their arrows inside (Newman and Girvan, 2004)"]],Ey={name:"network",title:"Network figures",role:"statistic",shelf:"This site",summary:"The graph in the figures network science reads any network by: files, arrows, density, clustering, mean path, small-world-ness, core, stack, modularity.",inputs:[{name:"graph",label:"graph",type:"graph"}],outputs:[...wh.map(([t,e])=>({name:t,label:e,type:"number"})),{name:"table",label:"as a table",type:"table"}],run:t=>{const{snapshot:e}=t.graph,n=Gi(e),s={files:n.files,arrows:n.arrows,density:n.density,clustering:n.clustering,path:n.meanPath,"small-world":n.smallWorld,core:n.deepestCore,stack:n.tallest,modularity:ri(e,Q.groups(e))},a={columns:[{name:"figure",kind:"text",key:!0},{name:"value",kind:"number"},{name:"what",kind:"text"}],rows:wh.map(([o,r,i])=>({figure:r,value:s[o],what:i}))};return{outputs:{...s,table:a},said:`${n.files} files · small world ${se(n.smallWorld)}`}}};function Oy(t,e){return e.includes("*")?new RegExp(`^${e.split("*").map(s=>s.replace(/[.+?^${}()|[\]\\]/g,"\\$&")).join(".*")}$`).test(t):t.includes(e)}const Iy={name:"only-files",title:"Only some files",role:"step",shelf:"This site",summary:"Only the files whose path is as asked — words it contains, or a pattern with stars, as platform/* — or every file but those.",words:["filter","path","folder","exclude"],inputs:[{name:"graph",label:"graph",type:"graph"},{name:"path",label:"path",type:"text",initial:"platform/",hint:"words the path contains, or a pattern with stars: features/*/browser/*"},{name:"keep",label:"keep",type:"text",initial:"matching",editor:{kind:"choice",choices:[{value:"matching",label:"those"},{value:"others",label:"all but those"}]}}],outputs:[{name:"graph",label:"graph",type:"graph"}],run:t=>{const e=t.graph,n=String(t.path??""),s=t.keep!=="others",a=new Set(e.snapshot.modules.filter(o=>Oy(o.path,n)===s).map(o=>o.id));return{outputs:{graph:po(e,a)},said:`${a.size} of ${e.snapshot.modules.length} ${e.of}`}}};function Ln(t){return(t.credits??[]).map(e=>e.refreshed?`${e.said} Brought up to date ${e.refreshed}.`:e.said)}const vm=t=>t==null||t===!1?"":Array.isArray(t)?t.map(vm).join(""):typeof t=="object"?t.html:S(String(t));function j(t,e={},...n){const s=Object.entries(e).flatMap(([o,r])=>r==null||r===!1?[]:r===!0?[` ${o}`]:[` ${o}="${S(String(r))}"`]).join(""),a=n.map(vm).join("");return{html:`<${t}${s}>${a}</${t}>`}}const qt=t=>Math.round(t*10)/10;function Cy(t,e,n,s,a){const o=t.dependencies.flatMap(({from:i,to:l})=>{const[c,h]=[e.get(i),e.get(l)];return c&&h?[`M${qt(c.x)} ${qt(c.y)}L${qt(h.x)} ${qt(h.y)}`]:[]}).join(""),r=t.modules.map(i=>{const l=e.get(i.id)??{x:0,y:0},c=n.fills?.get(i.id);return j("circle",{class:["ball",i.test?"test":"",n.classes?.get(i.id)??""].filter(Boolean).join(" "),cx:qt(l.x),cy:qt(l.y),r:qt(n.radii?.get(i.id)??3),style:c?`fill: ${c}`:void 0},j("title",{},i.path))});return j("svg",{class:"architecture tangle",viewBox:`0 0 ${s} ${a}`,role:"img","aria-label":`${t.modules.length} nodes tangled by ${t.dependencies.length} arrows`},j("path",{class:"thread",d:o}),j("g",{class:"balls"},r)).html}const Ny=5,jy=6e7,yh=2,bh=16;function Ly(t,e,n){const[s,a]=[e*yh,n*yh],o=t.modules.length,r=new Map([...t.modules].sort((b,v)=>b.path.localeCompare(v.path)).map((b,v)=>[b.id,v])),i=t.modules.map(b=>{const v=((r.get(b.id)??0)+.5)/Math.max(1,o),[k,x]=[v*Ny*Math.PI*2,(.12+.88*v)*Math.min(e,n)*.45];return{x:s/2+Math.cos(k)*x,y:a/2+Math.sin(k)*x,vx:0,vy:0}}),l=new Map(t.modules.map((b,v)=>[b.id,v])),c=t.dependencies.flatMap(({from:b,to:v})=>{const[k,x]=[l.get(b),l.get(v)];return k!==void 0&&x!==void 0&&k!==x?[[k,x]]:[]}),h=Math.max(60,Math.min(400,Math.round(jy/Math.max(1,o*o))));for(let b=0;b<h;b+=1)fm(i,c,{width:s,height:a,heat:Math.exp(-b/h*2.5)});const d=i.map(b=>b.x),u=i.map(b=>b.y),[m,f]=[Math.min(...d),Math.min(...u)],p=Math.min((e-bh*2)/Math.max(1,Math.max(...d)-m),(n-bh*2)/Math.max(1,Math.max(...u)-f),1),[g,w]=[(e-(Math.max(...d)-m)*p)/2,(n-(Math.max(...u)-f)*p)/2];return new Map(t.modules.map((b,v)=>[b.id,{x:g+((i[v]?.x??0)-m)*p,y:w+((i[v]?.y??0)-f)*p}]))}const Go=1100,vh=760,Py={boxes:[2.2,6],tangle:[2.4,10]},Fy=900,By={name:"picture",title:"Picture of the source",role:"paint",shelf:"This site",summary:"The graph drawn in its boxes, or tangled, each ball as big as one column and coloured by another.",inputs:[{name:"graph",label:"graph",type:"graph"},{name:"size",label:"as big as",type:"text",optional:!0,editor:{kind:"column",of:"graph",numeric:!0}},{name:"colour",label:"coloured by",type:"text",optional:!0,editor:{kind:"column",of:"graph"}},{name:"layout",label:"drawn",type:"text",initial:"boxes",editor:{kind:"choice",choices:[{value:"boxes",label:"in boxes"},{value:"tangle",label:"tangled"}]}}],outputs:[],run:t=>{const e=t.graph,n=ks(e),s=n.columns[0]?.name??"file",a=new Map(e.snapshot.modules.map(I=>[I.path,I.id])),o=I=>new Map(n.rows.map(P=>[a.get(String(P[s]))??-1,P[I]??null])),r=t.layout==="tangle",[i,l]=Py[r?"tangle":"boxes"],c=t.size?X(n,t.size,"as big as",{numeric:!0}):void 0,h=c?o(c.name):void 0,d=h?Math.max(1e-9,...[...h.values()].map(I=>typeof I=="number"?I:0)):1,u=h&&new Map([...h].map(([I,P])=>[I,i+(l-i)*Math.sqrt(Math.max(0,Number(P??0))/d)])),m=t.colour?X(n,t.colour,"coloured by"):void 0,f=m?o(m.name):void 0,p=f?[...f.values()].filter(I=>typeof I=="number"):[],[g,w]=[Math.min(...p),Math.max(...p)],b=m?.kind==="text"&&f?[...new Set([...f.values()].map(String))].sort((I,P)=>I.localeCompare(P,void 0,{numeric:!0})):[],v=I=>Math.round(30+70*Math.sqrt((I-g)/Math.max(1e-9,w-g))),k=m?.kind==="number"&&f?new Map([...f].flatMap(([I,P])=>typeof P=="number"?[[I,`color-mix(in srgb, var(--bp-heat) ${v(P)}%, var(--paper))`]]:[])):void 0,x=b.length>0&&f?new Map([...f].map(([I,P])=>[I,`bp-s${b.indexOf(String(P))%8}`])):void 0,T={...u&&{radii:u},...k&&{fills:k},...x&&{classes:x}};if(r&&e.snapshot.modules.length>Fy)throw new Error(`${e.snapshot.modules.length} ${e.of} are too many to tangle here: keep some first`);const $=r?Cy(e.snapshot,Ly(e.snapshot,Go,vh),T,Go,vh):sm(ho(e.snapshot,{tests:!0,width:Go}),T),E=[`${e.snapshot.modules.length} ${e.of}`,c&&`as big as ${c.name}`,m&&`coloured by ${m.name}`].filter(Boolean).join(", ");return{painting:{html:`<div class="bp-picture">${$}</div>`,caption:E,credits:Ln(n)}}}},Ry={modules:[],dependencies:[]},Dy={name:"source",title:"The source",role:"source",shelf:"This site",summary:"This site's own source as a graph, at any commit of its history: a node a file, an arrow a file that needs another.",plain:{summary:"This site's own source as a graph, at any commit of its history: a ball a file, an arrow a file that needs another."},inputs:[{name:"commit",label:"commit",type:"number",optional:!0,editor:t=>{const{history:e}=ci(t),n=e.commits.length-1;return{kind:"number",min:0,max:n,step:1,show:s=>e.commits[s]?`${Ye(e.commits[s])}, ${s===n?"the last":`commit ${s+1} of ${n+1}`}`:""}},hint:"which commit of the history, counted from 0; the last when left empty"},{name:"tests",label:"with the tests",type:"flag",initial:!1,editor:{kind:"flag"}}],outputs:[{name:"graph",label:"graph",type:"graph"}],run:(t,{read:e})=>{const n=ci(e),s=n.snapshots.length-1,a=t.commit===void 0?s:Math.round(Number(t.commit));if(a<0||a>s)throw new Error(`commit: the history runs from 0 to ${s}`);const o=n.snapshots[a]??Ry,r=new Set(o.modules.filter(h=>t.tests===!0||!h.test).map(h=>h.id)),i={modules:o.modules.filter(h=>r.has(h.id)),dependencies:o.dependencies.filter(({from:h,to:d})=>r.has(h)&&r.has(d))},l={snapshot:i,of:"files",measured:[],read:n,at:a},c=n.history.commits[a];return{outputs:{graph:l},settled:{commit:a},said:`${i.modules.length} files · ${i.dependencies.length} arrows${c?` · ${Ye(c)}`:""}`}}},Wy=[Dy,vy,Ay,Iy,Sy,gy,My,yy,$y,wy,Ey,By],Hy={name:"graph",label:"a graph",colour:"--bp-graph",describe:t=>{const{snapshot:e,of:n}=t;return`${e.modules.length} ${n} · ${e.dependencies.length} arrows`},becomes:{table:t=>ks(t)}},qy={name:"architecture",apps:{architecture:pm({lead:ke}),...uy},stills:{architecture:om,...py},nodes:Wy,pinTypes:[Hy]},zy=[{name:"llave de laton",kind:"key",value:111},{name:"cristal magico",kind:"key",value:1112},{name:"llave de casa",kind:"key",value:1314},{name:"llave de la verja",kind:"key",value:2636},{name:"llave del puente",kind:"key",value:3444},{name:"llave del gnomo",kind:"key",value:4636},{name:"barca",kind:"key",value:3233},{name:"llave de la despensa",kind:"key",value:2010},{name:"diario",kind:"weapon",value:1},{name:"matamoscas",kind:"weapon",value:2},{name:"espada de madera",kind:"weapon",value:4},{name:"espada",kind:"weapon",value:8},{name:"espada venenosa",kind:"weapon",value:12},{name:"Thurmei",kind:"weapon",value:16},{name:"camisa",kind:"shield",value:2},{name:"escudo de madera",kind:"shield",value:4},{name:"escudo de escamas",kind:"shield",value:8},{name:"escudo",kind:"shield",value:12},{name:"Rharmei",kind:"shield",value:16},{name:"caramelo",kind:"food",value:2},{name:"judia",kind:"food",value:4},{name:"manzana",kind:"food",value:8},{name:"naranja",kind:"food",value:12},{name:"pocima",kind:"food",value:16}],Gy=[{name:"mosca acida",attack:4,defence:0,drops:"cristal magico"},{name:"mosca",attack:0,defence:0,drops:"caramelo"},{name:"mosquito",attack:2,defence:0,drops:"matamoscas"},{name:"polilla",attack:1,defence:1,drops:"camisa"},{name:"cucaracha",attack:1,defence:1,drops:"llave de casa"},{name:"raton",attack:2,defence:2,drops:"judia"},{name:"rana venenosa",attack:2,defence:1,drops:"espada de madera"},{name:"planta carnivora",attack:1,defence:3,drops:"escudo de madera"},{name:"raton salvaje",attack:3,defence:3,drops:"llave de la verja"},{name:"escorpion dorado",attack:12,defence:2,drops:"espada venenosa"},{name:"trucha",attack:3,defence:3,drops:"manzana"},{name:"trucha asesina",attack:4,defence:7,drops:"escudo de escamas"},{name:"minimonstruo aquatico",attack:8,defence:4,drops:"llave del puente"},{name:"lobo",attack:8,defence:6,drops:"manzana"},{name:"lobo asesino",attack:12,defence:7,drops:"escudo"},{name:"ogro",attack:6,defence:10,drops:"naranja"},{name:"gnomo de puente",attack:11,defence:11,drops:"llave del gnomo"},{name:"murcielago",attack:8,defence:8,drops:"judia"},{name:"aranya",attack:14,defence:4,drops:"Thurmei"},{name:"vampiro",attack:12,defence:13,drops:"Rharmei"},{name:"aranya gigante",attack:14,defence:14,drops:"barca"},{name:"monstruo aquatico enorme",attack:32,defence:15,drops:"llave de la despensa"}],_y={"0,0":{name:"Bienvenida",exits:[-1,-1,0,-1],holds:"diario",text:`Bienvenido a este juego de aventura. 
Esta es la habitacion de bienvenida, donde aprenderas a moverte. 
Los comandos son:
 'norte',
 'sur',
 'este',
 'oeste'. 
Prueba de ir a la siguiente habitacion al 'este', y volver al 'oeste'.`},"0,1":{name:"Usa las llaves",exits:[111,-1,-1,0],holds:"llave de laton",text:`En esta sala aprenderas a coger objetos y abrir puertas con llave. 
Los comandos son:
 'coger',
 y los de movimiento.
Si vas al norte directamente no podras, intentalo.
Despues coge la llave ('coger') y ves hacia el norte.`},"0,2":{name:"Comedor sur",exits:[0,-1,0,-1],holds:"mosca",text:`Es el ala sur de tu comedor. La luz entra difusa desde la salita y
las sillas esperan a tus invitados.`},"0,3":{name:"Salita",exits:[0,-1,-1,0],holds:"polilla",text:`Es la salita de tu casa, la luz entra por la ventana y las cortinas
desdibujan el exterior. Puedes ver tu sillon, una mesita con un 
candelabro y estanterias con varios libros.`},"0,4":{name:"Huerto de pepinos",exits:[0,-1,0,-1],holds:"nada",text:`Junto a la verja sur de tu granja tienes el huerto de pepinos. 
Apenas levantan un dedo del suelo, pero ya te relames pensando
en su sabor.`},"0,5":{name:"Huerto de tomates",exits:[0,-1,0,0],holds:"nada",text:`Junto a la verja sur de tu granja tienes el huerto de tomates. Aun
estan verdes, pero parece que este anyo tendras muy buena cosecha.`},"0,6":{name:"Caminito",exits:[-1,-1,0,0],holds:"nada",text:`Un bonito caminito se alarga hacia el este, la parte mas alejada 
de tu granja.`},"0,7":{name:"Caminito",exits:[0,-1,-1,0],holds:"planta carnivora",text:`Es el fin de tu caminito, al norte tienes las plantaciones frutales.
Siempre te gusta pasear en primavera y ver las flores.`},"1,0":{name:"Despensa",exits:[0,-1,-1,-1],holds:"nada",text:`Al fin has podido entrar en la despensa!
Ahora ya puedes empezar a preparar la comida para tus comensales.
FELICIDADES!`},"1,1":{name:"Aprende a atacar",exits:[-1,0,1112,-1],holds:"mosca acida",text:`Es hora de que aprendas a atacar a tus enemigos. Debes ir con cuidado
ya que ellos se defenderan.
Solo hay un comando:
 'atacar'.
Para ello debes conseguir primero un arma. Busca una, cogela y ataca.
Cuando venzas podras continuar.`},"1,2":{name:"Comedor",exits:[0,0,0,-1],holds:"nada",text:`Estas en el comedor de tu casa, fuera hace un dia fantastico y
esperas visita. Hoy tienes decidido preparar un buen banquete!
La entrada esta al oeste, la salita al sur, y la cocina al oeste.`},"1,3":{name:"Recibidor",exits:[0,0,1314,0],holds:"mosca",text:`Es un recibidor pequenyo pero acogedor. Esta decorado austeramente
pero dispone de colgarropas para dejar la chaqueta.
Desde el puedes acceder directamente a la salita, al comedor y a la
cocina.`},"1,4":{name:"Patio",exits:[0,0,0,0],holds:"nada",text:`Hace un dia esplendido y estas en el jardin de tu granja. Aqui puedes
ver varias flores que has plantado y una fuente. Te rodean varios 
huertos y mas lejos al este tienes los frutales.`},"1,5":{name:"Huerto de Judias",exits:[-1,0,-1,0],holds:"raton salvaje",text:`Un bonito huerto de judias se abre delante de ti. Hace apenas unas
semanas que las plantaste, pero ya estan florecidas. El fuerte color
amarillo de las flores contrastan con el verde de las plantas.`},"1,6":{name:"Manzanos",exits:[0,-1,0,-1],holds:"raton",text:`Este es tu cultivo de manzanas. Este anyo las lluvias han sido 
generosas y tendras una buena cosecha. Hay ya alguna manzana, pero
a mayoria demasiado verdes.`},"1,7":{name:"Ciruelos",exits:[0,0,-1,0],holds:"nada",text:`Siempre te ha gustado esta parte de la granja. Los ciruelos tienen
hojas rojas y le dan un aspecto muy fresco. El rio esta hacia el norte,
y tu casa hacia el suroeste.`},"2,0":{name:"Banyo",exits:[-1,2010,0,-1],holds:"mosca",text:`Este es el banyo de tu casa. Es mas bien rustico pero funcional. La 
banyera la compraste recientemente y al lado tienes bien ordenadas
las toallas. Al sur esta la despensa.`},"2,1":{name:"Habitacion",exits:[-1,-1,0,0],holds:"mosquito",text:`Es la habitacion donde duermes. Tienes una cama de madera trabajada,
con numerosas mantas que te protegen del frio, y un tocador donde 
guardas tu ropa. Dese la habitacion puedes acceder al comedor y al
lavabo.`},"2,2":{name:"Comedor norte",exits:[-1,0,0,0],holds:"nada",text:`Es la parte norte de tu gran comedor. La mesa para la ocasion se 
extiende y todos los servicios estan en su sitio. Desde aqui puedes
acceder a la cocina y a tu habitacion.`},"2,3":{name:"Cocina",exits:[-1,0,-1,0],holds:"cucaracha",text:`Esta es tu cocina. Estas contento con tu nuevo horno de lenya, cocina
a las mil maravillas. Tienes todo preparado para hacer la comida, 
pero te faltan los ingredientes. Tendrias que recogerlos de la 
despensa.`},"2,4":{name:"Huerto de calabazas",exits:[-1,0,-1,-1],holds:"escorpion dorado",text:`Este es tu huerto de calabazas. Apenas han empezado a crecer pero 
dependes de ellas para comer este otonyo. No puedes evitar pensar
si te has de llevar alguna a tus padres.`},"2,5":{name:"Naranjos",exits:[-1,-1,0,-1],holds:"naranja",text:`Aqui tienes uno de los cultivos mas sufridos. No sueles tener 
demasiadas naranjas, pero te gustan demasiado. Su color y aroma
te resultan estupendas.`},"2,6":{name:"Entrada",exits:[2636,0,0,0],holds:"rana venenosa",text:`Aqui esta la entrada norte de tu granja. La coronan dos magnificos 
cipreses y numerosos arbustos. La reja la sueles tener cerrada, 
nunca te ha gustado adentrarte en el bosque. Al norte esta el rio.`},"2,7":{name:"Nogal",exits:[-1,0,-1,0],holds:"raton",text:`Unos grandes nogales se extienden es este cultivo de tu granja. 
Son especialmente interesantes, porque, aunque su fruto no sea tan
bueno como las manzanas, son resistentes y te permiten superar los
inviernos.`},"3,0":{name:"Cueva",exits:[0,-1,0,-1],holds:"murcielago",text:`Sigue el tunel de la cueva oscura y sombria. Las paredes estan 
humedas y se escucha un rumor de agua a lo lejos. Has de caminar
con cuidado para no resbalar o tropezar.`},"3,1":{name:"Cueva",exits:[0,-1,-1,0],holds:"nada",text:`Sigue el tunel de la cueva oscura y sombria. Las paredes estan 
humedas y se escucha un rumor de agua a lo lejos. Has de caminar
con cuidado para no resbalar o tropezar.`},"3,2":{name:"Lago interno",exits:[0,-1,3233,-1],holds:"nada",text:`Un inmenso lago interior se abre delante tuyo. Esta oscuro y 
apenas se ve bien, pero intuyes que algo se mueve al este. 
Necesitas una barca para ir al centro del lago.`},"3,3":{name:"Centro del lago",exits:[-1,-1,-1,0],holds:"monstruo aquatico enorme",text:`Estas en el centro del lago con una pequenya y fragil barca.
Es hogar de Troildhem, un increible monstruo misterioso. 
Ya habias visto otro igual antes, pero mas pequenyo.
Troildhem tiene varios metros de altura, y una decena de 
tentaculos con hojos.`},"3,4":{name:"Rio salvaje",exits:[3444,-1,0,-1],holds:"espada",text:`Aqui el rio se hace mas salvaje, sin embargo hay un puente que 
te permite pasar con segurida a la otra orilla. El puente se debe
desbloquear con una llave para poder pasar.`},"3,5":{name:"Rio",exits:[-1,-1,0,0],holds:"trucha asesina",text:`Por aqui discurre el rio. No puedes cruzar, pero mas al oeste
hay un puente.`},"3,6":{name:"Rio",exits:[-1,0,0,0],holds:"nada",text:`Tu granja va a parar a este rio. En el norte esta el bosque 
misterioso pero no puedes cruzar por aqui.`},"3,7":{name:"Rio",exits:[-1,-1,-1,0],holds:"minimonstruo aquatico",text:`El rio se ensancha y sus aguas se tranquilizan, hay numerosos
peces pero algo se remueve enre las aguas.`},"4,0":{name:"Cueva",exits:[0,0,-1,-1],holds:"nada",text:`Sigue el tunel de la cueva oscura y sombria. Las paredes estan 
humedas y se escucha un rumor de agua a lo lejos. Has de caminar
con cuidado para no resbalar o tropezar.`},"4,1":{name:"Cueva",exits:[0,0,-1,-1],holds:"murcielago",text:`Sigue el tunel de la cueva oscura y sombria. Las paredes estan 
humedas y se escucha un rumor de agua a lo lejos. Has de caminar
con cuidado para no resbalar o tropezar.`},"4,2":{name:"Cueva",exits:[0,0,-1,-1],holds:"nada",text:`Sigue el tunel de la cueva oscura y sombria. Las paredes estan 
humedas y se escucha un rumor de agua a lo lejos. Has de caminar
con cuidado para no resbalar o tropezar.`},"4,3":{name:"Bosque oscuro",exits:[0,-1,-1,-1],holds:"lobo",text:`A pesar de ser de dia apenas llega un apice de luz. Arbustos, 
arboles y zarzas dificultan el paso. Algo se mueve en la 
oscuridad.`},"4,4":{name:"Rio salvaje",exits:[-1,0,0,-1],holds:"nada",text:`La orilla norte del rio es lugubre. Se escuchan extranyos ruidos
y se intuye una maldicion. Aqui esta el punte que cruza a la 
orilla sur, el ambiente parece hostil e invita cruzarlo.`},"4,5":{name:"Rio oscuro",exits:[-1,-1,0,0],holds:"trucha",text:`El rio fluye bajo las rocas y raizes de los arboles del bosque.
Los sonios del bosque se intensifican y te sientes vigilado.`},"4,6":{name:"Bosque tenebroso",exits:[0,-1,-1,0],holds:"nada",text:`Una brecha entre zarzas y arbustos te da la entrada al bosque
tenebroso. La luz escasea y las sombras son amenazadoras.`},"4,7":{name:"Bosque oscuro",exits:[0,-1,-1,-1],holds:"ogro",text:`A pesar de ser de dia apenas llega un apice de luz. Arbustos, 
arboles y zarzas dificultan el paso. Algo se mueve en la 
oscuridad.`},"5,0":{name:"Cueva",exits:[0,0,-1,-1],holds:"aranya gigante",text:`Sigue el tunel de la cueva oscura y sombria. Una gran telaranya
dificulta el paso hacia el sud. Un movimiento poco cuidadoso te
podria hacer presa de ella.`},"5,1":{name:"Cueva",exits:[-1,0,0,-1],holds:"nada",text:`Sigue el tunel de la cueva oscura y sombria. Las paredes estan 
humedas y se escucha un rumor de agua a lo lejos. Has de caminar
con cuidado para no resbalar o tropezar.`},"5,2":{name:"Cueva",exits:[-1,0,-1,0],holds:"vampiro",text:`Sigue el tunel de la cueva oscura y sombria. Las paredes estan 
humedas, y el rumor de agua se magnifica. Has de caminar con cuidado 
para no resbalar o tropezar.`},"5,3":{name:"Bosque sombrio",exits:[0,0,-1,-1],holds:"nada",text:`El bosque es oscuro y junto a ti has descubierto un gran pared 
de roca solida al oeste, probablemente la montanya.`},"5,4":{name:"Bosque humedo",exits:[0,-1,0,-1],holds:"nada",text:`La luz escasea entre las hojas de los arboles. Zarzas y arbustos
dan paso a un pequenyo riachuelo. Algo se mueve en la oscuridad.`},"5,5":{name:"Bosque",exits:[-1,-1,0,0],holds:"nada",text:`El bosque se extiende oscuro y misterioso. La luz se desdibuja a
traves de las hojas. Se escuchan los ruidos de los animales y
sus otros habitantes.`},"5,6":{name:"Claro del Bosque",exits:[0,0,-1,0],holds:"nada",text:`El bosque se extiende oscuro y misterioso. Estas en un pequenyo
claro del bosque donde se puede contemplar el cielo. Notas que
el bosque esta agitado.`},"5,7":{name:"Bosque",exits:[0,0,-1,-1],holds:"nada",text:`El bosque se extiende oscuro y misterioso. La luz se desdibuja a
traves de las hojas. Se escuchan los ruidos de los animales y
sus otros habitantes.`},"6,0":{name:"Cueva",exits:[0,0,-1,-1],holds:"nada",text:`Sigue el tunel de la cueva oscura y sombria. Las paredes estan 
humedas y se escucha un rumor de agua a lo lejos. Has de caminar
con cuidado para no resbalar o tropezar.`},"6,1":{name:"Cueva",exits:[0,-1,0,-1],holds:"nada",text:`Sigue el tunel de la cueva oscura y sombria. Las paredes estan 
humedas y se escucha un rumor de agua a lo lejos. Has de caminar
con cuidado para no resbalar o tropezar.`},"6,2":{name:"Cueva",exits:[0,-1,-1,0],holds:"murcielago",text:`Estas dentro de la cueva, es oscura y sombria. Las paredes estan 
humedas y se escucha un rumor de agua a lo lejos. Intentas mirar
pero parece que no tiene fin.`},"6,3":{name:"Bosque sombrio",exits:[0,0,0,-1],holds:"nada",text:`El bosque es oscuro y junto a ti has descubierto un gran pared 
de roca solida al oeste, probablemente la montanya. Notas que la
roca esta humeda, muy probablemente haya alguna cueva.`},"6,4":{name:"Puente del bosque",exits:[0,0,-1,0],holds:"gnomo de puente",text:`La luz escasea entre las hojas de los arboles. Zarzas y arbustos
dan paso a un pequenyo riachuelo. Un puente cruza el riachuelo y
permite alcanzar la parte este del bosque, alli, bajo un arbol
hay la casa de un troll que tenras que atravesar si quieres ir
al este.`},"6,5":{name:"Bosque oscuro",exits:[-1,-1,0,-1],holds:"lobo asesino",text:`A pesar de ser de dia apenas llega un apice de luz. Arbustos, 
arboles y zarzas dificultan el paso. Algo se mueve en la 
oscuridad.`},"6,6":{name:"Claro del Bosque",exits:[-1,0,0,0],holds:"nada",text:`El bosque se extiende oscuro, misterioso y agitado. Estas en un 
pequenyo claro del bosque donde se puede contemplar el cielo.`},"6,7":{name:"Bosque",exits:[0,0,-1,0],holds:"nada",text:`En esta parte del bosque la luz empieza a escasear. Maranyas de
arbustos y zarzales dificultan tus pasos. Notas que algo se mueve
entre las sombras.`},"7,0":{name:"Cueva",exits:[-1,0,0,-1],holds:"nada",text:`Sigue el tunel de la cueva oscura y sombria. Las paredes estan 
humedas y se escucha un rumor de agua a lo lejos. Has de caminar
con cuidado para no resbalar o tropezar.`},"7,1":{name:"Cueva",exits:[-1,0,-1,0],holds:"aranya",text:`Sigue el tunel de la cueva oscura y sombria. Las paredes estan 
humedas y se escucha un rumor de agua a lo lejos. Has de caminar
con cuidado para no resbalar o tropezar.`},"7,2":{name:"Cueva",exits:[-1,0,0,-1],holds:"nada",text:`Estas en los primeros pasos dentro de la cueva. Aire frio y
humedo te invade de su interior. Intentas ver donde se acaba, 
pero no puedes. Oyes murmullos provinientes de lo mas profundo.`},"7,3":{name:"Bosque",exits:[-1,0,-1,0],holds:"nada",text:`La luz escasea entre las hojas de los arboles. Un grupo de 
plantas trepadoras se mueven al oeste, es la entrada a una 
cueva. Sientes una presencia que te observa.`},"7,4":{name:"Bosque humedo",exits:[-1,0,0,-1],holds:"nada",text:`La luz escasea entre las hojas de los arboles. Zarzas y arbustos
dan paso a un pequenyo riachuelo. Algo se mueve en la oscuridad.`},"7,5":{name:"Bosque",exits:[-1,-1,0,0],holds:"lobo",text:`El bosque se extiende oscuro y misterioso. La luz se desdibuja a
traves de las hojas. Se escuchan los ruidos de los animales y
sus otros habitantes.`},"7,6":{name:"Bosque",exits:[-1,-1,0,0],holds:"nada",text:`El bosque se extiende oscuro y misterioso. La luz se desdibuja a
traves de las hojas. Se escuchan los ruidos de los animales y
sus otros habitantes.`},"7,7":{name:"Bosque",exits:[-1,0,-1,0],holds:"lobo",text:`El bosque se extiende oscuro y misterioso. La luz se desdibuja a
traves de las hojas. Se escuchan los ruidos de los animales y
sus otros habitantes.`}},Uy={items:zy,monsters:Gy,rooms:_y},{items:Yy,monsters:Jy,rooms:Ky}=Uy,Vi={"llave de laton":"brass key","cristal magico":"magic crystal","llave de casa":"house key","llave de la verja":"gate key","llave del puente":"bridge key","llave del gnomo":"gnome's key",barca:"boat","llave de la despensa":"pantry key",diario:"newspaper",matamoscas:"fly swatter","espada de madera":"wooden sword",espada:"sword","espada venenosa":"poisoned sword",Thurmei:"Thurmei",camisa:"shirt","escudo de madera":"wooden shield","escudo de escamas":"scale shield",escudo:"shield",Rharmei:"Rharmei",caramelo:"sweet",judia:"bean",manzana:"apple",naranja:"orange",pocima:"potion"},km={"mosca acida":"acid fly",mosca:"fly",mosquito:"mosquito",polilla:"moth",cucaracha:"cockroach",raton:"mouse","rana venenosa":"poison frog","planta carnivora":"carnivorous plant","raton salvaje":"wild mouse","escorpion dorado":"golden scorpion",trucha:"trout","trucha asesina":"killer trout","minimonstruo aquatico":"small water monster",lobo:"wolf","lobo asesino":"killer wolf",ogro:"ogre","gnomo de puente":"bridge gnome",murcielago:"bat",aranya:"spider",vampiro:"vampire","aranya gigante":"giant spider","monstruo aquatico enorme":"enormous water monster"},Vy={Bienvenida:"Welcome","Usa las llaves":"Use the keys","Comedor sur":"Dining room, south",Salita:"Sitting room","Huerto de pepinos":"Cucumber patch","Huerto de tomates":"Tomato patch",Caminito:"Little path",Despensa:"Pantry","Aprende a atacar":"Learn to attack",Comedor:"Dining room",Recibidor:"Hall",Patio:"Yard","Huerto de Judias":"Bean patch",Manzanos:"Apple trees",Ciruelos:"Plum trees",Banyo:"Bathroom",Habitacion:"Bedroom","Comedor norte":"Dining room, north",Cocina:"Kitchen","Huerto de calabazas":"Pumpkin patch",Naranjos:"Orange trees",Entrada:"Gate",Nogal:"Walnut trees",Cueva:"Cave","Lago interno":"Underground lake","Centro del lago":"Middle of the lake","Rio salvaje":"Wild river",Rio:"River","Bosque oscuro":"Dark forest","Rio oscuro":"Dark river","Bosque tenebroso":"Gloomy forest","Bosque sombrio":"Shadowy forest","Bosque humedo":"Damp forest",Bosque:"Forest","Claro del Bosque":"Forest clearing","Puente del bosque":"Forest bridge"},Ve=`The tunnel of the dark, gloomy cave goes on. The walls are damp and
water can be heard running somewhere far off. Walk carefully, or you
will slip or trip.`,Wn=`The forest stretches out, dark and mysterious. The light blurs
through the leaves. You can hear the animals and the forest's other
inhabitants.`,_o=`Though it is day, barely a glimmer of light gets in. Bushes, trees
and brambles make the going hard. Something moves in the dark.`,kh=`Little light comes through the leaves of the trees. Brambles and
bushes give way to a small stream. Something moves in the dark.`,Xy={"0,0":`Welcome to this adventure game.
This is the welcome room, where you will learn to move.
The commands are:
 'north',
 'south',
 'east',
 'west'.
Try going to the next room to the 'east', and coming back 'west'.`,"0,1":`In this room you will learn to take things and open locked doors.
The commands are:
 'take',
 and the ones for moving.
If you go north straight away you will not be able to; try it.
Then take the key ('take') and go north.`,"0,2":`It is the south end of your dining room. Soft light comes in from the
sitting room, and the chairs are waiting for your guests.`,"0,3":`It is the sitting room of your house; the light comes in through the
window and the curtains blur the outside. You can see your armchair,
a small table with a candlestick, and shelves with several books.`,"0,4":`By the south fence of your farm you have the cucumber patch. They
barely lift a finger off the ground, but you are already licking your
lips at the thought of them.`,"0,5":`By the south fence of your farm you have the tomato patch. They are
still green, but it looks like a very good harvest this year.`,"0,6":`A pretty little path runs off to the east, the farthest part of your
farm.`,"0,7":`This is the end of your little path; to the north are the fruit trees.
You have always liked walking here in spring to see the blossom.`,"1,0":`At last you have got into the pantry!
Now you can start cooking for your guests.
CONGRATULATIONS!`,"1,1":`It is time you learnt to attack your enemies. Go carefully, because
they will defend themselves.
There is only one command:
 'attack'.
For that you first need a weapon. Find one, take it, and attack.
When you win you can go on.`,"1,2":`You are in the dining room of your house; outside it is a glorious day
and you are expecting company. Today you have decided to lay on a
feast! The hall is to the west, the sitting room to the south, and the
kitchen to the west.`,"1,3":`It is a small hall, but a welcoming one. It is plainly decorated but
has a coat rack to leave a jacket on.
From here you can go straight to the sitting room, the dining room and
the kitchen.`,"1,4":`It is a splendid day and you are in the garden of your farm. Here you
can see several flowers you planted, and a fountain. Vegetable patches
surround you, and farther east are the fruit trees.`,"1,5":`A pretty bean patch opens up in front of you. You planted them only a
few weeks ago, but they are already in flower. The strong yellow of
the flowers stands out against the green of the plants.`,"1,6":`These are your apple trees. The rains have been generous this year and
you will have a good harvest. There are already a few apples, but most
are too green.`,"1,7":`You have always liked this part of the farm. The plum trees have red
leaves and give it a very fresh look. The river is to the north, and
your house to the south-west.`,"2,0":`This is the bathroom of your house. It is rustic, but it works. You
bought the bath recently, and beside it the towels are neatly folded.
To the south is the pantry.`,"2,1":`It is the room where you sleep. You have a bed of worked wood, with
plenty of blankets against the cold, and a dresser where you keep your
clothes. From the bedroom you can reach the dining room and the
bathroom.`,"2,2":`It is the north end of your big dining room. The table is extended for
the occasion and every place is laid. From here you can reach the
kitchen and your bedroom.`,"2,3":`This is your kitchen. You are pleased with your new wood-fired oven;
it cooks wonderfully. You have everything ready to make the meal, but
the ingredients are missing. You would have to fetch them from the
pantry.`,"2,4":`This is your pumpkin patch. They have barely begun to grow, but you
depend on them to eat this autumn. You cannot help wondering whether
to take one to your parents.`,"2,5":`Here you have one of your hardest-suffering crops. You do not usually
get many oranges, but you like them far too much. Their colour and
scent are wonderful to you.`,"2,6":`Here is the north gate of your farm. Two magnificent cypresses and
plenty of bushes crown it. You usually keep the gate shut; you have
never liked going into the forest. To the north is the river.`,"2,7":`Big walnut trees spread over this part of your farm. They are
especially interesting because, though their fruit is not as good as
the apples, they are hardy and get you through the winters.`,"3,0":Ve,"3,1":Ve,"3,2":`An immense underground lake opens up before you. It is dark and you
can barely see, but you sense something moving to the east.
You need a boat to get to the middle of the lake.`,"3,3":`You are in the middle of the lake in a small, fragile boat.
It is the home of Troildhem, an incredible, mysterious monster.
You had seen one like it before, but smaller.
Troildhem is several metres tall, with a dozen tentacles with eyes
on them.`,"3,4":`Here the river turns wild, but there is a bridge that lets you cross
safely to the other bank. The bridge has to be unlocked with a key
before you can cross.`,"3,5":`The river runs through here. You cannot cross, but farther west there
is a bridge.`,"3,6":`Your farm runs down to this river. To the north is the mysterious
forest, but you cannot cross here.`,"3,7":`The river widens and its waters grow calm; there are plenty of fish,
but something stirs beneath the surface.`,"4,0":Ve,"4,1":Ve,"4,2":Ve,"4,3":_o,"4,4":`The north bank of the river is dismal. Strange noises can be heard,
and you sense a curse. Here is the bridge that crosses to the south
bank; the air feels hostile and urges you across.`,"4,5":`The river flows under the rocks and the roots of the forest's trees.
The sounds of the forest grow louder and you feel watched.`,"4,6":`A gap between brambles and bushes lets you into the gloomy forest.
Light is scarce and the shadows are threatening.`,"4,7":_o,"5,0":`The tunnel of the dark, gloomy cave goes on. A great cobweb blocks
the way south. One careless move could make you its prey.`,"5,1":Ve,"5,2":`The tunnel of the dark, gloomy cave goes on. The walls are damp, and
the sound of water grows louder. Walk carefully, or you will slip or
trip.`,"5,3":`The forest is dark, and beside you you have found a great wall of
solid rock to the west: the mountain, probably.`,"5,4":kh,"5,5":Wn,"5,6":`The forest stretches out, dark and mysterious. You are in a small
clearing where the sky can be seen. You notice the forest is
restless.`,"5,7":Wn,"6,0":Ve,"6,1":Ve,"6,2":`You are inside the cave; it is dark and gloomy. The walls are damp and
water can be heard running somewhere far off. You try to look ahead,
but it seems to have no end.`,"6,3":`The forest is dark, and beside you you have found a great wall of
solid rock to the west: the mountain, probably. You notice the rock
is damp; there is very likely a cave.`,"6,4":`Little light comes through the leaves of the trees. Brambles and
bushes give way to a small stream. A bridge crosses the stream to the
eastern part of the forest; there, under a tree, is the house of a
troll you will have to get past if you want to go east.`,"6,5":_o,"6,6":`The forest stretches out, dark, mysterious and restless. You are in a
small clearing where the sky can be seen.`,"6,7":`In this part of the forest the light begins to fail. Tangles of
bushes and brambles slow your steps. You notice something moving
among the shadows.`,"7,0":Ve,"7,1":Ve,"7,2":`You are a few steps inside the cave. Cold, damp air reaches you from
within. You try to see where it ends, but you cannot. You hear
murmurs from deep inside.`,"7,3":`Little light comes through the leaves of the trees. A tangle of
climbing plants stirs to the west: it is the mouth of a cave. You
feel a presence watching you.`,"7,4":kh,"7,5":Wn,"7,6":Wn,"7,7":Wn},Sn=(t,e)=>t[e]??e,Zy=Yy.map(t=>({...t,name:Sn(Vi,t.name)})),Qy=Jy.map(t=>({...t,name:Sn(km,t.name),drops:Sn(Vi,t.drops)})),eb=Object.fromEntries(Object.entries(Ky).map(([t,e])=>[t,{...e,name:Sn(Vy,e.name),holds:Sn(Vi,Sn(km,e.holds)),text:Xy[t]??e.text}])),tb={items:Zy,monsters:Qy,rooms:eb},Va=16,{items:ui,monsters:nb,rooms:sb}=tb,$h=["norte","sur","este","oeste"],ab={norte:[1,0],sur:[-1,0],este:[0,1],oeste:[0,-1]},xh=[0,0],Th=[1,0],Xa=(t,e)=>t.find(n=>n.name===e);function Sh(t){const e=Xa(ui,t);if(e)return{item:e};const n=Xa(nb,t);return n?{monster:n}:null}class In{places=new Map;at=[xh[0],xh[1]];life=Va;weapon=null;shield=null;key=null;visited=new Set;constructor(){for(const[e,n]of Object.entries(sb))this.places.set(e,{room:n,exits:[...n.exits],holds:Sh(n.holds)});this.visited.add(this.here())}here(){return`${this.at[0]},${this.at[1]}`}place(){const e=this.places.get(this.here());if(!e)throw new Error(`no room at ${this.here()}`);return e}get won(){return this.at[0]===Th[0]&&this.at[1]===Th[1]}get spent(){return this.life<=0}save(){return JSON.stringify({at:this.at,life:this.life,held:[this.weapon?.name??null,this.shield?.name??null,this.key?.name??null],visited:[...this.visited],places:[...this.places].map(([e,n])=>[e,n.exits,n.holds?"item"in n.holds?n.holds.item.name:n.holds.monster.name:null])})}static load(e){const n=JSON.parse(e),s=new In;s.at=n.at,s.life=n.life,[s.weapon,s.shield,s.key]=n.held.map(a=>a?Xa(ui,a)??null:null),s.visited.clear();for(const a of n.visited)s.visited.add(a);for(const[a,o,r]of n.places){const i=s.places.get(a);i&&Object.assign(i,{exits:o,holds:r?Sh(r):null})}return s}charted(){return[...this.visited].sort().flatMap(e=>{const n=this.places.get(e);if(!n)return[];const{holds:s}=n;return[{where:e,name:n.room.name,exits:[n.exits[0],n.exits[1],n.exits[2],n.exits[3]],holds:s?"item"in s?{kind:s.item.kind,name:s.item.name}:{kind:"monster",name:s.monster.name}:null}]})}look(){const{room:e,exits:n,holds:s}=this.place();return{name:e.name,text:e.text,...s&&"monster"in s?{monster:s.monster.name}:{},...s&&"item"in s?{item:s.item.name,itemKind:s.item.kind}:{},exits:$h.flatMap((a,o)=>(n[o]??-1)>=0?[{direction:a,locked:(n[o]??0)>0}]:[]),at:[this.at[0],this.at[1]],life:this.life,...this.weapon?{weapon:this.weapon.name}:{},...this.shield?{shield:this.shield.name}:{},...this.key?{key:this.key.name}:{}}}go(e){const n=this.place(),s=$h.indexOf(e),a=n.exits[s]??-1;if(a<0)return"There is no way out that way.";if(a>0){if(!this.key||this.key.value!==a)return"The way is locked and you are not carrying the key.";n.exits[s]=0,this.key=null}const[o,r]=ab[e];return this.at=[this.at[0]+o,this.at[1]+r],this.visited.add(this.here()),""}take(){const e=this.place();if(!e.holds||!("item"in e.holds))return"There is nothing here to take!";const{item:n}=e.holds;if(n.kind==="food")return this.life=Math.min(Va,this.life+n.value),e.holds=null,"Yum yum!";const s=n.kind,a=this[s];return this[s]=n,e.holds=a?{item:a}:null,{weapon:"You have taken a weapon.",shield:"You have taken a shield.",key:"You have taken a key."}[s]}attack(){const e=this.place();if(!e.holds||!("monster"in e.holds))return"There is no monster to attack!";if(!this.weapon)return"You have no weapon to attack with!";const{monster:n}=e.holds,s=[];if(this.weapon.value-n.defence>0){const o=Xa(ui,n.drops);e.holds=o?{item:o}:null,s.push("The monster has been defeated!")}const a=n.attack-(this.shield?.value??0);return a>0&&(this.life-=a,s.push("OUCH!")),s.join(" ")||"Neither of you gets anywhere."}run(e){const n=e.trim().toLowerCase(),s={norte:"norte",north:"norte",n:"norte",sur:"sur",south:"sur",s:"sur",este:"este",east:"este",e:"este",oeste:"oeste",west:"oeste",w:"oeste"}[n];return s?this.go(s):n==="coger"||n==="take"||n==="get"?this.take():n==="atacar"||n==="attack"||n==="hit"?this.attack():n==="mirar"||n==="look"||n==="l"||n===""?"":"I do not understand you."}}function mn(t,e){const n=Math.max(...t.map(a=>a.length)),s=[];return t.forEach((a,o)=>{for(let r=0;r<a.length;){const i=a[r]??".";let l=r+1;for(;a[l]===i;)l+=1;const c=e[i];i!=="."&&c&&s.push(`<rect x="${r}" y="${o}" width="${l-r}" height="1" fill="${c}"/>`),r=l}}),`<svg class="pixel" viewBox="0 0 ${n} ${t.length}" shape-rendering="crispEdges" aria-hidden="true">${s.join("")}</svg>`}const fn={k:"var(--ink)",a:"var(--accent)",m:"#aeb8c4",g:"#d4a017",b:"#8a5a2b",r:"#c0392b",w:"#f1f1ee",l:"#3f9b4b"},$s={weapon:mn(["......mm",".....mmm","....mmm.","g..mmm..",".gmmm...","..bg....",".b..g...","b......."],fn),shield:mn([".kkkkkk.","kmmrrmmk","kmmrrmmk","krrrrrrk","kmmrrmmk",".kmrrmk.","..kmmk..","...kk..."],fn),food:mn(["....b...","...b.ll.",".rrbrr..","rrrrrrr.","rwrrrrr.","rrrrrrr.",".rrrrr..","..r.r..."],fn),key:mn(["........",".ggg....","g...g...","g...gggg","g...g.g.",".ggg..gg","........","........"],fn),monster:mn(["........","...rr...","..rrrr..",".rwrrwr.",".rkrrkr.","rrrrrrrr","rrkkkkrr","r.r..r.r"],fn),player:mn(["...kk...","..kkkk..","...kk...",".aaaaaa.","a.aaaa.a","..aaaa..","..a..a..",".kk..kk."],fn)},Xs=8,ob=["n","s","e","w"];function rb(t,e){const n=new Map(t.map(a=>[a.where,a])),s=[];for(let a=Xs-1;a>=0;a-=1)for(let o=0;o<Xs;o+=1){const r=`${a},${o}`,i=n.get(r),l=e[0]===a&&e[1]===o;if(!i){s.push(`<span class="cell" data-where="${r}"><span></span></span>`);continue}const c=ob.flatMap((m,f)=>{const p=i.exits[f]??-1;return p<0?[`wall-${m}`]:p>0?[`door-${m}`]:[]}),h=["cell","seen",l?"here":"",...c].filter(Boolean).join(" "),d=i.holds?`<span class="thing${i.holds.kind==="monster"?" monster":""}" title="${S(i.holds.name)}">${$s[i.holds.kind]}</span>`:"",u=l?`<span class="player">${$s.player}</span>`:"";s.push(`<span class="${h}" data-where="${r}" title="${S(i.name)}"><span class="room">${S(i.name)}</span>${d}${u}</span>`)}return`<div class="map" role="img" aria-label="The map: ${t.length} of ${Xs*Xs} rooms seen">${s.join("")}</div>`}const ib={norte:"north",sur:"south",este:"east",oeste:"west"};function lb(t){const e=["weapon","shield","key"].flatMap(s=>t[s]?[`<span class="held">${$s[s]}${S(t[s]??"")}</span>`]:[]),n=Array.from({length:Va},(s,a)=>`<span class="heart${a<t.life?" full":""}"></span>`).join("");return`<p class="gear"><span class="hearts" title="${t.life} of ${Va} life">${n}</span>${e.join("")}</p>`}function hb(t){const e=t.exits.map(({direction:s,locked:a})=>`${ib[s]}${a?" (locked)":""}`),n=[t.weapon&&`weapon:${t.weapon}`,t.shield&&`shield:${t.shield}`,t.key&&`key:${t.key}`].filter(Boolean).join(" ");return`<div class="seen"><h4>===== ${S(t.name)} =====</h4><p>${S(t.text).replace(/\n/g,"<br>")}</p>`+(t.monster?`<p class="monster">${$s.monster}There is a monster here: ${S(t.monster)}</p>`:"")+(t.item?`<p class="item">${$s[t.itemKind??"weapon"]}There is: ${S(t.item)}</p>`:"")+`<p class="exits">Exits: ${e.length?e.join(", "):"none"}.</p>`+lb(t)+`<p class="status">(${t.at[1]},${t.at[0]})| ${S(n)} ${t.life}&gt;</p></div>`}function $m(t){return`<div class="adventure">${rb(t.charted(),t.look().at)}${hb(t.look())}</div>`}const cb=()=>$m(new In),xm="adventure",db=["north","south","east","west","take","attack"];function ub(t){let e=mb()??new In;const n=y("div"),s=y("p",{class:"said"}),a=y("input",{type:"text",autocomplete:"off",spellcheck:!1,placeholder:"north, south, east, west, take, attack"});function o(h=""){n.innerHTML=$m(e),s.textContent=e.spent&&!h?"Game over; better luck next time.":h,e.won&&(s.textContent="CONGRATULATIONS! You have reached the pantry."),i()}function r(h){const d=e.run(h);o(d),a.value="",a.focus()}function i(){try{localStorage.setItem(xm,e.save())}catch{}}const l=y("form",{onsubmit:h=>(h.preventDefault(),r(a.value))},y("span",{class:"ps1"},"> "),a),c=y("div",{class:"row"},...db.map(h=>y("button",{type:"button",onclick:()=>r(h)},h)),y("button",{type:"button",class:"quiet",onclick:()=>(e=new In,o(""))},"start again"));return t.replaceChildren(n,s,l,c),o(""),()=>i()}function mb(){try{const t=localStorage.getItem(xm);return t?In.load(t):null}catch{return null}}const fb={name:"adventure",apps:{adventure:ub},stills:{adventure:cb}},Qt="program-asked";function Nt(t,e){try{const n=JSON.parse(t(e));return typeof n?.year=="number"&&typeof n.through=="string"?n:null}catch{return null}}async function Xi(t){try{const e=await fetch(t),n=e.ok?await e.text():"";return Nt(()=>n,t)}catch{return null}}const pb=["January","February","March","April","May","June","July","August","September","October","November","December"];function gt(t){return`${Number(t.slice(8,10))} ${pb[Number(t.slice(5,7))-1]}`}function go(t,e=null){const n=e&&!t.years.includes(e.year)?e:null,s=n&&n.refreshed>t.refreshed?n.refreshed:t.refreshed,a=`${gt(s)} ${s.slice(0,4)}`,o=`${Math.min(...t.years)} to ${Math.max(...t.years)}`,r=n?`, and ${n.year} so far, to ${gt(n.through)}`:"";return`<p class="source">Source: ${S(t.attribution)} <a href="${S(t.dataset)}">The dataset, at its source.</a> This site keeps sums of the finished years ${o}${r}, last added to on ${a}.</p>`}function Zi(t,e,n){const s=t.querySelector("p.source");if(s)return s;const a=document.createElement("div");return Promise.all([fetch(e).then(o=>o.json()),n?Xi(n):null]).then(([o,r])=>{a.innerHTML=go(o,r)}).catch(()=>{}),a}function wt(t,e,n){const s=e?.files[n]?.years[e.year];return!e||s===void 0||String(e.year)in t.years?t:{...t,years:{...t.years,[e.year]:s},soFar:{year:e.year,through:e.through}}}const be=[{code:"08019004",name:"Barcelona (Poblenou)",kind:"background",area:"urban"},{code:"08019043",name:"Barcelona (Eixample)",kind:"traffic",area:"urban"},{code:"08019044",name:"Barcelona (Gràcia - Sant Gervasi)",kind:"traffic",area:"urban"},{code:"08019057",name:"Barcelona (Palau Reial)",kind:"background",area:"urban"},{code:"08019058",name:"Barcelona (Observatori Fabra)",kind:"background",area:"suburban"},{code:"08015021",name:"Badalona",kind:"background",area:"urban"},{code:"08187012",name:"Sabadell",kind:"traffic",area:"urban"},{code:"17079003",name:"Girona (Escola de Música)",kind:"traffic",area:"urban"},{code:"25120001",name:"Lleida",kind:"traffic",area:"urban"},{code:"43148028",name:"Tarragona (Parc de la Ciutat)",kind:"background",area:"urban"},{code:"08137001",name:"Montseny (La Castanya)",kind:"background",area:"rural"}];function xs(t,e){return e==="workdays"?[t.workdays]:e==="weekends"?[t.weekends]:[t.workdays,t.weekends]}const gb=t=>(t%4===0&&t%100!==0||t%400===0?366:365)*24,Uo=t=>t.reduce((e,n)=>e+n.reduce((s,a)=>s+a,0),0);function Qi(t,e){return Object.entries(t.years).map(([n,s])=>{const a=xs(s,e),o=a.reduce((l,c)=>l+Uo(c.counts),0),r=a.reduce((l,c)=>l+Uo(c.sums),0),i=xs(s,"all").reduce((l,c)=>l+Uo(c.counts),0);return{year:Number(n),mean:o>0?r/o:Number.NaN,measured:i/gb(Number(n))}}).filter(({mean:n})=>!Number.isNaN(n)).sort((n,s)=>n.year-s.year)}function el(t,e){const n=Object.entries(t.years).filter(([s])=>Number(s)>=e.from&&Number(s)<=e.to).flatMap(([,s])=>xs(s,e.days));return Array.from({length:24},(s,a)=>Array.from({length:12},(o,r)=>{const i=n.reduce((c,h)=>c+(h.sums[r]?.[a]??0),0),l=n.reduce((c,h)=>c+(h.counts[r]?.[a]??0),0);return{mean:l>0?i/l:null,count:l}}))}const pn=[[0,[0,255,0]],[20,[225,225,0]],[40,[255,0,0]],[60,[225,0,225]],[80,[64,0,64]],[230,[16,0,8]]],wb=([t,e,n])=>(.299*t+.587*e+.114*n)/255;function tl(t){const e=Math.max(0,Math.min(t,230)),n=Math.max(1,pn.findIndex(([c])=>c>=e)),[s,a]=pn[n-1]??pn[0],[o,r]=pn[n]??pn[pn.length-1],i=(e-s)/(o-s),l=a.map((c,h)=>Math.round(c+((r[h]??0)-c)*i));return{background:`rgb(${l.join(",")})`,light:wb(l)<.45}}const La=80,Tm=["January","February","March","April","May","June","July","August","September","October","November","December"],Sm=t=>String(t+1).padStart(2,"0");function yb(t,e,n){if(t.mean===null)return'<td class="none"></td>';const{background:s,light:a}=tl(t.mean),o=a?' class="deep"':"",r=`${Tm[n]}, hour ${Sm(e)}: ${t.mean.toFixed(1)} µg/m³, the mean of ${t.count} measurements`;return`<td${o} style="background:${s}" title="${r}">${Math.round(t.mean)}</td>`}function bb(t){const e=`<tr><th></th>${Tm.map(s=>`<th scope="col">${s.slice(0,3)}</th>`).join("")}</tr>`,n=t.map((s,a)=>`<tr><th scope="row">${Sm(a)}</th>${s.map((o,r)=>yb(o,a,r)).join("")}</tr>`);return`<table class="heat graded"><thead>${e}</thead><tbody>${n.join("")}</tbody></table>`}const Zs=720,Yo=190,Re={top:14,right:8,bottom:22,left:34};function Mm(t,e,n){const s=Math.min(...t),a=Math.max(...t),o=Zs-Re.left-Re.right,r=Yo-Re.top-Re.bottom,i=o/Math.max(1,a-s+1),l=f=>Re.left+(f-s)*i,c=f=>Re.top+r-(f-e)/Math.max(1e-9,n-e)*r,d=uo(n-e).map(f=>Math.round((f+e)*100)/100).map(f=>`<line class="grid" x1="${Re.left}" x2="${Zs-Re.right}" y1="${A(c(f))}" y2="${A(c(f))}"/><text x="${Re.left-4}" y="${A(c(f)+3)}" text-anchor="end">${f}</text>`).join(""),u=a-s>12?5:1,m=Array.from({length:a-s+1},(f,p)=>s+p).filter(f=>f%u===0).map(f=>`<text x="${A(l(f)+i/2)}" y="${Yo-6}" text-anchor="middle">${f}</text>`).join("");return{slot:i,x:l,y:c,left:Re.left,right:Zs-Re.right,top:Re.top,height:r,levels:f=>f.map(({from:p,to:g,value:w,label:b})=>`<line class="span" x1="${A(l(p))}" x2="${A(l(g)+i)}" y1="${A(c(w))}" y2="${A(c(w))}"/><text class="span" x="${A((l(p)+l(g)+i)/2)}" y="${A(c(w)-5)}" text-anchor="middle">${b}</text>`).join(""),wrap:(f,p)=>`<svg class="years" viewBox="0 0 ${Zs} ${Yo}" role="img" aria-label="${f}">${d}${m}${p}</svg>`}}function mi(t,e){const n=Math.max(e.top??0,...t.map(({value:h})=>h),1),s=Mm(t.map(({year:h})=>h),0,n),{x:a,y:o,slot:r}=s,i=t.map(({year:h,value:d,title:u,chosen:m,partial:f,running:p,colour:g})=>`<rect class="${["bar",m?"chosen":"",p?"running":f?"partial":""].filter(Boolean).join(" ")}" data-year="${h}"${g?` style="--bar:${g}"`:""} x="${A(a(h)+r*.15)}" y="${A(o(d))}" width="${A(r*.7)}" height="${A(o(0)-o(d))}"/><rect class="hit" data-year="${h}" x="${A(a(h))}" y="${s.top}" width="${A(r)}" height="${s.height}"><title>${u}</title></rect>`).join(""),l=(e.references??[]).map(({value:h,label:d})=>`<line class="reference" x1="${s.left}" x2="${s.right}" y1="${A(o(h))}" y2="${A(o(h))}"/><text class="reference" x="${s.right-2}" y="${A(o(h)-3)}" text-anchor="end">${d}</text>`).join(""),c=s.levels(e.spans??[]);return s.wrap(e.label,`${i}${l}${c}`)}const vb=.75,kb=[{value:40,label:"EU limit, 40"},{value:10,label:"WHO guideline, 10"}];function $b(t,e,n){const s=t.map(({year:a,mean:o,measured:r})=>{const i=a>=e.from&&a<=e.to;if(a===n?.year)return{year:a,value:o,running:!0,chosen:i,title:`${a} so far, to ${gt(n.through)}: ${o.toFixed(1)} µg/m³`};const l=r<vb,c=l?`, from only ${Math.round(r*100)}% of the year's hours`:"";return{year:a,value:o,partial:l,colour:tl(o).background,chosen:i,title:`${a}: ${o.toFixed(1)} µg/m³${c}`}});return mi(s,{label:"Mean NO2 of each year, µg/m³",top:La,references:kb})}const Mh={all:"every day of the week",workdays:"Monday to Friday",weekends:"Saturdays and Sundays"};function xb(){const t=Array.from({length:La/5+1},(n,s)=>tl(s*5).background),e=[0,20,40,60,La].map(n=>`<span>${n===La?`${n}+`:n}</span>`).join("");return`<div class="scale" aria-hidden="true"><div class="ramp" style="background:linear-gradient(to right,${t.join(",")})"></div><div class="ticks">${e}</div><div class="ticks words"><span>clean</span><span>EU limit</span><span>twice it</span></div></div>`}function Am(t,e){const n=Object.keys(t.years).map(Number),s=Math.max(e.from,Math.min(...n)),a=Math.min(e.to,Math.max(...n)),{soFar:o}=t,r=o&&o.year>=s&&o.year<=a?`, ${o.year} to ${gt(o.through)}`:"",i=`${s===a?String(s):`${s}–${a}`}${r}`;return`<figure class="no2"><figcaption><strong>${t.name}</strong> · ${t.kind}, ${t.area} · mean NO2 in µg/m³ by hour of the day and month of the year · ${Mh[e.days]}, ${i}</figcaption>`+bb(el(t,e))+xb()+`<h4>The mean of each year, ${Mh[e.days]}</h4>`+$b(Qi(t,e.days),{from:s,to:a},o)+"</figure>"}function os(t){const e=Object.keys(t.years).map(Number);return{from:Math.min(...e),to:Math.max(...e),days:"all"}}const Tb=[["all","every day"],["workdays","Monday to Friday"],["weekends","Saturday and Sunday"]];function Sb(t){const e=new Map,n=Xi("/data/no2/running.json"),s=Zi(t,"/data/no2/index.json","/data/no2/running.json"),a=y("div");a.append(...t.querySelectorAll("figure"));let o=null,r={from:0,to:9999,days:"all"},i=null,l=!1;const c=(v,k=String(v))=>y("option",{value:v},k),h=y("select",{onchange:()=>{w(h.value)}},...be.map(({code:v,name:k})=>c(v,k))),d=y("select",{onchange:()=>g({days:d.value})},...Tb.map(([v,k])=>c(v,k))),u=y("select",{onchange:()=>g({from:Number(u.value),to:Math.max(Number(u.value),r.to)})}),m=y("select",{onchange:()=>g({to:Number(m.value),from:Math.min(Number(m.value),r.from)})}),f=y("button",{type:"button",onclick:()=>o&&g(os(o))},"every year");function p(){o&&(a.innerHTML=Am(o,r),u.value=String(r.from),m.value=String(r.to),d.value=r.days)}function g(v){r={...r,...v},p()}async function w(v){const k=e.get(v)??fetch(`/data/no2/${v}.json`).then(x=>x.json());e.set(v,k);try{const[x,T]=await Promise.all([k,n]);if(l||h.value!==v)return;const $=wt(x,T,`${v}.json`),E=os($),I=i!==null||o!==null&&(r.from!==os(o).from||r.to!==os(o).to);i&&(r=i),i=null;const P=Object.keys($.years).map(Number).filter(F=>F>=r.from&&F<=r.to),N=I&&P.length>0?{from:Math.min(...P),to:Math.max(...P)}:E;o=$,r={...N,days:r.days};const M=Object.keys($.years);u.replaceChildren(...M.map(F=>c(F))),m.replaceChildren(...M.map(F=>c(F))),p()}catch{e.delete(v),a.replaceChildren(y("p",{},"The measurements for this station did not arrive. The rest of the page does not depend on them."))}}t.addEventListener(Qt,v=>{const{station:k,from:x,to:T,days:$}=v.detail;i={from:Number(x),to:Number(T),days:$},h.value=String(k),d.value=i.days,w(h.value)}),a.addEventListener("click",v=>{const k=v.target?.closest("[data-year]")?.getAttribute("data-year");k&&g({from:Number(k),to:Number(k)})});const b=y("div",{class:"row"},y("label",{},"Station ",h),y("label",{},"Days ",d),y("label",{},"Years ",u," to ",m),f);return t.replaceChildren(b,a,s),w(h.value),()=>{l=!0}}const As=["winter","spring","summer","autumn"],Mb=["winter","winter","spring","spring","spring","summer","summer","summer","autumn","autumn","autumn","winter"];function Es(t){return Mb[((Math.round(t)-1)%12+12)%12]??"winter"}const nl={kind:"choice",choices:[{value:"all",label:"every day"},{value:"workdays",label:"Monday to Friday"},{value:"weekends",label:"Saturday and Sunday"}]},sl={kind:"choice",choices:[...be.map(t=>({value:t.code,label:t.name})),{value:"all",label:"every measuring point"}]};class wo extends Error{constructor(e){super(`waiting for ${e}`),this.path=e}path}function al(t,e){try{return t(e)}catch(n){if(n instanceof wo)throw n;return null}}const Ah="/data/no2/running.json";function ol(t,e){const n=e==="all"?be.map(l=>l.code):[e];if(!be.some(l=>l.code===n[0]))throw new Error(`station: there is no measuring point ${e}`);const s=al(t,Ah),a=s===null?null:Nt(()=>s,Ah),o=n.map(l=>wt(JSON.parse(t(`/data/no2/${l}.json`)),a,`${l}.json`)),r=JSON.parse(t("/data/no2/index.json")),i=a&&a.refreshed>r.refreshed?a.refreshed:r.refreshed;return{stations:o,credit:{said:r.attribution,refreshed:i}}}const Ab={name:"no2-hours",title:"NO2 by hour",role:"source",shelf:"Air",summary:"A measuring point's mean NO2 at each hour of the day, in each month, over the years asked for — together, or each year apart: the shape of a working day.",words:["pollution","air","nitrogen","dioxide"],inputs:[{name:"station",label:"measuring point",type:"text",initial:be[0]?.code??"08019004",editor:sl},{name:"from",label:"from",type:"number",optional:!0,editor:{kind:"number",min:1991,max:2100,step:1}},{name:"to",label:"to",type:"number",optional:!0,editor:{kind:"number",min:1991,max:2100,step:1}},{name:"days",label:"days",type:"text",initial:"all",editor:nl},{name:"years",label:"the years",type:"text",initial:"together",editor:{kind:"choice",choices:[{value:"together",label:"all together"},{value:"each",label:"each apart"}]}}],outputs:[{name:"table",label:"table",type:"table"}],run:(t,{read:e})=>{const n=String(t.station);if(n==="all")throw new Error("measuring point: the hours are of one measuring point at a time");const{stations:s,credit:a}=ol(e,n),o=s[0];if(!o)throw new Error(`station: there is no measuring point ${n}`);const r=Object.keys(o.years).map(Number),i=t.from===void 0?Math.min(...r):Number(t.from),l=t.to===void 0?Math.max(...r):Number(t.to),c=String(t.days),h=t.years==="each",u=(h?r.filter(p=>p>=i&&p<=l).sort((p,g)=>p-g).map(p=>[p,p]):[[i,l]]).flatMap(([p,g])=>el(o,{from:p,to:g,days:c}).flatMap((w,b)=>w.map((v,k)=>({cell:v,month:k,hour:b}))).filter(({cell:w})=>w.mean!==null).sort((w,b)=>w.month-b.month||w.hour-b.hour).map(({cell:w,month:b,hour:v})=>({...h&&{year:p},month:b+1,season:Es(b+1),hour:v+1,no2:w.mean,hours:w.count})));return{outputs:{table:{columns:[...h?[{name:"year",kind:"number",key:!0}]:[],{name:"month",kind:"number",key:!0},{name:"season",kind:"text",key:!0,about:"winter is December to February, as meteorologists count it",order:As},{name:"hour",kind:"number",key:!0,about:"the network's hour, 1 to 24; it does not say by which clock"},{name:"no2",kind:"number",unit:"µg/m³",about:h?"the mean of that hour, that month, that year":`the mean, ${i} to ${l}`},{name:"hours",kind:"number",about:"the hours the mean is of"}],rows:u,credits:[a]}},said:`${o.name}, ${i}–${l}`,settled:{from:i,to:l}}}},Eb=(t,e)=>new Date(Date.UTC(t,e+1,0)).getUTCDate()*24,Jo=t=>(t??[]).reduce((e,n)=>e+n,0),Ob={name:"no2-months",title:"NO2 by month",role:"source",shelf:"Air",summary:"A measuring point of the Generalitat month by month: the mean NO2 of the month's hours, and how much of the month was measured.",words:["pollution","air","nitrogen","dioxide"],inputs:[{name:"station",label:"measuring point",type:"text",initial:be[0]?.code??"08019004",editor:sl},{name:"days",label:"days",type:"text",initial:"all",editor:nl}],outputs:[{name:"table",label:"table",type:"table"}],run:(t,{read:e})=>{const n=String(t.station),s=String(t.days),{stations:a,credit:o}=ol(e,n),r=a.flatMap(l=>Object.entries(l.years).flatMap(([c,h])=>Array.from({length:12},(d,u)=>{const m=xs(h,s),f=m.reduce((w,b)=>w+Jo(b.counts[u]),0);if(f===0)return null;const p=m.reduce((w,b)=>w+Jo(b.sums[u]),0),g=xs(h,"all").reduce((w,b)=>w+Jo(b.counts[u]),0);return{...n==="all"&&{station:l.code},year:Number(c),month:u+1,season:Es(u+1),no2:p/f,hours:f,measured:g/Eb(Number(c),u)}}).filter(d=>d!==null)));return{outputs:{table:{columns:[...n==="all"?[{name:"station",kind:"text",key:!0}]:[],{name:"year",kind:"number",key:!0},{name:"month",kind:"number",key:!0},{name:"season",kind:"text",key:!0,about:"winter is December to February, as meteorologists count it",order:As},{name:"no2",kind:"number",unit:"µg/m³",about:"the mean of the month's hours"},{name:"hours",kind:"number",about:"the hours the mean is of"},{name:"measured",kind:"number",about:"the share of the month's hours measured, 0 to 1"}],rows:r,credits:[o]}}}}},Ib={name:"no2-stations",title:"Measuring points",role:"source",shelf:"Air",summary:"The NO2 measuring points themselves: their code, name, and what the network says each measures — traffic, or the background — and where.",words:["pollution","air","stations"],inputs:[],outputs:[{name:"table",label:"table",type:"table"}],run:()=>({outputs:{table:{columns:[{name:"station",kind:"text",key:!0},{name:"name",kind:"text"},{name:"kind",kind:"text",about:"traffic, or the background away from it"},{name:"area",kind:"text"}],rows:be.map(e=>({station:e.code,name:e.name,kind:e.kind,area:e.area}))}}})},Cb={name:"no2-years",title:"NO2 by year",role:"source",shelf:"Air",summary:"A measuring point year by year: the mean NO2 of every hour measured, and the share of the year that was.",words:["pollution","air","nitrogen","dioxide"],inputs:[{name:"station",label:"measuring point",type:"text",initial:be[0]?.code??"08019004",editor:sl},{name:"days",label:"days",type:"text",initial:"all",editor:nl}],outputs:[{name:"table",label:"table",type:"table"}],run:(t,{read:e})=>{const n=String(t.station),{stations:s,credit:a}=ol(e,n),o=s.flatMap(i=>Qi(i,String(t.days)).map(({year:l,mean:c,measured:h})=>({...n==="all"&&{station:i.code},year:l,no2:c,measured:h,whole:i.soFar?.year===l?"no":"yes"})));return{outputs:{table:{columns:[...n==="all"?[{name:"station",kind:"text",key:!0}]:[],{name:"year",kind:"number",key:!0},{name:"no2",kind:"number",unit:"µg/m³",about:"the mean of every hour measured"},{name:"measured",kind:"number",about:"the share of the year's hours measured, 0 to 1"},{name:"whole",kind:"text",about:"no for the year still running"}],rows:o,credits:[a]}}}}},Nb=[Ob,Cb,Ab,Ib],jb="https://analisi.transparenciacatalunya.cat/resource";function Em(t,e){const n=new URL(`${jb}/${t}.json`);for(const[s,a]of Object.entries(e))a!==void 0&&n.searchParams.set(`$${s}`,String(a));return n.toString()}const Eh="tasf-thgu",Om=Array.from({length:24},(t,e)=>String(e+1).padStart(2,"0")),Lb=0,Pb=6,Qs=()=>Array.from({length:12},()=>new Array(24).fill(0)),Fb=()=>({workdays:{sums:Qs(),counts:Qs()},weekends:{sums:Qs(),counts:Qs()}});function Oh(t){if(!Array.isArray(t))throw new Error("the portal did not answer with rows");if(t.length===0)throw new Error("the portal answered with no rows");return t}function Bb(t,e){const n=Number(e.month)-1;Om.forEach((s,a)=>{const o=t.sums[n],r=t.counts[n];if(!o||!r)throw new Error(`month ${e.month} is not a month`);o[a]=(o[a]??0)+Number(e[`s${s}`]??0),r[a]=(r[a]??0)+Number(e[`n${s}`]??0)})}function Ih(t,e,n){if(n.some(a=>Number(a.days)>5))throw new Error("some days are in the portal twice");const s=new Map;for(const a of n){const o=a.codi_eoi??"",r=s.get(o)??Fb();s.set(o,r);const i=Number(a.dow);Bb(i===Lb||i===Pb?r.weekends:r.workdays,a)}return Object.fromEntries(be.map(a=>{const o=`${a.code}.json`,r=s.get(a.code),i={...t[o]?.years,...r?{[e]:r}:{}};return[o,{...a,years:i}]}))}const Rb={name:"no2",directory:"public/data/no2",firstYear:1991,files:be.map(t=>`${t.code}.json`),about:{measures:"NO2, hourly, µg/m³",network:"Xarxa de Vigilància i Previsió de la Contaminació Atmosfèrica",attribution:"Generalitat de Catalunya, Xarxa de Vigilància i Previsió de la Contaminació Atmosfèrica. Dades obertes.",dataset:`https://analisi.transparenciacatalunya.cat/d/${Eh}`,stations:be},requestsFor(t){const e=be.map(s=>`'${s.code}'`).join(","),n=Om.map(s=>`sum(h${s}) as s${s}, count(h${s}) as n${s}`).join(", ");return[Em(Eh,{select:`codi_eoi, date_extract_m(data) as month, date_extract_dow(data) as dow, count(*) as days, max(data) as last, ${n}`,where:`contaminant='NO2' and codi_eoi in (${e}) and data between '${t}-01-01T00:00:00' and '${t}-12-31T23:59:59'`,group:"codi_eoi,month,dow",limit:5e3})]},withYear(t,e,n){const s=Oh(n[0]);if(!s.some(a=>a.month==="12"))throw new Error("the year does not reach December yet");return Ih(t,e,s)},soFar(t,e){const n=Oh(e[0]),s=n.reduce((a,o)=>(o.last??"")>a?o.last??"":a,"").slice(0,10);return{files:Ih({},t,n),through:s}}};function yo(t,e){const n=new RegExp(`^(\`\`\`)?::${e}(\\s+--[a-z0-9-]+)*$`);return t.pages.find(s=>s.body.split(`
`).some(a=>n.test(a.trim())))}const Ko="all",Ch=["all","workdays","weekends"],Nh=t=>`${t.slice(0,-1).join(", ")} or ${t.at(-1)}`,Db=t=>typeof t=="number"?t:typeof t=="string"&&t.trim()!==""?Number(t):Number.NaN;function ea(t,e,n,s=-1/0,a=1/0){if(e===void 0)return{};const o=Db(e);return Number.isInteger(o)&&o>=s&&o<=a?{value:o}:{refused:`${t}: ${String(e)} is not ${n}`}}function Wb(t){const e=be.map(({code:i})=>i),n=String(t.station??e[0]);if(n!==Ko&&!e.includes(n))return{refused:`station: ${n} is not one of ${Nh([...e,Ko])}`};const s=String(t.days??"all");if(!Ch.includes(s))return{refused:`days: ${s} is not one of ${Nh(Ch)}`};const a={from:ea("from",t.from,"a year"),to:ea("to",t.to,"a year"),month:ea("month",t.month,"a month from 1 to 12",1,12),hour:ea("hour",t.hour,"an hour from 1 to 24",1,24)},o=Object.values(a).find(i=>"refused"in i);if(o)return o;const r=Object.fromEntries(Object.entries(a).flatMap(([i,l])=>"value"in l&&l.value!==void 0?[[i,l.value]]:[]));return{codes:n===Ko?e:[n],days:s,...r}}const jh="no2",Hb=["January","February","March","April","May","June","July","August","September","October","November","December"],fi={all:"every day of the week",workdays:"Monday to Friday",weekends:"Saturdays and Sundays"},xn=t=>Math.round(t*10)/10,qb=t=>String(t).padStart(2,"0"),Vo=({month:t,hour:e,meanMicrogramsPerM3:n})=>`hour ${qb(e)} of ${Hb[t-1]}: ${n} µg/m³`,zb=t=>t("/data/no2/running.json").then(e=>Nt(()=>e,""),()=>null);async function Gb(t,e,n){return(await Promise.allSettled(t.map(a=>e(`/data/no2/${a}.json`).then(o=>wt(JSON.parse(o),n,`${a}.json`))))).flatMap(a=>a.status==="fulfilled"?[a.value]:[])}function Im(t,e){return Qi(t,e).map(({year:n,mean:s,measured:a})=>({year:n,meanMicrogramsPerM3:xn(s),measuredShare:Math.round(a*100)/100,...n===t.soFar?.year&&{soFarThrough:t.soFar.through}}))}function _b(t){return t.flatMap((e,n)=>e.flatMap((s,a)=>s.mean===null?[]:[{month:a+1,hour:n+1,meanMicrogramsPerM3:xn(s.mean),measurements:s.count}]))}function Ub(t,e){const n=Object.keys(t.years).map(Number),s=Math.max(e.from??-1/0,Math.min(...n)),a=Math.min(e.to??1/0,Math.max(...n)),o=el(t,{from:s,to:a,days:e.days}),r=_b(o),i=r.reduce((m,f)=>m+f.measurements,0),l=i?xn(o.flat().reduce((m,f)=>m+(f.mean??0)*f.count,0)/i):null,c=[...r].sort((m,f)=>f.meanMicrogramsPerM3-m.meanMicrogramsPerM3),{month:h,hour:d}=e,u=h!==void 0&&d!==void 0?{cell:r.find(m=>m.month===h&&m.hour===d)??null}:h!==void 0?{byHour:o.map(m=>m[h-1]?.mean===null?null:xn(m[h-1].mean))}:d!==void 0?{byMonth:(o[d-1]??[]).map(m=>m.mean===null?null:xn(m.mean))}:{byHourAndMonth:o.map(m=>m.map(f=>f.mean===null?null:xn(f.mean)))};return{station:{code:t.code,name:t.name,kind:t.kind,area:t.area},days:fi[e.days],from:s,to:a,meanMicrogramsPerM3:l,...c[0]&&{highest:c[0],lowest:c.at(-1)},...u,annualMeans:Im(t,e.days).filter(({year:m})=>m>=s&&m<=a)}}function Yb(t,e){const{station:n,days:s,from:a,to:o,meanMicrogramsPerM3:r,highest:i,lowest:l,annualMeans:c}=t,h=`${a===o?a:`${a}–${o}`}${e&&e.year>=a&&e.year<=o?`, ${e.year} to ${gt(e.through)}`:""}`,d="cell"in t&&t.cell?` In ${Vo(t.cell)}.`:"",u=i&&l?`; highest in ${Vo(i)}, lowest in ${Vo(l)}`:"",m=c.filter(({soFarThrough:g})=>!g).at(-1),f=c.find(({soFarThrough:g})=>g),p=`${m?` ${m.year}: ${m.meanMicrogramsPerM3} µg/m³.`:""}${f?` ${f.year} so far, to ${gt(f.soFarThrough)}: ${f.meanMicrogramsPerM3} µg/m³.`:""}`;return`${n.name}, ${s}, ${h}: ${r??"nothing measured"}${r===null?"":" µg/m³ on average"}${u}.${d}${p}`}const Jb={name:"no2",description:"Hourly NO2 at eleven measuring points of the Generalitat de Catalunya, from 1991, added up by hour of the day and month of the year: for a station, the mean of the years and days asked for, hour by month, where it is highest and lowest, and the mean of every year, the year still running so far; for all, the stations side by side. The EU's annual limit is 40 µg/m³; the WHO's guideline, since 2021, is 10.",inputSchema:{type:"object",properties:{station:{type:"string",enum:[...be.map(({code:t})=>t),"all"],default:be[0]?.code,description:`${be.map(({code:t,name:e,kind:n})=>`${t} ${e}, ${n}`).join("; ")}; or all of them`},days:{type:"string",enum:["all","workdays","weekends"],default:"all",description:"every day, Monday to Friday, or Saturdays and Sundays"},from:{type:"integer",description:"the first year; the station's first when left out"},to:{type:"integer",description:"the last year; the station's last, the year still running among them, when left out"},month:{type:"integer",minimum:1,maximum:12,description:"one month of the table, January being 1"},hour:{type:"integer",minimum:1,maximum:24,description:"one hour of the table, numbered 1 to 24 as the network numbers them, without saying by which clock"}},required:[],additionalProperties:!1},readOnly:!0,shows:!0,async answer(t,{site:e,read:n}){const s=Wb(t);if("refused"in s)return s;const a=JSON.parse(await n("/data/no2/index.json")),o=await zb(n),r=await Gb(s.codes,n,o);if(r.length===0)return{refused:"the measurements did not arrive; ask again"};const i=yo(e,jh)?.route,l={source:a.attribution,refreshed:o&&r.some(m=>m.soFar)?o.refreshed:a.refreshed,...i!==void 0&&{route:i}};if(s.codes.length===1){const[m]=r,f=Ub(m,s);return{summary:Yb(f,m.soFar),data:f,...l,show:{app:jh,values:{station:m.code,from:f.from,to:f.to,days:s.days}}}}const c=r.map(m=>{const f=Im(m,s.days);return{station:m,means:f,finished:f.filter(({soFarThrough:p})=>!p)}}),h=Math.max(...c.flatMap(({finished:m})=>m.map(({year:f})=>f))),d=c.map(({station:m,means:f,finished:p})=>({code:m.code,name:m.name,kind:m.kind,area:m.area,year:h,meanMicrogramsPerM3:p.find(g=>g.year===h)?.meanMicrogramsPerM3??null,soFar:f.find(({soFarThrough:g})=>g)??null})).sort((m,f)=>(f.meanMicrogramsPerM3??-1)-(m.meanMicrogramsPerM3??-1)),u=d.map(({name:m,meanMicrogramsPerM3:f})=>`${m} ${f===null?"not measured":`${f} µg/m³`}`).join("; ");return{summary:`The mean of ${h}, ${fi[s.days]}: ${u}.`,data:{days:fi[s.days],stations:d},...l}}},Kb=t=>{const e=`${be[0]?.code}.json`,n=Nt(t,"/data/no2/running.json"),s=wt(JSON.parse(t(`/data/no2/${e}`)),n,e),a=JSON.parse(t("/data/no2/index.json"));return Am(s,os(s))+go(a,n)},Vb={name:"air-quality",apps:{no2:Sb},stills:{no2:Kb},sources:[Rb],tools:[Jb],nodes:Nb},Xb={TM:/href="(https:\/\/[^"]+\/Barcelona_TM_m_[^"/]+\.txt)"/,PPT:/href="(https:\/\/[^"]+\/Barcelona_PPT_m_[^"/]+\.txt)"/},Zb={TM:"temperatures",PPT:"rain"};function Qb(t,e){const n=Xb[e].exec(t)?.[1];if(!n)throw new Error(`the Meteocat's page no longer links to the series of ${Zb[e]}`);return n}const e0=-99;function t0(t){const e=t.split(/\r?\n/),n=e.findIndex(a=>a.startsWith("ANY	"));if(n<0)throw new Error("the answer is not the series: it names no columns");const s=new Map;for(const a of e.slice(n+1)){if(a.trim()==="")continue;const[o,...r]=a.trim().split("	"),i=Number(o);if(!Number.isInteger(i))throw new Error(`the series has a row that is not a year: ${o}`);if(r.length!==12)throw new Error(`${i} has ${r.length} months, not 12`);if(s.has(i))throw new Error(`the series has ${i} twice`);s.set(i,r.map(l=>{const c=Number(l);return Number.isFinite(c)&&c>e0?c:null}))}return s}const Lh="https://www.meteo.cat/wpweb/climatologia/dades-i-productes-climatics/serie-climatica-de-barcelona-des-de-1780/";function Cm({name:t,file:e,kept:n,firstYear:s,measures:a,attribution:o}){return{name:t,directory:`public/data/${t}`,firstYear:s,answers:"text",files:[n],about:{measures:a,series:"Barcelona, placed by the Meteocat at the Observatori Fabra: 41.41864 N, 2.12379 E, 411 m",attribution:o,dataset:Lh},requestsFor:()=>[Lh],follow:r=>Qb(r,e),withYear(r,i,l){const c=t0(String(l[0])).get(i);if(!c)throw new Error(`the series does not reach ${i} yet`);return{[n]:{years:{...r[n]?.years,[i]:c}}}}}}const n0=Cm({name:"barcelona-rain",file:"PPT",kept:"rain.json",firstYear:1786,measures:"the rain of every month, since 1786",attribution:"Servei Meteorològic de Catalunya: the series of rain of Barcelona since 1786 (Prohom, Barriendos and Sanchez-Lorenzo, 2015)."}),s0=Cm({name:"barcelona-series",file:"TM",kept:"temperature.json",firstYear:1780,measures:"the mean temperature of every month, since 1780",attribution:"Servei Meteorològic de Catalunya: the climate series of Barcelona since 1780 (Prohom, Barriendos, Aguilar and Ripoll, 2012)."}),Ph={temperature:"/data/barcelona-series/temperature.json",rain:"/data/barcelona-rain/rain.json"};function Za(t,e){const n=JSON.parse(t(Ph[e])),s=JSON.parse(t(Ph[e].replace(/[^/]+$/,"index.json")));return{series:n,credit:{said:s.attribution,refreshed:s.refreshed}}}const a0={name:"barcelona-months",title:"Barcelona since 1780, by month",role:"source",shelf:"Barcelona",summary:"Barcelona month by month, from the Meteocat's long series: the mean temperature since 1780 and the rain since 1786, each month in its season.",inputs:[],outputs:[{name:"table",label:"table",type:"table"}],run:(t,{read:e})=>{const n=Za(e,"temperature"),s=Za(e,"rain"),o=[...new Set([...Object.keys(n.series.years),...Object.keys(s.series.years)])].map(Number).sort((i,l)=>i-l).flatMap(i=>Array.from({length:12},(l,c)=>{const h=n.series.years[i]?.[c]??null,d=s.series.years[i]?.[c]??null;return h===null&&d===null?[]:[{year:i,month:c+1,season:Es(c+1),mean:h,rain:d}]}).flat());return{outputs:{table:{columns:[{name:"year",kind:"number",key:!0},{name:"month",kind:"number",key:!0},{name:"season",kind:"text",key:!0,about:"winter is December to February, as meteorologists count it",order:As},{name:"mean",kind:"number",unit:"°C",about:"the month's mean temperature, since 1780"},{name:"rain",kind:"number",unit:"mm",about:"the month's rain, since 1786"}],rows:o,credits:[n.credit,s.credit]}}}}},o0=t=>Math.round(t*10)/10,r0={name:"barcelona-rain",title:"Barcelona's rain since 1786",role:"source",shelf:"Barcelona",summary:"Barcelona's rain year by year since 1786, from the Meteocat's long series: the total of each year's twelve months.",inputs:[],outputs:[{name:"table",label:"table",type:"table"}],run:(t,{read:e})=>{const{series:n,credit:s}=Za(e,"rain"),a=Object.entries(n.years).map(([r,i])=>{const l=i.filter(h=>h!==null),c=l.length===12;return{year:Number(r),rain:c?o0(l.reduce((h,d)=>h+d,0)):null,whole:c?"yes":"no"}});return{outputs:{table:{columns:[{name:"year",kind:"number",key:!0},{name:"rain",kind:"number",unit:"mm",about:"the rain of the year's twelve months; none for a year that misses a month"},{name:"whole",kind:"text",about:"yes when every month of the year has its rain"}],rows:a,credits:[s]}}}}},i0=t=>Math.round(t*100)/100,l0={name:"barcelona-years",title:"Barcelona since 1780",role:"source",shelf:"Barcelona",summary:"Barcelona's mean temperature year by year since 1780, from the Meteocat's long series: the mean of each year's twelve months.",inputs:[],outputs:[{name:"table",label:"table",type:"table"}],run:(t,{read:e})=>{const{series:n,credit:s}=Za(e,"temperature"),a=Object.entries(n.years).map(([r,i])=>{const l=i.filter(h=>h!==null),c=l.length===12;return{year:Number(r),mean:c?i0(l.reduce((h,d)=>h+d,0)/12):null,whole:c?"yes":"no"}});return{outputs:{table:{columns:[{name:"year",kind:"number",key:!0},{name:"mean",kind:"number",unit:"°C",about:"the mean of the year's twelve monthly means; none for a year that misses a month"},{name:"whole",kind:"text",about:"yes when every month of the year has its mean"}],rows:a,credits:[s]}}}}},h0=[l0,r0,a0],c0={name:"barcelona-series",sources:[s0,n0],nodes:h0},d0=9,Fh=8,Ie={days:5,hoursADay:Fh,dayNames:["Mon","Tue","Wed","Thu","Fri"],hourNames:Array.from({length:Fh},(t,e)=>`${d0+e}:00`)},Hn=t=>Math.max(0,Math.min(100,t));function Bh(t){const{focus:e,fatigue:n,featureSize:s,weeks:a,calendar:o,meetingTypes:r}=t,i=[];let l=0,c=0;for(let h=0;h<a;h+=1)for(let d=0;d<Ie.days;d+=1){let u=0,m=0;for(let f=0;f<Ie.hoursADay;f+=1){const p=r[o[`${d}-${f}`]??""];if(p){u=Hn(u+p.focus),m=Hn(m+p.fatigue),i.push({week:h,day:d,hour:f,inMeeting:!0,hourFocus:u,hourFatigue:m,hourProductivity:0,accumulatedProductivity:l,completedFeatures:c,featureCompleted:!1});continue}u=Hn(u+e),m=Hn(m+n);const g=Hn(u-m),w=s-l,b=g>w,v=b?w:g;b?(c+=1,l=0):l+=v,i.push({week:h,day:d,hour:f,inMeeting:!1,hourFocus:u,hourFatigue:m,hourProductivity:v,accumulatedProductivity:l,completedFeatures:c,featureCompleted:b}),b&&(u=0)}}return i}function ta(){return Array.from({length:Ie.hoursADay},()=>new Array(Ie.days).fill(0))}function na(t,{hour:e,day:n},s){const a=t[e];a&&(a[n]=(a[n]??0)+s)}function Rh(t,{featureSize:e,weeks:n}){const s=t[t.length-1],a=s?.completedFeatures??0,o=s?.accumulatedProductivity??0,r=a+Math.round(10*o/e)/10,i=a*e+o,l=Array.from({length:Ie.days},()=>({productivity:0,features:0,meetings:0})),c={focus:ta(),fatigue:ta(),productivity:ta(),features:ta()};for(const d of t){const u=l[d.day];u.productivity+=d.hourProductivity,d.featureCompleted&&(u.features+=1),d.inMeeting&&(u.meetings+=1),na(c.focus,d,d.hourFocus),na(c.fatigue,d,d.hourFatigue),na(c.productivity,d,d.hourProductivity),d.featureCompleted&&na(c.features,d,1)}const h=d=>d.map(u=>u.map(m=>n>0?m/n:0));return{totalFeatures:r,totalProductivity:i,averageFeaturesPerWeek:n>0?r/n:0,averageProductivityPerWeek:n>0?i/n:0,days:l,hours:{focus:h(c.focus),fatigue:h(c.fatigue),productivity:h(c.productivity),features:c.features}}}const rl={width:480,height:240,pad:{top:10,right:10,bottom:34,left:36}},{width:Dh,height:Xo,pad:De}=rl;function Nm(t,e,n,s){const a=Dh-De.left-De.right,o=Xo-De.top-De.bottom,r=c=>De.top+o-(t>0?c/t*o:0),i=s.map(c=>`<line class="grid" x1="${De.left}" x2="${Dh-De.right}" y1="${r(c)}" y2="${r(c)}"/><text x="${De.left-4}" y="${r(c)+3}" text-anchor="end">${c}</text>`).join(""),l=(n>1?[1,Math.ceil(n/2),n]:[]).filter((c,h,d)=>d.indexOf(c)===h).map(c=>`<text x="${De.left+(c-1)/Math.max(1,n-1)*a}" y="${Xo-De.bottom+14}" text-anchor="middle">${c}</text>`).join("");return`${i}${l}<text x="${De.left+a/2}" y="${Xo-6}" text-anchor="middle">${e.x}</text><text transform="translate(9 ${De.top+o/2}) rotate(-90)" text-anchor="middle">${e.y}</text>`}const{width:Wh,height:qn,pad:je}=rl;function jm(t,e,n){const s=Math.max(...t.map(f=>f.values.length),1),a=Math.max(1,...t.flatMap(f=>f.values)),o=Wh-je.left-je.right,r=qn-je.top-je.bottom,i=o/s,l=i*.7/t.length,c=f=>je.top+r-f/a*r,h=t.map((f,p)=>f.values.map((g,w)=>{const b=je.left+w*i+i*.15+p*l;return`<rect class="${f.className}" x="${b.toFixed(1)}" y="${c(g).toFixed(1)}" width="${l.toFixed(1)}" height="${(je.top+r-c(g)).toFixed(1)}"><title>${f.name}: ${Math.round(g*10)/10}</title></rect>`}).join("")).join(""),d=(n??[]).map((f,p)=>`<text x="${je.left+p*i+i/2}" y="${qn-je.bottom+14}" text-anchor="middle">${f}</text>`).join(""),u=t.map((f,p)=>`<rect class="${f.className}" x="${je.left+p*90}" y="${qn-je.bottom+20}" width="10" height="3"/><text x="${je.left+p*90+14}" y="${qn-je.bottom+24}">${f.name}</text>`).join(""),m=Nm(a,e,n?0:s,uo(a));return`<svg viewBox="0 0 ${Wh} ${qn}" role="img" aria-label="${e.y} by ${e.x}">${m}${h}${d}${u}</svg>`}const Hh={sizeAt(t){return t<=500?t:t<=750?500+(t-500)*2:t<1e3?1e3+(t-750)*35:1e4},positionOf(t){return t<=500?t:t<=1e3?500+(t-500)/2:t<1e4?750+(t-1e3)/35:1e3}};function sa(t,e){const n=e.flat(),s=Math.min(...n),a=Math.max(...n),o=y("div",{class:"week"},y("span"),...Ie.dayNames.map(r=>y("span",{class:"head"},r)));return e.forEach((r,i)=>{o.append(y("span",{class:"hour"},Ie.hourNames[i]??""));for(const l of r){const c=a>s?(l-s)/(a-s):0;o.append(y("span",{class:"cell",style:`--heat:${(.1+c*.9).toFixed(2)}`},String(Math.round(l))))}}),y("div",{},y("h4",{},t),o)}function u0(t){const e={focus:25,fatigue:15,featureSize:300,weeks:8},n={"🍽️ Lunch":{focus:-100,fatigue:-100},"🏃 Sprint plan":{focus:-100,fatigue:50},"😴 Boring":{focus:-50,fatigue:-25}},s={};for(let N=0;N<Ie.days;N+=1)s[`${N}-3`]="🍽️ Lunch";let a="🏃 Sprint plan",o=null;const r=y("div",{class:"figures"}),i=y("div",{class:"chart"}),l=y("div",{class:"maps"}),c=y("div",{class:"week"}),h=y("select"),d=y("input",{type:"number",min:-100,max:100}),u=y("input",{type:"number",min:-100,max:100}),m=y("input",{type:"text",placeholder:"New meeting name",size:16}),f=(N,M,F,C,L=H=>H,D=H=>H)=>{const H=y("output",{},String(e[N])),q=y("input",{type:"range",min:F,max:C,value:D(e[N]),oninput:()=>{e[N]=L(Number(q.value)),H.textContent=String(e[N]),P()}});return y("label",{},`${M}: `,H,q)},p=y("div",{class:"dials"},f("focus","Focus an hour",0,100),f("fatigue","Fatigue an hour",0,100),f("featureSize","Feature size",0,1e3,Hh.sizeAt,Hh.positionOf),f("weeks","Weeks",1,16));function g(){h.replaceChildren(...Object.keys(n).map(M=>y("option",{value:M,selected:M===a},M)));const N=n[a];d.value=String(N?.focus??0),u.value=String(N?.fatigue??0)}h.addEventListener("change",()=>{a=h.value,g()});const w=()=>{n[a]={focus:Number(d.value)||0,fatigue:Number(u.value)||0},P()};d.addEventListener("change",w),u.addEventListener("change",w);const b=()=>{const N=m.value.trim();!N||n[N]||(n[N]={focus:0,fatigue:0},a=N,m.value="",g())},v=y("div",{class:"row"},y("span",{},"Paint: "),h,y("span",{},"focus "),d,y("span",{},"fatigue "),u,m,y("button",{type:"button",onclick:b},"Add"));let k=null;const x=N=>{if(k==="add"&&!s[N])s[N]=a;else if(k==="remove"&&s[N])delete s[N];else return;P()};function T(){c.replaceChildren(y("span"),...Ie.dayNames.map(N=>y("span",{class:"head"},N))),Ie.hourNames.forEach((N,M)=>{c.append(y("span",{class:"hour"},N));for(let F=0;F<Ie.days;F+=1){const C=`${F}-${M}`,L=s[C];c.append(y("span",{class:L?"slot meeting":"slot",title:L??"free",onpointerdown:D=>{D.preventDefault(),k=s[C]?"remove":"add",x(C)},onpointerenter:()=>{k&&x(C)}},L?L.slice(0,2):""))}})}window.addEventListener("pointerup",()=>{k=null});const $=y("div",{class:"row"}),E=()=>{o={summary:Rh(Bh({...e,calendar:s,meetingTypes:n}),e),weeks:e.weeks},P()},I=()=>{o=null,P()};function P(){T();const N=Bh({...e,calendar:s,meetingTypes:n}),M=Rh(N,e),F=e.weeks*Ie.days*Ie.hoursADay;r.replaceChildren(y("div",{class:"clean"},y("strong",{},M.totalFeatures.toFixed(1)),"features finished"),y("div",{},y("strong",{},M.averageFeaturesPerWeek.toFixed(2)),"features a week"),y("div",{},y("strong",{},Math.round(M.totalProductivity/F).toString()),"productivity an hour"),y("div",{},y("strong",{},String(F)),"hours simulated")),$.replaceChildren(o?y("span",{},`Baseline: ${o.summary.averageFeaturesPerWeek.toFixed(2)} features a week over ${o.weeks} weeks; now ${M.averageFeaturesPerWeek.toFixed(2)}. `):y("span",{},"Keep this run to compare against: "),y("button",{type:"button",onclick:E},o?"Save again":"Save as baseline")),o&&$.append(y("button",{type:"button",onclick:I},"Clear")),i.innerHTML=jm([{name:"Productivity",className:"clean",values:M.days.map(C=>C.productivity/e.weeks)},{name:"Features ×100",className:"debt",values:M.days.map(C=>C.features/e.weeks*100)}],{x:"",y:"A day, on average"},Ie.dayNames),i.prepend(y("h4",{},"The shape of a week")),l.replaceChildren(sa("Focus",M.hours.focus),sa("Fatigue",M.hours.fatigue),sa("Productivity",M.hours.productivity),sa("Features finished",M.hours.features))}g(),t.append(p,v,y("div",{class:"charts"},c,i),r,$,l),P()}const m0={name:"developer-meetings",apps:{"developer-meetings":u0}},zn={exams:[.01,.01,.02,.01,.05,.2,.05,.1,.2,.3,.5,.4,.3,.2,.1,.05,.1,.3,.8,1,.4],labs:[.01,.02,.03,.04,.06,.09,.12,.17,.23,.32,.44,.48,.58,.78,.87,.89,.78,.75,.62,.45,.2]},Zo={x:{frames:1,pace:1},normal:{frames:2,pace:1},normal1:{frames:2,pace:1},normal2:{frames:2,pace:1},est:{frames:7,pace:5},zz:{frames:2,pace:5},bt:{frames:6,pace:1},http:{frames:8,pace:2},pract:{frames:5,pace:1},no:{frames:4,pace:3},bar0:{frames:6,pace:1},amig:{frames:4,pace:3},suplica:{frames:2,pace:3}};class Lm{static everyImage=Object.entries(Zo).flatMap(([e,{frames:n}])=>Array.from({length:n},(s,a)=>`${e}${a}`));series="x";frame=0;wait=0;after=null;shaking=-1;get image(){return`${this.series}${this.frame}`}play(e){if(this.shaking>=0){this.after=e;return}e!==this.series&&(this.wait=0),this.show(e)}flash(e,n){this.shaking<0&&(this.after=this.series),this.shaking=n,this.show(e)}stop(){this.shaking=-1,this.after=null,this.series="x",this.frame=0}beat(){if(this.shaking===0&&this.after&&this.show(this.after),this.shaking>=0&&(this.shaking-=1),this.wait>0&&(this.wait-=1),this.wait>0)return;const{frames:e,pace:n}=Zo[this.series];this.frame=(this.frame+1)%e,this.wait=n}show(e){this.series=e,this.frame%=Zo[e].frames}}const Pe=3,zt=16,f0=25,bt=20,qh=22,Qo=200,er=100,tr=100,zh=30,Gh=-10,p0=.05,g0=.3,_h=10/Pe,Uh={superior:40,tecnica:25},w0={step:0,hour:0,day:0,term:1,doing:"idle",boredom:0,stress:0,labHabit:10,studyHabit:10,chatHabit:10,barHabit:10,friends:10,sleep:0,terminal:0,exams:Array(10).fill(0),labs:Array(10).fill(0),enrolled:4,passed:0,left:9,selection:!0,alfas:Array(6).fill(1),asks:null,suggested:0,ended:null,said:[]},y0=`Sorry, but you no longer belong to this faculty. :(



Normal.`,b0=`Hey, what are you playing at????
Have you never had a pet??!!!??
Thanks to you the poor thing nearly died of
boredom in this faculty!!!! Let's see if
we give it a little more attention,
and the excuse that it gets bored
because there are no girls at the FIB won't do!
(because there are, and some of them are really
pretty, and this is not flattery, boti boti boti).
So now you know, this is all
YOUR FAULT (a pet gets a little
attention, doesn't it?)`,v0=`Don't you know that stress is really bad
for your health? Your Fibergochi has had to
leave the faculty, be more careful next time!
See if you can take its mind off things a little,
make new and interesting friends... or not so much...`;class pi{constructor(e,n={}){this.random=e;const s={...w0,...n};this.s={...s,exams:[...s.exams],labs:[...s.labs],alfas:[...s.alfas],said:[...s.said]},this.s.ended===null&&this.show(this.s.doing)}random;s;sprite=new Lm;beats=0;get state(){return{...this.s,exams:[...this.s.exams],labs:[...this.s.labs],alfas:[...this.s.alfas],said:[...this.s.said]}}get picture(){return this.sprite.image}get clock(){const e=this.s.step+this.s.hour*Pe,n=e*30%60;return`${this.s.day+1}, ${Math.floor(e/(Pe*zt)*24)}:${n<10?"0":""}${n}h (${this.s.term})`}get examsPending(){return this.studyLeft>0}get labsPending(){return this.labLeft>0}get studyLeft(){return this.taken(this.s.exams).reduce((e,n)=>e+Math.max(n,0),0)}get labLeft(){return this.taken(this.s.labs).reduce((e,n)=>e+Math.max(n,0),0)}get hasTerminal(){return this.s.terminal>0}get lampsLit(){return this.s.day<bt||this.beats%3===1}get enrolment(){return{most:Math.min(10,this.s.left),suggested:this.s.suggested}}get alive(){return this.s.ended===null}get waiting(){return this.s.said.length>0||this.s.asks!==null}step(){!this.alive||this.waiting||(this.keepHabits(),this.studyOrWork(),this.holdTerminal(),this.browseOn(),this.getBored(),this.calmDown(),this.alive&&(this.searchTerminal(),this.followHabits(),this.stayAtBar(),this.s.step+=1,this.s.step>=Pe&&(this.s.step=0,this.nextHour())))}animate(){!this.alive||this.waiting||(this.beats+=1,this.sprite.beat())}studyOrSleep(){this.alive&&(this.s.day<=bt?this.set(this.random()<.5?"studying":"asleep"):this.sprite.flash("no",24))}browse(){this.alive&&(this.s.terminal?this.set("browsing"):this.sprite.flash("no",14))}goToBar(){this.alive&&this.set("bar")}makeFriends(){this.alive&&this.set("friends")}lookForTerminal(){this.alive&&(this.s.terminal<=0?this.set("looking"):this.sprite.flash("no",10))}beg(){if(!this.alive)return;const{exams:e,labs:n}=this.s,s=r=>e[r]+n[r],a=this.taken(e).map((r,i)=>i).filter(r=>s(r)>0);if(this.s.day<bt||a.length===0)return this.sprite.flash("no",10);const o=a.reduce((r,i)=>s(i)<s(r)?i:r);this.sprite.flash("suplica",20),this.random()<g0&&(e[o]-=this.random()*_h),this.s.stress+=_h*this.random()}alfa(){if(!this.alive)return;const{term:e,left:n,selection:s,alfas:a,enrolled:o,exams:r,labs:i,day:l,passed:c}=this.s;let h=`Score: this is term ${e} you have been at the FIB.

`;if(s)h+=`You are doing the Selection Phase.
You have ${n} credits left to finish it.

`;else{h+=`You are in the middle of the degree, and have ${n} credits left to finish.

`;const d=a.filter(m=>m<1).length,u=a.filter(m=>m<=.5).length;d>0?(h+=`Of your last six alfa parameters at most, you have:
 - ${d} notable.
`,u>0&&(h+=` - of these, ${u} dangerous.
`),h+=`
`,a.forEach((m,f)=>{m<1&&(h+=`The alfa of ${a.length-f} terms ago:	${Math.round(m*100)/100}.
`)}),h+=`
`):h+=`You have an impeccable record. (swot)

`}if(l<=qh){const d=[0,0,0,0,0];for(let m=0;m<o;m+=1){const f=r[m]+i[m];d[f<=0?0:f<=2*Pe?1:f<=5*Pe?2:f<=8*Pe?3:4]+=1}const u=["subjects going well","that will go well with a little effort","subjects you should get down to","subjects you find hard","subjects you had better pray for"];d.forEach((m,f)=>{m>0&&(h+=`You have ${m} ${u[f]}.
`)}),h+=`You are enrolled in ${o} subjects in all.`}else h+=`Of ${o}, ${c} are passed.`;this.s.said.push(h)}dismiss(){this.s.said.shift()}enrol(e){return this.s.asks!=="enrol"||!Number.isInteger(e)||e<1||e>this.enrolment.most?!1:(this.s.enrolled=e,this.s.asks=null,!0)}choose(e){this.s.asks==="degree"&&(this.s.left=Uh[e],this.askEnrolment())}keepHabits(){const{doing:e}=this.s;e==="lab"?this.s.labHabit+=1:e==="studying"?this.s.studyHabit+=1:e==="browsing"?this.s.chatHabit+=1:e==="friends"?this.s.friends+=1:e==="bar"&&(this.s.barHabit+=1,this.s.friends+=.4),this.s.friends=Math.min(this.s.friends,tr)}studyOrWork(){if(this.s.doing==="lab"){if(!this.labsPending)return this.set("idle");const e=this.easiest(this.s.labs);100-this.s.exams[e]>this.random()*100&&(this.s.labs[e]-=1)}else if(this.s.doing==="studying"){if(!this.examsPending)return this.set("idle");this.s.exams[this.easiest(this.s.exams)]-=1}}easiest(e){const{exams:n,labs:s}=this.s;let a=this.taken(e).findIndex(r=>r>0),o=n[a]+s[a]+a;for(let r=a+1;r<this.s.enrolled;r+=1){const i=n[r]+s[r];o>i&&e[r]>0&&(a=r,o=i+r)}return a}holdTerminal(){if(this.s.day>bt||this.s.terminal<=0){this.s.terminal=0;return}this.s.doing==="idle"&&this.labsPending&&this.set("lab"),this.s.doing==="lab"?this.s.terminal=Math.round(this.s.terminal+this.random()):(this.s.doing!=="browsing"||this.random()<=zn.labs[this.s.day])&&(this.s.terminal-=1),this.s.terminal=Math.max(this.s.terminal,0)}browseOn(){this.s.doing==="browsing"&&(this.s.boredom+=Math.round(.5*this.random()),this.s.terminal<=0&&this.set("idle"))}getBored(){const{doing:e}=this.s;if(e==="idle"?(this.s.boredom+=1,this.s.boredom%10===0&&this.set("idle")):e==="studying"?this.s.boredom+=.1:e==="lab"?this.s.boredom+=this.random()/2:e==="asleep"?this.s.boredom-=1:e==="bar"&&(this.s.boredom-=this.random()),this.s.boredom>Qo)return this.end("bad",b0);this.s.boredom=Math.max(this.s.boredom,-Qo/2)}calmDown(){this.s.doing==="bar"&&(this.s.stress-=1),this.s.stress=Math.max(this.s.stress,0),this.s.stress>er&&this.end("bad",v0)}searchTerminal(){const{doing:e,day:n}=this.s;if(e==="looking"&&n<=bt&&this.s.terminal<=0){this.s.stress+=1;const s=(.5+zn.exams[n])*(1-zn.labs[n]),a=this.random();if(a<=s){const o=(a<=s/2?4:2)*(Pe+1);this.s.terminal=Math.round(o*this.random()),this.set("idle")}}else e==="looking"&&this.set("idle");n>bt&&(this.s.terminal=0)}followHabits(){const{doing:e,hour:n}=this.s,s=this.s.labHabit/this.s.chatHabit/2,a=this.s.chatHabit/this.s.labHabit/2,o=this.s.studyHabit/this.s.barHabit/2,r=this.labsPending,i=l=>this.random()<l;if(this.s.terminal>0)if(e==="lab")s<=.5?i(.5-s)&&this.set("browsing"):r||this.set(this.random()>(.5-a)*2?"browsing":"idle");else if(e==="browsing")if(r){const[l,c]=this.s.terminal<Pe?[2,1]:[1,2];(a<=.5?i((.5-a)*l):this.random()>(.5-s)*c)&&this.set("lab")}else a<.5&&this.random()*.4>a&&this.set("idle");else(e==="idle"||e==="studying")&&(this.s.friends>tr/2&&i(.5-o)&&this.set("bar"),a<=.5&&i(.5-a)&&this.set("browsing"),s<=.5&&i(.5-s)&&r&&this.set("lab"));else if(e==="studying"&&o<=.5){const l=n<zt/4?Pe:n>3*zt/4?Pe/2:1;this.random()*l<.5-o&&this.set("bar")}}stayAtBar(){this.s.doing==="bar"&&this.s.friends/tr<this.random()/2&&this.set("idle")}nextHour(){if(this.getSleepy(),this.s.doing==="lab"&&(this.s.boredom+=Math.round(4*this.random())),this.classInTheRoom(),this.s.hour<zt-1){this.s.hour+=1;return}this.s.hour=0,this.nextDay()}getSleepy(){const e=this.s.hour<zt*3/4;this.s.doing!=="asleep"?(e?this.s.sleep+=1:this.s.doing==="idle"&&this.s.sleep>5?this.set("asleep"):this.s.sleep+=2+(this.s.terminal>0?1:0),this.s.sleep>(this.s.terminal>0?zh*1.25:zh)&&this.set("asleep")):e&&this.s.sleep<Gh/4?this.set("idle"):(this.s.sleep-=2,this.s.sleep<Gh&&this.set("idle"))}classInTheRoom(){const{hour:e}=this.s;e>=zt/3&&e<=2*zt/3&&this.random()<p0&&(this.s.terminal=0)}nextDay(){const{day:e}=this.s;if(this.fadeHabits(),e<bt?this.bringWork():e===qh&&this.mark(),e<f0-1){this.s.day+=1;return}this.s.day=0,this.nextTerm()}fadeHabits(){const e=n=>Math.max(1,Math.round(n*.9));this.s.labHabit=e(this.s.labHabit),this.s.studyHabit=e(this.s.studyHabit),this.s.barHabit=e(this.s.barHabit),this.s.chatHabit=e(this.s.chatHabit),this.s.friends=e(this.s.friends)}bringWork(){const e=this.s.day+5;if(this.s.day===0)for(let n=e;n>=0;n-=1)this.bringWorkFor(n);else e<bt&&this.bringWorkFor(e)}bringWorkFor(e){for(let n=0;n<this.s.enrolled;n+=1){const s=Pe*((n+1)/2)+1;this.random()<=zn.labs[e]&&(this.s.labs[n]+=Math.round(s*this.random())),this.random()<=zn.exams[e]&&(this.s.exams[n]+=Math.round(s*this.random()))}}mark(){for(let e=0;e<this.s.enrolled;e+=1)this.s.exams[e]+this.s.labs[e]<Pe&&(this.s.passed+=1);this.s.alfas=[...this.s.alfas.slice(1),this.s.alfas[5]],this.s.exams.fill(0),this.s.labs.fill(0)}nextTerm(){const{enrolled:e,passed:n,selection:s,term:a}=this.s;if(this.s.alfas[5]=s?1:e?n/e:0,this.s.alfas.filter(o=>o<.5).length>3)return this.end("bad","You have 4 Alfa parameters below 0.5, bye, bye.");if(this.s.left-=n,this.s.passed=0,this.s.term+=1,this.s.left<=0){if(!s)return this.end("good",`Very Good!
You did it!!!!!!!
Your Fibergochi has finished the degree!!!!!
`,`ERROR 315: in module KERNEL386.EXE,
page 0137:0A285F43.
An UNFORESEEN situation has occurred,
we are very sorry, but we thought that
nobody would ever get here, where no
other man has gone before!.`);this.s.selection=!1,this.s.said.push("You have SUCCESSFULLY finished the SELECTION PHASE!!!!!"),this.s.asks="degree";return}if(s&&a===2&&this.s.left>8)return this.end("bad","BACARRA!!!!");if(s&&a>3){if(this.s.left>2)return this.end("bad","You have not got through the Selection Phase.");this.s.said.push(`You have not passed everything, but it is not serious.
YOU HAVE GOT THROUGH THE SELECTION PHASE, but... They will not throw you out, but you have to go to
the Técnica (or rather, they make you).`),this.s.left=Uh.tecnica,this.s.selection=!1}this.askEnrolment()}askEnrolment(){this.s.asks="enrol",this.s.suggested=Math.min(Math.round(this.random()*4)+3,this.s.left)}taken(e){return e.slice(0,this.s.enrolled)}set(e){this.s.doing=e,this.show(e)}show(e){if(e==="lab")this.sprite.play("pract");else if(e==="studying")this.sprite.play("est");else if(e==="asleep")this.sprite.play("zz");else if(e==="looking")this.sprite.play("bt");else if(e==="friends")this.sprite.play("amig");else if(e==="browsing")this.sprite.play("http");else if(e==="bar")this.sprite.play("bar0");else{const n=this.s.boredom+this.s.stress,s=Qo+er;n<s/3?this.sprite.play("normal"):n<s/1.5?this.sprite.play("normal1"):this.sprite.play("normal2"),this.s.stress>er*2/3&&this.sprite.play("normal2")}}end(e,...n){this.s.said.push(...n),e==="bad"&&this.s.said.push(y0),this.s.ended=e,this.s.asks=null,this.sprite.stop()}}const k0=["step","hour","day","term","boredom","stress","labHabit","studyHabit","chatHabit","barHabit","friends","sleep","terminal","enrolled","passed","left","suggested"],$0=["idle","asleep","studying","browsing","looking","lab","bar","friends"],nr=(t,e)=>Array.isArray(t)&&t.length===e&&t.every(n=>Number.isFinite(n));function x0(t){let e;try{e=JSON.parse(t??"null")}catch{return null}return typeof e!="object"||e===null||Array.isArray(e)?null:k0.every(s=>Number.isFinite(e[s]))&&$0.includes(e.doing)&&nr(e.exams,10)&&nr(e.labs,10)&&nr(e.alfas,6)&&typeof e.selection=="boolean"&&[null,"enrol","degree"].includes(e.asks)&&[null,"good","bad"].includes(e.ended)&&Array.isArray(e.said)&&e.said.every(s=>typeof s=="string")?e:null}const T0={x:"A cross: there is no Fibergochi.",normal:"The Fibergochi, standing about.",normal1:"The Fibergochi, standing about, getting bored.",normal2:"The Fibergochi, bored stiff.",est:"The Fibergochi at a desk, studying.",zz:"The Fibergochi, asleep.",bt:"A room full of terminals, all taken, and the Fibergochi looking for a free one.",http:"A terminal, and the Fibergochi browsing: http.",pract:"The Fibergochi at a terminal, doing a lab.",no:"The Fibergochi, shaking its head.",bar0:"The Fibergochi at the bar with its friends, drinks on the table.",amig:"The Fibergochi with a group of friends.",suplica:"The Fibergochi on the floor, begging."},S0=[[["study","estudio","Study/Sleep","to study or to sleep."]],[["http","http","http","to have a good time at a terminal (if you have one)."],["alfa","alfa","alfa","see the score."],["bar","bar","Bar","go to the bar, have a drink or play mus."]],"screen",[["friends","amigos","Friends","to make new friends."],["terminal","bt","Find terminal","look for a terminal to do labs, or not."],["beg","suplica","Beg","to try to get more passes."]]],M0={slow:"slow",normal:"normal",fast:"fast"};function Yh(t,[e,n,s,a]){if(t<=0)return e;if(t<3)return`${n}, under an hour`;const o=Math.round(t/3);return`${t<15?s:a}, about ${o} ${o===1?"hour":"hours"}`}const ut=(t,e,{title:n="",disabled:s=!1}={})=>`<button type="button" data-do="${t}"${n?` title="${S(n)}"`:""}${s?" disabled":""}>${e}</button>`;function Pm(t,{running:e,confirmingNew:n,pace:s,picked:a=null}){const o=!t.alive||t.waiting||n,r=f=>f&&t.lampsLit?"on":"off",i=[["exam",r(t.examsPending),Yh(t.studyLeft,["nothing to study","a little to study","something to study","a lot to study"])],["lab",r(t.labsPending),Yh(t.labLeft,["no lab to do","a little lab work","some lab work","a lot of lab work"])],["terminal",t.hasTerminal?"on":"off",t.hasTerminal?"a terminal":t.labsPending?"no terminal, and labs need one":"no terminal"]],l=i.map(([f,p,g])=>`<li><button type="button" class="lamp ${p}" data-do="lamp-${f}" data-lamp="${f}" title="${f}: ${g}">${f}</button></li>`).join(""),c=i.map(([f,p,g])=>`<li class="${p}${f===a?" picked":""}" data-lamp="${f}"><b>${f}</b> ${g}</li>`).join(""),h=t.picture,d=T0[h.replace(/\d$/,"")]??"",u=`<div class="screen"><ul class="lamps" data-show="lamps">${l}</ul><img data-show="picture" src="/fibergochi/${h}.gif" alt="${d}" width="200" height="160"></div>`;return`<div class="fibergochi"><div class="egg"><p class="by"><span>by</span> Night</p>${S0.map(f=>f==="screen"?u:`<div class="keys">${f.map(([p,g,w,b])=>{const[v,k]=g==="alfa"?[15,11]:[22,21];return ut(p,`<img src="/fibergochi/keys/${g}.gif" alt="${w}" width="${v*2}" height="${k*2}">`,{title:`${w}: ${b}`,disabled:o})}).join("")}</div>`).join("")}</div><div class="panel"><p class="time"><output data-show="clock">${t.clock}</output> ${ut("pause",e?"pause":"go on")} ${ut("speed",`speed: ${M0[s]}`,{title:"Change the speed of time."})} ${ut("new","new")}</p><ul class="legend" data-show="legend">${c}</ul>${A0(t,n)}</div></div>`}function A0(t,e){const{said:n,asks:s}=t.state,a=(o,...r)=>`<div class="dialog" role="alertdialog"><p>${S(o).replaceAll(`
`,"<br>")}</p><p>${r.join(" ")}</p></div>`;if(e)return a("Are you sure you want a new Fibergochi?",ut("new-yes","OK"),ut("new-no","Cancel"));if(n.length>0)return a(n[0],ut("ok","OK"));if(s==="degree")return a("Do you want to do the Superior?",ut("superior","OK"),ut("tecnica","Cancel"));if(s==="enrol"){const{most:o,suggested:r}=t.enrolment;return`<form class="dialog" data-do="enrol"><label>How many credits do you want to enrol in? [1..${o}] <input type="number" name="credits" min="1" max="${o}" value="${r}"></label> <button type="submit">OK</button></form>`}return""}const Jh="fibergochi:1999-03-02",sr={slow:1e3,normal:400,fast:10},E0={slow:"normal",normal:"fast",fast:"slow"},O0=100,I0=10;function C0(t){let e=new pi(Math.random,m()??{}),n=!0,s=!1,a=null,o="slow",r=0;const i=mo(t),l=document.createElement("div"),c=y("div",{hidden:!0},...Lm.everyImage.map($=>y("img",{src:`/fibergochi/${$}.gif`,alt:"",width:50,height:40}))),h=()=>Pm(e,{running:n,confirmingNew:s,pace:o,picked:a});function d(){const $=document.activeElement instanceof HTMLElement&&l.contains(document.activeElement)?document.activeElement.dataset.do:void 0;l.innerHTML=h(),$&&l.querySelector(`[data-do="${$}"]`)?.focus()}function u(){const $=document.createElement("div");$.innerHTML=h();for(const E of l.querySelectorAll("[data-show]")){const I=$.querySelector(`[data-show="${E.dataset.show}"]`);I&&(E instanceof HTMLImageElement?E.getAttribute("src")!==I.getAttribute("src")&&(E.src=I.getAttribute("src")??"",E.alt=I.getAttribute("alt")??""):E.innerHTML!==I.innerHTML&&(E.innerHTML=I.innerHTML))}}function m(){try{return x0(localStorage.getItem(Jh))}catch{return null}}function f(){try{localStorage.setItem(Jh,JSON.stringify(e.state))}catch{}}const p=()=>n&&i.onScreen()&&e.alive&&!e.waiting;let g=setTimeout(w,sr[o]);function w(){if(g=setTimeout(w,sr[o]),!!p()){if(e.step(),r+=1,e.waiting||!e.alive){f(),d();return}r%I0===0&&f(),u()}}const b=setInterval(()=>{p()&&(e.animate(),u())},O0),v={study:()=>e.studyOrSleep(),http:()=>e.browse(),alfa:()=>e.alfa(),bar:()=>e.goToBar(),friends:()=>e.makeFriends(),terminal:()=>e.lookForTerminal(),beg:()=>e.beg()},k={pause:()=>n=!n,speed:()=>{o=E0[o],clearTimeout(g),g=setTimeout(w,sr[o])},new:()=>s=!0,"new-no":()=>s=!1,"new-yes":()=>{e=new pi(Math.random),s=!1,n=!0},ok:()=>e.dismiss(),superior:()=>e.choose("superior"),tecnica:()=>e.choose("tecnica")};function x($){const E=$.target.closest("button[data-do]")?.dataset.do??"";E.startsWith("lamp-")?(a=E.slice(5),u()):v[E]?(v[E](),e.waiting?d():u()):k[E]&&(k[E](),f(),d())}function T($){$.preventDefault();const E=$.target.querySelector("input[name=credits]");E&&e.enrol(Number(E.value))&&(f(),d())}return t.addEventListener("click",x),t.addEventListener("submit",T),window.addEventListener("pagehide",f),t.replaceChildren(l,c),d(),()=>{clearTimeout(g),clearInterval(b),i.stop(),f(),t.removeEventListener("click",x),t.removeEventListener("submit",T),window.removeEventListener("pagehide",f)}}const N0=()=>Pm(new pi(Math.random),{running:!0,confirmingNew:!1,pace:"slow"}),j0={name:"fibergochi",apps:{fibergochi:C0},stills:{fibergochi:N0}},lt=t=>[...t.replace(/\s/g,"")].map(e=>e==="#"?1:0),Cn={A:lt(".###. #...# ##### #...# #...#"),B:lt("####. #...# ####. #...# ####."),C:lt(".#### #.... #.... #.... .####"),D:lt("####. #...# #...# #...# ####."),E:lt("##### #.... ####. #.... #####"),H:lt("#...# #...# ##### #...# #...#"),O:lt(".###. #...# #...# #...# .###."),T:lt("##### ..#.. ..#.. ..#.. ..#.."),X:lt("#...# .#.#. ..#.. .#.#. #...#")};function Os(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const L0=t=>1/(1+Math.exp(-t));class P0{weights;constructor(e,n){const s=Os(n);this.weights=e.slice(1).map((a,o)=>Array.from({length:a},()=>Array.from({length:e[o]+1},()=>s()-.5)))}forward(e){const n=[[...e]];for(const s of this.weights){const a=[...n[n.length-1],1];n.push(s.map(o=>L0(o.reduce((r,i,l)=>r+i*a[l],0))))}return n}answer(e){return this.forward(e).pop()}learn(e,n,s){const a=this.forward(e),o=a[a.length-1];let r=o.map((l,c)=>(l-n[c])*l*(1-l));for(let l=this.weights.length-1;l>=0;l-=1){const c=[...a[l],1],h=this.weights[l],d=a[l].map((u,m)=>{let f=0;for(let p=0;p<h.length;p+=1)f+=h[p][m]*r[p];return f*u*(1-u)});for(let u=0;u<h.length;u+=1)for(let m=0;m<c.length;m+=1)h[u][m]-=s*r[u]*c[m];r=d}let i=0;for(let l=0;l<o.length;l+=1)i+=(o[l]-n[l])**2;return i/2}}const F0=10,Kh=.5;class Fm{constructor(e,n){this.shapes=e,this.network=new P0([25,F0,e.length],n),this.noise=Os(n+1)}shapes;network;noise;rounds=0;error=0;train(e){for(let n=0;n<e;n+=1){let s=0;this.shapes.forEach(({pixels:a},o)=>{const r=this.shapes.map((l,c)=>c===o?1:0),i=Math.floor(this.noise()*a.length);s+=this.network.learn(a,r,Kh),s+=this.network.learn(a.map((l,c)=>c===i?1-l:l),r,Kh)}),this.error=s,this.rounds+=1}}read(e){const n=this.network.answer(e);return this.shapes.map(({name:s},a)=>({letter:s,score:n[a]}))}}const B0=[{name:"A",pixels:Cn.A},{name:"B",pixels:Cn.B}];function gi(t=B0){const e=new Fm(t,1);return e.train(200),e}const R0=3;function Bm(t,e,n){const s=t.trim();return s===""?"Give it a name first.":[...s].length>R0?"A name of three characters at most.":n.includes(s)?`“${s}” is already a letter it knows.`:e.some(Boolean)?null:"There is no ink on the grid to remember."}const D0=t=>Array.isArray(t)&&t.length===25&&t.every(e=>e===0||e===1);function W0(t,e=[]){let n;try{n=JSON.parse(t??"[]")}catch{return[]}if(!Array.isArray(n))return[];const s=[];for(const a of n){const{name:o,pixels:r}=a??{};typeof o!="string"||!D0(r)||Bm(o,r,[...e,...s.map(i=>i.name)])||s.push({name:o.trim(),pixels:r})}return s}function Rm(t,e){const n=e.map((i,l)=>`<button type="button" class="cell" data-at="${l}" aria-pressed="${i?"true":"false"}" aria-label="cell ${l+1}"></button>`).join(""),s=t.read(e),a=s.reduce((i,l)=>l.score>i.score?l:i),o=s.map(({letter:i,score:l})=>`<tr${i===a.letter?' class="best"':""}><th scope="row">${S(i)}</th><td class="sure"><span class="bar" style="--p:${l.toFixed(3)}"></span>${Math.round(l*100)}%</td></tr>`).join(""),r=t.rounds===0?"It has not been taught anything yet: every answer is a guess.":`It reads <b>${S(a.letter)}</b>, after ${t.rounds} rounds of lessons.`;return`<div class="letters"><div class="grid" role="group" aria-label="the drawing, five cells by five">${n}</div><div class="reading"><p>${r}</p><table class="answers"><tbody>${o}</tbody></table></div></div>`}const Vh="first-network:own",Xh=Object.entries(Cn).map(([t,e])=>({name:t,pixels:e}));function H0(t){let e=p();const n=new Set(["A","B",...e.map(({name:$})=>$)]),s=()=>[...Xh,...e];let a=gi(m()),o=[...Cn.A];const r=y("div",{onclick:$=>{const E=$.target.closest("[data-at]")?.dataset.at;E!==void 0&&(o[Number(E)]=1-o[Number(E)],d())}}),i=y("div",{class:"row"}),l=y("div",{class:"row taught"}),c=y("input",{type:"text",maxlength:3,size:4,"aria-label":"a name for the drawing"}),h=y("p",{class:"error",hidden:!0});function d(){r.innerHTML=Rm(a,o)}function u($){o=$,d()}function m(){return s().filter($=>n.has($.name))}function f(){a=gi(m()),d()}function p(){try{return W0(localStorage.getItem(Vh),Object.keys(Cn))}catch{return[]}}function g(){try{localStorage.setItem(Vh,JSON.stringify(e))}catch{}}function w(){const $=Bm(c.value,o,s().map(I=>I.name));if(h.textContent=$??"",h.hidden=$===null,$)return;const E={name:c.value.trim(),pixels:[...o]};e=[...e,E],n.add(E.name),c.value="",g(),k(),f()}function b($){e=e.filter(E=>E.name!==$),n.delete($);for(const E of Xh)n.size<2&&n.add(E.name);g(),k(),f()}const v=($,E)=>y("button",{type:"button",onclick:E},$);function k(){i.replaceChildren("Draw ",...s().map($=>v($.name,()=>u([...$.pixels]))),v("one cell wrong",()=>{const $=Math.floor(Math.random()*o.length);u(o.map((E,I)=>I===$?1-E:E))}),v("clear",()=>u(o.map(()=>0)))),l.replaceChildren("Taught: ",...s().map($=>{const E=y("input",{type:"checkbox",value:$.name,checked:n.has($.name),onchange:()=>{E.checked?n.add($.name):n.size>2?n.delete($.name):E.checked=!0,f()}}),I=e.includes($)&&y("button",{type:"button",class:"forget","aria-label":`forget ${$.name}`,onclick:()=>b($.name)},"×");return y("label",{},E,` ${$.name}`,I)}))}const x=y("div",{class:"row"},v("teach 100 more rounds",()=>{a.train(100),d()}),v("forget everything",()=>{a=new Fm(a.shapes,1),d()})),T=y("div",{class:"row own"},"Your own: draw it, name it ",c,v("remember this drawing",()=>w()),h);k(),t.replaceChildren(i,r,l,x,T),d()}const q0=()=>Rm(gi(),Cn.A),z0={name:"first-network",apps:{letters:H0},stills:{letters:q0}},G0=1.5,_0=.02,U0=.25;class Y0{constructor(e,n,s,a){this.credit=s,this.random=a,this.remaining=[...e],this.buyers=n.map(o=>({bidder:o,credit:s,won:[],error:null}))}credit;random;buyers;remaining;sold=[];turns=[];get over(){return this.remaining.length===0}get next(){return this.remaining[0]}get market(){return{lots:this.remaining,credits:Object.fromEntries(this.buyers.map(e=>[e.bidder.name,e.credit])),sales:this.sold}}demands(){const e=this.next;return Object.fromEntries(this.buyers.map(n=>[n.bidder.name,e?this.demandOf(n,e):null]))}sell(){const e=this.remaining.shift();if(!e)throw new Error("the floor is empty");const n=this.buyers.map(o=>this.demandOf(o,e)),s=Object.fromEntries(this.buyers.map((o,r)=>[o.bidder.name,n[r]===null?null:e.value/(1+n[r])])),a=this.buyers.filter(o=>(s[o.bidder.name]??0)>o.credit).map(o=>o.bidder.name);for(let o=e.value*G0;o>=e.value*U0;o-=e.value*_0){const r=(e.value-o)/o,i=this.buyers.filter((c,h)=>c.credit>=o&&r>=(n[h]??1/0));if(i.length===0)continue;const l=i[Math.min(i.length-1,Math.floor(this.random()*i.length))];return l.credit-=o,l.won.push(e),this.record({lot:e,buyer:l.bidder.name,price:o},s,a)}return this.record({lot:e,buyer:null,price:null},s,a)}standings(){return this.buyers.map(({bidder:e,credit:n,won:s,error:a})=>{const o=s.reduce((i,l)=>i+l.value,0),r=this.credit-n;return{name:e.name,credit0:this.credit,credit:n,spent:r,lots:s.length,value:o,profit:o-r,error:a}})}record(e,n,s){return this.sold.push(e),this.turns.push({sale:e,bids:n,short:s}),e}demandOf(e,n){try{const s=e.bidder.demands(n,this.market,e.bidder.name);if(typeof s!="number"||Number.isNaN(s))throw new Error(`demanded ${String(s)}, not a margin`);return e.error=null,s}catch(s){return e.error=s instanceof Error?s.message:String(s),null}}}const Zh=[["sardines",30],["anchovies",40],["squid",90],["hake",120],["sole",180],["prawns",250],["monkfish",300],["tuna",400]];function J0(t,e){return Array.from({length:t},(n,s)=>{const[a,o]=Zh[Math.floor(e()*Zh.length)];return{id:s+1,kind:a,value:Math.round(o*(.7+.6*e()))}})}const K0=60;function Dm(t,e,n){const s=Os(t),a=J0(K0,s),o=a.reduce((r,i)=>r+i.value,0);return new Y0(a,e,n*o/Math.max(1,e.length),s)}function Qh(t,e="You"){const n=new Function("lot","market","me",t);return{name:e,demands:n}}const ec=`// Return the margin you demand: (value - price) / price.
// You are told the lots still to sell, everyone's credit, and every sale so far.
// This is Vicente. Change the 0.9 first.
const fish = market.lots.reduce((sum, lot) => sum + lot.value, 0);
const money = 0.9 * Object.values(market.credits).reduce((sum, c) => sum + c, 0);
if (money <= 0) return 0.001;
return Math.max(0.001, (fish - money) / money);
`,V0=12,Xe=t=>Math.round(t).toString(),tc=t=>t===null?"—":t===1/0?"∞":`${Math.round(t*100)}%`;function Wm(t){const e=t.next,n=t.demands(),s=[...t.standings()].sort((h,d)=>d.profit-h.profit),a=Math.max(1,...s.map(h=>Math.abs(h.profit))),o=e?`<p class="lot">Next on the floor: <b>a box of ${S(e.kind)}</b>, which resells for ${Xe(e.value)}. The price starts at ${Xe(e.value*1.5)} and falls.</p>`:'<p class="lot">The floor is empty.</p>',i=`<table class="board"><thead><tr><th>buyer</th><th>asks</th><th>holds</th><th>spent</th><th>worth</th><th>credit</th><th>profit</th></tr></thead><tbody>${s.map(({name:h,lots:d,spent:u,value:m,profit:f,credit:p,error:g})=>{const w=g?`<td class="asks error" colspan="5">${S(g)}</td>`:`<td class="asks">${tc(n[h]??null)}</td>`;return`<tr${f<0?' class="loss"':""}><th scope="row">${S(h)}</th>${w}`+(g?"":`<td>${d} lot${d===1?"":"s"}</td><td>${Xe(u)}</td><td>${Xe(m)}</td><td>${Xe(p)}</td>`)+`<td class="profit"><span class="bar" style="--p:${(Math.abs(f)/a).toFixed(3)}"></span>${Xe(f)}</td></tr>`}).join("")}</tbody></table>`,l=t.turns,c=l.length?`<ol class="sales" reversed start="${l.length}">${[...l].reverse().slice(0,V0).map(({sale:{lot:h,buyer:d,price:u},bids:m,short:f})=>{const p=u===null||d===null?"<i>withdrawn</i>":`sold at <b>${Xe(u)}</b>, a margin of ${tc((h.value-u)/u)}`,g=Object.entries(m).map(([w,b])=>{if(b===null)return`${S(w)} —`;const v=w===d?`<b>${S(w)}</b>`:S(w);return f.includes(w)?`<s title="more than it had">${v} at ${Xe(b)}</s>`:`${v} at ${Xe(b)}`}).join(", ");return`<li><span class="went">${S(h.kind)}, ${Xe(h.value)}: ${p}.</span> <span class="ready">Ready to shout: ${g}.</span></li>`}).join("")}</ol>`:"";return`<div class="fish-market">${o}${i}${c}</div>`}function nc(t,e){return{name:t,demands:()=>e}}const sc=.001;function il(t,e){const n=t.lots.reduce((a,o)=>a+o.value,0),s=e*Object.values(t.credits).reduce((a,o)=>a+o,0);return s<=0?sc:Math.max(sc,(n-s)/s)}const X0=.9,Z0=3,aa=10;function Q0(t="Planner"){return{name:t,demands(e,n,s){const a=il(n,X0),o=a*(Z0-1)/aa,r=m=>a+m*o,i=m=>Math.max(0,Math.min(aa-1,Math.floor((m-a)/o))),l=new Array(aa).fill(0);for(const m of n.sales){if(m.price===null)continue;const f=i((m.lot.value-m.price)/m.price);l[f]=l[f]+m.lot.value}const c=l.reduce((m,f)=>m+f,0);if(c===0)return a;const h=n.lots.reduce((m,f)=>m+f.value,0),d=n.credits[s]??0;let u=0;for(let m=aa-1;m>=0;m-=1)if(u+=h*l[m]/c/(1+r(m)),u>=d)return r(m);return a}}}function ev(t=.9,e="Vicente"){return{name:e,demands:(n,s)=>il(s,t)}}const tv=.98,nv=1.05,sv=.95,av=t=>(t.lot.value-t.price)/t.price;function ac(t,e){const n=e.filter(a=>a.buyer===t),s=n.reduce((a,o)=>a+o.price,0);return s>0?(n.reduce((a,o)=>a+o.lot.value,0)-s)/s:0}function ov(t="Wanda"){return{name:t,demands(e,n,s){const a=il(n,tv),o=ac(s,n.sales);let r=1;for(const i of n.sales)i.buyer!==null&&(i.buyer===s?r*=nv:ac(i.buyer,n.sales)>=o&&av(i)>=a&&(r*=sv));return a*r}}}function Hm(t=.9){return[nc("Patient",1),nc("Hasty",.05),ev(t),ov(),Q0()]}const rv=250,iv=1,oc="fish-market:own",oa="fish-market:seated";function lv(t){let e=iv,n=null,s,a=null;const o=y("div"),r=y("p",{class:"error",hidden:!0}),i=y("output",{},"90%"),l=y("input",{type:"range",min:.5,max:1,step:.02,value:.9,oninput:()=>f()}),c=y("output",{},"50%"),h=y("input",{type:"range",min:.3,max:1.2,step:.05,value:.5,oninput:()=>f()}),d=y("textarea",{class:"agent",spellcheck:!1,rows:9,oninput:()=>b()}),u=y("button",{type:"button",onclick:()=>a?w():g()},"run");function m(){o.innerHTML=Wm(s)}function f(){w(),i.textContent=`${Math.round(Number(l.value)*100)}%`,c.textContent=`${Math.round(Number(h.value)*100)}%`,s=Dm(e,[...Hm(Number(l.value)),...n?[n]:[]],Number(h.value)),m()}function p(){return s.over?!1:(s.sell(),m(),!0)}function g(){u.textContent="stop",a=setInterval(()=>{p()||w()},rv)}function w(){a&&clearInterval(a),a=null,u.textContent="run"}function b(){try{localStorage.setItem(oc,d.value)}catch{}}function v(){try{n=Qh(d.value),r.hidden=!0,localStorage.setItem(oa,"yes")}catch(I){n=null,r.textContent=I instanceof Error?I.message:String(I),r.hidden=!1,localStorage.removeItem(oa)}f()}function k(){n=null,localStorage.removeItem(oa),f()}const x=y("div",{class:"dials"},y("label",{},"Vicente believes the others will spend: ",i,l),y("label",{},"Money in the room, as a share of the fish: ",c,h)),T=y("div",{class:"row"},y("button",{type:"button",onclick:()=>{p()}},"next lot"),u,y("button",{type:"button",onclick:()=>{for(w();p(););}},"whole morning"),y("button",{type:"button",onclick:()=>{e=Math.floor(Math.random()*1e9),f()}},"new morning")),$=y("div",{class:"row"},y("button",{type:"button",onclick:()=>v()},"seat it"),y("button",{type:"button",onclick:()=>k()},"stand it down")),E=y("details",{class:"own"},y("summary",{},"Seat your own agent"),d,$,r);try{d.value=localStorage.getItem(oc)??ec,localStorage.getItem(oa)&&(n=Qh(d.value))}catch{d.value=ec}return t.replaceChildren(x,T,o,E),f(),w}const hv=()=>Wm(Dm(1,Hm(),.5)),cv={name:"fish-market",apps:{"fish-market":lv},stills:{"fish-market":hv}};function dv(t,e){const n=[];for(let s=t.length-1;s>=0;s-=1)n.push(t.slice(0,s));for(let s=1;s<=e.length;s+=1)n.push(e.slice(0,s));return n}const uv=3800,mv=6500,fv=26,pv=46,gv=420;function wv(t){return[...t.childNodes].map(e=>e.nodeName==="BR"?`
`:e.textContent??"").join("")}function yv(t){const e=document.querySelector("main h1");if(!e||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return()=>{};const n={text:wv(e)};e.setAttribute("aria-label",n.text),e.classList.add("typing");const s=document.createElement("span");s.className="caret idle",s.setAttribute("aria-hidden","true");const a=(h,d)=>{const u=h.split(`
`).flatMap((m,f)=>f===0?[m]:[document.createElement("br"),m]);if(d){const m=document.createElement("a");m.href=d,m.append(...u,s),e.replaceChildren(m)}else e.replaceChildren(...u,s)};a(n.text);let o=n,r=[],i=performance.now()+uv,l=0;const c=h=>{if(l=requestAnimationFrame(c),h<i)return;if(r.length===0){const u=t(o,n);r=dv(o.text,u.text),o=u,s.classList.remove("idle")}const d=r.shift()??o.text;a(d,r.length===0?o.href:void 0),r.length===0?(s.classList.add("idle"),i=h+mv):d===""?i=h+gv:i=h+(d.length<(r[0]?.length??0)?pv:fv)};return l=requestAnimationFrame(c),()=>{cancelAnimationFrame(l),a(n.text),s.remove(),e.classList.remove("typing"),e.removeAttribute("aria-label")}}function bv(t,e){const n=[...t];for(let s=n.length-1;s>0;s-=1){const a=Math.min(s,Math.floor(e()*(s+1)));[n[s],n[a]]=[n[a],n[s]]}return n}function vv(t,e){let n=[];return s=>(n.length===0&&(n=bv(t,e),n.length>1&&n[0]===s&&n.push(n.shift())),n.shift()??s)}const kv=[{text:`More than
half a million views
on Medium.`,href:"/essays/"},{text:`One essay
every Saturday
since 2022.`,href:"/essays/"},{text:`I made
the AngularJS compiler
faster.`,href:"/open-source/angularjs/"},{text:`Two public APIs
of AngularJS
are mine.`,href:"/open-source/angularjs/"},{text:`I wrote a book
on technical debt
and its emotional cost.`,href:"/book/"},{text:`Never rewrite,
never stop delivery:
the book's one rule.`,href:"/book/"},{text:`The world above
was grown
as this page opened.`,href:"/projects/worlds/"}];let ar=null;const $v={name:"headline",arrive:t=>{if(ar?.(),ar=null,t.route!=="/")return;let e=null;ar=yv((n,s)=>(e??=vv([s,...kv],Math.random),e(n)))}};function rc(t,e="You"){const n=new Function("fish","weeks","bots","me","rounds",t);return{name:e,orders:n}}const ic=`// Return your orders for the round: one number a week, 0 to rest.
// You know the fish at the start, the weeks, who is on the lagoon (bots),
// your name (me), and every round before (rounds), but not what the others
// will do this time.
// This one rests, lets the lagoon grow, and takes one share the last week.
let grown = fish;
for (let week = 1; week < weeks; week++) grown += Math.floor(grown / 2);
const orders = new Array(weeks).fill(0);
orders[weeks - 1] = Math.floor(grown / bots.length);
return orders;
`;function qm(t){const e=t.rounds[t.rounds.length-1],n=t.scores(),s=Math.max(1,...Object.values(n)),a=[...t.names].sort((u,m)=>n[m]-n[u]).map(u=>{const m=t.errors[u];return`<tr><th scope="row">${S(u)}</th>`+(m?`<td class="error" colspan="2">${S(m)}</td>`:`<td>${e?.totals[u]??0}</td><td class="profit"><span class="bar" style="--p:${(n[u]/s).toFixed(3)}"></span>${n[u]}</td>`)+"</tr>"}).join(""),o=t.rounds.length,r=`<table class="board"><caption>${o===0?"The season has not started":`After ${o} round${o===1?"":"s"}`}</caption><thead><tr><th>bot</th><th>last round</th><th>season</th></tr></thead><tbody>${a}</tbody></table>`;if(!e)return`<div class="lagoon"><p class="lot">The lagoon has <b>${t.fish} fish</b>, and ${t.weeks} weeks ahead. Nobody has been out yet.</p>${r}</div>`;const i=e.weeks.map((u,m)=>`<th>${m+1}</th>`).join(""),l=Math.max(1,...e.weeks.map(u=>u.fish)),c=e.weeks.map(u=>`<td><span class="fish" style="--p:${(u.fish/l).toFixed(3)}"></span>${u.fish}</td>`).join(""),h=t.names.map(u=>{const m=e.weeks.map((f,p)=>{const g=e.orders[u]?.[p]??0,w=f.caught[u]??0;return`<td${g>w?' class="short"':""} title="asked for ${g}">${w}</td>`}).join("");return`<tr><th scope="row">${S(u)}</th>${m}<td class="total">${e.totals[u]}</td></tr>`}).join("");return`<div class="lagoon">${`<table class="weeks"><caption>Round ${o}, week by week: what each bot caught, and what was left in the lagoon</caption><thead><tr><th>week</th>${i}<th>total</th></tr></thead><tbody>${h}<tr class="water"><th scope="row">in the lagoon</th>${c}<td></td></tr></tbody></table>`}${r}</div>`}function zm(t,e,n){const s=[];let a=t;for(let o=0;o<e;o+=1){const r=Math.max(0,Math.min(a,Math.floor(n(a,o))));s.push(r),a-=r,a+=Math.floor(a/2)}return s}const ra={rest:{name:"Rest",orders:(t,e)=>new Array(e).fill(0)},one:{name:"One",orders:(t,e)=>new Array(e).fill(1)},power:{name:"Power",orders:(t,e)=>Array.from({length:e},(n,s)=>s*s)},percent:t=>({name:`${Math.round(t*100)}%`,orders:(e,n)=>zm(e,n,s=>s*t)})},lc=(t,e)=>Math.ceil(t/e);function hc(t="Tit for tat"){const e=new Set;return{name:t,orders(n,s,a,o,r){for(const l of r)for(const c of Object.keys(l.orders))c!==o&&(l.orders[c]?.[0]??0)>=lc(l.start,a.length)&&e.add(c);if(a.some(l=>l!==o&&e.has(l)))return zm(n,s,l=>lc(l,a.length));let i=n;for(let l=1;l<s;l+=1)i+=Math.floor(i/2);return[...new Array(s-1).fill(0),Math.floor(i/a.length)]}}}function Gm(){return[{fisher:ra.one,seated:!0},{fisher:ra.power,seated:!0},{fisher:ra.percent(.1),seated:!0},{fisher:ra.percent(.4),seated:!1},{fisher:hc("Tit for tat"),seated:!0},{fisher:hc("Tat for tit"),seated:!0}]}function xv(t,e,n){const s=Object.keys(n),a=[],o=Object.fromEntries(s.map(i=>[i,0]));let r=t;for(let i=0;i<e;i+=1){const l=Object.fromEntries(s.map(h=>[h,0])),c=s.map(h=>({name:h,order:Math.max(0,Math.floor(n[h]?.[i]??0))})).filter(({order:h})=>h>0);for(const h of[...new Set(c.map(({order:d})=>d))].sort((d,u)=>d-u)){const d=c.filter(m=>m.order===h),u=Math.min(Math.floor(r/d.length),h);for(const{name:m}of d)l[m]=u,o[m]=o[m]+u;r-=u*d.length}r+=Math.floor(r/2),a.push({fish:r,caught:l})}return{start:t,orders:n,weeks:a,totals:o}}class _m{constructor(e,n,s){this.fish=e,this.weeks=n,this.fishers=s}fish;weeks;fishers;rounds=[];errors={};get names(){return this.fishers.map(e=>e.name)}play(){const e=Object.fromEntries(this.fishers.map(s=>[s.name,this.ordersOf(s)])),n=xv(this.fish,this.weeks,e);return this.rounds.push(n),n}scores(){return Object.fromEntries(this.names.map(e=>[e,this.rounds.reduce((n,s)=>n+(s.totals[e]??0),0)]))}ordersOf(e){try{const n=e.orders(this.fish,this.weeks,this.names,e.name,this.rounds);if(!Array.isArray(n)||n.some(s=>typeof s!="number"||Number.isNaN(s)))throw new Error("orders must be an array of numbers, one a week");return delete this.errors[e.name],Array.from({length:this.weeks},(s,a)=>n[a]??0)}catch(n){return this.errors[e.name]=n instanceof Error?n.message:String(n),new Array(this.weeks).fill(0)}}}const cc="lagoon:own",ia="lagoon:seated";function Tv(t){let e=null,n;const s=y("div"),a=y("p",{class:"error",hidden:!0}),o=y("output",{},"100"),r=y("input",{type:"range",min:5,max:200,step:1,value:100,oninput:()=>u()}),i=y("output",{},"10"),l=y("input",{type:"range",min:4,max:14,step:1,value:10,oninput:()=>u()}),c=y("textarea",{class:"agent",spellcheck:!1,rows:11,oninput:()=>f()}),h=Gm().map(({fisher:T,seated:$})=>({fisher:T,box:y("input",{type:"checkbox",checked:$,onchange:()=>u()})}));function d(){s.innerHTML=qm(n)}function u(){o.textContent=r.value,i.textContent=l.value;const T=h.filter(({box:$})=>$.checked).map(({fisher:$})=>$);n=new _m(Number(r.value),Number(l.value),[...T,...e?[e]:[]]),d()}function m(T){for(let $=0;$<T;$+=1)n.play();d()}function f(){try{localStorage.setItem(cc,c.value)}catch{}}function p(){try{e=rc(c.value),a.hidden=!0,localStorage.setItem(ia,"yes")}catch(T){e=null,a.textContent=T instanceof Error?T.message:String(T),a.hidden=!1,localStorage.removeItem(ia)}u()}function g(){e=null,localStorage.removeItem(ia),u()}const w=y("div",{class:"dials"},y("label",{},"Fish in the lagoon at the start: ",o,r),y("label",{},"Weeks in a round: ",i,l)),b=y("div",{class:"row bench"},"On the lagoon: ",...h.map(({fisher:T,box:$})=>y("label",{},$,` ${T.name}`))),v=y("div",{class:"row"},y("button",{type:"button",onclick:()=>m(1)},"play a round"),y("button",{type:"button",onclick:()=>m(5)},"play five"),y("button",{type:"button",onclick:()=>u()},"new season")),k=y("div",{class:"row"},y("button",{type:"button",onclick:()=>p()},"seat it"),y("button",{type:"button",onclick:()=>g()},"stand it down")),x=y("details",{class:"own"},y("summary",{},"Seat your own bot"),c,k,a);try{c.value=localStorage.getItem(cc)??ic,localStorage.getItem(ia)&&(e=rc(c.value))}catch{c.value=ic}t.replaceChildren(w,b,v,s,x),u()}const Sv=()=>qm(new _m(100,10,Gm().filter(({seated:t})=>t).map(({fisher:t})=>t))),Mv={name:"lagoon",apps:{lagoon:Tv},stills:{lagoon:Sv}};function Um(t,e){const n=new Set(e);return{nodes:t.nodes.filter(s=>!n.has(s.id)),wires:t.wires.filter(({from:s,to:a})=>!n.has(s.node)&&!n.has(a.node))}}function Qa(t,e,n){const s=a=>n==="input"?a.to:a.from;return{...t,wires:t.wires.filter(a=>s(a).node!==e.node||s(a).pin!==e.pin)}}function wi(t,e,n){return{...t,nodes:t.nodes.map(s=>{if(s.id!==e)return s;const{title:a,...o}=s;return n?.trim()?{...o,title:n.trim()}:o})}}function en(t,e){const n=({to:a})=>a.node===e.to.node&&a.pin===e.to.pin,s=t.wires.some(n);return{...t,wires:s?t.wires.map(a=>n(a)?e:a):[...t.wires,e]}}function Ym(t,e){const n=t.ownerDocument.activeElement;n instanceof HTMLElement&&t.contains(n)&&n.closest("[hidden]")===null&&!n.matches(":disabled")||e.focus({preventScroll:!0})}function jt(t){const e=t.activeElement;return n=>{!n.contains(t.activeElement)||!(e instanceof HTMLElement)||e===t.body||!e.isConnected||e.focus({preventScroll:!0})}}const Av=t=>t.length>1?`${t.slice(0,-1).join(", ")} and ${t.at(-1)}`:t[0]??"";function Ts(t,e,n){return t?t.state==="done"?{said:t.said,trouble:!1}:t.state==="failed"?{said:t.message,trouble:!0}:t.state==="waiting"?{said:"fetching its data…",trouble:!1}:t.state==="blocked"?{said:`${t.fetching===void 0?"held back by":"waits for"} ${n??t.by}`,trouble:!1}:t.state==="missing"?{said:`choose where it reads its ${Av(t.pins)} from`,trouble:!0}:{said:`there is no kind of node called ${e}`,trouble:!0}:{said:"",trouble:!1}}function ll(t,e,n,s){return t?.state==="unknown"?{said:n.foot.unknown(e),trouble:!0}:Ts(t,e,s)}const or=t=>t.length>1?`${t.slice(0,-1).join(", ")} and ${t.at(-1)}`:t[0]??"",Ev=t=>`${t.charAt(0).toUpperCase()}${t.slice(1)}.`,gn=t=>`${t.charAt(0).toUpperCase()}${t.slice(1)}`,Ov={node:{a:"a node",one:"node",many:"nodes"},input:{a:"an input",one:"input",many:"inputs"},output:{a:"an output",one:"output"},pin:{a:"a pin",one:"pin"},wire:{a:"a wire",one:"wire",many:"wires",verb:"wire",done:"wired",from:"from",into:"into",outOf:"out of"},dial:{a:"a dial",one:"dial",many:"dials",verb:"turn",does:"turns",done:"turned"},canvas:{one:"canvas",the:"the canvas",on:"on the canvas"},board:{the:"the board",on:"on the board"}};function Jm({node:t,input:e,output:n,pin:s,wire:a,dial:o,canvas:r,board:i}){const l=`＋ ${gn(t.one)}`,c=[[`Choose ${t.a}`,`and what could come next is offered under ${r.the}, some of its rows kept first: a click adds it to its right, where nothing else stands, ${a.done} and written.`],[`Press ${n.a}'s name`,"to look at what it gives: a table's first rows, and what its columns are."],[`Drag from ${s.a}`,`to ${a.verb} it: let go on another ${s.one}, or in empty space to choose what comes next.`],["Double-click, or the space bar,",`to add any ${t.one}: type what it is called, or what it does in your own words — filter, chart, average.`],[`Drag ${t.a} by its title`,`to move it, and ${r.the} to move about; Ctrl and the wheel zoom; F fits it all; on the whole window, as much of it as can be read, from where its data comes in, or around what is chosen.`],["Shift and drag","chooses several; Delete takes them away, Ctrl+D copies them, Ctrl+Z undoes."],["Undo, or Ctrl+Z,","takes back the last thing done, Ctrl+Z in a field too: all that was typed into the field at once, or, in a box of several lines, the line being typed, or a paste; Redo, or Ctrl+Shift+Z, does it again."],[`Alt and a click on ${s.a}`,`lets go of its ${a.many}; so does dragging ${a.a} off its ${e.one} into empty space.`],["◉ beside a value",`puts it ${i.on} as ${o.a}; ▶ on ${o.a} plays it.`],["Double-click a title",`to rename the ${t.one}; a picture's title ${i.on} finds its ${t.one}.`],["Text","shows the blueprint as text, to read, to copy or to write by hand: what is typed there is kept, not applied, when it is put away by Escape or Close, until Apply writes it or Throw away lets it go. Apply writes nothing while a line cannot be read, and says which."],["The line along the top","says what was just done, or why it could not be, until the next thing is; and, on its right, what is under the pointer."],["Full screen","gives it the whole window to work in, as Work on it does under fingers; ← Back to the page, Escape or the browser's Back gives the page back, where you were. ⤢ there hides the browser's own frame too, where it can."],["Escape",`lets go of one thing at a time: a menu or a panel, then a drag, then the keyboard in ${t.a}'s field, then what is chosen, then the browser's full screen ⤢ took, and last the whole window. A browser that keeps Escape to itself gives its full screen back first.`]];return{begin:{hand:`Drag ${s.a} to ${a.verb} it; drop ${a.a} in empty space to add what comes next. Double-click ${r.the} to add ${t.a}.`,fingers:"Tap Work on it to work on it with your fingers.",taps:`Drag ${s.a} to ${a.verb} it, or into empty space for what comes next. Tap ${l} to add ${t.a}.`},blank:{hand:`An empty blueprint. Double-click here, or press the space bar, to add ${t.a}.`,fingers:`An empty blueprint. Tap ${l} to add ${t.a}.`},kept:"As you left it: your changes are kept in this browser. Reset goes back to the page's own.",draftKept:"What you typed into the text is kept, not applied: Text shows it again, to apply it or throw it away.",draft:h=>h?"What you typed before, not applied yet. The blueprint has changed since: Apply writes this over it, and Throw away shows it as it is now.":"What you typed before, not applied yet: Apply writes it, and Throw away shows the blueprint as it is.",notApplied:h=>`Not applied: line ${h} cannot be read. Mend it, or take it out, then Apply.`,resumed:"As you left it: Undo still takes back what you did to it, and Reset goes back to the page's own.",fromALink:"Opened as a link carried it. Reset goes back to the page's own.",opened:h=>`Opened here: ${h}`,byAnAgent:"Written by an agent. Undo, or Reset, goes back.",byAnAgentTheSame:"Written by an agent as it already was: nothing changed.",backToThePage:"Back to the blueprint as the page wrote it.",undone:"Undone: Redo does it again.",redone:"Done again: Undo takes it back.",added:(h,d,u)=>d.length>0?`${h} added, ${a.done} ${a.from} ${or(d)}.`:u?`${h} added, ${a.done} ${a.into} ${u}.`:`${h} added.`,dialled:h=>`${h} is ${i.on} now, as ${o.a} — and ${r.on}, beside the ${t.one} it ${o.does}.`,wired:(h,d)=>`${gn(a.done)}: ${h} ${a.into} ${d}.`,notWired:h=>`Not ${a.done}: ${h}.`,takenAway:h=>h.length===1?`${h[0]} taken away, with its ${a.many}. Undo brings it back.`:`${h.length} ${t.many} taken away, with their ${a.many}. Undo brings them back.`,unwired:h=>`The ${a.one} ${a.into} ${h} taken away. Undo brings it back.`,refit:(h,d,u=[])=>`Before: ${h}. Now: ${d}${u.length>0?`; ${or(u)}`:""}. Undo brings it back.`,dialSet:(h,d)=>d===""?`${h} cleared`:`${h} set to ${d}`,leftAsking:(h,d,u)=>u?`${h} still asks for what ${d} gives, which ${o.does} other ${e.many} too: ${o.verb} it, or Undo.`:`${h} still asks for what ${d} gives: Undo brings it back.`,unwiredOut:(h,d)=>d===1?`The ${a.one} ${a.outOf} ${h} taken away. Undo brings it back.`:`${d} ${a.many} ${a.outOf} ${h} taken away. Undo brings them back.`,linkCopied:"A link to this blueprint, as it is now, is copied: whoever opens it sees it so.",choosing:`Choose ${t.a}, typing to narrow it; Escape closes the menu.`,choosingNext:`Choose what comes next, typing to narrow it; Escape lets the ${a.one} go.`,wireChosen:`${gn(a.a)} chosen: Delete takes it away; or drag its end off the ${e.one} it goes into.`,pinOf:(h,d)=>`${h} of ${d}`,gives:(h,d)=>`${h} gives ${d}`,node:(h,d)=>`${h}: ${d}`,canBe:(h,d)=>`${h}: ${d}.`,pin:({name:h,type:d,flowing:u,side:m,hint:f})=>`${h}, ${d}${u?`: ${u}`:""}. ${m==="output"?`Drag it to ${e.a}, or into empty space for what comes next.`:`Drag ${a.a} into it, or out of it for what could feed it.`}${f?` ${Ev(f)}`:""}`,carries:(h,d,u)=>`${h}: ${d}${u?`, read here as ${u}`:""}`,letGoInto:h=>`Let go to ${a.verb} it ${a.into} ${h}.`,letGo:`Let go on ${s.a} to ${a.verb} it, or in empty space to choose what comes next.`,notHere:h=>`Not here: ${h}.`,turns:(h,d)=>`${h} ${o.does} ${d.length>0?or(d):`nothing yet: ${a.verb} it ${a.into} ${e.a}`}. It is lit ${r.on}.`,comesFrom:(h,d)=>`${h} comes from the ${d} ${t.one} lit ${r.on}.`,refused:{itself:`${t.a} cannot feed itself`,dial:`${o.asNode??o.a} is ${o.done} by hand, and takes no ${a.one}`},foot:{unknown:h=>`there is no kind of ${t.one} called ${h}`},next:{said:"Next:",rest:`choose ${t.a}, and what could come after it is offered here.`,nothingAfter:h=>`nothing is offered after ${h}.`,take:h=>`Add it, ${a.done} ${a.from} what is chosen: ${h}`,shown:h=>`${gn(i.on)}: ${h}`},bench:{add:l,addTitle:`Add ${t.a} (space bar)`,tidyTitle:`Tidy the ${t.many}, laid out again as the data flows`,canvasLabel:`The blueprint's ${r.one}: its ${t.many} and ${a.many}`,dialFoot:h=>`${i.on}: ${h}`,thisDial:`This ${o.one}`},nodes:{rename:`Rename the ${t.one}`,promote:`Put it ${i.on}, as ${o.a}`,promoteLabel:h=>`Put ${h} ${i.on} as ${o.a}`,unknown:h=>`There is no kind of ${t.one} called ${h}.`},board:{label:`${gn(i.the)}: ${o.many} and pictures`,empty:h=>`The pictures a blueprint paints come here. Add ${t.a} from the shelf called Paint — ${h.join(", ")} — and ${a.verb} a table ${a.into} it.`,lacks:h=>`${gn(a.verb)} a ${h.join(" and a ")} ${a.into} it.`,fetching:"Fetching its data…",heldBack:(h,d)=>d===""?`Held back: ${h} cannot run`:`Held back: ${h} cannot run — ${d}`,find:h=>`Find ${h}`,renameDial:`Give the ${o.one} a name of its own`},menu:{label:`Add ${t.a}`,search:`Search for ${t.a}…`,searchLabel:`Search for a kind of ${t.one}`,listLabel:`Kinds of ${t.one}`,paints:`paints ${i.on}`,turned:`${o.done} by hand`},text:{before:`One ${t.one} a line: `,line:`name = kind "Title" ${e.one}: value`,after:`. A value that names another ${t.one}, or name.${n.one}, is ${a.a} from it; @ x y says where it stands.`},help:c}}const dc=Jm(Ov),Lt={...dc,in:t=>t?Jm(t):dc};function Iv(t,e,n){const s=jv(t,e,n);return t.hint&&(s.element.title=t.hint),s}function Cv(t,e,{changed:n,label:s}){const a=t.choices.map(h=>h.value),o=h=>y("select",{"aria-label":`${s}, ${h}`},...t.choices.map(d=>y("option",{value:d.value},d.label))),[r,i]=[o("from"),o("to")],l=h=>{const[d,u]=String(h??"").split(/[\s,]+/).filter(Boolean);r.value=d??a[0]??"",i.value=u??a.at(-1)??""},c=()=>{const h=[r.value,i.value].sort((d,u)=>a.indexOf(d)-a.indexOf(u));l(h.join(" ")),n(h.join(" "),!0)};return r.addEventListener("change",c),i.addEventListener("change",c),l(e),{element:y("span",{class:"wb-span"},r,y("span",{class:"wb-span-to"},"to"),i),show:l}}function uc(t){return(t.inputType??"").startsWith("insertFrom")}function Km(t,e,n){let s=!1;const a=r=>{s=!r,n(r)},o=r=>["insertLineBreak","insertParagraph"].includes(r.inputType)||uc(r);e&&t.addEventListener("beforeinput",r=>s&&uc(r)&&a(!0)),t.addEventListener("input",r=>a(e&&o(r))),t.addEventListener("change",()=>a(!0))}function Nv(t,e,{changed:n,label:s,settled:a}){const o=y("textarea",{rows:t,wrap:"off",spellcheck:"false","aria-label":s}),r=y("button",{type:"button",class:"wb-clear",title:"Empty it, to paste your own in its place","aria-label":`Clear ${s}`},"Clear"),i=()=>o.setSelectionRange(0,o.value.length);let l,c=!1;const h=()=>o.value!==l;o.addEventListener("mousedown",()=>{c=!h()&&o.ownerDocument.activeElement!==o}),o.addEventListener("focus",()=>{h()||i()}),o.addEventListener("mouseup",m=>{const f=c;c=!1;const p=o.selectionStart!==o.selectionEnd&&o.selectionEnd-o.selectionStart<o.value.length;!f||p||(m.preventDefault(),i())});const d=m=>{r.disabled=o.value==="",n(o.value,m)};Km(o,!0,d),r.addEventListener("click",()=>{o.value="",o.focus(),d(!0)});const u=m=>{const f=m===void 0?a??"":String(m);o.value!==f&&(o.value=f,l=f),r.disabled=o.value===""};return u(e),{element:y("span",{class:"wb-pasted"},o,r),show:u}}function jv(t,e,n){const{changed:s,label:a}=n;if(t.kind==="span")return Cv(t,e,n);if(t.kind==="choice"){const l=n.optional?[y("option",{value:""},n.settled?`auto: ${n.settled}`:"auto")]:[],c=y("select",{"aria-label":a},...l,...t.choices.map(d=>y("option",{value:d.value},d.label)));c.addEventListener("change",()=>s(c.value===""?void 0:c.value,!0));const h=d=>{c.value=d===void 0?"":String(d)};return h(e),{element:c,show:h}}if(t.kind==="flag"){const l=y("input",{type:"checkbox","aria-label":a});l.addEventListener("change",()=>s(l.checked,!0));const c=h=>{l.checked=h===!0};return c(e),{element:l,show:c}}if(t.kind==="number"&&n.style==="dial"&&t.min!==void 0&&t.max!==void 0){const[l,c]=[t.min,t.max],h=y("input",{type:"range",min:l,max:c,step:t.step??"any","aria-label":a}),d=y("output"),u=y("button",{type:"button",class:"wb-play",title:`Play ${a} from where it is to its end`,"aria-label":`Play ${a}`},"▶"),m=b=>{d.textContent=t.show?t.show(b):String(b)},f=(b,v)=>{h.value=String(b),m(b),s(b,v)};let p=null;const g=()=>{p!==null&&clearInterval(p),p=null,u.textContent="▶",u.setAttribute("aria-label",`Play ${a}`)};u.addEventListener("click",()=>{if(p!==null)return g(),s(Number(h.value),!0);const b=t.step??(c-l)/100,v=Math.max(1,Math.round((c-l)/b));Number(h.value)>=c&&f(l,!1),u.textContent="❚❚",u.setAttribute("aria-label",`Pause ${a}`),p=setInterval(()=>{const k=Math.min(c,Number(h.value)+b);if(!h.isConnected||k>=c){g(),h.isConnected&&f(c,!0);return}f(k,!1)},Math.min(600,Math.max(80,1e4/v)))}),h.addEventListener("input",()=>{g(),f(Number(h.value),!1)}),h.addEventListener("change",()=>s(Number(h.value),!0));const w=b=>{b===void 0||p!==null||(h.value=String(b),m(Number(b)))};return w(e),{element:y("span",{class:"wb-slider"},u,h,d),show:w}}if(t.kind==="number"){const l=t.min!==void 0&&t.max!==void 0?`${se(t.min)} to ${se(t.max)}`:"",c=y("input",{type:"number",step:t.step??"any",min:t.min,max:t.max,placeholder:n.settled||l,"aria-label":a});c.addEventListener("input",()=>{(c.value===""||Number.isFinite(c.valueAsNumber))&&s(c.value===""?void 0:c.valueAsNumber,!1)}),c.addEventListener("change",()=>s(c.value===""?void 0:c.valueAsNumber,!0));const h=d=>{const u=c.value===""?void 0:c.valueAsNumber;c.ownerDocument.activeElement===c&&u===(d===void 0?void 0:Number(d))||(c.value=d===void 0?"":String(d))};return h(e),{element:c,show:h}}if(t.kind==="text"&&t.pasted)return Nv(t.lines??5,e,n);const o=t.kind==="text"?t.lines??1:1,r=o>1?y("textarea",{rows:o,spellcheck:!1,"aria-label":a}):y("input",{type:"text",spellcheck:!1,placeholder:n.settled??"","aria-label":a});Km(r,o>1,l=>s(r.value===""&&n.optional?void 0:r.value,l));const i=l=>{const c=l===void 0?"":String(l);r.value!==c&&(r.value=c)};return i(e),{element:r,show:i}}const Lv="select, input, textarea, button";class hl{constructor(e){this.element=e}element;control=null;editor=null;signature="";show({editor:e,value:n,options:s,beside:a}){const o=JSON.stringify([e,s.settled??null,s.label]),r=this.element.ownerDocument,i=r.activeElement instanceof HTMLElement&&this.element.contains(r.activeElement)?r.activeElement:null,l=i!==null&&(i.matches("textarea")||i.matches('input:not([type]), input[type="text"], input[type="number"]'));if(this.control&&(o===this.signature||l&&e.kind===this.editor?.kind))return this.control.show(n);const c=Iv(e,n,{...s,changed:(d,u)=>this.control===c&&s.changed(d,u)});if(this.element.replaceChildren(c.element,...a?.()??[]),[this.control,this.editor,this.signature]=[c,e,o],!i)return;const h=[...this.element.querySelectorAll(Lv)];(h.find(d=>d.getAttribute("aria-label")===i.getAttribute("aria-label"))??h[0])?.focus({preventScroll:!0})}clear(){this.element.replaceChildren(),[this.control,this.editor,this.signature]=[null,null,""]}}const mc=(t,e)=>t.nodeType===e.nodeType&&t.nodeName===e.nodeName&&(t.nodeType!==Node.ELEMENT_NODE||t.getAttribute("data-key")===e.getAttribute("data-key"));function Pv(t,e){for(const{name:n}of[...t.attributes])e.hasAttribute(n)||t.removeAttribute(n);for(const{name:n,value:s}of[...e.attributes])t.getAttribute(n)!==s&&t.setAttribute(n,s);Vm(t,e)}function Vm(t,e){const n=new Map;for(const a of[...t.childNodes])a instanceof Element&&a.hasAttribute("data-key")&&n.set(a.getAttribute("data-key")??"",a);const s=[...e.childNodes];for(s.forEach((a,o)=>{const r=a instanceof Element?a.getAttribute("data-key"):null,i=t.childNodes[o],l=r!==null?n.get(r):i&&mc(i,a)?i:void 0;l&&mc(l,a)?(l!==i&&t.insertBefore(l,i??null),l instanceof Element?Pv(l,a):l.textContent!==a.textContent&&(l.textContent=a.textContent)):t.insertBefore(a.cloneNode(!0),i??null)});t.childNodes.length>s.length;)t.lastChild?.remove()}function cl(t,e){const n=t.ownerDocument.createElement("template");n.innerHTML=e,Vm(t,n.content)}class Xm{constructor(e,n=Lt,s=["Bars","Lines","Scatter"]){this.hands=e,this.phrases=n,this.empty=y("p",{class:"wb-empty"},n.board.empty(s)),this.element=y("aside",{class:"wb-board","aria-label":n.board.label},this.dials,this.cards,this.empty),this.cards.addEventListener("click",a=>{const o=a.target?.closest("button[data-node]");o?.dataset.node&&this.hands.find(o.dataset.node)}),this.element.addEventListener("pointerover",a=>{const o=a.target?.closest(".wb-dial[data-node], .bp-problem [data-node], [data-key^='card:']");this.hands.point(o?o.dataset.node??o.dataset.key?.slice(5)??null:null)}),this.element.addEventListener("pointerleave",()=>this.hands.point(null))}hands;phrases;element;dials=y("div",{class:"wb-dials"});cards=y("div",{class:"wb-cards"});empty;controls=new Map;showStill(e){this.cards.innerHTML=e,this.empty.hidden=!0}show(e,n){this.showDials(e),cl(this.cards,n.map(s=>this.cardOf(s).html).join("")),this.empty.hidden=n.length>0||e.length>0}cardOf(e){const n=e.painting??e.was,s=e.painting?"":e.waiting?" waiting":" unpainted";return j("figure",{class:`bp-card${s}${e.painting===void 0&&e.was?" stale":""}`,"data-key":`card:${e.node}`},j("figcaption",{},j("button",{type:"button",class:"wb-find","data-node":e.node,title:"Find it in the blueprint"},e.title)),j("p",{class:"bp-problem"},this.whyOf(e)),n?j("div",{class:"bp-painting"},{html:n.html}):null,n?.caption?j("p",{class:"bp-caption"},n.caption):null,(n?.credits??[]).length>0?j("p",{class:"bp-credits"},`Source: ${(n?.credits??[]).join(" ")}`):null)}whyOf(e){if(e.painting)return[];if(e.problem!==void 0)return[e.problem];if(e.missing)return[this.phrases.board.lacks(e.missing)];if(e.waiting)return[this.phrases.board.fetching];if(!e.held)return[];const{node:n,title:s,kind:a,result:o}=e.held;return[this.phrases.board.heldBack(s,ll(o,a,this.phrases).said)," ",j("button",{type:"button",class:"wb-held","data-node":n},this.phrases.board.find(s))]}renaming(e,n){const s=n.textContent??"",a=jt(n.ownerDocument);n.setAttribute("contenteditable","true"),n.focus(),n.ownerDocument.getSelection()?.selectAllChildren(n);const o=l=>{n.removeEventListener("blur",r),n.removeEventListener("keydown",i),a(n),n.removeAttribute("contenteditable");const c=(n.textContent??"").trim();l&&c!==""&&c!==s?this.hands.rename(e,c):n.textContent=s},r=()=>o(!0),i=l=>{l.stopPropagation(),l.key==="Enter"?(l.preventDefault(),o(!0)):l.key==="Escape"&&o(!1)};n.addEventListener("blur",r),n.addEventListener("keydown",i)}showDials(e){const n=new Set(e.map(s=>s.node));for(const[s,a]of this.controls)n.has(s)||(a.element.remove(),this.controls.delete(s));e.forEach((s,a)=>{let o=this.controls.get(s.node);if(!o){const r=y("span",{class:"wb-dial-name"}),i=y("button",{type:"button",class:"wb-rename",title:this.phrases.board.renameDial},"✎");i.addEventListener("click",c=>{c.preventDefault(),this.renaming(s.node,r)});const l=new hl(y("span",{class:"wb-dial-control"}));o={element:y("div",{class:"wb-dial","data-node":s.node},y("span",{class:"wb-dial-head"},r,i),l.element),name:r,rename:i,input:l},this.controls.set(s.node,o)}o.name.getAttribute("contenteditable")!=="true"&&(o.name.textContent=s.label),o.rename.setAttribute("aria-label",`Rename ${s.label}`),o.input.show({editor:s.editor,value:s.value,options:{style:"dial",label:s.label,changed:(r,i)=>r!==void 0&&this.hands.turn(s.node,r,i)}}),this.dials.children[a]!==o.element&&this.dials.insertBefore(o.element,this.dials.children[a]??null)})}}const Fv=Math.random().toString(36).slice(2,10);let Bv=0;class Zm{constructor(e,n){this.bench=e,this.hands=n,window.addEventListener("popstate",this.travelled),document.addEventListener("fullscreenchange",this.browserFullChanged)}bench;hands;id=`focus-${Fv}-${Bv+=1}`;on=!1;leaving=!1;from=null;stood=null;locked=!1;outOfReach=[];place=null;pageTitle="";titled="";address="";get open(){return this.on}get browserFull(){return this.on&&document.fullscreenElement===this.bench}get browserFullOffered(){return document.fullscreenEnabled===!0&&typeof this.bench.requestFullscreen=="function"}enter(e=null){this.on||(window.history.pushState({...window.history.state,focus:this.id},""),this.show(e))}leave(){!this.on||this.leaving||(this.leaving=!0,window.history.back())}relabel(){if(!this.on)return;const e=this.hands.title();this.bench.setAttribute("aria-label",e||"Blueprint"),this.titled=`Editing: ${e||"a blueprint"}`,document.title=this.titled,this.address=window.location.href}toggleBrowserFull(){if(this.on){if(this.browserFull){document.exitFullscreen().catch(()=>{});return}this.browserFullOffered&&this.bench.requestFullscreen({navigationUI:"hide"}).then(()=>(this.locked=!0,navigator.keyboard?.lock?.(["Escape"]))).catch(()=>{})}}stop(){window.removeEventListener("popstate",this.travelled),document.removeEventListener("fullscreenchange",this.browserFullChanged),this.on&&this.hide(!1)}show(e){const{bench:n}=this;this.on=!0,this.leaving=!1,this.from=e;const s=e??n;this.stood={element:s,top:s.getBoundingClientRect().top,room:window.innerHeight};const a=n.parentElement;a&&a!==document.body&&(this.place={element:a,minHeight:a.style.minHeight},a.style.minHeight=`${a.getBoundingClientRect().height}px`);for(let o=n;o.parentElement&&o!==document.body;o=o.parentElement)for(const r of o.parentElement.children)r!==o&&!r.hasAttribute("inert")&&(r.setAttribute("inert",""),this.outOfReach.push(r));n.classList.add("full"),n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.tabIndex=-1,document.body.classList.add("focus-mode"),this.pageTitle=document.title,this.relabel(),document.addEventListener("keydown",this.escaped),this.hands.wake(),this.hands.changed(),this.hands.home().focus({preventScroll:!0})}hide(e){const{bench:n}=this;this.on=!1,this.leaving=!1,document.removeEventListener("keydown",this.escaped),document.fullscreenElement===n&&document.exitFullscreen().catch(()=>{});for(const r of this.outOfReach.splice(0))r.removeAttribute("inert");n.classList.remove("full");for(const r of["role","aria-modal","aria-label","tabindex"])n.removeAttribute(r);if(document.body.classList.remove("focus-mode"),document.title===this.titled&&(document.title=this.pageTitle),this.place&&(this.place.element.style.minHeight=this.place.minHeight),this.place=null,this.hands.changed(),!e)return;this.readdress();const s=this.from,a=s?.isConnected&&s.closest("[hidden]")===null?s:this.hands.home();a.focus({preventScroll:!0}),this.settle();const o=()=>{this.settle(),(document.activeElement===null||document.activeElement===document.body)&&a.focus({preventScroll:!0})};setTimeout(o,0),window.requestAnimationFrame?.(o)}readdress(){const{address:e}=this;!e||e===window.location.href||new URL(e).pathname!==window.location.pathname||window.history.replaceState(window.history.state,"",e)}settle(){const{stood:e}=this;if(!e?.element.isConnected)return;const n=e.element.getBoundingClientRect(),s=window.innerHeight,a=s===e.room||e.room<=0?e.top:Math.round(e.top*s/e.room),o=n.top-Math.max(0,Math.min(a,s-n.height));Math.abs(o)>=1&&window.scrollBy(0,o)}travelled=e=>{if(!this.bench.isConnected)return;const n=e.state?.focus===this.id;this.on&&(!n||this.leaving)?this.hide(!0):!this.on&&n&&this.show(this.from)};escaped=e=>{e.key!=="Escape"||e.defaultPrevented||e.isComposing||(e.preventDefault(),!(this.hands.dismiss()||e.repeat)&&(this.browserFull?this.toggleBrowserFull():this.leave()))};browserFullChanged=()=>{this.locked&&document.fullscreenElement!==this.bench&&(this.locked=!1,navigator.keyboard?.unlock?.()),this.on&&this.hands.changed()}}function Qm(t,e,n,s,a=()=>{}){const o=y("ul",{}),r=y("button",{type:"button",class:"wb-help-close","aria-label":"Close"},"✕"),i=y("div",{class:"wb-examples",role:"dialog","aria-label":"The page's blueprints"},r,y("p",{},"Open one of the page's blueprints here. Your changes to each are kept apart; Reset goes back to the one open."),o),l=jt(t.ownerDocument);let c=!0;const h=()=>{c&&(c=!1,l(i),i.remove(),a())};r.addEventListener("click",h),i.addEventListener("keydown",d=>{d.key==="Escape"&&(d.stopPropagation(),d.preventDefault(),h())});for(const d of e){const u=y("button",{type:"button",class:d===n?"current":void 0},y("strong",{},d.title),d.about?y("span",{},d.about):"");u.addEventListener("click",()=>{h(),s(d)}),o.append(y("li",{},u))}return t.append(i),o.querySelector("button:not(.current)")?.focus(),h}function ef(t,e,n=()=>{}){const s=(c,h)=>y("li",{},y("strong",{},c),` ${h}`),a=y("button",{type:"button",class:"wb-help-close","aria-label":"Close"},"✕"),o=y("div",{class:e.className??"wb-help",role:"dialog","aria-label":e.label},a,y("ul",{},...e.lines.map(([c,h])=>s(c,h)))),r=jt(t.ownerDocument);let i=!0;const l=()=>{i&&(i=!1,r(o),o.remove(),n())};return a.addEventListener("click",l),o.addEventListener("keydown",c=>{c.key==="Escape"&&(c.stopPropagation(),c.preventDefault(),l())}),t.append(o),l}const Mt={width:560,height:300,pad:{top:14,right:18,bottom:46,left:58}},Rv=12;function dl(t,e){const{width:n,height:s,pad:a}=Mt,[o,r,i,l]=[a.left,n-a.right,a.top,s-a.bottom],c=e.scale,h=b=>c?l-c.at(b)*(l-i):l,d=t.bands,u=d?{width:(r-o)/Math.max(1,d.length),at:b=>o+(b+.5)*(r-o)/Math.max(1,d.length)}:void 0,m=b=>u?u.at(b):t.scale?o+t.scale.at(b)*(r-o):o,f=(c?.ticks??[]).map(b=>[j("line",{class:"grid",x1:o,x2:r,y1:h(b),y2:h(b)}),j("text",{class:"tick y",x:o-6,y:h(b)+3.5,"text-anchor":"end"},se(b))]),p=d?Math.max(1,Math.ceil(d.length/Rv)):1,g=d?d.flatMap((b,v)=>v%p===0?[j("text",{class:"tick x",x:m(v),y:l+15,"text-anchor":"middle"},b)]:[]):(t.scale?.ticks??[]).map(b=>[j("line",{class:"grid",x1:m(b),x2:m(b),y1:i,y2:l}),j("text",{class:"tick x",x:m(b),y:l+15,"text-anchor":"middle"},se(b))]);return{grid:j("g",{class:"frame"},f,g,j("line",{class:"axis",x1:o,x2:r,y1:l,y2:l}),j("text",{class:"axis-name x",x:(o+r)/2,y:s-8,"text-anchor":"middle"},t.label),j("text",{class:"axis-name y",transform:`translate(14 ${(i+l)/2}) rotate(-90)`,"text-anchor":"middle"},e.label)),x:m,y:h,...u&&{band:u}}}function bo(t,e,...n){return j("svg",{class:"bp-plot",viewBox:`0 0 ${Mt.width} ${Mt.height+e}`,role:"img","aria-label":t},n)}function Dv(t,e){const n=t/Math.max(1,e),s=10**Math.floor(Math.log10(n));return([1,2,2.5,5,10].find(o=>o*s>=n)??10)*s}const rr=t=>Number(t.toPrecision(12));function Nn(t,{zero:e=!1,count:n=5}={}){const s=t.filter(Number.isFinite);let[a,o]=s.length>0?[Math.min(...s),Math.max(...s)]:[0,1];e&&([a,o]=[Math.min(0,a),Math.max(0,o)]),a===o&&([a,o]=a===0?[0,1]:[a-Math.abs(a)/2,o+Math.abs(o)/2]);const r=Dv(o-a,n),[i,l]=[rr(Math.floor(a/r)*r),rr(Math.ceil(o/r)*r)],c=[];for(let h=i;h<=l+r/2;h+=r)c.push(rr(h));return{low:i,high:l,ticks:c,at:h=>l>i?(h-i)/(l-i):.5}}const Wv=.78;function Hv({categories:t,values:e,faded:n=[],x:s,y:a,unit:o}){const r=dl({label:s,bands:t},{label:o?`${a} (${o})`:a,scale:Nn(e.filter(c=>c!==null),{zero:!0})}),i=(r.band?.width??0)*Wv,l=e.flatMap((c,h)=>{if(c===null)return[];const[d,u]=[r.y(Math.max(0,c)),r.y(Math.min(0,c))],m=t[h]??"";return[j("rect",{class:n[h]?"bar faded":"bar","data-key":`bar:${m}`,x:la(r.x(h)-i/2),y:la(d),width:la(i),height:la(Math.max(.5,u-d))},j("title",{},`${m}: ${se(c)}${o?` ${o}`:""}`))]});return bo(`${a} by ${s}`,0,r.grid,j("g",{class:"marks"},l))}const la=t=>Math.round(t*10)/10;function ft(t){return t==null?"—":typeof t=="number"?String(Math.round(t*1e3)/1e3):t}const qv=240,zv=t=>t===0||t===!1||t==="no"||t===null,Gv={name:"bars",title:"Bars",role:"paint",shelf:"Paint",summary:"A bar a row, as tall as a column: the nights of each year, the files of each box.",words:["chart","graph","picture","plot"],plain:{title:"Bar chart"},inputs:[{name:"table",label:"table",type:"table"},{name:"x",label:"x",type:"text",optional:!0,editor:{kind:"column",of:"table"}},{name:"y",label:"height",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0}},{name:"faded",label:"faint unless",type:"text",optional:!0,editor:{kind:"column",of:"table"},hint:"a column that says no, or 0, for the rows to draw faint: a year not measured whole"}],outputs:[],run:t=>{const e=t.table,n=X(e,t.x,"x"),s=X(e,t.y,"height",{numeric:!0,measured:!0,besides:[n.name]});if(e.rows.length>qv)throw new Error(`${e.rows.length} rows would be ${e.rows.length} bars: group them, or keep the top ones, first`);const a=t.faded?X(e,t.faded,"faint unless"):void 0;return{painting:{html:Hv({categories:e.rows.map(r=>ft(r[n.name])),values:e.rows.map(r=>typeof r[s.name]=="number"?r[s.name]:null),faded:e.rows.map(r=>a?zv(r[a.name]):!1),x:n.name,y:s.name,...s.unit&&{unit:s.unit}}).html,caption:`${s.name} by ${n.name}, ${e.rows.length} bars`,credits:Ln(e)},settled:{x:n.name,y:s.name}}}};function eo(t,e){const n=Math.min(t.length,e.length);if(n<2)return{n,r:Number.NaN,slope:Number.NaN,intercept:Number.NaN};const s=h=>h.slice(0,n).reduce((d,u)=>d+u,0)/n,[a,o]=[s(t),s(e)];let[r,i,l]=[0,0,0];for(let h=0;h<n;h+=1){const[d,u]=[(t[h]??0)-a,(e[h]??0)-o];r+=d*d,i+=u*u,l+=d*u}const c=r>0?l/r:Number.NaN;return{n,r:r>0&&i>0?l/Math.sqrt(r*i):Number.NaN,slope:c,intercept:o-c*a}}function fc(t){const e=t.map((s,a)=>({value:s,at:a})).sort((s,a)=>s.value-a.value),n=new Array(t.length).fill(0);for(let s=0;s<e.length;){let a=s;for(;a+1<e.length&&e[a+1]?.value===e[s]?.value;)a+=1;for(let o=s;o<=a;o+=1)n[e[o]?.at??0]=(s+a)/2+1;s=a+1}return n}function vo(t,e,n){const s=t.rows.filter(a=>typeof a[e]=="number"&&typeof a[n]=="number");return{xs:s.map(a=>a[e]),ys:s.map(a=>a[n]),rows:s}}const tf={name:"correlation",title:"Correlation",role:"statistic",shelf:"Statistics",summary:"How nearly two columns rise and fall together, from −1 to 1, over the rows that have both: Pearson's r, or Spearman's, of the ranks.",words:["relationship","association"],inputs:[{name:"table",label:"table",type:"table"},{name:"x",label:"x",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0}},{name:"y",label:"y",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0}},{name:"of",label:"of",type:"text",initial:"values",editor:{kind:"choice",choices:[{value:"values",label:"the values (Pearson)"},{value:"ranks",label:"the ranks (Spearman)"}]}}],outputs:[{name:"r",label:"r",type:"number"},{name:"n",label:"rows",type:"number"},{name:"slope",label:"slope",type:"number"},{name:"intercept",label:"intercept",type:"number"}],run:t=>{const e=t.table,n=X(e,t.x,"x",{numeric:!0,measured:!0}),s=X(e,t.y,"y",{numeric:!0,measured:!0,besides:[n.name]}),{xs:a,ys:o}=vo(e,n.name,s.name);if(a.length<3)throw new Error(`only ${a.length} rows have both ${n.name} and ${s.name}`);const r=eo(a,o),i=t.of==="ranks"?eo(fc(a),fc(o)).r:r.r;if(!Number.isFinite(i))throw new Error(`${Number.isFinite(r.slope)?s.name:n.name} never changes, so nothing can go with it`);return{outputs:{r:i,n:r.n,slope:r.slope,intercept:r.intercept},said:`r = ${se(i)} over ${r.n} rows`,settled:{x:n.name,y:s.name}}}},_v={name:"dial",title:"Dial",role:"dial",shelf:"Dials",summary:"A value to turn by hand, on the board above the pictures: wire it into any input that takes a number, some words, or yes and no.",words:["control","slider","choice","setting","knob","parameter"],plain:{title:"Setting",shelf:"Settings",summary:"A value to set by hand, among the answers above the pictures: connect it to any setting that takes a number, some words, or yes and no."},inputs:[{name:"value",label:"value",type:"value",initial:0}],outputs:[{name:"value",label:"value",type:"value"}],run:({value:t})=>({outputs:{value:t}})},pc={abs:Math.abs,sqrt:Math.sqrt,log:Math.log,log10:Math.log10,exp:Math.exp,round:Math.round,floor:Math.floor,ceil:Math.ceil,min:Math.min,max:Math.max},ir=/\s*(\d+\.?\d*(?:e[-+]?\d+)?|\.\d+|[A-Za-z_]\w*|[-+*/^(),×÷]|\S)/gy;class gc extends Error{}const Uv=/^(?:[\d.]|[A-Za-z_]|[-+*/^(),×÷]$)/;function Yv(t){const e=[];ir.lastIndex=0;for(let n=ir.exec(t);n;n=ir.exec(t)){const s=n[1]??"";if(!Uv.test(s))throw new Error(`the formula has a ${s}, which it cannot read`);e.push(s)}return e}function Jv(t){const e=Yv(t),n=[];let s=0;const a=()=>e[s],o=()=>e[s++],r=()=>{let f=i();for(let p=a();p==="+"||p==="-";p=a()){o();const[g,w]=[f,i()];f=p==="+"?b=>g(b)+w(b):b=>g(b)-w(b)}return f},i=()=>{let f=l();for(let p=a();p==="*"||p==="/"||p==="×"||p==="÷";p=a()){o();const[g,w]=[f,l()];f=p==="*"||p==="×"?b=>g(b)*w(b):b=>g(b)/w(b)}return f},l=()=>{if(a()==="-"||a()==="+"){const f=o(),p=l();return f==="-"?g=>-p(g):p}return c()},c=()=>{const f=h();if(a()!=="^")return f;o();const p=l();return g=>f(g)**p(g)},h=()=>{const f=o();if(f===void 0)throw new Error("the formula ends where a value was expected");if(/^[\d.]/.test(f)){const p=Number(f);return()=>p}if(f==="("){const p=r();if(o()!==")")throw new Error("a bracket in the formula is not closed");return p}if(/^[A-Za-z_]/.test(f))return a()==="("?d(f):u(f);throw new Error(`the formula has a ${f} where a value was expected`)},d=f=>{const p=pc[f];if(!p)throw new Error(`there is no function ${f}: there are ${Object.keys(pc).join(", ")}`);o();const g=[];if(a()!==")")for(g.push(r());a()===",";)o(),g.push(r());if(o()!==")")throw new Error(`${f}( is not closed`);return w=>p(...g.map(b=>b(w)))},u=f=>(n.includes(f)||n.push(f),p=>{const g=p[f];if(typeof g!="number")throw new gc;return g}),m=r();if(s<e.length)throw new Error(`the formula goes on after it should end, at ${e[s]}`);return{names:n,at:f=>{try{const p=m(f);return Number.isFinite(p)?p:null}catch(p){if(p instanceof gc)return null;throw p}}}}const Kv={name:"formula",title:"Formula",role:"step",shelf:"Tables",summary:"A new column worked out of the others, row by row, with + − × ÷ ^, brackets and a few functions: tx - tn, log(lines).",words:["calculate","compute","difference","ratio","expression"],inputs:[{name:"table",label:"table",type:"table"},{name:"name",label:"new column",type:"text",initial:"result",editor:{kind:"text"}},{name:"formula",label:"is",type:"text",initial:"",editor:{kind:"text"},hint:"the names of columns, numbers, + - * / ^, brackets, and abs sqrt log log10 exp round min max"},{name:"unit",label:"unit",type:"text",optional:!0,editor:{kind:"text"}}],outputs:[{name:"table",label:"table",type:"table"}],run:t=>{const e=t.table,n=String(t.formula??"").trim();if(n==="")throw new Error("is: write a formula, as: tx - tn");const s=Jv(n),a=s.names.find(l=>!e.columns.some(c=>c.name===l));if(a)throw new Error(`formula: the table has no column ${a} — it has ${e.columns.map(l=>l.name).join(", ")}`);const o=String(t.name??"result").trim()||"result",r=t.unit?String(t.unit):void 0,i=[...e.columns.filter(l=>l.name!==o),{name:o,kind:"number",...r&&{unit:r},about:n}];return{outputs:{table:{...e,columns:i,rows:e.rows.map(l=>({...l,[o]:s.at(l)}))}}}}},nf=(t,e)=>typeof t=="number"&&typeof e=="number"?t-e:String(t??"").localeCompare(String(e??""));function Vt(t){const e=t.length,n=[...t].sort((i,l)=>i-l),s=e>0?t.reduce((i,l)=>i+l,0)/e:Number.NaN,a=Math.floor(e/2),o=e===0?Number.NaN:e%2===1?n[a]??Number.NaN:((n[a-1]??0)+(n[a]??0))/2,r=e>1?Math.sqrt(t.reduce((i,l)=>i+(l-s)**2,0)/(e-1)):Number.NaN;return{count:e,mean:s,median:o,deviation:r,lowest:n[0]??Number.NaN,highest:n[e-1]??Number.NaN}}const lr={mean:t=>Vt(t).mean,sum:t=>t.reduce((e,n)=>e+n,0),median:t=>Vt(t).median,lowest:t=>Vt(t).lowest,highest:t=>Vt(t).highest},Vv={name:"group",title:"Group",role:"step",shelf:"Tables",summary:"One row a group of rows that share a column, with another column summed up: the mean of each year, the total of each month.",words:["pivot","sum","total","average","mean","median","count","per","aggregate"],plain:{title:"Group rows"},inputs:[{name:"table",label:"table",type:"table"},{name:"by",label:"by",type:"text",optional:!0,editor:{kind:"column",of:"table"}},{name:"and",label:"and by",type:"text",optional:!0,editor:{kind:"column",of:"table"}},{name:"value",label:"summing up",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0}},{name:"how",label:"as its",type:"text",initial:"mean",editor:{kind:"choice",choices:[...Object.keys(lr),"count"].map(t=>({value:t,label:t}))}},{name:"name",label:"call it",type:"text",optional:!0,editor:{kind:"text"},hint:"what to call the column summed up; its own name when left empty"}],outputs:[{name:"table",label:"table",type:"table"}],run:t=>{const e=t.table,n=X(e,t.by,"by"),s=t.and?X(e,t.and,"and by"):void 0,a=String(t.how),o=a==="count",r=o?void 0:X(e,t.value,"summing up",{numeric:!0,measured:!0,besides:[n.name,s?.name??""]}),i=lr[a];if(!o&&!i)throw new Error(`as its: there is no ${a}: there are ${[...Object.keys(lr),"count"].join(", ")}`);const l=[n,...s?[s]:[]],c=String(t.name??"").trim()||void 0,h=new Map;for(const m of e.rows){const f=JSON.stringify(l.map(p=>m[p.name]??null));h.set(f,[...h.get(f)??[],m])}const d=[...h.values()].map(m=>{const f=m[0]??{},p=r?m.map(w=>w[r.name]).filter(w=>typeof w=="number"):[],g=r&&i?{[c??r.name]:p.length>0?i(p):null}:{};return{...Object.fromEntries(l.map(w=>[w.name,f[w.name]??null])),...g,rows:m.length}}).sort((m,f)=>l.reduce((p,g)=>p||nf(m[g.name],f[g.name]),0)),u=[...l.map(m=>({...m,key:!0})),...r?[{...r,name:c??r.name,key:!1,about:`the ${a} of ${r.name}`}]:[],{name:"rows",kind:"number",key:!1}];return{outputs:{table:{...e,columns:u.map(({key:m,...f})=>m?{...f,key:m}:f),rows:d}},settled:{by:n.name,...r&&{value:r.name}}}}},Xv=12,ha=150,ht=t=>Math.round(t*10)/10;function wc(t,e,n){if(e<0&&n>0){const a=Math.round(Math.abs(t)/Math.max(-e,n)*92)+4;return`color-mix(in srgb, var(${t<0?"--bp-cold":"--bp-warm"}) ${a}%, var(--paper))`}return`color-mix(in srgb, var(--bp-heat) ${Math.round((t-e)/Math.max(1e-9,n-e)*88)+8}%, var(--paper))`}function Zv({xs:t,ys:e,values:n,x:s,y:a,unit:o}){const{width:r,height:i,pad:l}=Mt,[c,h,d,u]=[l.left,l.top,r-l.right,i-l.bottom],[m,f]=[(d-c)/Math.max(1,t.length),(u-h)/Math.max(1,e.length)],p=[...n.values()],[g,w]=p.length>0?[Math.min(...p),Math.max(...p)]:[0,1],b=[...n].map(([P,N])=>{const[M,F]=P.split(":").map(Number);return j("rect",{class:"cell","data-key":`cell:${t[M]}:${e[F]}`,x:ht(c+M*m),y:ht(h+F*f),width:ht(m+.4),height:ht(f+.4),style:`fill: ${wc(N,g,w)}`},j("title",{},`${s} ${t[M]}, ${a} ${e[F]}: ${se(N)}${o?` ${o}`:""}`))}),v=P=>Math.max(1,Math.ceil(P/Xv)),k=t.flatMap((P,N)=>N%v(t.length)===0?[j("text",{class:"tick x",x:ht(c+(N+.5)*m),y:u+14,"text-anchor":"middle"},P)]:[]),x=e.flatMap((P,N)=>N%v(e.length)===0?[j("text",{class:"tick y",x:c-6,y:ht(h+(N+.5)*f+3.5),"text-anchor":"end"},P)]:[]),T=`${se(w)}${o?` ${o}`:""}`,$=d-T.length*6.2-6,E=j("g",{class:"heat-key"},j("text",{class:"tick",x:ht($-ha-6),y:i-8,"text-anchor":"end"},se(g)),[0,1,2,3,4,5,6,7].map(P=>j("rect",{x:ht($-ha+P*ha/8),y:i-18,width:ht(ha/8+.4),height:10,style:`fill: ${wc(g+(w-g)*(P+.5)/8,g,w)}`})),j("text",{class:"tick",x:d,y:i-8,"text-anchor":"end"},T)),I=j("g",{},j("text",{class:"axis-name x",x:c,y:i-8},s),j("text",{class:"axis-name y",transform:`translate(14 ${(h+u)/2}) rotate(-90)`,"text-anchor":"middle"},a));return bo(`${o?`${o} `:""}by ${s} and ${a}`,0,j("g",{class:"marks"},b),j("g",{class:"frame"},k,x,I),E)}function yc(t,e){const n=[...new Set(t.rows.map(s=>s[e]??null))];return n.every(s=>typeof s=="number")?n.sort((s,a)=>s-a):n}const Qv={name:"heatmap",title:"Heat map",role:"paint",shelf:"Paint",summary:"A grid, a column of cells for each value of x and a row for each of y, each as deep as a third column: the hour of the day against the month.",words:["chart","graph","picture","plot","grid"],inputs:[{name:"table",label:"table",type:"table"},{name:"x",label:"across",type:"text",optional:!0,editor:{kind:"column",of:"table"}},{name:"y",label:"down",type:"text",optional:!0,editor:{kind:"column",of:"table"}},{name:"value",label:"as deep as",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0}}],outputs:[],run:t=>{const e=t.table,n=X(e,t.x,"across"),s=X(e,t.y,"down",{besides:[n.name]}),a=X(e,t.value,"as deep as",{numeric:!0,measured:!0,besides:[n.name,s.name]}),[o,r]=[yc(e,n.name),yc(e,s.name)];if(o.length*r.length>6e3)throw new Error(`${o.length} by ${r.length} cells are too many to see: group the rows first`);const i=new Map;for(const h of e.rows){const d=h[a.name];if(typeof d!="number")continue;const u=`${o.indexOf(h[n.name]??null)}:${r.indexOf(h[s.name]??null)}`,m=i.get(u)??{sum:0,count:0};i.set(u,{sum:m.sum+d,count:m.count+1})}const l=new Map([...i].map(([h,{sum:d,count:u}])=>[h,d/u]));return{painting:{html:Zv({xs:o.map(ft),ys:r.map(ft),values:l,x:n.name,y:s.name,...a.unit&&{unit:a.unit}}).html,caption:`${a.name} by ${n.name} and ${s.name}`,credits:Ln(e)},settled:{x:n.name,y:s.name,value:a.name}}}},ek={name:"histogram",title:"Histogram",role:"statistic",shelf:"Statistics",summary:"How a column's values are spread: its range cut into bins with round edges, and how many values fall in each.",words:["distribution","frequency","spread"],inputs:[{name:"table",label:"table",type:"table"},{name:"column",label:"column",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0}},{name:"bins",label:"about how many bins",type:"number",initial:12,editor:{kind:"number",min:2,max:60,step:1}}],outputs:[{name:"table",label:"table",type:"table"}],run:t=>{const e=t.table,n=X(e,t.column,"column",{numeric:!0,measured:!0}),s=e.rows.map(i=>i[n.name]).filter(i=>typeof i=="number");if(s.length===0)throw new Error(`${n.name} holds no numbers to spread`);const{ticks:a}=Nn(s,{count:Math.max(2,Math.round(Number(t.bins)))}),o=a.length>1?a:[a[0]??0,(a[0]??0)+1],r=o.slice(0,-1).map((i,l)=>{const c=o[l+1]??i,h=l===o.length-2;return{from:i,to:c,count:s.filter(d=>d>=i&&(d<c||h&&d<=c)).length}});return{outputs:{table:{columns:[{name:"from",kind:"number",key:!0,...n.unit&&{unit:n.unit}},{name:"to",kind:"number",key:!0},{name:"count",kind:"number"}],rows:r,...e.credits&&{credits:e.credits}}},said:`${r.length} bins of ${s.length} values`,settled:{column:n.name}}}};function sf(...t){const e=new Map;for(const n of t.flatMap(s=>s.credits??[]))e.has(n.said)||e.set(n.said,n);return[...e.values()]}function tk(t,e){const n=new Map(e.columns.map(o=>[o.name,o])),s=t.columns.filter(o=>n.has(o.name)),a=s.filter(o=>o.key&&n.get(o.name)?.key);return(a.length>0?a:s).map(o=>o.name)}const af={name:"join",title:"Join",role:"step",shelf:"Tables",summary:"Two tables side by side, a row for each pair of rows that agree on the columns joined on: the same year and month in both.",words:["combine","merge","match","lookup"],plain:{title:"Combine two tables"},inputs:[{name:"left",label:"left",type:"table"},{name:"right",label:"right",type:"table"},{name:"on",label:"on",type:"text",optional:!0,editor:{kind:"text"},hint:"the names of the columns to match, as: year month; the keys both have when left empty"}],outputs:[{name:"table",label:"table",type:"table"}],run:t=>{const[e,n]=[t.left,t.right],s=String(t.on??"").split(/[\s,]+/).filter(Boolean),a=s.length>0?s:tk(e,n);if(a.length===0)throw new Error("on: the two tables have no column in common to join on");for(const[d,u]of[[e,"left"],[n,"right"]]){const m=a.find(f=>!d.columns.some(p=>p.name===f));if(m)throw new Error(`on: the ${u} table has no column ${m}`)}const o=new Set(e.columns.map(d=>d.name)),r=new Map,i=[];for(const d of n.columns.filter(u=>!a.includes(u.name))){let u=d.name;for(let m=2;o.has(u);m+=1)u=`${d.name}${m}`;o.add(u),r.set(d.name,u),i.push({...d,name:u,joined:!0})}const l=d=>JSON.stringify(a.map(u=>d[u]??null)),c=new Map;for(const d of n.rows)c.set(l(d),[...c.get(l(d))??[],d]);const h=e.rows.flatMap(d=>(c.get(l(d))??[]).map(u=>({...d,...Object.fromEntries([...r].map(([m,f])=>[f,u[m]??null]))})));return{outputs:{table:{columns:[...e.columns,...i],rows:h,credits:sf(e,n)}},said:`${h.length} rows matched, of ${e.rows.length} and ${n.rows.length}`,settled:{on:a.join(" ")}}}},of={name:"keep",title:"Keep rows",role:"step",shelf:"Tables",summary:"Only the rows whose column is as asked: equal to a value, above or below it, between two, one of several, containing some words, holding something or nothing.",words:["filter","where","only","select","exclude","remove"],plain:{title:"Keep some rows"},inputs:[{name:"table",label:"table",type:"table"},{name:"column",label:"column",type:"text",optional:!0,editor:{kind:"column",of:"table"}},{name:"is",label:"is",type:"text",initial:"equals",editor:{kind:"choice",choices:Object.entries(st).map(([t,e])=>({value:t,label:e.label}))}},{name:"value",label:"value",type:"text",initial:"",editor:{kind:"values",of:"table",column:"column",test:"is"},hint:"a number or a word; two, for between, as 2000 2020; several, for one of, as 6 7 8"}],outputs:[{name:"table",label:"table",type:"table"}],run:t=>{const e=t.table,n=X(e,t.column,"column"),{rows:s,asked:a}=Ki(e.rows,n.name,t.is,t.value);return{outputs:{table:{...e,rows:s}},said:`${s.length} of ${e.rows.length} rows${a?"":" · choose a value"}`,settled:{column:n.name}}},refit:(t,e,n)=>{const s=n.table;return s?bm(s,t,e,n,a=>X(s,a,"column")):void 0}},ca=8,bc=16,vc=6.2;function rf(t){if(t.length<2)return{markup:j("g",{class:"legend"}),height:0};const[e,n]=[Mt.pad.left,Mt.width-Mt.pad.right];let[s,a]=[e,0];const o=l=>{s+l>n&&s>e&&([s,a]=[e,a+1]);const c={x:s,y:Mt.height+4+a*bc};return s+=l+14,c},r=t.slice(0,ca).map((l,c)=>{const h=l.length>24?`${l.slice(0,23)}…`:l,d=o(14+h.length*vc);return j("g",{class:`entry bp-s${c%ca}`},j("rect",{x:d.x,y:d.y,width:10,height:10,rx:2}),j("text",{x:d.x+14,y:d.y+9},h))}),i=t.length>ca?[`+${t.length-ca} more`].map(l=>j("text",{class:"more",...(c=>({x:c.x,y:c.y+9}))(o(l.length*vc))},l)):[];return{markup:j("g",{class:"legend"},r,i),height:(a+1)*bc+6}}const nk=60,da=t=>Math.round(t*10)/10;function sk({series:t,x:e,y:n,unit:s}){const a=t.flatMap(l=>l.points),o=dl({label:e,scale:Nn(a.map(([l])=>l))},{label:s?`${n} (${s})`:n,scale:Nn(a.map(([,l])=>l))}),r=t.map((l,c)=>{const h=l.points.slice(1).map(([f],p)=>f-(l.points[p]?.[0]??f)),d=h.length>0?[...h].sort((f,p)=>f-p)[Math.floor(h.length/2)]??0:0,u=l.points.map(([f,p],g)=>`${g>0&&f-(l.points[g-1]?.[0]??f)>d*1.5||g===0?"M":"L"}${da(o.x(f))} ${da(o.y(p))}`).join(" "),m=l.points.length<=nk?l.points.map(([f,p])=>j("circle",{class:"dot",cx:da(o.x(f)),cy:da(o.y(p)),r:2.4},j("title",{},`${l.name?`${l.name}, `:""}${se(f)}: ${se(p)}${s?` ${s}`:""}`))):[];return j("g",{class:`series bp-s${c%8}`,"data-key":`line:${l.name}`},j("path",{class:"line",d:u}),m)}),i=rf(t.map(l=>l.name));return bo(`${n} by ${e}${t.length>1?`, ${t.length} lines`:""}`,i.height,o.grid,j("g",{class:"marks"},r),i.markup)}function lf(t,e){const n=[...new Set(e)],{order:s}=t;if(!s)return n;const a=o=>s.includes(o)?s.indexOf(o):s.length;return n.map((o,r)=>({name:o,first:r})).sort((o,r)=>a(o.name)-a(r.name)||o.first-r.first).map(({name:o})=>o)}const ak={name:"lines",title:"Lines",role:"paint",shelf:"Paint",summary:"A line of one column along another — and of a second, given one — or a line for each value of a third: NO2 by year, a line a station.",words:["chart","graph","picture","plot"],plain:{title:"Line chart"},inputs:[{name:"table",label:"table",type:"table"},{name:"x",label:"along",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0}},{name:"y",label:"of",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0}},{name:"and",label:"and of",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0}},{name:"split",label:"a line for each",type:"text",optional:!0,editor:{kind:"column",of:"table"}}],outputs:[],run:t=>{const e=t.table,n=X(e,t.x,"along",{numeric:!0}),s=X(e,t.y,"of",{numeric:!0,measured:!0,besides:[n.name]}),a=t.split?X(e,t.split,"a line for each"):void 0,o=t.and&&!a?X(e,t.and,"and of",{numeric:!0}):void 0,r=(c,h,d)=>{const{xs:u,ys:m}=vo({...e,rows:h},n.name,d);return{name:c,points:u.map((f,p)=>[f,m[p]??0]).sort((f,p)=>f[0]-p[0])}},i=a?lf(a,e.rows.map(c=>ft(c[a.name]))).map(c=>r(c,e.rows.filter(h=>ft(h[a.name])===c),s.name)):[r(s.name,e.rows,s.name),...o?[r(o.name,e.rows,o.name)]:[]];return{painting:{html:sk({series:i,x:n.name,y:o?s.unit??"":s.name,...s.unit&&!o&&{unit:s.unit}}).html,caption:`${s.name}${o?` and ${o.name}`:""} along ${n.name}${a?`, a line for each ${a.name}`:""}`,credits:Ln(e)},settled:{x:n.name,y:s.name}}}},ok={name:"note",title:"Note",role:"note",shelf:"Notes",summary:"Words on the canvas, for whoever reads the blueprint next.",words:["comment","annotation","label"],plain:{summary:"Words in the drawing, for whoever reads the blueprint next."},inputs:[{name:"text",label:"",type:"text",initial:"",editor:{kind:"text",lines:4}}],outputs:[],run:()=>({said:""})};function rk(t,e,n){return j("div",{class:"bp-readout"},j("span",{class:"value"},se(t)),e?j("span",{class:"unit"},` ${e}`):null,n?j("p",{class:"about"},n):null)}const ik={name:"readout",title:"Number",role:"paint",shelf:"Paint",summary:"One number on the board, large: a correlation, a trend, a count.",words:["figure","answer","result"],plain:{summary:"One number among the answers, large: a correlation, a trend, a count."},inputs:[{name:"value",label:"value",type:"number"},{name:"unit",label:"unit",type:"text",optional:!0,editor:{kind:"text"}},{name:"about",label:"what it is",type:"text",optional:!0,editor:{kind:"text"}}],outputs:[],run:t=>{const e=Number(t.value),n=t.unit?String(t.unit):void 0,s=t.about?String(t.about):void 0;return{painting:{html:rk(e,n,s).html},said:`${se(e)}${n?` ${n}`:""}`}}},wn=t=>Math.round(t*10)/10;function lk({points:t,groups:e=[],x:n,y:s,fit:a}){const o=dl({label:n,scale:Nn(t.map(h=>h.x))},{label:s,scale:Nn(t.map(h=>h.y))}),r=t.map(h=>j("circle",{class:`dot bp-s${(h.group??0)%8}`,"data-key":`dot:${h.key}`,cx:wn(o.x(h.x)),cy:wn(o.y(h.y)),r:3.2},j("title",{},`${h.label??h.key}: ${se(h.x)}, ${se(h.y)}`))),i=t.map(h=>h.x),l=a&&Number.isFinite(a.slope)&&t.length>1?j("line",{class:"fit","data-key":"fit",x1:wn(o.x(Math.min(...i))),y1:wn(o.y(a.intercept+a.slope*Math.min(...i))),x2:wn(o.x(Math.max(...i))),y2:wn(o.y(a.intercept+a.slope*Math.max(...i)))}):null,c=rf(e);return bo(`${s} against ${n}, ${t.length} points`,c.height,o.grid,j("g",{class:"marks"},r),l??j("g",{}),c.markup)}const hk=5e3,hf={name:"scatter",title:"Scatter",role:"paint",shelf:"Paint",summary:"Two columns against each other, a dot a row, with the line fitted through them: what goes with what.",words:["chart","graph","picture","plot","dots"],plain:{title:"Scatter chart"},inputs:[{name:"table",label:"table",type:"table"},{name:"x",label:"x",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0}},{name:"y",label:"y",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0}},{name:"colour",label:"coloured by",type:"text",optional:!0,editor:{kind:"column",of:"table"}},{name:"label",label:"named by",type:"text",optional:!0,editor:{kind:"column",of:"table"}},{name:"fit",label:"fitted line",type:"flag",initial:!0,editor:{kind:"flag"}}],outputs:[],run:t=>{const e=t.table,n=X(e,t.x,"x",{numeric:!0,measured:!0}),s=X(e,t.y,"y",{numeric:!0,measured:!0,besides:[n.name]}),a=t.colour?X(e,t.colour,"coloured by"):void 0,o=t.label?X(e,t.label,"named by"):void 0,{xs:r,ys:i,rows:l}=vo(e,n.name,s.name);if(l.length>hk)throw new Error(`${l.length} dots are too many to see: keep some rows first`);const c=a?lf(a,l.map(p=>ft(p[a.name]))):[],h=l.map((p,g)=>({x:r[g]??0,y:i[g]??0,key:o?ft(p[o.name]):String(g),...o&&{label:ft(p[o.name])},...a&&{group:c.indexOf(ft(p[a.name]))}})),d=eo(r,i),u=t.fit===!0&&Number.isFinite(d.slope),m=lk({points:h,groups:c,x:`${n.name}${n.unit?` (${n.unit})`:""}`,y:`${s.name}${s.unit?` (${s.unit})`:""}`,...u&&{fit:d}}).html,f=`${s.name} against ${n.name}, ${h.length} rows${Number.isFinite(d.r)?`, r = ${se(d.r)}`:""}`;return{painting:{html:m,caption:f,credits:Ln(e)},settled:{x:n.name,y:s.name}}}},yi={name:"season",title:"Take the season out",role:"step",shelf:"Tables",summary:"Each value less the mean of its month, so what is left is how unusual it was for the time of year.",words:["usual","seasonal","anomaly","normal"],inputs:[{name:"table",label:"table",type:"table"},{name:"column",label:"column",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0},hint:"left empty, every column of what was measured"},{name:"by",label:"by",type:"text",initial:"month",editor:{kind:"column",of:"table"}}],outputs:[{name:"table",label:"table",type:"table"}],run:t=>{const e=t.table,n=X(e,t.by,"by"),s=t.column?[X(e,t.column,"column",{numeric:!0})]:e.columns.filter(l=>l.kind==="number"&&!l.key&&l.name!==n.name),a=new Set(s.map(l=>l.name)),o=new Map(s.map(l=>{const c=new Map;for(const h of e.rows){const d=h[l.name];if(typeof d!="number")continue;const u=c.get(h[n.name])??{sum:0,count:0};c.set(h[n.name],{sum:u.sum+d,count:u.count+1})}return[l.name,new Map([...c].map(([h,{sum:d,count:u}])=>[h,d/u]))]})),r=e.rows.map(l=>({...l,...Object.fromEntries([...a].map(c=>{const h=l[c],d=o.get(c)?.get(l[n.name]);return[c,typeof h=="number"&&d!==void 0?Math.round((h-d)*1e9)/1e9:null]}))})),i=e.columns.map(l=>a.has(l.name)?{...l,about:`${l.name} less its ${n.name}'s mean`}:l);return{outputs:{table:{...e,columns:i,rows:r}},settled:{by:n.name}}}};function cf(t,e){const n=t.rows.slice(0,Math.max(0,e)),s=j("tr",{},t.columns.map(r=>j("th",{class:r.kind==="number"?"number":void 0},r.name,r.unit?j("span",{class:"unit"},` ${r.unit}`):null))),a=n.map(r=>j("tr",{},t.columns.map(i=>{const l=r[i.name];return j("td",{class:i.kind==="number"?"number":void 0},l==null?"":typeof l=="number"?se(l):l)}))),o=t.rows.length-n.length;return j("div",{class:"bp-table"},j("table",{},j("thead",{},s),j("tbody",{},a)),o>0?j("p",{class:"more"},`and ${o} ${o===1?"row":"rows"} more`):null)}const ck={name:"show-table",title:"Table",role:"paint",shelf:"Paint",summary:"A table on the board, as a table: its first rows, every column.",words:["view","list"],plain:{summary:"A table among the answers, as a table: its first rows, every column."},inputs:[{name:"table",label:"table",type:"table"},{name:"rows",label:"rows shown",type:"number",initial:12,editor:{kind:"number",min:1,max:200,step:1}}],outputs:[],run:t=>{const e=t.table,n=Math.max(1,Math.round(Number(t.rows)));return{painting:{html:cf(e,n).html,caption:`${e.rows.length} rows of ${e.columns.map(s=>s.name).join(", ")}`,credits:Ln(e)}}}};function kc(t,e){return t==null?e==null?0:1:e==null?-1:typeof t=="number"&&typeof e=="number"?t-e:String(t).localeCompare(String(e))}const dk={name:"sort",title:"Sort",role:"step",shelf:"Tables",summary:"The rows in the order of a column, rising or falling.",words:["order","arrange","ascending","descending"],inputs:[{name:"table",label:"table",type:"table"},{name:"by",label:"by",type:"text",optional:!0,editor:{kind:"column",of:"table"}},{name:"order",label:"order",type:"text",initial:"rising",editor:{kind:"choice",choices:[{value:"rising",label:"rising"},{value:"falling",label:"falling"}]}}],outputs:[{name:"table",label:"table",type:"table"}],run:t=>{const e=t.table,n=X(e,t.by,"by"),s=t.order==="falling"?-1:1,a=[...e.rows].sort((o,r)=>{const[i,l]=[o[n.name],r[n.name]];return i==null||l===null||l===void 0?kc(i,l):s*kc(i,l)});return{outputs:{table:{...e,rows:a}},settled:{by:n.name}}}},uk={name:"stack",title:"Stack",role:"step",shelf:"Tables",summary:"The rows of one table under the other's, with a column, from, that says which each came from.",words:["append","union","concatenate"],inputs:[{name:"a",label:"first",type:"table"},{name:"b",label:"second",type:"table"},{name:"a-name",label:"first is",type:"text",initial:"first"},{name:"b-name",label:"second is",type:"text",initial:"second"}],outputs:[{name:"table",label:"table",type:"table"}],run:t=>{const[e,n]=[t.a,t.b],s=[{name:"from",kind:"text",key:!0}];for(const o of[...e.columns,...n.columns])s.some(r=>r.name===o.name)||s.push(o);const a=(o,r)=>o.rows.map(i=>Object.fromEntries(s.map(l=>[l.name,l.name==="from"?r:i[l.name]??null])));return{outputs:{table:{columns:s,rows:[...a(e,String(t["a-name"])),...a(n,String(t["b-name"]))],credits:sf(e,n)}}}}},$c=[["mean","mean"],["median","median"],["lowest","lowest"],["highest","highest"],["deviation","deviation"],["count","count"]],mk={name:"summary",title:"Sum up",role:"statistic",shelf:"Statistics",summary:"A column in a few figures: the mean, the median, the lowest and highest, the standard deviation, and how many.",words:["average","mean","median","minimum","maximum","statistics"],inputs:[{name:"table",label:"table",type:"table"},{name:"column",label:"column",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0}}],outputs:[...$c.map(([t,e])=>({name:t,label:e,type:"number"})),{name:"table",label:"as a table",type:"table"}],run:t=>{const e=t.table,n=X(e,t.column,"column",{numeric:!0,measured:!0}),s=Vt(e.rows.map(o=>o[n.name]).filter(o=>typeof o=="number")),a={columns:[{name:"figure",kind:"text",key:!0},{name:n.name,kind:"number",...n.unit&&{unit:n.unit}}],rows:$c.map(([o])=>({figure:o,[n.name]:Number.isFinite(s[o])?s[o]:null})),...e.credits&&{credits:e.credits}};return{outputs:{...s,table:a},said:`mean ${se(s.mean)}${n.unit?` ${n.unit}`:""} of ${s.count}`,settled:{column:n.name}}}},fk={name:"top",title:"Top rows",role:"step",shelf:"Tables",summary:"The rows with the most of a column, or the least, as many as asked: of the whole table, or of each group of rows that share a column.",words:["most","largest","highest","biggest","best","rank","least","lowest","smallest"],inputs:[{name:"table",label:"table",type:"table"},{name:"by",label:"by",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0}},{name:"count",label:"how many",type:"number",initial:10,editor:{kind:"number",min:1,max:100,step:1}},{name:"end",label:"with the",type:"text",initial:"highest",editor:{kind:"choice",choices:[{value:"highest",label:"most"},{value:"lowest",label:"least"}]}},{name:"per",label:"in each",type:"text",optional:!0,editor:{kind:"column",of:"table"},hint:"as many from each group of rows that share this column, a group after another; from the whole table when left empty"}],outputs:[{name:"table",label:"table",type:"table"}],run:t=>{const e=t.table,n=X(e,t.by,"by",{numeric:!0,measured:!0}),s=t.per?X(e,t.per,"in each"):void 0,a=t.end==="lowest"?1:-1,o=Math.max(0,Math.round(Number(t.count))),r=new Map;for(const l of e.rows.filter(c=>typeof c[n.name]=="number")){const c=s&&l[s.name];r.set(c,[...r.get(c)??[],l])}const i=[...r.entries()].sort(([l],[c])=>nf(l,c)).flatMap(([,l])=>[...l].sort((c,h)=>a*(Number(c[n.name])-Number(h[n.name]))).slice(0,o));return{outputs:{table:{...e,rows:i}},settled:{by:n.name}}}},xc=t=>`${t>0?"+":""}${se(t)}`,pk={name:"trend",title:"Trend",role:"statistic",shelf:"Statistics",summary:"Which way a column goes along another, most often the years: the slope of the line fitted through it, a step and ten steps of x.",words:["slope","change","rise","regression","decade"],plain:{title:"Straight-line trend"},inputs:[{name:"table",label:"table",type:"table"},{name:"x",label:"along",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0}},{name:"y",label:"of",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0}}],outputs:[{name:"per-ten",label:"for each ten",type:"number"},{name:"slope",label:"for each one",type:"number"},{name:"change",label:"over it all",type:"number"}],run:t=>{const e=t.table,n=X(e,t.x??(e.columns.some(h=>h.name==="year")?"year":void 0),"along",{numeric:!0}),s=X(e,t.y,"of",{numeric:!0,measured:!0,besides:[n.name]}),{xs:a,ys:o}=vo(e,n.name,s.name),r=eo(a,o);if(!Number.isFinite(r.slope))throw new Error(`a trend needs at least two different ${n.name}s with a ${s.name}`);const i=r.slope*10,l=s.unit?` ${s.unit}`:"",c=n.name==="year"?`${xc(i)}${l} a decade`:`${xc(i)}${l} for each ten of ${n.name}`;return{outputs:{"per-ten":i,slope:r.slope,change:r.slope*(Math.max(...a)-Math.min(...a))},said:c,settled:{x:n.name,y:s.name}}}},gk=t=>t.includes("	")?"	":t.includes(";")?";":",",Tc=(t,e)=>t.split(e).flatMap(n=>n.split("	")).map(n=>n.trim()),Sc=(t,e)=>`${t} ${e}${t===1?"":"s"}`;function Is(t){let e=t.length;for(;e>0&&t[e-1]==="";)e-=1;return t.slice(0,e)}function wk(t){const e=t.replace(/\s+/g," ").trim();return e.length>40?`${e.slice(0,40).trimEnd()}…`:e}const Mc=t=>Is(t).map(e=>e.toLowerCase().replace(/\s+/g," ")).join("	");function yk(t,e){return t.slice(0,Math.max(Is(t).length,Math.min(t.length,e))).map((n,s)=>n||`column${s+1}`)}const df=(t,e)=>t.length>=e.length&&Is(t).length<=e.length;function bk(t,e,n){const s=t.filter(({values:a})=>df(a,e)&&n(a[0]??""));return e.map((a,o)=>{const r=s.map(({values:i})=>i[o]??"").filter(i=>i!=="");return r.length>0&&r.every(n)})}function vk(t,e,n,s){const a=bk(t,n,s),o=i=>i!==""&&!s(i),r=i=>{if(!df(i,n))return`${Sc(Is(i).length,"value")}, where the first line has ${Sc(n.length,"name")}`;if(Mc(i)===Mc(e))return"the first line's names again";const l=i.filter((c,h)=>h>0&&a[h]);if(!s(i[0]??"")&&l.length>0&&l.every(o))return"a line of names, among rows of numbers"};for(const{line:i,number:l,values:c}of t){const h=r(c);if(h)throw new Error(`line ${l} does not read: ${wk(i)} (${h})`)}return t.map(({values:i})=>i)}const kk=t=>typeof t=="number"&&Number.isInteger(t)&&t>=1e3&&t<=2999,$k=new Set(["year","years","yr","any","anys","año","años","ano","anos","année","années","annee","annees","jahr","jahre","anno","anni"]);function xk(t,e){const n=a=>e.length>0&&e.every(o=>kk(o[a]??null)),s=t.findIndex(a=>$k.has(a.toLowerCase())&&n(a));return s>=0?s:t[0]!==void 0&&n(t[0])?0:-1}const Tk={name:"your-data",title:"Your numbers",role:"source",shelf:"Tables",summary:"A table you paste as text, a first line of names, then a line a row: your own numbers, beside the site's.",words:["paste","import","csv","spreadsheet","data"],inputs:[{name:"text",label:"",type:"text",initial:`year, value
2024, 1
2025, 2`,editor:{kind:"text",lines:5,pasted:!0}}],outputs:[{name:"table",label:"table",type:"table"}],run:t=>{const[e,...n]=String(t.text??"").split(/\r?\n/).map((p,g)=>({line:p,number:g+1})).filter(({line:p})=>p.trim()!==""),s=gk(e?.line??""),a=s!==",",o=p=>Number(a?p.replace(",","."):p),r=p=>p!==""&&Number.isFinite(o(p)),i=n.map(({line:p,number:g})=>({line:p,number:g,values:Tc(p,s)})),l=Tc(e?.line??"",s),c=yk(l,i.reduce((p,g)=>Math.max(p,Is(g.values).length),0));if(c.length===0)throw new Error("paste a table: a first line of names, then a line a row");const h=vk(i,l,c,r),d=c.map((p,g)=>h.every(w=>(w[g]??"")===""||r(w[g]??""))),u=h.map(p=>Object.fromEntries(c.map((g,w)=>[g,(p[w]??"")===""?null:d[w]?o(p[w]??""):p[w]??""]))),m=xk(c,u);return{outputs:{table:{columns:c.map((p,g)=>({name:p,kind:d[g]?"number":"text",...g===m&&{key:!0}})),rows:u,credits:[{said:"Your own numbers."}]}}}}},uf=[Tk,of,dk,fk,Vv,af,uk,Kv,yi,mk,tf,pk,ek,Gv,ak,hf,Qv,ck,ik,_v,ok];function to(t,e,n){return e===n||t.types.get(e)?.becomes?.[n]!==void 0}const Pa=t=>t.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);function Sk(t){return t.length<=3||!t.endsWith("s")?[t]:[t,t.slice(0,-1),...t.endsWith("es")?[t.slice(0,-2)]:[],...t.endsWith("ies")?[`${t.slice(0,-3)}y`]:[]]}function Mk(t){const e=[...Pa(t.title),...Pa(t.name),...t.words??[]],n=`${e.join(" ")} ${t.shelf} ${t.summary}`.toLowerCase();return{names:e,line:n,said:Pa(n)}}function Ak({names:t,line:e,said:n},s){const a=Sk(s);if(a.some(o=>t.includes(o)))return 2;if(t.some(o=>o.startsWith(s)))return 1;if(e.includes(s)||a.some(o=>n.includes(o)))return 0}function Ek(t,e,n){if(!n)return{kind:e};if(n.side==="output"&&e.role==="dial")return;const s=n.side==="output"?e.inputs.find(a=>to(t,n.type,a.type)):e.outputs.find(a=>to(t,a.type,n.type));return s&&{kind:e,pin:s.name}}function Ok(t,e,n){const s=Pa(e);return[...t.kinds.values()].flatMap(a=>{const o=Mk(a),r=s.map(l=>Ak(o,l)),i=r.every(l=>l!==void 0)?Ek(t,a,n):void 0;return i?[{offer:i,weight:r.reduce((l,c)=>l+(c??0),0)}]:[]}).sort((a,o)=>o.weight-a.weight).map(({offer:a})=>a)}function Ik(t,e){const n=new Set(uf.map(a=>e.kinds.get(a.name)?.shelf??a.shelf)),s=[...new Set(t.map(a=>a.kind.shelf))];return[...s.filter(a=>!n.has(a)),...s.filter(a=>n.has(a))]}function Ck(t,e,n){const{kind:s}=t,a=(l,c)=>y("span",{class:"wb-menu-pin"},y("span",{class:"wb-dot",style:`--pin: var(${e.types.get(c)?.colour??"--dim"})`,"aria-hidden":"true"}),l),o=l=>l.flatMap((c,h)=>[...h>0?[", "]:[],a(c.label||c.name,c.type)]),r=s.outputs.length>0?["gives ",...o(s.outputs)]:s.role==="paint"?[n.menu.paints]:[],i=s.role==="dial"?[n.menu.turned]:s.inputs.length>0?["takes ",...o(s.inputs)]:["takes nothing"];return y("p",{class:"wb-menu-pins"},...i,...r.length>0?[" · ",...r]:[])}function Nk(t,e){const n=s=>s.hint??(s.optional&&typeof s.editor=="object"&&s.editor.kind==="column"?"chosen for you when left empty":void 0);return y("ul",{class:"wb-menu-inputs"},...t.kind.inputs.map(s=>y("li",{},y("span",{class:"wb-dot",style:`--pin: var(${e.types.get(s.type)?.colour??"--dim"})`,"aria-hidden":"true"}),s.label||s.name,n(s)?` — ${n(s)}`:"")))}function mf(t,e,n,s,a,o,r=()=>[],i=Lt){const l=y("input",{type:"search",placeholder:s?`What does ${e.types.get(s.type)?.label??s.type} go ${s.side==="output"?"into":"come from"}?`:i.menu.search,"aria-label":i.menu.searchLabel,spellcheck:!1}),c=y("ul",{role:"listbox","aria-label":i.menu.listLabel}),h=y("div",{class:"wb-menu-about"}),d=n.height===void 0?"":` max-height: ${Math.round(n.height)}px;`,u=y("div",{class:n.side?"wb-menu side":"wb-menu",role:"dialog","aria-label":i.menu.label,style:`left: ${Math.round(n.left)}px; top: ${Math.round(n.top)}px;${d}`},l,c,h);let m=[],f=0;const p=jt(t.ownerDocument),g=x=>{f=Math.max(0,Math.min(m.length-1,x));for(const I of c.querySelectorAll("[role=option]"))I.setAttribute("aria-selected",String(Number(I.dataset.at)===f));const T=m[f],$=T?r(T.kind):[],E=T&&n.side?[Nk(T,e),...$.length>0?[y("p",{class:"wb-menu-seen"},`In the examples: ${$.join(", ")}.`)]:[]]:[];h.replaceChildren(...T?[y("p",{},T.kind.summary),Ck(T,e,i),...E]:[y("p",{},"Nothing fits. Try other words.")]),c.querySelector(`[data-at="${f}"]`)?.scrollIntoView?.({block:"nearest"})},w=()=>{const x=Ok(e,l.value,s),T=l.value.trim();m=T?x:Ik(x,e).flatMap(I=>x.filter(P=>P.kind.shelf===I));const $=[];let E="";m.forEach((I,P)=>{!T&&I.kind.shelf!==E&&(E=I.kind.shelf,$.push(y("li",{class:"wb-shelf",role:"presentation"},E))),$.push(y("li",{role:"option","data-at":P,"data-kind":I.kind.name,class:`wb-role-${I.kind.role}`},y("span",{class:"wb-glyph","aria-hidden":"true"}),y("span",{class:"wb-offer"},I.kind.title)))}),c.replaceChildren(...$),g(0)},b=x=>{p(u),u.remove(),t.ownerDocument.removeEventListener("pointerdown",k,!0),o(x)},v=x=>{const T=m[x];T&&(b(),a(T))},k=x=>{u.contains(x.target)||b(x)};return l.addEventListener("input",w),u.addEventListener("keydown",x=>{if(x.stopPropagation(),x.key==="ArrowDown")g(f+1);else if(x.key==="ArrowUp")g(f-1);else if(x.key==="Enter")v(f);else if(x.key==="Escape")b();else return x.key==="Tab"?b():void 0;x.preventDefault()},!0),u.addEventListener("mousedown",x=>{x.target!==l&&x.preventDefault()}),c.addEventListener("pointermove",x=>{const T=x.target.closest("[role=option]");T&&Number(T.dataset.at)!==f&&g(Number(T.dataset.at))}),u.addEventListener("wheel",x=>x.stopPropagation()),c.addEventListener("click",x=>{const T=x.target.closest("[role=option]");T&&v(Number(T.dataset.at))}),t.append(u),w(),l.focus(),t.ownerDocument.addEventListener("pointerdown",k,!0),()=>b()}const jk=/^[A-Za-z_][\w-]*$/,Lk=/^[a-z][a-z0-9-]*$/,Pk=/^([a-z][a-z0-9-]*):(.*)$/,Fk=/^([A-Za-z_][\w-]*?)(?:\.([a-z][a-z0-9-]*))?$/,Bk={n:`
`,'"':'"',"\\":"\\"},Rk="a line names a kind of node, as in: heat = weather-months station: D5";function Dk(t){const e=[];let n=0;for(;n<t.length;){const s=t[n]??"";if(/\s/.test(s))n+=1;else{if(s==="#")break;if(s==='"'){let a="";for(n+=1;t[n]!=='"';n+=1){if(n>=t.length)return"a quote is not closed";t[n]==="\\"?(n+=1,a+=Bk[t[n]??""]??t[n]??""):a+=t[n]}n+=1,e.push({text:a,quoted:!0})}else{const a=n;for(;n<t.length&&!/[\s"]/.test(t[n]??"");)n+=1;e.push({text:t.slice(a,n),quoted:!1})}}}return e}function Wk(t,e){const n=t[1]?.text==="="&&!t[1].quoted,s=n?t[0]:void 0;if(s&&(s.quoted||!jk.test(s.text)))return`${s.text} cannot name a node: a name is letters, digits and dashes`;const a=t[n?2:0];if(!a||a.quoted||!Lk.test(a.text))return Rk;let o=n?3:1;const r=t[o]?.quoted?t[o]?.text:void 0;r!==void 0&&(o+=1);const i=[];let l;for(;o<t.length;){const c=t[o];if(!c.quoted&&c.text==="@"){const[m,f]=[Number(t[o+1]?.text),Number(t[o+2]?.text)];if(!Number.isFinite(m)||!Number.isFinite(f)||o+3!==t.length)return"@ ends a line with where the node stands: @ 40 120";l={x:m,y:f};break}const h=c.quoted?null:Pk.exec(c.text);if(!h)return`${c.text} is not an input and its value, as in: station: D5`;const d=h[2]??"",u=d!==""?{text:d,quoted:!1}:t[o+1];if(!u)return`${h[1]}: has no value`;i.push({name:h[1]??"",value:u}),o+=d!==""?1:2}return{line:e,...s&&{id:s.text},kind:a.text,...r!==void 0&&{title:r},args:i,...l&&{at:l}}}function Hk(t,e,n){const{text:s}=e;return t.type==="number"?Number.isFinite(Number(s))&&s.trim()!==""?Number(s):{problem:`${t.name} takes a number, not ${s}`}:t.type==="flag"?/^(yes|true|on)$/.test(s)?!0:/^(no|false|off)$/.test(s)?!1:{problem:`${t.name} takes yes or no, not ${s}`}:t.type==="text"?s:{problem:`${t.name} takes ${n}, wired from a node: ${s} names none`}}function qk(t,e){if(t==="text")return e;if(t==="flag")return/^(yes|true|on)$/.test(e);const n=Number(e);return t==="number"||Number.isFinite(n)&&e.trim()!==""?n:e}function jn(t,e){const n=[],s=[],a=new Set;t.split(/\r?\n/).forEach((d,u)=>{const m=Dk(d);if(Array.isArray(m)&&m.length===0)return;const f=typeof m=="string"?m:Wk(m,u+1);typeof f=="string"?n.push({line:u+1,message:f}):f.id!==void 0&&a.has(f.id)?n.push({line:u+1,message:`${f.id} is the name of another node already`}):(f.id!==void 0&&a.add(f.id),s.push(f))});const o=s.map(d=>{if(d.id!==void 0)return d.id;let u=d.kind;for(let m=2;a.has(u);m+=1)u=`${d.kind}-${m}`;return a.add(u),u}),r=new Map(s.map((d,u)=>[o[u],e.kinds.get(d.kind)])),i=[],l=[],c=new Map,h=s.map((d,u)=>{const m=o[u],f=e.kinds.get(d.kind),p={};c.set(m,p);for(const{name:g,value:w}of d.args){const b=f?.inputs.find($=>$.name===g);if(f&&!b){n.push({line:d.line,message:`${d.kind} takes no ${g}`});continue}const v=w.quoted?null:Fk.exec(w.text),k=v?.[1],x=typeof b?.editor=="object"&&(b.editor.kind==="column"||b.editor.kind==="text")&&v?.[2]===void 0;if(k!==void 0&&k!==m&&r.has(k)&&!x){const $=v?.[2]??r.get(k)?.outputs[0]?.name??"value",E=r.get(k)?.outputs.find(I=>I.name===$)?.type;if(!b||!E||to(e,E,b.type)){i.push({from:{node:k,pin:$},to:{node:m,pin:g}});continue}}if(!b){p[g]=w.text;continue}if(b.type==="value"){l.push({node:m,pin:g,text:w.text});continue}const T=Hk(b,w,e.types.get(b.type)?.label??b.type);typeof T=="object"?n.push({line:d.line,message:T.problem}):p[g]=T}return{id:m,kind:d.kind,x:d.at?.x??0,y:d.at?.y??0,...d.title!==void 0&&{title:d.title},values:p}});for(const{node:d,pin:u,text:m}of l){const f=i.find(w=>w.from.node===d),p=f?r.get(f.to.node)?.inputs.find(w=>w.name===f.to.pin)?.type:void 0,g=c.get(d);g&&(g[u]=qk(p,m))}return n.sort((d,u)=>d.line-u.line),{blueprint:{nodes:h,wires:i},problems:n,placed:s.every(d=>d.at!==void 0)}}function ff(t,e,n,s=()=>{},a=Lt){const o=y("textarea",{class:"wb-text-area",spellcheck:!1,"aria-label":"The blueprint as text",rows:14});o.value=e.draft?.typed??e.text;let r=e.draft?.over??e.text;const i=y("p",{class:"wb-text-help wb-text-draft","aria-live":"polite"},e.draft?a.draft(e.draft.over!==e.text):"");i.hidden=!e.draft;const l=y("ul",{class:"wb-problems","aria-live":"polite"}),c=y("button",{type:"button",class:"wb-apply"},"Apply"),h=y("button",{type:"button",title:"Throw away what was typed, and show the blueprint's text again"},"Throw away"),d=y("button",{type:"button"},"Close"),u=y("button",{type:"button"},"Copy"),m=y("div",{class:"wb-text",role:"dialog","aria-label":"The blueprint as text"},y("p",{class:"wb-text-help"},a.text.before,y("code",{},a.text.line),a.text.after),i,o,l,y("div",{class:"wb-text-buttons"},c,u,h,d)),f=()=>o.value!==e.text,p=v=>{const k=jn(o.value,e.kit),x=k.problems.map(T=>y("li",{},`line ${T.line}: ${T.message}`));return l.replaceChildren(...v===void 0?[]:[y("li",{},a.notApplied(v))],...x),h.disabled=!f(),k.problems.map(T=>T.line)},g=jt(t.ownerDocument);let w=!0;const b=(v=!0)=>{w&&(w=!1,g(m),m.remove(),n.kept(v&&f()?{typed:o.value,over:r}:null),s())};return o.addEventListener("input",()=>p()),o.addEventListener("keydown",v=>{v.stopPropagation(),v.key==="Escape"&&b()}),m.addEventListener("keydown",v=>{v.key==="Escape"&&(v.stopPropagation(),v.preventDefault(),b())}),c.addEventListener("click",()=>{const v=p();if(v.length===0)return b(!1),n.applied(o.value);const k=Math.min(...v);p(k);const x=o.value.split(`
`).slice(0,k).join(`
`).length;o.focus(),o.setSelectionRange(x,x)}),h.addEventListener("click",()=>{o.value=e.text,r=e.text,i.hidden=!0,n.kept(null),p(),o.focus()}),d.addEventListener("click",()=>b()),u.addEventListener("click",()=>{navigator.clipboard?.writeText(o.value).then(()=>{u.textContent="Copied"})}),t.append(m),p(),o.focus(),()=>b()}const zk=new Map([["z","undo"],["y","redo"],["d","duplicate"],["a","all"]]),Gk=new Map([[" ","add"],["a","add"],["f","fit"]]);function pf(t,e){const n=t.key.toLowerCase();if(t.isComposing||n==="tab")return null;if(n==="escape")return"let-go";if(e==="panel")return null;if(e!=="field"&&(n==="delete"||n==="backspace"))return"remove";if(t.altKey)return null;if(t.ctrlKey||t.metaKey){const s=n==="z"&&t.shiftKey?"redo":zk.get(n)??null;return e!=="field"||s==="undo"||s==="redo"?s:null}return e==="field"||e==="control"&&n===" "?null:Gk.get(n)??null}const _k=40,Ac=new Set(["below","at-most","above","at-least"]),Uk=t=>t!=null&&t!=="";function gf(t,e,n,s){const a=s?.get(t.id);if(a?.state!=="done"&&a?.state!=="failed")return;const o=n.kinds.get(t.kind)?.inputs.find(i=>i.name===e),r=a.inputs[e];if(!(!o||r===void 0))return o.type==="table"?r:n.types.get(o.type)?.becomes?.table?.(r)}function Yk(t,e,n){return`from ${se(e)} to ${se(n)}${t.unit?` ${t.unit}`:""}, the values of ${t.name} here`}function Jk(t){if(t.length===0)return;let[e,n]=[Number.POSITIVE_INFINITY,Number.NEGATIVE_INFINITY];for(const s of t)[e,n]=[Math.min(e,s),Math.max(n,s)];return{low:e,high:n}}function Kk(t,e,n,s,a,o){const r=gf(t,n.of,s,a),i=a?.get(t.id),l=s.kinds.get(t.kind),c=t.values[n.column]??(i?.state==="done"?i.settled[n.column]:void 0),h=r?.columns.find(I=>I.name===c),d=String(t.values[n.test]??l?.inputs.find(I=>I.name===n.test)?.initial??"");if(!r||!h)return{kind:"text"};const u=r.rows.map(I=>I[h.name]).filter(Uk),m=h.kind==="number"?u:void 0,f=m&&Jk(m),p=m?.some(I=>!Number.isInteger(I))===!0,g=()=>f===void 0?{kind:"number"}:{kind:"number",min:Math.floor(f.low),max:Math.ceil(f.high),step:p&&Number(((f.high-f.low)/100).toPrecision(1))||1},w=[...new Set(u.map(String))],b=st[d]?.asks,v=Ac.has(d)&&m!==void 0,k=w.length>0&&w.length<=_k,x=I=>Vk(I,m!==void 0);if(o==="board")return v?g():b==="one"&&!Ac.has(d)&&k?{kind:"choice",choices:x(w)}:{kind:"text"};const T=f===void 0?{}:{hint:Yk(h,f.low,f.high)},$=String(t.values[e]??"").trim();if(v&&p)return{...g(),...T};if(b==="one"&&k)return{kind:"choice",choices:x($===""?w:[...w,$]),...T};const E=!p&&w.every(I=>!/[\s,]/.test(I));return b==="two"&&k&&E?{kind:"span",choices:x([...w,...$.split(/[\s,]+/).filter(Boolean)]),...T}:v?{...g(),...T}:{kind:"text",...T}}function Vk(t,e){const n=a=>e&&Number.isFinite(Number(a))?Number(a):void 0,s=(a,o)=>{const[r,i]=[n(a),n(o)];return r!==void 0&&i!==void 0?r-i:r!==void 0?-1:i!==void 0?1:a.localeCompare(o)};return[...new Set(t)].sort(s).map(a=>{const o=n(a);return{value:a,label:o===void 0?a:se(o)}})}function ul(t,e,n,s,a,o="node"){let r;try{r=typeof e.editor=="function"?e.editor(s):e.editor}catch{r=void 0}if(r?.kind==="values")return Kk(t,e.name,r,n,a,o);if(r?.kind==="column"){const l=(gf(t,r.of,n,a)?.columns??[]).filter(d=>!r.numeric||d.kind==="number"),c=t.values[e.name],h=l.map(d=>({value:d.name,label:d.name}));return typeof c=="string"&&!h.some(d=>d.value===c)&&h.push({value:c,label:c}),{kind:"choice",choices:h}}return r||(e.type==="number"?{kind:"number"}:e.type==="flag"?{kind:"flag"}:{kind:"text"})}function wf(t,e){if(t.kind==="choice")return t.choices.find(n=>n.value===String(e))?.label??String(e);if(t.kind==="span"){const[n,s]=String(e).split(/[\s,]+/).filter(Boolean);return s===void 0?n===void 0?"":`from ${n}`:`${n} to ${s}`}return t.kind==="number"?t.show?t.show(Number(e)):se(Number(e)):t.kind==="flag"?e===!0?"yes":"no":String(e)}function Xk(t,e,n,s){const a=new Map(t.nodes.map(o=>[o.id,o]));return t.nodes.filter(o=>e.kinds.get(o.kind)?.role==="dial").map(o=>{const r=t.wires.filter(u=>u.from.node===o.id).map(u=>u.to),i=r[0],l=i&&a.get(i.node),c=l&&e.kinds.get(l.kind)?.inputs.find(u=>u.name===i.pin),h=l&&c?ul(l,c,e,n,s,"board"):{kind:"text"},d=o.values.value??0;return{node:o.id,label:o.title??c?.label??e.kinds.get(o.kind)?.title.toLowerCase()??"dial",value:d,editor:h,said:wf(h,d),targets:r}})}function Zk(t){const e=new Map(t.nodes.map(i=>[i.id,0])),n=new Map;for(const{from:i,to:l}of t.wires)!e.has(i.node)||!e.has(l.node)||(e.set(l.node,(e.get(l.node)??0)+1),n.set(i.node,[...n.get(i.node)??[],l.node]));const s=new Map(t.nodes.map(i=>[i.id,i])),a=t.nodes.filter(i=>e.get(i.id)===0).map(i=>i.id),o=[];for(let i=a.shift();i!==void 0;i=a.shift()){const l=s.get(i);l&&o.push(l);for(const c of n.get(i)??[]){const h=(e.get(c)??0)-1;e.set(c,h),h===0&&a.push(c)}}const r=new Set(o);return{order:o,circled:t.nodes.filter(i=>!r.has(i))}}const Qk=t=>t===!0||t==="yes"||t==="true"||t==="on"||t===1;function Ec(t,e){return t==="number"?Number(e):t==="flag"?Qk(e):t==="text"?String(e):e}const yf=(t,e)=>`${t}\0${e}`;function e$(t,e,{into:n,kindOf:s},a,o){const r={},i=[];for(const l of e.inputs){const c=n.get(yf(t.id,l.name));if(c){const h=o.get(c.from.node);if(h?.state!=="done")return{result:t$(c.from.node,h)};const d=s.get(c.from.node)?.outputs.find(m=>m.name===c.from.pin);if(!d)return{result:{state:"failed",inputs:r,message:`${c.from.node} gives no ${c.from.pin}`,key:[]}};const u=s$(h.outputs[c.from.pin],d.type,l,a);if("refused"in u)return{result:{state:"failed",inputs:r,message:u.refused,key:[]}};r[l.name]=u.value}else t.values[l.name]!==void 0?r[l.name]=Ec(l.type,t.values[l.name]):l.initial!==void 0?r[l.name]=Ec(l.type,l.initial):l.optional||i.push(l.name)}return i.length>0?{result:{state:"missing",pins:i}}:{inputs:r}}function t$(t,e){return e?.state==="blocked"?{state:"blocked",by:e.by,...e.fetching!==void 0&&{fetching:e.fetching}}:{state:"blocked",by:t,...e?.state==="waiting"&&{fetching:e.path}}}function n$(t){if(!(t===void 0||t.state==="unknown"))return t.state==="done"?t:t.was}function hr(t,e){return e===void 0||t.state==="done"||t.state==="unknown"?t:{...t,was:e}}function s$(t,e,n,s){if(e===n.type)return{value:t};const a=s.types.get(e)?.becomes?.[n.type];if(a)return{value:a(t)};const o=r=>s.types.get(r)?.label??r;return{refused:`${o(e)} cannot go into ${n.label}, which takes ${o(n.type)}`}}const a$=(t,e)=>t.length===e.length&&t.every((n,s)=>Object.is(n,e[s]));function o$(t,e,n){if(e.said!==void 0)return e.said;const s=t.outputs[0];return s&&e.outputs&&s.name in e.outputs?n.types.get(s.type)?.describe(e.outputs[s.name])??"":e.painting?.caption??""}function bi(t,e,n,s){const a=new Map,o={into:new Map(t.wires.map(c=>[yf(c.to.node,c.to.pin),c])),kindOf:new Map(t.nodes.map(c=>[c.id,e.kinds.get(c.kind)]))},{order:r,circled:i}=Zk(t),l=c=>n$(s?.get(c));for(const c of i)a.set(c.id,hr({state:"failed",inputs:{},message:"it waits on itself, round a circle of wires",key:[]},l(c.id)));for(const c of r){const h=e.kinds.get(c.kind);if(!h){a.set(c.id,{state:"unknown"});continue}const d=e$(c,h,o,e,a);if("result"in d){a.set(c.id,hr(d.result,l(c.id)));continue}const{inputs:u}=d,m=[h,...h.inputs.map(p=>u[p.name])],f=s?.get(c.id);if((f?.state==="done"||f?.state==="failed")&&a$(f.key,m)){a.set(c.id,f);continue}try{const p=h.run(u,n);a.set(c.id,{state:"done",inputs:u,outputs:p.outputs??{},painting:p.painting,settled:p.settled??{},said:o$(h,p,e),key:m})}catch(p){const g=p instanceof wo?{state:"waiting",path:p.path}:{state:"failed",inputs:u,message:p instanceof Error?p.message:String(p),key:m};a.set(c.id,hr(g,l(c.id)))}}return a}function Cs(t,e){const n=new Set(t.nodes.map(a=>a.id));let s=e;for(let a=2;n.has(s);a+=1)s=`${e}-${a}`;return s}const r$=/^[^\s"#@=:]+$/,i$=/^-?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i,Oc=t=>`"${t.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\n/g,"\\n")}"`;function cr(t,e,{positions:n=!0}={}){const s=new Set(t.nodes.map(l=>l.id)),a=new Set(t.wires.map(l=>l.from.node)),o=new Map(t.nodes.map(l=>[l.id,e.kinds.get(l.kind)])),r=({node:l,pin:c},h)=>o.get(l)?.outputs[0]?.name===c&&!h?l:`${l}.${c}`,i=(l,c)=>typeof l=="boolean"?l?"yes":"no":typeof l=="number"?String(l):!r$.test(l)||s.has(l)||s.has(l.split(".")[0]??"")||c!=="text"&&i$.test(l)?Oc(l):l;return t.nodes.map(l=>{const c=e.kinds.get(l.kind),h=new Map(t.wires.filter(p=>p.to.node===l.id).map(p=>[p.to.pin,p.from])),d=c?c.inputs.map(p=>p.name):[...new Set([...Object.keys(l.values),...h.keys()])],u=new Map(c?.inputs.map(p=>[p.name,p.type])),m=new Set(c?.inputs.filter(p=>typeof p.editor=="object"&&(p.editor.kind==="column"||p.editor.kind==="text")).map(p=>p.name)),f=d.flatMap(p=>{const g=h.get(p);if(g)return[`${p}: ${r(g,m.has(p))}`];const w=l.values[p];return w===void 0?[]:[`${p}: ${i(w,u.get(p))}`]});return[a.has(l.id)?`${l.id} =`:"",l.kind,l.title!==void 0?Oc(l.title):"",...f,n?`@ ${Math.round(l.x)} ${Math.round(l.y)}`:""].filter(Boolean).join(" ")}).join(`
`)}const l$=(t,e)=>{const n=Object.keys(t.values);return t.id===e.id&&t.kind===e.kind&&t.x===e.x&&t.y===e.y&&t.title===e.title&&n.length===Object.keys(e.values).length&&n.every(s=>s in e.values&&t.values[s]===e.values[s])},Ic=({from:t,to:e})=>`${t.node}\0${t.pin}\0${e.node}\0${e.pin}`;function h$(t,e){if(t===e)return!0;if(t.nodes.length!==e.nodes.length||t.wires.length!==e.wires.length||!t.nodes.every((a,o)=>l$(a,e.nodes[o])))return!1;const[n,s]=[new Set(t.wires.map(Ic)),new Set(e.wires.map(Ic))];return n.size===s.size&&[...n].every(a=>s.has(a))}const c$=8,d$=new Set(["text","flag","value"]);function u$(t,e){const n=new Set([e]);for(let s=!0;s;){s=!1;for(const a of t.wires)n.has(a.from.node)!==n.has(a.to.node)&&(n.add(a.from.node),n.add(a.to.node),s=!0)}return n}const m$=2;function f$(t,e,n,s,a,o){const r=new Set(t.columns.filter(l=>l.key).map(l=>l.name)),i=u$(n,s);return n.nodes.flatMap(l=>{const c=o.get(l.id),h=a.kinds.get(l.kind),d=h?.outputs.find(f=>f.type==="table");if(i.has(l.id)||!h||!d||c?.state!=="done")return[];const u=new Set((c.outputs[d.name]?.columns??[]).filter(f=>f.key).map(f=>f.name)),m=[...u].filter(f=>r.has(f)).length;return m===0||m<u.size&&m<r.size?[]:[{shared:m,suggestion:{label:`Join with ${l.title??h.title}`,kind:"join",from:e,into:"left",values:{},also:{from:{node:l.id,pin:d.name},into:"right"}}}]}).sort((l,c)=>c.shared-l.shared).slice(0,m$).map(({suggestion:l})=>l)}const p$=new Set(["from","to"]),g$=new Map([["year","years"],["month","months"],["season","seasons"],["hour","hours"],["day","days"],["station","stations"],["point","points"],["file","files"],["box","boxes"],["commit","commits"]]),w$=t=>g$.get(t.toLowerCase())??`rows by ${t}`;function y$(t,e){const n=t.rows[0]?.[e];return t.rows.some(s=>s[e]!==n)}function b$(t,e){const n=e.kind==="number"?ym(t,e.name):void 0;return n===void 0?{column:e.name,is:"equals"}:{column:e.name,is:"at-least",value:String(n)}}function v$(t,e,n,s,a,o){const r=(W,pe,xe)=>a.kinds.has(pe)?[{label:W,kind:pe,from:e,into:"table",values:xe}]:[],i=W=>t.columns.find(pe=>pe.name===W),l=W=>i(W)?.key===!0,c=t.columns.filter(W=>W.key),h=c.filter(W=>W.kind==="number").map(W=>W.name),d=c.filter(W=>W.kind!=="number").map(W=>W.name),u=t.columns.filter(W=>!W.key&&W.kind==="number"),m=u[0]?.name,f=(t.credits?.length??0)>=2,p=u.filter(W=>W.name!==m&&W.unit&&W.unit!==u[0]?.unit),g=(f?u.find(W=>W.joined&&W.name!==m)??p.at(-1):p[0])?.name,w=i("whole")!==void 0,b=w&&t.rows.some(W=>W.whole==="no")?r("Only what was measured whole","keep",{column:"whole",is:"equals",value:"yes"}):[],v=o.get(s.id),k=s.kind==="keep"&&v?.state==="done"?v.settled.column:void 0,x=a.kinds.get(s.kind)?.role==="statistic"?[]:c.filter(W=>W.name!==k&&!p$.has(W.name)&&y$(t,W.name)),$=x.filter(W=>W.name!=="month"||!x.some(pe=>pe.name==="season")).flatMap(W=>r(`Keep some ${w$(W.name)}…`,"keep",b$(t,W))),[E,I]=h,P=d[0],N=h.includes("month")?"month":E,M=m?h.length===1&&E==="year"&&d.length===0?r(`Bars of ${m}, year by year`,"bars",{x:"year",y:m,...w&&{faded:"whole"}}):h.length===1&&E&&d.length<=1?r(`Lines of ${m} along ${E}${P?`, a line a ${P}`:""}`,"lines",{x:E,y:m,...P&&{split:P}}):h.length===2&&N&&E&&I?r(`Heat map of ${m}: ${N} by ${N===E?I:E}`,"heatmap",{x:N,y:N===E?I:E,value:m}):[]:[],F=m&&i("year")?r(`Trend of ${m}`,"trend",{x:"year",y:m}):[],C=W=>c.some(pe=>!W.includes(pe.name)),L=l("season")?"season":void 0,D=m?[...l("year")&&C(["year"])?r(`Mean of ${m} by year`,"group",{by:"year",value:m,how:"mean"}):[],...l("hour")&&C(["hour",...L?[L]:[]])?r(`Mean of ${m} by hour${L?` and ${L}`:""}`,"group",{by:"hour",...L&&{and:L},value:m,how:"mean"}):[],...l("month")&&l("year")?r(`Mean of ${m} by month`,"group",{by:"month",value:m,how:"mean"}):[]]:[],H=s.kind==="season"?String(s.values.by??"month"):void 0,q=!m||!l("month")||!l("year")?[]:H==="month"?r("Take the years out too","season",{by:"year"}):H?[]:r("Take the season out","season",{by:"month"}),_=m&&g?[...r(`Correlation of ${m} and ${g}`,"correlation",{x:g,y:m}),...r(`Scatter: ${m} against ${g}`,"scatter",{x:g,y:m})]:[],ae=f$(t,e,n,s.id,a,o),$e=[...m?r(`Summary of ${m}`,"summary",{column:m}):[],...m?r(`The ten with the most ${m}`,"top",{by:m,count:10}):[],...m&&t.rows.length>=30?r(`Histogram of ${m}`,"histogram",{column:m}):[],...r("Show the table","show-table",{})];return{keeps:[...b,...$],rest:f?[..._,...q,...ae,...M,...F,...D,...$e]:[...ae,...M,...F,...D,...q,..._,...$e]}}const dr=["paint","statistic","step"];function k$(t,e){if(d$.has(t.type))return[];const n=s=>dr.includes(s)?dr.indexOf(s):dr.length;return[...e.kinds.values()].filter(s=>s.inputs[0]?.type===t.type&&s.role!=="dial").sort((s,a)=>n(s.role)-n(a.role)).map(s=>({label:s.title,kind:s.name,from:t.name,into:s.inputs[0]?.name??"",values:{}}))}function $$(t,e,n,s,a,o){return t.type==="table"?v$(e,t.name,n,s,a,o):t.type==="number"?{keeps:[],rest:[{label:`On the board: ${t.label}`,kind:"readout",from:t.name,into:"value",values:{}}]}:{keeps:[],rest:k$(t,a)}}function x$(t,e,n,s){const a=t.nodes.find(c=>c.id===e),o=a&&n.kinds.get(a.kind),r=s.get(e);if(!o||r?.state!=="done")return[];const i=[];let l=c$;for(const c of o.outputs){if(!(c.name in r.outputs))continue;const{keeps:h,rest:d}=$$(c,r.outputs[c.name],t,a,n,s),u=d.slice(0,l);i.push(...h,...u),l-=u.length}return i}function bf(t){const e=new Map,n=new Map;for(const{from:o,to:r}of t.wires)e.set(r.node,[...e.get(r.node)??[],o.node]),n.set(o.node,[...n.get(o.node)??[],r.node]);const s=new Map,a=(o,r)=>{const i=s.get(o);if(i!==void 0)return i;const l=(e.get(o)??[]).filter(h=>!r.has(h)),c=l.length===0?0:1+Math.max(...l.map(h=>a(h,new Set([...r,o]))));return s.set(o,c),c};for(const o of t.nodes)a(o.id,new Set);for(const o of t.nodes){const r=n.get(o.id)??[];(e.get(o.id)??[]).length===0&&r.length>0&&s.set(o.id,Math.max(0,Math.min(...r.map(i=>s.get(i)??0))-1))}return s}const Te={width:236,dial:176,header:30,row:26,foot:22},Cc=t=>typeof t.editor=="object"&&t.editor.kind==="text"?t.editor.lines??1:1;function Xt(t){const e=new Map,n=new Map,s=new Map,a=t?.role==="dial"?Te.dial:Te.width;let o=Te.header;for(const r of t?.outputs??[])e.set(r.name,{x:a,y:o+Te.row/2}),o+=Te.row;for(const r of t?.inputs??[])n.set(r.name,{x:0,y:o+Te.row/2}),s.set(r.name,Cc(r)),o+=Te.row*Cc(r);return{width:a,height:o+Te.foot,inputs:n,outputs:e,rows:s}}const Nc=40,T$=80,S$=20,M$=2;function vi(t,e){const n=new Map(t.nodes.map(u=>[u.id,Xt(e.kinds.get(u.kind))])),s=bf(t),a=new Map(t.nodes.map((u,m)=>[u.id,m])),o=[...new Set(s.values())].sort((u,m)=>u-m),r=u=>t.nodes.filter(m=>s.get(m.id)===u).map(m=>m.id),i=new Map,l=(u,m)=>{const f=t.wires.flatMap(({from:p,to:g})=>{const[w,b]=m==="upstream"?[g,p]:[p,g];if(w.node!==u||!i.has(b.node))return[];const v=n.get(b.node)?.[m==="upstream"?"outputs":"inputs"].get(b.pin)?.y??0,k=n.get(u)?.[m==="upstream"?"inputs":"outputs"].get(w.pin)?.y??0;return[(i.get(b.node)??0)+v-k]});return f.length>0?f.reduce((p,g)=>p+g,0)/f.length:void 0},c=(u,m)=>{const f=u.map(g=>({id:g,wish:l(g,m)??i.get(g)}));f.sort((g,w)=>(g.wish??1/0)-(w.wish??1/0)||(a.get(g.id)??0)-(a.get(w.id)??0));let p=-1/0;for(const{id:g,wish:w}of f){const b=Math.max(w??p,p);i.set(g,Number.isFinite(b)?b:0),p=(i.get(g)??0)+(n.get(g)?.height??0)+S$}};for(const u of o)c(r(u),"upstream");for(let u=0;u<M$;u+=1){for(const m of[...o].reverse())c(r(m),"downstream");for(const m of o)c(r(m),"upstream")}const h=Math.min(...i.values()),d=u=>({...u,x:Nc+(s.get(u.id)??0)*(Te.width+T$),y:Math.round((i.get(u.id)??0)-h+Nc)});return{...t,nodes:t.nodes.map(d)}}function ko(t,e){return{...t,nodes:[...t.nodes,e]}}function Fa(t,e,n,s){return{...t,nodes:t.nodes.map(a=>{if(a.id!==e)return a;const{[n]:o,...r}=a.values;return{...a,values:s===void 0?r:{...r,[n]:s}}})}}function A$(t,e,n,s,a,o){const r=t.nodes.find(h=>h.id===n),i=r&&e.kinds.get(r.kind)?.inputs.find(h=>h.name===s);if(!r||!i)return null;const l=r.values[s]??a??i.initial??(i.type==="number"?0:i.type==="flag"?!1:""),c={id:Cs(t,s.replace(/[^\w-]/g,"")||"dial"),kind:"dial",x:o.x,y:o.y,title:i.label||s,values:{value:l}};return{blueprint:en(Fa(ko(t,c),n,s,void 0),{from:{node:c.id,pin:"value"},to:{node:n,pin:s}}),dial:c.id}}function E$(t,e,n,s){const a={id:Cs(t,n.kind),kind:n.kind,x:s.x,y:s.y,values:n.values},o=en(ko(t,a),{from:{node:e,pin:n.from},to:{node:a.id,pin:n.into}});return{blueprint:n.also?en(o,{from:n.also.from,to:{node:a.id,pin:n.also.into}}):o,added:a.id}}function O$(t,e,n){const s=new Map(t.nodes.map(o=>[o.id,o])),a=o=>o.title??e.kinds.get(o.kind)?.title??o.kind;return t.nodes.filter(o=>e.kinds.get(o.kind)?.role==="paint").map(o=>{const r=n.get(o.id),i={node:o.id,title:a(o)};if(r===void 0||r.state==="unknown")return i;if(r.state==="done")return r.painting?{...i,painting:r.painting}:i;const l=r.was?.painting?{...i,was:r.was.painting}:i;if(r.state==="failed")return{...l,problem:r.message};if(r.state==="missing")return{...l,missing:r.pins};if(r.state==="waiting"||r.fetching!==void 0)return{...l,waiting:!0};const c=s.get(r.by);return{...l,held:{node:r.by,title:c?a(c):r.by,kind:c?.kind??"",result:n.get(r.by)}}})}class I${constructor(e,n=Object.is){this.present=e,this.same=n}present;same;past=[];future=[];open=null;get now(){return this.present}get canUndo(){return this.past.length>0}get canRedo(){return this.future.length>0}push(e,n){if(n!==void 0&&this.open===n){this.present=e;const s=this.past[this.past.length-1];this.same(e,s)&&(this.present=s,this.past.pop(),this.open=null);return}this.same(e,this.present)||(this.past.push(this.present),this.present=e,this.future=[],this.open=n??null)}close(){this.open=null}undo(){const e=this.past.pop();return e!==void 0&&(this.future.push(this.present),this.present=e),this.open=null,this.present}redo(){const e=this.future.pop();return e!==void 0&&(this.past.push(this.present),this.present=e),this.open=null,this.present}}const C$={title:"",slug:"",about:"",text:""};function N$(){const t=new Map;return{get:e=>t.get(e)??null,set:(e,n)=>n?t.set(e,n):t.delete(e)}}class vf{constructor(e,n,s={positions:!0},a=Lt){this.setting=e,this.drawn=n,this.kept=s,this.phrases=a,this.example=e.start?.example??e.examples[0]??C$,this.drafts=e.drafts??N$();const o=e.start?.text??e.own.get(this.example),r=this.visit(this.example,o);this.original=r.original,this.history=r.history,this.said=e.start?.said??(e.start?.text?a.fromALink:this.draft?a.draftKept:o?a.kept:""),this.still=this.example===e.examples[0]&&!o?e.stillBoard:void 0,this.stopListening=e.files.listen(()=>this.schedule())}setting;drawn;kept;phrases;example;original;evaluation=new Map;runs=new Map;still;ran=!1;said;times=0;history;visits=new Map;drafts;scheduled=!1;stopped=!1;awake=!1;stopListening;get now(){return this.history.now}get own(){return!this.same(this.history.now,this.original)}get notice(){return this.said}get tellings(){return this.times}get canUndo(){return this.history.canUndo}get canRedo(){return this.history.canRedo}open(e){if(e===this.example)return!1;this.history.close(),this.example=e;const n=this.visits.get(e),s=n??this.visit(e,this.setting.own.get(e));return this.original=s.original,this.history=s.history,this.still=void 0,this.evaluation=new Map,this.runs.clear(),this.say(this.draft?this.phrases.draftKept:n&&this.canUndo?this.phrases.resumed:this.own?this.phrases.kept:this.phrases.opened(e.title)),this.drawn(),this.setting.opened?.(e),this.wake(),!0}get draft(){return this.drafts.get(this.example)}keep(e){if(!e){const n=this.draft!==null;this.drafts.set(this.example,null),n&&this.said===this.phrases.draftKept&&this.tell("");return}this.drafts.set(this.example,e),this.tell(this.phrases.draftKept)}ask(e){const n=this.history.now;this.history.push(this.laidOut(e)),this.history.now===n?this.tell(this.phrases.byAnAgentTheSame):(this.say(this.phrases.byAnAgent),this.changed()),this.wake()}tell(e){this.say(e),this.drawn()}say(e){this.said=e,e&&(this.times+=1)}wake(){this.awake=!0,this.schedule()}stop(){this.stopped=!0,this.stopListening()}laidOut(e){const{blueprint:n,placed:s}=jn(e,this.setting.kit);return s?n:vi(n,this.setting.kit)}edit(e,n){const s=this.history.now;if(this.history.push(e,n),this.history.now===s)return this.drawn();this.say(""),this.changed()}undo(){this.history.canUndo&&(this.history.undo(),this.say(this.phrases.undone),this.changed())}redo(){this.history.canRedo&&(this.history.redo(),this.say(this.phrases.redone),this.changed())}reset(){this.history.push(this.original),this.say(this.phrases.backToThePage),this.changed()}write(e,n,s,a){const o=this.history.now;if(o.nodes.find(r=>r.id===e)?.values[n]!==s){const r=Fa(o,e,n,s),i=this.refitted(r,e,n);this.edit(i?.blueprint??r,`${e}\0${n}`),i&&this.tell(i.said)}a&&this.history.close()}add(e,n,s){const a={id:Cs(this.history.now,e),kind:e,x:n.x,y:n.y,values:{}},o=ko(this.history.now,a);return this.edit(s?en(o,{from:s.from,to:{node:a.id,pin:s.pin}}):o),a.id}follow(e,n,s){const{blueprint:a,added:o}=E$(this.history.now,e,n,s);return this.edit(a),o}promote(e,n,s){const a=this.evaluation.get(e),o=A$(this.history.now,this.setting.kit,e,n,a?.state==="done"?a.settled[n]:void 0,s);return o&&this.edit(o.blueprint),o?.dial??null}text(){return cr(this.history.now,this.setting.kit,{positions:!1})}link(){return this.setting.linkTo(this.example,cr(this.history.now,this.setting.kit,this.kept))}dials(){return Xk(this.history.now,this.setting.kit,this.setting.files.read,this.evaluation)}cards(){return O$(this.history.now,this.setting.kit,this.evaluation)}editorsOf(e){const{kit:n,files:s}=this.setting;return new Map((n.kinds.get(e.kind)?.inputs??[]).map(a=>[a.name,ul(e,a,n,s.read,this.evaluation)]))}nextFor(e){const{kit:n}=this.setting;return x$(this.history.now,e,n,this.evaluation).filter(s=>this.offers(n.kinds.get(s.kind)))}offers(e){return e!==void 0&&(e.flag===void 0||this.setting.isOn?.(e.flag)===!0)}refitted(e,n,s){const{kit:a}=this.setting,o=e.nodes.find(f=>f.id===n),r=o&&a.kinds.get(o.kind);if(!o||!r?.refit)return null;const i=e.wires.filter(f=>f.to.node===n),l=Object.fromEntries(Object.entries(o.values).filter(([f])=>!i.some(p=>p.to.pin===f))),c=this.evaluation.get(n),h=r.refit(s,l,c?.state==="done"||c?.state==="failed"?c.inputs:{});if(!h)return null;const d=f=>f.title??a.kinds.get(f.kind)?.title??f.kind;let u=e;const m=[];for(const[f,p]of Object.entries(h.values)){const g=i.find(x=>x.to.pin===f);if(!g){u=Fa(u,n,f,p);continue}const w=e.nodes.find(x=>x.id===g.from.node),b=w!==void 0&&a.kinds.get(w.kind)?.role==="dial",v=e.wires.every(x=>x.from.node!==g.from.node||x.to.node===n&&x.to.pin===f);if(!w||!b||!v)return{blueprint:e,said:this.phrases.leftAsking(d(o),w?d(w):g.from.node,b)};const k=p??r.inputs.find(x=>x.name===f)?.initial;u=Fa(u,w.id,"value",k),m.push(this.phrases.dialSet(d(w),k===void 0?"":String(k)))}return{blueprint:u,said:this.phrases.refit(h.was,h.now,m)}}visit(e,n){const s=this.laidOut(e.text),a={original:s,history:new I$(n?this.laidOut(n):s,(o,r)=>this.same(o,r))};return this.visits.set(e,a),a}same(e,n){return h$(e,n)&&this.kept.beside?.(e)===this.kept.beside?.(n)}changed(){const e=this.history.now;this.setting.own.set(this.example,this.own?cr(e,this.setting.kit,this.kept):null),this.drawn(),this.schedule()}schedule(){this.scheduled||this.stopped||!this.awake||(this.scheduled=!0,setTimeout(()=>{if(this.scheduled=!1,this.stopped)return;const e=this.evaluation;this.evaluation=bi(this.history.now,this.setting.kit,{read:this.setting.files.read},e);for(const[n,s]of this.evaluation)s.state==="done"&&s!==e.get(n)&&this.runs.set(n,(this.runs.get(n)??0)+1);this.ran||=[...this.evaluation.values()].every(n=>n.state!=="waiting"),this.drawn()},0))}}class kf{open=null;get kind(){return this.open?.kind??null}toggle(e,n){const s=this.open;if(s?.close(),s?.kind===e)return;const a={kind:e,close:()=>{}};a.close=n(()=>{this.open===a&&(this.open=null)}),this.open=a}close(){return this.open?(this.open.close(),this.open=null,!0):!1}}function j$(t,e,n){const s=new Set,a=[e];for(let o=a.pop();o!==void 0;o=a.pop()){if(o===n)return!0;if(!s.has(o)){s.add(o);for(const r of t.wires)r.to.node===o&&a.push(r.from.node)}}return!1}function ml(t,e,n){if(n.from.node===n.to.node)return"a node cannot feed itself";const s=i=>e.kinds.get(t.nodes.find(l=>l.id===i)?.kind??"");if(s(n.to.node)?.role==="dial")return"a dial is turned by hand, and takes no wire";const a=s(n.from.node)?.outputs.find(i=>i.name===n.from.pin),o=s(n.to.node)?.inputs.find(i=>i.name===n.to.pin);if(!a||!o)return"there is no such pin";const r=i=>e.types.get(i)?.label??i;return to(e,a.type,o.type)?j$(t,n.from.node,n.to.node)?`that would make a circle: ${n.from.node} needs ${n.to.node} already`:null:`${r(a.type)} cannot go into ${o.label||o.name}, which takes ${r(o.type)}`}function ur(t,e,n,s){const a=g=>t.nodes.find(w=>w.id===g),o=g=>e.kinds.get(a(g)?.kind??""),r=g=>({wires:[],plain:null,refused:g});for(const g of[n,s])if(!o(g.node))return r(`there is no kind of node called ${a(g.node)?.kind??g.node}`);const i=n.pin===void 0?(o(n.node)?.outputs??[]).map(g=>g.name):[n.pin],l=s.pin===void 0?(o(s.node)?.inputs??[]).map(g=>g.name):[s.pin];if(i.length===0)return r(`${o(n.node)?.title} gives nothing to run a conduit from`);if(l.length===0)return r(`${o(s.node)?.title} takes nothing`);const c=i.flatMap(g=>l.map(w=>({from:{node:n.node,pin:g},to:{node:s.node,pin:w}}))),h=c.map(g=>ml(t,e,g)),d=g=>t.wires.find(w=>w.to.node===g.to.node&&w.to.pin===g.to.pin),u=g=>d(g)?.from.node===g.from.node&&d(g)?.from.pin===g.from.pin,m=c.filter((g,w)=>h[w]===null),f=m.filter(g=>!u(g));if(f.length===0)return r(m.length>0?"it feeds it there already":h[0]??"nothing fits");const p=f.filter(g=>!d(g));return{wires:f,plain:f.length===1?f[0]??null:p.length===1?p[0]??null:null,refused:null}}function L$(t,e,n){const[s]=n;if(!s)return{asked:"",choices:[]};const a=m=>t.nodes.find(f=>f.id===m),o=m=>e.kinds.get(a(m)?.kind??""),r=m=>a(m)?.title??o(m)?.title??a(m)?.kind??m,i=m=>o(m.from.node)?.outputs.find(f=>f.name===m.from.pin),l=m=>i(m)?.label||m.from.pin,c=m=>o(m.to.node)?.inputs.find(f=>f.name===m.to.pin)?.label||m.to.pin,h={outs:new Set(n.map(m=>m.from.pin)).size>1,ins:new Set(n.map(m=>m.to.pin)).size>1},[d,u]=[r(s.from.node),r(s.to.node)];return{asked:h.outs?`What of ${d} feeds ${h.ins?"which input":c(s)} of ${u}?`:`Which input of ${u} does ${d} feed?`,choices:n.map(m=>{const f=t.wires.find(g=>g.to.node===m.to.node&&g.to.pin===m.to.pin),p=e.types.get(i(m)?.type??"")?.colour;return{label:h.outs&&h.ins?`${l(m)} → ${c(m)}`:h.outs?l(m):c(m),said:f?`in place of ${r(f.from.node)}`:"nothing feeds it yet",...p!==void 0&&{colour:p}}})}}const te={name:100,tab:50,out:44,seam:3,pad:32,port:17,line:12,said:15,between:16,channel:38,lane:10,curve:7};function P$(t,e){const[n]=t;if(!n)return 0;if(e<n.top-te.between/2)return-1;const s=t.findIndex(a=>e<a.top+a.height+te.between/2);return s<0?t.length:s}const Tn=t=>Math.round(t*10)/10,ua=({x:t,y:e})=>`${Tn(t)} ${Tn(e)}`,jc=(t,e)=>Tn(t.x)===Tn(e.x)&&Tn(t.y)===Tn(e.y),ki=(t,e)=>Math.hypot(e.x-t.x,e.y-t.y),Lc=(t,e,n)=>{const s=ki(t,e)||1;return{x:t.x+(e.x-t.x)*n/s,y:t.y+(e.y-t.y)*n/s}},F$=(t,e,n)=>Math.abs((e.x-t.x)*(n.y-e.y)-(e.y-t.y)*(n.x-e.x))>1e-6;function Pc(t,e){const n=t.filter((c,h)=>h===0||!jc(c,t[h-1])),s=n.filter((c,h)=>h===0||h===n.length-1||F$(n[h-1],c,n[h+1])),[a,...o]=s;if(!a||o.length===0)return"";const r=[`M${ua(a)}`];let i=a;const l=c=>{jc(i,c)||r.push(`L${ua(c)}`),i=c};return o.forEach((c,h)=>{const d=s[h],u=o[h+1];if(!u)return l(c);const m=Math.min(e,ki(d,c)/2,ki(c,u)/2);l(Lc(c,d,m)),i=Lc(c,u,m),r.push(`Q${ua(c)} ${ua(i)}`)}),r.join(" ")}const Fc={source:"SRC",step:"STEP",statistic:"STAT",paint:"VIEW",dial:"DIAL",note:"NOTE"},B$=5,R$=/[−-]?\d+(?:\.\d+)?/;function D$(t,e,n){const s=e.kinds.get(t.kind);if(n?.state==="unknown"||!s)return"???";if(n?.state==="failed")return"ERR";if(n?.state==="missing")return"---";if(n?.state!=="done")return"···";if(s.role==="dial"){const o=String(t.values.value??"");return o!==""&&o.length<=B$?o:Fc.dial}const a=s.outputs.flatMap(o=>o.name in n.outputs?[e.types.get(o.type)?.describe(n.outputs[o.name])??""]:[]);for(const o of[...a,n.said]){const r=R$.exec(o)?.[0];if(r)return r}return Fc[s.role]}function W$(t,e,n,s,a){const o=n.kinds.get(t.kind),r=s.get(t.id),i=b=>n.types.get(b??"")?.colour??"--dim",l=b=>{const v=e.nodes.find(k=>k.id===b?.from.node);return i(n.kinds.get(v?.kind??"")?.outputs.find(k=>k.name===b?.from.pin)?.type)},c=new Map(e.wires.filter(b=>b.to.node===t.id).map(b=>[b.to.pin,b])),h=[...new Set(e.wires.filter(b=>b.from.node===t.id).map(b=>b.from.pin))],d=D$(t,n,r);if(!o)return{ins:[...c].map(([b,v])=>({pin:b,said:b,colour:l(v)})),outs:h.map(b=>({pin:b,said:d,colour:"--dim",figure:!0})),rows:[]};const u=o.inputs.filter(b=>c.has(b.name)).map(b=>({pin:b.name,said:b.label||b.name,colour:l(c.get(b.name))})),[m]=o.outputs,f=o.outputs.filter(b=>h.includes(b.name)).map(b=>({pin:b.name,said:b.label||b.name,colour:i(b.type)})),p=m?o.outputs.length>1&&f.length>0?f:[{pin:m.name,said:d,colour:i(m.type),figure:!0}]:[],g=r?.state==="done"?r.settled:{},w=(o.role==="dial"?[]:o.inputs).flatMap(b=>{if(c.has(b.name))return[];const[v,k,x]=[{pin:b.name,label:b.label||b.name},t.values[b.name],g[b.name]];return k!==void 0?[{...v,value:wf(ul(t,b,n,a,s),k),how:"written"}]:x!==void 0?[{...v,value:String(x),how:"settled"}]:b.initial===void 0&&!b.optional?[{...v,value:"—",how:"missing"}]:[]});return{ins:u,outs:p,rows:w}}const H$=({points:t})=>t.reduce((e,n,s)=>e+(s>0?Math.abs(n.x-(t[s-1]?.x??0))+Math.abs(n.y-(t[s-1]?.y??0)):0),0);function q$(t){const e=new Map(t.modules.map(a=>[a.id,a])),n=new Map,s=(a,o)=>{const r=n.get(a);if(r!==void 0)return r;const i=e.get(a),l=t.conduits.filter(({wire:d})=>d.to.node===a&&!o.has(d.from.node)),c=l.length>0?Math.max(...l.map(d=>s(d.wire.from.node,new Set([...o,a]))+H$(d))):i?.x??0,h=Math.round(c+(i?.width??0));return n.set(a,h),h};return new Map(t.conduits.map(({wire:a})=>[a,s(a.from.node,new Set)]))}const z$=2,ma=12,Bc=t=>t.length>0?t.reduce((e,n)=>e+n,0)/t.length:void 0,Rc=t=>`${t.from.node}\0${t.from.pin}`;function $f(t,e=new Map,n=new Map){const s=bf(t),a=new Map(t.nodes.map((O,B)=>[O.id,B])),o=t.wires.filter(O=>a.has(O.from.node)&&a.has(O.to.node)),r=O=>s.get(O)??0,i=O=>r(O.to.node)>r(O.from.node),l=new Map,c=new Map,h=new Map,d=(O,B)=>{c.get(B)?.includes(O)||(c.set(B,[...c.get(B)??[],O]),h.set(O,[...h.get(O)??[],B]))};for(const O of o){const B=Rc(O),U=l.get(B)??{key:B,node:O.from.node,wires:[],passes:new Map};if(l.set(B,U),U.wires.push(O),!i(O))continue;let re=O.from.node;for(let Y=r(O.from.node)+1;Y<r(O.to.node);Y+=1){const ee=U.passes.get(Y)??`\0${B}\0${Y}`;U.passes.has(Y)||(U.passes.set(Y,ee),s.set(ee,Y),a.set(ee,a.size)),d(re,ee),re=ee}d(re,O.to.node)}const u=[...new Set([...a.keys()].map(r))].sort((O,B)=>O-B),m=O=>[...a.keys()].filter(B=>r(B)===O),f=new Map,p=(O,B)=>{const U=new Set;for(const ee of m(O)){let ne=n.get(ee);if(ne!==void 0){for(;U.has(ne);)ne+=1;f.set(ee,ne),U.add(ne)}}const re=m(O).filter(ee=>!n.has(ee)).map(ee=>({id:ee,wish:Bc((B.get(ee)??[]).flatMap(ne=>f.has(ne)?[f.get(ne)]:[]))??f.get(ee)}));re.sort((ee,ne)=>(ee.wish??1/0)-(ne.wish??1/0)||(a.get(ee.id)??0)-(a.get(ne.id)??0));let Y=0;for(const{id:ee,wish:ne}of re){let ie=Math.max(ne===void 0?Y:Math.ceil(ne-.5),Y);for(;U.has(ie);)ie+=1;f.set(ee,ie),Y=ie+1}};for(const O of u)p(O,c);for(let O=0;O<z$;O+=1){for(const B of[...u].reverse())p(B,h);for(const B of u)p(B,c)}const g=[...new Set(f.values())].sort((O,B)=>O-B),w=O=>g.indexOf(f.get(O)??0),b=O=>e.get(O)??{ins:[...new Set(o.filter(B=>B.to.node===O).map(B=>B.to.pin))],outs:[...new Set(o.filter(B=>B.from.node===O).map(B=>B.from.pin))],rows:0},v=(O,B)=>O.length<=1?te.pad/2:(te.pad-te.port)/2+Math.max(0,O.indexOf(B))*te.port,k=({ins:O,outs:B,rows:U})=>{const re=Math.max(O.length,B.length);return Math.max(te.pad+U*te.line+te.said,re>2?te.pad-te.port+(re-1)*te.port:0)},x=g.map((O,B)=>Math.max(te.pad,...t.nodes.filter(U=>w(U.id)===B).map(U=>k(b(U.id))))+te.between),T=x.map((O,B)=>x.slice(0,B).reduce((U,re)=>U+re,0)),$=O=>T[w(O)]??0,E=O=>$(O)+te.pad/2,I=new Map;for(const O of l.values())I.set(O.key,$(O.node)+v(b(O.node).outs,O.wires[0]?.from.pin??""));const P=(O,B)=>B-1===r(O.node)?I.get(O.key)??0:E(O.passes.get(B-1)??O.node),N=new Map;for(const O of o)N.set(O,$(O.to.node)+v(b(O.to.node).ins,O.to.pin));const M=(O,B)=>[...O.wires.filter(U=>i(U)&&r(U.to.node)===B+1).map(U=>N.get(U)??0),...O.passes.has(B+1)?[E(O.passes.get(B+1))]:[]],F=new Map;for(const O of u){const B=[...l.values()].flatMap(Y=>{const[ee,ne]=[P(Y,O+1),M(Y,O)];return(O===r(Y.node)||Y.passes.has(O))&&ne.some(Se=>Se!==ee)?[{key:Y.key,from:ee,rises:(Bc(ne)??ee)<ee}]:[]}),[U,re]=[B.filter(Y=>Y.rises).sort((Y,ee)=>Y.from-ee.from),B.filter(Y=>!Y.rises).sort((Y,ee)=>ee.from-Y.from)];F.set(O,[...U,...re].map(Y=>Y.key))}const C=({ins:O,outs:B})=>te.name+(O.length>0?te.tab+te.seam:0)+(B.length>0?te.seam+te.out:0),L=new Map(u.map(O=>[O,Math.max(0,...t.nodes.filter(B=>r(B.id)===O).map(B=>C(b(B.id))))])),D=O=>L.get(O)??0,H=new Map;let q=0;for(const O of u)H.set(O,q),q+=D(O)+Math.max(te.channel,((F.get(O)?.length??0)+1)*te.lane);const _=O=>H.get(O)??0,ae=O=>_(O+1)-_(O)-D(O),$e=(O,B)=>{const U=F.get(B)??[];return _(B)+D(B)+(U.indexOf(O.key)+1)*ae(B)/(U.length+1)},W=o.map(O=>{const B=l.get(Rc(O)),[U,re]=[r(O.from.node),r(O.to.node)],Y={x:_(U)+D(U),y:I.get(B.key)??E(O.from.node)};if(!i(O)){const[ie,Se]=[{x:_(re),y:N.get(O)??E(O.to.node)},$(O.to.node)-te.between/2];return{wire:O,points:[Y,{x:Y.x+ma,y:Y.y},{x:Y.x+ma,y:Se},{x:ie.x-ma,y:Se},{x:ie.x-ma,y:ie.y},ie]}}const ee=[Y];let ne=Y.y;for(let ie=U;ie<re;ie+=1){const Se=ie+1===re?N.get(O)??ne:E(B.passes.get(ie+1));Se!==ne&&ee.push({x:$e(B,ie),y:ne},{x:$e(B,ie),y:Se}),ne=Se}return{wire:O,points:[...ee,{x:_(re),y:ne}]}}),pe=(O,B)=>Object.fromEntries(B.map(U=>[U,$(O)+v(B,U)])),xe=t.nodes.map(O=>{const[B,U]=[r(O.id),b(O.id)];return{id:O.id,column:u.indexOf(B),row:w(O.id),x:_(B),y:$(O.id),width:D(B),ins:pe(O.id,U.ins),outs:pe(O.id,U.outs)}});return{width:xe.length>0?Math.max(...xe.map(O=>O.x+O.width)):0,height:Math.max(0,x.reduce((O,B)=>O+B,0)-te.between),rows:x.map((O,B)=>({top:T[B]??0,height:O-te.between})),modules:xe,conduits:W}}function G$({blueprint:t,kit:e,evaluation:n,chosen:s=null,pointed:a=null,runs:o=new Map,set:r=new Map,read:i=()=>"",joining:l,put:c,moving:h}){const d=new Map(t.nodes.map(M=>[M.id,W$(M,t,e,n,i)])),u=$f(t,new Map([...d].map(([M,F])=>[M,{ins:F.ins.map(C=>C.pin),outs:F.outs.map(C=>C.pin),rows:F.rows.length}])),c),m=new Map(u.modules.map(M=>[M.id,M])),f=new Map(t.nodes.map(M=>[M.id,M])),p=new Set(u.conduits.map(({wire:M})=>M.from.node)),g=q$(u),w=M=>o.get(M)?`${o.get(M)%2}`:null,b=u.conduits.map(({wire:M,points:F})=>{const C=f.get(M.from.node),L=e.kinds.get(C?.kind??"")?.outputs.find(q=>q.name===M.from.pin)?.type??"value",D=Pc(F,te.curve),H=["lc-conduit",n.get(M.from.node)?.state==="done"?"":"idle",w(M.from.node)?`flow-${w(M.from.node)}`:"",s!==null&&(M.from.node===s||M.to.node===s)?"near":"",l?.lifted?.node===M.to.node&&l.lifted.pin===M.to.pin?"lifted":""];return j("g",{class:H.filter(Boolean).join(" "),"data-key":`wire:${M.to.node}.${M.to.pin}:${M.from.node}.${M.from.pin}`,style:`--pin: var(${e.types.get(L)?.colour??"--dim"}); --lc-step: ${m.get(M.from.node)?.column??0}; --lc-from: ${g.get(M)??0}`},j("path",{class:"lc-line",d:D}),j("path",{class:"lc-stream",d:D}),j("path",{class:"lc-pulse",d:D,pathLength:100}))}),v=(M,F)=>[l?.into.get(M)?.includes(F)?"fits":"",l?.over?.node===M&&l.over.pin===F?"over":""],k=(M,F,C)=>F.length>0?j("span",{class:M},F.map(L=>j("i",{class:["lc-tab",L.figure?"lc-figure":"",...M==="lc-ins"?v(C,L.pin):[]].filter(Boolean).join(" "),"data-pin":L.pin,style:`--pin: var(${L.colour})`},L.said))):null,x=t.nodes.map(M=>{const F=e.kinds.get(M.kind),C=n.get(M.id),L=Ts(C,M.kind),D=m.get(M.id),H=d.get(M.id),_=[M.title!==void 0&&F!==void 0&&M.title!==F.title||F?.role==="dial"?F?.title:"",r.get(M.id)??L.said].filter(Boolean).join(" · "),ae=["lc-module",`lc-role-${F?.role??"unknown"}`,H?.ins.length?"":"begins",p.has(M.id)?"":"ends",M.id===s?"chosen":"",M.id===a?"pointed":"",L.trouble?"trouble":"",C?.state==="waiting"?"waiting":"",C?.state==="done"||L.trouble?"":"idle",w(M.id)?`ran-${w(M.id)}`:"",l?.from.node===M.id?"feeds":"",l?.into.has(M.id)?"takes":"",l?.over?.node===M.id?"over":"",h?.node===M.id?"moving":""],$e=h?.node===M.id&&D?`; transform: translateY(${h.top-D.y}px)`:"";return j("button",{type:"button",class:ae.filter(Boolean).join(" "),"data-key":`node:${M.id}`,"data-node":M.id,"data-column":D?.column??0,"data-row":D?.row??0,"aria-pressed":M.id===s?"true":"false",title:F?.summary??`There is no kind of node called ${M.kind}.`,style:`left: ${D?.x??0}px; top: ${D?.y??0}px; width: ${D?.width??0}px; --lc-step: ${D?.column??0}${$e}`},j("span",{class:"lc-pad"},k("lc-ins",H?.ins??[],M.id),j("span",{class:"lc-name"},j("b",{},M.title??F?.title??M.kind)),k("lc-outs",H?.outs??[],M.id)),H?.rows.length?j("span",{class:"lc-told"},H.rows.map(W=>j("span",{class:["lc-row",W.how,...v(M.id,W.pin)].filter(Boolean).join(" "),"data-pin":W.pin},j("i",{},W.label),j("b",{},W.value)))):null,j("span",{class:"lc-said"},_))}),T=l?m.get(l.from.node):void 0,$=e.kinds.get(f.get(l?.from.node??"")?.kind??"")?.outputs.find(M=>M.name===l?.from.port),E=(()=>{if(!l?.at||!T)return null;const M={x:T.x+T.width,y:T.outs[l.from.port??""]??T.y+te.pad/2},F=M.x+te.channel/2;return j("path",{class:"lc-rubber",d:Pc([M,{x:F,y:M.y},{x:F,y:l.at.y},l.at],te.curve)})})(),I=h?m.get(h.node):void 0,[P,N]=[u.width,u.height];return j("div",{class:["lc-world",s!==null?"tracing":"",l?"joining":""].filter(Boolean).join(" "),style:`width: ${P}px; height: ${N}px${l?`; --join: var(${e.types.get($?.type??"")?.colour??"--dim"})`:""}`,"data-rows":u.rows.map(M=>`${M.top}:${M.height}`).join(" ")},j("svg",{class:"lc-conduits",width:P,height:N,viewBox:`0 0 ${P} ${N}`,"aria-hidden":"true"},b,E),I?j("i",{class:"lc-slot",style:`left: ${I.x}px; top: ${I.y}px; width: ${I.width}px`}):null,x).html}function mr(t,e){return JSON.stringify($f(t,new Map,e))}function Dc(t,e,n){const s=new Map(t.map(r=>[r.id,r.row])),a=t.find(r=>r.id===e);if(!a)return s;const o=t.find(r=>r.id!==e&&r.column===a.column&&r.row===n);return o&&s.set(o.id,a.row),s.set(e,n),s}function _$(t,e,n,s,a,o){const r=s.map(u=>y("button",{type:"button",...u.colour&&{style:`--pin: var(${u.colour})`}},y("strong",{},u.label),...u.said?[y("span",{},u.said)]:[])),i=y("div",{class:"lc-choice",role:"dialog","aria-label":n,style:`left: ${Math.round(e.left)}px; top: ${Math.round(e.top)}px`},y("p",{},n),y("ul",{},...r.map(u=>y("li",{},u))));let l=!0;const c=jt(t.ownerDocument),h=()=>{l&&(l=!1,c(i),i.remove(),t.ownerDocument.removeEventListener("pointerdown",d,!0),o())},d=u=>{i.contains(u.target)||h()};return r.forEach((u,m)=>u.addEventListener("click",()=>{h(),a(m)})),i.addEventListener("keydown",u=>{u.stopPropagation();const m=r.indexOf(t.ownerDocument.activeElement);if(u.key==="Escape")h();else if(u.key==="ArrowDown")r[Math.min(r.length-1,m+1)]?.focus();else if(u.key==="ArrowUp")r[Math.max(0,m-1)]?.focus();else return;u.preventDefault()}),t.append(i),r[0]?.focus(),t.ownerDocument.addEventListener("pointerdown",d,!0),h}const U$=8;function Y$(t){const e=t.columns.filter(n=>n.about);return e.length>0?j("ul",{class:"bp-peek-columns"},e.map(n=>j("li",{},j("strong",{},n.name),` ${n.about}`))):null}function xf(t,e,n){const s=n.types.get(e),a=j("p",{class:"bp-peek-said"},`${s?.label??e}: ${s?s.describe(t):String(t)}`),o=e==="table"?void 0:s?.becomes?.table,r=e==="table"?t:o?o(t):void 0;return j("div",{class:"bp-peek"},a,o?j("p",{},`Wherever ${n.types.get("table")?.label??"a table"} is taken, it is this one:`):null,r?cf(r,U$):null,r?Y$(r):null)}const J$=new Set(["number","text","flag"]);class K${constructor(e,n){this.kit=e,this.hands=n;const s=y("button",{type:"button",class:"lc-remove",title:"Take this module out of the blueprint (Delete)"},"Remove");s.addEventListener("click",()=>this.shown&&this.hands.remove(this.shown.id)),this.element=y("section",{class:"lc-deck lc-query","aria-label":"The module chosen",hidden:!0},y("p",{class:"lc-deck-head"},y("span",{class:"lc-deck-name"},"Query"),this.title,this.kindSaid,s),y("div",{class:"lc-query-body"},y("div",{class:"lc-query-what"},this.summary,this.said),this.takes,this.gives),this.next),this.gives.addEventListener("click",a=>{const o=a.target.closest(".lc-feed")?.dataset.feed;o!==void 0&&this.shown&&this.hands.feed(this.shown.id,o)})}kit;hands;element;title=y("span",{class:"lc-query-name"});kindSaid=y("span",{class:"lc-query-kind"});summary=y("p",{class:"lc-query-summary"});said=y("p",{class:"lc-query-said"});takes=y("dl",{class:"lc-takes"});gives=y("dl",{class:"lc-gives"});next=y("div",{class:"lc-next",role:"toolbar","aria-label":"What could come next"});rows=new Map;shown=null;offered="";show(e){if(this.element.hidden=e===null,!e){this.shown=null;return}const{node:n,result:s}=e,a=this.kit.kinds.get(n.kind);(this.shown?.id!==n.id||this.shown.kind!==n.kind)&&this.build(n);const o=Ts(s,n.kind,e.holder);this.title.textContent=n.title??a?.title??n.kind,this.kindSaid.textContent=n.title!==void 0&&a&&n.title!==a.title?a.title:"",this.summary.textContent=a?.summary??`There is no kind of node called ${n.kind}.`,this.said.textContent=e.said??o.said,this.said.classList.toggle("trouble",o.trouble);const r=s?.state==="done"?s.settled:{};for(const i of a?.inputs??[]){const l=this.rows.get(i.name);if(!l)continue;const c=e.from.get(i.name),h=e.editors.get(i.name);l.row.classList.toggle("wired",c!==void 0),c?this.showFrom(n,i,l,c):h&&this.showControl(n,i,l,h,r[i.name])}this.showGives(e),this.showNext(e)}build(e){const n=this.kit.kinds.get(e.kind);this.shown={id:e.id,kind:e.kind},this.rows.clear(),this.offered="",this.takes.replaceChildren(...(n?.inputs??[]).map(s=>{const a=y("dd",{}),o=y("i",{class:"lc-port",style:`--pin: var(${this.kit.types.get(s.type)?.colour??"--dim"})`,"aria-hidden":"true"}),r=y("div",{class:"lc-take","data-pin":s.name,title:`${this.kit.types.get(s.type)?.label??s.type}${s.hint?` — ${s.hint}`:""}`},y("dt",{},o,s.label||s.name),a);return this.rows.set(s.name,{row:r,input:new hl(a),from:""}),r})),this.next.replaceChildren()}showFrom(e,n,s,a){const o=`${a.node}:${a.said}`;if(s.from===o)return;const r=y("button",{type:"button",class:"lc-from",title:"Go to the module it comes from"},a.said);r.addEventListener("click",()=>this.hands.go(a.node));const i=y("button",{type:"button",class:"lc-cut",title:"Take this conduit out: the input is written by hand again","aria-label":`Take out the conduit into ${n.label||n.name}`},"Cut");i.addEventListener("click",()=>this.hands.cut(e.id,n.name)),s.input.clear(),s.input.element.append(r,i),s.from=o}showControl(e,n,s,a,o){s.from="";const r=a.kind==="choice"||a.kind==="flag",i=o??n.initial,l=n.label||n.name,c=this.kit.kinds.get(e.kind)?.role,h=()=>{const d=y("button",{type:"button",class:"lc-promote",title:"Put it on the board, as a dial","aria-label":`Put ${l} on the board as a dial`},"Dial");return d.addEventListener("click",()=>this.hands.promote(e.id,n.name)),[d]};s.input.show({editor:a,value:e.values[n.name]??(r?n.initial:void 0),options:{style:"inline",optional:n.optional===!0||!r&&n.initial!==void 0,...i!==void 0&&{settled:String(i)},label:l,changed:(d,u)=>this.hands.write(e.id,n.name,d,u)},...J$.has(n.type)&&c!=="dial"&&c!=="note"&&{beside:h}})}showGives({node:e,result:n,feeding:s,holder:a}){const r=(this.kit.kinds.get(e.kind)?.outputs??[]).map(i=>{const l=n?.state==="done"&&i.name in n.outputs?xf(n.outputs[i.name],i.type,this.kit):j("p",{class:"bp-peek-said"},Ts(n,e.kind,a).said||"It has not run yet."),c=j("i",{class:"lc-port",style:`--pin: var(${this.kit.types.get(i.type)?.colour??"--dim"})`,"aria-hidden":"true"}),h=j("button",{type:"button",class:"lc-feed","data-feed":i.name,"aria-pressed":String(s===i.name),title:"Run a conduit from it: the module pressed next is what it feeds"},"Feed");return j("div",{class:"lc-give","data-key":`give:${i.name}`,"data-pin":i.name},j("dt",{},c,i.label||i.name,h),j("dd",{class:"lc-peek"},l)).html});cl(this.gives,r.join("")),this.gives.hidden=r.length===0}showNext({node:e,next:n}){const s=n.map(a=>a.label).join("\0");this.next.hidden=n.length===0,s!==this.offered&&(this.offered=s,this.next.replaceChildren(y("span",{class:"lc-next-said"},"Next"),...n.map(a=>{const o=y("button",{type:"button",title:`Add it, wired from this module: ${this.kit.kinds.get(a.kind)?.title??a.kind}`},a.label);return o.addEventListener("click",()=>this.hands.follow(e.id,a.label)),o})))}}const V$="Press a module to ask what it takes and gives. Drag the port at its end onto another module to feed it, or the module itself to another row.",X$="Press the module it should feed: those that can take it are lit. Escape lets it go.",Wc="Moved: everything else stays where it stood. Tidy hands the layout back to the display.",fa={below:"Already alone on the last row: there is no row below it to put it on.",above:"Already alone on the first row: there is no row above it to put it on."},Z$=580,Hc=4,qc=28,zc=14,pa=t=>String(t).padStart(2,"0"),Gn=new Map,Q$=[["Press a module","to ask what it does, what it takes and what it gives: its inputs are written there."],["Drag the port at a module's end","onto the module it should feed: the display finds the input that takes it, and asks where several could. Let go where nothing stands, it offers what could take it."],["Drag the port a conduit arrives at","to lift it: onto another module, or off into nothing, which takes it out."],["Drag a module","up or down its column to stand it on another row; with Alt, the arrows do it for the one chosen. Its column is the flow's to say. Tidy hands the layout back to the display."],["Feed","beside an output does the same pad by pad: the module pressed next is fed. Cut, beside an input, takes its conduit out."],["Next","offers what could come after the module chosen: a press adds it, wired and written."],["Dial","beside a value puts it on the board; a dial is turned there, or where it is chosen."],["Add","adds a module of any kind; Remove, or Delete, takes the one chosen away; Undo, or Ctrl+Z, brings it back."],["Undo, or Ctrl+Z,","takes back the last thing done, Ctrl+Z in a field too: all that was typed into the field at once, or, in a box of several lines, the line being typed, or a paste; Redo, or Ctrl+Shift+Z, does it again."],["What moves along a conduit","is what flows; the brighter pulse is what ran again, which is only what follows the dial that was turned. Flow puts the stream to rest."],["Full display","gives it the whole window; ← Back to the page, Escape or the browser's Back gives the page back, where you were. ⤢ there hides the browser's own frame too, where it can."],["Escape","lets go of one thing at a time: a menu, a question or a panel, then a conduit being run or a module carried, then the keyboard in a field of the module asked, then the module chosen, then the browser's full screen ⤢ took, and last the whole window. A browser that keeps Escape to itself gives its full screen back first."],["Text","is the blueprint as it is written, for whatever the pads do not reach: what is typed there is kept, not applied, when it is put away, until Apply writes it or Throw away lets it go. Apply writes nothing while a line cannot be read, and says which. The workbench is a flag away: flags lcars off."]];class e1{constructor(e){this.setting=e,this.work=new vf(e,()=>this.render(),{positions:!1,beside:i=>mr(i,this.layoutOf(i))}),this.query=new K$(e.kit,{write:(i,l,c,h)=>this.work.write(i,l,c,h),promote:(i,l)=>this.promote(i,l),go:i=>this.choose(i),follow:(i,l)=>this.follow(i,l),remove:i=>this.remove(i),feed:(i,l)=>this.feed(i,l),cut:(i,l)=>this.cut(i,l)}),this.board=new Xm({turn:(i,l,c)=>this.work.write(i,"value",l,c),find:i=>this.choose(i),point:i=>this.point(i),rename:(i,l)=>this.work.edit(wi(this.work.now,i,l))});const n=(i,l,c,h)=>{const d=y("button",{type:"button",class:`lc-key lc-key-${i}`,title:c,"aria-label":c},y("span",{class:"lc-key-code","aria-hidden":"true"}),l);return d.addEventListener("click",h),d};this.keys={examples:n("examples","Examples","Open another of the page's examples here",()=>this.toggleExamples()),undo:n("undo","Undo","Undo (Ctrl+Z)",()=>this.work.undo()),redo:n("redo","Redo","Redo (Ctrl+Shift+Z)",()=>this.work.redo()),reset:n("reset","Reset","Reset the blueprint to what the page wrote",()=>this.work.reset()),tidy:n("tidy","Tidy","Tidy: hand the layout back to the display, every module where it would stand of itself",()=>this.arrange(Gn,"Tidied: the layout is the display's again.")),flow:n("flow","Flow","The flow along the conduits, seen flowing: pressed, it rests",()=>this.toggleFlow()),full:n("full","Full display","Full display: give the display the whole window (Esc gives the page back)",()=>this.focus.enter(this.keys.full)),back:n("back","← Back to the page","Back to the page (Esc)",()=>this.focus.leave()),browserFull:n("browser-full","⤢ Whole screen","Whole screen: hide the browser's own frame too",()=>this.focus.toggleBrowserFull())};const s=e.examples.length>1,a=(i,l,c,h)=>{const d=y("button",{type:"button",class:`lc-flip lc-flip-${i}`,title:c,"aria-label":c},l);return d.addEventListener("click",()=>this.flip(h)),d},o=(...i)=>y("span",{class:"lc-rail","aria-hidden":"true"},...i.map(l=>y("i",{class:l}))),r=y("div",{class:"lc-side",role:"toolbar","aria-label":"Blueprint"},this.keys.back,...s?[this.keys.examples]:[],n("add","Add","Add a module: a source, a step, a picture, a note",()=>this.add()),this.keys.undo,this.keys.redo,this.keys.reset,this.keys.tidy,n("text","Text","The blueprint as text, to read, copy or write",()=>this.toggleText()),n("link","Link","Copy a link to the blueprint as it is now",()=>{this.share()}),n("help","Help","Help: how this display is worked",()=>this.toggleHelp()),this.keys.flow,this.keys.browserFull,this.keys.full,this.fill);this.body=y("div",{class:"lc-body"},y("section",{class:"lc-deck lc-flow","aria-label":"The blueprint, as a schematic"},y("p",{class:"lc-deck-head"},y("span",{class:"lc-deck-name"},"Schematic"),this.counted),this.schematic),this.query.element,y("section",{class:"lc-deck lc-readings","aria-label":"The board: dials and pictures"},y("p",{class:"lc-deck-head"},y("span",{class:"lc-deck-name"},"Board")),this.board.element),this.status),this.element=y("div",{class:"lcars","data-bench":"lcars"},y("div",{class:"lc-top"},y("div",{class:"lc-top-side","aria-hidden":"true"},y("span",{},"LCARS")),y("div",{class:"lc-top-body"},y("div",{class:"lc-headline"},this.title,y("p",{class:"lc-sub"},...s?[a("back","◀","The blueprint before this one",-1)]:[],this.count,...s?[a("on","▶","The next blueprint",1)]:[])),this.about),y("span",{class:"lc-elbow","aria-hidden":"true"}),y("div",{class:"lc-bar"},o("a wide","b","c thin"),this.lights,o("d","a"))),y("div",{class:"lc-main"},y("span",{class:"lc-elbow","aria-hidden":"true"}),y("div",{class:"lc-bar"},o("c wide","a","d thin","b","c")),r,this.body));for(const[i,l]of Object.entries(te))this.element.style.setProperty(`--lc-${i}`,`${l}px`);this.focus=new Zm(this.element,{title:()=>this.work.example.title,dismiss:()=>this.dismiss(),home:()=>this.schematic,wake:()=>this.wake(),changed:()=>this.focusChanged()}),this.focusChanged(),this.watched=typeof IntersectionObserver=="function"?new IntersectionObserver(i=>{for(const l of i)this.onScreen=l.isIntersecting;this.showFlow()}):void 0,this.watched?.observe(this.element),this.showFlow(),this.listen(),this.work.still&&this.board.showStill(this.work.still),this.tellAbout(),this.render()}setting;element;work;chosen=null;pointed=null;closeMenu=null;running=null;letGo=null;swallow=!1;stood=new WeakMap;last=Gn;moving=null;flowing=!0;onScreen=!0;watched;title=y("p",{class:"lc-title"});count=y("span",{class:"lc-count"});about=y("p",{class:"lc-about"});lights=y("span",{class:"lc-lights","aria-hidden":"true"});schematic=y("div",{class:"lc-schematic",tabindex:0,role:"group","aria-label":"The schematic: the blueprint's modules and conduits"});counted=y("span",{class:"lc-deck-said"});fill=y("span",{class:"lc-fill","aria-hidden":"true"});body;status=y("p",{class:"lc-status","aria-live":"polite"});query;board;keys;focus;panels=new kf;open(e){e!==this.work.example&&(this.forgetHand(),this.last=Gn,this.work.open(e),this.tellAbout(),this.focus.relabel())}dismiss(){if(this.closeMenu)return this.closeMenu(),!0;if(this.panels.close())return!0;if(this.running)return this.endRun(),!0;if(this.moving)return this.letGo?.(),this.moving=null,this.render(),!0;const e=document.activeElement?.closest("input, select, textarea, [contenteditable]");if(e&&this.element.contains(e)){if(this.query.element.contains(e))return this.schematic.focus({preventScroll:!0}),!0;if(!this.focus.open)return!1}return this.chosen!==null?(this.choose(null),!0):!1}ask(e){this.forgetHand(),this.work.ask(e),this.say()}forgetHand(){this.letGo?.(),this.closeMenu?.(),this.element.querySelector(".wb-examples, .wb-text, .lc-help")?.contains(document.activeElement)&&this.schematic.focus({preventScroll:!0}),this.panels.close(),this.running=null,this.moving=null,this.pointed=null,this.chosen=null,this.swallow=!1}putAway(){this.closeMenu?.(),this.panels.kind!=="text"&&this.panels.close(),!(!this.running&&!this.moving)&&(this.letGo?.(),this.running=null,this.moving=null,this.render())}wake(){this.work.wake()}placed(){}stop(){this.work.stop(),this.watched?.disconnect(),this.forgetHand(),this.focus.stop()}tellAbout(){const{title:e,about:n}=this.work.example,{examples:s}=this.setting,a=s.indexOf(this.work.example);this.title.textContent=e||"Blueprint",this.about.textContent=n,this.about.title=n,this.about.hidden=!n,this.count.textContent=s.length>1&&a>=0?`Blueprint ${a+1} of ${s.length}`:"Blueprint";const o=this.keys.examples.querySelector(".lc-key-code");o&&(o.textContent=a>=0?`${pa(a+1)}-${pa(s.length)}`:"")}render(){const e=this.element.contains(document.activeElement),{work:n}=this;this.chosen!==null&&!n.now.nodes.some(s=>s.id===this.chosen)&&(this.chosen=null),this.drawSchematic(),this.showQuery(),(n.ran||!n.still)&&this.board.show(n.dials(),n.cards()),this.keys.undo.disabled=!n.canUndo,this.keys.redo.disabled=!n.canRedo,this.keys.reset.disabled=!n.own,this.keys.tidy.disabled=mr(n.now,this.put())===mr(n.now,Gn),this.say(),e&&Ym(this.element,this.schematic)}drawSchematic(){const{now:e,evaluation:n,runs:s}=this.work,a=new Map(this.work.dials().map(i=>[i.node,i.said])),o=this.joining(),{moving:r}=this;cl(this.schematic,G$({blueprint:e,kit:this.setting.kit,evaluation:n,chosen:this.chosen,pointed:this.pointed,runs:s,set:a,read:this.setting.files.read,put:r?.rows??this.put(),...o&&{joining:o},...r&&{moving:r}})),this.schematic.classList.toggle("blank",e.nodes.length===0),this.counted.textContent=`${e.nodes.length} ${e.nodes.length===1?"module":"modules"} · ${e.wires.length} ${e.wires.length===1?"conduit":"conduits"}`,this.fill.textContent=`${pa(e.nodes.length)}-${pa(e.wires.length)}`,this.lights.replaceChildren(...e.nodes.map(i=>y("i",{class:n.get(i.id)?.state??"idle"})))}showQuery(){const{kit:e}=this.setting,n=this.work.now,s=n.nodes.find(l=>l.id===this.chosen);if(!s)return this.query.show(null);const a=this.work.dials().find(l=>l.node===s.id),o=new Map(n.wires.flatMap(l=>{const c=n.nodes.find(m=>m.id===l.from.node),h=c&&e.kinds.get(c.kind);if(l.to.node!==s.id||!c)return[];const d=h?.outputs.find(m=>m.name===l.from.pin),u=c.title??h?.title??c.kind;return[[l.to.pin,{node:c.id,said:(h?.outputs.length??0)>1&&d?`${u} · ${d.label}`:u}]]})),r=this.work.evaluation.get(s.id),i=r?.state==="blocked"?n.nodes.find(l=>l.id===r.by):void 0;this.query.show({node:s,result:r,from:o,editors:a?new Map([["value",a.editor]]):this.work.editorsOf(s),next:this.work.nextFor(s.id),...a&&{said:`on the board: ${a.said}`},...i&&{holder:i.title??e.kinds.get(i.kind)?.title??i.kind},...this.running&&!this.running.held&&this.running.from.node===s.id&&{feeding:this.running.from.port}})}say(e){this.status.textContent=e??(this.running&&!this.running.held?X$:this.work.notice||V$)}choose(e){this.chosen=e,this.render(),e!==null&&[...this.schematic.querySelectorAll("[data-node]")].find(n=>n.dataset.node===e)?.scrollIntoView?.({block:"nearest",inline:"nearest"})}point(e){e!==this.pointed&&(this.pointed=e,this.drawSchematic())}follow(e,n){const s=this.work.nextFor(e).find(a=>a.label===n);s&&(this.choose(this.work.follow(e,s,{x:0,y:0})),this.work.tell(`${s.label}: added, wired from what was chosen. What could come after it is offered in turn.`))}promote(e,n){this.work.promote(e,n,{x:0,y:0})!==null&&this.work.tell("On the board now, as a dial: turn it there.")}remove(e){this.work.edit(Um(this.work.now,[e])),this.work.tell("Taken out, with its conduits. Undo brings it back.")}offer(e){const{kit:n}=this.setting,s=this.body.getBoundingClientRect();this.say(e?"Choose what it feeds, typing to narrow it; Escape lets the conduit go.":"Choose what to add, typing to narrow it; Escape closes the menu. What it needs is run to it once it is there."),this.closeMenu=mf(this.body,{kinds:new Map([...n.kinds].filter(([,a])=>this.work.offers(a))),types:n.types},{left:8,top:8,...s.height>0&&{height:Math.max(200,Math.min(420,s.height-16))},side:s.width>=Z$+16},e&&{type:e.type,side:"output"},({kind:a,pin:o})=>this.choose(this.work.add(a.name,{x:0,y:0},e&&o!==void 0?{pin:o,from:{node:e.node,pin:e.pin}}:void 0)),()=>{this.closeMenu=null,this.say()})}add(){if(this.closeMenu)return this.closeMenu();this.offer()}put(){const e=this.work.now,n=this.layoutOf(e);return this.stood.set(e,n),this.last=n,n}layoutOf(e){return this.stood.get(e)??(e===this.work.original?Gn:this.last)}laid(){const e=[...this.schematic.querySelectorAll("[data-node]")].map(a=>({id:a.dataset.node??"",column:Number(a.dataset.column),row:Number(a.dataset.row),y:Number.parseFloat(a.style.top)||0})),s=(this.schematic.querySelector(".lc-world")?.dataset.rows??"").split(" ").filter(Boolean).map(a=>({top:Number(a.split(":")[0]),height:Number(a.split(":")[1])}));return{modules:e,rows:s}}arrange(e,n,s=n){const a=this.work.now,o={...a};this.stood.set(o,e),this.work.edit(o),this.work.tell(this.work.now===a?s:n)}carry(e,n){const s=e.clientY,a=this.laid(),o=a.modules.find(r=>r.id===n);o&&this.track(r=>{if(!this.moving&&Math.abs(r.clientY-s)<Hc)return;this.moving||this.closeMenu?.();const i=o.y+r.clientY-s,l=P$(a.rows,i+te.pad/2);this.moving={node:n,top:i,rows:l===o.row?this.put():Dc(a.modules,n,l),changed:l!==o.row},this.drawSchematic(),this.say("Let go to stand it on this row. A module keeps its column: the flow says which.")},r=>{const{moving:i}=this;return i?(this.moving=null,r.type==="pointercancel"||!i.changed?this.render():this.arrange(i.rows,Wc,(i.rows.get(n)??o.row)>o.row?fa.below:fa.above),!0):!1})}nudge(e){const n=this.laid(),s=n.modules.find(a=>a.id===this.chosen);s&&this.arrange(Dc(n.modules,s.id,s.row+e),Wc,e>0?fa.below:fa.above)}track(e,n){const s=this.element.ownerDocument,a=o=>{this.letGo?.(),n(o)&&(this.swallow=!0,setTimeout(()=>this.swallow=!1,0))};s.addEventListener("pointermove",e),s.addEventListener("pointerup",a),s.addEventListener("pointercancel",a),this.letGo=()=>{s.removeEventListener("pointermove",e),s.removeEventListener("pointerup",a),s.removeEventListener("pointercancel",a),this.letGo=null}}kindOf(e){return this.setting.kit.kinds.get(this.work.now.nodes.find(n=>n.id===e)?.kind??"")}titleOf(e){return this.work.now.nodes.find(n=>n.id===e)?.title??this.kindOf(e)?.title??e}under(e){return e.lifted?Qa(this.work.now,e.lifted.to,"input"):this.work.now}joining(){const{running:e}=this;if(!e)return null;const n=this.under(e),s=new Map(n.nodes.flatMap(a=>{const o=[...new Set(ur(n,this.setting.kit,e.from,{node:a.id}).wires.map(r=>r.to.pin))];return o.length>0?[[a.id,o]]:[]}));return{from:{node:e.from.node,port:e.from.port},into:s,...e.at&&{at:e.at},...e.over&&{over:e.over},...e.lifted&&{lifted:e.lifted.to}}}endAt(e){if(!(e instanceof Element)||!this.schematic.contains(e))return null;const n=e.closest("[data-node]")?.dataset.node,s=e.closest(".lc-ins .lc-tab, .lc-row")?.dataset.pin;return n===void 0?null:{node:n,...s!==void 0&&{pin:s}}}pressed(e){if(this.swallow=!1,e.button!==0||this.running)return;const n=e.target.closest(".lc-tab"),s=e.target.closest("[data-node]")?.dataset.node,a=n?.dataset.pin;if(s===void 0)return;if(!n||a===void 0)return e.pointerType==="touch"?void 0:this.carry(e,s);const o=n.closest(".lc-ins")!==null,r=o?this.work.now.wires.find(h=>h.to.node===s&&h.to.pin===a):void 0;if(o&&!r)return;const i=n.classList.contains("lc-figure")&&(this.kindOf(s)?.outputs.length??0)>1,l=r?{node:r.from.node,pin:r.from.pin,port:r.from.pin}:{node:s,port:a,...!i&&{pin:a}};try{n.releasePointerCapture?.(e.pointerId)}catch{}const c={x:e.clientX,y:e.clientY};this.track(h=>{if(!this.running){if(Math.hypot(h.clientX-c.x,h.clientY-c.y)<Hc)return;this.closeMenu?.(),this.running={from:l,lifted:r??null,held:!0}}this.runTo(h)},h=>this.running?.held?(h.type==="pointercancel"?this.endRun():(this.runTo(h),this.drop(this.running.over??null,{x:h.clientX,y:h.clientY})),!0):!1)}runTo(e){const{running:n}=this;if(!n)return;const s=this.element.ownerDocument,a=this.schematic.getBoundingClientRect();a.width>0&&e.clientX>a.right-qc?this.schematic.scrollLeft+=zc:a.width>0&&e.clientX<a.left+qc&&(this.schematic.scrollLeft-=zc);const o=this.schematic.querySelector(".lc-world")?.getBoundingClientRect();n.at={x:Math.round(e.clientX-(o?.left??0)),y:Math.round(e.clientY-(o?.top??0))},n.over=this.endAt(s.elementFromPoint?.(e.clientX,e.clientY)??e.target),this.drawSchematic();const{over:r}=n;if(!r)return this.say(n.lifted?"Let go on a module to feed it instead, or where nothing stands to take the conduit out.":"Let go on a module that is lit to feed it, or where nothing stands for what could come next.");const i=ur(this.under(n),this.setting.kit,n.from,r),l=this.titleOf(r.node);this.say(i.plain?`Let go to feed ${this.inputSaid(i.plain)} of ${l}.`:i.wires.length>0?`Let go, and say which input of ${l} it feeds.`:`Not there: ${i.refused}.`)}inputSaid(e){return this.kindOf(e.to.node)?.inputs.find(s=>s.name===e.to.pin)?.label||e.to.pin}outputSaid(e){const n=this.kindOf(e.from.node)?.outputs??[],s=n.find(a=>a.name===e.from.pin);return n.length>1?`${this.titleOf(e.from.node)} (${s?.label||e.from.pin})`:this.titleOf(e.from.node)}drop(e,n){const{running:s}=this;if(!s)return;const a=this.under(s);if(this.running=null,!e&&s.lifted)return this.work.edit(a),this.work.tell("Conduit taken out. Undo brings it back.");if(!e){this.render();const r=this.kindOf(s.from.node)?.outputs.find(i=>i.name===s.from.port);s.held&&r&&this.offer({node:s.from.node,pin:r.name,type:r.type});return}const o=ur(a,this.setting.kit,s.from,e);if(o.plain)return this.join(a,o.plain,s.lifted);if(this.render(),o.wires.length===0)return this.work.tell(`Not wired: ${o.refused}.`);this.askWhich(a,o.wires,s.lifted,n)}join(e,n,s){if(s!==null&&s.from.node===n.from.node&&s.from.pin===n.from.pin&&s.to.node===n.to.node&&s.to.pin===n.to.pin)return this.render();this.work.edit(en(e,n)),this.choose(n.to.node),this.work.tell(`${this.outputSaid(n)} now feeds ${this.inputSaid(n)} of ${this.titleOf(n.to.node)}.`)}askWhich(e,n,s,a){const{asked:o,choices:r}=L$(e,this.setting.kit,n),i=this.body.getBoundingClientRect();this.say("Say which, at the pads; Escape lets the conduit go."),this.closeMenu=_$(this.body,{left:Math.max(8,Math.min(a.x-i.left,i.width-260))+this.body.scrollLeft,top:Math.max(8,a.y-i.top)+this.body.scrollTop},o,r,l=>{const c=n[l];c&&this.join(e,c,s)},()=>{this.closeMenu=null,this.say()})}feed(e,n){const{running:s}=this;this.closeMenu?.(),this.running=s&&!s.held&&s.from.node===e&&s.from.pin===n?null:{from:{node:e,pin:n,port:n},lifted:null,held:!1},this.render()}cut(e,n){this.work.edit(Qa(this.work.now,{node:e,pin:n},"input")),this.work.tell("Conduit taken out. Undo brings it back.")}endRun(){this.letGo?.(),this.running=null,this.render()}toggleText(){this.panels.toggle("text",e=>ff(this.body,{text:this.work.text(),draft:this.work.draft,kit:this.setting.kit},{applied:n=>this.work.edit(this.work.laidOut(n)),kept:n=>this.work.keep(n)},e))}async share(){const e=this.work.link();try{await this.setting.copy(e),this.work.tell("A link to this blueprint, as it is now, is copied: whoever opens it sees it so.")}catch{this.work.tell(e)}}toggleExamples(){this.panels.toggle("examples",e=>Qm(this.body,this.setting.examples,this.work.example,n=>this.open(n),e))}flip(e){const{examples:n}=this.setting,s=n.indexOf(this.work.example),a=n[(s+e+n.length)%n.length];a&&this.open(a)}toggleHelp(){this.panels.toggle("help",e=>ef(this.body,{label:"How this display is worked",lines:Q$,className:"lc-help"},e))}toggleFlow(){this.flowing=!this.flowing,this.showFlow()}showFlow(){this.element.classList.toggle("flowing",this.flowing&&this.onScreen),this.keys.flow.setAttribute("aria-pressed",String(this.flowing))}focusChanged(){const{open:e}=this.focus;e||this.putAway(),this.keys.back.hidden=!e,this.keys.full.hidden=e,this.keys.browserFull.hidden=!e||!this.focus.browserFullOffered,this.keys.browserFull.setAttribute("aria-pressed",String(this.focus.browserFull))}listen(){this.schematic.addEventListener("pointerdown",e=>this.pressed(e)),this.schematic.addEventListener("click",e=>{if(this.swallow)return void(this.swallow=!1);if(this.running)return this.drop(this.endAt(e.target),{x:e.clientX,y:e.clientY});const n=e.target?.closest("[data-node]");this.choose(n?.dataset.node&&n.dataset.node!==this.chosen?n.dataset.node:null)}),this.element.addEventListener("keydown",e=>{if(e.key==="Escape"){!e.defaultPrevented&&!e.isComposing&&this.dismiss()&&e.preventDefault();return}const n=o=>{const r=e.target.closest(o);return r!==null&&r!==this.element},s=n("[role=dialog]")?"panel":n("input, select, textarea, [contenteditable]")?"field":"canvas",a=pf(e,s);if(a==="undo")this.work.undo();else if(a==="redo")this.work.redo();else{if(s!=="canvas")return;if((e.key==="Delete"||e.key==="Backspace")&&this.chosen!==null)this.remove(this.chosen);else if(e.altKey&&(e.key==="ArrowDown"||e.key==="ArrowUp")&&this.chosen!==null)this.nudge(e.key==="ArrowDown"?1:-1);else return}e.preventDefault()})}}const t1={name:"lcars",flags:[{name:"lcars",description:"the blueprints as a starship's display: modules on a grid and pads to press, conduits run and modules moved by hand"}],benches:{lcars:t=>new e1(t)}},He={N:1,S:2,E:4,W:8};function Tf(t){const{width:e,height:n,cells:s,links:a}=t,o=e*n-1,r=new Map([[0,-1]]),i=[0];for(let c=0;c<i.length;c+=1){const h=i[c];if(h===o)break;const d=h%e,u=Math.floor(h/e),m=s[h],f=[];m&He.E&&d+1<e&&f.push(h+1),m&He.W&&d>0&&f.push(h-1),m&He.N&&u+1<n&&f.push(h+e),m&He.S&&u>0&&f.push(h-e);const p=a.get(h);p!==void 0&&a.get(p)===h&&f.push(p);for(const g of f)r.has(g)||(r.set(g,h),i.push(g))}if(!r.has(o))return null;const l=[];for(let c=o;c!==-1;c=r.get(c))l.unshift({x:c%e,y:Math.floor(c/e)});return l}function Sf(t){const e=Tf(t);if(!e)return"There is no way out: the only one ran through a sphere that leads nowhere.";const n=e.slice(1).filter((a,o)=>Math.abs(a.x-e[o].x)+Math.abs(a.y-e[o].y)>1).length,s=n===0?"touches no sphere":`jumps through ${n===1?"one sphere":`${n} spheres`}`;return`The way out is ${e.length} rooms long, and ${s}.`}const Gc=0x5deece66dn,n1=0xbn,_c=(1n<<48n)-1n;class s1{seed;constructor(e){this.seed=(BigInt(e)^Gc)&_c}nextInt(e){if((e&-e)===e)return Number(BigInt(e)*BigInt(this.next(31))>>31n);for(;;){const n=this.next(31),s=n%e;if((n-s+(e-1)|0)>=0)return s}}next(e){return this.seed=this.seed*Gc+n1&_c,Number(BigInt.asIntN(32,this.seed>>BigInt(48-e)))}}const Uc=16,a1=[["N","E","W","S"],["W","S","E","N"],["S","E","W","N"]],o1={N:[0,1,"S"],S:[0,-1,"N"],E:[1,0,"W"],W:[-1,0,"E"]};function Mf(t,e,n,{spheres:s=!0}={}){const a=new s1(n),o=new Array(t*e).fill(0),r=new Map,i=[],l=(d,u)=>d+u*t;function c(d,u){i.push({x:d,y:u}),s&&a.nextInt(10)<1&&h(d,u);for(const m of a1[a.nextInt(3)]){const[f,p,g]=o1[m],w=d+f,b=u+p;w<0||b<0||w>=t||b>=e||o[l(w,b)]!==0||(o[l(d,u)]|=He[m],o[l(w,b)]=He[g],c(w,b),i.push({x:d,y:u}))}}function h(d,u){const m=a.nextInt(t),f=a.nextInt(e);o[l(m,f)]===0&&(o[l(d,u)]|=Uc,o[l(m,f)]=Uc,r.set(l(d,u),l(m,f)),r.set(l(m,f),l(d,u)),c(m,f),i.push({x:d,y:u}))}return c(0,0),o[l(0,0)]|=He.S,o[l(t-1,e-1)]|=He.N,{width:t,height:e,cells:o,links:r,path:i}}const Me=10,ga=4;function Af(t,{trail:e,way:n}={}){const{width:s,height:a,cells:o,links:r}=t,i=w=>ga+w*Me,l=w=>ga+(a-1-w)*Me,c=({x:w,y:b})=>[i(w)+Me/2,l(b)+Me/2],h=[];for(let w=0;w<a;w+=1)for(let b=0;b<s;b+=1){const v=o[b+w*s];v&He.S||h.push(`M${i(b)} ${l(w)+Me}h${Me}`),v&He.W||h.push(`M${i(b)} ${l(w)}v${Me}`),w===a-1&&!(v&He.N)&&h.push(`M${i(b)} ${l(w)}h${Me}`),b===s-1&&!(v&He.E)&&h.push(`M${i(b)+Me} ${l(w)}v${Me}`)}const d=new Map;let u=0;const m=[...r].map(([w,b])=>{const v=r.get(b)===w;if(!v)u+=1;else if(!d.has(w)){const T=String.fromCharCode(97+d.size/2%26);d.set(w,T).set(b,T)}const[k,x]=c({x:w%s,y:Math.floor(w/s)});return`<circle class="sphere${v?"":" dead"}" cx="${k}" cy="${x}" r="${Me*.3}"/><text class="letter" x="${k}" y="${x}">${v?d.get(w):"×"}</text>`}),f=w=>w.map((b,v)=>{const k=w[v-1];return`${k&&Math.abs(b.x-k.x)+Math.abs(b.y-k.y)===1?"L":"M"}${c(b).join(" ")}`}).join(""),p=[];if(n&&p.push(`<path class="way" d="${f(n)}"/>`),e!==void 0&&e>0){const w=t.path.slice(0,e),[b,v]=c(w[w.length-1]);p.push(`<path class="trail" d="${f(w)}"/>`,`<circle class="walker" cx="${b}" cy="${v}" r="${Me*.22}"/>`)}return`<svg class="maze" role="img" aria-label="${`A ${s} by ${a} maze with ${r.size} sphere${r.size===1?"":"s"}`+(u?`, ${u} leading nowhere`:"")+"."}" viewBox="0 0 ${s*Me+2*ga} ${a*Me+2*ga}">`+p.join("")+`<path class="walls" d="${h.join("")}"/>`+m.join("")+"</svg>"}const Mn={size:7,seed:543},r1=100;function i1(t){let e,n=0,s=!1,a=null;const o=y("div",{class:"figure"}),r=y("p",{class:"status"}),i=y("output",{},String(Mn.size)),l=y("input",{type:"range",min:5,max:30,step:1,value:Mn.size,oninput:()=>f()}),c=y("input",{type:"number",value:Mn.seed,onchange:()=>f()}),h=y("input",{type:"checkbox",checked:!0,onchange:()=>f()}),d=y("button",{type:"button",onclick:()=>a?g():p()},"walk the camera"),u=y("button",{type:"button",onclick:()=>w()},"show the way out");function m(){o.innerHTML=Af(e,{trail:n,way:s?Tf(e):null})}function f(){g(),n=0,i.textContent=l.value,e=Mf(Number(l.value),Number(l.value),Number(c.value),{spheres:h.checked}),r.textContent=Sf(e),m()}function p(){n>=e.path.length&&(n=0),d.textContent="stop",a=setInterval(()=>{n+=1,m(),n>=e.path.length&&g()},r1)}function g(){a&&clearInterval(a),a=null,d.textContent="walk the camera"}function w(){s=!s,u.textContent=s?"hide the way out":"show the way out",m()}const b=y("button",{type:"button",onclick:()=>(c.value=String(Math.floor(Math.random()*1e6)),f())},"another"),v=y("div",{class:"dials"},y("label",{},"Rooms a side: ",i,l),y("label",{},"Seed: ",c,b),y("label",{},h," spheres, as on 20 May (unticked: 13 May)"));return t.replaceChildren(y("div",{class:"maze-app"},o,r,y("div",{class:"row"},d,u),v)),f(),g}const l1=()=>{const t=Mf(Mn.size,Mn.size,Mn.seed);return`<div class="maze-app"><div class="figure">${Af(t)}</div><p class="status">${Sf(t)}</p></div>`},h1={name:"maze",apps:{maze:i1},stills:{maze:l1}};function c1(t,e){let n=Array.from({length:e.length+1},(s,a)=>a);for(let s=1;s<=t.length;s+=1){const a=[s];for(let o=1;o<=e.length;o+=1){const r=(n[o-1]??0)+(t[s-1]===e[o-1]?0:1);a[o]=Math.min(r,(n[o]??0)+1,(a[o-1]??0)+1)}n=a}return n[e.length]??0}function d1(t,e){if(e.includes(t))return t;let n=null,s=1/0;for(const a of e){const o=c1(t,a);o<s&&([n,s]=[a,o])}return n}const u1=/[\p{L}\p{M}\p{N}']+|[.,!?;:]/gu,m1=/\]\([^)]*\)|^---[\s\S]*?\n---|[#*_`>\[\]|]|::[a-z-]+/gm;function no(t){return t.normalize("NFKC").replace(m1," ").toLowerCase().match(u1)??[]}const wa=" ";class $i{constructor(e,n){this.memory=n;const s=no(e),a=new Map;for(const o of s)a.set(o,(a.get(o)??0)+1);this.vocabulary=[...a.keys()],this.commonest=[...a].reduce((o,r)=>o&&o[1]>=r[1]?o:r,null)?.[0]??null;for(let o=1;o<s.length;o+=1)for(let r=1;r<=n&&r<=o;r+=1){const i=s.slice(o-r,o).join(wa),l=this.followers.get(i)??new Map;l.set(s[o]??"",(l.get(s[o]??"")??0)+1),this.followers.set(i,l)}}memory;vocabulary;commonest;followers=new Map;after(e){for(let n=Math.min(this.memory,e.length);n>=1;n-=1){const s=e.slice(-n),a=this.followers.get(s.join(wa));if(a)return{context:s,candidates:Yc(a)}}return{context:[],candidates:[]}}transitions(){return[...this.followers].filter(([e])=>e.split(wa).length===this.memory).flatMap(([e,n])=>Yc(n).map(s=>({context:e.split(wa),...s}))).sort((e,n)=>n.probability-e.probability||n.count-e.count)}}function Yc(t){const e=[...t.values()].reduce((n,s)=>n+s,0);return[...t].map(([n,s])=>({word:n,count:s,probability:s/e})).sort((n,s)=>s.count-n.count)}function f1(t,e){let n=e();for(const s of t)if(n-=s.probability,n<=0)return s.word;return t[t.length-1]?.word??null}function Jc(t){return t.reduce((e,n)=>e===""||/^[.,!?;:]$/.test(n)?e+n:`${e} ${n}`,"")}function Ef(t,e){if(e<=0)return t.map((a,o)=>({...a,probability:o===0?1:0}));const n=t.map(a=>a.probability**(1/e)),s=n.reduce((a,o)=>a+o,0);return t.map((a,o)=>({...a,probability:(n[o]??0)/s}))}const fr=40,Kc=8,pr=t=>`${Math.round(t*100)}%`;function Of(t,e,n){const{context:s,candidates:a}=t.after(e),o=a.slice(0,Kc),r=Ef(a,n).slice(0,Kc),i=a.reduce((p,{count:g})=>p+g,0),l=e.slice(0,e.length-s.length),c=`<p class="written">${S(Jc(l))}${l.length&&s.length?" ":""}${s.length?`<mark>${S(Jc(s))}</mark>`:""}<span class="caret"></span></p>`,h=o.length?`<ol class="offered">${o.map(({word:p,count:g,probability:w},b)=>{const v=r[b]?.probability??0;return`<li><button type="button" data-word="${S(p)}" title="seen ${g} of ${i} times: ${pr(w)} as learnt"><span class="word">${S(p)}</span><span class="chance" style="--p:${v.toFixed(3)}"></span><span class="figure">${pr(v)}</span></button></li>`}).join("")}</ol>`:`<p class="offered">It never saw anything follow “${S(e[e.length-1]??"")}”. This is where it stops.</p>`,d=p=>s.length===t.memory&&p.context.join(" ")===s.join(" "),u=t.transitions(),m=[...u.filter(d),...u.filter(p=>!d(p))].slice(0,fr).map(p=>`<tr${d(p)?' class="now"':""}><td>${S(p.context.join(" "))}</td><td>${S(p.word)}</td><td>${p.count}</td><td>${pr(p.probability)}</td></tr>`).join(""),f=`<table class="learnt"><caption>What it learnt: ${u.length} transitions between ${t.vocabulary.length} words${u.length>fr?`, the first ${fr} shown`:""}</caption><thead><tr><th>after</th><th>comes</th><th>seen</th><th>chance</th></tr></thead><tbody>${m}</tbody></table>`;return`<div class="next-word">${c}<h4>What may come next</h4>${h}${f}</div>`}const Ba="The cat is happy. The dog is glad. The cat sleeps. The dog plays. The cat eats. The dog runs. The car is fast. The car goes far.",p1=350;function g1(t,{site:e}){const n={small:()=>Ba,site:()=>e.pages.map($=>$.body).join(`

`),own:()=>h.value};let s=new $i(Ba,1),a=no("the"),o=null;const r=y("div"),i=($,E)=>y("option",{value:$},E),l=y("select",{onchange:()=>w()},i("small","eight short sentences"),i("site","this website"),i("own","your own text")),c=y("select",{onchange:()=>w()},i(1,"one word back"),i(2,"two words back"),i(3,"three words back")),h=y("textarea",{rows:5,hidden:!0,placeholder:"Paste any text here. The longer, the better it pretends.",oninput:()=>w()}),d=y("output",{},"1"),u=y("input",{type:"range",min:0,max:2,step:.1,value:1,oninput:()=>p()}),m=y("input",{type:"text",value:"the",onchange:()=>g()}),f=y("button",{type:"button",onclick:()=>o?k():v()},"write");function p(){d.textContent=u.value,r.innerHTML=Of(s,a,Number(u.value))}function g(){k();const $=no(m.value).flatMap(E=>d1(E,s.vocabulary)??[]);a=$.length?$:s.commonest?[s.commonest]:[],p()}function w(){h.hidden=l.value!=="own",s=new $i(n[l.value]?.()??Ba,Number(c.value)),g()}function b(){const $=f1(Ef(s.after(a).candidates,Number(u.value)),Math.random);return $===null?!1:(a=[...a,$],p(),!0)}function v(){f.textContent="stop",o=setInterval(()=>{b()||k()},p1)}function k(){o&&clearInterval(o),o=null,f.textContent="write"}r.addEventListener("click",$=>{const E=$.target?.closest("[data-word]")?.getAttribute("data-word");E&&(a=[...a,E],p())});const x=y("div",{class:"dials"},y("label",{},"It has read",l),y("label",{},"It looks",c),y("label",{},"Temperature: ",d,u),y("label",{},"Start from",m)),T=y("div",{class:"row"},y("button",{type:"button",onclick:()=>{b()}},"next word"),f,y("button",{type:"button",onclick:()=>g()},"start over"));return t.replaceChildren(x,h,T,r),p(),k}const w1=()=>Of(new $i(Ba,1),no("the"),1),y1={name:"next-word",apps:{"next-word":g1},stills:{"next-word":w1}},gr={"string-cache-map":"a WeakMap replacement for string keys, with a bounded cache behind it","async-barrier":"a helper that makes async/await tests say what they wait for","spy-middleware":"a Redux middleware for spying on actions in tests","grunt-frontmatter":"a Grunt task: many files with YAML front matter into one JSON","object-canonical-keys":"always the same array of keys for the same keys, so comparisons stay cheap","async-deferrer":"one function that returns a promise, or resolves it"},Vc=160,wr=28,Ra=t=>t.toLocaleString("en-US");function yr(t,e){const n=Math.max(1,...t.map(e)),s=Vc/t.length,a=t.map((o,r)=>{const i=e(o)/n*(wr-2);return`<rect x="${(r*s+1).toFixed(1)}" y="${(wr-i).toFixed(1)}" width="${(s-2).toFixed(1)}" height="${i.toFixed(1)}"><title>${o}: ${Ra(e(o))}</title></rect>`}).join("");return`<svg class="spark" viewBox="0 0 ${Vc} ${wr}" role="img" aria-label="Downloads a year, ${t[0]} to ${t[t.length-1]}">${a}</svg>`}function If(t){const e=Object.keys(t.years).sort(),n=h=>d=>t.years[d]?.[h]??0,s=h=>e.reduce((d,u)=>d+h(u),0),a=Object.keys(gr).sort((h,d)=>s(n(d))-s(n(h))),o=[...new Set(e.flatMap(h=>Object.keys(t.years[h]??{})))].filter(h=>!(h in gr)),r=h=>o.reduce((d,u)=>d+n(u)(h),0),i=h=>Object.values(t.years[h]??{}).reduce((d,u)=>d+u,0),l=a.filter(h=>s(n(h))>0).map(h=>`<tr><th scope="row"><a href="https://www.npmjs.com/package/${h}"><code>${h}</code></a><span>${gr[h]}</span></th><td>${yr(e,n(h))}</td><td>${Ra(s(n(h)))}</td></tr>`).join(""),c=o.length?`<tr><th scope="row">the other ${o.length}<span>mostly AngularJS and Redux helpers written for one project each</span></th><td>${yr(e,r)}</td><td>${Ra(s(r))}</td></tr>`:"";return`<figure class="packages"><table class="packages"><thead><tr><th>package</th><th>${e[0]} to ${e[e.length-1]}, a bar a year</th><th>downloads</th></tr></thead><tbody>${l}${c}</tbody><tfoot><tr><th scope="row">all of them</th><td>${yr(e,i)}</td><td>${Ra(s(i))}</td></tr></tfoot></table></figure>`}function b1(t){if(t.querySelector("figure"))return;const e=Zi(t,"/data/npm/index.json");fetch("/data/npm/downloads.json").then(n=>n.json()).then(n=>{t.innerHTML=If(n),t.append(e)}).catch(()=>{t.textContent="The download counts did not arrive. The rest of the page does not depend on them."})}const br=["string-cache-map","async-barrier","spy-middleware","grunt-frontmatter","object-canonical-keys","gherkin-genie","async-deferrer","egg-hatchery","angular-tags","class-strict","micro-egg-hatchery","node-dio","ducks-middleware","drpx-updateable","generator-drpx","grunt-ngtags","teal-redux-egg","ducks-reducer","drpx-storage-mocks","strict-classes","ngtags","redux-egg","esmoquin","drpx-storage","dio-provider","drpx-components","grunt-angular-tags","drpx-bind-angular","drpx-toggle","drpx-id","drpx-seo","drpx-otherwisehome","drpx-class-route","drpx-transcludeto"],vr="downloads.json",v1={name:"npm",directory:"public/data/npm",firstYear:2015,files:[vr],about:{measures:"downloads a year of the npm packages published as drpicox",attribution:"npm, Inc. Download counts of the public registry.",dataset:"https://github.com/npm/registry/blob/main/docs/download-counts.md",packages:br},requestsFor(t){return[`https://api.npmjs.org/downloads/point/${t}-01-01:${t}-12-31/${br.join(",")}`]},withYear(t,e,n){const s=n[0],a=Object.entries(typeof s=="object"&&s!==null?s:{}).flatMap(([o,r])=>{const i=r?.downloads;return br.includes(o)&&typeof i=="number"&&i>0?[[o,i]]:[]});if(a.length===0)throw new Error("the registry did not answer with downloads");return{[vr]:{years:{...t[vr]?.years,[e]:Object.fromEntries(a)}}}}},k1=t=>If(JSON.parse(t("/data/npm/downloads.json")))+go(JSON.parse(t("/data/npm/index.json"))),$1={name:"packages",apps:{packages:b1},stills:{packages:k1},sources:[v1]},x1={node:{a:"a box",one:"box",many:"boxes"},input:{a:"a setting",one:"setting",many:"settings"},output:{a:"an answer",one:"answer",many:"answers"},pin:{a:"a dot",one:"dot",many:"dots"},wire:{a:"a connection",one:"connection",many:"connections",verb:"connect",done:"connected",from:"to",into:"to",outOf:"from"},dial:{a:"a setting",one:"setting",many:"settings",verb:"set",does:"sets",done:"set",asNode:"a Setting box"},canvas:{one:"drawing",the:"the drawing",on:"in the drawing"},board:{one:"answers",the:"the answers",on:"among the answers"},plainTitles:!0},T1={name:"plain",flags:[{name:"plain",description:"the blueprints in plain words: box, setting and answer, where the canvas says node, pin and wire"}],words:{plain:x1}},S1={name:"portfolio",flags:[{name:"portfolio",description:"the lists with pictures as cards, the width of a program",trial:.5}]},M1=/^\s*\* (.*)$/,A1=/^#{1,6} /;function E1(t){let e="";const n=[],s={s:0,n:0},a=i=>e+=e===""?i.toLowerCase():i[0].toUpperCase()+i.slice(1).toLowerCase(),o=(i,l)=>{s[l]+=1;const c=/shouldBe/i.test(e)&&!n.some(h=>h.name==="expected");n.push({value:i,name:c?"expected":`${l}${s[l]}`})},r=t.matchAll(/([A-Za-z]+)|("[^"]+")|(\d+)/g);for(const[,i,l,c]of r)i?a(i):l?(o(l,"s"),a("S")):c&&(o(c,"n"),a("N"));return{name:e,args:n}}const O1=["there","is","are","has","have","need","needs"],_n=(t,e)=>new RegExp(`\\b${e}\\b`,"i").test(t);function I1(t,e){if(t.length===0)return[{line:e,message:'does not have any executable instruction by tests. Post lines that run must begin with " * ".'}];if(!t.some(a=>/should/i.test(a.name)))return[{line:t[t.length-1].line,message:'does not have any executable instruction that contains "should": at least one line must test that the outcome is the expected.'}];for(const a of t){const o=O1.find(r=>_n(a.text,r));if(o&&!_n(a.text,"given")&&!_n(a.text,"should"))return[{line:a.line,message:`has an instruction with the word "${o}" but no "should" or "given". Add "given" if it sets up, or "should" if it checks a result.`}]}const n=t.find(a=>_n(a.text,"given")&&_n(a.text,"should"));if(n)return[{line:n.line,message:'has an instruction with the word "given" and "should" at the same time. Keep "given" for a setup, "should" for an assertion.'}];if(t.some(a=>a.name===""))return[{line:t.find(a=>a.name==="").line,message:"has an instruction with no words in it."}];const s=t[t.length-1];return/should/i.test(s.name)?[]:[{line:s.line,message:'the last instruction must contain "should": a post ends by checking what it set out to show.'}]}function C1(t){const[e="",...n]=t.replace(/\.md$/,"").split("_");return`Post_${e.replace(/-/g,"")}_${n.map(s=>s[0].toUpperCase()+s.slice(1)).join("")}_Context`}function Cf(t,e){const n=t.replace(/^---[\s\S]*?\n---\n/,m=>m.replace(/[^\n]/g,"")).split(`
`),s=n.find(m=>/^# /.test(m))?.slice(2).trim()??e,a=C1(e),o=[],r=[];n.forEach((m,f)=>{const p=M1.exec(m);if(p){const{name:g,args:w}=E1(p[1]??""),b=`${g}(${w.map(v=>v.value).join(", ")})`;o.push({line:f+1,text:m.trim(),name:g,args:w,call:b}),r.push(`  await context.${b};	// ${m.trim()}`)}else A1.test(m)&&r.push("",`  // ${m.trim()}`)});const i=Math.max(0,...r.map(m=>m.indexOf("	"))),l=r.map(m=>m.includes("	")?m.replace("	"," ".repeat(i-m.indexOf("	")+1)):m),c=["// !!! IMPORTANT !!!","// This test file is AUTOGENERATED by yarn create-tests","// DO NOT MODIFY manually.","",`test("${e}", async () => {`,`  const context = new ${a}();`,"  await context.beforeTest();",...l,"","  await context.afterTest();","});",""].join(`
`),h=new Set,d=o.filter(m=>!h.has(m.name)&&h.add(m.name)),u=[`export class ${a} {`,"  async beforeTest() {}","",...d.flatMap(m=>[`  async ${m.name}(${m.args.map(f=>f.name).join(", ")}) {`,"    // TODO","  }",""]),"  async afterTest() {}","}",""].join(`
`);return{title:s,className:a,steps:o,test:c,context:u,problems:I1(o,n.length)}}const rs=[{file:"2022-07-15_hello_blog.md",label:"Hello Blog — the first post of the course",markdown:`---
writer: drpicox
coder: drpicox
package: blog
---
# Hello Blog

You can find here the blog.
The blog is a contract, between you, the player, and me, the maker of this game.

## How to use the blog

The blog is available in the application, and you can arrive through the header.

 * Go to the blog section,
 * You should see a list of posts,
 * The last post title should be "Hello Blog", this post
 * Go to the "Hello Blog" post,
 * You should see the "Hello Blog" post
 * The post should contain "this text", which is here.

_Thanks for the read._
`},{file:"2022-07-25_ideas_have_xp.md",label:"Ideas Have XP — a rule of the game, shortened",markdown:`---
writer: drpicox
package: idea
---
# Ideas Have XP

The more you practice an idea, more skilled you become.
So get ready to accumulate experience points.

## Increasing XP

When the game begins, the XP in any idea is zero.

 * Enter the game.
 * There should be the "Harvest Idea" idea.
 * The "Harvest Idea" should have 0 XP.

But when you start using them, the XP in the "Harvest Idea" idea should increase.

 * Draw a card from the "Harvest Idea" idea.
 * Move the "Harvest Idea" card to its own stack.
 * Move the "Villager" card on top of the "Harvest Idea" card.
 * Move the "Berry Bush" card on top of the "Villager" card.
 * There should be 1 stack of 1 "Harvest Idea", 1 "Villager", and 1 "Berry Bush" cards.
 * End the current moon.
 * The "Harvest Idea" should have 1 XP.

### Gaining several XP at once

We won only one XP because there was only one use of the idea.
But what if we create two piles?

 * Given a new game.
 * Given there is the "Harvest Idea" idea.
 * Given there are 1 "Berry" cards.
 * Given there are 2 stacks of 1 "Harvest Idea", 1 "Villager", and 1 "Berry Bush" cards.
 * End the current moon.
 * The "Harvest Idea" should have 2 XP.
`}],$o=t=>new Set(t.split(/\s+/).filter(Boolean)),N1=$o(`
  var let const function return if else for while do break continue new this
  true false null undefined class extends import export from default async await
  throw try catch finally typeof instanceof in of switch case delete void yield`),j1=$o(`
  auto break case char const continue default do double else enum extern float for goto if
  inline int long register restrict return short signed sizeof static struct switch typedef
  union unsigned void volatile while NULL true false`),L1=$o(`
  abstract assert boolean break byte case catch char class const continue default do double
  else enum extends final finally float for goto if implements import instanceof int interface
  long native new package private protected public return short static strictfp super switch
  synchronized this throw throws transient try var void volatile while true false null`),P1=$o(`
  AND AS CASE CLS CONST DECLARE DEFDBL DIM DO DOUBLE ELSE END EXIT FOR FUNCTION IF IS
  LOCATE LOOP NEXT NOT OR PRINT RANDOMIZE SCREEN SELECT SHARED STATIC STEP SUB THEN TO
  UNTIL WHILE OPTION BASE`);function de(t,e){return`<span class="hl-${t}">${S(e)}</span>`}function fl(t,e,n){for(let s=e+1;s<t.length;s+=1)if(t[s]==="\\")s+=1;else if(t[s]===n)return s+1;return t.length}function kr(t,e,n){let s="",a=0;for(;a<t.length;){const o=t.slice(a);let r;const i=t.lastIndexOf(`
`,a-1)+1,l=/^\s*$/.test(t.slice(i,a));if(o.startsWith("//")||n&&o[0]==="#"&&l){const c=t.indexOf(`
`,a),h=c<0?t.length:c;s+=de(o[0]==="#"?"a":"c",t.slice(a,h)),a=h}else if(o.startsWith("/*")){const c=t.indexOf("*/",a+2),h=c<0?t.length:c+2;s+=de("c",t.slice(a,h)),a=h}else if(o[0]==='"'||o[0]==="'"||o[0]==="`"){const c=fl(t,a,o[0]??"");s+=de("s",t.slice(a,c)),a=c}else if(r=/^[A-Za-z_$][\w$]*/.exec(o)){const c=r[0];s+=e.has(c)?de("k",c):S(c),a+=c.length}else(r=/^\d+(?:\.\d+)?/.exec(o))?(s+=de("n",r[0]),a+=r[0].length):(s+=S(o[0]??""),a+=1)}return s}function F1(t){let e="",n=0;for(;n<t.length;){const s=t.slice(n);let a;if(s.startsWith("%")){const o=t.indexOf(`
`,n),r=o<0?t.length:o;e+=de("c",t.slice(n,r)),n=r}else if(s.startsWith("/*")){const o=t.indexOf("*/",n+2),r=o<0?t.length:o+2;e+=de("c",t.slice(n,r)),n=r}else if(s[0]==="'"){const o=fl(t,n,"'");e+=de("s",t.slice(n,o)),n=o}else if(s.startsWith("-->")||s.startsWith(":-")){const o=s.startsWith("-->")?"-->":":-";e+=de("k",o),n+=o.length}else(a=/^[A-Z_][\w]*/.exec(s))?(e+=de("a",a[0]),n+=a[0].length):(a=/^[a-z][\w]*/.exec(s))?(e+=S(a[0]),n+=a[0].length):(e+=S(s[0]??""),n+=1)}return e}function B1(t){let e="",n=0;for(;n<t.length;){const s=t.slice(n);let a;if(s[0]==="'"||/^REM\b/i.test(s)){const o=t.indexOf(`
`,n),r=o<0?t.length:o;e+=de("c",t.slice(n,r)),n=r}else if(s[0]==='"'){const o=t.indexOf('"',n+1),r=o<0?t.length:o+1;e+=de("s",t.slice(n,r)),n=r}else(a=/^[A-Za-z_][\w]*[$!#%&]?/.exec(s))?(e+=P1.has(a[0].toUpperCase())?de("k",a[0]):S(a[0]),n+=a[0].length):(a=/^\d+(?:\.\d+)?/.exec(s))?(e+=de("n",a[0]),n+=a[0].length):(e+=S(s[0]??""),n+=1)}return e}function R1(t){let e="",n=0;for(;n<t.length;){const s=t.slice(n);if(s.startsWith("<!--")){const o=t.indexOf("-->",n+4),r=o<0?t.length:o+3;e+=de("c",t.slice(n,r)),n=r;continue}const a=/^<(\/?)([A-Za-z][\w-]*)/.exec(s);if(!a){const o=t.indexOf("<",n+1),r=o<0?t.length:o;e+=S(t.slice(n,r)),n=r;continue}for(e+=`&lt;${a[1]}${de("t",a[2]??"")}`,n+=a[0].length;n<t.length&&t[n]!==">";){const o=t.slice(n);let r;if(r=/^\s+/.exec(o))e+=r[0],n+=r[0].length;else if(r=/^[A-Za-z_:][\w:.-]*/.exec(o))e+=de("a",r[0]),n+=r[0].length;else if(o[0]==="="&&(o[1]==='"'||o[1]==="'")){const i=fl(t,n+1,o[1]??"");e+=`=${de("s",t.slice(n+1,i))}`,n=i}else e+=S(o[0]??""),n+=1}t[n]===">"&&(e+="&gt;",n+=1)}return e}const D1=/^(\s*)(Feature:|Background:|Scenario Outline:|Scenario:|Example:|Examples:|Rule:|Given|When|Then|And|But|\*)(?=\s|$)/;function W1(t){return t.split(`
`).map(e=>{const n=e.trimStart(),s=e.slice(0,e.length-n.length);if(n.startsWith("#"))return s+de("c",n);if(n.startsWith("@"))return s+de("a",n);const a=D1.exec(e),o=a?s+de("k",a[2]??""):"",r=a?e.slice(a[0].length):e;return a?o+r.split(/("[^"]*"|\b\d+(?:\.\d+)?\b)/).map(i=>/^"/.test(i)?de("s",i):/^\d/.test(i)?de("n",i):S(i)).join(""):S(e)}).join(`
`)}function Fe(t,e){return e==="js"||e==="javascript"?kr(t,N1,!1):e==="c"?kr(t,j1,!0):e==="java"?kr(t,L1,!1):e==="prolog"?F1(t):e==="html"?R1(t):e==="basic"?B1(t):e==="gherkin"||e==="feature"?W1(t):S(t)}function Nf(t,e){return`<div class="compiled">${t.problems.length?`<div class="refused"><strong>${S(e)}</strong> line ${t.problems[0].line}: ${S(t.problems[0].message)}<br>The tests are not written until the post is fixed.</div>`:""}<h4>${S(e.replace(/\.md$/,""))} → the test, never edited by hand</h4><pre><code>${Fe(t.test,"js")}</code></pre><h4>→ the context, written once and filled in by the coder</h4><pre><code>${Fe(t.context,"js")}</code></pre></div>`}function H1(t){const e=y("div"),n=y("textarea",{class:"post",spellcheck:!1,rows:28,oninput:()=>r()}),s=y("input",{type:"text",value:rs[0].file,oninput:()=>r()}),a=y("select",{onchange:()=>o(Number(a.value))},...rs.map((i,l)=>y("option",{value:l},i.label)));function o(i){const l=rs[i]??rs[0];n.value=l.markdown,s.value=l.file,r()}function r(){e.innerHTML=Nf(Cf(n.value,s.value),s.value)}t.replaceChildren(y("div",{class:"row"},y("label",{},"Post ",a),y("label",{},"File ",s)),y("div",{class:"post-tests"},n,e)),o(0)}const q1=()=>{const t=rs[0];return`<div class="post-tests"><pre class="post">${t.markdown.replace(/&/g,"&amp;").replace(/</g,"&lt;")}</pre>${Nf(Cf(t.markdown,t.file),t.file)}</div>`},z1={name:"post-tests",apps:{"post-tests":H1},stills:{"post-tests":q1}},ya=t=>t.outputs?.table,Xc=(t,e)=>t.columns.some(n=>n.name===e&&n.key),G1={name:"cross",title:"Cross two sources",role:"paint",shelf:"Recipes",flag:"recipes",summary:"Two tables in one node: joined on the keys they share, kept to what was measured whole, the season and the years taken out if asked, and a column of one against a column of the other — their correlation, and a scatter.",plain:{summary:"Two tables in one box: joined on the keys they share, kept to what was measured whole, the season and the years taken out if asked, and a column of one against a column of the other — their correlation, and a scatter."},inputs:[{name:"left",label:"one",type:"table"},{name:"right",label:"the other",type:"table"},{name:"x",label:"x, of the one",type:"text",optional:!0,editor:{kind:"column",of:"left",numeric:!0}},{name:"y",label:"y, of the other",type:"text",optional:!0,editor:{kind:"column",of:"right",numeric:!0}},{name:"out",label:"taking out",type:"text",initial:"both",editor:{kind:"choice",choices:[{value:"nothing",label:"nothing"},{value:"season",label:"the season"},{value:"both",label:"the season and the years"}]}}],outputs:[{name:"r",label:"r",type:"number"},{name:"table",label:"what is left",type:"table"}],run:(t,e)=>{const[n,s]=[t.left,t.right],a=X(n,t.x,"x, of the one",{numeric:!0,measured:!0}),o=X(s,t.y,"y, of the other",{numeric:!0,measured:!0}),r=af.run({left:n,right:s},e),i=ya(r),l=String(r.settled?.on??"").split(" "),c=s.columns.filter(v=>!l.includes(v.name)).findIndex(v=>v.name===o.name),h=i.columns[n.columns.length+c]?.name??o.name,d=i.columns.some(v=>v.name==="whole")?ya(of.run({table:i,column:"whole",is:"equals",value:"yes"},e)):i,u=String(t.out??"both"),m=Xc(d,"year")&&Xc(d,"month"),f=m&&u!=="nothing"?ya(yi.run({table:d,by:"month"},e)):d,p=m&&u==="both"?ya(yi.run({table:f,by:"year"},e)):f,g={table:p,x:a.name,y:h},w=tf.run({...g,of:"values"},e),b=hf.run({...g,...p.columns.some(v=>v.name==="season")&&{colour:"season"},fit:!0},e);return{outputs:{r:w.outputs?.r,table:p},...b.painting&&{painting:b.painting},...w.said&&{said:w.said},settled:{x:a.name,y:o.name}}}};function Zc(t,e){const[n,s]=String(t??"").split(/[\s,–-]+/).filter(Boolean).map(Number);if(n===void 0||s===void 0||!Number.isFinite(n)||!Number.isFinite(s))throw new Error(`${e}: two hours, as 13 16`);return[Math.min(n,s),Math.max(n,s)]}const _1={name:"day-parts",title:"Two times of day",role:"step",shelf:"Recipes",flag:"recipes",summary:"Two times of a day compared in one node: for every day the hours make up — a month of a year — the mean of the first hours and of the second, and how much the second rose over the first.",plain:{summary:"Two times of a day compared in one box: for every day the hours make up — a month of a year — the mean of the first hours and of the second, and how much the second rose over the first."},inputs:[{name:"table",label:"table",type:"table"},{name:"value",label:"of",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0}},{name:"first",label:"first, hours",type:"text",initial:"13 16",hint:"two hours, as 13 16: from the one to the other, both in"},{name:"second",label:"then, hours",type:"text",initial:"19 22",hint:"two hours, as 19 22"}],outputs:[{name:"table",label:"table",type:"table"}],run:t=>{const e=t.table,n=X(e,"hour","hours"),s=X(e,t.value,"of",{numeric:!0,measured:!0,besides:[n.name]}),[a,o]=[Zc(t.first,"first, hours"),Zc(t.second,"then, hours")],r=e.columns.filter(u=>u.key&&u.name!==n.name),i=new Map;for(const u of e.rows){const m=JSON.stringify(r.map(f=>u[f.name]??null));i.set(m,[...i.get(m)??[],u])}const l=(u,[m,f])=>{const p=u.filter(g=>Number(g[n.name])>=m&&Number(g[n.name])<=f).flatMap(g=>typeof g[s.name]=="number"?[g[s.name]]:[]);return p.length>0?p.reduce((g,w)=>g+w,0)/p.length:null},c=[...i.values()].map(u=>{const[m,f]=[l(u,a),l(u,o)];return{...Object.fromEntries(r.map(p=>[p.name,u[0]?.[p.name]??null])),early:m,late:f,rise:m===null||f===null?null:f-m}}),h=s.unit===void 0?{}:{unit:s.unit};return{outputs:{table:{columns:[...r,{name:"early",kind:"number",...h,about:`the mean of ${s.name}, hours ${a[0]} to ${a[1]}`},{name:"late",kind:"number",...h,about:`the mean of ${s.name}, hours ${o[0]} to ${o[1]}`},{name:"rise",kind:"number",...h,about:"the later less the earlier"}],rows:c,credits:e.credits}},said:`${c.length} rows: hours ${a.join("–")} against ${o.join("–")}`,settled:{value:s.name}}}},U1={name:"recipes",flags:[{name:"recipes",description:"bigger nodes in the blueprints: two sources crossed, two times of a day compared, each one node"}],nodes:[G1,_1]},qe=[{code:"estartit",name:"Off L'Estartit",lat:42.125,lon:3.375},{code:"barcelona",name:"Off Barcelona",lat:41.375,lon:2.375},{code:"tarragona",name:"Off Tarragona",lat:41.125,lon:1.375},{code:"ebre",name:"Off the Ebre delta",lat:40.625,lon:.875}],so={kind:"choice",choices:[...qe.map(t=>({value:t.code,label:t.name})),{value:"all",label:"every point"}]},Qc="/data/sea/running.json";function pl(t,e){const n=e==="all"?qe.map(l=>l.code):[e];if(!qe.some(l=>l.code===n[0]))throw new Error(`off: there is no point ${e}`);const s=al(t,Qc),a=s===null?null:Nt(()=>s,Qc),o=n.map(l=>wt(JSON.parse(t(`/data/sea/${l}.json`)),a,`${l}.json`)),r=JSON.parse(t("/data/sea/index.json")),i=a&&a.refreshed>r.refreshed?a.refreshed:r.refreshed;return{points:o,credit:{said:r.attribution,refreshed:i}}}const Y1=864e5,ed=t=>Math.round(t*100)/100,$r=(t,e)=>new Date(Date.UTC(t,0,1)+e*Y1).toISOString().slice(0,10),J1={name:"sea-days",title:"Sea day by day",role:"source",shelf:"Sea",summary:"A year of the sea off a stretch of the coast, day by day, beside the normal for each day — the mean of the same day over the years asked — and how far above it.",inputs:[{name:"point",label:"off",type:"text",initial:"barcelona",editor:{kind:"choice",choices:so.kind==="choice"?so.choices.filter(t=>t.value!=="all"):[]}},{name:"year",label:"the year",type:"number",optional:!0,editor:{kind:"number",min:1982,max:2100,step:1},hint:"the latest the site has when left empty"},{name:"from",label:"normal from",type:"number",initial:1991,editor:{kind:"number",min:1982,max:2100,step:1}},{name:"to",label:"normal to",type:"number",initial:2020,editor:{kind:"number",min:1982,max:2100,step:1}}],outputs:[{name:"table",label:"table",type:"table"}],run:(t,{read:e})=>{const{points:[n],credit:s}=pl(e,String(t.point));if(!n)throw new Error("off: there is no point to read");const a=Object.keys(n.years).map(Number),o=t.year===void 0||t.year===""?Math.max(...a):Number(t.year),r=n.years[String(o)];if(!r)throw new Error(`the year: the site holds ${a[0]} to ${a.at(-1)}, not ${o}`);const[i,l]=[Number(t.from),Number(t.to)],c=new Map;for(const[u,m]of Object.entries(n.years))Number(u)<i||Number(u)>l||m.forEach((f,p)=>{f!==null&&c.set($r(Number(u),p).slice(5),[...c.get($r(Number(u),p).slice(5))??[],f])});const h=r.map((u,m)=>{const f=$r(o,m),p=c.get(f.slice(5)),g=p?ed(p.reduce((w,b)=>w+b,0)/p.length):null;return{day:m+1,date:f,sst:u,normal:g,above:u===null||g===null?null:ed(u-g)}});return{outputs:{table:{columns:[{name:"day",kind:"number",key:!0,about:`the day of ${o}, from the first of January`},{name:"date",kind:"text"},{name:"sst",kind:"number",unit:"°C",about:`the temperature of the sea's surface, ${o}`},{name:"normal",kind:"number",unit:"°C",about:`the mean of the same day, ${i} to ${l}`},{name:"above",kind:"number",unit:"°C",about:"how far the day was above its normal; below it, less than nothing"}],rows:h,credits:[s]}},settled:{year:o}}}},K1=.95,V1=t=>Math.round(t*100)/100,X1={name:"sea-months",title:"Sea by month",role:"source",shelf:"Sea",summary:"The temperature of the sea's surface off a stretch of the Catalan coast, month by month: the mean of its days, the warmest and the coolest.",inputs:[{name:"point",label:"off",type:"text",initial:"barcelona",editor:so}],outputs:[{name:"table",label:"table",type:"table"}],run:(t,{read:e})=>{const n=String(t.point),{points:s,credit:a}=pl(e,n),o=s.flatMap(i=>Object.entries(i.years).flatMap(([l,c])=>{const h=Number(l),d=i.soFar?.year===h;return Array.from({length:12},(u,m)=>{const f=new Date(Date.UTC(h,m+1,0)).getUTCDate(),p=(Date.UTC(h,m,1)-Date.UTC(h,0,1))/864e5,g=c.slice(p,p+f).filter(k=>k!==null);if(g.length===0)return null;const{mean:w,highest:b,lowest:v}=Vt(g);return{...n==="all"&&{point:i.code},year:h,month:m+1,season:Es(m+1),sst:V1(w),warmest:b,coolest:v,days:g.length,whole:!d&&g.length>=K1*f?"yes":"no"}}).filter(u=>u!==null)}));return{outputs:{table:{columns:[...n==="all"?[{name:"point",kind:"text",key:!0}]:[],{name:"year",kind:"number",key:!0},{name:"month",kind:"number",key:!0},{name:"season",kind:"text",key:!0,about:"winter is December to February, as meteorologists count it",order:As},{name:"sst",kind:"number",unit:"°C",about:"the mean temperature of the sea's surface over the month's days"},{name:"warmest",kind:"number",unit:"°C",about:"the month's warmest day"},{name:"coolest",kind:"number",unit:"°C",about:"the month's coolest day"},{name:"days",kind:"number",about:"the days measured"},{name:"whole",kind:"text",about:"yes when nearly every day was measured, and the month is over"}],rows:o,credits:[a]}}}}},Z1={name:"sea-points",title:"Sea points",role:"source",shelf:"Sea",summary:"The four cells of sea off the Catalan coast the site keeps, north to south: their names and where they are.",inputs:[],outputs:[{name:"table",label:"table",type:"table"}],run:()=>({outputs:{table:{columns:[{name:"point",kind:"text",key:!0},{name:"name",kind:"text"},{name:"lat",kind:"number",unit:"°N",about:"the latitude of the cell's centre"},{name:"lon",kind:"number",unit:"°E",about:"the longitude of the cell's centre"}],rows:qe.map(t=>({point:t.code,name:t.name,lat:t.lat,lon:t.lon})),credits:[]}}})},Q1=.95,ex=t=>Math.round(t*100)/100,tx=t=>(Date.UTC(t+1,0,1)-Date.UTC(t,0,1))/864e5,nx={name:"sea-years",title:"Sea by year",role:"source",shelf:"Sea",summary:"The temperature of the sea off a stretch of the Catalan coast, year by year: the mean of its days, its warmest day, and the days at least as warm as asked.",inputs:[{name:"point",label:"off",type:"text",initial:"barcelona",editor:so},{name:"warm",label:"warm from",type:"number",initial:26,editor:{kind:"number",min:10,max:30,step:.5,show:t=>`${se(t)} °C`}}],outputs:[{name:"table",label:"table",type:"table"}],run:(t,{read:e})=>{const n=String(t.point),s=Number(t.warm),{points:a,credit:o}=pl(e,n),r=a.flatMap(l=>Object.entries(l.years).flatMap(([c,h])=>{const d=Number(c),u=h.filter(g=>g!==null);if(u.length===0)return[];const{mean:m,highest:f}=Vt(u),p=l.soFar?.year!==d&&u.length>=Q1*tx(d);return[{...n==="all"&&{point:l.code},year:d,sst:ex(m),warmest:f,warm:u.filter(g=>g>=s).length,days:u.length,whole:p?"yes":"no"}]}));return{outputs:{table:{columns:[...n==="all"?[{name:"point",kind:"text",key:!0}]:[],{name:"year",kind:"number",key:!0},{name:"sst",kind:"number",unit:"°C",about:"the mean temperature of the sea's surface over the year's days"},{name:"warmest",kind:"number",unit:"°C",about:"the year's warmest day"},{name:"warm",kind:"number",unit:"days",about:`the days the sea was at ${se(s)} °C or more`},{name:"days",kind:"number",about:"the days measured"},{name:"whole",kind:"text",about:"yes when nearly every day was measured, and the year is over"}],rows:r,credits:[o]}}}}},sx=[X1,nx,J1,Z1],ax=-1e30,td=t=>(t??"").split(",").map(e=>Number(e.trim()));function ox(t,e="sst"){const n=/message\s*=\s*"([^"]*)"/.exec(t);if(t.trimStart().startsWith("Error")||n)throw new Error(n?.[1]??"the server answered with an error");const s=t.split(`
`),a=c=>td(s[s.findIndex(h=>h.startsWith(`${e}.${c}[`))+1]),o=s.findIndex(c=>c.startsWith(`${e}.${e}[`));if(o<0)throw new Error(`the answer has no ${e}`);const[r=0,i=0]=[...(s[o]??"").matchAll(/\[(\d+)\]/g)].map(c=>Number(c[1])),l=Array.from({length:r},(c,h)=>Array.from({length:i},(d,u)=>{const m=s[o+1+h*i+u]??"";if(!m.startsWith(`[${h}][${u}],`))throw new Error(`the answer breaks off at day ${h}`);return td(m.slice(m.indexOf(",")+1)).map(f=>Number.isFinite(f)&&f>ax?f:null)}));return{times:a("time"),lats:a("lat"),lons:a("lon"),values:l}}const rx="https://psl.noaa.gov/thredds/dodsC/Datasets/noaa.oisst.v2.highres",gl=864e5,ix=Date.UTC(1800,0,1),xr=92,lx=3,hx=15,Tr=t=>(Date.UTC(t+1,0,1)-Date.UTC(t,0,1))/gl,cx=t=>Math.round((t+89.875)/.25),dx=t=>Math.round((t-.125)/.25),ux=(()=>{const[t,e]=[qe.map(n=>cx(n.lat)),qe.map(n=>dx(n.lon))];return`[${Math.min(...t)}:1:${Math.max(...t)}][${Math.min(...e)}:1:${Math.max(...e)}]`})(),mx=t=>t===null?null:Math.round(t*100)/100,nd=(t,e)=>Math.abs(t-e)<1e-6;function sd(t,e){const n=new Map(qe.map(o=>[o.code,[]])),s=(Date.UTC(t,0,1)-ix)/gl;let a=0;for(const o of e){const r=ox(String(o));for(const[i,l]of r.times.entries()){if(l!==s+a)throw new Error(`the days of ${t} are not in order: day ${l-s} came where day ${a} was due`);for(const c of qe){const h=r.lats.findIndex(u=>nd(u,c.lat)),d=r.lons.findIndex(u=>nd(u,c.lon));if(h<0||d<0)throw new Error(`the answer has no cell at ${c.lat}, ${c.lon}`);n.get(c.code)?.push(mx(r.values[i]?.[h]?.[d]??null))}a+=1}}return{count:a,values:n}}const fx={name:"sea",directory:"public/data/sea",firstYear:1982,answers:"text",files:qe.map(t=>`${t.code}.json`),about:{measures:"the temperature of the sea's surface, a day at a time, in cells of a quarter of a degree",dataset:"https://psl.noaa.gov/data/gridded/data.noaa.oisst.v2.highres.html",attribution:"NOAA OISST v2.1 (Huang and others, 2021): data provided by the NOAA PSL, Boulder, Colorado, USA, from their website at https://psl.noaa.gov.",points:qe},requestsFor(t,e){if(t<e.getUTCFullYear()&&e.getTime()<Date.UTC(t+1,0,hx))throw new Error(`the last days of ${t} are revised until the middle of January`);const n=Math.min(Tr(t),Math.floor((e.getTime()-Date.UTC(t,0,1))/gl)-lx+1);if(n<1)throw new Error(`the server has no day of ${t} yet`);return Array.from({length:Math.ceil(n/xr)},(s,a)=>{const o=`[${a*xr}:1:${Math.min(n,(a+1)*xr)-1}]${ux}`;return`${rx}/sst.day.mean.${t}.nc.ascii?sst${o.replaceAll("[","%5B").replaceAll("]","%5D")}`})},withYear(t,e,n){const{count:s,values:a}=sd(e,n);if(s!==Tr(e))throw new Error(`${e} has ${s} days, not ${Tr(e)}`);return Object.fromEntries(qe.map(o=>[`${o.code}.json`,{...o,years:{...t[`${o.code}.json`]?.years,[e]:a.get(o.code)??[]}}]))},soFar(t,e){const{count:n,values:s}=sd(t,e);if(n===0)throw new Error(`the server has no day of ${t} yet`);return{files:Object.fromEntries(qe.map(o=>[`${o.code}.json`,{...o,years:{[t]:s.get(o.code)??[]}}])),through:new Date(Date.UTC(t,0,n)).toISOString().slice(0,10)}}},px={name:"sea",sources:[fx],nodes:sx};function jf(t,e=t){const n=t.ownerDocument;if(!t.isConnected||typeof n.elementFromPoint!="function")return!1;const s=t.getBoundingClientRect(),a=n.elementFromPoint(s.left+s.width/2,s.top+s.height/2);return a!==null&&!e.contains(a)}function At(t){let e="";for(const n of t){if(n.length>1){e+=n;continue}const s=(n.normalize("NFD")[0]??n).toLowerCase();e+=s.length===1?s:n}return e}const Ot=t=>t.replace(/\]\([^)]*\)/g,"]").replace(/[#*_`>\[\]]/g,"").trim(),gx=/[\p{L}\p{N}]/u;function Ns(t,e){const n=[];if(!e)return n;for(let s=t.indexOf(e);s>=0;s=t.indexOf(e,s+1))(s===0||!gx.test(t[s-1]))&&n.push(s);return n}const yn={title:8,summary:3,route:2,said:.5,saidAtMost:5,whole:1},wx=/[\p{L}\p{N}]/u,Sr=180,ad=new WeakMap;function yx(t){const e=[];let n=!1;for(const s of t.split(`
`))s.trimStart().startsWith("```")?n=!n:!n&&!s.trimStart().startsWith("::")&&e.push(Ot(s));return e.filter(Boolean)}function od(t){const e=ad.get(t);if(e)return e;const n=yx(t.body),s={title:At(t.title),summary:At(t.summary),route:At(t.route),lines:n,folded:n.map(At)};return ad.set(t,s),s}const Da=(t,e)=>Ns(t,e).length>0,bx=(t,e)=>Ns(t,e).some(n=>!wx.test(t[n+e.length]??""));function vx(t,e){let n=0;for(const s of e){const a=t.folded.reduce((c,h)=>c+Ns(h,s).length,0),[o,r,i]=[Da(t.title,s),Da(t.summary,s),Da(t.route,s)];if(!o&&!r&&!i&&a===0)return null;const l=[t.title,t.summary,...t.folded].some(c=>bx(c,s));n+=(o?yn.title:0)+(r?yn.summary:0)+(i?yn.route:0)+Math.min(a,yn.saidAtMost)*yn.said+(l?yn.whole:0)}return n}function kx(t,e,n){const s=t.folded.map(c=>e.filter(h=>Da(c,h)).length),a=s.indexOf(Math.max(0,...s));if(a<0||s[a]===0)return n;const o=t.lines[a];if(o.length<=Sr)return o;const r=Math.min(...e.flatMap(c=>Ns(t.folded[a],c).slice(0,1))),i=Math.max(0,o.lastIndexOf(" ",Math.max(0,r-Sr/3))+1),l=Math.min(o.length,i+Sr);return`${i>0?"…":""}${o.slice(i,l).trim()}${l<o.length?"…":""}`}function Lf(t,e){const n=At(e).split(/\s+/).filter(Boolean);return n.length===0?[]:t.pages.flatMap(s=>{const a=vx(od(s),n);return a===null?[]:[{page:s,score:a}]}).sort((s,a)=>a.score-s.score||s.page.route.localeCompare(a.page.route)).map(({page:s})=>({route:s.route,title:s.title,summary:s.summary,section:s.route.split("/").filter(Boolean)[0]??"",line:kx(od(s),n,s.summary)}))}function Pf(t,e){const n=At(t),s=Array.from({length:t.length},()=>!1);for(const o of e)for(const r of Ns(n,o))s.fill(!0,r,r+o.length);for(let o=1;o<t.length;o+=1){if(s[o]||!/\s/.test(t[o])||!s[o-1])continue;let r=o;for(;r<t.length&&/\s/.test(t[r]);)r+=1;s[r]&&s.fill(!0,o,r)}let a="";for(let o=0;o<t.length;){let r=o;for(;r<t.length&&s[r]===s[o];)r+=1;const i=S(t.slice(o,r));a+=s[o]?`<mark>${i}</mark>`:i,o=r}return a}const $x=8,xx=t=>t==="/"?"README.md":t.slice(1);function Tx(t,e,n=$x){if(t.length===0)return'<p class="none">No page says that.</p>';const s=t.slice(0,n),a=`<ol class="found">${s.map(({route:r,title:i,line:l})=>`<li><a href="${S(r)}">${S(xx(r))}</a><span class="hint"> # ${S(i)}</span><span class="said">${Pf(l,e)}</span></li>`).join("")}</ol>`,o=t.length-s.length;return o>0?`${a}<p class="more">${o} more. Another word narrows it.</p>`:a}function Sx(t,e,n){return e===0?-1:n==="ArrowDown"?t<0?0:(t+1)%e:n==="ArrowUp"?t<0?e-1:(t-1+e)%e:t}function Mx(t,e,n,s){let a=-1;const o=()=>[...n.querySelectorAll("a")],r=()=>o().forEach((l,c)=>l.closest("li")?.classList.toggle("chosen",c===a)),i=()=>{const l=At(e.value).split(/\s+/).filter(Boolean);n.innerHTML=l.length?Tx(Lf(t,e.value),l):`<p class="none">${s}</p>`,a=o().length?0:-1,r()};return e.addEventListener("input",i),e.addEventListener("keydown",l=>{l.key==="ArrowDown"||l.key==="ArrowUp"?(l.preventDefault(),a=Sx(a,o().length,l.key),r(),o()[a]?.scrollIntoView?.({block:"nearest"})):l.key==="Enter"&&(l.preventDefault(),o()[Math.max(0,a)]?.click())}),{show:i,clear:()=>{e.value="",n.replaceChildren(),a=-1}}}function Ax(t){const e=t.target;return e instanceof Element&&e.closest("input, textarea, select, [contenteditable]")!==null}function Ex(t){const e=document.querySelector(".site-header .session"),n=e?.querySelector(":scope > p.ran");if(!e||!n)return()=>{};const s=document.querySelector(".terminal form.prompt input"),a=y("button",{class:"search-open",type:"button",title:"search the site"},y("kbd",{},"/")," search"),o=y("input",{type:"text",class:"search-input",autocomplete:"off",autocapitalize:"off",spellcheck:"false","aria-label":"Search the site"}),r=y("p",{class:"ran search-line"},y("a",{class:"brand",href:"/"},"@drpicox"),y("span",{class:"ps1"},"~ $"),y("span",{},"search"),o),i=y("div",{class:"found-here","aria-live":"polite"}),l=y("button",{class:"search-key",type:"button",title:"search the site"},y("kbd",{},"/")," search");n.append(" ",a),e.append(r,i),s?.form?.append(l);const c=Mx(t,o,i,"Every page that says the words, as they are typed.");let h="";const d=w=>{s&&(s.value=w,s.dispatchEvent(new KeyboardEvent("keyup")),h=w)},u=()=>{e.classList.add("searching"),window.scrollTo({top:0}),o.focus({preventScroll:!0}),c.show(),d(`search ${o.value}`)},m=(w=!1)=>{e.classList.contains("searching")&&(e.classList.remove("searching"),c.clear(),!w&&s?.value===h&&d(""))};o.addEventListener("input",()=>d(`search ${o.value}`)),o.addEventListener("keydown",w=>{w.key==="Escape"&&(w.preventDefault(),m())}),a.addEventListener("click",u),l.addEventListener("click",w=>{w.stopPropagation(),u()}),i.addEventListener("click",w=>{w.target.closest("a")&&setTimeout(()=>m())});const f=w=>{const b=w.target;e.contains(b)||m(s?.form?.contains(b)??!1)},p=w=>w.target instanceof Element&&w.target.closest("[data-bench]")!==null,g=w=>{w.key!=="/"||Ax(w)||w.metaKey||w.ctrlKey||w.altKey||p(w)||jf(l)||(w.preventDefault(),w.stopImmediatePropagation(),u())};return document.addEventListener("click",f),window.addEventListener("keydown",g,{capture:!0}),()=>{window.removeEventListener("keydown",g,{capture:!0}),document.removeEventListener("click",f),m(),a.remove(),r.remove(),i.remove(),l.remove()}}const Mr=10,Ox={name:"search",usage:"search <words>",description:"the pages that say some words, the best first, each with a line that says them",run({site:t},e){if(e.length===0)return{text:"search: usage: search <words>",error:!0};const n=e.join(" "),s=Lf(t,n);if(s.length===0)return{text:`search: no page says "${n}"`};const a=At(n).split(/\s+/).filter(Boolean),o=s.slice(0,Mr),r=s.length>Mr?[`… and ${s.length-Mr} more. Another word narrows it.`]:[],i=Math.max(...o.map(({route:l})=>l.length));return{text:[...o.flatMap(({route:l,title:c,line:h})=>[`${l.padEnd(i)}  # ${c}`,`  ${h}`]),...r].join(`
`),html:`<pre class="listing wrap found">${[...o.map(({route:l,title:c,line:h})=>`<span class="line"><a href="${S(l)}">${S(l)}</a>${" ".repeat(i-l.length)}<span class="hint">  # ${S(c)}</span></span><span class="line said">  ${Pf(h,a)}</span>`),...r.map(l=>`<span class="line">${S(l)}</span>`)].join("")}</pre>`}}},Ix={name:"search",commands:[Ox],install:(t,{site:e})=>Ex(e)};function xi(t,e){t.dispatchEvent(new CustomEvent(Qt,{detail:e}))}function An(t){return t.toLowerCase().replace(/\s+/g,"-")}const Ar=t=>typeof t=="string"?An(t):String(Number(t.toPrecision(4)));function Cx(t,e){const n=t.parameters.flatMap(s=>{const a=e[s.name];return a===void 0||Ar(a)===Ar(s.initial)?[]:[`--${s.name} ${Ar(a)}`]});return[t.name,...n].join(" ")}function wl(t){return Object.fromEntries(t.parameters.map(e=>[e.name,e.initial]))}function Nx(t){return t.scale!=="log"?{min:t.min,max:t.max,step:t.step,positionOf:e=>e,valueAt:e=>e}:{min:Math.log10(t.min),max:Math.log10(t.max),step:t.step,positionOf:e=>Math.log10(e),valueAt:e=>10**e}}const Ti="program-ran";function jx(t,e){const n=Nx(t),s=t.show??String,a=y("output"),o=y("input",{type:"range",name:t.name,min:n.min,max:n.max,step:n.step});return o.addEventListener("input",()=>e(n.valueAt(Number(o.value)))),{label:y("label",{},`${t.label}: `,a,o),settle:r=>{o.value=String(n.positionOf(Number(r))),a.textContent=s(Number(r))}}}function Lx(t,e){const n=y("select",{name:t.name},...t.choices.map(s=>y("option",{value:s},s)));return n.addEventListener("change",()=>e(n.value)),{label:y("label",{},`${t.label} `,n),settle:s=>{n.value=String(s)}}}function Ff(t){return e=>{let n=wl(t);const s=e.dataset.dials?.split(" "),a=s!==void 0&&t.glance!==void 0,o=y("code"),r=y("div",{class:a?"program-figure glance":"program-figure"}),i=d=>u=>{n={...n,[d]:u},c()},l=t.parameters.filter(d=>!s||s.includes(d.name)).map(d=>({name:d.name,dial:"choices"in d?Lx(d,i(d.name)):jx(d,i(d.name))}));function c(){for(const{name:d,dial:u}of l)u.settle(n[d]??"");o.textContent=`$ ${Cx(t,n)}`,r.innerHTML=a?t.glance?.(n)??"":t.run(n).html,e.dispatchEvent(new CustomEvent(Ti,{detail:n}))}const h=d=>{n={...n,...d.detail},c()};return e.addEventListener(Qt,h),e.replaceChildren(y("div",{class:"dials"},...l.map(({dial:d})=>d.label)),y("p",{class:"program-line"},o),r),c(),()=>e.removeEventListener(Qt,h)}}const ba=149597870700,bn=94607e11,En=[{name:"the Moon",metres:3844e5,said:"384,400 km"},{name:"Mars",metres:.52*ba,said:"0.52 au"},{name:"Jupiter",metres:4.2*ba,said:"4.2 au"},{name:"Saturn",metres:8.5*ba,said:"8.5 au"},{name:"Pluto",metres:38.5*ba,said:"38.5 au"},{name:"Proxima Centauri",metres:4.24*bn,said:"4.24 light-years"},{name:"Sirius",metres:8.58*bn,said:"8.58 light-years"},{name:"Epsilon Eridani",metres:10.52*bn,said:"10.52 light-years"},{name:"Tau Ceti",metres:11.91*bn,said:"11.91 light-years"},{name:"the centre of the galaxy",metres:26e3*bn,said:"26,000 light-years",towards:{ra:17.76,dec:-29}},{name:"Andromeda",metres:25e5*bn,said:"2.5 million light-years",towards:{ra:.712,dec:41.27}}],ds={dryMass:25e3,fuel:5e3,exhaust:.72},Px=299792458;function yl(t){if(t<.01)return`${Math.round(t*Px/1e3).toLocaleString("en-US")} km/s`;if(t<.99)return`${(t*100).toPrecision(2)}% of c`;const e=Math.min(12,Math.ceil(-Math.log10(1-t)));return`${(Math.floor(t*10**e)/10**(e-2)).toFixed(e-2)}% of c`}const Fx=[[365.25*86400*1e6,"million years"],[365.25*86400,"years"],[86400,"days"],[3600,"hours"],[60,"minutes"],[1,"seconds"]];function It(t){const[e,n]=Fx.find(([o])=>t>=o)??[1,"seconds"],s=t/e;return`${s>=10?Math.round(s).toLocaleString("en-US"):String(Math.round(s*10)/10)} ${n}`}const Bx=new Intl.NumberFormat("en-US",{notation:"compact",maximumSignificantDigits:3});function ao(t){return t>=1e6?`${Bx.format(t)} t`:`${t>=100?Math.round(t).toLocaleString("en-US"):t.toPrecision(2)} t`}const _e=299792458,Rx=9.81;function bl(t,e){const n=e.acceleration*Rx,s=e.dryMass+e.fuel,a=e.exhaust*_e,o=_e/n*Math.acosh(1+n*t/(2*_e*_e)),r=s*(1-Math.exp(-2*n*o/a)),i=r>e.fuel,l=i?a/(2*n)*Math.log(s/e.dryMass):o,c=Math.tanh(n*l/_e),h=_e/n*Math.sinh(n*l/_e),d=_e*_e/n*(Math.cosh(n*l/_e)-1),u=Math.max(0,t-2*d),m=i?u/(c*_e):0,f=m*Math.sqrt(1-c*c);return{shipTime:2*l+f,homeTime:2*h+m,burnTime:l,coastTime:f,topSpeed:c,fuelBurnt:i?e.fuel:r,coasts:i}}const Dx=299792458,Wx=9.81,Un=720,va=170,Le={top:12,right:10,bottom:24,left:40};function Hx(t,e){const n=Un-Le.left-Le.right,s=va-Le.top-Le.bottom,a=u=>Le.left+u/t.shipTime*n,o=u=>Le.top+s-u/Math.max(t.topSpeed,1e-12)*s,r=e.acceleration*Wx,i=24,l=Array.from({length:i+1},(u,m)=>t.burnTime*m/i).map(u=>[u,Math.tanh(r*u/Dx)]),h=[...l.map(([u,m])=>[u,m]),...l.reverse().map(([u,m])=>[t.shipTime-u,m])].map(([u,m])=>`${a(u).toFixed(1)},${o(m).toFixed(1)}`).join(" "),d=t.coasts?`<text x="${((a(t.burnTime)+a(t.shipTime-t.burnTime))/2).toFixed(1)}" y="${(o(t.topSpeed)+14).toFixed(1)}" text-anchor="middle">engine off, ${It(t.coastTime)}</text>`:"";return`<svg class="trip" viewBox="0 0 ${Un} ${va}" role="img" aria-label="Speed against the ship's clock"><line class="grid" x1="${Le.left}" x2="${Un-Le.right}" y1="${o(0)}" y2="${o(0)}"/><line class="grid" x1="${Le.left}" x2="${Un-Le.right}" y1="${o(t.topSpeed)}" y2="${o(t.topSpeed)}"/><text x="${Le.left}" y="${o(t.topSpeed)-3}">${yl(t.topSpeed)}</text><polyline class="line" points="${h}"/>${d}<text x="${Le.left}" y="${va-6}">departure</text><text x="${Un-Le.right}" y="${va-6}" text-anchor="end">arrival, ${It(t.shipTime)} on board</text></svg>`}function qx(t,e){const n=En.map(o=>({destination:o,trip:bl(o.metres,t)})),s=n.map(({destination:o,trip:r})=>{const i=[o.name===e?"chosen":"",r.coasts?"coasts":""].filter(Boolean).join(" "),l=r.coasts?`all ${ao(t.fuel)}, then coasts`:ao(r.fuelBurnt);return`<tr${i?` class="${i}"`:""} data-destination="${o.name}"><th scope="row">${o.name}</th><td>${o.said}</td><td>${It(r.shipTime)}</td><td>${It(r.homeTime)}</td><td>${yl(r.topSpeed)}</td><td>${l}</td></tr>`}).join(""),a=n.find(({destination:o})=>o.name===e)??n[0];return`<figure class="rocket"><table class="voyages"><thead><tr><th>to</th><th>distance</th><th>on board</th><th>at home</th><th>top speed</th><th>fuel burnt</th></tr></thead><tbody>${s}</tbody></table>`+(a?`<h4>To ${a.destination.name}: speed against the ship's clock</h4>${Hx(a.trip,t)}`:"")+"</figure>"}function Bf(t){return{dryMass:ds.dryMass,fuel:Number(t.fuel)*ds.dryMass,exhaust:Number(t.exhaust)/100,acceleration:Number(t.acceleration)}}const rd=365.25*86400,zx=94607e11,Gx=new Intl.NumberFormat("en-US",{notation:"compact",maximumSignificantDigits:2}),Si={name:"rocket",summary:"a relativistic rocket: how long a trip takes on board and at home, and what it burns",parameters:[{name:"acceleration",label:"Acceleration",description:"what the crew feels while the engine burns, in g",min:.05,max:3,step:.05,initial:.3,show:t=>`${t.toFixed(2)} g`},{name:"fuel",label:"Fuel",description:"fuel on board, as a multiple of the ship's own mass",min:.1,max:1e13,step:.05,initial:ds.fuel/ds.dryMass,scale:"log",show:t=>`${Gx.format(t)} × the ship`},{name:"exhaust",label:"Exhaust speed",description:"the speed of what leaves the engine, in percent of the speed of light",min:1,max:100,step:1,initial:ds.exhaust*100,show:t=>`${Math.round(t)}% of c`},{name:"to",label:"To",description:"where to fly",choices:En.map(t=>t.name),initial:"Proxima Centauri"}],run(t){const e=Bf(t),n=String(t.to),s=En.find(({name:r})=>r===n)??En[0],a=bl(s.metres,e),o=a.coasts?`all ${ao(e.fuel)} of fuel, then coasts`:`${ao(a.fuelBurnt)} of fuel`;return{text:`to ${s.name}, ${s.said}: ${It(a.shipTime)} on board, ${It(a.homeTime)} at home, top speed ${yl(a.topSpeed)}, ${o}`,html:qx(e,n),data:{ship:{dryMassTonnes:e.dryMass,fuelTonnes:e.fuel,exhaustFractionOfC:e.exhaust,accelerationG:e.acceleration},trip:{to:s.name,distance:s.said,distanceLightYears:s.metres/zx,onBoardYears:a.shipTime/rd,atHomeYears:a.homeTime/rd,topSpeedFractionOfC:a.topSpeed,fuelBurntTonnes:a.fuelBurnt,coasts:a.coasts}}}}},ka=[{name:"Proxima Centauri",ra:14.495,dec:-62.68,lightYears:4.24},{name:"Alpha Centauri",ra:14.66,dec:-60.83,lightYears:4.37},{name:"Barnard's Star",ra:17.963,dec:4.69,lightYears:5.96},{name:"Wolf 359",ra:10.941,dec:7.01,lightYears:7.86},{name:"Lalande 21185",ra:11.056,dec:35.97,lightYears:8.31},{name:"Sirius",ra:6.752,dec:-16.72,lightYears:8.58},{name:"Luyten 726-8",ra:1.65,dec:-17.95,lightYears:8.73},{name:"Ross 154",ra:18.83,dec:-23.84,lightYears:9.69},{name:"Ross 248",ra:23.699,dec:44.18,lightYears:10.3},{name:"Epsilon Eridani",ra:3.549,dec:-9.46,lightYears:10.52},{name:"Lacaille 9352",ra:23.098,dec:-35.85,lightYears:10.72},{name:"Ross 128",ra:11.796,dec:.8,lightYears:11.01},{name:"EZ Aquarii",ra:22.643,dec:-15.3,lightYears:11.1},{name:"61 Cygni",ra:21.115,dec:38.75,lightYears:11.4},{name:"Procyon",ra:7.655,dec:5.22,lightYears:11.46},{name:"Struve 2398",ra:18.713,dec:59.63,lightYears:11.5},{name:"Groombridge 34",ra:.306,dec:44.02,lightYears:11.6},{name:"Epsilon Indi",ra:22.056,dec:-56.78,lightYears:11.87},{name:"Tau Ceti",ra:1.734,dec:-15.94,lightYears:11.91}];function $a(t,e){const n=e.radius/e.reach;return t.map(({name:s,ra:a,dec:o,lightYears:r})=>{const i=a/24*2*Math.PI,l=o/180*Math.PI,c=r*Math.cos(l)*Math.cos(i),h=r*Math.cos(l)*Math.sin(i),d=r*Math.sin(l),u=h*Math.cos(e.yaw)-c*Math.sin(e.yaw),m=c*Math.cos(e.yaw)+h*Math.sin(e.yaw),f=d*Math.cos(e.pitch)-m*Math.sin(e.pitch),p=m*Math.cos(e.pitch)+d*Math.sin(e.pitch);return{name:s,x:u*n,y:-f*n,depth:p}})}const Gt=299792458,_x=9.81;function Ux(t,e,n){const s=e.acceleration*_x,a=d=>({distance:Gt*Gt/s*(Math.cosh(s*d/Gt)-1),homeTime:Gt/s*Math.sinh(s*d/Gt),speed:Math.tanh(s*d/Gt)}),o=a(t.burnTime),r=t.homeTime-2*o.homeTime,i=r*t.topSpeed*Gt,l=2*o.distance+i,c=Math.max(0,Math.min(n,t.shipTime));if(c<=t.burnTime){const d=a(c);return{along:d.distance/l,homeTime:d.homeTime,speed:d.speed}}if(c<=t.burnTime+t.coastTime){const d=(c-t.burnTime)/t.coastTime;return{along:(o.distance+d*i)/l,homeTime:o.homeTime+d*r,speed:t.topSpeed}}const h=a(t.shipTime-c);return{along:1-h.distance/l,homeTime:t.homeTime-h.homeTime,speed:h.speed}}const xa=12.5,id=9,ld=1.5,Yx=new Set(["Alpha Centauri"]),ve={ground:"#06080f",ring:"rgba(127,166,234,0.22)",stem:"rgba(127,166,234,0.18)",star:"#dfe7f5",dim:"#7d8aa3",sun:"#ffd98a",way:"#ff9d6e",ship:"#ffffff"};function Jx(t,e,n){const s=t.getContext("2d");if(!s)return()=>{};const a=s,o=window.matchMedia("(prefers-reduced-motion: reduce)").matches,r=new Set(En.map(({name:b})=>b));let i={yaw:.6,pitch:.45,radius:1,reach:xa},l=0,c=performance.now(),h=null,d=[];const u=()=>({x:t.clientWidth/2,y:t.clientHeight/2});function m(b){const v=t.clientWidth,k=t.clientHeight,x=window.devicePixelRatio||1;t.width!==Math.round(v*x)&&(t.width=Math.round(v*x),t.height=Math.round(k*x)),a.setTransform(x,0,0,x,0,0),a.fillStyle=ve.ground,a.fillRect(0,0,v,k),!o&&!h&&(i={...i,yaw:i.yaw+.0015}),i={...i,radius:Math.min(v,k)*.47};const T=u(),$=L=>({x:T.x+L.x,y:T.y+L.y});a.font="11px ui-monospace, Menlo, monospace";for(const L of[5,10]){const D=$a(Array.from({length:73},(q,_)=>({name:"",ra:_/72*24,dec:0,lightYears:L})),i);a.beginPath(),D.forEach((q,_)=>_?a.lineTo($(q).x,$(q).y):a.moveTo($(q).x,$(q).y)),a.strokeStyle=ve.ring,a.stroke();const H=$(D[0]??{x:0,y:0});a.fillStyle=ve.dim,a.fillText(`${L} ly`,H.x+4,H.y-3)}const{ship:E,chosen:I}=e(),P=En.find(({name:L})=>L===I),N=ka.find(({name:L})=>L===I),M=P?bl(P.metres,E):null;d=$a(ka,i);const F=$a(ka.map(L=>({...L,lightYears:L.lightYears*Math.cos(L.dec/180*Math.PI),dec:0})),i),C=d.map((L,D)=>D).sort((L,D)=>(d[L]?.depth??0)-(d[D]?.depth??0));for(const L of C){const D=$(d[L]??{x:0,y:0}),H=$(F[L]??{x:0,y:0}),q=d[L]?.name??"",_=((d[L]?.depth??0)+xa)/(2*xa);a.strokeStyle=ve.stem,a.beginPath(),a.moveTo(D.x,D.y),a.lineTo(H.x,H.y),a.stroke(),a.fillStyle=q===I?ve.way:ve.star,a.globalAlpha=.45+.55*_,a.beginPath(),a.arc(D.x,D.y,1.6+1.8*_,0,2*Math.PI),a.fill(),r.has(q)&&(a.strokeStyle=q===I?ve.way:ve.dim,a.beginPath(),a.arc(D.x,D.y,7,0,2*Math.PI),a.stroke()),a.fillStyle=q===I?ve.way:ve.dim,Yx.has(q)||a.fillText(q,D.x+10,D.y+4),a.globalAlpha=1}if(a.fillStyle=ve.sun,a.beginPath(),a.arc(T.x,T.y,4,0,2*Math.PI),a.fill(),a.fillText("the Sun",T.x+8,T.y-6),M&&P){const L=P.towards?$a([{name:"",...P.towards,lightYears:xa*1.15}],i)[0]:null,D=N?d[ka.indexOf(N)]:L,H=(b-c)/1e3%(id+2*ld),q=o?.5:Math.min(1,Math.max(0,(H-ld)/id)),_=Ux(M,E,q*M.shipTime);if(D){const ae=$(D);a.strokeStyle=ve.way,a.setLineDash(N?[]:[4,4]),a.beginPath(),a.moveTo(T.x,T.y),a.lineTo(ae.x,ae.y),a.stroke(),a.setLineDash([]);const $e={x:T.x+(ae.x-T.x)*_.along,y:T.y+(ae.y-T.y)*_.along};a.fillStyle=ve.ship,a.beginPath(),a.arc($e.x,$e.y,3,0,2*Math.PI),a.fill(),N||a.fillText(`to ${P.name}, ${P.said}: not to scale`,12,k-34)}else a.fillStyle=ve.dim,a.fillText(`${P.name} is inside the dot: the planets are a thousandth of a light-year away`,12,k-34);a.fillStyle=ve.star,a.font="13px ui-monospace, Menlo, monospace",a.fillText(`on board ${It(q*M.shipTime)}`,12,22),a.fillText(`at home  ${It(_.homeTime)}`,12,40),a.fillStyle=ve.dim,a.fillText(`${(_.speed*100).toFixed(_.speed>.99?4:1)}% of c`,12,58),a.fillText("drag to turn",v-96,k-14)}l=o&&!h?0:requestAnimationFrame(m)}const f=b=>{const v=t.getBoundingClientRect();return{x:b.clientX-v.left,y:b.clientY-v.top}},p=b=>{h=f(b),t.setPointerCapture(b.pointerId),l||(l=requestAnimationFrame(m))},g=b=>{if(!h)return;const v=f(b);i={...i,yaw:i.yaw+(v.x-h.x)*.01,pitch:Math.max(-1.4,Math.min(1.4,i.pitch+(v.y-h.y)*.01))},h=v},w=b=>{const v=f(b),k=u(),x=d.find(T=>r.has(T.name)&&Math.hypot(k.x+T.x-v.x,k.y+T.y-v.y)<12);h=null,x&&(c=performance.now(),n(x.name))};return t.addEventListener("pointerdown",p),t.addEventListener("pointermove",g),t.addEventListener("pointerup",w),l=requestAnimationFrame(m),()=>{cancelAnimationFrame(l),t.removeEventListener("pointerdown",p),t.removeEventListener("pointermove",g),t.removeEventListener("pointerup",w)}}const Kx=(t,e)=>{let n=wl(Si);const s=l=>{n=l.detail};t.addEventListener(Ti,s);const a=Ff(Si)(t,e),o=l=>{const c=l.target?.closest("[data-destination]")?.getAttribute("data-destination");c&&xi(t,{to:c})};t.addEventListener("click",o);const r=y("canvas",{class:"starmap","aria-label":"The stars within twelve light-years of the Sun, turning, with the ship flying the chosen trip"});t.prepend(r);const i=Jx(r,()=>({ship:Bf(n),chosen:String(n.to)}),l=>xi(t,{to:l}));return()=>{i(),a?.(),t.removeEventListener(Ti,s),t.removeEventListener("click",o)}},Vx={name:"rocket",programs:[Si],apps:{rocket:Kx}},Mi=["Go to the blog section,","You should see a list of posts,",'The last post title should be "Hello Blog", this post'];function Xx(t){let e=0,n="";const s=[],a={},o=c=>{const h=c.exec(t.slice(e));return h&&(e+=h[0].length),h?.[0]},r=c=>{n+=n.length===0?c.toLowerCase():c[0]?.toUpperCase()+c.slice(1).toLowerCase()},i=(c,h,d)=>{const u=a[h]??1;a[h]=u+1;const m=/shouldBe/i.test(n)&&!s.some(f=>f.name==="expected");s.push({value:c,name:m?"expected":`${h}${u}`,type:d})};let l=-1;for(;e<t.length&&l!==e;){l=e,o(/^[^a-z0-9"]+/i);const c=o(/^[a-z]+/i);c&&r(c);const h=o(/^"[^"]+"/);h&&(i(h,"s","String"),r("S"));const d=o(/^[0-9]+/);d&&(i(d,"n","int"),r("N"))}return{name:n,arguments:s,text:t}}const Ta=(t,e,n,s)=>`<div class="${s}"><h4>${S(t)}</h4><pre><code>${Fe(n,e)}</code></pre></div>`;function hd(t){const e=t.map(s=>`context.${s.name}(${s.arguments.map(a=>a.value).join(", ")});`),n=Math.max(0,...e.map(s=>s.length));return e.map((s,a)=>`  ${s.padEnd(n)}  // ${t[a]?.text.trim()}`).join(`
`)}function cd(t){const e=new Set;return t.filter(n=>!e.has(n.name)&&e.add(n.name))}function Rf(t){const e=t.map(Xx).filter(r=>r.name.length>0),n=`@Test
public void post() {
${hd(e)}
}`,s=`test("post", () => {
${hd(e)}
});`,a=cd(e).map(r=>`public void ${r.name}(${r.arguments.map(i=>`${i.type} ${i.name}`).join(", ")}) {
  // to write
}`).join(`

`),o=cd(e).map(r=>`${r.name}(${r.arguments.map(i=>i.name).join(", ")}) {
  // to write
}`).join(`

`);return'<div class="step-code">'+Ta("The test, for the server","java",n,"step-test")+Ta("The test, for the client","js",s,"step-test")+Ta("What is left to write, in Java","java",a,"step-context")+Ta("And in JavaScript","js",o,"step-context")+"</div>"}function Zx(t){const e=y("textarea",{class:"step-post",rows:6,spellcheck:!1,"aria-label":"A post, one step a line"});e.value=Mi.map(a=>`* ${a}`).join(`
`);const n=y("div"),s=()=>{n.innerHTML=Rf(e.value.split(`
`).map(a=>a.replace(/^\s*[*-]\s*/,"")))};e.addEventListener("input",s),t.replaceChildren(e,n),s()}const Qx=()=>`<pre class="step-post">${Mi.map(t=>`* ${t}`).join(`
`)}</pre>${Rf(Mi)}`,e2={name:"step-names",apps:{"step-names":Zx},stills:{"step-names":Qx}},is='import Game from "./bowling";',Ae=`${is}

let g;
beforeEach(() => (g = new Game()));`,vn=(t,e,n="i++")=>`test("gutter game", () => {
${t?`  const g = new Game();
`:""}  for (let i = 0; i < 20; ${n})
    g.roll(0);
${e?`  expect(g.score()).toBe(0);
`:""}});`,_t=(t,e="i++")=>`test("all ones", () => {
${t?`  const g = new Game();
`:""}  for (let i = 0; i < 20; ${e})
    g.roll(1);
  expect(g.score()).toBe(20);
});`,ct=`test("gutter game", () => {
  rollMany(20, 0);
  expect(g.score()).toBe(0);
});`,vt=`test("all ones", () => {
  rollMany(20, 1);
  expect(g.score()).toBe(20);
});`,Df=`test("one spare", () => {
  g.roll(5);
  g.roll(5); // spare
  g.roll(3);
  rollMany(17, 0);
  expect(g.score()).toBe(16);
});`,t2=Df.split(`
`).map(t=>`// ${t}`).join(`
`),Yn=`test("one spare", () => {
  rollSpare();
  g.roll(3);
  rollMany(17, 0);
  expect(g.score()).toBe(16);
});`,n2=`test("one strike", () => {
  g.roll(10); // strike
  g.roll(3);
  g.roll(4);
  rollMany(16, 0);
  expect(g.score()).toBe(24);
});`,Er=`test("one strike", () => {
  rollStrike();
  g.roll(3);
  g.roll(4);
  rollMany(16, 0);
  expect(g.score()).toBe(24);
});`,dd=t=>`test("perfect game", () => {
  rollMany(12, 10);
  expect(g.score()).toBe(${t});
});`,Jn=`function rollMany(rolls, pins) {
  for (let i = 0; i < rolls; i += 1)
    g.roll(pins);
}`,Kn=`function rollMany(rolls, pins) {
  for (let i = 0; i < rolls; i += 1) g.roll(pins);
}`,Vn=`function rollSpare() {
  g.roll(5);
  g.roll(5);
}`,Or=`function rollStrike() {
  g.roll(10);
}`,ge=(...t)=>t.join(`

`),V={gutterNoImport:`test('gutter game', () => {
  const g = new Game();
});`,gutterNew:ge(is,`test("gutter game", () => {
  const g = new Game();
});`),gutterRolls:ge(is,vn(!0,!1)),gutterScore:ge(is,vn(!0,!0)),allOnes:ge(is,vn(!0,!0),_t(!0)),setUp:ge(Ae,vn(!0,!0),_t(!0)),gutterShared:ge(Ae,vn(!1,!0),_t(!0)),bothShared:ge(Ae,vn(!1,!0),_t(!1)),named:ge(Ae,`test("gutter game", () => {
  const pins = 0;
  const rolls = 20;
  for (let i = 0; i < rolls; i += 1)
    g.roll(pins);
  expect(g.score()).toBe(0);
});`,_t(!1,"i += 1")),extracted:ge(Ae,`test("gutter game", () => {
  const pins = 0;
  const rolls = 20;
  rollMany(rolls, pins);
  expect(g.score()).toBe(0);
});`,_t(!1,"i += 1"),Jn),inlined:ge(Ae,ct,_t(!1,"i += 1"),Jn),rollMany:ge(Ae,ct,vt,Jn),spare:ge(Ae,ct,vt,Df,Jn),spareAside:ge(Ae,ct,vt,t2,Jn),rollSpare:ge(Ae,ct,vt,Yn,Kn,Vn),strike:ge(Ae,ct,vt,Yn,n2,Kn,Vn),rollStrike:ge(Ae,ct,vt,Yn,Er,Kn,Vn,Or),perfect:ge(Ae,ct,vt,Yn,Er,dd("300"),Kn,Vn,Or),perfectFails:ge(Ae,ct,vt,Yn,Er,dd('"fail"'),Kn,Vn,Or)},we=(...t)=>`export default class Game {
${t.join(`
`)}
}`,le=(t,...e)=>e.length?`  ${t} {
${e.map(n=>`    ${n}`).join(`
`)}
  }`:`  ${t} {}`,Ir=["let score = 0;","for (let i = 0; i < this.#rolls.length; i++) {","  score += this.#rolls[i];","}","return score;"],Ut=(...t)=>["const rolls = this.#rolls;","let score = 0;",...t,"return score;"],Ee="  #rolls = [];",Ue=le("roll(pins)","this.#rolls.push(pins);"),kn=`function isSpare(rolls, frameIndex) {
  return rolls[frameIndex] + rolls[frameIndex + 1] == 10;
}`,s2=`function isStrike(rolls, frameIndex) {
  return rolls[frameIndex] === 10;
}`,Sa=`function strikeBonus(rolls, frameIndex) {
  return rolls[frameIndex + 1] + rolls[frameIndex + 2];
}`,Cr=`function spareBonus(rolls, frameIndex) {
  return rolls[frameIndex + 2];
}`,ud=`function sumOfBallsInFrame(rolls, frameIndex) {
  return rolls[frameIndex] + rolls[frameIndex + 1];
}`,Yt=t=>["let frameIndex = 0;","for (let frame = 0; frame < 10; frame++) {",...t.map(e=>`  ${e}`),"}"],md=(t,e)=>[`if (${t}) {`,...t.includes("isSpare")?[]:["  // spare"],"  score += 10 + rolls[frameIndex + 2];","  frameIndex += 2;","} else {",`  score += ${e};`,"  frameIndex += 2;","}"],J={none:"",empty:"export default class Game {}",roll:we(le("roll()")),scoreEmpty:we(le("roll()"),le("score()")),scoreZero:we(le("roll()"),le("score()","return 0;")),summing:we("  #score = 0;",le("roll(pins)","this.#score += pins;"),le("score()","return this.#score;")),rollsField:we("  #score = 0;",Ee,le("roll(pins)","this.#score += pins;"),le("score()","return this.#score;")),bothWritten:we("  #score = 0;",Ee,le("roll(pins)","this.#score += pins;","this.#rolls.push(pins);"),le("score()","return this.#score;")),readFromRolls:we("  #score = 0;",Ee,le("roll(pins)","this.#score += pins;","this.#rolls.push(pins);"),le("score()",...Ir)),oldUnwritten:we("  #score = 0;",Ee,Ue,le("score()",...Ir)),rollsOnly:we(Ee,Ue,le("score()",...Ir)),twoAtATime:we(Ee,Ue,le("score()","const rolls = this.#rolls;","let score = 0;","let i = 0;","for (let frame = 0; frame < 10; frame++) {","  score += rolls[i] + rolls[i + 1];","  i += 2;","}","return score;")),spareByI:we(Ee,Ue,le("score()","const rolls = this.#rolls;","let score = 0;","let i = 0;","for (let frame = 0; frame < 10; frame++) {","  if (rolls[i] + rolls[i + 1] == 10) {","    // spare","    score += 10 + rolls[i + 2];","    i += 2;","  } else {","    score += rolls[i] + rolls[i + 1];","    i += 2;","  }","}","return score;")),frameIndex:we(Ee,Ue,le("score()",...Ut(...Yt(md("rolls[frameIndex] + rolls[frameIndex + 1] == 10","rolls[frameIndex] + rolls[frameIndex + 1]"))))),isSpare:`${we(Ee,Ue,le("score()",...Ut(...Yt(md("isSpare(rolls, frameIndex)","rolls[frameIndex] + rolls[frameIndex + 1]")))))}

${kn}`,strike:`${we(Ee,Ue,le("score()",...Ut(...Yt(["if (rolls[frameIndex] == 10) {","  // strike","  score += 10 +","    rolls[frameIndex + 1] +","    rolls[frameIndex + 2];","  frameIndex += 1;","} else if (isSpare(rolls, frameIndex)) {","  score += 10 + rolls[frameIndex + 2];","  frameIndex += 2;","} else {","  score += rolls[frameIndex] + rolls[frameIndex + 1];","  frameIndex += 2;","}"]))))}

${kn}`,strikeBonus:`${we(Ee,Ue,le("score()",...Ut(...Yt(["if (rolls[frameIndex] == 10) {","  // strike","  score += 10 + strikeBonus(rolls, frameIndex);","  frameIndex += 1;","} else if (isSpare(rolls, frameIndex)) {","  score += 10 + rolls[frameIndex + 2];","  frameIndex += 2;","} else {","  score += rolls[frameIndex]+rolls[frameIndex + 1];","  frameIndex += 2;","}"]))))}

${Sa}

${kn}`,spareBonus:`${we(Ee,Ue,le("score()",...Ut(...Yt(["if (rolls[frameIndex] == 10) {","  // strike","  score += 10 + strikeBonus(rolls, frameIndex);","  frameIndex += 1;","} else if (isSpare(rolls, frameIndex)) {","  score += 10 + spareBonus(rolls, frameIndex);","  frameIndex += 2;","} else {","  score += rolls[frameIndex]+rolls[frameIndex + 1];","  frameIndex += 2;","}"]))))}

${Sa}

${Cr}

${kn}`,sumOfBalls:`${we(Ee,Ue,le("score()",...Ut(...Yt(["if (rolls[frameIndex] == 10) {","  // strike","  score += 10 + strikeBonus(rolls, frameIndex);","  frameIndex += 1;","} else if (isSpare(rolls, frameIndex)) {","  score += 10 + spareBonus(rolls, frameIndex);","  frameIndex += 2;","} else {","  score += sumOfBallsInFrame(rolls, frameIndex);","  frameIndex += 2;","}"]))))}

${Sa}

${Cr}

${ud}

${kn}`,isStrike:`${we(Ee,Ue,le("score()",...Ut(...Yt(["if (isStrike(rolls, frameIndex)) {","  score += 10 + strikeBonus(rolls, frameIndex);","  frameIndex += 1;","} else if (isSpare(rolls, frameIndex)) {","  score += 10 + spareBonus(rolls, frameIndex);","  frameIndex += 2;","} else {","  score += sumOfBallsInFrame(rolls, frameIndex);","  frameIndex += 2;","}"]))))}

${s2}

${Sa}

${Cr}

${ud}

${kn}`},dt=["Roll loop is duplicated","Game creation duplicated"],Oe=["ugly comment in test."],Nr=["ugly comment in test.","ugly comment in conditional.","i is a bad name for this variable"],Xn=["ugly comment in test.","ugly comment in conditional.","ugly expressions."],K=(t,e,n,s,a=[],o)=>o===void 0?{commit:t,stage:e,test:n,code:s,smells:a}:{commit:t,stage:e,test:n,code:s,smells:a,note:o},Zt=[K(0,"test","",J.none,[],"Create the BowlingGame project. Create a test file bowling.spec.js. Execute the test and verify that you get the following error."),K(1,"test",V.gutterNoImport,J.none),K(2,"code",V.gutterNew,J.empty),K(3,"test",V.gutterRolls,J.empty),K(4,"code",V.gutterRolls,J.roll),K(5,"test",V.gutterScore,J.roll),K(6,"code",V.gutterScore,J.scoreEmpty),K(7,"code",V.gutterScore,J.scoreZero),K(8,"test",V.allOnes,J.scoreZero,dt),K(9,"code",V.allOnes,J.summing,dt),K(10,"clean",V.setUp,J.summing,dt),K(11,"clean",V.gutterShared,J.summing,dt),K(12,"clean",V.bothShared,J.summing,dt),K(13,"clean",V.named,J.summing,dt),K(14,"clean",V.extracted,J.summing,dt),K(15,"clean",V.inlined,J.summing,dt),K(16,"clean",V.rollMany,J.summing,dt),K(17,"test",V.spare,J.summing,Oe),K(18,"test",V.spareAside,J.summing,Oe,"Tempted to use flag to remember previous roll. So design must be wrong. roll() calculates score, but name does not imply that. score() does not calculate score, but name implies that it does. Design is wrong. Responsibilities are misplaced."),K(19,"clean",V.spareAside,J.rollsField,Oe),K(20,"clean",V.spareAside,J.bothWritten,Oe),K(21,"clean",V.spareAside,J.readFromRolls,Oe),K(22,"clean",V.spareAside,J.oldUnwritten,Oe),K(23,"clean",V.spareAside,J.rollsOnly,Oe),K(24,"test",V.spare,J.rollsOnly,Oe),K(25,"test",V.spareAside,J.rollsOnly,Oe,"This isn’t going to work because i might not refer to the first ball of the frame. Design is still wrong. Need to walk through array two balls (one frame) at a time."),K(26,"clean",V.spareAside,J.twoAtATime,Oe),K(27,"test",V.spare,J.twoAtATime,Oe),K(28,"code",V.spare,J.spareByI,Oe),K(29,"clean",V.spare,J.frameIndex,Nr),K(30,"clean",V.spare,J.isSpare,Nr),K(31,"clean",V.rollSpare,J.isSpare,Nr),K(32,"test",V.strike,J.isSpare,Oe),K(33,"code",V.strike,J.strike,Oe),K(34,"clean",V.strike,J.strikeBonus,Xn),K(35,"clean",V.strike,J.spareBonus,Xn),K(36,"clean",V.strike,J.sumOfBalls,Xn),K(37,"clean",V.strike,J.isStrike,Xn),K(38,"clean",V.rollStrike,J.isStrike,Xn),K(39,"test",V.perfect,J.isStrike),K(40,"test",V.perfectFails,J.isStrike),K(41,"test",V.perfect,J.isStrike)];function a2(t,e){const n=t===""?[]:t.split(`
`),s=e.split(`
`),a=Array.from({length:n.length+1},()=>new Array(s.length+1).fill(0));for(let l=n.length-1;l>=0;l-=1)for(let c=s.length-1;c>=0;c-=1)a[l][c]=n[l]===s[c]?(a[l+1][c+1]??0)+1:Math.max(a[l+1][c]??0,a[l][c+1]??0);const o=[];let r=0,i=0;for(;r<n.length||i<s.length;)r<n.length&&i<s.length&&n[r]===s[i]?(o.push({kind:"same",line:s[i]}),r+=1,i+=1):r<n.length&&(i>=s.length||(a[r+1][i]??0)>=(a[r][i+1]??0))?(o.push({kind:"removed",line:n[r]}),r+=1):(o.push({kind:"added",line:s[i]}),i+=1);return o}const Ma={id:"fc771d5e39e8",title:"Lessons Learned From The Bowling Game Kata: What To Test?"},Zn={id:"90b110a2ad17",title:"Refactor Lessons Learned From The Bowling Game Kata (1/2)"},kt={id:"1d28b3a78b08",title:"Refactor Lessons Learned From The Bowling Game Kata (2/2)"},fd={id:"a37d8d11be9c",title:"Lessons Learned From The Bowling Game Kata: How To Design?"},pd={id:"6813582074f3",title:"Don't Trust Tests"},o2=[{commits:[1,4],title:"Step tests come and go",text:"The test first only creates a game, as a step test would, and then rolls, as another would. Such tests appear and disappear while a business test is written: none is needed.",essay:{...Ma,section:"Chapter Four. Step tests are redundant."}},{commits:[5,7],title:"The simplest rule first",text:"The gutter game scores no point, so it needs no hard thinking, and it lays the foundation of the code. Then comes the simplest rule that remains, and so on.",essay:{...Ma,section:"Chapter Seven. Start with the most simple rule."}},{commits:[8,9],title:"Refactor only after it works",text:"The second test repeats code from the first, and the kata waits: it only marks the duplication. Solving the problem and cleaning the code are two tasks, and the first comes first.",essay:{...Zn,section:"Lesson 1: Refactor only after it works."}},{commits:[10,10],title:"Add new code before removing the old",text:"It works again, so the refactor begins, oddly: a game for every test, kept and then ignored. Doing nothing, it breaks nothing — which shows the new code is safe to use.",essay:{...Zn,section:"Lesson 2: Add new code before removing old."}},{commits:[11,12],title:"Remove as little as possible",text:"The old creation goes one test at a time: the gutter game first, then, once everything works, all ones. Should they behave differently, a small change makes the cause easy to find.",essay:{...Zn,section:"Lesson 3: Remove the minimal amount of old code."}},{commits:[13,13],title:"One aspect at a time",text:"Only with the game's creation clean does the kata turn to the other thing to clean, the repeated loop. Many improvements may come to mind; it takes them one at a time.",essay:{...Zn,section:"Lesson 4: Refactor only one aspect at a time."}},{commits:[14,16],title:"Let the IDE do it",text:"With the rolls and the pins in constants, extracting the loop makes them the parameters of rollMany, and nothing is done by hand. Then the constants go, and the second loop calls it too.",essay:{...Zn,section:"Lesson 5: Leverage on the IDE."}},{commits:[17,17],title:"Not from scratch",text:"The design so far is the least one the needs so far asked for, and it was necessary. Now it no longer serves, and starting again from scratch is out of the question.",essay:{...kt,section:"The Final Lesson"}},{commits:[18,18],title:"Step 0 · Name the parts",text:"The failing test is set aside, so everything works again before the refactor. Then the kinds of code: the counter is the internal representation, roll its setter, score its getter.",essay:{...kt,section:"Step 0. Identifying types of code"}},{commits:[19,19],title:"Step 1 · Add the new beside the old",text:"The new internal representation, the list of rolls, goes in just below the counter. The old one is not removed, so the code still works.",essay:{...kt,section:"Step 1. Introducing the new internal representation"}},{commits:[20,20],title:"Step 2 · Write to both",text:"The setter, roll, also keeps each roll in the list. It goes on updating the counter as well, so for now it writes to both, and the code still works.",essay:{...kt,section:"Step 2. Make setters update the new internal representation."}},{commits:[21,21],title:"Step 3 · Read from the new",text:"The getter, score, now adds up the list. Only its own old line goes: that breaks nobody, and an undo would bring it back. The counter and its update stay.",essay:{...kt,section:"Step 3. Make getters use the new internal representation."}},{commits:[22,22],title:"Step 4 · Stop writing the old",text:"roll stops updating the counter, and everything works: no getter reads it any more. Had something broken, some code would still be using it: undo the removal, and keep refactoring.",essay:{...kt,section:"The Five Steps"}},{commits:[23,23],title:"Step 5 · Remove the old",text:"Nobody uses the counter, so it goes, and the code works again — the mantra behind each step. So every step could be committed and merged, without stopping delivery.",essay:{...kt,section:"The five steps mantra"}},{commits:[24,26],title:"No guarantee of success",text:"The refactor is complete, and the spare still fails: a good technique is not a guarantee. It works again first; then most of the code stays, and only the algorithm changes.",essay:{...kt,section:"Additional steps."}},{commits:[27,27],title:"The test comes back as it was",text:"The spare test returns unchanged; the kata writes no test for its roll-by-roll attempt. It just continues the refactor, and fixes the algorithm.",essay:{...Ma,section:"Chapter Five. Do not test mistakes."}},{commits:[32,32],title:"The tests are the rules",text:"The strike test is one more rule of scoring: tests and rules match one by one. They call the game, roll and score, and what they test is the business rules.",essay:{...Ma,section:"Chapter One. The basics."}},{commits:[37,37],title:"Code that reads as the rules",text:"The score now reads as the instructions for scoring bowling: frame by frame, a strike, a spare or neither, with the bonuses where they are due.",essay:{...fd,section:"Comparing typical design with the kata design"}},{commits:[39,39],title:"No code for the tenth frame",text:"The perfect game passes at once. The tenth frame has no code and no test of its own: this game checks it, and the bonuses count its extra rolls.",essay:{...fd,section:"Where is the Tenth Frame?"}},{commits:[40,40],title:"Make it fail once",text:"A test that passes without failing first has lost what TDD gives: a mistake could pass unnoticed. So it is made to fail on purpose, and the error shows it checks the right thing.",essay:{...pd,section:""}},{commits:[41,41],title:"Trust a test seen failing",text:"Seen failing as it should, the test is known to check the right thing, and it gets its expectation back. Never trust a test that did not fail before.",essay:{...pd,section:""}}];function Wf(t){return o2.find(({commits:[e,n]})=>t>=e&&t<=n)}function xo(t){return t instanceof Error?`${t.name}: ${t.message}`:String(t)}const Hf=new WeakSet,ls=t=>typeof t=="string"?JSON.stringify(t):typeof t=="function"?Hf.has(t)?"[MockFunction]":`[Function ${t.name||"anonymous"}]`:String(t),qf=t=>t.map(ls).join(", "),gd=t=>t.length===0?"called with no arguments":`called with ${qf(t)}`;class Wa extends Error{}const wd=t=>t instanceof Wa?t.message:xo(t);function r2(){const t=[],e=Object.assign((...n)=>{t.push(n)},{calls:t});return Hf.add(e),e}const i2=(t,e)=>t.length===e.length&&t.every((n,s)=>Object.is(n,e[s]));function l2(t){return{toBe(e){if(!Object.is(t,e))throw new Wa(`Expected: ${ls(e)}. Received: ${ls(t)}.`)},toContain(e){if(!Array.isArray(t)||!t.includes(e))throw new Wa(`Expected: something containing ${ls(e)}. Received: ${Array.isArray(t)?`[${qf(t)}]`:ls(t)}.`)},toHaveBeenCalledWith(...e){const n=t?.calls??[];if(n.some(a=>i2(a,e)))return;const s=n[n.length-1];throw new Wa(`Expected: ${gd(e)}. Received: ${s?gd(s):"never called"}.`)}}}function oo(t,e={}){const n=[],s=[],a=[],o=(d,u)=>n.push({name:[...a,d].join(" "),body:u}),r=(d,u)=>{a.push(d),u(),a.pop()},i=["test","it","describe","beforeEach","expect","fn",...Object.keys(e)],l=[o,o,r,d=>s.push(d),l2,r2,...Object.values(e)];try{new Function(...i,t)(...l)}catch(d){return{passed:!1,message:wd(d),results:[]}}if(n.length===0)return{passed:!1,message:"Your test suite must contain at least one test.",results:[]};const c=n.map(({name:d,body:u})=>{try{for(const m of s)m();return u(),{name:d,passed:!0}}catch(m){return{name:d,passed:!1,message:wd(m)}}}),h=c.find(d=>!d.passed);return h?{passed:!1,message:h.message,results:c}:{passed:!0,results:c}}const yd=/^\s*import Game from "\.\/bowling";\s*$/m;function zf(t,e){let n;try{n=e.trim()?new Function(`${e.replace(/export default class Game/,"class Game")}
return Game;`)():void 0}catch(s){return{passed:!1,message:xo(s),results:[]}}return yd.test(t)?oo(t.replace(yd,""),{Game:n}):oo(t)}const h2={test:"Test: write or change a test",code:"Code: write what the test asks for",clean:"Clean: tidy, and stay green"},c2={same:"line",added:"line added",removed:"line removed"};function bd(t,e,n,s){const a=n===void 0?e.split(`
`).map(r=>({kind:"same",line:r})):a2(n,e);if(!e.trim()&&!a.some(r=>r.kind==="removed"))return`<figure class="kata-file"><figcaption>${t}</figcaption><p class="kata-empty">${s}</p></figure>`;const o=a.map(({kind:r,line:i})=>`<span class="${c2[r]}">${Fe(i,"js")||" "}</span>`);return`<figure class="kata-file"><figcaption>${t}</figcaption><pre><code>${o.join(`
`)}</code></pre></figure>`}function Gf(t,e){const n=zf(t.test,t.code),s=n.passed?'<p class="kata-bar green">All tests pass.</p>':`<p class="kata-bar red">${S(n.message??"")}</p>`,a=t.smells.length?`<div class="kata-smells"><h4>Still to clean</h4><ul>${t.smells.map(l=>`<li>${S(l)}</li>`).join("")}</ul></div>`:"",o=t.note?`<p class="kata-note">${S(t.note)}</p>`:"",r=Wf(t.commit),i=r?`<aside class="kata-lesson"><h4>${S(r.title)}</h4><p>${S(r.text)} <a href="https://medium.com/p/${r.essay.id}" target="_blank" rel="noopener noreferrer">${S(r.essay.title)}${r.essay.section?` — ${S(r.essay.section)}`:""}</a></p></aside>`:"";return`<div class="kata-step"><p class="kata-move"><strong>commit ${t.commit}</strong> · ${h2[t.stage]}</p>${s}${i}<div class="kata-files">${bd("bowling.spec.js",t.test,e?.test,"An empty file.")}${bd("bowling.js",t.code,e?.code,"Not written yet.")}</div>${o}${a}</div>`}function d2(t,e){return`commit ${t.commit} · ${t.stage} · ${e.passed?"All tests pass.":e.message}`}function _f(t,e){return`<ol class="kata-strip" aria-label="The commits of the kata, red or green">${t.map(a=>{const o=zf(a.test,a.code),r=o.passed?"green":"red",i=a.commit===e;return`<li class="${r} ${a.stage}${i?" here":""}" data-commit="${a.commit}" title="${S(d2(a,o))}"${i?' aria-current="step"':""}>${a.commit}</li>`}).join("")}</ol><p class="kata-legend"><span class="red">a test fails</span> <span class="green code">all pass</span> <span class="green clean">a clean step: all still pass</span></p>`}const u2=()=>`<div class="kata">${_f(Zt,0)}${Gf(Zt[0])}</div>`,vd=Zt.length-1;function m2(t){let e=0;const n=y("div"),s=y("div"),a=y("button",{type:"button"},"← previous"),o=y("button",{type:"button",class:"invite"},"next →"),r=y("span",{class:"kata-hint"},"click any commit, or use ← →"),i=l=>{l!==e&&o.classList.remove("invite"),e=Math.max(0,Math.min(vd,l)),n.innerHTML=_f(Zt,e),s.innerHTML=Gf(Zt[e],Zt[e-1]),a.disabled=e===0,o.disabled=e===vd};a.addEventListener("click",()=>i(e-1)),o.addEventListener("click",()=>i(e+1)),n.addEventListener("click",l=>{const c=l.target?.closest("[data-commit]");c&&i(Number(c.dataset.commit))}),t.tabIndex=0,t.addEventListener("keydown",l=>{if(l.key==="ArrowRight")i(e+1);else if(l.key==="ArrowLeft")i(e-1);else return;l.preventDefault()}),t.replaceChildren(y("div",{class:"kata"},n,y("div",{class:"kata-nav"},a,o,r),s)),i(0)}const f2=/^---(?:\s+(.*))?$/;function p2(t){const e=[];let n=[];for(const s of t.split(`
`)){const a=f2.exec(s);if(!a){n.push(s);continue}const o=a[1]?.trim()??"",r=/^(red|green)\s/.exec(o)?.[1],i=n.join(`
`);o?e.push({text:i,status:r?{kind:r,text:o.slice(r.length).trim()}:{kind:"note",text:o}}):e.push({text:i}),n=[]}return n.some(s=>s.trim())&&e.push({text:n.join(`
`)}),e}function Uf(t,e){const n=p2(t),s=n.map((a,o)=>{const r=a.status?`<p class="slide-status ${a.status.kind}">${S(a.status.text)}</p>`:"";return`<div class="slide${o===n.length-1?" current":""}"><pre><code>${Fe(a.text,e)}</code></pre>${r}</div>`});return`<figure class="slides" data-language="${S(e)}"><div class="slides-screen">${s.join("")}</div></figure>`}const g2=[18,19,20,21,22,23];function w2(){return g2.map(t=>`${Zt[t]?.code??""}
--- green commit ${t} · ${Wf(t)?.title??""} — all tests pass.`).join(`
`)}function Yf(){return Uf(w2(),"js")}function y2(t){t.querySelector("figure.slides")||(t.innerHTML=Yf())}const b2=()=>Yf(),v2={name:"bowling-kata",apps:{"bowling-kata":m2,"kata-five-steps":y2},stills:{"bowling-kata":u2,"kata-five-steps":b2}},Ai=[{name:"original",label:"Original",said:"The dispatcher the three tests imply: its listeners kept in an array, _queue.",source:`class Dispatcher {
  _queue = [];

  addListener(cb) {
    this._queue.push(cb);
  }

  deliver(message) {
    this._queue.forEach((cb) => cb(message));
  }
}`},{name:"refactored",label:"Refactored",said:"The same array, renamed and made private. Nothing a user of it can see has changed.",source:`class Dispatcher {
  #listeners = [];

  addListener(cb) {
    this.#listeners.push(cb);
  }

  deliver(message) {
    this.#listeners.forEach((cb) => cb(message));
  }
}`},{name:"with-a-bug",label:"With a bug",said:"addListener now copies the queue instead of changing it, and deliver, bound once in the constructor, still reads the first one.",source:`class Dispatcher {
  _queue = [];

  constructor() {
    const queue = this._queue;
    this.deliver = (message) => queue.forEach((cb) => cb(message));
  }

  addListener(cb) {
    this._queue = [...this._queue, cb];
  }
}`}],k2=`let dispatcher, cb;
beforeEach(() => {
  dispatcher = new Dispatcher();
  cb = fn();
});

describe("addListener", () => {
  it("should add a callback to the queue", () => {
    dispatcher.addListener(cb);
    expect(dispatcher._queue).toContain(cb);
  });
});

describe("deliver", () => {
  it("should invoke queue callbacks with the received argument", () => {
    dispatcher._queue.push(cb);
    dispatcher.deliver("message");
    expect(cb).toHaveBeenCalledWith("message");
  });
});

it("delivers messages to listeners", () => {
  dispatcher.addListener(cb);
  dispatcher.deliver("message");
  expect(cb).toHaveBeenCalledWith("message");
});`;function $2(t,e=k2){let n;try{n=new Function(`${t}
return Dispatcher;`)()}catch(s){return{passed:!1,message:xo(s),results:[]}}return oo(e,{Dispatcher:n})}const kd=["addListener should add a callback to the queue","deliver should invoke queue callbacks with the received argument"];function Ei(t){const e=$2(t.source),n=a=>{const o=e.results.find(l=>l.name===a),r=o?.passed??!1,i=r?"":`<span class="said">${S(o?.message??e.message??"")}</span>`;return`<li class="${r?"green":"red"}"><code>${S(a)}</code>${i}</li>`},s=e.results.map(a=>a.name).filter(a=>!kd.includes(a));return`<div class="dispatcher-run"><figure class="kata-file"><figcaption>dispatcher.js — ${S(t.label.toLowerCase())}</figcaption><pre><code>${Fe(t.source,"js")}</code></pre></figure><div class="dispatcher-tests"><p class="said-change">${S(t.said)}</p><h4>Looking inside</h4><ul class="test-results">${kd.map(n).join("")}</ul><h4>Reading like documentation</h4><ul class="test-results">${s.map(n).join("")}</ul></div></div>`}function x2(t){const e=y("div"),n=Ai.map((s,a)=>{const o=y("input",{type:"radio",name:"dispatcher",value:s.name,checked:a===0});return o.addEventListener("change",()=>{e.innerHTML=Ei(s)}),y("label",{},o,` ${s.label}`)});t.replaceChildren(y("div",{class:"dispatcher-choice",role:"radiogroup","aria-label":"The dispatcher"},...n),e),e.innerHTML=Ei(Ai[0])}const T2=()=>Ai.map(t=>`<section><h4>${t.label}</h4>${Ei(t)}</section>`).join(""),S2={name:"tests-as-examples",apps:{"tests-as-examples":x2},stills:{"tests-as-examples":T2}},Jf=`Feature: Magic of Disappearing Cucumbers

  Scenario: Eating 5 out of 12 cucumbers
    Given I have 12 cucumbers
    When I eat 5 cucumbers
    Then I should have 7 cucumbers remaining`,Kf=`class CucumberSteps {
  #count = 0;

  givenIHaveNCucumbers(count) {
    this.#count = count;
  }
}`,$d=(t,e)=>`<p class="kata-bar ${t?"green":"red"}">${S(e)}</p>`;function Vf(t){if(t.error)return $d(!1,t.error);if(t.wished){const[s="",...a]=t.wished.split(`
`);return`<pre class="genie-wished">${S(s)}
${Fe(a.join(`
`),"js")}</pre>`}const e=t.run;if(!e)return"";const n=e.results.map(s=>`<li class="${s.passed?"green":"red"}"><code>${S(s.name)}</code>${s.passed?"":`<span class="said">${S(s.message??"")}</span>`}</li>`);return`${$d(e.passed,e.passed?"Every scenario passes.":e.message??"")}<ul class="test-results">${n.join("")}</ul>`}const M2={n:`
`,r:"\r",t:"	",b:"\b",f:"\f",v:"\v",0:"\0",s:" "},xd=t=>t.charAt(0).toUpperCase()+t.slice(1).toLowerCase();function A2(t,e){return t.endsWith(e)?t.at(-2)!=="\\"||/(^|[^\\])(\\\\)+.$/.test(t):!1}function Xf(t){const e=t.split(" "),n=[],s=[];for(let a=0;a<e.length;){const o=e[a]??"",r=o[0];if(r==='"'||r==="'"){let l=e[a++]??"";for(;a<e.length&&!A2(l,r);)l+=` ${e[a++]}`;s.push(l.slice(1,-1).replace(/\\(.)/g,(c,h)=>M2[h]??h)),n.push("S");continue}if(a+=1,o&&!Number.isNaN(Number(o))){s.push(Number(o)),n.push("N");continue}const i=o.normalize("NFD").replace(/([^\w]|\d)/g,"");i?n.push(xd(i)):o&&(n.push("X"),s.push(o))}return{matchName:n.map(xd).join(""),args:s}}const E2=/^(Given|When|Then|And|But) (.*)$/,O2=/^(?:Scenario|Example):\s*(.*)$/,I2=/^("""|```)/;function C2(t){const e=[];let n=null,s=null;const a=t.split(`
`),o=()=>s?.at(-1),r=i=>{s&&(s[s.length-1]=i)};for(let i=0;i<a.length;i+=1){const l=(a[i]??"").trim();if(!l||l.startsWith("#")||l.startsWith("@"))continue;if(l.startsWith("Background:")){n=[],s=n;continue}const c=O2.exec(l);if(c){const m=[...n??[]];e.push({name:c[1]??"",steps:m}),s=m;continue}const h=E2.exec(l);if(h){s?.push({keyword:h[1]??"",text:h[2]??""});continue}const d=o();if(l.startsWith("|")&&d){const m=l.replace(/^\||\|$/g,"").split("|").map(f=>f.trim());r({...d,table:[...d.table??[],m]});continue}const u=I2.exec(l);if(u&&d){const m=(a[i]??"").indexOf(u[1]??""),f=[];for(i+=1;i<a.length&&!(a[i]??"").trim().startsWith(u[1]??"");i+=1){const p=a[i]??"";f.push(p.slice(Math.min(m,p.length-p.trimStart().length)))}r({...d,docString:f.join(`
`)})}}return e}function N2(t,e){const n=new Set(e),s=[];for(const a of t.flatMap(o=>o.steps)){const{matchName:o,args:r}=Xf(a.text);if(n.has(o))continue;let i=1,l=1;const c=r.map(h=>typeof h=="number"?`number${i++}`:`string${l++}`);a.docString!==void 0&&c.push("docString"),a.table&&c.push("table"),s.push(`  ${a.keyword.toLowerCase()}${o}(${c.join(", ")}) {
    throw new Error("Unimplemented");
  }`),n.add(o)}return s.length===0?"":["There are missing steps. Please implement them:","","class WishedSteps {",s.join(`

`),"}"].join(`
`)}const Td=/^(given|when|then|and|but)([A-Z])/,Qn=t=>JSON.stringify(t);function j2(t){const[e=[],...n]=t;return n.map(s=>Object.fromEntries(e.map((a,o)=>[a,s[o]??""])))}function Zf(t,e){const n=e.trim().replace(/;+$/,"");let s;try{s=new Function(`return (${n});`)()}catch(l){return{wished:"",error:xo(l)}}if(typeof s!="function")return{wished:"",error:"The steps must be a class."};const a=new Map;for(const l of Object.getOwnPropertyNames(s.prototype))Td.test(l)&&a.set(l.replace(Td,"$2"),l);const o=C2(t),r=N2(o,new Set(a.keys()));if(r)return{wished:r};const i=o.map(l=>{const c=l.steps.map(h=>{const{matchName:d,args:u}=Xf(h.text),m=[...u.map(Qn),...h.docString===void 0?[]:[Qn(h.docString)],...h.table?[Qn(j2(h.table))]:[]];return`  steps[${Qn(a.get(d))}](${m.join(", ")});`});return`test(${Qn(l.name)}, () => {
  const steps = new Steps();
${c.join(`
`)}
});`});return{wished:"",run:oo(`const Steps = (${n});
${i.join(`
`)}`)}}function Sd(t,e,n,s,a,o){const r=`<code>${Fe(s,n)}</code>`,i=o?`<div class="genie-editor"><pre class="genie-source genie-colours" aria-hidden="true">${r}</pre><textarea class="genie-source" data-genie="${e}" data-language="${n}" rows="${a}" spellcheck="false" autocapitalize="off" aria-label="${S(t)}">${S(s)}</textarea></div>`:`<pre class="genie-source">${r}</pre>`;return`<figure class="kata-file"><figcaption>${S(t)}</figcaption>${i}</figure>`}function Qf(t,e,n){return`<div class="genie"><div class="genie-in">${Sd("cucumbers.feature","feature","gherkin",t,7,n)}${Sd("steps.js","steps","js",e,10,n)}</div><figure class="kata-file genie-out"><figcaption>npm test</figcaption><div class="genie-output">${Vf(Zf(t,e))}</div></figure></div>`}function L2(t){t.innerHTML=Qf(Jf,Kf,!0);const e=t.querySelector('[data-genie="feature"]'),n=t.querySelector('[data-genie="steps"]'),s=t.querySelector(".genie-output");if(!e||!n||!s)return;for(const o of[e,n]){const r=o.previousElementSibling,i=()=>{r&&(r.innerHTML=`<code>${Fe(o.value,o.dataset.language??"")}
</code>`)};o.addEventListener("input",i),o.addEventListener("scroll",()=>{r&&(r.scrollTop=o.scrollTop,r.scrollLeft=o.scrollLeft)})}const a=()=>{s.innerHTML=Vf(Zf(e.value,n.value))};e.addEventListener("input",a),n.addEventListener("input",a)}const P2=()=>Qf(Jf,Kf,!1),F2={name:"gherkin-genie",apps:{"gherkin-genie":L2},stills:{"gherkin-genie":P2}};function ep(t,e){if(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)return()=>{};let n=e(),s=!0,a=!1,o=!0,r;const i=y("button",{type:"button",class:"player"}),l=(u,m)=>{i.setAttribute("aria-label",u),i.textContent=m};l("Pause","⏸");const c=()=>{if(r=void 0,!s||!o||a)return;const u=n();if(u===null){a=!0,l("Play again","↻");return}r=setTimeout(c,u)},h=()=>{clearTimeout(r),r=void 0};i.addEventListener("click",()=>{if(a){n=e(),a=!1,s=!0,l("Pause","⏸"),h(),c();return}s=!s,l(s?"Pause":"Play",s?"⏸":"▶"),s?c():h()}),t.append(i);const d=typeof IntersectionObserver=="function"?new IntersectionObserver(u=>{for(const m of u)o=m.isIntersecting;o?r===void 0&&c():h()}):void 0;return d?.observe(t),c(),()=>{h(),d?.disconnect(),i.remove()}}function tp(t,e){const n=[];for(;n.length<e;){n.push("test");const s=Math.floor(t()*4);for(let a=0;a<s&&n.length<e;a+=1)n.push("clean")}return n}function np(t){return`<ol class="small-steps" role="img" aria-label="Small steps: a test fails and is put right at once; clean steps between; again and again">${t.map(n=>`<li class="${n}"></li>`).join("")}</ol>`}const Oi=40,Md=220,B2=950,R2=2200,D2=45;function W2(t,{wipe:e=!0}={}){const n=t.map(()=>"empty"),s=[{marks:[...n],hold:Md}],a=o=>s.push({marks:[...n],hold:o});return t.forEach((o,r)=>{o==="test"?(n[r]="red",a(B2),n[r]="fixed"):n[r]="clean",a(r===t.length-1?R2:Md)}),e&&t.forEach((o,r)=>{n[r]="empty",a(D2)}),s}const Ad=3;function H2(t){const e=y("div",{class:"small-steps-row"});return t.replaceChildren(e),ep(t,()=>{e.innerHTML=np(Array.from({length:Oi},()=>"empty"));const s=[...e.querySelectorAll("li")],a=Array.from({length:Ad},(r,i)=>W2(tp(Math.random,Oi),{wipe:i<Ad-1})).flat();let o=0;return()=>{const r=a[o++];return r?(r.marks.forEach((i,l)=>{const c=s[l];c&&c.className!==i&&(c.className=i)}),r.hold):null}})}const q2=()=>np(tp(Os(2026),Oi).map(t=>t==="test"?"green":"clean")),z2={name:"small-steps",apps:{"small-steps":H2},stills:{"small-steps":q2}},jr=-100,Lr=100,Pr=(t,e,n)=>`${t},${e},${n}`;class G2{#t;#e=[{a:2,b:4,c:8}];#n=null;#s=0;constructor(e){this.#t=e}get rows(){return this.#e.map(({a:e,b:n,c:s})=>({a:e,b:n,c:s,holds:this.#t.holds(e,n,s),last:Pr(e,n,s)===this.#n})).sort((e,n)=>Number(n.holds)-Number(e.holds)||e.a-n.a||e.b-n.b||e.c-n.c)}test(e,n,s){return[e,n,s].some(Number.isNaN)?"Ops! Invalid numbers.":(this.#n=Pr(e,n,s),this.#e.some(a=>Pr(a.a,a.b,a.c)===this.#n)?"Ops! Sequence already present.":(this.#e.push({a:e,b:n,c:s}),""))}guess(e){if(this.#s>=this.#e.length)return"Ops! Add another sequence test before a guess.";const n="Ops! Cannot compile rule, please check your javascript rule or console for more information.";let s;try{s=new Function(`'use strict';return (a,b,c) => ${e}`)()}catch{return n}this.#s+=1;try{for(let a=jr;a<=Lr;a+=1)for(let o=jr;o<=Lr;o+=1)for(let r=jr;r<=Lr;r+=1)if(s(a,o,r)!==this.#t.holds(a,o,r))return"Ops! This is not the rule. Test more sequences and guess again."}catch{return n}return`Good! "${e}" is the rule.`}}function sp(t){return`<table class="guess-table"><thead><tr><th>a,</th><th>b,</th><th>c</th><th></th></tr></thead><tbody>${t.map(({a:n,b:s,c:a,holds:o,last:r})=>`<tr${r?' class="last"':""}><td>${n},</td><td>${s},</td><td>${a}</td><td>${o?"✅":"❌"}</td></tr>`).join("")}</tbody></table>`}const _2=t=>({text:t,holds:new Function("a","b","c",`return ${t};`)}),Fr=["a < b && b < c","a + 1 < b && b + 1 < c","a + 1 < b && b + 2 < c","a <= b && b <= c","a <= b && b < c","a < b && b <= c","2 * a === b && 2 * b === c","a > 0 && b > 0 && c > 0","a === 2","b === 4","c === 8","c > 3","a + b + c > 5","a + b + c >= 5","a + b < c","a + b <= c","c - a > b","a * b === c","a * b <= c","a * b >= c","a !== b && b !== c && a !== c","a === 2 && b === 4 && c === 8","a % 2 === 0 && b % 2 === 0 && c % 2 === 0"].map(_2);function U2(t,e=Math.random){const n=new G2(Fr[Math.floor(Fr.length*e())]??Fr[0]),s=y("div",{class:"guess-rows"}),a=(w,b)=>y("input",{type:"number",value:w,"aria-label":b}),[o,r,i]=[a(2,"a"),a(4,"b"),a(8,"c")],l=y("p",{class:"guess-said","data-said":"test",hidden:!0}),c=y("input",{type:"text",value:"true",spellcheck:!1,autocapitalize:"off","aria-label":"The rule, in JavaScript"}),h=y("p",{class:"guess-said","data-said":"guess",hidden:!0}),d=(w,b)=>{w.textContent=b,w.hidden=!b,w.classList.toggle("good",b.startsWith("Good!"))},u=()=>{s.innerHTML=sp(n.rows)},m=()=>{d(l,n.test(Number(o.value),Number(r.value),Number(i.value))),u()},f=()=>d(h,n.guess(c.value)),p=y("button",{type:"button",class:"test",onclick:m},"Test"),g=y("button",{type:"button",class:"guess",onclick:f},"Guess");for(const w of[o,r,i])w.addEventListener("keydown",b=>b.key==="Enter"&&m());c.addEventListener("keydown",w=>w.key==="Enter"&&f()),t.replaceChildren(y("div",{class:"guess-the-rule"},y("h4",{},"Sequence numbers and their result:"),s,y("h4",{},"Propose a new sequence:"),y("p",{class:"guess-sequence"},"a: ",o,", b: ",r,", c: ",i," ",p),l,y("h4",{},"Propose a rule:"),y("p",{class:"guess-rule"},c," ",g),h,y("p",{class:"guess-note"},"Write any valid javascript expression that evaluates true or false. Use variables a, b and c in the expression."))),u()}const Y2=()=>`<div class="guess-the-rule"><h4>Sequence numbers and their result:</h4>${sp([{a:2,b:4,c:8,holds:!0,last:!1}])}<p class="guess-note">The rule is drawn, and the guessing played, when the page runs.</p></div>`,J2={name:"guess-the-rule",apps:{"guess-the-rule":t=>U2(t)},stills:{"guess-the-rule":Y2}};function K2(t,e){return e.on(n=>t.follow(n))}const V2=900,X2=480,Aa={x:1600,y:1e3};function Ea(t,e){return(t%e+e)%e}class Z2{x=0;y=0;written="";driving=!1;follow({byRadians:e,tiltedBy:n,seconds:s}){const a=document.documentElement;if(a.dataset.sky!=="stars")return;this.driving||this.takeOver(a);const o=V2/(Math.PI*2),r=(s/X2*Math.PI*2+e)*o;this.x=Ea(this.x+r,Aa.x),this.y=Ea(this.y-n*o,Aa.y);const i=`${(Math.round(this.x*2)/2).toFixed(1)}px ${(Math.round(this.y*2)/2).toFixed(1)}px`;if(i===this.written)return;this.written=i;const[l,c]=i.split(" ");a.style.setProperty("--sky-x",l??"0px"),a.style.setProperty("--sky-y",c??"0px")}release(){const e=document.documentElement;e.classList.remove("sky-driven"),e.style.removeProperty("--sky-x"),e.style.removeProperty("--sky-y"),this.x=0,this.y=0,this.written="",this.driving=!1}takeOver(e){const n=getComputedStyle(document.body,"::before").transform;if(n&&n!=="none")try{const s=new DOMMatrixReadOnly(n);this.x=Ea(s.m41,Aa.x),this.y=Ea(s.m42,Aa.y)}catch{}e.classList.add("sky-driven"),this.driving=!0}}function Q2(...t){const e=new Z2;return{name:"sky",install:()=>{const n=t.map(s=>K2(e,s));return()=>{for(const s of n)s()}},arrive:()=>e.release()}}const{width:Ed,height:Oa,pad:Ze}=rl;function eT(t,e){const n=Math.max(...t.map(h=>h.values.length),1),s=Math.max(1,...t.flatMap(h=>h.values)),a=Ed-Ze.left-Ze.right,o=Oa-Ze.top-Ze.bottom,r=h=>Ze.left+h/Math.max(1,n-1)*a,i=h=>Ze.top+o-h/s*o,l=t.map(h=>{const d=h.values.map((u,m)=>`${r(m).toFixed(1)},${i(u).toFixed(1)}`).join(" ");return`<polyline class="line ${h.className}" points="${d}"><title>${h.name}</title></polyline>`}).join(""),c=t.map((h,d)=>`<rect class="${h.className}" x="${Ze.left+d*90}" y="${Oa-Ze.bottom+20}" width="10" height="3"/><text x="${Ze.left+d*90+14}" y="${Oa-Ze.bottom+24}">${h.name}</text>`).join("");return`<svg viewBox="0 0 ${Ed} ${Oa}" role="img" aria-label="${e.y} by ${e.x}">${Nm(s,e,n,uo(s))}${l}${c}</svg>`}const Br=20;function tT(t){const{baseTime:e,shortcutFactor:n,interestRate:s,timeHorizon:a}=t,o=[];let r=null;const i=e;let l=e*(1-n),c=0,h=0,d=0,u=0,m=0,f=0;for(let p=0;p<a*Br;){for(;m<=p;)c+=1,d+=1,m+=i;for(;f<=p;)h+=1,u+=1,f+=l,l*=1+s;if(p+=1,p%Br===0){const g=p/Br;o.push({month:g,cleanCumulative:c,debtCumulative:h,cleanMonthly:d,debtMonthly:u,debtFeatureCost:l}),d=0,u=0,r===null&&c>h&&(r=g)}}return{months:o,breakEvenMonth:r}}const Od=t=>tT({baseTime:Number(t["base-time"]),shortcutFactor:Number(t.shortcuts)/100,interestRate:Number(t.interest)/100,timeHorizon:Number(t.timeline)}),Id=({months:t})=>`<div class="chart"><h4>Cumulative features</h4>${eT([{name:"Clean",className:"clean",values:t.map(e=>e.cleanCumulative)},{name:"Debt-driven",className:"debt",values:t.map(e=>e.debtCumulative)}],{x:"Months",y:"Features"})}</div>`,nT={name:"technical-debt",summary:"what shortcuts cost, compounded: two teams build the same features, one of them cutting corners",parameters:[{name:"base-time",label:"Base time",description:"days a feature takes when it is done properly",min:1,max:30,step:1,initial:20,show:t=>`${t} days`},{name:"shortcuts",label:"Shortcuts",description:"percent of that time a shortcut saves, at first",min:0,max:90,step:5,initial:25,show:t=>`${t}%`},{name:"interest",label:"Interest",description:"percent dearer every shortcut feature makes the next one",min:0,max:100,step:1,initial:10,show:t=>`${t}%`},{name:"timeline",label:"Timeline",description:"months to look ahead",min:6,max:60,step:1,initial:24,show:t=>`${t} months`}],run(t){const e=Number(t.shortcuts),n=Number(t.interest),s=Number(t.timeline),a=Od(t),{months:o,breakEvenMonth:r}=a,i=o[o.length-1],l=i?.cleanCumulative??0,c=i?.debtCumulative??0,h=l>0?(l-c)/l*100:0,d=Math.abs(h)<.1,u=d?"even":h>0?"loss":"gain",m=d?"≈0%":`${Math.abs(h).toFixed(1)}%`,f=r?`month ${r}`:"never",p=n===0?"With no interest there is no compound slowdown, and the shortcut simply wins. That is the one case that does not happen to real code.":r?`${e}% saved at first, ${n}% interest on every feature: clean development overtakes at month ${r}, and by month ${s} the shortcut road has delivered ${m} less.`:`${e}% saved at first, ${n}% interest on every feature: in ${s} months the clean road has not yet caught up. Give it longer, or raise the interest.`,g=[`<div class="clean"><strong>${l}</strong>clean features</div>`,`<div class="debt"><strong>${c}</strong>debt features</div>`,`<div><strong>${f}</strong>break-even</div>`,`<div><strong>${m}</strong>${u} on the shortcut road</div>`].join(""),w=jm([{name:"Clean",className:"clean",values:o.slice(1).map(b=>b.cleanMonthly)},{name:"Debt-driven",className:"debt",values:o.slice(1).map(b=>b.debtMonthly)}],{x:"Months",y:"Features a month"});return{text:`clean ${l} features, debt-driven ${c}, break-even ${f}
${p}`,html:`<div class="figures">${g}</div><div class="charts">${Id(a)}<div class="chart"><h4>Monthly delivery rate</h4>${w}</div></div><p>${p}</p>`,data:{cleanFeatures:l,debtFeatures:c,breakEvenMonth:r,months:o}}},glance:t=>Id(Od(t))},sT={name:"technical-debt",programs:[nT]},aT="theme";function ap(){const t=document.documentElement,e=t.dataset.pageTheme;let n=null;try{n=localStorage.getItem(aT)}catch{n=null}const s=e??(n==="light"||n==="dark"||n==="pink"?n:null);s?t.dataset.theme=s:delete t.dataset.theme}function us(...t){return t.map(e=>e.replace(/^[a-z]+:\/\//,"").replace(/^\/+|\/+$/g,"")).filter(Boolean).join("-")}const oT=1e4,Ii=[];let es=null;function Cd(){const t=window.goatcounter?.count;if(!t)return!1;for(const e of Ii.splice(0))t({path:e,title:e,event:!0});return!0}function ms(t){if(Ii.push(t),Cd()||es)return;const e=Date.now();es=setInterval(()=>{(Cd()||Date.now()-e>oT)&&(es&&clearInterval(es),es=null,Ii.splice(0))},250)}const Ci="theme";function rT(){return window.matchMedia("(prefers-color-scheme: dark)").matches}function iT(){let t=null;try{t=localStorage.getItem(Ci)}catch{t=document.documentElement.dataset.theme??null}return t==="light"||t==="dark"?t:t==="pink"?"light":rT()?"dark":"light"}class lT{apply(e){const n=e==="toggle"?iT()==="dark"?"light":"dark":e;try{n==="system"?localStorage.removeItem(Ci):localStorage.setItem(Ci,n)}catch{}return ap(),ms(us("theme","set",n)),n}}function hT(){let t=null;try{t=localStorage.getItem("theme")}catch{}ms(us("theme","start",t??"system"))}function cT(t){const e=document.querySelector(".theme-toggle");return e?(e.classList.add("ready"),e.removeAttribute("aria-hidden"),e.removeAttribute("tabindex"),e.addEventListener("click",t),()=>e.removeEventListener("click",t)):()=>{}}const Ni=["light","dark","system","pink"];function dT(t){return Ni.includes(t)}const uT={light:"☀︎",dark:"☾︎",system:"◐︎",pink:"❀︎"};function Nd(t){const e=n=>`${uT[n]} ${n}`;return{text:`theme   ${Ni.map(n=>n===t?`[${e(n)}]`:e(n)).join("   ")}`,html:`<pre class="choices">theme   ${Ni.map(n=>n===t?`<strong aria-current="true">${e(n)}</strong>`:`<a href="#" data-run="theme ${n}" title="theme ${n}">${e(n)}</a>`).join("   ")}</pre>`}}function mT(t){return{name:"theme",usage:"theme [light|dark|system|pink|auto]",description:"switch the colours, or toggle them",run({site:e,cwd:n},[s]){const a=e.at(n)?.fields.theme;if(a)return{text:`theme: this page keeps its own, ${a}. It works everywhere else.`,error:!0};if(s===void 0)return Nd(t.apply("toggle"));const o=s==="auto"?"system":s;return dT(o)?Nd(t.apply(o)):{text:`theme: ${s}: choose light, dark, system or pink`,error:!0}}}}const fT={name:"theme",commands:[mT(new lT)],install:t=>(hT(),cT(()=>t.run("theme"))),arrive:()=>ap()},jd=[{machine:"small",algorithm:"pairs",vertices:8,graphs:150,serial:42.43,openmp:14.34,cuda:2.572},{machine:"small",algorithm:"pairs",vertices:16,graphs:150,serial:738.92,openmp:247.95,cuda:33.06},{machine:"small",algorithm:"pairs",vertices:24,graphs:150,serial:4387.13,openmp:1208.97,cuda:109.093},{machine:"large",algorithm:"pairs",vertices:8,graphs:150,serial:7.483,openmp:1.511,cuda:.653},{machine:"large",algorithm:"pairs",vertices:16,graphs:150,serial:135.505,openmp:25.061,cuda:5.24},{machine:"large",algorithm:"pairs",vertices:24,graphs:150,serial:515.757,openmp:126.228,cuda:18.99},{machine:"small",algorithm:"common-labelling",vertices:8,graphs:50,serial:843.21,openmp:214.51,cuda:33.404},{machine:"small",algorithm:"common-labelling",vertices:16,graphs:50,serial:17061.4,openmp:4284.01,cuda:550.153},{machine:"small",algorithm:"common-labelling",vertices:24,graphs:50,serial:71670.13,openmp:20274.32,cuda:2332.076}],pT={small:"Intel Atom 330, 2 cores, 8 W · NVIDIA 9400M, 16 cores, 10 W",large:"Intel i7 950, 4 cores, 130 W · NVIDIA GT 430, 96 cores, 49 W"},gT={pairs:t=>`Matching every pair of ${t} graphs`,"common-labelling":t=>`Finding one labelling common to ${t} graphs`};function Rr(t){if(t<10)return`${t.toFixed(1)} s`;if(t<60)return`${Math.round(t)} s`;const e=Math.floor(t/60);return e<60?e<10?`${e} min ${Math.round(t-e*60)} s`:`${Math.round(t/60)} min`:`${Math.floor(e/60)} h ${e%60} min`}const wT=t=>`×${t>=10?Math.round(t):t.toFixed(1)}`;function Ld(t){const e=Math.max(...t.map(a=>a.serial/a.cuda)),n=(a,o)=>`<span class="bar ${o}" style="--p:${(a/e).toFixed(3)}"></span><span class="factor">${wT(a)}</span>`;return`<figure class="runs"><table class="runs"><thead><tr><th>each graph has</th><th>one thread</th><th>OpenMP, every core</th><th>CUDA, the graphics card</th></tr></thead>${[...new Set(t.map(a=>`${a.algorithm}/${a.machine}`))].map(a=>{const o=t.filter(c=>`${c.algorithm}/${c.machine}`===a),{algorithm:r,machine:i}=o[0],l=o.map(c=>`<tr><th scope="row">${c.vertices} vertices</th><td>${Rr(c.serial)}</td><td>${Rr(c.openmp)}<div class="speedup">${n(c.serial/c.openmp,"openmp")}</div></td><td>${Rr(c.cuda)}<div class="speedup">${n(c.serial/c.cuda,"cuda")}</div></td></tr>`).join("");return`<tbody><tr class="group"><th colspan="4">${gT[r](o[0]?.graphs??0)}<span>${pT[i]}</span></th></tr>${l}</tbody>`}).join("")}</table><figcaption>Measured in 2011, on graphs of the GREC dataset. Each bar is how many times faster than one thread of the same machine, and all the bars are on one scale.</figcaption></figure>`}const yT={name:"thesis-results",stills:{"graph-matching-runs":()=>Ld(jd)},apps:{"graph-matching-runs":t=>{t.firstChild||(t.innerHTML=Ld(jd))}}},Ce=[{id:"torrid-nights",name:"torrid nights",variable:"tn",atLeast:!0,threshold:25},{id:"tropical-nights",name:"tropical nights",variable:"tn",atLeast:!0,threshold:20},{id:"hot-days",name:"hot days",variable:"tx",atLeast:!0,threshold:30},{id:"torrid-days",name:"torrid days",variable:"tx",atLeast:!0,threshold:35},{id:"frost-days",name:"frost days",variable:"tn",atLeast:!1,threshold:0},{id:"rainy-days",name:"rainy days",variable:"pp",atLeast:!0,threshold:1},{id:"heavy-rain",name:"days of heavy rain",variable:"pp",atLeast:!0,threshold:20},{id:"downpours",name:"days with a downpour",variable:"pi",atLeast:!0,threshold:10}],[Dr]=Ce,ji={variable:Dr.variable,atLeast:Dr.atLeast,threshold:Dr.threshold,months:[0,1,2,3,4,5,6,7,8,9,10,11]};function bT(t,e){const n=t.map(({value:f})=>f),s=Math.floor(Math.min(...n,...(e.spans??[]).map(({value:f})=>f))),a=Math.ceil(Math.max(...n,s+1)),o=Mm(t.map(({year:f})=>f),s,a),{x:r,y:i,slot:l}=o,c=f=>r(f)+l/2,h=[];for(const f of t){const p=h[h.length-1];p&&p[p.length-1]?.year===f.year-1?p.push(f):h.push([f])}const d=h.map(f=>`<polyline class="line" points="${f.map(({year:p,value:g})=>`${A(c(p))},${A(i(g))}`).join(" ")}"/>`).join(""),u=t.map(({year:f,value:p,title:g,partial:w})=>`<circle class="dot${w?" partial":""}" cx="${A(c(f))}" cy="${A(i(p))}" r="3.5"><title>${g}</title></circle>`).join(""),m=o.levels(e.spans??[]);return o.wrap(e.label,`${d}${u}${m}`)}function vT(t,{threshold:e,atLeast:n},s){if(!t)return 0;const[a=0,...o]=t;return o.reduce((r,i,l)=>a+l*s>=e-1e-9===n?r+i:r,0)}const Je={tn:{code:1002,unit:"°C",name:"daily minimum",summary:"mean",bin:.5,range:[-30,35]},tx:{code:1001,unit:"°C",name:"daily maximum",summary:"mean",bin:.5,range:[-25,50]},pp:{code:1300,unit:"mm",name:"daily rain",summary:"sum",bin:.5,range:[0,250]},pi:{code:1303,unit:"mm/h",name:"most rain in one hour",summary:"max",bin:.5,range:[0,100]}},kT=.95,$T=(t,e)=>new Date(Date.UTC(t,e+1,0)).getUTCDate(),Tt=t=>t.reduce((e,n)=>e+n,0);function xT(t,e){return t.length===0?null:e==="sum"?Tt(t.map(({figure:n})=>n)):e==="max"?Math.max(...t.map(({figure:n})=>n)):Tt(t.map(({figure:n,weight:s})=>n*s))/Tt(t.map(({weight:n})=>n))}function vl(t,e){const n=Je[e.variable];return Object.entries(t.years).flatMap(([s,a])=>{const o=a[e.variable];if(!o)return[];const r=Number(s),i=o.months.map(g=>({days:vT(g,e,n.bin),measured:Tt(g?.slice(1)??[])})),l=g=>e.months.includes(g),c=Tt(i.filter((g,w)=>l(w)).map(g=>g.measured)),h=Tt(e.months.map(g=>$T(r,g))),d=Tt(i.filter((g,w)=>l(w)).map(g=>g.days)),u=o.summaries.flatMap((g,w)=>l(w)&&g!==null?[{figure:g,weight:i[w]?.measured??0}]:[]),m=xT(u,n.summary),f=t.soFar?.year===r,p=!f&&c/h>=kT;return[{year:r,days:d,elsewhere:Tt(i.map(g=>g.days))-d,measured:c,expected:h,whole:p,summary:m,months:i,...f&&{through:t.soFar.through}}]}).sort((s,a)=>s.year-a.year)}const Pd=["January","February","March","April","May","June","July","August","September","October","November","December"];function Li(t){const{name:e,unit:n}=Je[t.variable],s=t.variable==="pi"?"":"a ",a=t.atLeast?`of ${t.threshold} ${n} or more`:`below ${t.threshold} ${n}`,o=Pd[t.months[0]??0],r=Pd[t.months[t.months.length-1]??11],i=t.months.length===12?"whole year":`${o} to ${r}`;return`days with ${s}${e} ${a}, ${i}`}function op(t,e){const n=Object.values(t.years).flatMap(a=>a[e.variable]?[a[e.variable].record]:[]);return n.length===0?null:n.map(([a,o,r,i])=>e.atLeast?{value:a,date:o}:{value:r,date:i}).reduce((a,o)=>(e.atLeast?o.value>a.value:o.value<a.value)?o:a)}const rp=["January","February","March","April","May","June","July","August","September","October","November","December"],TT=.55;function ST(t,e,{days:n,measured:s}){const a=`${rp[e]} ${t}`;if(s===0)return`<td class="none" title="${a}: not measured"></td>`;const o=Math.round(n/s*1e3)/1e3;return`<td${o>=TT?' class="deep"':""} style="--v:${o}" title="${a}: ${n} of ${s} days">${n||""}</td>`}function MT(t,e){const n=`<tr><th></th>${rp.map(a=>`<th scope="col">${a.slice(0,3)}</th>`).join("")}</tr>`,s=[...t].reverse().map(({year:a,months:o})=>`<tr><th scope="row">${a}</th>${o.map((r,i)=>ST(a,i,r)).join("")}</tr>`);return`<table class="heat calendar${e?" warm":""}"><thead>${n}</thead><tbody>${s.join("")}</tbody></table>`}const Fd=t=>t.reduce((e,n)=>e+n,0)/t.length;function Bd(t){const e=t.flatMap(({summary:n})=>n===null?[]:[n]);return{from:t[0]?.year??0,to:t[t.length-1]?.year??0,years:t.length,days:Fd(t.map(({days:n})=>n)),summary:e.length?Fd(e):null}}function ip(t){const e=t.filter(s=>s.whole);if(e.length<4)return null;const n=Math.floor(e.length/2);return[Bd(e.slice(0,n)),Bd(e.slice(n))]}const AT={mean:"The mean",sum:"The total",max:"The highest"},hs=t=>String(Math.round(t*10)/10),ET=t=>`${t>0?"+":t<0?"−":""}${hs(Math.abs(t))}`,OT=t=>`${gt(t)} ${t.slice(0,4)}`;function IT(t,e){const{unit:n,name:s}=Je[e.variable],{value:a,date:o}=op(t,e);return`<p class="record">The ${e.atLeast?"highest":"lowest"} ${s} on record here: ${a} ${n} on ${OT(o)}, whatever months are chosen.</p>`}function lp(t,e){const n=Je[e.variable],s=`<figcaption><strong>${t.name}</strong> · ${t.altitude} m, ${t.setting} · ${Li(e)}</figcaption>`,a=vl(t,e);if(a.length===0)return`<figure class="weather">${s}<p>This station has no ${n.name} on record.</p></figure>`;const o=ip(a),r=({from:f,to:p})=>`${f}–${p}`,i=o?'<div class="figures">'+o.map(f=>`<div><strong>${hs(f.days)}</strong>days a year, ${r(f)}</div>`).join("")+`<div><strong>${ET(o[1].days-o[0].days)}</strong>days a year, from one half to the other</div></div>`:"",l=a.map(({year:f,days:p,elsewhere:g,measured:w,expected:b,whole:v,through:k})=>{const x=g>0?`, and ${g} more outside the months chosen`:"";if(k)return{year:f,value:p,running:!0,title:`${f} so far, to ${gt(k)}: ${p} days${x}`};const T=v?"":`, with only ${w} of ${b} days measured`;return{year:f,value:p,partial:!v,title:`${f}: ${p} days${T}${x}`}}),c=(o??[]).map(f=>({from:f.from,to:f.to,value:f.days,label:`${hs(f.days)} a year`})),h=a.flatMap(({year:f,summary:p,whole:g})=>p===null||!g?[]:[{year:f,value:p,title:`${f}: ${hs(p)} ${n.unit}`}]),d=(o??[]).flatMap(f=>f.summary===null?[]:[{from:f.from,to:f.to,value:f.summary,label:`${hs(f.summary)} ${n.unit}`}]),u=`${AT[n.summary]} ${n.name} of each year, ${n.unit}`,m=(n.summary==="mean"?bT:mi)(h,{label:u,spans:d});return`<figure class="weather">${s}${i}<h4>Days a year</h4>${mi(l,{label:`Days a year: ${Li(e)}`,spans:c})}<h4>When in the year they fell</h4>${MT(a,e.atLeast&&n.unit==="°C")}<h4>${u}, in the months chosen</h4>${m}`+IT(t,e)+"</figure>"}const cs=[{code:"baic0008",name:"Barcelona - Observatori Fabra, since 1950",municipality:"Barcelona",altitude:412,setting:"wooded hill above the city"},{code:"baic0007",name:"Aeroport del Prat, since 1950",municipality:"El Prat de Llobregat",altitude:3,setting:"airport by the sea"},{code:"baic0019",name:"Granollers, since 1950",municipality:"Granollers",altitude:202,setting:"inland town of the Vallès"},{code:"baic0009",name:"Girona, since 1950",municipality:"Girona",altitude:72,setting:"inland city"},{code:"baic0012",name:"Lleida, since 1950",municipality:"Lleida",altitude:192,setting:"city of the inland plain"},{code:"baic0005",name:"Observatori de l'Ebre, since 1950",municipality:"Roquetes",altitude:49,setting:"observatory in the lower Ebre valley"}],tt=[{code:"WU",name:"Badalona - Museu",municipality:"Badalona",altitude:42,setting:"urban, by the sea"},{code:"X4",name:"Barcelona - el Raval",municipality:"Barcelona",altitude:33,setting:"dense city, on a roof"},{code:"X8",name:"Barcelona - Zona Universitària",municipality:"Barcelona",altitude:82,setting:"city edge"},{code:"D5",name:"Barcelona - Observatori Fabra",municipality:"Barcelona",altitude:410,setting:"wooded hill above the city"},{code:"UP",name:"Cabrils",municipality:"Cabrils",altitude:81,setting:"coastal slope, half rural"},{code:"XF",name:"Sabadell - Parc Agrari",municipality:"Sabadell",altitude:259,setting:"farmland beside a city"},{code:"XJ",name:"Girona",municipality:"Girona",altitude:72,setting:"market gardens by the city"},{code:"XE",name:"Tarragona - Complex Educatiu",municipality:"Tarragona",altitude:6,setting:"coast"},{code:"VK",name:"Raimat",municipality:"Lleida",altitude:286,setting:"inland plain, vineyards"}],nt=[{label:"Automatic stations",directory:"/data/weather",running:!0,every:{name:"all",label:"every station"},stations:tt},{label:"Long series, since 1950",directory:"/data/climate-series",running:!1,every:{name:"all-series",label:"every long series"},stations:cs}];function kl(t){const e=nt.find(s=>s.every.name===t);if(e)return{group:e,codes:e.stations.map(({code:s})=>s)};const n=nt.find(s=>s.stations.some(({code:a})=>a===t));return n&&{group:n,codes:[t]}}const Wr=[["whole year",[0,1,2,3,4,5,6,7,8,9,10,11]],["June to August",[5,6,7]],["May to October",[4,5,6,7,8,9]],["December to February",[0,1,11]]],CT={tn:[-10,30],tx:[0,45],pp:[.5,100],pi:[.5,60]};function NT(t){const e=nt[0],n=new Map,s=new Map,a=new Map,o=T=>{const $=s.get(T)??(T.running?Xi(`${T.directory}/running.json`):Promise.resolve(null));return s.set(T,$),$},r=T=>{const $=a.get(T)??Zi(T===e?t:y("div"),`${T.directory}/index.json`,T.running?`${T.directory}/running.json`:void 0);return a.set(T,$),$};let i=r(e);const l=y("div");l.append(...t.querySelectorAll("figure"));let c=null,h=ji,d=!1;const u=(T,$)=>y("option",{value:T},$),m=y("select",{onchange:()=>{k(m.value)}},...nt.map(T=>y("optgroup",{label:T.label},...T.stations.map(({code:$,name:E})=>u($,E))))),f=y("select",{onchange:()=>{const T=Ce.find(({id:$})=>$===f.value);T&&v({variable:T.variable,atLeast:T.atLeast,threshold:T.threshold})}},...Ce.map(({id:T,name:$})=>u(T,$))),p=y("select",{onchange:()=>v({months:Wr[Number(p.value)]?.[1]??ji.months})},...Wr.map(([T],$)=>u($,T))),g=y("output"),w=y("input",{type:"range",step:.5,oninput:()=>v({threshold:Number(w.value)})});function b(){const[T,$]=CT[h.variable];w.min=String(T),w.max=String($),w.value=String(h.threshold),g.textContent=`${h.atLeast?"":"below "}${h.threshold} ${Je[h.variable].unit}${h.atLeast?" or more":""}`,c&&(l.innerHTML=lp(c,h))}function v(T){h={...h,...T},b()}async function k(T){const $=kl(T)?.group??e,E=n.get(T)??fetch(`${$.directory}/${T}.json`).then(I=>I.json());n.set(T,E);try{const[I,P]=await Promise.all([E,o($)]);if(d||m.value!==T)return;c=wt(I,P,`${T}.json`);const N=r($);N!==i&&i.replaceWith(N),i=N,b()}catch{n.delete(T),l.replaceChildren(y("p",{},"The measurements for this station did not arrive. The rest of the page does not depend on them."))}}t.addEventListener(Qt,T=>{const{station:$,kind:E,threshold:I,months:P}=T.detail,N=Ce.find(({id:C})=>C===E);if(!N)return;const M=String(P).split(",").map(Number);f.value=N.id;const F=Wr.findIndex(([,C])=>C.join(",")===M.join(","));F>=0&&(p.value=String(F)),h={variable:N.variable,atLeast:N.atLeast,threshold:Number(I),months:M},m.value=String($),k(m.value)});const x=y("div",{class:"dials"},y("label",{},"Station",m),y("label",{},"Counting",f),y("label",{},"Threshold: ",g,w),y("label",{},"Months",p));return t.replaceChildren(x,l,i),k(m.value),()=>{d=!0}}const jT=-99,Rd=t=>(t??"").trim().padStart(2,"0");function LT(t){const e=t.split(/\r?\n/),n=e.findIndex(h=>h.startsWith("ANY	"));if(n<0)throw new Error("the answer is not a series of the Meteocat: it names no columns");const s=(e[n]??"").trim().split("	"),a=h=>s.indexOf(h),[o,r,i]=[a("PPT"),a("TX"),a("TN")];if(o<0||r<0||i<0)throw new Error(`the series has no ${["PPT","TX","TN"].filter(h=>a(h)<0).join(", ")}`);const l=(h,d)=>{const u=Number(h[d]);return Number.isFinite(u)&&u>jT?u:null},c=[];for(const h of e.slice(n+1)){if(h.trim()==="")continue;const d=h.trim().split("	"),u=`${d[0]}-${Rd(d[1])}-${Rd(d[2])}`,m=c.at(-1)?.date??"";if(u===m)throw new Error(`the series has ${u} twice`);if(u<m)throw new Error(`the series is out of order: ${u} comes after ${m}`);c.push({date:u,pp:l(d,o),tx:l(d,r),tn:l(d,i)})}return c}function PT(t,e,[n,s]){if(t.length===0)return null;const a=Math.round((s-n)/e),o=new Map;for(const c of t){const h=Math.min(a-1,Math.max(0,Math.floor((c-n)/e+1e-9)));o.set(h,(o.get(h)??0)+1)}const r=Math.min(...o.keys()),i=Math.max(...o.keys());return[Math.round((n+r*e)*1e3)/1e3,...Array.from({length:i-r+1},(c,h)=>o.get(r+h)??0)]}const FT=(t,e)=>Math.round(t*10**e)/10**e;function BT(t,e){if(t.length===0)return null;if(e==="max")return Math.max(...t);const n=t.reduce((s,a)=>s+a,0);return FT(e==="sum"?n:n/t.length,2)}function hp(t,e){const n=Array.from({length:12},(o,r)=>t.filter(({date:i})=>Number(i.slice(5,7))===r+1).map(({value:i})=>i)),s=t.reduce((o,r)=>r.value>o.value?r:o),a=t.reduce((o,r)=>r.value<o.value?r:o);return{months:n.map(o=>PT(o,e.bin,e.range)),summaries:n.map(o=>BT(o,e.summary)),record:[s.value,s.date,a.value,a.date]}}const RT="https://static-m.meteo.cat/content/climatologia/series-climatiques",DT=["tn","tx","pp"],Dd=t=>(Date.UTC(t+1,0,1)-Date.UTC(t,0,1))/864e5;function WT(t,e,n){const s=e.filter(({date:a})=>a.startsWith(`${n}-`));if(s.length===0)throw new Error(`${t} does not reach ${n} yet`);if(s.length!==Dd(n))throw new Error(`${t} has ${s.length} days of ${n}, not ${Dd(n)}`);return Object.fromEntries(DT.flatMap(a=>{const o=s.flatMap(({date:r,[a]:i})=>i===null?[]:[{date:r,value:i}]);return o.length>0?[[a,hp(o,Je[a])]]:[]}))}const HT={name:"climate-series",directory:"public/data/climate-series",firstYear:1950,answers:"text",files:cs.map(t=>`${t.code}.json`),about:{measures:"daily minimum and maximum temperature and daily rain, checked and homogenised",network:"CADTEP, the Meteocat's long series since 1950",attribution:"Servei Meteorològic de Catalunya, CADTEP (Prohom and others, 2023).",dataset:"https://www.meteo.cat/wpweb/climatologia/dades-i-productes-climatics/series-climatiques-des-de-1950/",stations:cs},requestsFor(){return cs.map(t=>`${RT}/${t.code}d.txt`)},withYear(t,e,n){return Object.fromEntries(cs.map((s,a)=>{const o=`${s.code}.json`,r=LT(String(n[a]));return[o,{...s,years:{...t[o]?.years,[e]:WT(s.name,r,e)}}]}))}},Wd=nt.flatMap(t=>[...t.stations.map(({code:e})=>e),t.every.name]),Hd=t=>`${t.slice(0,-1).join(", ")} or ${t.at(-1)}`,Hr=t=>typeof t=="number"?t:typeof t=="string"&&t.trim()!==""?Number(t):Number.NaN;function qT(t){const e=String(t.station??Wd[0]),n=kl(e);if(!n)return{refused:`station: ${e} is not one of ${Hd(Wd)}`};const s=String(t.kind??Ce[0]?.id),a=Ce.find(({id:h})=>h===s);if(!a)return{refused:`kind: ${s} is not one of ${Hd(Ce.map(({id:h})=>h))}`};const o=t.threshold===void 0?a.threshold:Hr(t.threshold);if(!Number.isFinite(o))return{refused:`threshold: ${String(t.threshold)} is not a number`};const r=Array.isArray(t.months)?t.months:t.months===void 0?Array.from({length:12},(h,d)=>d+1):[t.months],i=r.find(h=>!Number.isInteger(h)||h<1||h>12);if(i!==void 0)return{refused:`months: ${String(i)} is not a month from 1 to 12`};const l=t.from===void 0?void 0:Hr(t.from);if(l!==void 0&&!Number.isInteger(l))return{refused:`from: ${String(t.from)} is not a year`};const c=t.to===void 0?void 0:Hr(t.to);return c!==void 0&&!Number.isInteger(c)?{refused:`to: ${String(t.to)} is not a year`}:{codes:n.codes,group:n.group,kind:s,question:{variable:a.variable,atLeast:a.atLeast,threshold:o,months:[...new Set(r)].sort((h,d)=>h-d).map(h=>h-1)},...l!==void 0&&{from:l},...c!==void 0&&{to:c}}}const qd="weather",Ia=t=>Math.round(t*10)/10,zT=t=>t.reduce((e,n)=>e+n,0)/t.length,GT=(t,e)=>e.running?t(`${e.directory}/running.json`).then(n=>Nt(()=>n,""),()=>null):Promise.resolve(null);async function _T(t,e,n,s){return(await Promise.allSettled(t.map(o=>n(`${e.directory}/${o}.json`).then(r=>wt(JSON.parse(r),s,`${o}.json`))))).flatMap(o=>o.status==="fulfilled"?[o.value]:[])}function zd(t,e,n=-1/0,s=1/0){const a=vl(t,e),o=ip(a),r=a.filter(l=>l.whole),i=op(t,e);return{station:{code:t.code,name:t.name,municipality:t.municipality,altitudeMetres:t.altitude,setting:t.setting},years:a.filter(({year:l})=>l>=n&&l<=s).map(({year:l,days:c,whole:h,measured:d,expected:u,through:m})=>({year:l,days:c,whole:h,measuredDays:d,expectedDays:u,...m&&{soFarThrough:m}})),halves:o?.map(l=>({from:l.from,to:l.to,years:l.years,daysPerYear:Ia(l.days)}))??null,...o&&{changeDaysPerYear:Ia(o[1].days-o[0].days)},daysPerYearRecently:o?Ia(o[1].days):r.length?Ia(zT(r.map(({days:l})=>l))):null,...i&&{[e.atLeast?"highestOnRecord":"lowestOnRecord"]:{value:i.value,unit:Je[e.variable].unit,date:i.date}}}}function UT(t,e,n){const[s,a]=t.halves??[],o=s&&a?`: ${s.daysPerYear} a year ${s.from}–${s.to}, ${a.daysPerYear} a year ${a.from}–${a.to} (${t.changeDaysPerYear>=0?"+":""}${t.changeDaysPerYear})`:": too few whole years to halve the record",r=n&&t.years.find(({year:i})=>i===n.year);return`${t.station.name}, ${e}${o}.${r?` ${n.year} so far, to ${gt(n.through)}: ${r.days}.`:""}`}const YT={name:"hot-nights",description:`Days of a kind counted year by year at ${tt.length} automatic weather stations of the Meteocat in Catalonia, from 1988, or in ${nt[1]?.stations.length} of its long series, checked and homogenised by its climatologists, from 1950: torrid nights (the daily minimum at 25 °C or more), tropical nights (20 °C or more), hot and torrid days, frost, rain. For a station or a series: every year's count, whether it was measured whole, the year still running so far where it is kept, the two halves of the record compared, and its most extreme day; for all, or all-series: them side by side.`,inputSchema:{type:"object",properties:{station:{type:"string",enum:nt.flatMap(t=>[...t.stations.map(({code:e})=>e),t.every.name]),default:tt[0]?.code,description:nt.map(t=>`${t.stations.map(({code:e,name:n})=>`${e} ${n}`).join("; ")}; or ${t.every.name}, ${t.every.label}`).join(". ")},kind:{type:"string",enum:Ce.map(({id:t})=>t),default:Ce[0]?.id,description:Ce.map(({id:t,name:e,atLeast:n,threshold:s,variable:a})=>`${t}: ${e}, ${Je[a].name} ${n?"at least":"below"} ${s} ${Je[a].unit}`).join("; ")},threshold:{type:"number",description:"moves the kind's threshold, in its unit: °C, mm or mm/h"},months:{type:"array",items:{type:"integer",minimum:1,maximum:12},description:"the months to count in, January being 1; every month when left out"},from:{type:"integer",description:"the first year to list; the halves are always of the whole record"},to:{type:"integer",description:"the last year to list"}},required:[],additionalProperties:!1},readOnly:!0,shows:!0,async answer(t,{site:e,read:n}){const s=qT(t);if("refused"in s)return s;const{codes:a,group:o,question:r,kind:i,from:l,to:c}=s,h=JSON.parse(await n(`${o.directory}/index.json`)),d=await GT(n,o),u=await _T(a,o,n,d);if(u.length===0)return{refused:"the measurements did not arrive; ask again"};const m=Li(r),f=yo(e,qd)?.route,p={source:h.attribution,refreshed:d&&u.some(b=>b.soFar)?d.refreshed:h.refreshed,...f!==void 0&&{route:f}};if(a.length===1){const[b]=u,v=zd(b,r,l,c);return{summary:UT(v,m,b.soFar),data:{question:m,...v},...p,show:{app:qd,values:{station:b.code,kind:i,threshold:r.threshold,months:r.months.join(",")}}}}const g=u.map(b=>zd(b,r,l,c)).sort((b,v)=>(v.daysPerYearRecently??-1)-(b.daysPerYearRecently??-1)),w=g.map(({station:b,daysPerYearRecently:v})=>`${b.name}, ${v??"no whole year"}${v===null?"":" a year"}`).join("; ");return{summary:`Most ${m}, in the second half of each record: ${w}.`,data:{question:m,stations:g.map(({station:b,...v})=>({code:b.code,name:b.name,...v}))},...p}}},cp={kind:"choice",choices:nt.flatMap(t=>[...t.stations.map(e=>({value:e.code,label:e.name})),{value:t.every.name,label:t.every.label}])};function dp(t,e){const n=kl(e);if(!n)throw new Error(`station: there is no station ${e}`);const{group:s,codes:a}=n,o=`${s.directory}/running.json`,r=s.running?al(t,o):null,i=r===null?null:Nt(()=>r,o),l=a.map(d=>wt(JSON.parse(t(`${s.directory}/${d}.json`)),i,`${d}.json`)),c=JSON.parse(t(`${s.directory}/index.json`)),h=i&&i.refreshed>c.refreshed?i.refreshed:c.refreshed;return{stations:l,every:s.every.name===e,credit:{said:c.attribution,refreshed:h}}}function JT(t){const e=t.split(/[\s,]+/).filter(Boolean).map(Number),n=e.find(s=>!Number.isInteger(s)||s<1||s>12);if(n!==void 0)throw new Error(`months: ${n} is not a month: January is 1, December 12`);return e.length>0?e.map(s=>s-1):Array.from({length:12},(s,a)=>a)}const KT={name:"weather-days",title:"Days of a kind",role:"source",shelf:"Weather",summary:"How many days of a kind each year at a weather station, or in one of the long series: torrid or tropical nights, hot days, frost, rain — the threshold moved if asked.",words:["temperature","climate","heat","heatwave"],inputs:[{name:"station",label:"station",type:"text",initial:tt[0]?.code??"WU",editor:cp},{name:"kind",label:"kind",type:"text",initial:Ce[0]?.id??"torrid-nights",editor:{kind:"choice",choices:Ce.map(t=>({value:t.id,label:t.name}))}},{name:"threshold",label:"threshold",type:"number",optional:!0,editor:{kind:"number",min:-20,max:60,step:.5},hint:"moves the kind's own: °C, mm or mm/h"},{name:"months",label:"months",type:"text",optional:!0,hint:"the months to count in, January being 1, as: 6 7 8; every month when left empty"}],outputs:[{name:"table",label:"table",type:"table"}],run:(t,{read:e})=>{const n=Ce.find(u=>u.id===t.kind);if(!n)throw new Error(`kind: there is no kind ${String(t.kind)}: there are ${Ce.map(u=>u.id).join(", ")}`);const s=t.threshold===void 0?n.threshold:Number(t.threshold),a={variable:n.variable,atLeast:n.atLeast,threshold:s,months:JT(String(t.months??""))},o=String(t.station),{stations:r,every:i,credit:l}=dp(e,o),c=r.flatMap(u=>vl(u,a).map(m=>({...i&&{station:u.code},year:m.year,days:m.days,measured:m.measured,whole:m.whole?"yes":"no"}))),h=Je[n.variable];return{outputs:{table:{columns:[...i?[{name:"station",kind:"text",key:!0}]:[],{name:"year",kind:"number",key:!0},{name:"days",kind:"number",about:`${n.name}: the ${h.name} ${n.atLeast?"at least":"below"} ${s} ${h.unit}`},{name:"measured",kind:"number",about:"the days measured in the months asked"},{name:"whole",kind:"text",about:"yes when nearly every day was measured, and the year is over"}],rows:c,credits:[l]}},said:`${n.name}: ${h.name} ${n.atLeast?"≥":"<"} ${s} ${h.unit}`}}},VT=.95,XT=(t,e)=>new Date(Date.UTC(t,e+1,0)).getUTCDate(),Gd=t=>(t??[0]).slice(1).reduce((e,n)=>e+n,0),ZT={name:"weather-months",title:"Weather by month",role:"source",shelf:"Weather",summary:"A weather station of the Meteocat, or one of its long series, month by month: the mean daily minimum and maximum, the rain, and the most rain in an hour.",words:["temperature","climate"],inputs:[{name:"station",label:"station",type:"text",initial:tt[0]?.code??"WU",editor:cp}],outputs:[{name:"table",label:"table",type:"table"}],run:(t,{read:e})=>{const n=String(t.station),{stations:s,every:a,credit:o}=dp(e,n),r=s.flatMap(l=>Object.entries(l.years).flatMap(([c,h])=>Array.from({length:12},(d,u)=>{const[m,f,p,g]=[h.tn?.summaries[u]??null,h.tx?.summaries[u]??null,h.pp?.summaries[u]??null,h.pi?.summaries[u]??null];if(m===null&&f===null&&p===null)return null;const w=Math.max(Gd(h.tn?.months[u]),Gd(h.tx?.months[u])),b=l.soFar?.year===Number(c);return{...a&&{station:l.code},year:Number(c),month:u+1,season:Es(u+1),tn:m,tx:f,rain:p,downpour:g,days:w,whole:!b&&w>=VT*XT(Number(c),u)?"yes":"no"}}).filter(d=>d!==null)));return{outputs:{table:{columns:[...a?[{name:"station",kind:"text",key:!0}]:[],{name:"year",kind:"number",key:!0},{name:"month",kind:"number",key:!0},{name:"season",kind:"text",key:!0,about:"winter is December to February, as meteorologists count it",order:As},{name:"tn",kind:"number",unit:"°C",about:"the mean daily minimum"},{name:"tx",kind:"number",unit:"°C",about:"the mean daily maximum"},{name:"rain",kind:"number",unit:"mm",about:"the month's rain"},{name:"downpour",kind:"number",unit:"mm/h",about:"the most rain in one hour, which the long series do not have"},{name:"days",kind:"number",about:"the days measured"},{name:"whole",kind:"text",about:"yes when nearly every day was measured, and the month is over"}],rows:r,credits:[o]}}}}},QT={name:"weather-stations",title:"Weather stations",role:"source",shelf:"Weather",summary:"The weather stations themselves, and the long series: their code, name, town, height above the sea, what is around them, and which kind of record each is.",inputs:[],outputs:[{name:"table",label:"table",type:"table"}],run:()=>({outputs:{table:{columns:[{name:"station",kind:"text",key:!0},{name:"name",kind:"text"},{name:"municipality",kind:"text"},{name:"altitude",kind:"number",unit:"m"},{name:"setting",kind:"text"},{name:"record",kind:"text",about:"an automatic station of the network, or one of the Meteocat's long series, checked and homogenised since 1950"}],rows:nt.flatMap(e=>e.stations.map(n=>({station:n.code,name:n.name,municipality:n.municipality,altitude:n.altitude,setting:n.setting,record:e.label})))}}})},eS=[ZT,KT,QT],_d="7bvh-jvq2",up=5e4,mp=Object.entries(Je),tS="No representatiu",nS=["Representatiu",""];function Ud(t,e){if(!Array.isArray(t))throw new Error("the portal did not answer with rows");if(t.length>=up)throw new Error("the answer was cut short at the limit");const n=t;if(n.length===0)throw new Error("the portal has no days of it yet");if(e&&!n.some(o=>o.data_lectura?.slice(5,7)==="12"))throw new Error("the year does not reach December yet");const s=new Map,a=new Set;for(const o of n){const r=o.estat??"";if(r===tS)continue;if(!nS.includes(r))throw new Error(`the network marks days as "${r}", which nobody has decided how to read`);const i=o.data_lectura?.slice(0,10)??"",l=`${o.codi_estacio}/${o.codi_variable}`;if(a.has(`${l}/${i}`))throw new Error(`${l} has ${i} twice`);a.add(`${l}/${i}`);const c=Number(o.valor);Number.isFinite(c)&&s.set(l,[...s.get(l)??[],{date:i,value:c}])}return s}function Yd(t,e,n){return Object.fromEntries(tt.map(s=>{const a=`${s.code}.json`,o=mp.flatMap(([l,c])=>{const h=n.get(`${s.code}/${c.code}`);return h?[[l,hp(h,c)]]:[]}),r=Object.fromEntries(o),i={...t[a]?.years,...o.length?{[e]:r}:{}};return[a,{...s,years:i}]}))}const sS={name:"weather",directory:"public/data/weather",firstYear:1988,files:tt.map(t=>`${t.code}.json`),about:{measures:"daily minimum and maximum temperature, daily rain, most rain in one hour",network:"Xarxa d'Estacions Meteorològiques Automàtiques (XEMA)",attribution:"Servei Meteorològic de Catalunya (XEMA). Dades obertes de la Generalitat de Catalunya.",dataset:`https://analisi.transparenciacatalunya.cat/d/${_d}`,stations:tt},requestsFor(t){const e=tt.map(s=>`'${s.code}'`).join(","),n=mp.map(([,s])=>s.code).join(",");return[Em(_d,{select:"codi_estacio,codi_variable,data_lectura,valor,estat",where:`codi_estacio in (${e}) and codi_variable in (${n}) and data_lectura between '${t}-01-01T00:00:00' and '${t}-12-31T23:59:59'`,limit:up})]},withYear(t,e,n){return Yd(t,e,Ud(n[0],!0))},soFar(t,e){const n=Ud(e[0],!1),s=[...n.values()].flat().reduce((a,{date:o})=>o>a?o:a,"");return{files:Yd({},t,n),through:s}}},aS=t=>{const e=`${tt[0]?.code}.json`,n=Nt(t,"/data/weather/running.json"),s=wt(JSON.parse(t(`/data/weather/${e}`)),n,e),a=JSON.parse(t("/data/weather/index.json"));return lp(s,ji)+go(a,n)},oS={name:"weather",apps:{weather:NT},stills:{weather:aS},sources:[sS,HT],tools:[YT],nodes:eS},Pi=new gm,qr="header-world",Ha={saved(){try{const t=localStorage.getItem(qr);if(!t)return null;const e=JSON.parse(t);return[e.seed,e.levels,e.roughness,e.share].every(s=>typeof s=="number"&&Number.isFinite(s))?e:null}catch{return null}},remember(t){try{localStorage.setItem(qr,JSON.stringify(t))}catch{}},forget(){try{localStorage.removeItem(qr)}catch{}}};function fp(t,e,n){const s=t.mesh.faces[n*3]??0,a=t.mesh.faces[n*3+1]??0,o=t.mesh.faces[n*3+2]??0;return((e[s]??0)+(e[a]??0)+(e[o]??0))/3}function rS(t,e){return fp(t,t.mesh.radii,e)}const iS=[24,92,168],lS=[62,176,206],hS=[214,196,138],Jd=[190,158,84],zr=[70,138,66],cS=[74,104,76],dS=[136,128,116],Kd=[238,243,247];function Kt(t,e,n){const s=Math.min(1,Math.max(0,n));return[t[0]+(e[0]-t[0])*s,t[1]+(e[1]-t[1])*s,t[2]+(e[2]-t[2])*s]}function uS(t){return t>.78?Jd:t>.62?Kt(zr,Jd,(t-.62)/.16):t>.3?zr:Kt(cS,zr,(t-.12)*5.5)}const pp=t=>{const e=new Uint8ClampedArray(t.mesh.faceCount*3),n=t.mesh.radii.reduce((a,o)=>Math.max(a,o),-1/0),s=Math.max(1e-6,n-t.seaRadius);for(let a=0;a<t.mesh.faceCount;a+=1){const o=(rS(t,a)-t.seaRadius)/s,r=fp(t,t.temperature,a);let i;o<=.002?(i=Kt(lS,iS,.55),r<.16&&(i=Kt(i,Kd,(.16-r)*6))):(i=Kt(hS,uS(r),Math.min(1,o*9)),i=Kt(i,dS,Math.max(0,o-.55)*2.2),r<.26&&(i=Kt(i,Kd,(.26-r)*4))),e[a*3]=i[0],e[a*3+1]=i[1],e[a*3+2]=i[2]}return{...t,faceColour:e}};function gp(t,e){const n=new Float32Array(t.length*3),s=new Float32Array(t.length),a=new Float32Array(t.length);t.forEach((r,i)=>{n[i*3]=r.direction[0],n[i*3+1]=r.direction[1],n[i*3+2]=r.direction[2],s[i]=r.radius,a[i]=r.surface});const o=new Uint32Array(e.length*3);return e.forEach(([r,i,l],c)=>{o[c*3]=r,o[c*3+1]=i,o[c*3+2]=l}),{directions:n,radii:s,surface:a,faces:o,faceCount:e.length,vertexCount:t.length}}const mS=(t,e)=>(t+e)/2;function fS(t,e,n=mS){const s=Array.from({length:t.vertexCount},(i,l)=>({direction:[t.directions[l*3]??0,t.directions[l*3+1]??0,t.directions[l*3+2]??0],radius:t.radii[l]??1,surface:t.surface[l]??0})),a=new Map,o=(i,l)=>{const c=i<l?`${i}:${l}`:`${l}:${i}`,h=a.get(c);if(h!==void 0)return h;const d=s[i],u=s[l],[m,f,p]=d.direction,[g,w,b]=u.direction,v=Math.hypot(m*d.radius-g*u.radius,f*d.radius-w*u.radius,p*d.radius-b*u.radius),[k,x,T]=[(m+g)/2,(f+w)/2,(p+b)/2],$=Math.hypot(k,x,T)||1,E=n(d.surface,u.surface);s.push({direction:[k/$,x/$,T/$],radius:(d.radius+u.radius)/2+e(v),surface:E});const I=s.length-1;return a.set(c,I),I},r=[];for(let i=0;i<t.faceCount;i+=1){const l=t.faces[i*3],c=t.faces[i*3+1],h=t.faces[i*3+2],d=o(l,c),u=o(c,h),m=o(h,l);r.push([l,d,m],[c,u,d],[h,m,u],[d,u,m])}return gp(s,r)}function pS(t,e){return{...t,mesh:e,temperature:new Float32Array(e.vertexCount),faceColour:new Uint8ClampedArray(e.faceCount*3)}}const wp=(t=4,e=.28,n=.2)=>s=>{const a=Os(s.seed);let o=s.mesh;const r=Float32Array.from(o.surface,()=>a());o={...o,surface:r};for(let i=0;i<t;i+=1)o=fS(o,l=>l*e*(a()-.5),(l,c)=>{const h=.5+(a()-.5)*(l-c)*n;return Math.min(1,Math.max(0,l*(1-h)+c*h))});return pS(s,o)},yp=(t=.55)=>e=>{const n=Float32Array.from(e.mesh.radii).sort(),s=Math.min(n.length-1,Math.floor(n.length*t)),a=n[s]??1,o=Float32Array.from(e.mesh.radii,r=>Math.max(r,a));return{...e,mesh:{...e.mesh,radii:o},seaRadius:a}};function gS(t,e){return Math.abs(t.mesh.directions[e*3+1]??0)}const bp=({equator:t=1,pole:e=.05,peak:n=0}={})=>s=>{const a=new Float32Array(s.mesh.vertexCount),o=s.mesh.radii,r=o.reduce((c,h)=>Math.min(c,h),1/0),l=o.reduce((c,h)=>Math.max(c,h),-1/0)-r||1;for(let c=0;c<s.mesh.vertexCount;c+=1){const h=((o[c]??1)-r)/l,d=gS(s,c)**2.2;a[c]=t+(e-t)*d+(n-t)*h}return{...s,temperature:a}},We=(1+Math.sqrt(5))/2,wS=[[-1,We,0],[1,We,0],[-1,-We,0],[1,-We,0],[0,-1,We],[0,1,We],[0,-1,-We],[0,1,-We],[We,0,-1],[We,0,1],[-We,0,-1],[-We,0,1]],yS=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];function bS(){const t=wS.map(([e,n,s])=>{const a=Math.hypot(e,n,s);return{direction:[e/a,n/a,s/a],radius:1,surface:0}});return gp(t,yS.map(e=>[...e]))}function vS(t){const e=bS();return{seed:t,mesh:e,temperature:new Float32Array(e.vertexCount),faceColour:new Uint8ClampedArray(e.faceCount*3),seaRadius:0}}const kS=[wp(),yp(),bp(),pp];function $S(t,e=kS){return e.reduce((n,s)=>s(n),vS(t))}function vp(t){return $S(t.seed,[wp(t.levels,t.roughness),yp(t.share),bp(),pp])}const Vd=.3,xS=[-.5,.45,.74],TS=1.02;class $l{size;pixels;depth;view=new Float32Array(0);screen=new Float32Array(0);constructor(e,n=new Uint8ClampedArray(e*e*4)){if(n.length!==e*e*4)throw new Error(`SphereRaster: ${e}×${e} needs ${e*e*4} bytes, not ${n.length}`);this.size=e,this.pixels=n,this.depth=new Float32Array(e*e)}paint(e,n){const{size:s,pixels:a,depth:o}=this;a.fill(0),o.fill(-1/0);const[r,i,l]=SS(n.light??xS),c=n.tilt??-.38,h=Math.cos(c),d=Math.sin(c),u=Math.cos(n.rotation),m=Math.sin(n.rotation),{directions:f,radii:p,faces:g,faceCount:w,vertexCount:b}=e.mesh;let v=1;for(let $=0;$<b;$+=1){const E=p[$]??1;E>v&&(v=E)}const k=s/(2*v*TS);this.view.length<b*3&&(this.view=new Float32Array(b*3),this.screen=new Float32Array(b*3));const x=this.view,T=this.screen;for(let $=0;$<b;$+=1){const E=p[$]??1,I=(f[$*3]??0)*E,P=(f[$*3+1]??0)*E,N=(f[$*3+2]??0)*E,M=I*u-N*m,F=I*m+N*u,C=P*h+F*d,L=-P*d+F*h;x[$*3]=M,x[$*3+1]=C,x[$*3+2]=L,T[$*3]=s/2+M*k,T[$*3+1]=s/2-C*k,T[$*3+2]=L}for(let $=0;$<w;$+=1){const E=g[$*3]??0,I=g[$*3+1]??0,P=g[$*3+2]??0,N=T[E*3],M=T[E*3+1],F=T[E*3+2],C=T[I*3],L=T[I*3+1],D=T[I*3+2],H=T[P*3],q=T[P*3+1],_=T[P*3+2],ae=(C-N)*(q-M)-(L-M)*(H-N);if(ae>=0)continue;const $e=x[E*3],W=x[E*3+1],pe=x[E*3+2],xe=x[I*3]-$e,O=x[I*3+1]-W,B=x[I*3+2]-pe,U=x[P*3]-$e,re=x[P*3+1]-W,Y=x[P*3+2]-pe,ee=O*Y-B*re,ne=B*U-xe*Y,ie=xe*re-O*U,Se=Math.hypot(ee,ne,ie)||1,an=ee/Se*r+ne/Se*i+ie/Se*l,Pt=Vd+(1-Vd)*Math.max(0,an),To=(e.faceColour[$*3]??0)*Pt,So=(e.faceColour[$*3+1]??0)*Pt,js=(e.faceColour[$*3+2]??0)*Pt,Ls=Math.max(0,Math.floor(Math.min(N,C,H))),Ps=Math.min(s-1,Math.ceil(Math.max(N,C,H))),Fs=Math.max(0,Math.floor(Math.min(M,L,q))),Bs=Math.min(s-1,Math.ceil(Math.max(M,L,q)));for(let yt=Fs;yt<=Bs;yt+=1)for(let Ft=Ls;Ft<=Ps;Ft+=1){const on=Ft+.5,Pn=yt+.5,Rs=(C-N)*(Pn-M)-(L-M)*(on-N),rn=(H-C)*(Pn-L)-(q-L)*(on-C),ln=(N-H)*(Pn-q)-(M-q)*(on-H);if(Rs>0||rn>0||ln>0)continue;const Bt=rn/ae,Fn=ln/ae,R=F*Bt+D*Fn+_*(1-Bt-Fn),G=yt*s+Ft;R<=o[G]||(o[G]=R,a[G*4]=To,a[G*4+1]=So,a[G*4+2]=js,a[G*4+3]=255)}}return a}}function SS([t,e,n]){const s=Math.hypot(t,e,n)||1;return[t/s,e/s,n/s]}const MS=.2,AS=.36,ES=[{upTo:20,dark:4,bright:12},{upTo:70,dark:6,bright:14},{upTo:160,dark:2,bright:10},{upTo:198,dark:3,bright:11},{upTo:275,dark:1,bright:9},{upTo:330,dark:5,bright:13},{upTo:360,dark:4,bright:12}];function OS(t,e,n){const s=Math.max(t,e,n),a=Math.min(t,e,n),o=(s+a)/2/255;if((s===0?0:(s-a)/s)<MS)return o<.08?0:o<.5?8:o<.8?7:15;const i=s-a;let l;s===t?l=(e-n)/i*60:s===e?l=(2+(n-t)/i)*60:l=(4+(t-e)/i)*60,l<0&&(l+=360);const c=ES.find(({upTo:h})=>l<h)??{dark:4,bright:12};return o<.08?0:o>=AS?c.bright:c.dark}function IS(t,e){const n=(a,o)=>{const r=(o*e+a)*4;return(t[r+3]??0)===0?-1:OS(t[r]??0,t[r+1]??0,t[r+2]??0)},s=[];for(let a=0;a<e/2;a+=1){const o=[];for(let r=0;r<e;r+=1)o.push({top:n(r,a*2),bottom:n(r,a*2+1)});s.push(o)}return s}const ts=["#000000","#0000aa","#00aa00","#00aaaa","#aa0000","#aa00aa","#aa5500","#aaaaaa","#555555","#5555ff","#55ff55","#55ffff","#ff5555","#ff55ff","#ffff55","#ffffff"];function CS(t){const e=({top:n,bottom:s})=>n<0&&s<0?"<span> </span>":n<0?`<span style="color:${ts[s]}">▄</span>`:s<0?`<span style="color:${ts[n]}">▀</span>`:n===s?`<span style="color:${ts[n]}">█</span>`:`<span style="color:${ts[n]};background:${ts[s]}">▀</span>`;return t.map(n=>n.map(e).join("")).join(`
`)}const Fi={levels:4,roughness:.28,share:.55},ns=32;let Gr=null,Xd=null,_r=null;function Zd(t,e){const n=document.querySelector('link[rel="icon"]');if(!n)return;Gr??=Object.assign(document.createElement("canvas"),{width:ns,height:ns});const s=Gr.getContext("2d");s&&(_r??=s.createImageData(ns,ns),Xd??=new $l(ns,_r.data),Xd.paint(t,{rotation:e}),s.putImageData(_r,0,0),n.type="image/png",n.href=Gr.toDataURL("image/png"))}const NS=90,jS=1e3/12,LS=400,Ur=new WeakMap;function PS(t){const e=(t.textContent??"").split(`
`);return{columns:Math.max(...e.map(n=>n.length)),rows:e.length}}function Bi(t,e){Ur.get(t)?.();const n=e??{...Fi,seed:Math.floor(Math.random()*16777215)},{columns:s,rows:a}=PS(t),o=Math.min(s,a*2),r=vp(n),i=new $l(o);t.dataset.seed=String(n.seed),t.title=`World ${n.seed}, ${r.mesh.faceCount.toLocaleString("en")} triangles`;const l=g=>{t.innerHTML=CS(IS(i.paint(r,{rotation:g}),o)),t.classList.add("grown")};if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return l(.6),Zd(r,.6),Ur.set(t,()=>{}),()=>{};let c=0,h=-1/0,d=-1/0;const u=performance.now(),m=mo(t),f=g=>{const w=(g-u)/1e3/NS*Math.PI*2;m.onScreen()&&g-h>=jS&&(l(w),h=g),g-d>LS&&(Zd(r,w),d=g),c=requestAnimationFrame(f)};c=requestAnimationFrame(f);const p=()=>{cancelAnimationFrame(c),m.stop()};return Ur.set(t,p),p}function FS(){const t=document.querySelector(".planet");return t?Bi(t,Ha.saved()??void 0):()=>{}}const $n=360,BS=60,RS=1.4,Qd=Math.PI*2/BS,eu=Math.PI*4;function DS(t){const e=y("canvas",{class:"world",width:$n,height:$n}),n=e.getContext("2d");if(!n)return()=>{};const s={...Fi,seed:Math.floor(Math.random()*16777215)},a=n.createImageData($n,$n),o=new $l($n,a.data),r=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let i,l=.6,c=-.38,h=!r,d=null,u=0,m=performance.now();const f=y("p",{class:"hint"}),p=document.querySelector(".planet"),g=(20*4**Fi.levels).toLocaleString("en"),w=()=>{i=vp(s);const M=Ha.saved();f.textContent=`World ${s.seed}: ${i.mesh.faceCount.toLocaleString("en")} triangles. `+(M?`The header is keeping world ${M.seed}, ${(20*4**M.levels).toLocaleString("en")} triangles.`:`The header grows a new one every visit, ${g} triangles each.`),v.hidden=!M,k()},b=y("button",{type:"button",onclick:()=>{Ha.remember({...s}),p&&Bi(p,{...s}),w()}},"Put it in the header"),v=y("button",{type:"button",hidden:!0,onclick:()=>{Ha.forget(),p&&Bi(p),w()}},"Let the header grow its own"),k=()=>{o.paint(i,{rotation:l,tilt:c}),n.putImageData(a,0,0)};let x=0;const T=mo(e),$=M=>{const F=Math.min(.1,(M-m)/1e3);if(!d&&T.onScreen()){if(u!==0){u*=Math.exp(-F/RS);const C=h?Qd:0;(Math.abs(u)<=C||Math.abs(u)<.01)&&(u=0)}u!==0?(l-=u*F,k()):h&&(l+=Qd*F,k()),Pi.send({byRadians:u*F,tiltedBy:0,seconds:F})}m=M,x=requestAnimationFrame($)};e.addEventListener("pointerdown",M=>{d={x:M.clientX,y:M.clientY,at:M.timeStamp},u=0,e.setPointerCapture(M.pointerId)}),e.addEventListener("pointermove",M=>{if(!d)return;const F=e.clientWidth||$n,C=(M.clientX-d.x)/F*Math.PI;l-=C;const L=c;c=Math.max(-1.2,Math.min(1.2,c-(M.clientY-d.y)/F*Math.PI)),Pi.send({byRadians:C,tiltedBy:c-L,seconds:0});const D=Math.max(.004,(M.timeStamp-d.at)/1e3);u=Math.max(-eu,Math.min(eu,u*.4+C/D*.6)),d={x:M.clientX,y:M.clientY,at:M.timeStamp},k()}),e.addEventListener("pointerup",M=>{d&&M.timeStamp-d.at>120&&(u=0),d=null,m=performance.now()}),e.addEventListener("pointercancel",()=>{d=null,u=0});const E=y("input",{type:"number",min:0,value:s.seed,onchange:()=>{s.seed=Math.max(0,Math.floor(Number(E.value)||0)),w()}}),I=y("button",{type:"button",onclick:()=>{s.seed=Math.floor(Math.random()*16777215),E.value=String(s.seed),w()}},"Another world"),P=y("button",{type:"button",onclick:()=>{h=!h,P.textContent=h?"Hold still":"Turn"}},h?"Hold still":"Turn"),N=(M,F,C,L,D,H)=>{const q=y("output",{},H(s[M])),_=y("input",{type:"range",min:C,max:L,step:D,value:s[M],onchange:()=>{s[M]=Number(_.value),q.textContent=H(s[M]),w()},oninput:()=>{q.textContent=H(Number(_.value))}});return y("label",{},`${F}: `,q,_)};return t.append(e,y("div",{class:"row"},y("span",{},"Seed "),E,I,P,b,v),y("div",{class:"dials"},N("levels","Detail",2,6,1,M=>`${M} splits`),N("roughness","Roughness",.02,1,.01,M=>M.toFixed(2)),N("share","Sea",0,.98,.01,M=>`${Math.round(M*100)}%`)),f),w(),x=requestAnimationFrame($),()=>{cancelAnimationFrame(x),T.stop()}}const WS={name:"world",apps:{worlds:DS},install:()=>FS()},HS=/^- \[(.+)\]\((\S+)\)\s*$/;function qS(t){const e=t.split(`
`);let n="";return e.flatMap((s,a)=>{s.startsWith("## ")&&(n=Ot(s));const o=HS.exec(s);if(!o)return[];const[,r="",i=""]=o;return[{title:r,url:i,about:n,said:Ot(e[a+1]??"")}]})}const tu=/\[[^\]]*\]\(([^)\s]+)\)/;function zS(t,e){let n="";return t.split(`
`).flatMap(s=>{s.startsWith("## ")&&(n=Ot(s));const a=s.indexOf(" :: ");if(a<0)return[];const o=s.slice(a+4),r=/\*\*(.+?)\*\*/.exec(o)?.[1]??"",i=tu.exec(r)?.[1]??tu.exec(o)?.[1];return[{date:s.slice(0,a).trim(),title:Ot(r),...i!==void 0&&{url:i.startsWith("/")?`${e}${i}`:i},about:n,said:Ot(o).replace(/ -- /g," — ")}]})}const nu=["essays","talks","both"],su="/essays/",au="/talks/",ou=(t,e)=>`${t} ${e}${t===1?"":"s"}`,ru=(t,e)=>e.every(n=>new RegExp(`(^|[^\\p{L}\\p{N}])${n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}`,"iu").test(t)),GS=t=>(t.match(/\d{4}/g)??[]).map(Number),_S=t=>/\]\((https?:[^)\s]+)\)/.exec(t.body.split(`
## `)[0]??"")?.[1];function iu(t,e){if(e===void 0)return{};const n=typeof e=="number"?e:typeof e=="string"&&/^\s*\d{4}\s*$/.test(e)?Number(e):Number.NaN;return Number.isInteger(n)?{year:n}:{refused:`${t}: ${String(e)} is not a year`}}const US={name:"writings",description:"The essays and talks this site lists — each with its title, link, the subject it is grouped under and what the page says of it; talks with their date — and where to find the ones it does not list. Nothing on the reader's screen moves.",inputSchema:{type:"object",properties:{kind:{type:"string",enum:nu,default:"both",description:"essays, talks, or both"},about:{type:"string",description:"words that must all be in its title, what is said of it, or its subject, e.g. tdd, technical debt, ai"},from:{type:"number",description:"the first year, for talks: the essays are not dated here, so asking for years leaves them out"},to:{type:"number",description:"the last year, for talks"}},required:[],additionalProperties:!1},readOnly:!0,shows:!1,answer(t,{site:e,origin:n}){const s=String(t.kind??"both");if(!nu.includes(s))return{refused:`kind: ${s} is not one of essays, talks or both`};const a=iu("from",t.from);if("refused"in a)return a;const o=iu("to",t.to);if("refused"in o)return o;const r=a.year!==void 0||o.year!==void 0;if(r&&s==="essays")return{refused:`${a.year!==void 0?"from":"to"}: the essays are not dated here; years are for talks`};const i=String(t.about??"").toLowerCase().split(/\s+/).filter(Boolean),l=s!=="talks"&&!r?e.at(su):void 0,c=s!=="essays"?e.at(au):void 0,h=b=>GS(b).some(v=>v>=(a.year??-1/0)&&v<=(o.year??1/0)),d=l?qS(l.body).filter(b=>ru(`${b.title} ${b.said} ${b.about}`,i)):[],u=c?zS(c.body,n).filter(b=>ru(`${b.title} ${b.said} ${b.about}`,i)&&h(b.date)):[],m=l&&_S(l),f={...l&&m&&{essays:{said:l.summary,url:m}},...c&&{talks:{said:c.summary,url:`${n}${c.route}`}}},p=[l&&ou(d.length,"essay"),c&&ou(u.length,"talk")].filter(Boolean).join(" and "),g=f.essays?` ${f.essays.said.replace(/\.$/,"")}: ${f.essays.url}`:f.talks?` The rest are told on ${f.talks.url}`:"",w=l&&!c?su:c&&!l?au:void 0;return{summary:`${p}${i.length>0?` about "${i.join(" ")}"`:""}.${g}`,data:{essays:d,talks:u,more:f},...w!==void 0&&{route:w}}}},YS={name:"writings",tools:[US]},Qe=[WS,fT,Q2(Pi),sT,m0,$v,Vb,oS,c0,px,y1,Vx,$1,yT,fb,z1,cv,Mv,h1,z0,j0,S1,qy,e2,v2,S2,F2,z2,J2,YS,U1,t1,T1,Ix];function JS(t){return Object.assign({},...t.flatMap(e=>e.programs??[]).map(e=>({[e.name]:Ff(e)})),...t.map(e=>e.apps??{}))}const lu="flags",hu="flags-chosen",cu="flags-drawn";function Yr(t){try{return localStorage.getItem(t)??""}catch{return""}}function Jr(t,e){try{e?localStorage.setItem(t,e):localStorage.removeItem(t)}catch{}}class KS{on;picked;lots;constructor(){this.on=new Set((Yr(lu)||document.documentElement.dataset.flags||"").split(" ").filter(Boolean)),this.picked=new Set(Yr(hu).split(" ").filter(Boolean));let e={};try{e=JSON.parse(Yr(cu)||"{}")}catch{}this.lots=e}isOn(e){return this.on.has(e)}chosen(e){return this.picked.has(e)}drawn(e){return this.lots[e]}set(e,n){this.picked.add(e),delete this.lots[e],this.keep(e,n)}draw(e,n){this.lots[e]=n,this.keep(e,n)}keep(e,n){n?this.on.add(e):this.on.delete(e);const s=[...this.on].join(" ");Jr(lu,s),Jr(hu,[...this.picked].join(" ")),Jr(cu,Object.keys(this.lots).length?JSON.stringify(this.lots):""),s?document.documentElement.dataset.flags=s:delete document.documentElement.dataset.flags}}function VS(){return[document,navigator].map(e=>e.modelContext).find(e=>typeof e?.registerTool=="function")}function du(t,e){const n=[];for(const s of document.querySelectorAll(".app[data-app]")){const a=t[s.dataset.app??""]?.(s,e);a&&n.push(a)}return()=>{for(const s of n)s()}}function XS(t){const e={},n=t.fields.theme;(n==="dark"||n==="light")&&(e["data-page-theme"]=n);const s=t.fields.sky;return s&&(e["data-sky"]=s),e}const ZS=["data-page-theme","data-sky"];function QS(t,e){return e==="/"?t==="/":t.startsWith(e)}const kp=7.8,uu=17,$p=12,eM=8,Kr=28,mu=44,fs=8,tM=40,nM=16;function sM(t){const e=new Map;for(const v of t.nodes){const k=v.label.split(`
`),x=Math.max(...k.map(T=>T.length),1);e.set(v.id,{id:v.id,label:v.label,real:!0,rank:-1,along:Math.max(40,x*kp+$p*2),across:k.length*uu+eM*2,pos:0,preds:[],succs:[]})}for(const v of t.edges)if(!e.has(v.from)||!e.has(v.to))throw new Error(`flow: edge ${v.from} --> ${v.to} names a node that is not there`);const n=aM(t),s={...t,edges:t.edges.map((v,k)=>n.has(k)?{...v,from:v.to,to:v.from}:v)};for(const v of s.edges){const k=e.get(v.from),x=e.get(v.to);k.succs.push(x),x.preds.push(k)}oM(e);const a=rM(e,s),o=iM(e);lM(o);const r=o.length,i=o.map(v=>Math.max(uu,...v.map(k=>k.real?k.across:0))),l=[];let c=fs;for(let v=0;v<r;v+=1)l.push(c),c+=(i[v]??0)+mu;const h=v=>(l[v.rank]??0)+((i[v.rank]??0)-(v.real?v.across:0))/2,d=Math.max(...[...e.values()].map(v=>v.pos+v.along))+fs,u=c-mu+fs,m=t.direction==="LR",f=(v,k)=>m?[k,v]:[v,k],p=[...e.values()].filter(v=>v.real).map(v=>{const[k,x]=f(v.pos,h(v));return{id:v.id,label:v.label,x:k,y:x,width:m?v.across:v.along,height:m?v.along:v.across}}),g=t.edges.map((v,k)=>{const x=a[k]??[],T=x[0],$=x[x.length-1];if(!T||!$)throw new Error("flow: an edge lost its ends");const E=t.edges.some(F=>F.from===v.to&&F.to===v.from),I=Math.min(tM,T.along/3,$.along/3),P=E?n.has(k)?I:-I:0,N=[f(T.pos+T.along/2+P,h(T)+T.across),...x.slice(1,-1).map(F=>f(F.pos+F.along/2,h(F)+(i[F.rank]??0)/2)),f($.pos+$.along/2+P,h($))],M=n.has(k)?N.reverse():N;return v.label===void 0?{from:v.from,to:v.to,points:M}:{from:v.from,to:v.to,label:v.label,points:M}}),[w,b]=f(d,u);return{direction:t.direction,width:w,height:b,nodes:p,edges:g}}function aM(t){const e=new Set,n=new Map,s=a=>{n.set(a,"walking"),t.edges.forEach((o,r)=>{o.from!==a||e.has(r)||(n.get(o.to)==="walking"?e.add(r):n.has(o.to)||s(o.to))}),n.set(a,"done")};for(const a of t.nodes)n.has(a.id)||s(a.id);return e}function oM(t){const e=new Set,n=s=>{if(s.rank>=0)return s.rank;if(e.has(s))throw new Error(`flow: there is a cycle through ${s.id}, and a flow has a direction`);return e.add(s),s.rank=s.preds.length===0?0:Math.max(...s.preds.map(n))+1,e.delete(s),s.rank};for(const s of t.values())n(s)}function rM(t,e){let n=0;return e.edges.map(s=>{const a=t.get(s.from),o=t.get(s.to);if(!a||!o)return[];const r=[a];let i=a;for(let l=a.rank+1;l<o.rank;l+=1){n+=1;const c={id:`\0${n}`,label:"",real:!1,rank:l,along:Math.max(nM,(s.label?.length??0)*kp+$p),across:0,pos:0,preds:[i],succs:[]};t.set(c.id,c),i.succs.push(c),r.push(c),i=c}return i!==a&&(i.succs.push(o),o.preds.push(i),a.succs.splice(a.succs.indexOf(o),1),o.preds.splice(o.preds.indexOf(a),1)),r.push(o),r})}function iM(t){const e=Math.max(...[...t.values()].map(r=>r.rank))+1,n=Array.from({length:e},()=>[]);for(const r of t.values())n[r.rank]?.push(r);const s=new Map,a=r=>r.forEach((i,l)=>s.set(i,l));n.forEach(a);const o=(r,i)=>i.length===0?s.get(r)??0:i.reduce((l,c)=>l+(s.get(c)??0),0)/i.length;for(let r=0;r<4;r+=1){for(let i=1;i<e;i+=1){const l=n[i]??[];l.sort((c,h)=>o(c,c.preds)-o(h,h.preds)),a(l)}for(let i=e-2;i>=0;i-=1){const l=n[i]??[];l.sort((c,h)=>o(c,c.succs)-o(h,h.succs)),a(l)}}return n}function lM(t){const e=r=>r.reduce((i,l)=>i+l.along,0)+Kr*Math.max(0,r.length-1),n=Math.max(...t.map(e));for(const r of t){let i=fs+(n-e(r))/2;for(const l of r)l.pos=i,i+=l.along+Kr}const s=r=>r.pos+r.along/2,a=(r,i)=>{const l=r.map(d=>{const u=i(d);return u.length===0?s(d):u.reduce((m,f)=>m+s(f),0)/u.length});let c=-1/0;r.forEach((d,u)=>{d.pos=Math.max((l[u]??0)-d.along/2,c),c=d.pos+d.along+Kr});const h=r.reduce((d,u,m)=>d+s(u)-(l[m]??0),0)/Math.max(1,r.length);for(const d of r)d.pos-=h};for(let r=0;r<3;r+=1){for(let i=1;i<t.length;i+=1)a(t[i]??[],l=>l.preds);for(let i=t.length-2;i>=0;i-=1)a(t[i]??[],l=>l.succs)}const o=Math.min(...t.flat().map(r=>r.pos));for(const r of t.flat())r.pos+=fs-o}const Ri=/(\w[\w.-]*)(?:\[([^\]]*)\])?/,hM=new RegExp(`^${Ri.source}\\s*-->(?:\\|([^|]*)\\|)?\\s*${Ri.source}$`),cM=new RegExp(`^${Ri.source}$`),dM=/^(?:flow\s+)?(TD|LR)$/i;function uM(t){const e=new Map,n=[];let s="TD";const a=(i,l)=>{i&&(e.has(i)||e.set(i,i),l!==void 0&&e.set(i,l.replace(/\\n/g,`
`)))},o=t.split(`
`);let r=!0;return o.forEach((i,l)=>{const c=i.trim();if(c===""||c.startsWith("%"))return;if(r){r=!1;const u=dM.exec(c);if(u){s=u[1]?.toUpperCase()==="LR"?"LR":"TD";return}}const h=hM.exec(c);if(h){const[,u,m,f,p,g]=h;a(u,m),a(p,g),n.push(f===void 0?{from:u??"",to:p??""}:{from:u??"",to:p??"",label:f});return}const d=cM.exec(c);if(d){a(d[1],d[2]);return}throw new Error(`flow: cannot read line ${l+1}: "${c}"`)}),{direction:s,nodes:[...e].map(([i,l])=>({id:i,label:l})),edges:n}}const mM=20,fu=17;function fM(t){let e=5381;for(let n=0;n<t.length;n+=1)e=(e*33^t.charCodeAt(n))>>>0;return e.toString(36)}const ye=t=>String(Math.round(t*10)/10);function pM(t,e){const[n,...s]=t.points;if(!n)return"";let a=`M${ye(n[0])},${ye(n[1])}`,o=n;for(const r of s){const[i,l]=o,[c,h]=r,d=e?[(i+c)/2,l]:[i,(l+h)/2],u=e?[(i+c)/2,h]:[c,(l+h)/2];a+=` C${ye(d[0])},${ye(d[1])} ${ye(u[0])},${ye(u[1])} ${ye(c)},${ye(h)}`,o=r}return a}function gM(t){const{points:e}=t,n=e[Math.floor((e.length-1)/2)]??[0,0],s=e[Math.ceil((e.length-1)/2)]??n;return[(n[0]+s[0])/2,(n[1]+s[1])/2]}function wM(t){const e=sM(uM(t)),n=e.direction==="LR",s=`arrow-${fM(t)}`,a=e.edges.map(l=>{const c=`<path class="edge" d="${pM(l,n)}" marker-end="url(#${s})"/>`;if(l.label===void 0)return c;const[h,d]=gM(l);return`${c}<text class="edge-label" x="${ye(h)}" y="${ye(d)}" text-anchor="middle" dominant-baseline="middle">${S(l.label)}</text>`}).join(""),o=e.nodes.map(l=>{const c=l.x+l.width/2,h=l.label.split(`
`),d=l.y+(l.height-h.length*fu)/2,u=h.map((m,f)=>`<tspan x="${ye(c)}" y="${ye(d+mM-8+f*fu)}">${S(m)}</tspan>`).join("");return`<g class="node"><rect x="${ye(l.x)}" y="${ye(l.y)}" width="${ye(l.width)}" height="${ye(l.height)}" rx="4"/><text text-anchor="middle" dominant-baseline="middle">${u}</text></g>`}).join(""),r=ye(e.width),i=ye(e.height);return`<figure class="flow"><svg class="flow" viewBox="0 0 ${r} ${i}" width="${r}" height="${i}" style="max-width: 100%; height: auto" role="img"><defs><marker id="${s}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z"/></marker></defs>${a}${o}</svg></figure>`}const ss={">=":"≥","<=":"≤","!=":"≠","->":"→","...":"…","*":"·",star:"∗","-":"−","'":"′",cdot:"·",inf:"∞",alpha:"α",beta:"β",gamma:"γ",delta:"δ",epsilon:"ε",lambda:"λ",mu:"μ",pi:"π",sigma:"σ",tau:"τ",phi:"φ",omega:"ω",Delta:"Δ",Sigma:"Σ"},pu={sum:"∑",prod:"∏",int:"∫"},yM=new Set(["max","min","lim","log","ln","sin","cos","exp","arg"]);function bM(t){const e=[],n=/\s+|\.\.\.|>=|<=|!=|->|\d+(?:\.\d+)?|[A-Za-z]+|[{}]|[_^]|./g;for(const[s]of t.matchAll(n))/^\s+$/.test(s)||(s==="{"||s==="}"?e.push({kind:"brace",text:s}):s==="_"||s==="^"?e.push({kind:"script",text:s}):/^\d/.test(s)?e.push({kind:"number",text:s}):/^[A-Za-z]/.test(s)?e.push({kind:"name",text:s}):e.push({kind:"sign",text:s}));return e}function vM(t){return t.split(`
`).map(e=>e.trim()).filter(Boolean).map(e=>`<math display="block"><mrow>${new kM(bM(e)).expression()}</mrow></math>`).join("")}class kM{constructor(e){this.tokens=e}tokens;at=0;limits=!1;expression(){let e="";for(;this.at<this.tokens.length&&this.peek()?.text!=="}"&&this.peek()?.text!==")";)e+=this.item();return e}item(){let e=this.atom();const n=this.limits;this.limits=!1;let s=null,a=null;for(;this.peek()?.kind==="script";){const r=this.next().text,i=`<mrow>${this.group()}</mrow>`;r==="_"?s=i:a=i}const o=s&&a?n?"munderover":"msubsup":s?n?"munder":"msub":n?"mover":"msup";return!s&&!a?e:`<${o}>${e}${s??""}${a??""}</${o}>`}atom(){const e=this.next();if(e.kind==="brace"&&e.text==="{"){const n=this.expression();return this.expect("}"),`<mrow>${n}</mrow>`}if(e.text==="("){const n=this.expression();return this.peek()?.text===")"&&(this.at+=1),`<mrow><mo>(</mo>${n}<mo>)</mo></mrow>`}return e.kind==="number"?`<mn>${e.text}</mn>`:e.kind==="name"?e.text==="frac"?`<mfrac><mrow>${this.group()}</mrow><mrow>${this.group()}</mrow></mfrac>`:e.text==="sqrt"?`<msqrt>${this.group()}</msqrt>`:e.text==="text"?`<mtext>${S(this.phrase())}</mtext>`:e.text in pu?(this.limits=!0,`<mo>${pu[e.text]}</mo>`):yM.has(e.text)?`<mo>${e.text}</mo>`:e.text in ss?/^[α-ωΑ-Ω]$/.test(ss[e.text])?`<mi>${ss[e.text]}</mi>`:`<mo>${ss[e.text]}</mo>`:`<mi>${S(e.text)}</mi>`:`<mo>${S(ss[e.text]??e.text)}</mo>`}group(){if(this.peek()?.text==="{"){this.next();const e=this.expression();return this.expect("}"),e}return this.atom()}phrase(){this.expect("{");const e=[];for(;this.at<this.tokens.length&&this.peek()?.text!=="}";)e.push(this.next().text);return this.expect("}"),e.join(" ")}peek(){return this.tokens[this.at]}next(){const e=this.tokens[this.at];if(!e)throw new Error("the formula ends early");return this.at+=1,e}expect(e){if(this.peek()?.text!==e)throw new Error(`expected ${e} in the formula`);this.at+=1}}function $M(t,e){const s=/^https?:/.test(e)?' target="_blank" rel="noopener noreferrer"':"",a=/^\d+$/.test(t)?' class="ref"':"";return`<a href="${S(e)}"${s}${a}>${t}</a>`}const xM=["large","wide","card"];function TM(t,e,n){if(n==="card dark"){const o=e.replace(/(\.[a-z]+)$/,"-dark$1");return`<img src="${S(e)}" alt="${S(t)}" class="card shot-light" loading="lazy"><img src="${S(o)}" alt="${S(t)}" class="card shot-dark" loading="lazy">`}const s=n&&xM.includes(n)?` class="${n}"`:"",a=n==="card"?' loading="lazy"':"";return`<img src="${S(e)}" alt="${S(t)}"${s}${a}>`}const SM=/(`[^`]+`|!\[[^\]]*\]\([^)\s]+(?:\s+"[^"]*")?\)|\[[^[\]]+\]\([^)\s]+\))/g,MM=/^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)$/,AM=/^\[([^[\]]+)\]\(([^)\s]+)\)$/;function xp(t){return t.split(SM).map(e=>{if(e.startsWith("`")&&e.endsWith("`")&&e.length>1)return`<code>${S(e.slice(1,-1))}</code>`;const n=MM.exec(e);if(n)return TM(n[1]??"",n[2]??"",n[3]);const s=AM.exec(e);return s?$M(xp(s[1]??""),s[2]??""):S(e)}).join("")}function EM(t){const e=[];return t.replace(/<code>[\s\S]*?<\/code>/g,s=>`\0${e.push(s)-1}\0`).replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/(^|[^*])\*([^*]+)\*/g,"$1<em>$2</em>").replace(/ {2,}\n/g,"<br>").replace(/\n/g," ").replace(/ -- /g," — ").replace(/\u0000(\d+)\u0000/g,(s,a)=>e[Number(a)]??"")}function at(t){return EM(xp(t))}function OM(t){const e=t.split(`
`).map(m=>m.trim()).filter(Boolean),n=e.find(m=>!m.includes(" :: ")),s=e.filter(m=>m.includes(" :: ")).map(m=>{const f=m.indexOf(" :: ");return{left:m.slice(0,f).trim(),right:m.slice(f+4).trim()}}),a=s.filter(({left:m})=>m.startsWith("=")).map(({left:m,right:f})=>({value:Number(m.slice(1)),name:f})),o=s.filter(({left:m})=>!m.startsWith("=")).map(({left:m,right:f})=>{const[p="",g]=f.split("|").map(b=>b.trim()),w=Number(p.replace(/!$/,"").trim());return{label:m,value:w,shown:g??String(w),marked:p.endsWith("!")}}),r=Math.max(0,...o.map(({value:m})=>m),...a.map(({value:m})=>m))||1,i=m=>(Math.max(0,m)/r).toFixed(3),l=a[0],c=o.map(({label:m,value:f,shown:p,marked:g})=>`<tr${g?' class="marked"':""}><th scope="row">${at(m)}</th><td><span class="bar" style="--p:${i(f)}"></span><span class="value">${S(p)}</span></td></tr>`).join(""),h=l?` style="--rule:${i(l.value)}"`:"",d=l?` The line is ${S(l.name)}, at ${l.value}.`:"",u=n||l?`<figcaption>${n?at(n)+".":""}${d}</figcaption>`:"";return`<figure class="bars"><table${h}${l?' class="ruled"':""}><tbody>${c}</tbody></table>${u}</figure>`}function Tp(t){return t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}const gu=/^(?:[-*]|\d+\.)\s/;function IM(t,e,n){if(!gu.test(t[0]??""))return!1;const s=e.slice(n).find(a=>a.trim()!=="");return s!==void 0&&gu.test(s)}function CM(t){const e=[],n=t.replace(/\r\n?/g,`
`).split(`
`);let s=[],a=!1;return n.forEach((o,r)=>{if(o.startsWith("```")){a=!a,s.push(o),a||(e.push(s),s=[]);return}if(!a&&o.trim()===""){if(IM(s,n,r+1))return;s.length&&e.push(s),s=[];return}s.push(o)}),s.length&&e.push(s),e}function NM(t){const e=/^(#{1,4})\s+(.*)$/.exec(t[0]??"");if(!e||!t.slice(0,-1).every(o=>/ {2,}$/.test(o)))return null;const s=e[1]?.length??1,a=[e[2]??"",...t.slice(1)].join(`
`);return`<h${s} id="${Tp(a)}">${at(a)}</h${s}>`}const Sp=/^::([a-z0-9-]+)((?:\s+--[a-z0-9-]+)*)$/;function Mp(t,e,n){const s=e.split(/\s+/).filter(Boolean).map(a=>a.slice(2));return`<div class="app" data-app="${t}"${s.length?` data-dials="${s.join(" ")}"`:""}${n===void 0?"":` data-source="${S(n)}"`}></div>`}function jM(t){if(!t[0]?.startsWith("```"))return null;const e=t[0].slice(3).trim(),n=t.slice(1,-1).join(`
`),s=Sp.exec(e);return s?Mp(s[1]??"",s[2]??"",n):e==="flow"?wM(n):e==="bars"?OM(n):e==="math"?vM(n):e==="slides"||e.startsWith("slides ")?Uf(n,e.slice(6).trim()):`<pre><code>${Fe(n,e)}</code></pre>`}function LM(t,e){const n=[];for(const s of t)e.test(s)?n.push(s.replace(e,"")):n.length&&(n[n.length-1]+=`
${s.trim()}`);return n}function PM(t){const e=t[0]??"",n=/^\d+\.\s/.test(e),s=/^[-*]\s/.test(e);if(!n&&!s)return null;const a=n?/^\d+\.\s+/:/^[-*]\s+/;if(!t.every(i=>a.test(i)||/^\s/.test(i)))return null;const o=n?"ol":"ul",r=LM(t,a).map(i=>`<li>${at(i)}</li>`).join("");return`<${o}>${r}</${o}>`}function FM(t){return t.every(n=>n.includes(" :: "))?`<dl>${t.map(n=>{const s=n.indexOf(" :: ");return[n.slice(0,s),n.slice(s+4)]}).map(([n,s])=>`<dt>${at(n)}</dt><dd>${at(s)}</dd>`).join("")}</dl>`:null}function BM(t){const e=s=>s.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(a=>a.trim());if(t.length<2||!t.every(s=>s.trim().startsWith("|"))||!e(t[1]??"").every(s=>/^:?-+:?$/.test(s)))return null;const n=(s,a)=>`<tr>${e(s).map(o=>`<${a}>${at(o)}</${a}>`).join("")}</tr>`;return`<div class="table"><table><thead>${n(t[0]??"","th")}</thead><tbody>${t.slice(2).map(s=>n(s,"td")).join("")}</tbody></table></div>`}function RM(t){if(!t.every(n=>n.startsWith(">")))return null;const e=t.map(n=>n.replace(/^>\s?/,"")).join(" ");return`<blockquote>${at(e)}</blockquote>`}function DM(t){const e=Sp.exec(t[0]??"");return e&&t.length===1?Mp(e[1]??"",e[2]??""):null}function WM(t){return t.length===1&&/^-{3,}$/.test(t[0]??"")?"<hr>":null}function HM(t){const e=t.length===1&&/^(\\+)$/.exec(t[0]??"");return e?`<div class="space" style="--n:${e[1]?.length??1}"></div>`:null}function qM(t){return t.length===1&&/^!\[[^\]]*\]\([^)\s]+(?:\s+"[^"]*")?\)$/.test(t[0]??"")?`<figure>${at(t[0]??"")}</figure>`:null}function zM(t){return`<p>${at(t.join(`
`))}</p>`}const GM=[WM,HM,NM,jM,BM,RM,DM,qM,FM,PM];function Ap(t){return CM(t).map(e=>{for(const n of GM){const s=n(e);if(s!==null)return s}return zM(e)}).join(`
`)}function xl(t){return t==="/"?"~":`~${t.replace(/\/$/,"")}`}function Ep(t){return`<ul class="listing">${t.map(n=>`<li><a class="entry" href="${n.route}"><code>${S(n.name)}${n.link?"@":"/"}</code><span class="title">${S(n.title)}</span>`+(n.summary?`<span class="summary">${S(n.summary)}</span>`:"")+"</a></li>").join("")}</ul>`}function Op(t,e){return`<p class="ran"><span class="ps1">${S(t)} $</span> ${S(e)}</p>`}function _M(t,e){const n=t.childrenOf(e.route);return n.length===0?"":`${Op(xl(e.route),"ls")}
${Ep(n)}`}function UM(t,e){const n=t.trailTo(e.route).slice(1).map(s=>s.name).join("/");return Op("~",n?`cd ${n} && cat README.md`:"cat README.md")}function YM(t,e){return`${UM(t,e)}
${Ap(e.body)}
${_M(t,e)}`}const Vr=t=>t.endsWith("/")?t:`${t}/`;function JM(t,e){const n=document.querySelector("main");if(!n)return()=>!1;let s=Vr(window.location.pathname);const a=(o,{push:r=!0,keep:i=!1}={})=>{const l=t.at(o);if(!l)return!1;i||(n.innerHTML=YM(t,l)),s=o;const c=XS(l);for(const h of ZS){const d=c[h];d?document.documentElement.setAttribute(h,d):document.documentElement.removeAttribute(h)}document.title=l.route==="/"?"David Rodenas":`${l.title} — David Rodenas`;for(const h of document.querySelectorAll("nav .navlink"))QS(o,h.getAttribute("href")??"\0")?h.setAttribute("aria-current","page"):h.removeAttribute("aria-current");return r&&(o===window.location.pathname?window.history.replaceState({route:o},"",o):window.history.pushState({route:o},"",o),i||window.scrollTo({top:0})),window.goatcounter?.count?.({path:o,title:document.title}),e(l,i),!0};return document.addEventListener("click",o=>{if(o.defaultPrevented||o.button!==0||o.metaKey||o.ctrlKey||o.shiftKey||o.altKey)return;const r=o.target?.closest("a[href]");if(!r||r.target||r.dataset.run)return;const i=new URL(r.href,window.location.href);if(i.origin!==window.location.origin)return;const l=Vr(i.pathname);!t.at(l)||i.hash&&l===s||(o.preventDefault(),l!==window.location.pathname&&a(l))}),window.addEventListener("popstate",()=>{const o=Vr(window.location.pathname);o!==s&&a(o,{push:!1})}),a}function wu(t,e,n){for(let s=1;s<=Math.min(t.length,e.length)&&t.at(-s)===e.at(-s);s+=1)if(t.at(-s)===`
`)return[t.slice(0,-s),t.slice(-s)+e.slice(0,-s),e.slice(-s)+n];return[t,e,n]}function KM(t,e){let n=0;for(;n<t.length&&n<e.length&&t[n]===e[n];)n+=1;let s=0;for(;s<t.length-n&&s<e.length-n&&t[t.length-1-s]===e[e.length-1-s];)s+=1;let a=t.slice(0,n),o=t.slice(t.length-s),r=t.slice(n,t.length-s),i=e.slice(n,e.length-s);r?i||([a,r,o]=wu(a,r,o)):[a,i,o]=wu(a,i,o),n=a.length;const l=[];for(let c=r.length-1;c>=0;c-=1)l.push({text:a+r.slice(0,c)+o,caret:n+c});for(let c=1;c<=i.length;c+=1)l.push({text:a+i.slice(0,c)+o,caret:n+c});return l}const VM=32,XM=14,ZM=450,QM=1900,eA=900,tA=160;function nA(t){const e=[],n=t[0]?.text??"";let s=n.length>tA?n:"";for(const a of t){for(const o of KM(s,a.text))e.push({...o,hold:o.text.length<s.length?XM:VM}),s=o.text;s=a.text,a.status?e.push({text:s,hold:ZM},{text:s,status:a.status,hold:QM}):e.push({text:s,hold:eA})}return e}function sA(t){return[...t.querySelectorAll(".slide:not(.live)")].map(e=>{const n=e.querySelector("code")?.textContent??"",s=e.querySelector(".slide-status"),a=["red","green","note"].find(o=>s?.classList.contains(o));return s&&a?{text:n,status:{kind:a,text:s.textContent??""}}:{text:n}})}function aA(t){const e=t.dataset.language??"",n=sA(t),s=y("code"),a=y("p",{class:"slide-status",hidden:!0}),o=y("div",{class:"slide live"},y("pre",{},s),a),r=c=>{s.innerHTML=c.caret===void 0?Fe(c.text,e):`${Fe(c.text.slice(0,c.caret),e)}<span class="caret"></span>${Fe(c.text.slice(c.caret),e)}`,a.hidden=!c.status,c.status&&(a.className=`slide-status ${c.status.kind}`,a.textContent=c.status.text)},l=ep(t,()=>{o.isConnected||t.querySelector(".slides-screen")?.append(o),t.classList.add("playing");const c=nA(n);let h=0;return()=>{const d=c[h++];return d?(r(d),d.hold):null}});return()=>{l(),o.remove(),t.classList.remove("playing")}}function yu(t){const e=[...t.querySelectorAll("figure.slides")].map(aA);return()=>{for(const n of e)n()}}class oA{typed=[];drafts=[];index=0;get lines(){return this.typed}add(e){this.typed.push(e),this.drafts=[...this.typed,""],this.index=this.typed.length}previous(e){return this.moveTo(this.index-1,e)}next(e){return this.moveTo(this.index+1,e)}moveTo(e,n){return this.drafts.length===0&&(this.drafts=[""]),e<0||e>=this.drafts.length?n:(this.drafts[this.index]=n,this.index=e,this.drafts[e]??n)}}function rA(t,e,n,s){if(t==="k"){const a=e.slice(n);return{line:e.slice(0,n),caret:n,killed:a||s}}if(t==="u"){const a=e.slice(0,n);return{line:e.slice(n),caret:0,killed:a||s}}return t==="y"?{line:e.slice(0,n)+s+e.slice(n),caret:n+s.length,killed:s}:null}function Ip(t){return t.split(/\s*(?:;|&&)\s*/).map(e=>e.trim().split(/\s+/).filter(Boolean)).filter(e=>e.length>0)}function tn(t,e){const s=e.startsWith("~")||e.startsWith("/")?[]:t.split("/").filter(Boolean),a=e.replace(/^~/,"").split("/").filter(Boolean),o=[...s];for(const r of a)r!=="."&&(r===".."?o.pop():o.push(r));return o.length===0?"/":`/${o.join("/")}/`}function iA(t){return t.replace(/(?:^|\/)(?:README\.md|\*)$/,"")||"."}const lA={name:"cat",usage:"cat <file>",description:"print a page, README.md or * for the one here",run({site:t,cwd:e},[n]){if(!n)return{text:"cat: usage: cat <file>",error:!0};const s=tn(e,iA(n)),a=t.at(s);return!a||/\.md$/.test(n)!==/README\.md$/.test(n)?{text:`cat: ${n}: no such file`,error:!0}:{html:Ap(a.body),at:a.route}}},hA={name:"cd",usage:"cd [dir]",description:"go to a directory (the address follows)",run(t,[e="~"]){const n=tn(t.cwd,e),s=t.site.at(n);return s?(t.cwd=s.route,{at:s.route}):{text:`cd: ${e}: no such directory`,error:!0}}},cA={name:"clear",usage:"clear",description:"clear what the shell has printed",run(){return{clear:!0}}},dA={name:"find",usage:"find [path] [word]",description:"every page under a directory; with a word, those it is in the name or title of, then those that say it",run({site:t,cwd:e},n){const[s,a]=n,o=s!==void 0&&(s==="."||s.includes("/")||t.at(tn(e,s))!==void 0),r=o?s??".":".",i=(o?a:s)?.toLowerCase(),l=tn(e,r);if(!t.at(l))return{text:`find: ${r}: no such directory`,error:!0};const c=g=>t.childrenOf(g).filter(w=>!w.link).flatMap(w=>[w,...c(w.route)]),h=[t.at(l),...c(l)],d=h.filter(g=>!i||g.route.toLowerCase().includes(i)||g.title.toLowerCase().includes(i)),u=i?h.filter(g=>!d.includes(g)&&`${g.summary}
${g.body}`.toLowerCase().includes(i)):[],m=[...d.map(g=>({page:g,said:""})),...u.map(g=>({page:g,said:" — in the text"}))];if(m.length===0)return{text:`find: nothing under ${r}${i?` with "${i}" in it`:""}`};const f=Math.max(...m.map(({page:g})=>g.route.length)),p=g=>" ".repeat(f-g.route.length);return{text:m.map(({page:g,said:w})=>`${g.route}${p(g)}  # ${g.title}${w}`).join(`
`),html:`<pre class="listing">${m.map(({page:g,said:w})=>`<span class="line"><a href="${S(g.route)}">${S(g.route)}</a>${p(g)}<span class="hint">  # ${S(g.title)}${w}</span></span>`).join("")}</pre>`}}},Xr=40,uA={name:"grep",usage:"grep <word> [path]",description:"the lines of every page under a directory that say a word",run({site:t,cwd:e},[n,s="."]){if(!n)return{text:"grep: usage: grep <word> [path]",error:!0};const a=tn(e,s);if(!t.at(a))return{text:`grep: ${s}: no such directory`,error:!0};const o=n.toLowerCase(),r=t.pages.filter(h=>h.route.startsWith(a)).flatMap(h=>h.body.split(`
`).map((d,u)=>({page:h,number:u+1,line:Ot(d)})).filter(({line:d})=>d.toLowerCase().includes(o)));if(r.length===0)return{text:`grep: no page under ${s} says "${n}"`};const i=r.slice(0,Xr),l=r.length>Xr?[`… and ${r.length-Xr} more. Give grep a directory to look in.`]:[],c=h=>S(h).replace(new RegExp(S(n).replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"ig"),d=>`<mark>${d}</mark>`);return{text:[...i.map(({page:h,number:d,line:u})=>`${h.route}:${d}: ${u}`),...l].join(`
`),html:`<pre class="listing wrap">${[...i.map(({page:h,number:d,line:u})=>`<span class="line"><a href="${S(h.route)}">${S(h.route)}</a>:${d}: <span class="hint">${c(u)}</span></span>`),...l.map(h=>`<span class="line">${S(h)}</span>`)].join("")}</pre>`}}},mA={name:"help",usage:"help [command]",description:"this",run({commands:t},[e]){if(e){const r=t.find(i=>i.name===e);return r?{text:`${r.usage}
  ${r.description}`}:{text:`help: ${e}: no such command`,error:!0}}const n=Math.max(...t.map(r=>r.usage.length)),s=t.map(r=>`${r.usage.padEnd(n)}  ${r.description}`),a="Tab completes, ⇧Tab leaves; → takes the grey suggestion. ↑↓ recall. ^K kills to the end of the line, ^U back to the start, ^Y puts it back.",o=t.map(r=>`<dt><a href="#" data-run="help ${r.name}">${S(r.usage)}</a></dt><dd>${S(r.description)}</dd>`).join("");return{text:["Commands:",...s,"",a].join(`
`),html:`<p>Commands:</p><dl class="help">${o}</dl><p>${S(a)}</p>`}}};function fA(t){const e=t.filter(s=>s.startsWith("-")).flatMap(s=>s.slice(1).split("")),n=t.find(s=>!s.startsWith("-"))??".";return{flags:e,path:n}}function pA(t,e,n,s){const a=s==="."?"":`${s.replace(/\/$/,"")}/`;return[...e?[{mode:"dr-x",name:"..",title:e.title,summary:e.summary,href:e.route,run:`cd ${a}..`}]:[],{mode:"--r-",name:"README.md",title:t.title,summary:t.summary,href:t.route,run:`cat ${a}README.md`},...n.map(o=>o.link?{mode:"lr-x",name:`${o.name}@`,title:`-> ${o.route}  ${o.title}`,summary:o.summary,href:o.route}:{mode:"dr-x",name:`${o.name}/`,title:o.title,summary:o.summary,href:o.route})]}function bu(t){const e=t.run?` data-run="${S(t.run)}"`:"";return`<a href="${S(t.href)}"${e}>${S(t.name)}</a>`}function gA(t,e){const n=Math.max(...t.map(i=>i.name.length)),s=i=>" ".repeat(n-i.length),a=i=>e?`${i.mode}  ${i.name}${s(i.name)}  ${i.title}${i.summary?` — ${i.summary}`:""}`:`${i.name}${s(i.name)}  # ${i.title}`,o=i=>e?`<span class="line">${i.mode}  ${bu(i)}${s(i.name)}  ${S(i.title)}${i.summary?`<span class="hint"> — ${S(i.summary)}</span>`:""}</span>`:`<span class="line">${bu(i)}${s(i.name)}<span class="hint">  # ${S(i.title)}</span></span>`,r=e?[`total ${t.length}`]:[];return{text:[...r,...t.map(a)].join(`
`),html:`<pre class="listing">${[...r.map(i=>`<span class="line">${i}</span>`),...t.map(o)].join("")}</pre>`}}const wA={name:"ls",usage:"ls [-lnrt] [path]",description:"what a directory holds, in the site's own order; -l says more, -n sorts by name, -r reverses, -t as the table at the end of a page",run({site:t,cwd:e},n){const{flags:s,path:a}=fA(n),o=s.find(h=>!["l","n","r","t"].includes(h));if(o)return{text:`ls: -${o}: no such option. Try ls -l, -n by name, -r reversed, -t as a table`,error:!0};const r=tn(e,a),i=t.at(r);if(!i)return{text:`ls: ${a}: no such directory`,error:!0};const l=i.parent===null?void 0:t.at(i.parent),c=[...t.childrenOf(r)];if(s.includes("n")&&c.sort((h,d)=>h.name.localeCompare(d.name)),s.includes("r")&&c.reverse(),s.includes("t")){const h=Math.max(0,...c.map(u=>u.name.length+1)),d=u=>`${u.name}${u.link?"@":"/"}`.padEnd(h);return{text:c.map(u=>`${d(u)}  ${u.title}${u.summary?` — ${u.summary}`:""}`).join(`
`),html:Ep(c)}}return gA(pA(i,l,c,a),s.includes("l"))}},yA={name:"pwd",usage:"pwd",description:"print where you are",run({cwd:t}){return{text:xl(t)}}},Cp=[wA,hA,lA,dA,uA,yA,mA,cA];class bA{context;constructor(e,n,s=Cp){this.context={site:e,cwd:n,commands:s}}get prompt(){return`${xl(this.context.cwd)} $`}moveTo(e){return this.context.site.at(e)?(this.context.cwd=e,!0):!1}run(e){const n=[];for(const[s="",...a]of Ip(e)){const o=this.context.commands.find(i=>i.name===s),r=o?o.run(this.context,a):{text:`${s}: command not found. Try help`,error:!0};if(n.push(r),r.error)break}return n}complete(e){const n=e.split(/\s+/),s=n.pop()??"",a=n.length===0?"":`${n.join(" ")} `;return(n.length===0?this.commandNames():this.pathNames(s)).filter(r=>r.startsWith(s)).map(r=>a+r)}commandNames(){return this.context.commands.map(e=>e.name).sort()}pathNames(e){const n=e.lastIndexOf("/"),s=n<0?".":e.slice(0,n+1),a=tn(this.context.cwd,s);if(!this.context.site.at(a))return[];const o=n<0?"":s;return["README.md",...this.context.site.childrenOf(a).map(i=>`${i.name}/`)].map(i=>o+i)}}function vA(t,e,n){if(t==="")return"help";const a=[...[...e].reverse(),...n].find(o=>o.startsWith(t)&&o!==t);return a?a.slice(t.length):""}function kA(t){if(t.length===0)return null;const e=[];let n="";for(const s of t)s==="Enter"?(e.push(n),n=""):s==="Backspace"?n=n.slice(0,-1):n+=s;return{finished:e,unfinished:n}}const Zr="shell-pending",vu={carry(t){try{t&&sessionStorage.setItem(Zr,t)}catch{}},take(){try{const t=sessionStorage.getItem(Zr)??"";return sessionStorage.removeItem(Zr),t}catch{return""}}};function $A(){window.__stopTyped?.();const t=window.__typed??[];return window.__typed=[],kA(t)}function xA(t,e,n={}){const s=document.querySelector(".terminal"),a=document.querySelector(".screen"),o=s?.querySelector("form.prompt"),r=o?.querySelector("input"),i=o?.querySelector(".line"),l=o?.querySelector(".suggest"),c=o?.querySelector(".ps1"),h=document.querySelector(".ran.end"),d=h?.querySelector(".ps1"),u=h?.querySelector(".line"),m=h?.querySelector(".typed");if(!s||!a||!o||!r||!i||!l||!c||!h||!d||!u||!m)return null;const f=()=>{c.textContent=p.prompt,d.textContent=p.prompt},p=new bA(t,e,n.commands),g=new oA;let w=null;const b=C=>{a.append(C)},v=()=>{w?.remove(),w=null},k=()=>{const C=r.selectionStart??r.value.length;i.style.setProperty("--caret",String(C)),i.style.setProperty("--typed",String(r.value.length)),m.textContent=r.value,u.style.setProperty("--caret",String(C)),l.textContent=C===r.value.length?vA(r.value,g.lines,p.complete(r.value)):""},x=(C,L=C.length)=>{r.value=C,r.setSelectionRange(L,L),k()},T=C=>{if(C.clear&&(a.replaceChildren(),n.clearPage?.()),C.html){const L=y("div",{class:C.text?"listing-out":"cat"});L.innerHTML=C.html,b(L)}else C.text&&b(y("pre",{class:C.error?"error":""},C.text))},$=C=>{v();const L=[],D=y("p",{class:"echo"},y("span",{class:"ps1"},p.prompt),` ${C}`);b(D);let H=!1;const q=Ip(C).map(_=>_.join(" "));for(let _=0;_<q.length;_+=1){n.heard?.((q[_]??"").split(" ")[0]??"");const[ae]=p.run(q[_]??"");if(ae){if(L.push(ae),T(ae),ae.html&&!ae.text&&(H=!0),ae.at&&!n.moveTo?.(ae.at))return vu.carry(q.slice(_+1).join(" && ")),window.location.assign(ae.at),L;if(ae.error)break}}return f(),k(),H?D.scrollIntoView({block:"start"}):window.scrollTo({top:document.documentElement.scrollHeight}),L},E=()=>{if(v(),r.value.trim()===""){x("help");return}const C=p.complete(r.value);C.length===1?x(C[0]??r.value):C.length>1&&(w=y("p",{class:"hint"},C.map(L=>L.split(" ").pop()).join("  ")),o.insertAdjacentElement("afterend",w),window.scrollTo({top:document.documentElement.scrollHeight}))};o.addEventListener("submit",C=>{C.preventDefault();const L=r.value.trim();x(""),L&&(g.add(L),$(L))});let I="";r.addEventListener("keydown",C=>{if(C.key==="Tab"&&!C.shiftKey)C.preventDefault(),E();else if(C.key==="ArrowUp")C.preventDefault(),x(g.previous(r.value));else if(C.key==="ArrowDown")C.preventDefault(),x(g.next(r.value));else if(C.key==="ArrowRight"&&r.selectionStart===r.value.length&&l.textContent)C.preventDefault(),x(r.value+l.textContent);else if(C.ctrlKey&&!C.metaKey&&!C.altKey){const L=rA(C.key,r.value,r.selectionStart??r.value.length,I);if(!L)return;C.preventDefault(),v(),x(L.line,L.caret),I=L.killed}else v()});for(const C of["input","keyup","click","focus","select"])r.addEventListener(C,k);let P=!0;r.addEventListener("input",()=>{P&&r.value!==""&&window.scrollTo({top:document.documentElement.scrollHeight}),P=r.value===""}),document.addEventListener("selectionchange",()=>{document.activeElement===r&&k()}),a.addEventListener("click",C=>{const L=C.target?.closest("a[data-run]");L?.dataset.run&&(C.preventDefault(),$(L.dataset.run))}),window.addEventListener("keydown",C=>{const L=C.target instanceof Element?C.target:null,D=L?.matches("input, textarea, select, [contenteditable]")??!1,H=C.key.length===1&&!C.ctrlKey&&!C.metaKey&&!C.altKey;D||!H||C.defaultPrevented||L?.closest("[data-bench]")||jf(r,s)||r.focus({preventScroll:!1})}),o.addEventListener("click",()=>r.focus()),h.addEventListener("click",()=>r.focus()),k();const N=vu.take();N&&$(N);const M=$A();if(M){for(const C of M.finished)C.trim()&&(g.add(C.trim()),$(C.trim()));x(M.unfinished),r.focus()}return{run:$,moveTo:C=>{p.moveTo(C)&&(a.replaceChildren(),f(),k())}}}function qa(t,e,n){if("refused"in t)return{summary:`Refused, nothing was run: ${t.refused}`,refused:!0};const{summary:s,data:a,route:o,source:r,refreshed:i}=t;return{summary:s,...a!==void 0&&{data:a},...o!==void 0&&{url:`${e}${o}`},...r!==void 0&&{source:r},...i!==void 0&&{refreshed:i},...n!==void 0&&{shown:n}}}const TA="Answers as JSON: summary, in words; data, the figures, each with its unit in its name; url, the page it is about; source and refreshed, for figures someone else publishes.",SA={type:"boolean",default:!0,description:"true puts it in front of the reader: the site goes to the page that has it, and what is there moves to what was asked. false answers and leaves the reader's page as it is."};function MA(t){const e=t.shows?" Unless told show: false, the reader is shown it too; the answer's shown says whether they were.":"",n=t.shows?{...t.inputSchema,properties:{...t.inputSchema.properties,show:SA}}:t.inputSchema;return{name:t.name,description:`${t.description} ${TA}${e}`,inputSchema:n,annotations:{readOnlyHint:t.readOnly}}}const AA={amp:"&",lt:"<",gt:">",quot:'"',"#39":"'",nbsp:" "};function EA(t){return t.text?t.text:t.html?t.html.replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/g,"").replace(/<\/(p|h[1-6]|li|tr|div|pre|dt|dd|figcaption|blockquote)>|<br\s*\/?>/g,`
`).replace(/<[^>]+>/g,"").replace(/&(amp|lt|gt|quot|#39|nbsp);/g,(e,n)=>AA[n]??"").split(`
`).map(e=>e.replace(/\s+/g," ").trim()).filter(Boolean).join(`
`):""}function OA(t,e,n){const s=`.app[data-app="${t}"]`,a=document.querySelector(s);return a||(e===void 0||!n(e)?null:document.querySelector(s))}function IA({show:t,route:e},{goTo:n}){if(!t)return!1;const s=OA(t.app,e,n);return s?(xi(s,t.values),s.scrollIntoView?.({behavior:"smooth",block:"start"}),!0):!1}function CA(t,e){const n=s=>JSON.stringify(s);return{...MA(t),async execute(s){if(!t.shows)return n(qa(await t.answer(s,e),e.origin));const{show:a=!0,...o}=s;if(typeof a!="boolean")return n(qa({refused:`show: ${String(a)} is not true or false`},e.origin));const r=await t.answer(o,e);return n(qa(r,e.origin,!("refused"in r)&&a&&IA(r,e)))}}}function NA({run:t,origin:e}){return{name:"shell",description:"Runs a line at this site's prompt, as if the reader had typed it, and they see it echoed and answered. The site is laid out as directories of pages: ls, cd, cat README.md, find, grep and help work over it, and every program is a command too. Commands chain with &&. To read or search without the reader seeing it, read and search do. Answers as JSON: summary, what the line printed.",inputSchema:{type:"object",properties:{line:{type:"string",description:"the line to run, e.g. `cd projects && ls`"}},required:["line"],additionalProperties:!1},async execute(n){const s=t(String(n.line??"")),a=s.map(EA).filter(Boolean).join(`

`);return JSON.stringify(qa(s.some(o=>o.error)?{refused:a}:{summary:a},e,!0))}}}function jA(t,e){if(!t)return()=>{};const n=new AbortController,s=[...e.tools.map(a=>CA(a,e)),NA(e)];for(const a of s)t.registerTool(a,{signal:n.signal});return()=>{n.abort();for(const a of s)t.unregisterTool?.(a.name)}}function LA(t,e){return t.flatMap(n=>Object.entries(n.benches??{})).find(([n])=>e(n))?.[1]}function PA(t,e){return t.flatMap(n=>Object.entries(n.words??{})).find(([n])=>e(n))?.[1]}const Qr=6,ku=t=>t===!0||t==="yes"||t==="true"||t==="on"||t===1;function FA(t){const{rows:e,columns:n}=t,s=n.slice(0,Qr).map(o=>o.name).join(", "),a=n.length>Qr?` +${n.length-Qr}`:"";return`${e.length} ${e.length===1?"row":"rows"} · ${s}${a}`}const BA=[{name:"number",label:"a number",colour:"--bp-number",describe:t=>se(Number(t))},{name:"text",label:"some words",colour:"--bp-text",describe:t=>`“${String(t)}”`},{name:"flag",label:"yes or no",colour:"--bp-flag",describe:t=>ku(t)?"yes":"no"},{name:"table",label:"a table",colour:"--bp-table",describe:FA},{name:"value",label:"a dial's value",plain:{label:"a setting's value"},colour:"--bp-value",describe:t=>typeof t=="number"?se(t):String(t),becomes:{number:t=>Number(t),text:t=>String(t),flag:ku}}];function $u(t,e){const n=new Map;for(const s of t){if(n.has(s.name))throw new Error(`two ${e} are called ${s.name}`);n.set(s.name,s)}return n}function Np(t,e){return{kinds:$u(t,"kinds of node"),types:$u(e,"kinds of wire")}}const jp=t=>t.length<2?t.join(""):`${t.slice(0,-1).join(", ")} or ${t.at(-1)}`;function RA(t,e){if("choices"in t){if(e===void 0)return{value:t.initial};const s=An(String(e)),a=t.choices.find(o=>An(o)===s);return a===void 0?{error:`${t.name}: ${String(e)} is not one of ${jp(t.choices.map(An))}`}:{value:a}}const n=e===void 0?t.initial:typeof e=="number"?e:typeof e=="string"&&e.trim()!==""?Number(e):Number.NaN;return Number.isFinite(n)?n<t.min||n>t.max?{error:`${t.name}: ${n} is outside ${t.min} to ${t.max}`}:{value:n}:{error:`${t.name}: ${String(e)} is not a number`}}function Tl(t,e){const n=t.parameters.map(o=>o.name),s=Object.keys(e).find(o=>!n.includes(o));if(s!==void 0)return{error:`no option ${s}: choose ${jp(n)}`};const a={};for(const o of t.parameters){const r=RA(o,e[o.name]);if("error"in r)return r;a[o.name]=r.value}return{values:a}}const $t=t=>t.join("-").replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase().replace(/[^a-z0-9-]+/g,"-"),xu=(t,e)=>e.reduce((n,s)=>n&&typeof n=="object"?n[s]:void 0,t);function DA(t){const e=t[0]??{},n=Object.entries(e).flatMap(([a,o])=>typeof o=="number"?[{name:a,kind:"number"}]:typeof o=="string"?[{name:a,kind:"text"}]:[]),s=t.map(a=>Object.fromEntries(n.map(o=>[o.name,a[o.name]??null])));return{columns:n,rows:s}}function Lp(t,e=[]){return typeof t=="number"?[{pin:{name:$t(e),label:$t(e).replace(/-/g," "),type:"number"},path:e}]:typeof t=="boolean"?[{pin:{name:$t(e),label:$t(e).replace(/-/g," "),type:"flag"},path:e}]:typeof t=="string"?[{pin:{name:$t(e),label:$t(e).replace(/-/g," "),type:"text"},path:e}]:Array.isArray(t)?t.length>0&&typeof t[0]=="object"?[{pin:{name:$t(e),label:$t(e).replace(/-/g," "),type:"table"},path:e}]:[]:t&&typeof t=="object"?Object.entries(t).flatMap(([n,s])=>Lp(s,[...e,n])):[]}const WA=t=>`${t.charAt(0).toUpperCase()}${t.slice(1).replace(/-/g," ")}`;function HA(t){const e=Lp(t.run(wl(t)).data);return{name:t.name,title:WA(t.name),role:"paint",shelf:"Programs",summary:`${t.summary.charAt(0).toUpperCase()}${t.summary.slice(1)}: the program of its page, as a node.`,plain:{summary:`${t.summary.charAt(0).toUpperCase()}${t.summary.slice(1)}: the program of its page, as a box.`},inputs:t.parameters.map(n=>"choices"in n?{name:n.name,label:n.label.toLowerCase(),type:"text",initial:n.initial,hint:n.description,editor:{kind:"choice",choices:n.choices.map(s=>({value:s,label:s}))}}:{name:n.name,label:n.label.toLowerCase(),type:"number",initial:n.initial,hint:n.description,editor:{kind:"number",min:n.min,max:n.max,step:n.step,...n.show&&{show:n.show}}}),outputs:e.map(n=>n.pin),run:n=>{const s=Tl(t,n);if("error"in s)throw new Error(s.error);const a=t.run(s.values);return{outputs:Object.fromEntries(e.map(({pin:r,path:i})=>[r.name,r.type==="table"?DA(xu(a.data,i)??[]):xu(a.data,i)??void 0])),painting:{html:a.html,caption:a.text.split(`
`)[0]??""}}}}}function Pp(t){const e=t.flatMap(n=>n.programs??[]).map(HA);return Np([...uf,...t.flatMap(n=>n.nodes??[]),...e],[...BA,...t.flatMap(n=>n.pinTypes??[])])}const qA=/^##\s+(.*)$/,Tu=/^#(?!#)\s?(.*)$/;function zA(t){const e=[{title:"",lines:[]}];for(const n of t.split(`
`)){const s=qA.exec(n.trim());s?e.push({title:s[1]?.trim()??"",lines:[]}):e.at(-1)?.lines.push(n)}return e.flatMap(({title:n,lines:s})=>{const a=s.findIndex(i=>i.trim()&&!Tu.test(i.trim()));if(!n&&a===-1)return[];const r=(a===-1?s:s.slice(0,a)).map(i=>Tu.exec(i.trim())?.[1]?.trim()).filter(Boolean).join(" ");return[{title:n,slug:Tp(n),about:r,text:a===-1?"":s.slice(a).join(`
`).trim()}]})}function GA(t){let e=2166136261;for(let n=0;n<t.length;n+=1)e^=t.charCodeAt(n),e=Math.imul(e,16777619)>>>0;return e.toString(36)}function _A(t){const e=new TextEncoder().encode(t);let n="";for(const s of e)n+=String.fromCharCode(s);return btoa(n).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function UA(t){return Np([...t.kinds.values()].map(e=>e.plain?{...e,...e.plain}:e),[...t.types.values()].map(e=>e.plain?{...e,...e.plain}:e))}function YA(t){try{const e=atob(t.replace(/-/g,"+").replace(/_/g,"/"));return new TextDecoder("utf-8",{fatal:!0}).decode(Uint8Array.from(e,n=>n.charCodeAt(0)))}catch{return null}}class JA{constructor(e){this.fetchText=e}fetchText;held=new Map;listeners=new Set;read=e=>{const n=this.held.get(e);if(n?.state==="here")return n.text;throw n?.state==="missing"?new Error(`there is no ${e}`):(n||(this.held.set(e,{state:"coming"}),this.fetchText(e).then(s=>this.settle(e,{state:"here",text:s}),()=>this.settle(e,{state:"missing"}))),new wo(e))};listen(e){return this.listeners.add(e),()=>this.listeners.delete(e)}settle(e,n){this.held.set(e,n);for(const s of this.listeners)s()}}const ei="blueprint:";class KA{constructor(e){this.storage=e}storage;get(e){try{return this.storage()?.getItem(ei+e)??null}catch{return null}}set(e,n){try{this.storage()?.setItem(ei+e,n)}catch{}}forget(e){try{this.storage()?.removeItem(ei+e)}catch{}}}function VA(t,e,n){const s=new Map;let a=t;for(const i of t.nodes.filter(l=>e.includes(l.id))){const l=Cs(a,i.kind);s.set(i.id,l);const c={...i,id:l,x:i.x+n,y:i.y+n};a={...a,nodes:[...a.nodes,c]}}const r=t.wires.filter(({from:i,to:l})=>s.has(i.node)&&s.has(l.node)).map(({from:i,to:l})=>({from:{...i,node:s.get(i.node)??i.node},to:{...l,node:s.get(l.node)??l.node}}));return{blueprint:{...a,wires:[...a.wires,...r]},ids:[...s.values()]}}const XA=.7;function Su(t,e,n,s){const a=new Set(e);return{...t,nodes:t.nodes.map(o=>a.has(o.id)?{...o,x:o.x+n,y:o.y+s}:o)}}const ZA=60,xt=t=>Math.round(t*10)/10;function ti(t,e){const n=Math.max(ZA,Math.abs(e.x-t.x)/2);return`M${xt(t.x)} ${xt(t.y)} C${xt(t.x+n)} ${xt(t.y)} ${xt(e.x-n)} ${xt(e.y)} ${xt(e.x)} ${xt(e.y)}`}const Mu=.25,QA=2;function Au(t,e,n,s){return t<s?s-t:e>n-s?-Math.min(e-(n-s),t-s):0}class eE{constructor(e=0,n=0,s=1){this.x=e,this.y=n,this.zoom=s}x;y;zoom;fitted=!1;toWorld(e,n){return{x:(e-this.x)/this.zoom,y:(n-this.y)/this.zoom}}zoomAt(e,n,s){const a=Math.min(QA,Math.max(Mu,this.zoom*s)),o=this.toWorld(e,n);this.zoom=a,this.moveTo(e-o.x*a,n-o.y*a),this.fitted=!1}panBy(e,n){this.moveTo(this.x+e,this.y+n)}moveTo(e,n){e===this.x&&n===this.y||(this.x=e,this.y=n,this.fitted=!1)}fit({bounds:e,least:n=Mu,chosen:s},a,o=32){if(e.width<=0||a.width<=0||a.height<=0)return;const r=Math.min((a.width-o*2)/e.width,(a.height-o*2)/e.height),i=Math.min(1,Math.max(n,r));this.zoom=i,this.fitted=!0,i<=r?(this.x=(a.width-e.width*i)/2-e.x*i,this.y=(a.height-e.height*i)/2-e.y*i):s?(this.x=a.width/2-(s.x+s.width/2)*i,this.y=a.height/2-(s.y+s.height/2)*i):(this.x=o-e.x*i,this.y=e.height*i<=a.height-o*2?(a.height-e.height*i)/2-e.y*i:o-e.y*i)}resized(e,n,s){if(this.fitted&&s)return this.fit(s,n);if(e.width<=0||e.height<=0)return;const a=this.toWorld(e.width/2,e.height/2);this.x=n.width/2-a.x*this.zoom,this.y=n.height/2-a.y*this.zoom}reveal(e,n,s=24){n.width<=0||n.height<=0||this.panBy(Au(e.x*this.zoom+this.x,(e.x+e.width)*this.zoom+this.x,n.width,s),Au(e.y*this.zoom+this.y,(e.y+e.height)*this.zoom+this.y,n.height,s))}centre(e,n){this.moveTo(n.width/2-e.x*this.zoom,n.height/2-e.y*this.zoom)}pinch(e,n){const s=([i,l])=>({x:(i.x+l.x)/2,y:(i.y+l.y)/2}),a=([i,l])=>Math.hypot(i.x-l.x,i.y-l.y),[o,r]=[s(e),s(n)];this.zoomAt(o.x,o.y,a(n)/Math.max(1,a(e))),this.panBy(r.x-o.x,r.y-o.y)}}function Eu(t,e,n=14){let s=null,a=n;for(const{id:o,box:r,shape:i}of t.nodes)for(const[l,c]of[["input",i.inputs],["output",i.outputs]])for(const[h,d]of c){const u=Math.hypot(r.x+d.x-e.x,r.y+d.y-e.y);u<=a&&(a=u,s={node:o,pin:h,side:l})}return s}function Ou(t,e,n,s){const a=ml(t,e,n);if(a===null)return null;if(n.from.node===n.to.node)return s.refused.itself;const o=t.nodes.find(r=>r.id===n.to.node);return o&&e.kinds.get(o.kind)?.role==="dial"?s.refused.dial:a}function Iu(t){if(t.length===0)return null;const e=Math.min(...t.map(o=>o.x)),n=Math.min(...t.map(o=>o.y)),s=Math.max(...t.map(o=>o.x+o.width)),a=Math.max(...t.map(o=>o.y+o.height));return{x:e,y:n,width:s-e,height:a-n}}function Cu(t,e){const n=new Map(t.nodes.map(h=>[h.id,h])),s=h=>e.kinds.get(n.get(h)?.kind??""),a=(h,d,u)=>{const m=s(h),f=(u==="input"?m?.inputs:m?.outputs)?.find(g=>g.name===d);if(!f)return null;const p="hint"in f?f.hint:void 0;return{label:f.label||f.name,type:f.type,...p&&{hint:p}}},o=t.nodes.map(h=>{const d=Xt(e.kinds.get(h.kind));return{id:h.id,box:{x:h.x,y:h.y,width:d.width,height:d.height},shape:d}}),r=new Map(o.map(h=>[h.id,h])),i=(h,d,u)=>{const m=r.get(h),f=m?.shape[u==="input"?"inputs":"outputs"].get(d);return m&&f?{x:m.box.x+f.x,y:m.box.y+f.y}:null},l=t.wires.flatMap(h=>{const[d,u]=[i(h.from.node,h.from.pin,"output"),i(h.to.node,h.to.pin,"input")];return d&&u?[{wire:h,from:d,to:u,type:a(h.from.node,h.from.pin,"output")?.type??"value"}]:[]}),c=(h,d)=>new Set(t.wires.filter(u=>u[d].node===h).map(u=>u[d].pin));return{nodes:o,wires:l,bounds:Iu(o.map(({box:h})=>h)),pin:i,around:h=>Iu([...h].flatMap(d=>r.get(d)?.box??[])),within:h=>o.filter(({box:d})=>d.x<h.x+h.width&&d.x+d.width>h.x&&d.y<h.y+h.height&&d.y+d.height>h.y).map(({id:d})=>d),wiredInto:h=>c(h,"to"),wiredOutOf:h=>c(h,"from"),title:h=>n.get(h)?.title??s(h)?.title??n.get(h)?.kind??h,declared:a}}const Ca=12,tE=Te.row*2;function nE(t,e,n){const s=Math.round(e.x),a=t.nodes.map(({box:r})=>r).filter(r=>s+n.width+Ca>r.x&&r.x+r.width+Ca>s),o=r=>a.every(i=>r+n.height+Ca<=i.y||i.y+i.height+Ca<=r);for(let r=0;;r+=1){const i=Math.round(e.y+(r%2===1?1:-1)*Math.ceil(r/2)*tE);if(o(i))return{x:s,y:i}}}const sE=80,Fp=48;function ni(t,e,n){return nE(t,aE(t,e,n),n)}function aE(t,e,n){return"after"in e?oE(t,e,n):"before"in e?rE(t,e,n):{x:e.at.x,y:e.at.y-Te.header/2}}function oE(t,{after:e,into:n,at:s},a){const o=t.around(e.map(h=>h.node)),r=a.inputs.get(n)?.y??Te.header/2;if(!o)return s?{x:s.x,y:s.y-r}:{x:0,y:0};const i=o.x+o.width;if(s)return{x:Math.max(s.x,i+Fp),y:s.y-r};const[l]=e,c=l?t.pin(l.node,l.pin,"output"):null;return{x:i+sE,y:(c?.y??o.y)-r}}function rE(t,{before:e,out:n,at:s},a){const o=t.around([e.node]),r=a.outputs.get(n)?.y??Te.header/2;if(!o)return s?{x:s.x-a.width,y:s.y-r}:{x:0,y:0};const i=o.x-Fp-a.width;return s?{x:Math.min(s.x-a.width,i),y:s.y-r}:{x:i,y:(t.pin(e.node,e.pin,"input")?.y??o.y)-r}}class iE{constructor(e,n=Lt){this.take=e,this.phrases=n}take;phrases;element=y("div",{class:"wb-next",role:"toolbar","aria-label":"What could come next"});shown=null;show(e,n){const s=e?this.phrases.next.nothingAfter(e.title):this.phrases.next.rest,a=JSON.stringify([e,s,n]);a!==this.shown&&(this.shown=a,this.element.replaceChildren(y("span",{class:"wb-next-said"},this.phrases.next.said),...!e||n.length===0?[y("span",{class:"wb-next-rest"},s)]:n.map(({label:o,kind:r})=>{const i=y("button",{type:"button",title:this.phrases.next.take(r)},o);return i.addEventListener("click",()=>this.take(e.id,o)),i})))}}const lE=new Set(["number","text","flag"]);class hE{constructor(e,n,s,a){this.kit=e,this.id=n,this.hands=s,this.phrases=a,this.title=y("span",{class:"wb-title"}),this.kindSaid=y("span",{class:"wb-kind"}),this.foot=y("footer",{class:"wb-foot"}),this.element=y("div",{class:"wb-node","data-node":n}),this.title.addEventListener("dblclick",()=>this.renaming())}kit;id;hands;phrases;element;title;kindSaid;foot;rows=new Map;outs=new Map;kind="";show({node:e,result:n,wiredIn:s,wiredOut:a,editors:o,selected:r,foot:i,holder:l}){const c=this.kit.kinds.get(e.kind);this.kind!==e.kind&&this.build(e);const h=Xt(c),d=i!==void 0&&(n===void 0||n.state==="done")?{said:i,trouble:!1}:ll(n,e.kind,this.phrases,l);this.element.className=["wb-node",`wb-role-${c?.role??"unknown"}`,r?"selected":"",d.trouble?"trouble":"",n?.state==="waiting"?"waiting":""].filter(Boolean).join(" "),this.element.style.left=`${e.x}px`,this.element.style.top=`${e.y}px`,this.element.style.width=`${h.width}px`,this.element.style.height=`${h.height}px`,this.title.getAttribute("contenteditable")!=="true"&&(this.title.textContent=e.title??c?.title??e.kind),this.kindSaid.textContent=e.title!==void 0&&c&&e.title!==c.title?c.title:"",this.foot.textContent=d.said,this.foot.title=d.said;for(const[m,f]of this.outs)f.classList.toggle("open",!a.has(m));const u=n?.state==="done"?n.settled:{};for(const m of c?.inputs??[]){const f=this.rows.get(m.name);if(!f)continue;const p=s.has(m.name);f.pin.classList.toggle("open",!p),f.row.classList.toggle("wired",p);const g=o.get(m.name);p||!g?f.input.clear():this.showControl(e,m,f.input,g,u[m.name])}}build(e){const n=this.kit.kinds.get(e.kind);this.kind=e.kind,this.rows.clear(),this.outs.clear();const s=c=>`var(${this.kit.types.get(c)?.colour??"--dim"})`,a=(n?.outputs??[]).map(c=>{const h=y("span",{class:"wb-pin open","data-pin":c.name,"data-side":"output",style:`--pin: ${s(c.type)}`,title:this.phrases.pin({name:c.label||c.name,type:this.kit.types.get(c.type)?.label??c.type,side:"output"})});this.outs.set(c.name,h);const d=y("button",{type:"button",class:"wb-label wb-peek",title:`Look at what it gives: ${this.kit.types.get(c.type)?.label??c.type}`},c.label);return d.addEventListener("click",()=>this.hands.peek(this.id,c.name,d)),y("div",{class:"wb-row wb-out"},d,h)}),o=Xt(n),r=(n?.inputs??[]).map(c=>{const h=y("span",{class:"wb-pin open","data-pin":c.name,"data-side":"input",style:`--pin: ${s(c.type)}`,title:this.phrases.pin({name:c.label||c.name,type:this.kit.types.get(c.type)?.label??c.type,side:"input",...c.hint&&{hint:c.hint}})}),d=y("span",{class:"wb-edit"}),u=y("div",{class:"wb-row wb-in",style:`height: calc(var(--bp-row) * ${o.rows.get(c.name)??1})`},h,c.label?y("span",{class:"wb-label"},c.label):null,d);return this.rows.set(c.name,{row:u,pin:h,input:new hl(d)}),u}),i=y("button",{type:"button",class:"wb-rename",title:"Give it a name of its own (or double-click its title)","aria-label":this.phrases.nodes.rename},"✎");i.addEventListener("click",()=>this.renaming());const l=y("header",{class:"wb-head",title:n?.summary??this.phrases.nodes.unknown(e.kind)},y("span",{class:"wb-glyph","aria-hidden":"true"}),this.title,this.kindSaid,i);this.element.replaceChildren(l,...a,...r,this.foot)}showControl(e,n,s,a,o){const r=a.kind==="choice"||a.kind==="flag",i=o??n.initial,l=n.label||n.name,c=this.kit.kinds.get(e.kind)?.role,h=()=>{const d=y("button",{type:"button",class:"wb-promote",title:this.phrases.nodes.promote,"aria-label":this.phrases.nodes.promoteLabel(l)},"◉");return d.addEventListener("click",()=>this.hands.promote(this.id,n.name)),[d]};s.show({editor:a,value:e.values[n.name]??(r?n.initial:void 0),options:{style:"inline",optional:n.optional===!0||!r&&n.initial!==void 0,...i!==void 0&&{settled:String(i)},label:l,changed:(d,u)=>this.hands.write(this.id,n.name,d,u)},...lE.has(n.type)&&c!=="dial"&&c!=="note"&&{beside:h}})}renaming(){const e=this.title.textContent??"",n=jt(this.title.ownerDocument);this.title.setAttribute("contenteditable","true"),this.title.focus(),this.title.ownerDocument.getSelection()?.selectAllChildren(this.title);const s=r=>{this.title.removeEventListener("blur",a),this.title.removeEventListener("keydown",o),n(this.title),this.title.removeAttribute("contenteditable"),r&&this.title.textContent!==e?this.hands.rename(this.id,this.title.textContent??""):this.title.textContent=e},a=()=>s(!0),o=r=>{r.key==="Enter"?(r.preventDefault(),s(!0)):r.key==="Escape"&&s(!1),r.stopPropagation()};this.title.addEventListener("blur",a),this.title.addEventListener("keydown",o)}}function cE(t,e,n,s){const a=y("button",{type:"button",class:"wb-help-close","aria-label":"Close"},"✕"),o=y("div",{class:"wb-peek-body"});o.innerHTML=n;const r=y("div",{class:"wb-peek-panel",role:"dialog","aria-label":e},a,y("p",{class:"wb-peek-title"},e),o),i=t.getBoundingClientRect(),l=s.getBoundingClientRect();r.style.left=`${Math.round(Math.max(4,Math.min(l.right-i.left+10,i.width-400)))}px`,r.style.top=`${Math.round(Math.max(4,Math.min(l.top-i.top-10,i.height-240)))}px`;const c=t.ownerDocument,h=jt(c),d=()=>{h(r),r.remove(),c.removeEventListener("pointerdown",u,!0),c.removeEventListener("keydown",m,!0)},u=f=>{r.contains(f.target)||d()},m=f=>{f.key==="Escape"&&(f.stopPropagation(),d())};return a.addEventListener("click",d),r.addEventListener("wheel",f=>f.stopPropagation()),t.append(r),c.addEventListener("pointerdown",u,!0),c.addEventListener("keydown",m,!0),d}function dE(t,e=Lt){const n=t.told||t.chosen||null,s=t.fingers&&!t.focused,a=t.guide??(n&&s?`${e.begin.fingers} ${n}`:n);return{said:a??(t.fingers?s?e.begin.fingers:e.begin.taps:e.begin.hand),resting:a===null,pointed:t.pointed??""}}function Nu(t,e,n=!1){t.title===e&&!n||(t.textContent=n&&t.textContent===e?`${e} `:e,t.title=e)}class uE{constructor(e=Lt){this.phrases=e,this.show(this.last)}phrases;said=y("p",{class:"wb-status","aria-live":"polite"});pointed=y("p",{class:"wb-pointed"});element=y("div",{class:"wb-signs"},this.said,this.pointed);last={told:"",guide:null,chosen:null,fingers:!1,focused:!1};pointerSaid=null;tellings=0;show(e,n=this.tellings){const s=n!==this.tellings&&e.told!==""&&e.guide===null;this.tellings=n,this.last=e;const a=dE({...e,pointed:this.pointerSaid},this.phrases);Nu(this.said,a.said,s),this.said.classList.toggle("resting",a.resting),Nu(this.pointed,a.pointed)}point(e){this.pointerSaid=e,this.show(this.last)}}const si="http://www.w3.org/2000/svg",ai={narrow:280,side:580},oi={page:"Fit the whole blueprint into view (F)",focused:"Fit as much of the blueprint into view as can be read (F)"},mE=200;class fE{constructor(e,n){this.setting=e;const s=Lt.in(n);this.phrases=s,this.work=new vf(e,()=>this.drawn(),{positions:!0},s),this.next=new iE((l,c)=>this.follow(l,c),s),this.signs=new uE(s),this.wires=document.createElementNS(si,"svg"),this.wires.classList.add("wb-wires"),this.nodes=y("div",{class:"wb-nodes"}),this.world=y("div",{class:"wb-world"},this.wires,this.nodes),this.marquee=y("div",{class:"wb-marquee",hidden:!0}),this.canvas=y("div",{class:"wb-canvas",tabindex:0,role:"application","aria-label":s.bench.canvasLabel},this.world,this.marquee,y("p",{class:"wb-blank"},this.touching()?s.blank.fingers:s.blank.hand)),this.about=y("p",{class:"bp-about wb-about"}),this.board=new Xm({turn:(l,c,h)=>this.write(l,"value",c,h),find:l=>this.find(l),point:l=>this.point(l),rename:(l,c)=>this.edit(wi(this.work.now,l,c))},s,["bars","lines","scatter"].map(l=>e.kit.kinds.get(l)?.title??l));const a=(l,c,h,d="")=>{const u=y("button",{type:"button",title:c,"aria-label":c,class:d},l);return u.addEventListener("click",h),u};this.buttons={undo:a("Undo","Undo (Ctrl+Z)",()=>this.step("undo")),redo:a("Redo","Redo (Ctrl+Shift+Z)",()=>this.step("redo")),reset:a("Reset","Reset the blueprint to what the page wrote",()=>this.reset()),fit:a("Fit",oi.page,()=>this.fit()),full:a("Full screen","Full screen: work on it on the whole window (Esc gives the page back)",()=>this.focus.enter(this.buttons.full),"wb-full-button"),back:a("← Back to the page","Back to the page (Esc)",()=>this.focus.leave(),"wb-back"),browserFull:a("⤢","Hide the browser's own frame too",()=>this.focus.toggleBrowserFull(),"wb-browser-full")};const o=e.examples.length>1?[a("Examples","Open another of the page's examples here",()=>this.toggleExamples(),"wb-examples-button")]:[],r=a("Work on it","Work on it on the whole window, with your fingers",()=>this.focus.enter(r),"wb-work-on"),i=y("div",{class:"wb-bar",role:"toolbar","aria-label":"Blueprint"},this.buttons.back,...o,a(s.bench.add,s.bench.addTitle,()=>this.openMenu(null,void 0),"wb-add"),this.buttons.undo,this.buttons.redo,a("Tidy",s.bench.tidyTitle,()=>this.tidy()),this.buttons.fit,a("Text","The blueprint as text, to read, copy or write",()=>this.toggleText()),a("Link","Copy a link to the blueprint as it is now",()=>{this.share()}),this.buttons.reset,a("?","Help: how to use it",()=>this.toggleHelp(),"wb-help-button"),this.buttons.browserFull,this.buttons.full);this.element=y("div",{class:"workbench","data-bench":"workbench"},i,this.about,y("div",{class:"wb-main"},y("div",{class:"wb-stage"},this.canvas,this.signs.element,r,this.next.element),this.board.element));for(const[l,c]of Object.entries(Te))this.element.style.setProperty(`--bp-${l}`,`${c}px`);this.focus=new Zm(this.element,{title:()=>this.work.example.title,dismiss:()=>this.dismiss(),home:()=>this.canvas,wake:()=>this.wake(),changed:()=>this.focusChanged()}),this.focusChanged(),this.roomWatched=typeof ResizeObserver=="function"?new ResizeObserver(()=>this.roomChanged()):void 0,this.roomWatched?.observe(this.canvas),this.listen(),this.work.still&&this.board.showStill(this.work.still),this.tellAbout(),this.render()}setting;element;work;preview=null;selection=new Set;chosenWire=null;gesture=null;wheeling={at:Number.NEGATIVE_INFINITY,onCanvas:!1};camera=new eE;canvas;world;wires;nodes;marquee;next;signs;menuSaid=null;saidBy=null;about;board;views=new Map;buttons;focus;room=null;roomWatched;closeMenu=null;closePeek=null;panels=new kf;pinches=new Map;seen=null;scened=null;keyDoes={add:()=>this.openMenu(null,void 0),fit:()=>this.fit(),remove:()=>this.remove(),undo:()=>this.step("undo"),redo:()=>this.step("redo"),duplicate:()=>this.duplicate(),all:()=>{this.choose(this.work.now.nodes.map(e=>e.id)),this.render()}};phrases;open(e){e!==this.work.example&&(this.forgetHand(),this.work.open(e),this.tellAbout(),this.focus.relabel(),this.fit())}dismiss(){if(this.closeMenu)return this.closeMenu(),!0;if(this.canvas.querySelector(".wb-peek-panel"))return this.closePeek?.(),!0;if(this.panels.close())return!0;if(this.gesture)return this.stopGesture(),!0;const e=document.activeElement;if(e&&e!==this.canvas&&this.element.contains(e)&&this.keyedOn(e)==="field"){if(this.canvas.contains(e))return this.canvas.focus({preventScroll:!0}),!0;if(!this.focus.open)return!1}return this.selection.size>0||this.chosenWire?(this.choose([]),this.render(),!0):!1}forgetHand(){this.closeMenu?.(),this.closePeek?.(),this.element.querySelector(".wb-examples, .wb-text, .wb-help")?.contains(document.activeElement)&&this.canvas.focus({preventScroll:!0}),this.panels.close(),this.dropGesture(),this.selection.clear(),this.chosenWire=null}stopGesture(){const{gesture:e}=this;this.dropGesture(),e?.kind==="marquee"&&(this.selection=new Set(e.base)),this.render()}putAway(){this.closeMenu?.(),this.closePeek?.(),this.panels.kind!=="text"&&this.panels.close(),this.gesture&&this.stopGesture()}dropGesture(){this.gesture?.kind==="wire"&&this.signs.point(null),this.gesture=null,this.preview=null,this.marquee.hidden=!0,this.clearFits()}tellAbout(){const{title:e,about:n}=this.work.example;this.about.hidden=!e,this.about.title=n,this.about.replaceChildren(y("strong",{},e),n?` ${n}`:"")}ask(e){this.forgetHand(),this.work.ask(e),this.fit()}wake(){this.work.wake()}get blueprint(){return this.preview??this.work.now}get scene(){const{blueprint:e}=this;return this.scened?.blueprint!==e&&(this.scened={blueprint:e,scene:Cu(e,this.setting.kit)}),this.scened.scene}placed(){this.fit()}stop(){this.work.stop(),this.forgetHand(),this.focus.stop(),this.roomWatched?.disconnect()}edit(e){this.preview=null,this.work.edit(e)}drawn(){const{nodes:e,wires:n}=this.work.now,s=new Set(e.map(o=>o.id));this.selection=new Set([...this.selection].filter(o=>s.has(o)));const a=this.chosenWire;a&&!n.some(({from:o,to:r})=>o.node===a.from.node&&o.pin===a.from.pin&&r.node===a.to.node&&r.pin===a.to.pin)&&(this.chosenWire=null),this.render()}step(e){this.preview=null,e==="undo"?this.work.undo():this.work.redo()}reset(){this.work.reset(),this.fit()}render(){const e=this.element.contains(document.activeElement),n=this.blueprint,{kit:s}=this.setting,a=new Map(this.work.dials().map(r=>[r.node,r])),o=new Set;for(const r of n.nodes){o.add(r.id);let i=this.views.get(r.id);i||(i=new hE(s,r.id,{write:(h,d,u,m)=>this.write(h,d,u,m),promote:(h,d)=>this.promote(h,d),rename:(h,d)=>this.edit(wi(this.work.now,h,d)),peek:(h,d,u)=>this.peek(h,d,u)},this.phrases),this.views.set(r.id,i),this.nodes.append(i.element));const l=a.get(r.id),c=this.work.evaluation.get(r.id);i.show({node:r,result:c,wiredIn:this.scene.wiredInto(r.id),wiredOut:this.scene.wiredOutOf(r.id),editors:l?new Map([["value",l.editor]]):this.work.editorsOf(r),selected:this.selection.has(r.id),...l&&{foot:this.phrases.bench.dialFoot(l.said)},...c?.state==="blocked"&&{holder:this.scene.title(c.by)}})}for(const[r,i]of this.views)o.has(r)||(i.element.remove(),this.views.delete(r));this.drawWires(),this.gesture||this.offerNext(),(this.work.ran||!this.work.still)&&this.board.show(this.work.dials(),this.work.cards()),this.canvas.classList.toggle("blank",n.nodes.length===0),this.buttons.undo.disabled=!this.work.canUndo,this.buttons.redo.disabled=!this.work.canRedo,this.buttons.reset.disabled=!this.work.own,this.showSigns(),e&&Ym(this.element,this.canvas)}drawWires(){const{kit:e}=this.setting,n=[];for(const{wire:a,from:o,to:r,type:i}of this.scene.wires){const l=ti(o,r),c=this.chosenWire?.to.node===a.to.node&&this.chosenWire.to.pin===a.to.pin,h=this.work.evaluation.get(a.from.node)?.state!=="done";n.push(this.path(l,`wb-wire${c?" chosen":""}${h?" idle":""}`,e.types.get(i)?.colour));const d=this.path(l,"wb-wire-hit");d.dataset.to=`${a.to.node}\0${a.to.pin}`;const u=this.carried(a);u&&d.append(Object.assign(document.createElementNS(si,"title"),{textContent:u})),n.push(d)}const s=this.gesture;if(s?.kind==="wire"){const a=this.scene.pin(s.end.node,s.end.pin,s.end.side);a&&n.push(this.path(s.end.side==="output"?ti(a,s.at):ti(s.at,a),"wb-wire dragging",e.types.get(s.type)?.colour))}this.wires.replaceChildren(...n)}offerNext(){const[e]=this.selection.size===1?[...this.selection]:[],n=e?this.work.nextFor(e).map(s=>({label:this.offerSaid(e,s),kind:this.setting.kit.kinds.get(s.kind)?.title??s.kind})):[];this.next.show(e?{id:e,title:this.scene.title(e)}:null,n)}follow(e,n){const s=this.work.nextFor(e).find(r=>this.offerSaid(e,r)===n);if(!s)return;const a=[{node:e,pin:s.from},...s.also?[s.also.from]:[]],o=this.work.follow(e,s,ni(this.scene,{after:a,into:s.into},Xt(this.setting.kit.kinds.get(s.kind))));this.choose([o]),this.reveal([o]),this.work.tell(this.phrases.added(this.scene.title(o),a.map(r=>this.scene.title(r.node))))}offerSaid(e,n){return n.kind==="readout"?this.phrases.next.shown(this.scene.declared(e,n.from,"output")?.label??n.from):n.label}carried(e){const{kit:n}=this.setting,s=this.work.evaluation.get(e.from.node);if(s?.state!=="done"||!(e.from.pin in s.outputs))return null;const a=this.scene.declared(e.from.node,e.from.pin,"output")?.type??"value",o=this.scene.declared(e.to.node,e.to.pin,"input")?.type,r=n.types.get(a);return this.phrases.carries(r?.label??a,r?r.describe(s.outputs[e.from.pin]):"",o&&o!==a?n.types.get(o)?.label??o:void 0)}peek(e,n,s){const{kit:a}=this.setting,o=this.work.now.nodes.find(h=>h.id===e),r=this.scene.declared(e,n,"output");if(!o||!r)return;const i=this.work.evaluation.get(e),l=()=>ll(i,o.kind,this.phrases,i?.state==="blocked"?this.scene.title(i.by):void 0).said,c=i?.state==="done"&&n in i.outputs?xf(i.outputs[n],r.type,a).html:j("p",{},l()||"It has not run yet.").html;this.closePeek?.(),this.closePeek=cE(this.canvas,this.phrases.gives(this.scene.title(e),r.label),c,s)}path(e,n,s){const a=document.createElementNS(si,"path");return a.setAttribute("d",e),a.setAttribute("class",n),s&&a.style.setProperty("--pin",`var(${s})`),a}applyCamera(){const{x:e,y:n,zoom:s}=this.camera;this.world.style.transform=`translate(${e}px, ${n}px) scale(${s})`,this.canvas.style.setProperty("--wb-x",`${e}px`),this.canvas.style.setProperty("--wb-y",`${n}px`),this.canvas.style.setProperty("--wb-zoom",String(s))}fit(){const e=this.canvas.getBoundingClientRect(),n=this.fitting();n&&this.camera.fit(n,e),e.width>0&&e.height>0&&(this.room={width:e.width,height:e.height}),this.applyCamera()}fitting(){const{bounds:e}=Cu(this.work.now,this.setting.kit);return e?{bounds:e,...this.focus.open&&{least:XA},chosen:this.scene.around(this.selection)}:null}roomChanged(){const e=this.canvas.getBoundingClientRect();if(e.width<=0||e.height<=0)return;const n=this.room;if(!n)return this.fit();n.width===e.width&&n.height===e.height||(this.room={width:e.width,height:e.height},this.camera.resized(n,this.room,this.fitting()),this.applyCamera())}focusChanged(){const{open:e}=this.focus;e||this.putAway();const n=e?oi.focused:oi.page;this.buttons.fit.title=n,this.buttons.fit.setAttribute("aria-label",n),this.buttons.back.hidden=!e,this.buttons.full.hidden=e,this.buttons.browserFull.hidden=!e||!this.focus.browserFullOffered,this.buttons.browserFull.setAttribute("aria-pressed",String(this.focus.browserFull)),this.showSigns()}showSigns(){this.signs.show({told:this.work.notice,guide:this.menuSaid,chosen:this.chosenWire?this.phrases.wireChosen:null,fingers:this.touching(),focused:this.focus.open},this.work.tellings)}pinSaid(e,n,s){return this.phrases.pinOf(this.scene.declared(e,n,s)?.label??n,this.scene.title(e))}write(e,n,s,a){this.preview=null,this.work.write(e,n,s,a)}promote(e,n){const{kit:s}=this.setting,a=this.work.now.nodes.find(l=>l.id===e),r=(a&&s.kinds.get(a.kind))?.inputs.find(l=>l.name===n);if(!a||!r)return;const i=this.work.promote(e,n,ni(this.scene,{before:{node:e,pin:n},out:"value"},Xt(s.kinds.get("dial"))));i!==null&&(this.choose([i]),this.reveal([i,e]),this.work.tell(this.phrases.dialled(r.label||n)))}tidy(){this.edit(vi(this.work.now,this.setting.kit)),this.fit()}remove(){if(this.selection.size>0){const e=[...this.selection].map(n=>this.scene.title(n));this.edit(Um(this.work.now,[...this.selection])),this.work.tell(this.phrases.takenAway(e))}else if(this.chosenWire){const{to:e}=this.chosenWire;this.chosenWire=null,this.unwire(e)}}unwire(e,n="input"){const s=this.work.now,a=Qa(s,e,n),o=s.wires.length-a.wires.length;if(o===0)return;const r=this.pinSaid(e.node,e.pin,n);this.edit(a),this.work.tell(n==="input"?this.phrases.unwired(r):this.phrases.unwiredOut(r,o))}duplicate(){if(this.selection.size===0)return;const{blueprint:e,ids:n}=VA(this.work.now,[...this.selection],30);this.choose(n),this.edit(e)}point(e){for(const[o,r]of this.views)r.element.classList.toggle("pointed",o===e);const n=e?this.work.now.nodes.find(o=>o.id===e):void 0,s=n&&this.setting.kit.kinds.get(n.kind);if(!n||!s)return this.signs.point(null);const a=this.work.now.wires.filter(o=>o.from.node===n.id).map(o=>this.pinSaid(o.to.node,o.to.pin,"input"));this.signs.point(s.role==="dial"?this.phrases.turns(n.title??this.phrases.bench.thisDial,a):this.phrases.comesFrom(n.title??s.title,s.title))}find(e){const n=this.scene.around([e]);n&&(this.choose([e]),this.camera.centre({x:n.x+n.width/2,y:n.y+n.height/2},this.canvas.getBoundingClientRect()),this.applyCamera(),this.render(),this.canvas.scrollIntoView?.({block:"nearest",behavior:"smooth"}))}openMenu(e,n,s,a){this.closeMenu?.();const o=this.canvas.getBoundingClientRect(),r=e??this.camera.toWorld(o.width/2-Te.width/2,o.height/4),i={left:r.x*this.camera.zoom+this.camera.x,top:r.y*this.camera.zoom+this.camera.y},l=Math.max(6,Math.min(i.top,o.height-280)),c=Math.max(200,Math.min(420,o.height-l-8)),h=o.width>=ai.side+16;let d=!1;this.menuSaid=n?this.phrases.choosingNext:this.phrases.choosing,this.showSigns(),this.closeMenu=mf(this.canvas,this.offeredKit(),{left:Math.max(4,Math.min(i.left,o.width-(h?ai.side:ai.narrow))),top:l,...o.height>0&&{height:c},side:h},n,u=>{d=!0,this.add(u,r,s),this.canvas.focus({preventScroll:!0})},u=>{this.closeMenu=null,this.menuSaid=null,!d&&a?(this.unwire(a.to),this.saidBy=u??null):d||(this.preview=null),this.render()},u=>this.seenIn(u.name),this.phrases)}offeredKit(){const{kit:e}=this.setting;return{kinds:new Map([...e.kinds].filter(([,n])=>this.work.offers(n))),types:e.types}}seenIn(e){if(!this.seen){this.seen=new Map;for(const n of this.setting.examples)for(const s of new Set(jn(n.text,this.setting.kit).blueprint.nodes.map(a=>a.kind)))this.seen.set(s,[...this.seen.get(s)??[],n.title])}return this.seen.get(e)??[]}add(e,n,s){const a=this.work.now,o=Cs(a,e.kind.name),r=s&&e.pin?s.side==="output"?{after:[s],into:e.pin,at:n}:{before:s,out:e.pin,at:n}:{at:n},i={id:o,kind:e.kind.name,...ni(this.scene,r,Xt(e.kind)),values:{}};let l=ko(a,i);s&&e.pin&&(l=en(l,s.side==="output"?{from:{node:s.node,pin:s.pin},to:{node:o,pin:e.pin}}:{from:{node:o,pin:e.pin},to:{node:s.node,pin:s.pin}}));const c=s&&e.pin?s:void 0,h=this.phrases.added(e.kind.title,c?.side==="output"?[this.scene.title(c.node)]:[],c?.side==="input"?this.pinSaid(c.node,c.pin,"input"):void 0);this.choose([o]),this.edit(l),this.reveal([o]),this.work.tell(h)}reveal(e){const n=this.scene.around(e);n&&(this.camera.reveal(n,this.canvas.getBoundingClientRect()),this.applyCamera())}toggleText(){this.panels.toggle("text",e=>ff(this.element,{text:this.work.text(),draft:this.work.draft,kit:this.setting.kit},{applied:n=>{const{blueprint:s}=jn(n,this.setting.kit),a=new Map(this.work.now.nodes.map(r=>[r.id,r])),o=s.nodes.every(r=>a.has(r.id));this.edit(o?{...s,nodes:s.nodes.map(r=>({...r,x:a.get(r.id)?.x??0,y:a.get(r.id)?.y??0}))}:vi(s,this.setting.kit)),o||this.fit()},kept:n=>this.work.keep(n)},e,this.phrases))}async share(){const e=this.work.link();try{await this.setting.copy(e),this.work.tell(this.phrases.linkCopied)}catch{this.work.tell(e)}}toggleExamples(){this.panels.toggle("examples",e=>Qm(this.element,this.setting.examples,this.work.example,n=>this.open(n),e))}toggleHelp(){this.panels.toggle("help",e=>ef(this.element,{label:"How to use it",lines:this.phrases.help},e))}touching(){return window.matchMedia?.("(pointer: coarse)").matches??!1}listen(){const e=this.canvas;e.addEventListener("pointerdown",n=>this.pressed(n)),e.addEventListener("pointermove",n=>this.moved(n)),e.addEventListener("pointerup",n=>this.released(n)),e.addEventListener("pointercancel",n=>{this.pinches.delete(n.pointerId),this.dropGesture(),this.render()}),e.addEventListener("dblclick",n=>{this.onBackground(n.target)&&this.openMenu(this.pointOf(n),void 0)}),e.addEventListener("contextmenu",n=>{this.onBackground(n.target)&&(n.preventDefault(),this.openMenu(this.pointOf(n),void 0))}),this.element.addEventListener("wheel",n=>{n.timeStamp-this.wheeling.at>mE&&(this.wheeling.onCanvas=e.contains(n.target)),this.wheeling.at=n.timeStamp},{capture:!0,passive:!0}),e.addEventListener("wheel",n=>{if(n.target.closest(".wb-menu")||!this.wheeling.onCanvas)return;const s=e.getBoundingClientRect();if(n.ctrlKey||n.metaKey)n.preventDefault(),this.camera.zoomAt(n.clientX-s.left,n.clientY-s.top,Math.exp(-n.deltaY/300));else if(this.focus.open)n.preventDefault(),this.camera.panBy(-n.deltaX,-n.deltaY);else return;this.applyCamera()},{passive:!1}),e.addEventListener("pointerover",n=>{this.gesture||this.hovered(n.target)}),e.addEventListener("pointerleave",()=>{this.gesture||this.signs.point(null)}),e.addEventListener("scroll",()=>{this.camera.panBy(-e.scrollLeft,-e.scrollTop),e.scrollLeft=0,e.scrollTop=0,this.applyCamera()}),this.element.addEventListener("keydown",n=>this.keyed(n))}pointOf(e){const n=this.canvas.getBoundingClientRect();return this.camera.toWorld(e.clientX-n.left,e.clientY-n.top)}onBackground(e){const n=e;return n===this.canvas||n===this.world||n===this.nodes||n===this.wires||n?.classList?.contains("wb-blank")===!0}pressed(e){const n=e.target;if(n.closest(".wb-menu, .wb-edit, .wb-promote, .wb-peek, .wb-peek-panel, [contenteditable]")||e.pointerType==="touch"&&!this.focus.open)return;if(e.pointerType==="touch"&&(this.pinches.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.pinches.size===2)){this.gesture=null,this.preview=null;return}if(e.button!==0)return;this.closeMenu?.(),this.work.notice&&e!==this.saidBy&&this.work.tell("");const s=this.pointOf(e),a=n.closest(".wb-pin"),o=n.closest(".wb-node"),r=n.closest(".wb-wire-hit");if(this.chosenWire=null,a&&o?.dataset.node)this.grabPin(e,{node:o.dataset.node,pin:a.dataset.pin??"",side:a.dataset.side==="input"?"input":"output"},s);else if(o?.dataset.node){const i=o.dataset.node;e.shiftKey&&this.selection.has(i)?this.selection.delete(i):e.shiftKey?this.selection.add(i):this.selection.has(i)||(this.selection=new Set([i])),this.gesture={kind:"move",ids:[...this.selection],from:s,before:this.work.now,moved:!1}}else if(r?.dataset.to){const[i="",l=""]=r.dataset.to.split("\0");this.chosenWire=this.work.now.wires.find(c=>c.to.node===i&&c.to.pin===l)??null,this.selection.clear()}else e.shiftKey?this.gesture={kind:"marquee",from:s,at:s,base:new Set(this.selection)}:this.gesture={kind:"pan",x:e.clientX,y:e.clientY,from:{x:this.camera.x,y:this.camera.y},moved:!1};this.canvas.setPointerCapture?.(e.pointerId),this.canvas.focus({preventScroll:!0}),this.render()}grabPin(e,n,s){const a=this.work.now,o=i=>this.scene.declared(i.node,i.pin,i.side)?.type??"value";if(e.altKey){this.unwire({node:n.node,pin:n.pin},n.side);return}const r=n.side==="input"?a.wires.find(i=>i.to.node===n.node&&i.to.pin===n.pin):void 0;if(r){const i={node:r.from.node,pin:r.from.pin,side:"output"};this.preview=Qa(a,r.to,"input"),this.gesture={kind:"wire",end:i,type:o(i),at:s,detached:r,before:a}}else this.gesture={kind:"wire",end:n,type:o(n),at:s,detached:null,before:a};this.markFits(this.gesture.end)}markFits(e){const{kit:n}=this.setting,s=this.blueprint;this.canvas.classList.add("wiring");for(const[a,o]of this.views)for(const r of o.element.querySelectorAll(".wb-pin")){const i=r.dataset.pin??"",l=r.dataset.side,c=e.side==="output"&&l==="input"?{from:{node:e.node,pin:e.pin},to:{node:a,pin:i}}:e.side==="input"&&l==="output"?{from:{node:a,pin:i},to:{node:e.node,pin:e.pin}}:null;r.classList.toggle("fits",c!==null&&ml(s,n,c)===null),r.classList.toggle("held",a===e.node&&i===e.pin)}}clearFits(){this.canvas.classList.remove("wiring");for(const e of this.canvas.querySelectorAll(".wb-pin.fits, .wb-pin.held"))e.classList.remove("fits","held")}moved(e){if(this.pinches.has(e.pointerId)){const a=[...this.pinches.values()];this.pinches.set(e.pointerId,{x:e.clientX,y:e.clientY});const o=[...this.pinches.values()],[r,i,l,c]=[a[0],a[1],o[0],o[1]];if(a.length===2&&r&&i&&l&&c){const h=this.canvas.getBoundingClientRect(),d=u=>({x:u.x-h.left,y:u.y-h.top});this.camera.pinch([d(r),d(i)],[d(l),d(c)]),this.applyCamera();return}}const n=this.gesture;if(!n)return;const s=this.pointOf(e);if(n.kind==="pan")n.moved||=Math.hypot(e.clientX-n.x,e.clientY-n.y)>3,this.camera.moveTo(n.from.x+e.clientX-n.x,n.from.y+e.clientY-n.y),this.applyCamera();else if(n.kind==="move"){const[a,o]=[Math.round(s.x-n.from.x),Math.round(s.y-n.from.y)];n.moved||=Math.abs(a)+Math.abs(o)>2,n.moved&&(this.preview=Su(n.before,n.ids,a,o),this.render())}else if(n.kind==="wire"){n.at=s;const a=Eu(this.scene,s),o=a&&this.wireBetween(n.end,a),r=o&&Ou(this.blueprint,this.setting.kit,o,this.phrases);this.signs.point(o?r?this.phrases.notHere(r):this.phrases.letGoInto(this.pinSaid(o.to.node,o.to.pin,"input")):this.phrases.letGo),this.drawWires()}else{n.at=s;const[a,o]=[Math.min(n.from.x,s.x),Math.min(n.from.y,s.y)],[r,i]=[Math.max(n.from.x,s.x),Math.max(n.from.y,s.y)];this.selection=new Set([...n.base,...this.scene.within({x:a,y:o,width:r-a,height:i-o})]),Object.assign(this.marquee.style,{left:`${a*this.camera.zoom+this.camera.x}px`,top:`${o*this.camera.zoom+this.camera.y}px`,width:`${(r-a)*this.camera.zoom}px`,height:`${(i-o)*this.camera.zoom}px`}),this.marquee.hidden=!1,this.render()}}wireBetween(e,n){if(e.side===n.side)return null;const[s,a]=e.side==="output"?[e,n]:[n,e];return{from:{node:s.node,pin:s.pin},to:{node:a.node,pin:a.pin}}}released(e){this.pinches.delete(e.pointerId);const n=this.gesture;if(this.gesture=null,this.marquee.hidden=!0,this.clearFits(),!!n)if(n.kind==="pan"&&!n.moved)this.selection.clear(),this.render();else if(n.kind==="move"&&n.moved)this.edit(Su(n.before,n.ids,Math.round(this.pointOf(e).x-n.from.x),Math.round(this.pointOf(e).y-n.from.y)));else if(n.kind==="wire"){this.signs.point(null);const s=this.pointOf(e),a=Eu(this.scene,s),o=a&&this.wireBetween(n.end,a);if(o){const r=Ou(this.blueprint,this.setting.kit,o,this.phrases);r?(this.preview=null,this.work.tell(this.phrases.notWired(r))):(this.edit(en(this.blueprint,o)),this.work.tell(this.phrases.wired(this.pinSaid(o.from.node,o.from.pin,"output"),this.pinSaid(o.to.node,o.to.pin,"input"))))}else a&&a.node===n.end.node&&a.pin===n.end.pin?(this.preview=null,this.render()):this.openMenu(s,{type:n.type,side:n.end.side},n.end,n.detached)}else this.render()}keyed(e){const n=pf(e,this.keyedOn(e.target));if(n!==null){if(n==="let-go"){!e.defaultPrevented&&this.dismiss()&&e.preventDefault();return}this.gesture&&(this.dropGesture(),this.render()),e.preventDefault(),this.keyDoes[n]()}}keyedOn(e){const n=e instanceof Element?e:null,s=a=>{const o=n?.closest(a);return o!=null&&o!==this.element&&this.element.contains(o)};return s("[role=dialog]")?"panel":s("textarea, select, [contenteditable], input:not([type=checkbox]):not([type=radio]):not([type=range])")?"field":s("button, a[href], input")?"control":"canvas"}choose(e){this.selection=new Set(e),this.chosenWire=null}inputSaid(e,n,s){const a=e?.closest(".wb-row.wb-in")?.querySelector(".wb-pin")?.dataset.pin,o=a?this.work.editorsOf(s).get(a)?.hint:void 0;return a&&o?this.phrases.canBe(this.scene.declared(n,a,"input")?.label??a,o):null}hovered(e){const n=e,s=n?.closest(".wb-wire-hit")?.dataset.to;if(s){const[f="",p=""]=s.split("\0"),g=this.work.now.wires.find(w=>w.to.node===f&&w.to.pin===p);return this.signs.point(g?this.carried(g):null)}const a=n?.closest(".wb-pin"),o=n?.closest(".wb-node")?.dataset.node,r=o?this.work.now.nodes.find(f=>f.id===o):void 0,i=r&&this.setting.kit.kinds.get(r.kind);if(!o||!i)return this.signs.point(null);if(!a)return this.signs.point(this.inputSaid(n,o,r)??this.phrases.node(i.title,i.summary));const l=a.dataset.pin??"",c=this.work.evaluation.get(o),h=a.dataset.side==="output"?"output":"input",d=this.scene.declared(o,l,h),u=d&&this.setting.kit.types.get(d.type),m=c?.state==="done"?h==="output"?c.outputs[l]:c.inputs[l]:void 0;this.signs.point(this.phrases.pin({name:d?.label??l,type:u?.label??"a value",side:h,...m!==void 0&&u&&{flowing:u.describe(m)},...d?.hint&&{hint:d.hint}}))}}let ju;function pE(t,e){if(typeof IntersectionObserver!="function")return e(),()=>{};const n=new IntersectionObserver(s=>{s.some(a=>a.isIntersecting)&&(n.disconnect(),e())},{rootMargin:"400px"});return n.observe(t),()=>n.disconnect()}function gE(t){for(let e=t.previousElementSibling;e;e=e.previousElementSibling)if(/^H[1-4]$/.test(e.tagName))return e.textContent;return null}function wE(t){try{const e=JSON.parse(t??"null");return typeof e?.typed=="string"&&typeof e?.over=="string"?{typed:e.typed,over:e.over}:null}catch{return null}}const yE=t=>fetch(t).then(e=>e.ok?e.text():Promise.reject(new Error(`${t}: ${e.status}`)));function bE(t,e=()=>!1,n=()=>{},s=()=>{}){return a=>{const o=n(),r=o?void 0:s(),i=o??($=>new fE(r?.plainTitles?{...$,kit:UA($.kit)}:$,r));ju??=new JA(yE);const l=[...document.querySelectorAll('.app[data-app="blueprint"]')];a.id||=`blueprint-${l.indexOf(a)+1}`;const c=l.map(($,E)=>zA($.dataset.source??"").map(I=>I.title?I:{...I,title:gE($)??`Blueprint ${E+1}`})),h=c[l.indexOf(a)]??[],d=()=>h.find($=>$.slug&&`#${$.slug}`===decodeURIComponent(window.location.hash)),u=d(),m=window.location.hash===`#${a.id}`||u?new URLSearchParams(window.location.search).get("blueprint"):null,f=m?YA(m):null,p=new KA(()=>window.localStorage),g=$=>`${window.location.pathname}#${GA($.text)}`,w=a.querySelector(".bp-board")?.innerHTML,b=i({kit:t,files:ju,examples:c.flat(),start:{...u&&{example:u},...f&&{text:f}},...w&&{stillBoard:w},own:{get:$=>p.get(g($)),set:($,E)=>E===null?p.forget(g($)):p.set(g($),E)},drafts:{get:$=>wE(p.get(`draft:${g($)}`)),set:($,E)=>E===null?p.forget(`draft:${g($)}`):p.set(`draft:${g($)}`,JSON.stringify(E))},opened:$=>{h.includes($)&&$.slug&&window.history.replaceState(window.history.state,"",`${window.location.pathname}#${$.slug}`)},linkTo:($,E)=>`${window.location.origin}${window.location.pathname}?blueprint=${_A(E)}#${h.includes($)&&$.slug||a.id}`,copy:$=>navigator.clipboard.writeText($),isOn:e}),v=h.filter($=>$.slug).map($=>y("span",{id:$.slug,class:"wb-anchor"}));a.replaceChildren(...v,b.element),b.placed(),u&&document.getElementById(u.slug)?.scrollIntoView?.();const k=pE(a,()=>b.wake()),x=()=>{const $=d();$&&b.open($)};window.addEventListener("hashchange",x);const T=$=>{const E=$.detail?.text;typeof E=="string"&&b.ask(E)};return a.addEventListener(Qt,T),()=>{a.removeEventListener(Qt,T),window.removeEventListener("hashchange",x),k(),b.stop()}}}function Bp(t){const n=t.trim().replace(/^[a-z]+:\/\/[^/]+/i,"").replace(/[?#].*$/,"").replace(/(?:^|\/)(?:README\.md|index\.html)$/,"").split("/").filter(s=>s!==""&&s!==".");return n.length===0?"/":`/${n.join("/")}/`}const vE={name:"read",description:"The words of one page of this site, as the markdown it is written in, and the pages under it. Nothing on the reader's screen moves.",inputSchema:{type:"object",properties:{path:{type:"string",description:"the page's address, e.g. /projects/rocket/ — or its whole URL"}},required:["path"],additionalProperties:!1},readOnly:!0,shows:!1,answer(t,{site:e}){const n=String(t.path??""),s=e.at(Bp(n));if(!s)return{refused:`no page at ${n}: search finds pages by what they say`};const a=e.childrenOf(s.route).map(({route:o,title:r,summary:i})=>({path:o,title:r,summary:i}));return{summary:s.summary?`${s.title}: ${s.summary}`:s.title,data:{title:s.title,summary:s.summary,markdown:s.body,pages:a},route:s.route}}},kE=20,$E=3,Lu=5,Pu=(t,e)=>e.every(n=>t.toLowerCase().includes(n));function xE(t){const e=t.slice(0,Lu).join(", ");return t.length>Lu?`${e}…`:`${e}.`}const TE={name:"search",description:"The pages of this site that say every word of a query, the ones named for it first, each with its title, summary and the lines that say it. Nothing on the reader's screen moves.",inputSchema:{type:"object",properties:{query:{type:"string",description:"the words to look for; case does not matter"},under:{type:"string",description:"only the pages under this address, e.g. /projects/"}},required:["query"],additionalProperties:!1},readOnly:!0,shows:!1,answer(t,{site:e}){const n=String(t.query??"").trim();if(!n)return{refused:"query: say what to look for"};const s=n.toLowerCase().split(/\s+/),a=Bp(String(t.under??"/")),o=e.pages.filter(u=>u.route.startsWith(a)),r=o.filter(u=>Pu(`${u.route} ${u.title}`,s)),i=o.filter(u=>!r.includes(u)&&Pu(`${u.summary}
${u.body}`,s)),l=[...r,...i],c=u=>u.body.split(`
`).map(Ot).filter(m=>s.some(f=>m.toLowerCase().includes(f))).slice(0,$E),h=l.slice(0,kE).map(u=>({path:u.route,title:u.title,summary:u.summary,lines:c(u)}));return{summary:l.length===0?`No page says "${n}".`:`${l.length} ${l.length===1?"page says":"pages say"} "${n}": ${xE(l.map(u=>u.title))}`,data:{pages:h}}}},SE=[vE,TE],ME=[{file:"book/index.md",markdown:`---
title: The Emotional and Technical Guide to Rescue Stalled Software
summary: Never rewrite. Never stop delivery. A book about rescuing stalled software, 2024, 156 pages.
order: 10
isbn: 978-8409652532
published: 2024-10-19
pages: 156
cover: /book/BookGuide.jpeg
---



#  The Emotional and Technical Guide to Rescue Stalled Software

\\

![The cover of the book](/book/BookGuide.jpeg "large")

> Never rewrite. Never stop delivery.

Conquering technical debt without sacrificing your sanity or shipping
schedule. This guide acknowledges both the technical and emotional challenges
developers face when dealing with legacy code.

**Technical mastery.** Practical techniques to transform legacy code into
maintainable, reliable paths, using TDD as a transformation tool.

**Emotional intelligence.** The fear, anxiety and frustration that come from
maintaining unsustainable code, and proven strategies to address them.

**Continuous delivery.** Making impactful changes while keeping continuous
delivery and team momentum.

It grew out of [an essay of the same name](https://drpicox.medium.com/the-emotional-and-technical-guide-to-rescue-stalled-software-e8aad48d95f4)
from 2023 and the pieces that followed it, woven into one argument: TDD is not
a testing tool but a transformation tool, and changes small enough to always
be deliverable are the only kind that rescue a stalled project.

Paperback and Kindle on [Amazon](https://www.amazon.com/Emotional-Technical-Stalled-Software-Stories/dp/8409652536),
and on [Goodreads](https://www.goodreads.com/book/show/220915522-the-emotional-and-technical-guide-to-rescue-stalled-software-and-other-s).
Self-published, 19 October 2024, 156 pages, ISBN 978-8409652532.
`},{file:"craft/a-sentence-is-a-step.md",markdown:`---
title: A sentence is a step
summary: In my course the post came first, and my students got stuck on the expressions that tie each of its sentences to code — so a sentence became the name of its code. The idea, running, and where it went after the course.
order: 3
was: /craft/the-post-is-the-test/
---

# A sentence is a step,  
named by its own words.

A behaviour test written in plain sentences needs, for every sentence, a
piece of code that knows what to do with it, and the usual way to find that
piece is a pattern — a regular expression, or a Cucumber expression — written
to match the sentence. That is where my
students got stuck: on the expressions, and on naming the functions behind
the steps.

So the course's platform stopped matching sentences, and read them instead.
Every word goes into the name of a method; a quoted string becomes an
argument and an \`S\` in the name, a number an argument and an \`N\`. There is
nothing to match, because the sentence is the name. In that course [the post
came first](/teaching/software-lab/) and was the test, and each of its
sentences a step: write one, a step a line, and see what it becomes:

::step-names

The test is the same for the server and for the client, one call a step,
with the step's sentence beside it — so a line that fails says, in the student's own
words, what did not happen. What is left to write are the methods at the
bottom, and writing them is the work. The rest of that course is in [its own
page](/teaching/software-lab/).

## Where it went

The idea went through several versions in the course, and then out of it, as
[Gherkin Genie](https://github.com/drpicox/gherkin-genie): the same reading of
sentences, for Gherkin and for any test runner, with no regular expressions at
all. A missing step is printed as the method to paste in, already named.
Later it was adapted once more, for the tests of a product at work.

Here it is with the example of its own README: a feature about cucumbers, and
the steps with one method written. Genie prints the two still missing; paste
them into the steps, fill them in, and the scenario runs.

::gherkin-genie

Genie reads a feature with Cucumber's own parser; the page reads a part of
Gherkin — scenarios, a background, steps, tables and doc strings — with a few
lines of its own, and names each step by Genie's own rules.
`},{file:"craft/a-test-is-an-example.md",markdown:`---
title: A test is an example
summary: One of the first essays I published was about this — a test that reads like the documentation of what it tests survives a refactor, and tests that look inside can pass over a bug. The same tests, run here against three dispatchers.
order: 2
---

# A test  
is an example  
of use.

One of the first essays I published, in 2018, has an example that begins with
two tests of a dispatcher that pass, cover every line of it, and say almost
nothing: they look at its \`_queue\`, a part meant to be private. It ends with
one test written the way the dispatcher would be documented — add a listener,
deliver a message, the listener gets it.

Here are the three, run against a dispatcher they all pass, against the same
dispatcher refactored, and against one with a bug in it. Choose one:

::tests-as-examples

Refactored, nothing a user of the dispatcher could see has changed, and the
two tests that looked inside break anyway. With the bug, both of them stay
green: each checks its own half against \`_queue\`, and the bug is where the
halves meet. Only the one that reads like documentation is right both times.
In Kent Beck's words: [“Tests should be coupled to the behavior of code and
decoupled from the structure of code.”](https://x.com/KentBeck/status/1182714083230904320)

So I write tests the way the thing would be explained to someone about to
use it, and a test is also the example that someone can copy. Three of the
rules I ended that essay with still hold:

- “Never use ‘private’ properties in testing code.”
- “Test functionalities, not functions/methods.”
- “Verify that testing code should be copy-pasteable to new production code.”

The essay is [Why you should start writing tests as they were
documentation](https://medium.com/p/73a356df3523).
`},{file:"craft/architecture.md",markdown:`---
link: /projects/architecture/
order: 12
---
`},{file:"craft/guess-the-rule.md",markdown:`---
title: Guess the rule
summary: A rule you cannot see marks sequences of three numbers ✅ or ❌. Test as many as you like, then guess it — the page my old site had in 2020 for my essay on testing and refactoring, played again.
order: 4
was: /TestingGuessTheRule/
---

# Guess  
the rule.

There is a rule that you have to guess, and it changes every time you reload
this page. Propose sequences of three numbers, test whether they satisfy the
rule or not, and guess which rule it is.

::guess-the-rule

It is the puzzle of [A quick puzzle to understand testing and
refactor](https://medium.com/p/9b3431afd333). 2, 4, 8 passes whatever the
rule is, so it says nothing about which one it is: what tells the rules apart
are the sequences that fail. The puzzle leaves, in my words there, "a lasting
memory of the necessity of having failing cases, indispensable to understand
TDD". And the rule you found is not the only one that passes every case you
tried — finding another that suits better, with every case still passing, is
what a refactor is.
`},{file:"craft/index.md",markdown:`---
title: The craft
summary: What I hold to, whoever writes the code — in the code, with others, and behind it all. Each line runs here, or has the essays where I argued it.
order: 35
was: /craft/writing/
---

# One small step,  
and the code  
works again.

That is the mantra I try to keep with every change, and the rest of what I
hold to grows from it. The links go to where each line runs, here; the numbers,
to the essays where I argued it.

## In the code

**Small, safe steps, always.** Not only when testing: it is how I make any
change, in steps small enough to check one by one, so that the code is never
more than a step away from working: a test that fails is put right before the
next step is taken.
[[1](https://medium.com/p/1d28b3a78b08), [2](https://medium.com/p/8582157a2953), [3](https://medium.com/p/264b61d489f8)]

::small-steps

**A test first, and seen failing.** A test that has never failed has not yet
shown that it can. At the end of the kata the perfect game passes the moment
it is written, so it is made to fail once, and only then gets its 300 back.
[[1](https://medium.com/p/6813582074f3), [2](https://medium.com/p/dfaf65024d9)]

\`\`\`slides js
test("perfect game", () => {
  rollMany(12, 10);
  expect(g.score()).toBe(300);
});
--- green All tests pass.
test("perfect game", () => {
  rollMany(12, 10);
  expect(g.score()).toBe("fail");
});
--- red Expected: "fail". Received: 300.
test("perfect game", () => {
  rollMany(12, 10);
  expect(g.score()).toBe(300);
});
--- green All tests pass.
\`\`\`

**A test is an example of use.** I write it the way I would explain the code
to someone about to use it. Then it survives a refactor, and it catches the bug
that the tests looking inside sleep through: [an
example](/craft/a-test-is-an-example/) shows it.
[[1](https://medium.com/p/73a356df3523), [2](https://medium.com/p/54c509852ab8), [3](https://medium.com/p/4a83e4012b17)]

\`\`\`slides js
it("delivers messages to listeners", () => {
  dispatcher.addListener(cb);
  dispatcher.deliver("message");
  expect(cb).toHaveBeenCalledWith("message");
});
--- green All tests pass.
\`\`\`

**The need comes first, in its own words.** A feature starts as the words of
whoever needs it — in my course, [the post came first](/teaching/software-lab/)
— and [each sentence becomes a step](/craft/a-sentence-is-a-step/) of its test.
[[1](https://medium.com/p/788421126b13), [2](https://medium.com/p/301eddc7e566)]

\`\`\`slides
* The last post title should be "Hello Blog", this post
---
* The last post title should be "Hello Blog", this post
context.theLastPostTitleShouldBeSThisPost("Hello Blog");
\`\`\`

**Clean as I go.** Before a change, where it will land; while I make it; and
once more when it is done, for whoever reads it next. Not as a phase saved for
the end, and never by starting again: when the design is wrong, I move the code
towards the right one a little with every change. Kent Beck put the first part
in one line: [make the change easy (warning: this may be hard), then make the
easy change](https://x.com/KentBeck/status/250733358307500032). [The
book](/book/) is the rest, whole.
[[1](https://medium.com/p/f678a10ac1fa), [2](https://medium.com/p/24e3408767dc), [3](https://medium.com/p/a37d8d11be9c)]

\`\`\`slides js
score += rolls[frameIndex]+rolls[frameIndex + 1];
--- green All tests pass.
score += sumOfBallsInFrame(rolls, frameIndex);
--- green All tests pass.
\`\`\`

**To the trunk, small and often.** Continuous delivery is small steps for a
whole team: every change integrated into the trunk soon after it is made,
through a pipeline fast enough that nobody waits for it, so that the code is
always releasable — and everyone is working on nearly the same code, as if in
a meeting that never interrupts them. When a team integrates too seldom, I
look at what is in its way before I look at the team: how often it merges,
and what makes merging slow — often the CI, the speed of light of a team, and
one that can be changed. This site goes out on every push.
[[1](https://medium.com/p/70a3c6cb4e45), [2](https://medium.com/p/723ec18bee7c), [3](https://medium.com/p/c65f670d288f)]

\`\`\`yaml
on:
  push:
    branches: [main]
# …
      - run: npm ci
      - run: npm run coverage
      - run: node tools/architecture-history.mjs
      - run: npm run build
\`\`\`

**I build the tools.** When a part of the work can be done by a program, I
write the program, so that nothing starts from scratch: [a compiler from posts
to tests](/teaching/software-lab/), [a reader of Gherkin that names its own
steps](/craft/a-sentence-is-a-step/), graders that read a repository's history,
[koans](https://github.com/drpicox/learn-javascript-bytesting-jest), and [a game
of passing a test in the fewest keystrokes](https://david-rodenas.com/test-putter/).
[[1](https://medium.com/p/d4e6be5e7ef1), [2](https://medium.com/p/c7b59f00eefe), [3](https://medium.com/p/a824a05b7273)]

\`\`\`slides
Given I have 12 cucumbers
---
Given I have 12 cucumbers
Given I have 12 cucumbers
---
Given I have 12 cucumbers
Given I have 12 cucumbers()
---
Given I have 12 cucumbers
given I have 12 cucumbers()
---
Given I have 12 cucumbers
given I Have 12 cucumbers()
---
Given I have 12 cucumbers
given I Have 12 cucumbers(12)
---
Given I have 12 cucumbers
given I Have N cucumbers(12)
---
Given I have 12 cucumbers
given I Have N cucumbers(number1)
---
Given I have 12 cucumbers
given I Have N Cucumbers(number1)
---
Given I have 12 cucumbers
givenI Have N Cucumbers(number1)
---
Given I have 12 cucumbers
givenIHave N Cucumbers(number1)
---
Given I have 12 cucumbers
givenIHaveN Cucumbers(number1)
---
Given I have 12 cucumbers
givenIHaveNCucumbers(number1)
--- The method Gherkin Genie asks for: the sentence is the name.
\`\`\`

## With others

**Pairing is the better code review.** It never stops, I often use it to bring
beginners up to speed, and it leaves nobody indispensable — and nobody should
be, not even an AI. On the critical parts that all of us will work on later, I
would rather we mob, test first.
[[1](https://medium.com/p/eddf750ba19b), [2](https://medium.com/p/f6e1fa82ee1), [3](https://medium.com/p/b3f6fcbc3b95)]

> If they find any problem, it’s been written for only a few seconds;
> therefore, it can be changed instantly.

**Help is a smaller step, not the answer.** When someone asks me for help, I
often keep the solution to myself and propose trying again in steps so small
that the way becomes plain. It looks simple, and it takes practice; that is what
[katas](/craft/kata/) are for. [[1](https://medium.com/p/264b61d489f8)]

\`\`\`slides js
function add(a, b) {
  return 11;
}
--- green All tests pass.
function add(a, b) {
  return 0+11;
}
--- green All tests pass.
function add(a, b) {
  return 7+4;
}
--- green All tests pass.
function add(a, b) {
  return a + 4;
}
--- green All tests pass.
function add(a, b) {
  return a + b;
}
--- green All tests pass.
\`\`\`

**Curious before right.** In a review I try to understand why the author did
it, and ask with genuine curiosity. A comment should block a merge only when
the product is at risk; the rest can wait for a later change, or for the whole
team, on a Friday.
[[1](https://medium.com/p/206be5c44a92), [2](https://medium.com/p/f6e1fa82ee1)]

> “Why did you put this variable here?” — or — “I have seen this variable
> here, I tried to understand how is it here, but I failed, what I am missing?”

**Change the environment, not the people.** The environment changes us, so a
rule that matters goes into the code, where it holds for a person and for an
agent alike, rather than into a guide: [this site](/projects/architecture/) is
built that way. And a change to how we work is an experiment, with a date to
look back at it together.
[[1](https://medium.com/p/834692848569), [2](https://medium.com/p/70a3c6cb4e45), [3](https://medium.com/p/9e94fba6beb3)]

\`\`\`slides js
it("has no boxes that need each other round in a circle", () => {
  expect(boxCycles(shipped)).toEqual([]);
});
--- green All tests pass.
\`\`\`

**The credit is the team's.** When a system where every new feature brought
new bugs turned around without stopping delivery, it was not me who fixed it:
it was my team, working a new way.
[[1](https://medium.com/p/9467d18a788b), [2](https://medium.com/p/b3f6fcbc3b95)]

> The programmer had to separate his ego from the code itself: egoless
> programming.

## Behind it

**I started against it.** I was a detractor of testing: at meetups everyone
showed how, and no one showed why. That began to change when I contributed to
[AngularJS](/open-source/angularjs/). So I teach it starting from why — at the
Legacy Code Rocks meetup, the talk was [*Testing: what, how, why?*](/talks/) —
because it is counterintuitive. In 2017 I told a room of students that doctors
have the Hippocratic oath, and we have testing.
[[1](https://medium.com/p/96c7a7dfff1e), [2](https://medium.com/p/9a3911bfd7e0), [3](https://medium.com/p/6518d83c833a)]

> Why test code that I know works?

**Assume I got it wrong.** That, for me, is the essence of agile: leave room to
find the mistake and fix it, in the design and in the requirement alike. It
takes the cases that fail to tell one rule from another: [guess
one](/craft/guess-the-rule/).
[[1](https://medium.com/p/aa012cd24186), [2](https://medium.com/p/9e94fba6beb3), [3](https://medium.com/p/b5d0b6faca9e)]

\`\`\`slides
  1,  2,  3  ✅ # ascending order!
---
  1,  2,  3  ✅ # ascending order!
  1,  1,  1  ❌ # but it might be a <= b < c
---
  1,  2,  3  ✅ # ascending order!
  1,  1,  1  ❌ # but it might be a <= b < c
  1,  2,  2  ❌ # or it might be a < b <= c
\`\`\`

**The responsibility stays mine.** With an AI, on code I mean to keep, the
rhythm is the same: I direct it one step at a time and commit between steps. I
ask for the clean step on every cycle, because left alone it forgets the
refactor; and I tell it that finding nothing to clean is a correct answer,
because pushed, it invents something. When I caught myself letting my
assistant do the designing, I switched it off until the design was mine again.
[[1](https://medium.com/p/dfaf65024d9), [2](https://medium.com/p/0b5058e302bf), [3](https://medium.com/p/37023881ba0a)]

\`\`\`slides js
function Greeting({ name }) {
  return <h1>Hello, {name}!</h1>;
}
---
function Greeting({ name = 'John' }) {
  return <h1>Hello, {name}!</h1>;
}
\`\`\`

> What did the AI do? Add a name = ‘John’ just in case it was empty.

**Share what worked.** Whoever has something worth sharing should share it: it
is what took me to meetups, and what keeps me publishing every Saturday — [the
essays](/essays/) are gathered by subject. I teach it as well — [a recipe for
concurrency](/teaching/raft/), [a course built on posts that are
tests](/teaching/software-lab/) — and say it out loud in [talks](/talks/).
[[1](https://medium.com/p/82d0f511023e), [2](https://medium.com/p/e265a5f3048f)]

> Whoever came to present was presenting something that had actually worked
> for them.
`},{file:"craft/kata.md",markdown:`---
title: The kata, one commit at a time
summary: Robert C. Martin's Bowling Game Kata in the commits a student makes, each one run here as you reach it — the rhythm of test, code and clean, the step back to green before the design changes, and the one step I added.
order: 1
---

# The kata,  
one commit  
at a time.

Robert C. Martin wrote the Bowling Game Kata to be repeated like a form, until
its steps come without thinking. This is it in JavaScript, as I taught it,
split into the commits a student makes: each one a single move — a test, the
code it asks for, or a clean-up — and the bar says whether the tests passed. Every
commit is run here, in the page, as you reach it: walk it with the arrows, or
jump from the strip. Where one of my essays says something about a step, it is
beside it, with a link to where I say it at length.

::bowling-kata

## What to watch

**The rhythm.** Red, then green, then as many clean steps as it takes, all of
them green. The strip at the top is that rhythm, seen before a line of it is
read.

**Refactor only after it works.** The duplication in the tests is marked at
commit 8, and it waits: nothing is cleaned while a test fails. At 17 the spare
test fails, and the design is wrong for it — the slide says so. So the next
commit sets the test aside, and the design changes with every test passing.
The test comes back, is set aside once more when the design is still wrong,
and passes at 28.

**Add new code before removing the old.** Commit 10 creates a game for every
test, and ignores it; only then do 11 and 12 take the old one out, one test at
a time. Commits 19 to 23 do the same to the score itself, in [five
steps](#five-steps-and-the-code-works-after-each-one) of their own.

**A test seen failing once.** The perfect game passes the moment it is
written. A test that has never failed has not yet shown it can: so at commit
40 it expects \`"fail"\`, to see it go red and show the 300 it really got, and
at 41 it gets its 300 back. That step is the one I added; I wrote why in [Don't Trust
Tests](https://medium.com/p/6813582074f3). Since then I do it with every test
that passes without asking for any code.

What else the kata taught me, I wrote down as I found it: its lessons on
refactoring, [part one](https://medium.com/p/90b110a2ad17) and [part
two](https://medium.com/p/1d28b3a78b08), then [what to
test](https://medium.com/p/fc771d5e39e8) and [how to
design](https://medium.com/p/a37d8d11be9c).

## Five steps, and the code works after each one

Probably the best thing the kata teaches, and it works on code of any size:
how to change the way something is kept without ever breaking it. First name
the parts — what keeps the data, what writes it, what reads it. Then add the
new beside the old, write to both, read from the new, stop writing the old,
and remove it:

::kata-five-steps

After each step the code works again, so each one could be committed and
merged: a large change becomes many small ones, without stopping delivery.
Elsewhere this shape is called a [parallel
change](https://martinfowler.com/bliki/ParallelChange.html). I wrote the
technique down in [Refactor Lessons Learned From The Bowling Game Kata
(2/2)](https://medium.com/p/1d28b3a78b08).

## Whose it is

The kata, its steps and the notes on its slides are Robert C. Martin's, from
his slides of 2005. Mine are the JavaScript, the commits a student makes one
by one, each labelled with its move, and the perfect game made to fail. The
slides it follows are on [the kata's page](/teaching/kata/), with a version in
Java; here the game keeps its state in private fields, \`#score\`, where the
slides still write \`_score\`.
`},{file:"craft/raft.md",markdown:`---
link: /teaching/raft/
order: 14
---
`},{file:"craft/software-lab.md",markdown:`---
link: /teaching/software-lab/
order: 13
---
`},{file:"essays/index.md",markdown:`---
title: Essays with more than half a million views
summary: More than 250 essays on Medium, one every Saturday since 2022, read more than half a million times.
order: 20
---

# Essays with more than half a million views

One every Saturday since 2022, on [Medium](https://drpicox.medium.com), without
missing one. More than 250 of them, in fourteen publications, read more than
half a million times between them. Grouped here by what they are about, and
within each group the ones Medium's members stayed with longest come first.

## Testing

The subject most of them are about, and the one with the longest argument: that the industry's idea of a unit test is what makes tests fragile.

- [Confirmed: Code Coverage Is a Useless Management Metric](https://medium.com/better-programming/confirmed-code-coverage-is-a-useless-management-metric-35afa05e8549)  
  A simple proof that dismantles the metric every tech leader trusts.

- [Two Disks: Code and Tests. You Can Only Save One.](https://drpicox.medium.com/two-disks-code-and-tests-you-can-only-save-one-3628f537ef6e)  
  Rolldown threw away the code and kept the tests. Robert C. Martin's parable, solved.

- [The Unit Test Trap](https://medium.com/p/4a83e4012b17)  
  Do you find your unit tests costly? You have fallen into the trap.

- [QA-Unit Tests vs. Agile-Unit Tests](https://medium.com/p/qa-unit-tests-vs-agile-unit-tests-f437fbd3bc2c)  
  How different agile testing is from traditional testing, and why the confusion costs so much.

- [BDD is not E2E](https://medium.com/p/bdd-is-not-e2e-365a58f13097)  
  Why people confuse the two, and what BDD actually is.

- [What Is Business Rules Coverage?](https://medium.com/p/what-is-business-rules-coverage-a7ec9fe5ebbd)  
  Everyone knows code coverage. You may want to change your focus.

- [Improve Your Testing #1: Play With Your Tests](https://medium.com/p/level-up-testing-1-play-with-tests-bdaa154bc4bf)  
  Turn testing into a game and see the hidden connections between code and tests. The first of nineteen.

## Technical debt and legacy code

What the book is about, in pieces: never rewrite, never stop delivery.

- [The Strangler Fig Pattern](https://drpicox.medium.com/the-strangler-fig-pattern-a8ea077e4480)  
  A pattern from 2004 that every developer should know: never rewrite from scratch, transform incrementally.

- [Technical Debt Is Brain Debt](https://drpicox.medium.com/technical-debt-is-brain-debt-15440a72c773)  
  Teams that stop refactoring may lose the ability to write clean code at all.

- [Refactor All the Things All the Time](https://drpicox.medium.com/refactor-all-the-things-all-the-time-9cfbd49df35e)  
  Stop tiptoeing through the code; make it embrace the next feature.

- [Improving Software Quality through Small Changes](https://drpicox.medium.com/improving-software-quality-through-small-changes-70a3c6cb4e45)  
  Not new developers, not more process: one chain reaction that tips the balance.

- [We've Been Rewriting the Same Software for 70 Years](https://medium.com/p/weve-been-rewriting-the-same-software-for-70-years-691ea9b0e4ec)  
  Languages, architectures and paradigms changed. The applications did not. The limit was never the machine.

- [The Craziest Piece of Software I've Ever Seen](https://drpicox.medium.com/the-craziest-piece-of-software-ive-ever-seen-4605085ceb5b)  
  A library that made computers share memory by crashing on purpose.

## Teams, agile and estimates

How the work actually gets done, against how the method says it does.

- [Scrum vs Extreme Programming: Was XP Right All Along?](https://drpicox.medium.com/scrum-vs-extreme-programming-was-xp-right-all-along-1bb1061e9e6b)  
  Could the most popular methodology be the thing holding teams back?

- [Asking for Estimates: The Telltale Sign of Ineffective Software Development Practices](https://medium.com/p/cd54a9d8c60d)  
  "When will it be done?" is the wrong question.

- [If Developers Nail Estimates, They Are Lying To You](https://medium.com/p/if-developers-nail-estimates-they-are-lying-to-you-1b69a3ad5ad0)  
  Reliable estimates are read as maturity. Are they?

- [Improve Your Story Breakdown](https://medium.com/p/how-to-properly-breakdown-stories-b58b9e44e596)  
  The most effective agile technique, and the most overlooked.

- [Stop Tracking Every Version Manually](https://drpicox.medium.com/if-you-know-which-version-is-in-production-you-are-not-using-continuous-delivery-218714df8a31)  
  If you know which version is in production, you are not doing continuous delivery.

- [This Simulator Shows What Meetings Do to Developer Productivity](https://medium.com/p/this-simulator-shows-why-developers-hate-meetings-16ecf426f43b)  
  That 2 PM meeting just cost you the afternoon. Drag it around and watch.

## Code, languages and architecture

The most read one is here, and the one that argues with Dijkstra.

- [The JavaScript framework war is over](https://medium.com/p/bd110ddab732)  
  And there is only one winner.

- [Software Development Is A Beautiful Mess](https://drpicox.medium.com/software-development-is-a-beautiful-mess-45edab1fab73)  
  In 1968 Dijkstra banned GOTO, and he did it for the wrong reason.

- [Coroutines, The Old Gem That Keeps Making Complex Code Simple](https://drpicox.medium.com/coroutines-the-old-gem-that-keeps-making-complex-code-simple-c44c2fbe473f)  
  A trick from the 1980s, right under our noses, that still untangles overlapping behaviours.

- [What Are Micro-Frontends Really For?](https://drpicox.medium.com/what-are-micro-frontends-for-aad66e9c2cf8)  
  They got lost in the microservices hype; their real value is somewhere else.

- [Domain-Driven Design Was the Key Piece Missing from My Computer Science Degree](https://medium.com/p/domain-driven-design-was-the-key-piece-missing-from-my-computer-science-degree-0819acd7bbc4)  
  What finally connected requirements, design and code.

- [React 19 Broke Update Stability, Keeping Half of Developers Stuck](https://drpicox.medium.com/react-19-broke-update-stability-keeping-half-of-developers-stuck-8f6f152dd695)  
  A two-stage update strategy should have prevented it. It did not.

- [We're All Typing Commands Again](https://drpicox.medium.com/were-all-typing-commands-again-ec3cad3b143d)  
  Keyboards are back, and this time they are solving what the GUI never could.

## Working with an AI

Since December 2022, from the angle of someone who tests things: what an agent is, what it costs, and what it does to the person using it.

- [Context Engineering Makes AI Behave Like Software That Works](https://medium.com/p/context-engineering-makes-ai-behave-like-software-that-works-2adc0c4c7706)  
  Your agent does not run out of skill; it runs out of a clean context. Compaction, subagents, skills, RAG and guardrails, seen as one thing.

- [A Tool Call Is Just Text and a Loop You Own](https://drpicox.medium.com/llms-never-call-tools-5904ac72d686)  
  Tool calling is a calling convention: the model writes a request, your code writes the result back. Real Ollama code, zero credits.

- [An LLM Can't Keep a Secret](https://drpicox.medium.com/an-llm-cant-keep-a-secret-a87216dcc461)  
  It fails at hangman for a reason no bigger model will fix, and solving it shows what tool calls are really for.

- [Don't Chat With Your AI. Mob With It.](https://drpicox.medium.com/dont-chat-with-your-ai-mob-with-it-83358a68f6ac)  
  The chat loop makes you wait. Put the agent in a loop over your files, leave the instructions in the files, and run several at once.

- [Tab, Tab, Tab: Copilot's Ticking Technical and Cognitive Debt](https://medium.com/p/tab-tab-tab-copilots-ticking-technical-and-cognitive-debt-2a009993ef86)  
  Copy-paste on steroids removed the pain that made us better developers.

- [Two Months of Pure Prompting Almost Ruined My Coding](https://medium.com/p/two-months-of-pure-prompting-almost-ruined-my-coding-37023881ba0a)  
  A week without Copilot showed what had been lost, and how to take it back.

- [GitHub Copilot Code Review Is Probably Better Than Your Team](https://medium.com/p/github-copilot-code-review-is-probably-better-than-your-team-816c3de54b86)  
  It is not smarter. It is always available and paying attention.

- [Your AI Is Not Your Intern. It's Your Senior, Junior](https://medium.com/p/your-ai-is-not-your-intern-its-your-senior-junior-1598e97dce5c)  
  An Anthropic trial, 52 developers, half with AI. The deciding factor was not AI versus no AI.

- [The New Role of TDD in the Incoming AI Era](https://medium.com/p/now-tdd-is-more-important-than-ever-dfaf65024d9)  
  December 2022: now that ChatGPT and Copilot are here, TDD matters more than ever.

## In series

Some of them are courses in disguise: *Improve Your Testing*, in nineteen
parts (2024–2025), and *How to TDD with BDD-Gherkin*, in six. And one essay
grew until it became [the book](/book/).
`},{file:"index.md",markdown:`---
title: David Rodenas
summary: PhD. I lay the foundations other engineers build on.
order: 0
---

# I lay  
the foundations  
other engineers build on.

Computer enthusiast, doctor and engineer. Former vice-dean of COEINF, the
professional college of computer engineers of Catalonia.

## The book

![The cover of the book](/book/BookGuide.jpeg) *The Emotional and Technical
Guide to Rescue Stalled Software* (2024) is about conquering technical debt
without sacrificing your sanity or your shipping schedule. Its rule fits on
one line: never rewrite, never stop delivery. [About the book.](/book/)

What a shortcut costs, in one dial: two teams build the same features, and
one of them saves time on each and pays interest on it after.

::technical-debt --shortcuts

## The craft

Small, safe steps, always: a test that fails is put right before the next step
is taken, and the code is never more than a step away from working. [What I
hold to, whoever writes the code.](/craft/)

::small-steps

## Essays

> > More than half a million views.

More than 250 on [Medium](https://drpicox.medium.com), one every Saturday
since 2022, and not one missed. The most read, and two of the ones read
longest:

- ![The cover of the essay](/essays/covers/framework-war.jpg "card") [The JavaScript framework war is over](https://medium.com/p/bd110ddab732)  
  And there is only one winner.

- ![The cover of the essay](/essays/covers/beautiful-mess.jpg "card") [Software Development Is A Beautiful Mess](https://drpicox.medium.com/software-development-is-a-beautiful-mess-45edab1fab73)  
  In 1968 Dijkstra banned GOTO, and he did it for the wrong reason.

- ![The cover of the essay](/essays/covers/scrum-vs-xp.jpg "card") [Scrum vs Extreme Programming: Was XP Right All Along?](https://drpicox.medium.com/scrum-vs-extreme-programming-was-xp-right-all-along-1bb1061e9e6b)  
  Could the most popular methodology be the thing holding teams back?

[More of them, by subject.](/essays/)

## More to run

- ![The Rocinante Simulator: the inner solar system in three dimensions, and the ship's dials](/rocinante-simulator.jpg "card") [A relativistic rocket](/projects/rocinante/)  
  Both clocks, the ship's and home's, and the fuel.

- ![The auction floor: five buyers and a box of prawns](/projects/shots/fish-market.jpg "card dark") [The agent that won the fish auction](/projects/fish-market/)  
  A Dutch auction, December 2000. Seat your own agent.

- ![The Fibergochi, a stick figure in a yellow egg](/projects/shots/fibergochi.jpg "card dark") [The Fibergochi](/projects/fibergochi/)  
  A student kept like a Tamagotchi, 1999. Playable.

- ![A letter A drawn on a grid, and the network reading it](/projects/shots/letters.jpg "card dark") [My first neural network](/projects/first-network/)  
  Letters told apart by backpropagation, first written in C in 1994. Draw your own.

- ![The source of this site as boxes and arrows, the features above the frame they stand on](/projects/shots/architecture.jpg "card dark") [How this site is built](/projects/architecture/)  
  Its source as boxes and arrows, commit by commit: the program an AI wrote, and the rules it is held to.

- ![A fractal planet of seas, land and snow](/projects/shots/worlds.jpg "card dark") [The planet in the header](/projects/worlds/)  
  Grown as this page opened, by a program I wrote in 2000. Reload for another.

[All of them.](/projects/)

## Open source

[Two public APIs of AngularJS are mine](/open-source/angularjs/), and I made
its compiler faster. They are still in 1.8.3, the last release it had.
`},{file:"open-source/angularjs.md",markdown:`---
title: Two public APIs of AngularJS are mine
summary: Core work in AngularJS, none of it documentation — the compiler, ngClass, the testing module, two benchmark suites and a directive — and what is still in the final release.
order: 1
was: /code/
---

# Two public APIs  
of AngularJS  
are mine.

\`$compileProvider.commentDirectivesEnabled()\` and
\`$compileProvider.cssClassDirectivesEnabled()\` went into the AngularJS
compiler on 8 August 2016 -- 1,115 lines across eight files -- and they were
never taken out. They shipped in 1.5.9 and 1.6.0 that same year, and six years
of releases later they are still in 1.8.3, the last one the framework had, in
April 2022. The commit message says what
they were for: *this can result in a compilation speed-up of around 10%*. They
are [in the compiler](https://github.com/angular/angular.js/blob/master/src/ng/compile.js)
today; [the change itself](https://github.com/angular/angular.js/commit/4c2964d01b55ebb279ea526ae9f44343e513bb8f)
and [the argument that got it in](https://github.com/angular/angular.js/pull/14850) are both there to read.

\`\`\`js
app.config(function ($compileProvider) {
  // Nobody writes directives as comments or classes
  // any more: stop the compiler looking for them.
  $compileProvider.commentDirectivesEnabled(false);
  $compileProvider.cssClassDirectivesEnabled(false);
});
\`\`\`

## Where I worked

Not on the documentation. Of the lines I put into AngularJS, thirty-four are
documentation, and they describe the option I had just added. The rest went
into the parts of a framework that people are careful about letting you touch:

The compiler :: Two performance changes in \`src/ng/compile.js\`, both listed under *Performance Improvements* in the changelog, in [1.5.8](https://github.com/angular/angular.js/pull/14848) and [1.5.9](https://github.com/angular/angular.js/pull/14850). Both still in the released bundle.
\`ngClass\` :: [A fix to how it watches](https://github.com/angular/angular.js/pull/14405), in 1.5.5 and backported to 1.4.11. [A test suite](https://github.com/angular/angular.js/commit/7b2ed4ae41956656079c6e411ccf4012aaf611f6). [A benchmark](https://github.com/angular/angular.js/pull/15243). And [the idea and much of the implementation](https://github.com/angular/angular.js/pull/14404) behind the rewrite that shipped in 1.6.1 -- the one with the big number.
The testing module :: [The implementation](https://github.com/angular/angular.js/commit/72b96ef57a28743e2dfed523701cc2e88e3b473b) of \`$componentController\`, the helper \`ngMock\` gives you to unit-test a component's controller without compiling any DOM. Mine since 1.5.0-rc.1, and still mine, verbatim, in 1.8.3.
The benchmarks :: Two benchpress suites, [\`bootstrap-compile-bp\`](https://github.com/angular/angular.js/tree/master/benchmarks/bootstrap-compile-bp) and [\`ng-class-bp\`](https://github.com/angular/angular.js/tree/master/benchmarks/ng-class-bp), both written because a maintainer asked for numbers he could check. Both still in the repository.
A directive :: [\`ngRef\`](https://github.com/angular/angular.js/blob/master/src/ng/directive/ngRef.js), which I [proposed as \`ngAs\`](https://github.com/angular/angular.js/pull/14080) in February 2016 and which [shipped](https://github.com/angular/angular.js/commit/bf841d35120bf3c4655fde46af4105c85a0f1cdc) in June 2018 with my name in the commit.

## The compiler

A maintainer asked, reasonably, for numbers he could check. So I wrote a
benchmark for the compiler in benchpress -- AngularJS's own measuring harness --
and posted what it said: about 12% off compiling Bootstrap's carousel template,
about 10% off its theme. Ten per cent is what this change is worth, and I have
seen much larger figures attributed to me for it. The large number is real, but
it belongs further down this page and to a different change.

[The second compiler change](https://github.com/angular/angular.js/commit/3aedb1a70d9f925cf866ed7ba07f59c7eb13baa3)
is smaller and I like it more: a \`try/catch\` inside the function that
collected comment directives was stopping V8 from optimising the whole
function, so I moved it into a function of its own. Nineteen lines, and
measured on a customer's code over two hundred runs, [about 5% off parsing
and compiling](https://github.com/angular/angular.js/pull/14848). It shipped in 1.5.8. The comment I left
explaining why is still in the source.

## ngClass, and the hundredfold number

\`ng-class="{lent: book.lendTo}"\` needs exactly one thing from \`book.lendTo\`:
whether it is there. But \`lendTo\` might be a person, and a person has books,
and those books have people. AngularJS was deep-watching the expression --
copying that whole graph and comparing the copy -- on every digest, for every
element on the page. The cost was proportional to your data, and as I wrote in
the pull request at the time, the data could be big enough to take seconds to
copy.

Everyone who knew this wrote the second line instead, so the watcher saw a
boolean:

\`\`\`html
<!-- copies the person, their books, their people -->
<li ng-class="{ lent: book.lendTo }">

<!-- copies true -->
<li ng-class="{ lent: !!book.lendTo }">
\`\`\`

Everyone who did not know spent the afternoon finding out why the page had
frozen, and the answer was a \`!!\` somebody had forgotten -- or had never heard
of. The fix makes the first line cost what the second one does, so the \`!!\`
stopped being a thing you had to know. That is the whole of it, and it is why
it was worth months.

It shipped in 1.6.1, in [a commit](https://github.com/angular/angular.js/commit/b82097085d53ad89940828d3c0825518569b1e4a)
written by another maintainer on top of [mine](https://github.com/angular/angular.js/pull/14404), and the
changelog entry for it links to my pull request. His commit message:

> "In large based on #14404. Kudos to @drpicox for the initial idea and a big
> part of the implementation." -- Georgios Kalpakas, [in the commit that shipped it](https://github.com/angular/angular.js/commit/b82097085d53ad89940828d3c0825518569b1e4a)

He asked for a benchmark, so I wrote that too: [\`ng-class-bp\`](https://github.com/angular/angular.js/pull/15243),
reviewed and merged into AngularJS's own benchmark suite, where it still is.
It has the case twice: once written the way everyone writes it, and once with
the \`!!\`. On a single element bound to a large object the fix
measured **more than a hundred times faster** -- about 1.5 milliseconds a
digest down to between 0.02 and 0.08, which is to say down to what the \`!!\`
had been buying by hand. On long lists, five to ten times, from seven or
thirteen milliseconds down to about one.

Those are the numbers I posted, from the framework's benchmark, and the
maintainers took them and shipped the change. The same benchmark also says
that on data already written the careful way, by hand, the new code is about
25% *slower*. Which is the honest summary of the whole thing:
it does automatically what an experienced Angular programmer would have done
manually, and it is worth having for the same reason type inference is.

## The testing module

\`$componentController\` is how you unit-test an AngularJS component: give it
the component's name and it hands you the controller, with its bindings,
without compiling a template or touching the DOM. It is the API the component
guide teaches.

\`\`\`js
it("greets", inject(function ($componentController) {
  var bindings = { name: "Ada" };
  var hello = $componentController("hello", {}, bindings);
  expect(hello.text()).toBe("Hello, Ada");
}));
\`\`\`

I did not invent it. A maintainer added it on 10 January 2016. Two days later I
rewrote how it worked, for two reasons. His version kept a registry inside the
production compiler purely so that a test helper could read it -- test-only
code in \`angular.min.js\` -- and mine derives the same thing from the injector,
entirely inside the testing module. And if two directives shared a name, his
picked whichever had been registered last; mine filters for the one that is a
component, and refuses if there is not exactly one. That second point came out
of [the review](https://github.com/angular/angular.js/pull/13732), where the objection to my version turned out
to be a bug in the existing one, and the design that settled it is the code
that shipped.

It shipped in 1.5.0-rc.1, so the production bundle never carried the extra
bytes in any public release, and it is the implementation in
\`angular-mocks.js\` at 1.8.3, comments included. It is [there
today](https://github.com/angular/angular.js/blob/master/src/ngMock/angular-mocks.js).

## ngRef, and how long it took

\`ngRef\` publishes a controller, or an element, into scope, so that the template
around a component can talk to it:

\`\`\`html
<todo-list ng-ref="todos"></todo-list>
<p>{{ todos.remaining() }} left</p>
\`\`\`

I [proposed it](https://github.com/angular/angular.js/pull/14080) on 18
February 2016. It was discussed for two years and three months and
fifty-eight comments. On 1 June 2018 my pull request was closed. Four days
later a maintainer [opened his own](https://github.com/angular/angular.js/pull/16511), rebased from mine with two
changes, and merged that.
The directive shipped in 1.7.1 three days after that. His commit message:

> "Thanks to @drpicox for the original implementation: PR #14080." -- Martin Staffa, [in the commit](https://github.com/angular/angular.js/commit/bf841d35120bf3c4655fde46af4105c85a0f1cdc)

## Whose name is on the commit

There is no count of anything on this page, and this is why. On that project a
maintainer would take your pull request, rebase it, and land it himself:

> "@drpicox I can also make these changes, so just tell me if you'll do it or I
> should. :)" -- Martin Staffa, [July 2016](https://github.com/angular/angular.js/pull/14850#issuecomment-234206359)

Every commit of mine on the main branch was put there by a maintainer's hand,
and GitHub records almost all of my pull requests as never merged -- two of
them my own scaffolding for another. The merge button measures who pressed it.
What it does not measure, one of them wrote down while turning down a different
idea of mine:

> "But totally 👍 for all the great ideas and work that you've been putting in
> to this and other features lately-ish. Really great stuff!" -- Georgios Kalpakas, [September 2016](https://github.com/angular/angular.js/pull/15112)

## Elsewhere

- [RxJS](https://github.com/Reactive-Extensions/RxJS/pull/1177) -- merged.
- [ducks-modular-redux](https://github.com/erikras/ducks-modular-redux) -- merged,
  and the canonical repository for the Ducks pattern lists two of my
  implementations in its README: \`ducks-reducer\` and \`ducks-middleware\`.
- Merged, too, into webpack's documentation site, \`rollupify\`, \`kata-log\`,
  \`jest-runner-eslint\` and \`fetch-intercept\`.
`},{file:"open-source/index.md",markdown:`---
title: Open source
summary: Code of mine that is in other people's hands: what is still inside AngularJS, the npm packages strangers install, and what else is public.
order: 40
---

# Open source

Most of what I have written belongs to whoever paid for it. This is the part
that does not: code that is public, and that other people have run, merged,
or built on.

- [AngularJS](/open-source/angularjs/) -- two public APIs of the compiler are mine, with the \`ngClass\` rewrite built on my work, the testing module's \`$componentController\`, two benchmark suites and a directive. All of it still in 1.8.3, the last release the framework had. The whole account, commit by commit.
- [What strangers install](/open-source/packages/) -- thirty-four npm packages, most written for one project. A few kept being downloaded for years by people nobody told about them: what npm counted, year by year.

Elsewhere on this site, and just as public:

- [Worlds](/projects/worlds/) -- the fractal planet generator of 2000, [Mons fractals](https://github.com/drpicox/mons-fractals), rewritten here with its dials outside.
- [Raft, and a recipe for concurrency](/teaching/raft/) -- [a consensus algorithm in one Java class](https://github.com/drpicox/uoc-raft-2013p), from the year before its paper was presented.
- [Research](/research/) -- the tools of my thesis were released under the GPL: the [stream compiler](https://github.com/drpicox/acotescc), its [runtime](https://github.com/drpicox/acolib) and a [tracing library](https://github.com/drpicox/mintaka).
- [The next word](/projects/next-word/) and [a relativistic rocket](/projects/rocinante/) -- two small things rewritten for this site, each with its original a link away.

And this site itself, with nothing underneath it:
[drpicox/david-rodenas.com](https://github.com/drpicox/david-rodenas.com).

Use \`ls\` to see them, or \`cat angularjs\` to read one here.
`},{file:"open-source/packages.md",markdown:`---
title: What strangers install
summary: Thirty-four npm packages, most written for one project. A few kept being downloaded for years, by people nobody told about them.
order: 2
was: /projects/packages/
---

# What strangers install

Thirty-four packages on npm are mine. Most were written for one project and
are of interest only to it. None was ever promoted, and a few kept being
installed anyway, years after I had stopped looking:

::packages

Each row of bars is on its own scale: it shows the shape of a package's life,
and the number beside it says how much.

## What is in it

- **\`string-cache-map\` had its best year four years after it was written.**
  It is from 2018 and was downloaded a few hundred times a year until 2021;
  in 2022 it was downloaded fifty thousand times.
- **\`async-barrier\` is still growing.** Its best year so far is 2024, six
  years after it was published, and it is a helper for writing tests.
- **\`grunt-frontmatter\` is the other shape**: it peaked in 2017 with Grunt
  itself, and has been going quietly ever since.

## What it is not

A download is not a person. The registry counts every mirror, every robot and
every build server that ever ran an install, and one company's continuous
integration can be most of a package's year. What the numbers do say is that
the code is in use somewhere, by someone who found it on their own and did not
replace it.
`},{file:"projects/adventure.md",markdown:`---
link: /teaching/adventure/
order: 51
---
`},{file:"projects/architecture.md",markdown:`---
title: How this site is built
summary: The source of this site as boxes and arrows, commit by commit — the program an AI wrote, and the rules it is held to.
order: 90
---

# How this site is built

The code of this site is written by an AI — Claude, in Claude Code — from
what I ask of it. I say what the site is and how it should be made; it
writes the program, and the tests. In 2026 Anthropic certified me as a
[Claude Certified Architect – Foundations](https://www.credly.com/badges/cf2b774f-c23c-4806-ab68-18d20a63302e).

The picture is that program. Every ball is a file, every box a folder of the
frame or a feature, and every arrow a box that needs another. It is read from
the source by the TypeScript compiler, at every commit that changed it. Play
it and watch it grow; tangle it to see the same files with nobody saying
where anything goes, and untangle it again. Put the tests in, and every file
with something in it to run that no test imports directly is drawn as a
ring.

The picture can be looked through lenses. A ball can be as big as the files
that need it — the hotspots, the files a change reaches first — or as the
files it needs; as all the files a change to it could reach, near or far; as
much as it stands between the others; as the commits that have changed it so
far, which grows as the history plays and stops where a file settles; or as
its lines. It can be coloured by how lately it changed, by how often files
standing where it stands changed, or by how stable its box is, with the
arrows that go against stability in red. Threads can be drawn between the
files that changed together, dashed where no arrow joins them; tangled, they
pull the files together too. Every file a commit changes rings as it comes.

Point at a file, and what it is asked to show comes out, said on the line
over the picture so that no word covers an arrow: its own arrows, what it
needs and what needs it, each in the colour the line keys it to, one arrow
out or as far as they go — all a change to it could reach, and all whose
change could reach it; the group the arrows gather it into; or the files
that changed with it. Click a file or a box, and the panel by the picture
tells of it at the commit shown: where a file stands in the network, what
its history has been and what it changed with; a box's couplings, with the
sum worked out. Every file and box it names leads to its own details, and a
link leads to the code on
[GitHub](https://github.com/drpicox/david-rodenas.com) as it stood then. With
nothing chosen, the panel tells of the network as a whole.

::architecture

How often each file changes, how far a change travels, and which files
change together with no arrow between them is the other half of this
picture: [how this site changes](/projects/changes/).

## What the tangle shows

Tangled, with no boxes, the files arrange themselves by the arrows alone,
and structures appear: knots of files that need one another, and files that
everything seems to pass through. Both can be counted, and the figures here
follow the picture's history as it plays.

**The network.** Read as network science reads any network, the source is
files joined by arrows, and the first questions are the ones asked of every
other: how the links are spread among the files, and how far apart the files
are.

::tangle-network

When this was written, on 29 September 2026, most files were needed by one
or two others and a few by very many, the tail that the log scales keep in
sight. And the files were far more clustered than in a random network of as
many files and links, where two files joined to a third are seldom joined to
each other, while the ways between them were nearly as short. Watts and
Strogatz called a network like that a small world (1998): clustered like a
lattice, near like a random network. Humphries and Gurney made the two one
number, small-world-ness (2008): the clustering over a random network's,
over the length of the ways over a random network's, a small world above
one. Until then it had grown with the source, which says less than it
seems: a random network's clustering falls as it grows with as many links a
file, and this one's had hardly fallen. Christopher Myers found the graphs
of what works with what inside several open-source programs to be small
worlds too, and scale-free, a few of their parts linked to very many (2003);
no such fit is made here.

With nothing chosen, the panel by the picture tells more of the network
at the commit shown: whether files with many links join files with few, as
Newman found technological networks mostly do (2002); how deep its knot is,
its deepest core, what is left when every file with fewer links than some
number is taken away, again and again (Seidman, 1983); and how tall its stack
of what needs what. Choose a file, and it tells the file's own: its place by
PageRank (Brin and Page, 1998), which is to be needed by files that are
themselves needed; how near it is to the rest, and how much it stands between
them (Freeman, 1978).

**The groups the arrows make.** The Louvain method (Blondel and others,
2008) finds the groups a graph makes without being told any. How much a
grouping keeps its arrows inside its groups, beyond what arrows drawn at
random would, is its modularity (Newman and Girvan, 2004); the method moves
each file into the neighbouring group that raises it most, then treats each
group as one file and starts again, until nothing moves. The modularity of
the boxes can be worked out the same way.

::tangle-groups

Some features make a group of their own, whole: islands, as the rules want.
Where the arrows gather several boxes into one group, their files are more
tied to one another than to the rest — often a feature and the part of the
frame it leans on most, sometimes features that lean on the same things.
Set pointing to show its group, and the picture draws any file's.

**The bridges.** Some files stand between the others: most of the shortest
ways from one file to another pass through them, the arrows read either
way. Set the size to bridges, and the picture shows how much each does.

::tangle-bridges

When this was written, on 28 September 2026, the first three were the
contract every feature fulfils, the one way to make an element on the page,
and the one way to make text safe to print: files where much of the source
meets. Read either way, the arrows say where the parts of the source meet,
not which way a change would go; a file that needs nothing carries no change
through it.

**How far a change could reach.** Every arrow is a road a change could take
back to what needs it. The share of the source a change to one file could
reach, on average, following them all the way, is a design's propagation
cost (MacCormack, Rusnak and Baldwin, 2006); set the size to reach, and the
picture shows each file's.

::tangle-reach

A source that grows by features, which little else needs, sees it fall: a
change inside a new feature can reach little beyond it. How far changes did go,
rather than could, is on [how this site changes](/projects/changes/).

## The arrows point one way

A rule written in a document is a rule that can be missed, by a person or by
an AI. So the rules of this code are not in a document: they are tests it has
to pass. \`architecture.test.ts\` reads the same graph this picture draws, and
fails when

- a file outside a folder named \`browser/\` touches the page,
- the frame imports a feature,
- a feature imports another: where two go together, it is the composition
  that says so, as it hands the stars whatever world turns,
- two boxes, or two files, need each other round in a circle,
- a file exports more than one value,
- a feature is missing from the diagrams in \`ARCHITECTURE.md\`.

Some of what the pages here measure can only be held, not forbidden. A
ratchet turns one way. A file in the source,
[\`architecture.ratchet.json\`](https://github.com/drpicox/david-rodenas.com/blob/main/src/architecture.ratchet.json),
keeps where four measures of the source stand, and a test fails if any of
them gets worse. When one gets better, the test fails too, until the new
value is written into the file, in the same commit, so that the gain cannot
be lost again. A limit drawn by taste would either fail on the first day or
be too loose to catch anything; a ratchet starts where the source is, and
only lets it go forward. It asks nobody, person or AI, to remember anything:
whatever makes the shape worse is told so, by name.

For each measure, the figure sets what the ratchet holds beside what the
source measures. What it holds is read from the file at every commit since
it came in, a band that steps wherever the file was changed. What the source
measures is taken at every commit of the history, as the ratchet takes it
now, the commits before it began as well, a line inside the band. Under
them, how the ratchet went: when it began, what it held, and every time it
was tightened since, or loosened.

::ratchet

And what [how this site changes](/projects/changes/) finds, files that keep
changing together with no arrow between them, is held too: two files of
different boxes that changed together twice with nothing joining them need a
test that imports both, so that what they agree on, which no import states,
is written down where breaking it fails. Two files of one box changing
together is what makes the box one, and the files that put the features
together change with everything they put together: both are left out. So
the page the build writes and the scripts that take it over agree in a test;
so do the theme the head paints before anything shows and the one the
theme's script settles, and the list at the end of a directory's page and
what \`ls\` prints there.

Two more things watch the AI as it works, and they are in the repository
too. The first time in a session it edits a file of the source, it is told
what the history knows of that file: how often it has changed, what it
changes with, and whether a test holds what they agree on — the panel beside
the picture, said at the moment it matters. Of a file the history does not
know yet, it is told the rules every file keeps, and whether any test imports
it yet. It cannot commit, nor end its turn, while the type check or the tests
are red, and a check that runs out of time counts as red; the checks that
read the history read it as the deploy will write it, with what is being
committed in it. Then, after every push, the deploy breaks the lines that
push changed on purpose, one small change at a time, \`===\` into \`!==\`, \`&&\`
into \`||\`, and lists the ones no test noticed. Code coverage says a line was
run; this says whether running it was checked, which is the difference
[a program that tests nothing](/research/coverage-generated/) makes plain.
And it lists what no test runs, not as a number to raise but as a question
each file asks. If nothing in the site uses it, it has no purpose, and goes.
If only a browser runs it, it is hard to test where it is, and what it
decides can move out of the browser. And if the site uses it and no test
runs it, it has a behaviour no test states yet, and the test is what is
missing: the first such test said, of every page, that every figure it names
stands in its HTML, which the build had never been made to prove.

The dashed arrows need only a type: a box that depends on an interface, not
on what implements it. That is dependency inversion, and it is what lets a
feature be removed by removing its folder.

## 8 September 2026

On its first day the source was sorted by kind of file: a \`core\` and a \`ui\`.
On the second it was sorted by what the site is — a frame, and the features
standing in it — in one commit: *The folders say what the site is, not what
kind of file each one holds*. Drag the slider back to it and watch the files
cross.
`},{file:"projects/bird-cards.md",markdown:`---
title: The program that finished before the professor left
summary: A Prolog parser for a field guide to birds, 1999, and the one idea that made it instant where everyone else's took twenty minutes.
order: 42
---

# The program that finished before the professor left

*Tècniques i Mètodes d'Intel·ligència Artificial*, FIB, June 1999. The lab
was a parser: a field guide to birds, one card per species written in
ordinary Spanish sentences, to be read by a Prolog program and turned into
facts a program could ask questions of.

\`\`\`
Nombre: Abubilla, Upupa epops.

Identificación: Plumaje pardo-rosado; en vuelo alas y cola blancas y
negras, muy anchas; moño rosado, con puntas negras y largo pico…
\`\`\`

becomes

\`\`\`prolog
nombre(vulgar([abubilla]), cientifico([upupa, epops]))
identificacion([plumaje([plumaje, pardo-rosado]), vuelo([vuelo]),
                alas([alas]), cola([cola, blancas, y, negras, muy, anchas]), …])
\`\`\`

The day it was due, the professor came round with a floppy of test cards,
handed it over, and started to walk away, because with everyone else's
program the test took ten or twenty minutes to run. We put the disk in,
looked at what was on it, ran the program, and called after him before he
had reached the door. It was done.

## What the code says happened

I remembered the reason as *an LL grammar*, and after twenty-seven years I
was not sure the memory was right. The ten versions are still on a floppy — \`T1.PL\` to \`TF.PL\`, the eighth
to the fourteenth of June — and a classmate's beside them, so it can be
checked. Both are the same size and both are DCGs, Prolog's grammar rules.
The difference is the shape of the rules.

The other program looks for **keys inside a sentence**: it walks the words,
and at each one asks whether it is a key, or a superkey with keys inside it,
or a separator, and on failure it backs up and tries another reading —

\`\`\`prolog
s_SuperClave(F)        --> s_LClaves(F, [], Ffin, _), s_SuperClave(Ffin).
s_SuperClave([F|Ffin]) --> t_SuperClave(_, F, Fdins), s_VariasClaves(Fdins, []), s_SuperClave(Ffin).
s_SuperClave(F)        --> s_LPalabras(Lp, Lf), s_SuperClave_F1(F, Lp, Lf).
\`\`\`

Three alternatives for the same head, none of which can be told apart
without reading ahead, so Prolog tries them in turn and, deep inside a long
card, tries them again and again. That is what a twenty-minute run is.

Mine decides at the **first word**:

\`\`\`prolog
s_UnaFicha(F) --> s_Identificacion(F).
s_UnaFicha(F) --> s_Nidificacion(F).
s_UnaFicha(F) --> s_Alimentacion(F).
s_UnaFicha(F) --> s_Habitat(F).
s_UnaFicha(F) --> s_Nombre(F).

s_Nombre(nombre(vulgar(Lv), cientifico(Lc)))
    --> t_Nombre, t_DosPuntos, s_NomPalabras(Lv), s_NomSeparador, s_NomPalabras(Lc), s_Punto_PotserNula.
\`\`\`

Every alternative of \`s_UnaFicha\` begins with a terminal that no other
begins with — \`Nombre\`, \`Identificación\`, \`Alimentación\` — so the first
token picks the rule and nothing is ever tried twice. Inside each rule the
same holds: lists are read by "one more, or none" pairs that never need to
look back, and \`analisis\` cuts, with \`!\`, at the first parse. The grammar is
LL(1) by construction — which is what I had set out to write, having just
learnt in the compilers course what it bought — and the facts the cards had
to become were rewritten until a grammar of that kind could produce them,
which is the other half of the trick.

It is the same lesson as the one the thesis taught later about
[loops](/research/loops-into-zones/): the algorithm was not made faster. It
was rewritten so that the machine underneath — here, Prolog's search — had
nothing to search.
`},{file:"projects/blueprints.md",markdown:`---
title: Blueprints
summary: The data this site keeps — the weather since 1780, the air, the sea, its own source — as nodes to wire together, the way Unreal and Unity wire their programs: sources, filters, steps, statistics and pictures, with dials to turn. Twenty examples to start from, the last one yours.
order: 92
---

# Blueprints

A blueprint is a program drawn as boxes and wires. Unreal calls its visual
scripts by that name, and Unity draws its own the same way: data comes in on
the left, flows along the wires through each step, and comes out as a
picture. Every wire has the colour of what flows along it — a table is blue,
a number green, a graph orange — so what fits where is seen before it is
tried.

Each page of open data on this site asks its data one question. These are
the same data, and this site's own source, taken apart into nodes that can be
wired into questions of your own: the months at a weather station joined to
the months at a measuring point, a correlation, the season taken out, a
picture.

- **A wire goes from an output**, on the right of a node, **into an input**
  on the left of another, of the same colour: a table into a table, a number
  into a number. While one is dragged, the pins it fits are lit.
- **Choose a node**, and what could come next is offered under the canvas,
  read off what it gives: first, keeping some of its rows — only the years
  measured whole, or some of its years, seasons or stations, which keeps
  every one until you choose; then a picture of it, the season taken out, a
  join with another source standing apart. A click adds it to its right,
  where nothing else stands, wired and written, and offers what could come
  after that.
- **Press an output's name** to look at what it gives: a table's first rows,
  and what its columns are. A wire says what it carries when pointed at.
- **Drag from a pin** to wire it. Let go on another pin to join them, or in
  empty space to choose what comes next, from what fits: it stands where the
  wire was let go, though never to the left of what feeds it nor to the right
  of what it feeds, and on no other node.
- **Double-click** the canvas, or press the space bar, to add any node; with
  fingers, tap **＋ Node**. Type what it is called, or what it does in your
  own words: filter finds Keep rows, chart the pictures, average Group.
- **Drag a node by its title** to move it, and the canvas to move about;
  **Ctrl and the wheel** zoom. Shift and a drag choose several; Delete takes
  them away, and Ctrl+Z brings them back.
- **Undo**, or Ctrl+Z, takes back the last thing done, never something
  that changed nothing: a year typed into a field is one thing, taken back
  whole, even with the keyboard still in the field; in a box of several
  lines, the table of Your own, each line typed is one, and each paste.
  **Redo**, or Ctrl+Shift+Z, does it again.
- **◉**, beside a value, puts it on the board as a dial. The title of every
  picture on the board finds its node. A picture that cannot be painted
  anew keeps the last one, greyed, under why: fetching its data, while a
  station's file is on its way, or which step before it cannot run, and
  why, with a button that finds that step.
- **The line along the top of the canvas** says what was just done, or why
  it could not be — a node added, a wire refused, a filter set to keep
  every row when it is given another column, or a test its value keeps no
  row under, and what it asked before — until you do the next thing, and,
  on its right, what is under the pointer, down to where a filter's numbers
  run. It stays at the top of the window while any of the canvas is on
  screen.
- **Examples** opens any of the twenty below; **Text** shows the blueprint
  as text, to read, to copy, or to write by hand. Each closes as it opened,
  or with Escape; what you typed into the text is kept in this browser, not
  applied, and shown there again, even after another page, until **Apply**
  writes it or **Throw away** lets it go. Apply writes nothing while a line
  cannot be read, and says which.
- **Full screen** gives the editor the whole window, and the tab its name:
  the canvas as wide as the window and as tall as it leaves room for, and
  the board under it. **Fit** there looks from no further than titles can
  be read, at a big blueprint from where its data comes in. On a phone,
  where a finger on a canvas in the page scrolls the page, **Work on it**
  does, over the canvas. **← Back to the page**, Escape or
  the browser's Back gives the page back, where you were: Escape lets go of
  one thing at a time first — a menu or a panel, a drag, what is chosen.
  Where the browser can, **⤢** hides its own frame too, and Escape gives
  that back before the whole window, or first of all in a browser that
  keeps Escape to itself.

Everything runs here, in your browser, on the files this site serves, and
your changes to each example are kept in this browser until you reset them;
open another and come back, and Undo still takes them back one by one, for
as long as you stay on the page.
**Link** copies a link that opens a blueprint as you left it.

Twenty to start from, each a working blueprint, in the editor's
**Examples** menu or here:

- **The weather and the air**: [nights that do not cool](#nights-that-do-not-cool), a source, a picture and a trend; [one season, year by year](#one-season-year-by-year), with filters; [a working day, in NO2](#a-working-day-in-no2), a heat map; [the NO2 through the day](#the-no2-through-the-day), a line a season and each month's highest hour; [thirty years of NO2](#thirty-years-of-no2-every-measuring-point), every measuring point joined to its name; [Barcelona since 1780](#barcelona-since-1780), the longest series the site keeps — and [the page of hot nights](/projects/hot-nights/#the-long-record) has more of it.
- **The two, crossed**: [does the heat bring the NO2?](#does-the-heat-bring-the-no2), the season and the years taken out; [patterns of heat and NO2](#patterns-of-heat-and-no2), season by season, the rain, the span of a day; [does the NO2 rise as the evening cools?](#does-the-no2-rise-as-the-evening-cools), a guess put to the data; [what the lockdown did to the evening](#what-the-lockdown-did-to-the-evening), the spring of 2020; [does a warm sea go with warm nights?](#does-a-warm-sea-go-with-warm-nights), the sea beside the weather — and [the sea's own page](/projects/sea/) has more of it.
- **This site's own source**: [the files everything needs](#the-files-everything-needs), by PageRank; [how much the files are needed](#how-much-the-files-are-needed), a histogram; [what changes, and what is needed](#what-changes-and-what-is-needed); [files that keep changing](#files-that-keep-changing), a filter on the graph; [the groups the arrows make](#the-groups-the-arrows-make), tangled; [the source, grown](#the-source-grown), a dial along every commit.
- **The programs**: [technical debt](#the-programs-as-nodes) and [the rocket](#the-rocket-as-a-node), as nodes.
- **[Your own](#your-own)**: a table you paste.

Between them they paint every picture a blueprint can — bars, lines, a
scatter, a heat map, a histogram, a table, a number, the source in its boxes
and tangled, a program's own — and read every kind of data the site keeps.

\`\`\`::blueprint
## Nights that do not cool
# The simplest: one source, one picture, one statistic. The days of a kind at a weather station, year by year, a bar a year — faint where the year was not measured whole, or is still running — and the straight line fitted through the whole years, as the change it makes each decade. Turn the station and the kind on the board.
station = dial "Station" value: WU
kind = dial "Kind of day" value: torrid-nights
days = weather-days station: station kind: kind
bars "Days a year" table: days x: year y: days faded: whole
whole = keep "Only the whole years" table: days column: whole is: equals value: yes
trend = trend table: whole y: days
readout "Each decade" value: trend.per-ten unit: days about: "the change along the straight line fitted through the whole years"

## One season, year by year
# Filters keep some rows and leave the rest. Here, the months of one season, of the years measured whole; then a row a year, the season's mean night, and the straight line through it. A filter's value is offered from the column's own values, so the dial is a list of the seasons.
which = dial "Season" value: summer
months = weather-months station: X4
only = keep "Only one season" table: months column: season is: equals value: which
whole = keep "Only the months measured whole" table: only column: whole is: equals value: yes
years = group "A year a row" table: whole by: year value: tn how: mean
lines "The season's mean night, year by year" table: years x: year y: tn
trend = trend table: years y: tn
readout "Each decade" value: trend.per-ten unit: °C about: "along the straight line fitted through the years"

## A working day, in NO2
# The table the NO2 page draws, made of its parts: a measuring point's mean at every hour of the day in every month of the year. Monday to Friday has a shape a weekend has not; choose the days on the board. The network numbers its hours 1 to 24, and does not say by which clock.
where = dial "Measuring point" value: 08019043
days = dial "Days" value: workdays
hours = no2-hours station: where days: days from: 2015
heatmap "NO2, hour by hour and month by month" table: hours x: month y: hour value: no2

## The NO2 through the day
# A measuring point's day, hour by hour, a line a season: a dip in the afternoon, and a rise into the evening. Under it, the hour the evening is at its highest, month by month — later in summer than in winter at most points; at Eixample and Gràcia, in Barcelona, it hardly moves. Choose the days on the board: weekends too. The network numbers its hours 1 to 24, and does not say by which clock.
point = dial "Measuring point" value: 17079003
days = dial "Days" value: workdays
day = no2-hours "Every year together" station: point days: days
seasons = group "A row an hour and a season" table: day by: hour and: season value: no2 how: mean
lines "NO2 through the day, a line a season" table: seasons x: hour y: no2 split: season
late = keep "From hour 16 on" table: day column: hour is: at-least value: 16
highs = top "Each month's highest hour" table: late by: no2 count: 1 per: month
lines "The hour the evening is at its highest, month by month" table: highs x: month y: hour

## Thirty years of NO2, every measuring point
# Every measuring point's yearly mean, a line each, named by joining the points to their names. The trend is of all of them at once, which says less than any one line does: pull a wire out of the table into empty space, and keep the rows of one point to see its own.
years = no2-years station: all
names = no2-stations
named = join left: years right: names
whole = keep table: named column: whole is: equals value: yes
lines "NO2 a year, a line a measuring point" table: whole x: year y: no2 split: name
trend = trend table: whole y: no2
readout "Each decade, every point together" value: trend.per-ten unit: µg/m³

## Barcelona since 1780
# The longest series the site keeps: Barcelona's mean temperature every year since 1780, the Meteocat's, and the straight line through the years from the dial's on, as the change it makes each decade. Turn the dial to see how much the line depends on where it starts.
start = dial "From" value: 1780
years = barcelona-years
kept = keep "From the dial's year on" table: years column: year is: at-least value: start
lines "Barcelona's mean temperature, year by year" table: kept x: year y: mean
trend = trend table: kept y: mean
readout "Each decade" value: trend.per-ten unit: °C about: "along the straight line fitted through the years from the dial's on"

## Does the heat bring the NO2?
# The Meteocat's weather station and the Generalitat's measuring point in one town, month by month. As measured, warm months have less NO2 than cold ones: that is the season, which both follow. Each month less its month's mean takes the season out, and less its year's mean too takes out the years, along which the air has got cleaner and the weather warmer; what is left can have the other sign. A correlation says what goes with what, never why. Badalona, Sabadell, Girona and Tarragona have both.
town = dial "Weather station" value: WU
point = dial "Measuring point" value: 08015021
heat = weather-months station: town
air = no2-months station: point
both = join left: heat right: air
whole = keep "Months measured whole" table: both column: whole is: equals value: yes
season = season "Less each month's mean" table: whole by: month
years = season "Less each year's mean too" table: season by: year
measured = correlation table: whole x: tx y: no2
seasonless = correlation table: season x: tx y: no2
yearless = correlation table: years x: tx y: no2
readout "As measured" value: measured.r about: "Pearson's r of the mean daily maximum and NO2, month by month"
readout "The season taken out" value: seasonless.r about: "each month less its month's mean"
readout "The years taken out too" value: yearless.r about: "and less its year's mean"
scatter "What is left of each month" table: years x: tx y: no2

## Patterns of heat and NO2
# The same two networks, taken further apart, on Girona. With the season and the years taken out, what is left of each month kept to the summers, against the heat of the day; to the winters, against the cold of the night; set against the rain; and against the span between a day's highest and lowest, which a formula works out. The heat map is what is left of the NO2, month by year: which months stood out, and when.
town = dial "Weather station" value: XJ
point = dial "Measuring point" value: 17079003
heat = weather-months station: town
air = no2-months station: point
both = join left: heat right: air
whole = keep "Months measured whole" table: both column: whole is: equals value: yes
seasonless = season "Less each month's mean" table: whole by: month
odd = season "Less each year's mean too" table: seasonless by: year
spanned = formula "The day's span, added" table: odd name: span formula: "tx - tn" unit: °C
summers = keep table: spanned column: season is: equals value: summer
winters = keep table: spanned column: season is: equals value: winter
hot = correlation table: summers x: tx y: no2
cold = correlation table: winters x: tn y: no2
wet = correlation table: spanned x: rain y: no2
wide = correlation table: spanned x: span y: no2
readout "Summers: the heat of the day" value: hot.r about: "r of the daily maximum and NO2, summers only"
readout "Winters: the cold of the night" value: cold.r about: "r of the daily minimum and NO2, winters only"
readout "The rain" value: wet.r about: "r of the month's rain and NO2"
readout "The day's span" value: wide.r about: "r of the gap between the day's highest and lowest, and NO2"
scatter "The day's span against NO2, a colour a season" table: spanned x: span y: no2 colour: season
heatmap "What is left of the NO2, month by year" table: odd x: month y: year value: no2

## Does the NO2 rise as the evening cools?
# A guess, put to the data: at the end of the day the air cools, and the NO2 comes down with it. There are no hourly temperatures here, only each day's highest and lowest; so the blueprint asks it month by month — how much the NO2 rises from the afternoon to the evening, against how cold the month's nights were and how much its days cooled, the span between their highest and lowest — with the season and the years taken out, as in the two before it. The hours of the afternoon and of the evening are dials. A correlation says what goes with what, never why.
point = dial "Measuring point" value: 17079003
town = dial "Weather station" value: XJ
days = dial "Days" value: workdays
afternoon-hours = dial "The afternoon, hours" value: "13 16"
evening-hours = dial "The evening, hours" value: "19 22"
hours = no2-hours "Each year apart" station: point days: days years: each
early = keep "The afternoon's hours" table: hours column: hour is: between value: afternoon-hours
late = keep "The evening's hours" table: hours column: hour is: between value: evening-hours
early-mean = group "The afternoon, a row a month" table: early by: year and: month value: no2 how: mean name: afternoon
late-mean = group "The evening, a row a month" table: late by: year and: month value: no2 how: mean name: evening
paired = join left: late-mean right: early-mean
rise = formula "The evening's rise" table: paired name: rise formula: "evening - afternoon" unit: µg/m³
weather = weather-months station: town
both = join left: rise right: weather
whole = keep "Months measured whole" table: both column: whole is: equals value: yes
spanned = formula "The day's span, added" table: whole name: span formula: "tx - tn" unit: °C
seasonless = season "Less each month's mean" table: spanned by: month
odd = season "Less each year's mean too" table: seasonless by: year
summed = summary table: whole column: rise
measured = correlation table: spanned x: tn y: rise
cold = correlation table: odd x: tn y: rise
wide = correlation table: odd x: span y: rise
readout "The evening's rise" value: summed.mean unit: µg/m³ about: "the mean, month by month, of the evening's hours less the afternoon's"
readout "Colder nights, as measured" value: measured.r about: "r of the daily minimum and the rise: the season, mostly"
readout "Colder nights, the season and the years out" value: cold.r about: "r of what is left of each, month by month"
readout "Days that cool more, the season and the years out" value: wide.r about: "r of the span between the day's highest and lowest, and the rise"
scatter "What is left of each month: the day's span against the evening's rise" table: odd x: span y: rise colour: season

## What the lockdown did to the evening
# In the spring of 2020 Spain was in lockdown: few cars on the streets, and people at home. A measuring point's April, hour by hour, a line a year: in 2020 the NO2 fell, and the evening's rise all but went, while the morning's stayed, smaller. Under it, the evening's rise in that month, year by year. That April was also the wettest in years, and its days cooled least, which by the guess before would shrink the rise too; but wet Aprils before it still rose. Turn the month: in March, half of it in lockdown, the rise was smaller; in May it was all but gone too.
point = dial "Measuring point" value: 17079003
which = dial "Month" value: 4
hours = no2-hours "Each year apart" station: point days: all years: each
month = keep "One month" table: hours column: month is: equals value: which
some = keep "Five years" table: month column: year is: between value: "2017 2021"
lines "NO2 through the day, a line a year" table: some x: hour y: no2 split: year
early = keep "The afternoon, hours 13 to 16" table: month column: hour is: between value: "13 16"
late = keep "The evening, hours 19 to 22" table: month column: hour is: between value: "19 22"
early-mean = group "A row a year" table: early by: year value: no2 how: mean name: afternoon
late-mean = group "A row a year" table: late by: year value: no2 how: mean name: evening
paired = join left: late-mean right: early-mean
rise = formula "The evening's rise" table: paired name: rise formula: "evening - afternoon" unit: µg/m³
bars "The evening's rise in that month, year by year" table: rise x: year y: rise

## Does a warm sea go with warm nights?
# The sea off Barcelona, from NOAA's daily analysis, and the Meteocat's weather station of Badalona, by the sea, month by month. Both follow the season, and both the years; with each month less its month's mean, and less its year's, what is left is how unusual a month was, and whether an unusually warm sea went with unusually warm nights. A correlation says what goes with what, never why.
sea = sea-months point: barcelona
nights = weather-months station: WU
both = join left: sea right: nights
whole = keep "Months measured whole" table: both column: whole is: equals value: yes
seasonless = season "Less each month's mean" table: whole by: month
odd = season "Less each year's mean too" table: seasonless by: year
measured = correlation table: whole x: sst y: tn
left = correlation table: odd x: sst y: tn
readout "As measured" value: measured.r about: "r of the sea's monthly mean and the mean night, month by month"
readout "The season and the years taken out" value: left.r about: "r of what is left of each"
scatter "What is left of each month: the sea against the nights" table: odd x: sst y: tn colour: season

## The files everything needs
# This site's own source, at its last commit, as a graph: a node a file, an arrow a file that needs another. Measured by PageRank — needed by what is itself needed — the ten at the top, and the whole source drawn as the architecture page draws it, each file as big as the files that need it and as deep as its PageRank.
source = source
ranked = measure graph: source what: pagerank
ten = top table: ranked by: pagerank count: 10
show-table "The ten most needed, by PageRank" table: ten rows: 10
picture "The source, as needed as it is" graph: ranked size: needed colour: pagerank

## How much the files are needed
# A histogram: the files of this site's source by how many others need them, cut into bins with round edges, a bar a bin. Most are needed by few, and a few by very many: the tail the architecture page draws on its log scales.
source = source
files = files graph: source
spread = histogram table: files column: needed bins: 20
bars "Files, by how many need them" table: spread x: from y: count
summed = summary table: files column: needed
readout "Half the files are needed by at most" value: summed.median unit: files
readout "The most needed is needed by" value: summed.highest unit: files

## What changes, and what is needed
# A file many others need is hard to change, which, as Robert C. Martin says, only hurts if it has to change. Each file's commits so far against how many files need it, and the correlation of their ranks, which asks only whether the files needed more are the ones changed more.
source = source
changed = measure graph: source what: changes
scatter "Changes against needed by, a dot a file" table: changed x: needed y: changes label: file
ranks = correlation table: changed x: needed y: changes of: ranks
readout "Spearman's r" value: ranks.r about: "of how many files need a file and how many commits changed it"

## Files that keep changing
# A filter on a graph: only the files changed at least as many times as the dial says — a slider, since the filter compares numbers — drawn where they stand, as big and as warm as their changes, and listed, the most changed first.
often = dial "Changed at least" value: 10
source = source
changed = measure graph: source what: changes
kept = keep-files "Only the files changed that often" graph: changed column: changes is: at-least value: often
picture "Where they stand" graph: kept size: changes colour: changes
ranked = sort table: kept by: changes order: falling
show-table "The files, the most changed first" table: ranked rows: 12

## The groups the arrows make
# The Louvain method finds the groups a graph makes without being told any (Blondel and others, 2008). Each file coloured by its group, and the source tangled, with no boxes, only the pull of what needs what; and how much the groups keep their arrows inside, their modularity (Newman and Girvan, 2004).
source = source
grouped = measure graph: source what: group
picture "Tangled, a colour a group" graph: grouped colour: group layout: tangle
figures = network graph: source
readout "Modularity of the groups" value: figures.modularity

## The source, grown
# The history plays here too: a dial along every commit that changed the source, and the source as it stood then. Under it, the files that ship after each commit, the whole history long.
when = dial "Commit" value: 60
then = source commit: when
picture "The source then" graph: then
commits = commits
lines "Files, commit after commit" table: commits x: commit y: files

## The programs, as nodes
# Every program on this site is a node as well — the simulation of technical debt, the relativistic rocket — its dials its inputs, the figures of its answer its outputs, a list of them a table, and its own picture on the board. Here a dial turns the interest a shortcut costs, and the months the simulation gives back are drawn again as two lines, beside the month in which the clean road overtakes the one with shortcuts.
interest = dial "Interest a shortcut costs, %" value: 10
debt = technical-debt interest: interest
lines "Features delivered, both roads" table: debt.months x: month y: cleanCumulative and: debtCumulative
readout "The clean road overtakes at month" value: debt.break-even-month

## The rocket, as a node
# The relativistic rocket is a node too: two of its dials on the board, and two of its numbers wired into numbers — the years the crew lives through, and the years that pass at home. Its own table, of every destination at that acceleration, comes onto the board with it. It gives numbers and takes numbers and a destination, so it wires to what takes a number: a Number, a Formula's table, not the NO2.
pull = dial "Acceleration" value: 1
where = dial "To" value: "Tau Ceti"
trip = rocket acceleration: pull to: where
readout "Years on board" value: trip.trip-on-board-years
readout "Years at home" value: trip.trip-at-home-years

## Your own
# A table of your own, pasted over the one in the node — a first line of names, then a line a row, as a spreadsheet copies it too — and a picture of it. Wire it to anything else here: join it to a station's years, or set it beside the NO2.
mine = your-data text: "year, value\\n2021, 3\\n2022, 5\\n2023, 4\\n2024, 8\\n2025, 7"
bars "Your picture" table: mine
\`\`\`

## How it is made

A blueprint is written in this page as text, one node a line —
\`name = kind input: value\`, where a value that names another node is a wire
from it, unless the input names a column or holds words of its own, where a
wire names the output after a dot, as \`y: dial.value\` — and the build runs it
on the same files the browser fetches, so the pictures are in the page before
any script: the first blueprint is drawn under its board, and the text of
every one is there to read. The twenty
are written in one place, each under a \`## Title\` line, with what it is about
in \`#\` lines under it, which the language reads as remarks. In the browser,
the same text becomes the canvas, and its Examples menu; and full screen is
a step of the browser's history, so that Back, or a phone's gesture for it,
gives the page back as it gives back any page. A feature of the
site brings the nodes about its own data, as it brings its pages and its
tools; the frame brings the dials, the steps, the statistics and the pictures
every blueprint has. A kind of node, wherever it comes from, may say beside
its title other words a reader would look for it by, filter for Keep rows,
and the menu looks for those too.

How the site itself is built, and the rules it is held to, is
[another page](/projects/architecture/).
`},{file:"projects/changes.md",markdown:`---
title: How this site changes
summary: The history of this site's source, read for what changes, how often and with what — the picture of the source seen through its changes, the files that never settle, how far a change travels and which files stand where changes are, and the dependencies no arrow shows.
order: 91
---

# How this site changes

[How this site is built](/projects/architecture/) draws where each file
stands. This is how often each one moves. Git keeps every commit, and every
commit says which files it changed; read over the whole history, that says
what the arrows cannot: which files settle and which never do, how far a
change travels, which files stand where changes happen, and which change
together although nothing in the code joins them.

Like the picture of how it is built, every figure here is read off the
history at every push, so it is always the commit being published. Play the
history, drag it, or press a commit on the picture of changes, and every
figure below shows the source as it stood then.

::change-player

## The picture, as it changed

The picture of how this site is built, seen through its history: each ball
as big as the commits that have changed it so far, and warm as it changed
lately, cooling by half every six commits; a warm thread between two files
that changed together twice or more, dashed where no arrow joins them. Play
the history and the heat moves: a feature being written glows and cools,
while the frame under the features warms again each time a new one is
written. Tangle it, and what changed together pulls together too. Point at a
file for what changed with it, or change the lenses for anything else the
picture of how it is built can show. Click a file, and the panel by the
picture tells its history: when it was written, every commit that changed it
up to the one shown, what it changed with, what its ground would lead one to
expect, and a link to its code.

::change-graph

## Where the changes went

::change-matrix

Each row is a box as it stands now, a folder of the frame or a feature,
holding its files over their whole lives, from before they moved there too;
the files that are gone have a row of their own. Each column is a commit.
Read across, the features come in one after another, each written in a
burst and then mostly left alone, while the frame under them keeps being
touched. Read down, a column shaded from top to bottom is a sweep: one
commit that changed more than thirty files at once. Point at a cell for
what its commit did there.

## Written, then left alone

The first thing the history says is how little changes. Most files are
written once and not touched again, and a file is likeliest to change in
the commits right after the one that wrote it.

::change-settling

A file is hottest just after it is written, while what it has to do is
still being settled. Then it cools, and stays cool.

## The files that never settle

Some files never cool. They are not the young ones.

::change-hotspots

Adam Tornhill calls a file that changes often and is also large, its lines
standing in for how complex it is, a hotspot (*Your Code as a Crime
Scene*, 2015), and starts there: the table gives both. When this page was
written, on 28 September 2026, most of the files at its top were ones every
feature, or every page, passes through: the list the features are added to,
which changes because that is how the site grows; the composition root; the
page every page is written into; the terminal that takes it over in the
browser. A hotspot that no test runs is where a change most easily breaks
something nobody sees.

## How far a change travels

When a file changes, what needs it may have to change with it, and what
needs that, and so on: the arrows are the roads a change can take. How far
they let it go is a property of the design, which MacCormack, Rusnak and
Baldwin measured as its propagation cost (2006): the share of the source a
change to one file could reach, on average. How far changes did go is
another question, which the history can only half answer: two files changed
in one commit changed together, and it cannot say which moved the other.
What it can say is how often a file changed with something it needs, near
or far. At every commit, each file is counted by how far below it, in what
it needs or in what that needs, the nearest other change was, and by
whether it changed too.

::change-cascade

Files joined by an arrow change together far more often than files that are
not, and much less often two arrows apart than one. The blast radius drawn
on the picture of how this site is built, with its reach set to all, is how
far a change could go, not how far changes went.

## Standing on moving ground

A file standing near files that change changes more often than one standing
far from them, by as much as the figure above says for each distance. Added
up over every commit, for each file, the share of files that changed where
it stood is how many changes its ground would lead one to expect: its
exposure. It says where a file stood, not what moved it. Set against what it
did:

::change-ground

Near the line, a file changed about as often as files standing where it
stood. Far above it, a file changed for reasons of its own: it grows with
every feature, or it keeps being reworked. Far below, a file stood where
files change, and did not — a list of what a feature brings, which changes
little whatever changes under it. On the picture above, colour set to
exposure shows every file's.

## Two kinds of unstable

Robert C. Martin measures how stable a component is by its place among the
others, not by its history, and he counts two kinds of coupling to do it:

- **Ca, its afferent couplings**: the files elsewhere that need something
  in it. Each may have to change when it does, so the more there are, the
  more it answers for, and the harder it is to change.
- **Ce, its efferent couplings**: its own files that need something
  elsewhere. Each may have to change when what it needs does, so the more
  there are, the more it depends, and the more often something else makes
  it change.

He counts classes, not arrows, and here a file stands for a class: a file
that needs three things elsewhere is one to Ce. His instability puts the two together, I = Ce / (Ca + Ce): 0 for a
box that is only needed, hard to change because whatever needs it may have
to change with it; 1 for a box that only needs, which nothing stops from
changing. Pick a box, and see its two couplings drawn and the sum worked
out:

::change-coupling

His rule for them is to depend in the direction of stability: an arrow
should go from a box to one more stable than itself, so that what is hard to
change never needs what is easy to change, and keeps changing. On the
picture above, colour set to stability draws every box as deep as it is
stable, and the arrows that go against the rule in red. When this was
written, on 28 September 2026, most of them left the list of features: one file, needed by one,
which by his count stands half way, and which has to point at every
feature, because putting them together is what it is for.

He also measures how abstract a box is: here, the share of its files that
hold nothing but types, which can be depended on without depending on what
anything does. And he draws the two against each other. A box on the line
between the two corners, the main sequence, is as abstract as its place
asks. A box at the bottom left is needed by much and concrete, hard to
change with nothing abstract in it to change instead: the zone of pain. And
he says what his picture cannot show, that only what keeps changing hurts
there; so each box here is as warm as the history says its files changed,
the sweeps left out.

::change-stability

The frame stands near that corner, as a frame would: everything is built on
it, and most of it is plain code. Where the two kinds of unstable disagree,
a box that is hard to change and changes anyway, is where a change costs
most, because what needs it may have to move with it.

## An arrow onto a type

The dashed arrows on the picture need only a type: a box that depends on an
interface, not on what implements it. That is dependency inversion, and its
promise is that a change to what implements the interface does not reach
those that use it: there is no arrow for it to travel, and the figure of how
far a change travels counts how seldom files change with nothing changed
below them. What an arrow onto a type can still carry is a change to the
type itself. For each kind of arrow, how often a change at its head came
with a change at its tail:

::change-ripples

An interface that grows by what its users may leave alone, a field they
need not fill, changes without them; one that breaks them changes with
them. And where one file is most of the arrows onto a type, the count is
mostly that file's, which the caption says when it is so.

## What changes together

Two files that keep changing in the same commits are tied in the history,
whatever the arrows say. Harald Gall, Karin Hajek and Mehdi Jazayeri called
it logical coupling (1998). A commit that changed more than thirty files is
left out: a rename across the whole source changes everything at once, and
says nothing about what needs what.

::change-together

Where there is an arrow, changing together says it is a strong one: it
carries. The pairs worth reading are those with no arrow between them, near
or far: they share something the compiler cannot see. Among them are the
page the build writes, in node, and the terminal that takes it over in the
browser. This site's first rule is that the content is in the HTML, and this
is its price: the page and the script that reads it must agree on its
markup, a contract no import states, kept by changing both. On the picture
above, they are the dashed threads.

## With its test

A change that comes with a change to its test, in the same commit, is the
mark test-driven work leaves in a history. The history cannot say which was
written first, only that they went together.

::change-tests

The changes to files no test imports directly are counted apart: some of
those files a test runs through another, as the shell's tests run its
commands, and some no test runs at all.

## What it is not

The history starts on 7 September 2026, so it is short, and some of these
numbers are small enough to move with the next commit. A commit is the unit,
however much it changed: a one-word fix and a rewrite are one change each.
The history is the main line's, and a branch's commits arrive with the
merge that brought them. The tests are left out of every count but the
last, because a test changes when what it tests does, and would count every
change twice. The sweeps are left out of what changes with what, and of how
often a box changed. And changing together is not needing each other: it
is what has to be explained.

The analyses are small programs in the source of this site, tested like the
rest of it, and they read the same history the picture of how it is built
plays.
`},{file:"projects/developer-meetings.md",markdown:`---
title: Developer meetings
summary: How the kind and timing of meetings affect focus, fatigue and how many features a week finishes.
order: 22
was: /simulators/developer-meetings/
---

# Developer meetings

How different meeting types and schedules, through their effect on focus and
fatigue, change what a developer delivers over several weeks.

## How it works

1. **Focus and fatigue**: each hour of work adds to both. What gets done in that hour is the difference, clamped between 0 and 100.
2. **Meetings** produce nothing, and move focus and fatigue by what that kind of meeting does to a person. Lunch resets both; a planning session drains focus and adds fatigue.
3. **A feature** is finished when the hours add up to its size. Finishing one costs the focus that was built up for it.
4. **Weeks** are five days of eight hours, 9:00 to 17:00.

## The simulation

Pick a meeting type, then click and drag on the calendar to schedule it. Click
a meeting to remove it. Everything recalculates as you change it.

::developer-meetings

## Things to try

- **High focus, low fatigue**: focus 75, fatigue 10, and few meetings. Watch the features pile up.
- **A meeting-heavy week**: several boring meetings a day. Watch the compound effect on delivery.
- **No lunch**: remove the lunches and watch fatigue build through the afternoon.
- **Planning on Monday**: put the sprint planning first thing, and compare with spreading it through the week.

## What it tends to show

Breaks that reduce fatigue pay for themselves. Meetings that break focus cost
more than their length. Where a disruptive meeting sits in the day matters as
much as whether it happens. And a consistent rhythm beats an erratic one.
`},{file:"projects/fibergochi.md",markdown:`---
title: The Fibergochi
summary: A student of the FIB kept like a Tamagotchi, written in JavaScript in 1999, one of the first interactive pages I made. Keep it studying, working at a terminal, sleeping and going to the bar, until it gets its degree, or it will be thrown out.
order: 41.5
---

# The Fibergochi

A Tamagotchi, but the pet is a student at the FIB, the computer science
faculty in Barcelona. It has to study for exams, find a free terminal for
its labs, sleep, go to the bar with its friends, and not get bored or
stressed, until it gets its degree, or it is thrown out. I wrote it in
JavaScript in the winter of 1999; the code is signed *Night*. It was one of
the first interactive pages I made.

This is the version of 2 March 1999, the one that was online, with its own
drawings. I drew them pixel by pixel in February, as sixteen-colour bitmaps,
and made them into GIFs for the web. Its words were in Spanish, and here
they are in English.

::fibergochi

The keys on the egg are its own little drawings; the mouse over one says
what it does. **Study/Sleep** sends it to study or to bed, and it decides
which: it tosses a coin. **Find terminal** sends it to look for a free
terminal, and once it has one, it does its labs there on its own. **http**
sets it browsing, if it holds a terminal. **Bar** takes it for a drink, and
it stays for as long as it has friends there; **Friends** makes more.
**Beg** is for after the last day of class: it begs for the subject nearest
to passing, and three times in ten it works. **alfa** tells the score.

The three lamps beside the drawing are an exam to study for, a lab to do,
and a terminal held. After the last day of class the first two blink, and
under the date it says how much there is of each.

It has habits. What it has lately done most, it goes back to on its own: a
student who chats more than works drifts from the lab to http, and one who
drinks more than studies is taken to the bar from the books, easily by day
and hardly early in the morning. The habits fade a tenth every day. Looking
for a terminal and begging stress it, and the bar calms it down. The
terminal rooms were classrooms too, and in the middle of the day a class
can turn it out.

A day has sixteen hours, and a term has twenty-five days, twenty of them
with classes. The marks come out on the twenty-second day. A subject is
passed if less than an hour of work is left on it. It had three speeds, and
has them here: a step every second, which it starts at, every 0.4 seconds,
and every hundredth. The drawings move on a clock of their own, whatever
the speed. Time passes only while the egg is on screen. The Fibergochi is
kept in your browser, as a cookie kept it then, and **new** starts another.

Left alone, it is thrown out for boredom on the sixteenth day of its first
term.

## The rules of the faculty

It starts in the *Fase de Selección*, the first phase of the degree: nine
credits, and in this game a credit is a subject. Anyone who has passed none
after two terms is out, with a single word: *BACARRA*. After four terms,
anyone more than two credits short is out. Anyone one or two short is let
through, but only to the *Técnica*, the shorter degree, twenty-five credits
more. Anyone who passes all nine chooses: the *Superior*, forty, or the
*Técnica*.

After that come the *alfas*: for each of the last six terms, the credits
passed over the credits taken. Four of them below half, and it is out. More
than a hundred of stress, and it leaves. And anyone who finishes the degree
gets two messages, the second of which is an error in \`KERNEL386.EXE\`,
because nobody was expected to get that far.

## What the code of 1999 says

The notes at the top of the file tell how it was made. I did not know how
to use arrays in JavaScript, and I had no internet connection to find out.
So the ten subjects are ten variables, \`credito0\` to \`credito9\`, and they
are reached by building the variable's name and evaluating it:

\`\`\`js
function LeerArray (nom, index)
  {
    return eval (nom + index);
  }
\`\`\`

A browser kept only twenty cookies, which was not enough for a cookie per
number. So all fifty numbers went into one cookie, four characters each,
which is why every number in it had to stay between −999 and 9999. The notes
also warn that Netscape did not tell upper case from lower case in names. So
anything changed was to be tried in Explorer first.

Two things were wrong, and are mended here. A student let through to the
*Técnica* after four terms was never taken out of the *Fase de Selección*,
so the next term threw them out after all. And the score counted its alfas
starting from nothing at all, not from zero, so it always found a spotless
record. Two slips in what the score says are mended with it: it counted the
subjects to pray for with the count of the ones going well, and numbered
the alfas from the oldest as if it were the latest. The rules are otherwise
as they were.

## Where it was found

The copy I had kept was of 15 February, two weeks before this one, and in
it the bar, the friends and begging did nothing yet. The version of March
was on the Internet Archive, from the university server it lived on, but
not its drawings. Those were on a backup disk, the bitmaps beside the GIFs.

The credits in the code give the original idea to Sardakuar, and the idea
of actually making it to Josep Llosa, "who does not know we have mentioned
him, or does".
`},{file:"projects/first-network.md",markdown:`---
title: My first neural network
summary: A network that tells letters apart, taught by backpropagation, first written in C in 1994 and shown to my class on the PC I carried from home. Draw on its grid, and teach it letters of your own.
order: 41
---

# My first neural network

In 1994, in my second year of BUP, I wrote a neural network in C that told
two letters apart, drawn on a small grid. To learn how, I went to the
university and, with help, searched for papers over Gopher. It was a school
project, and I presented it to the whole class. To do it I carried the PC
from home: the tower and its CRT screen.

This is the same idea again, in this site's own code: a grid of five cells
by five, ten hidden nodes, one output for each letter, and
backpropagation. Press a cell to ink it or clear it, and the network reads
the drawing again.

::letters

It has been taught A and B, two hundred rounds. Each round shows it every
letter twice, once as drawn and once with one cell wrong, so that it learns
the letter and not the drawing. Tick more letters and it starts again with
all of them. O, C and D are there to be confused. **Forget everything**
leaves it guessing; **teach 100 more rounds** and it comes back.

Or teach it a letter of your own. Draw it, give it a name of up to three
characters, and press **remember this drawing**. It joins the letters
taught, and the network learns them all again from the start. Your
letters stay in your browser, and × forgets one.

## The code

This is the whole of the learning, as it runs on this page:

\`\`\`js
learn(input, target, rate) {
  const values = this.forward(input);
  const output = values[values.length - 1];
  // Each output is to blame for its error,
  // times the slope of the squash where it stands.
  let blame = output.map((value, n) => {
    return (value - target[n]) * value * (1 - value);
  });
  for (let layer = this.weights.length - 1; layer >= 0; layer -= 1) {
    const below = [...values[layer], 1];
    const nodes = this.weights[layer];
    // A node below takes the blame of the nodes it feeds,
    // by its weight on each: before those weights move.
    const passed = values[layer].map((value, i) => {
      let sum = 0;
      for (let n = 0; n < nodes.length; n += 1) {
        sum += nodes[n][i] * blame[n];
      }
      return sum * value * (1 - value);
    });
    for (let n = 0; n < nodes.length; n += 1) {
      for (let i = 0; i < below.length; i += 1) {
        nodes[n][i] -= rate * blame[n] * below[i];
      }
    }
    blame = passed;
  }
  let error = 0;
  for (let n = 0; n < output.length; n += 1) {
    error += (output[n] - target[n]) ** 2;
  }
  return error / 2;
}
\`\`\`

\`forward\` works the other way: every node adds up the values below it by
its weights, plus a bias, and squashes the sum between 0 and 1. Then
\`learn\` starts from the answer. Each output is to blame for how far it
missed. The blame goes down a layer, shared out by the weights. Every
weight moves a little against its share.

## A robot, the same year

That same school year I did a robotics workshop at the Museu de la Ciència.
We had to move a small robot, and in theory in plain C, with the moves
written out by hand. I used what I knew about networks to simulate one
instead, with the weights set by hand and no backpropagation, and it worked
at once. They changed the problem: first find a light, then find it avoiding
obstacles. It was enough to give the robot a *feeling*: aversion to
obstacles. Then they asked for a maze, and told us the trick of keeping a
hand on the right-hand wall. The robot got the feeling of *needing to touch
something on its right*, and the change was almost instant. This part is
memory. None of that code is here.
`},{file:"projects/fish-market.md",markdown:`---
title: The agent that won the fish auction
summary: A Dutch auction, a class of competing agents, December 2000, and the one number ours stood on — the margin at which the market clears. Run it again, and seat your own.
order: 43
---

# The agent that won the fish auction

*Aplicacions d'Intel·ligència Artificial*, FIB, autumn 2000. The lab was a
competition. Every group wrote a buyer for the same simulated fish market
and the marks went by how the buyers did against each other: a 10 for the
best, down to about a 4 for the worst. There were two general rounds with
every group's agent in the room, the second counting for more. Ours won
both — the first with the agent below, the second with the one we handed in
two weeks later.

The market is a **Dutch auction**. A box of fish comes onto the floor, every
buyer is told what it resells for, and the auctioneer names a price *above*
that and brings it down. The first buyer to shout takes the box at that
price. Nobody bids up; there is nothing to decide but *when*. And since a
price on a box of known resale value is a margin, \`(value − price) / price\`,
what a buyer decides is the margin below which it will not shout.

::fish-market

Press **next lot** and one box is sold, or withdrawn if nobody wanted it.
**Run** sells them at reading pace, **whole morning** at once. The board
shows what each buyer asks for the box on the floor, what it holds, and what
it has made; under it, box by box, who took it at what price and the price
every buyer was ready to shout at — which is the whole of each one's mind
at that moment. **Seat your own agent** below the board and it plays too.

## The one number

Vicente — the agent was called that — knows two sums: what all the fish
still on the floor resells for, and how much credit the buyers have left
between them. If that money bought all that fish, every unit spent would
return

\`\`\`math
margin = frac{fish - money}{money}
\`\`\`

That is the margin at which the market *clears*: the price level at which
the money in the room and the fish in the room exactly meet. Vicente shouts
at that margin and not before. Both sums move as the morning goes — each box
sold leaves the first, each price paid leaves the second — and the margin
moves with them.

\`\`\`java
private void recalcularGanancia()
{
    ganancia = sumValor - sumCredito;
    ganancia /= sumCredito;
}

public void evOffer(Good g, double precio)
{
    double valor;
    double gananciaActual;
    valor = g.getResalePrice();
    gananciaActual = valor - precio;
    gananciaActual /= precio;
    if (gananciaActual <= 0)
        return;
    if (gananciaActual >= ganancia && canIBid)
        bid(precio);
}
\`\`\`

That is \`Vicente.java\`, less a line that printed. In English, name for
name:

\`\`\`java
private void recomputeMargin()
{
    margin = fishLeft - moneyLeft;
    margin /= moneyLeft;
}

public void onOffer(Good g, double price)
{
    double value;
    double marginNow;
    value = g.getResalePrice();
    marginNow = value - price;
    marginNow /= price;
    if (marginNow <= 0)
        return;
    if (marginNow >= margin && canIBid)
        bid(price);
}
\`\`\`

\`fishLeft\` is \`sumValor\`, the resale value of what is still on the floor;
\`moneyLeft\` is \`sumCredito\`, the credit in the room counted at 90%. The one dial is \`eficacia\`, 0.9: the credit of the others is counted at 90%,
on the assumption that they will not manage to spend it all. Less money
chasing the same fish means a higher clearing margin, so 0.9 is a measure of
greed. The dial above the board is that number. Turn it down and Vicente
asks for more and buys less; turn it to 100% and he asks exactly what the
room can pay.

## Why it wins

Watch a morning with the dial at 50% money. The two naive buyers act first:
the hasty one takes box after box at a 5% margin, and the patient one waits
for half price and gets it now and then, when nobody else wants a box. For
the first twenty or thirty boxes Vicente does nothing. The market's margin is over 100% and
no box falls that far while the hasty one has credit — so he does not shout,
and he keeps his money.

Then the hasty one is out of credit. Now the money left in the room is
mostly Vicente's, the fish left is most of the fish, and the clearing margin
tells him so: he can demand twice what the room could have paid an hour ago,
and get it, box after box, until his credit and the fish run out together.
He does not chase the best box. He buys everything that returns more than
the average, and lets the others fight over the rest.

This is not a trick against those two buyers. The clearing margin is where
the price would settle if every buyer were rational; a buyer asking more
than that goes home with money, a buyer accepting less has overpaid against
the room. The agent that stands on the number is the one that cannot be
argued down.

## What came after it, in seventeen days

The files kept their dates, and there was not one agent but four.

- **1–3 December — Vicente.** The clearing margin, alone.
- **2 December — Nulo.** A buyer that never shouts. It only watches, and
  writes down the margin each kind of fish went for. It was the instrument
  for the next one.
- **10 December — Wanda.** The clearing margin, believing the others will
  spend 98%, corrected as the morning goes: 5% choosier each time she wins a
  box, 5% less each time a rival who is doing at least as well takes a box at
  a margin she would have accepted — because somebody is buying under her.
  She also carried a margin learnt per kind of fish, meant to cap the
  market's; the one line that chose between the two returned the market's on
  both branches, so the kinds never spoke. She is seated above as she ran.
- **15 December — the one we handed in.** Where Wanda corrected her margin
  after the fact, this one *plans* it. It keeps a histogram of the value
  sold so far by the margin it went at — \`p(m)\`, the share of everything
  sold that went at margin \`m\` — and assumes the fish still on the floor
  will go the same way. Then it sums over every margin it could demand,
  from the highest down, what the fish it expects to find there would cost,
  and demands the largest \`m\` at which that sum still covers the credit it
  has left:

\`\`\`math
sum_{m' >= m} p(m') · frac{fish}{1 + m'} >= credit
\`\`\`

That margin is the most it can ask and still spend all its money. Until
anything has sold, it is Vicente.

The thread is clean: one global number, then measure, then a number that
corrects itself, then a number computed from what was measured and what is
left to spend. On the board the three are close, and which of them comes out
ahead depends on the morning; the two naive buyers are never in it.

## Your own agent

Under the board is an editor with the body of a JavaScript function. It is
given \`lot\`, the box on the floor; \`market\`, with the lots still to sell,
everyone's remaining credit and every sale so far; and \`me\`, your name in
the credits. It returns the margin you demand. It starts out as Vicente in
eight lines, so the first agent you seat already holds its own — change the
0.9 first, then try to beat him. A mistake in it is shown in the engine's own
words, and the auction goes on without you. It runs in your browser and
stays there.

## What this is and is not

The auction here is a reconstruction, not the original market: the price
falls in steps of 2% of the resale value from 150% of it, a box is withdrawn
at 25%, and when two buyers shout at once a coin decides where the original
restarted the round higher. The agents are the ones in the files, rule for
rule. The two naive buyers are not from the class; they are
there to show what the number is for.

Eighteen years later I set a class the same problem turned inside out:
[a lagoon whose fish breed if left alone](/teaching/fishing-lagoon/), and
bots that have to decide how much to take from it.
`},{file:"projects/fishing-lagoon.md",markdown:`---
link: /teaching/fishing-lagoon/
order: 52
---
`},{file:"projects/hot-nights.md",markdown:`---
title: Hot nights, counted
summary: How many nights a year never cool below 25 °C, and how many days reach 30 °C, at nine weather stations and in six long series since 1950, whether the second half of each record differs from the first, and Barcelona's mean temperature since 1780 and its rain since 1786.
order: 32
was: /open-data/hot-nights/
---

# Hot nights, counted

A night whose lowest temperature stays at 25 °C or above is called a torrid
night, and at 20 °C a tropical one: the house does not cool down and nobody
sleeps well. The Meteocat publishes the daily minimum of every automatic
station it runs. This counts the torrid ones, year by year, and cuts each
record in two to see whether it has moved:

::weather

The threshold slides, because what the site keeps is not the count but a
histogram of each month's days. Move it down to 20 °C and the nights are
tropical; choose another kind of day and the same page counts hot afternoons,
frost, or rain. At the end of the list are six of the Meteocat's long series,
which reach back to 1950: [the long record](#the-long-record), below, is drawn
from them.

## What is in it

- **The nights at 25 °C or more are where the Raval changes most**: 6.1 a
  year before 2016, 19.8 since.
- **Every one of the nine stations has more tropical nights in the second
  half of its record than in the first.** At Badalona, 75.1 a year became
  86.1. At the Raval, in the middle of Barcelona, 93.2 became 103.0.
- **2022 is the year with most tropical nights at four of the nine, and with
  most days at 30 °C or more at eight of them.**
- **The exception is worth as much as the rule.** The Observatori Fabra, on
  its hill above Barcelona, has fewer days at 30 °C or more in its second
  half than in its first, 33.9 against 42.3. Its first half holds the summer
  of 2003. The observatory's long series says the opposite over the very
  same years — 30.9 a year from 2003 to 2013, 39.7 from 2014 to 2025 — and
  the two part most from 2005 to 2007, when the station counted 155 such days
  and the series 62. The series is homogenised; the station is not.
- **Rain does not move the same way.** Days with 1 mm or more go slightly up
  at some stations and slightly down at others, and the largest difference
  between two halves is five days a year.

## The long record

The network's automatic stations reach back to 1988 at the most, and six of
the nine only to 2005 or later. The Meteocat's climatologists keep longer
series: a day at a time since 1950, every day checked and the whole
homogenised, so that a station moved or a thermometer replaced does not show
as a step, and blended, where one record breaks off, from the stations around
it. And one longer still: Barcelona's mean temperature, month by month, since
1780. It was put together with the University of Barcelona from the records
of the doctors who measured the city — the first of them, Francesc Salvà, in
his house in carrer de Petritxol — and from the Observatori Fabra, where most
of it comes from. Its rain goes back to 1786: by its paper's count, the
longest series of rain measured in the Iberian Peninsula.

What follows is a blueprint: the pictures are drawn by nodes wired together,
and the dials on the board turn them. Its menu holds a few more questions —
where the long line turns, the six long series side by side, the summers
since 1780, whether a warm year is a year of warm nights, and the rain since
1786.

\`\`\`::blueprint
## Barcelona, since 1780
# Barcelona's mean temperature every year since 1780, from the Meteocat's long series of the city. Under it, the Observatori Fabra since 1950, from its checked and homogenised series: the nights that did not cool below the first dial, and the days that reached the second, a bar a year. Turn the dials to 25 and 35 °C for the torrid ones.
years = barcelona-years
lines "Barcelona's mean temperature, year by year" table: years x: year y: mean
nights-from = dial "Nights from, °C" value: 20
days-from = dial "Days from, °C" value: 30
nights = weather-days station: baic0008 kind: tropical-nights threshold: nights-from
bars "Nights at the Fabra at least as warm as the first dial" table: nights x: year y: days
days = weather-days station: baic0008 kind: hot-days threshold: days-from
bars "Days at the Fabra at least as hot as the second dial" table: days x: year y: days

## Where the long line turns
# The same 246 years, cut in two at the dial's year: the straight line through the years before the cut, and the one through the years from it on, each as the change it makes a decade. Move the cut, and see how much of the change lives after it.
cut = dial "Cut at" value: 1972
years = barcelona-years
lines "Barcelona's mean temperature, year by year" table: years x: year y: mean
before = keep "Before the cut" table: years column: year is: below value: cut
after = keep "From the cut on" table: years column: year is: at-least value: cut
early = trend table: before y: mean
late = trend table: after y: mean
readout "Before the cut, each decade" value: early.per-ten unit: °C about: "along the straight line through the years before the cut"
readout "From the cut on, each decade" value: late.per-ten unit: °C about: "along the straight line through the years from the cut on"

## The six long series, side by side
# Every long series at once, a line each, named by its town, by joining the series to where they stand: the days of a kind a year, since 1950. Turn the kind on the board — tropical nights, hot days, frost.
kind = dial "Kind of day" value: tropical-nights
days = weather-days station: all-series kind: kind
names = weather-stations
named = join left: days right: names
lines "Days a year, a line a series" table: named x: year y: days split: municipality

## Summers since 1780
# One season of every year since 1780: its months kept, then a row a year, the season's mean, and the straight line through it. The dial is a list of the seasons. Winter is December to February, each December counted with its own year.
which = dial "Season" value: summer
months = barcelona-months
only = keep "Only one season" table: months column: season is: equals value: which
years = group "A year a row" table: only by: year value: mean how: mean
lines "The season's mean, year by year" table: years x: year y: mean
trend = trend table: years y: mean
readout "Each decade" value: trend.per-ten unit: °C about: "along the straight line fitted through the years"

## Is a warm year a year of warm nights?
# Barcelona's mean temperature each year against the tropical nights at the Observatori Fabra that year, since 1950: the two series joined by the year. Both rise along the years, and that alone would make them go together; a correlation says what goes with what, never why.
years = barcelona-years
nights = weather-days station: baic0008 kind: tropical-nights
both = join left: years right: nights
scatter "Tropical nights against the year's mean, a dot a year" table: both x: mean y: days
together = correlation table: both x: mean y: days
readout "r" value: together.r about: "of a year's mean temperature and its tropical nights at the Fabra"

## Rain since 1786
# Barcelona's rain every year since 1786 — by its paper's count, the longest series of rain measured in the Iberian Peninsula — and the straight line through the years from the dial's on, as the change it makes each decade. A year that misses a month has no total, and is left out.
start = dial "From" value: 1786
rain = barcelona-rain
kept = keep "From the dial's year on" table: rain column: year is: at-least value: start
lines "Barcelona's rain, year by year" table: kept x: year y: rain
trend = trend table: kept y: rain
readout "Each decade" value: trend.per-ten unit: mm about: "along the straight line fitted through the years from the dial's on"
\`\`\`

- **Barcelona has not been as warm in the 246 years of its series as in the
  last four.** The four warmest years are 2022, at 18.1 °C, 2023, 2025 and
  2024; the ten warmest are all of this century, and nine of them since 2011.
  The coldest is 1816, the year without a summer.
- **For a century, a year at 15 °C was rare.** Two years reached it before
  1880, 1798 and 1846; 26 of the hundred from 1880 to 1979; 40 of the 46
  since 1980, and every one since 1997.
- **It was nearly flat, and then it was not.** Cut at 1972, the straight line
  through the years before rises 0.05 °C a decade, and the one through the
  years after, 0.51: ten times as steep.
- **At the Observatori Fabra, tropical nights doubled**: 21.4 a year from
  1950 to 1987, 43.3 from 1988 to 2025, and 76 in 2022. Days at 30 °C or more
  went from 11.3 a year to 29.3.
- **2025 had the most torrid days and nights at the Fabra since 1950**: 14
  days at 35 °C or more, and 13 nights at 25 °C or more. Until 2003, no year
  had had more than three of either.
- **All six long series have more tropical nights and more hot days in their
  second half than in their first, and fewer frosts.** By the sea at el Prat,
  tropical nights went from 51.4 a year to 72.2; at Lleida, inland, days at
  35 °C or more from 11.2 to 22.1. 2022 has the most days at 30 °C or more of
  the record at all six.
- **Rain has no such line, but it has had its driest years.** A year's rain
  in Barcelona came to 556 mm on average over the first hundred years of the
  series, 616 over the next hundred, and 607 since 1987. Yet 2021 to 2023
  were the driest three years in a row since 1822 to 1824, and 2022, at
  308 mm, the driest single year since 1835.

## What it is not

Each station is cut in half over its own years, so two stations' halves are
different periods: a record that starts in 2009 has no flat 1990s in it, and
will look steeper for that alone. Compare a station with itself.

The network's stations are not homogenised. A sensor replaced, a screen
moved, a car park built next door: each can make a step that has nothing to
do with the climate, and nothing here corrects for it. A station is never
joined to another, even in the same town. The long series are the opposite:
the Meteocat has corrected them for exactly that, and blended stations into
them where a record broke off, which is what lets them reach back to 1950. A
long series and a station in the same place, as the two at the Observatori
Fabra, do not give the same numbers: compare a record with itself, never one
kind with the other.

A year missing more than one day in twenty is drawn as an outline and kept
out of every mean. The year still running is drawn in grey, up to the last
day the Meteocat has, and is kept out of every mean and out of both halves:
it is not over, and its days can still be corrected. The long series have no
year still running: the Meteocat adds a whole year to them once it is over.

Barcelona's series since 1780 holds a mean for each month, and a year's mean
is the mean of its twelve; its rain, a total for each month, and a year's is
the sum of its twelve, none for a year that misses one. Its first decades were read in doctors' houses,
with the instruments of their day; the Meteocat has checked and homogenised
the whole, and places it at the Observatori Fabra, 411 m up, where most of
it was measured.

The names — tropical night, torrid night — are common usage, not official
definitions. Frost is "below 0 °C" rather than "0 °C or below" because only
the first can be counted exactly from the histograms. The difference between
two halves, and the straight line through a record, describe what a record
did. They are not a forecast, and they do not say why.

## Where it comes from

This is the small version of an explorer I built in the summer of 2026, which
has every station of the network that is still reporting, humidity and a map:
[Nits de calor a Catalunya](https://david-rodenas.com/heatwave/). Here there
are nine stations and four variables, the daily series stays at its source,
and the site keeps only what it derives from it, a finished year at a time,
with the year still running asked for again every day.

The long series are the Meteocat's too: CADTEP, its daily series since 1950
([Sèries climàtiques des de
1950](https://www.meteo.cat/wpweb/climatologia/dades-i-productes-climatics/series-climatiques-des-de-1950/);
Prohom and others, 2023, in the International Journal of Climatology), and
[the climate series of Barcelona since
1780](https://www.meteo.cat/wpweb/climatologia/dades-i-productes-climatics/serie-climatica-de-barcelona-des-de-1780/):
its temperatures (Prohom, Barriendos, Aguilar and Ripoll, 2012), and its rain
since 1786 (Prohom, Barriendos and Sanchez-Lorenzo, 2015, in the
International Journal of Climatology). The site keeps them as it
keeps the stations, a finished year at a time, once the Meteocat has added
it.
`},{file:"projects/index.md",markdown:`---
title: Projects
summary: Small programs you can run here, each made of one idea — from a network of 1994 and an auction of 2000 to a language model you can count by hand, with public data added up and two models of how software work goes wrong.
order: 30
was: /simulators/, /open-data/
---

# Projects

Small things, each made of one idea, and almost all of them something you
can move: a dial, a grid, a seed, a seat at the table.

## Ideas, taken apart

- [The next word](/projects/next-word/) -- a language model with everything taken away but the idea: count which word follows which, then throw the dice. Let it read this website.
- [A relativistic rocket](/projects/rocinante/) -- how long a trip takes on board and how long for those left at home, and why a ship that crosses the solar system in days cannot reach a star in a lifetime.

## How software work goes

Abstract things in software development, as small models you can turn the
dials of and watch.

- [Technical debt](/projects/technical-debt/) -- how shortcuts create compound productivity losses over time: the true cost of a shortcut, the break-even point between clean and debt-driven development, and what the interest rate does to it.
- [Developer meetings](/projects/developer-meetings/) -- how the kind and the timing of meetings affect a developer's focus and fatigue, and with them how many features a week actually finishes. Paint a calendar and see.

## Public data, added up

The Generalitat de Catalunya publishes what its measuring networks record,
and NOAA what its satellites, ships and buoys make of the sea; most of it is
only ever looked at a day at a time. These add it up another way. The sums are kept in this site's repository, a finished year at
a time, and the portal is asked again only when a year has ended; while you
read, nothing is fetched from anyone but this site.

- [NO2 by the hour and the month](/projects/no2/) -- thirty years of hourly measurements, averaged by hour of the day and month of the year. A city's working day turns out to have a shape, and it does not reach the top of the hill.
- [Hot nights, counted](/projects/hot-nights/) -- how many nights a year never cool below 25 °C, and how many days reach 30 °C, at nine weather stations and in six long series since 1950, whether the second half of each record differs from the first, and Barcelona's mean temperature since 1780 and its rain since 1786.
- [The sea, a day at a time](/projects/sea/) -- the temperature of the sea's surface off four stretches of the Catalan coast, every day since 1982: its mean year by year, the days it is warm, and this year beside what is usual for each day.

## Before the doctorate, in the order they were made

- [My first neural network](/projects/first-network/) -- a network that tells letters apart, taught by backpropagation, first written in C in 1994 and shown in class. Draw on its grid, and teach it letters of your own.
- [The Fibergochi](/projects/fibergochi/) -- a student of the FIB kept like a Tamagotchi, in the JavaScript of March 1999: study, sleep, find a terminal, go to the bar, and get through the Fase de Selección. Playable, in its own drawings.
- [The program that finished before the professor left](/projects/bird-cards/) -- a Prolog parser for a field guide to birds, 1999, and the one idea that made it instant where everyone else's took twenty minutes: a grammar that never has to look back.
- [The agent that won the fish auction](/projects/fish-market/) -- a Dutch auction, a class of competing agents in December 2000, and the one number ours stood on: the margin at which the market clears. Run it again, and seat your own.
- [Worlds](/projects/worlds/) -- the fractal planet generator of 2000, the one that grows the world in the header, with its dials exposed.
- [A maze you could not fly over](/projects/maze/) -- a VRML maze generator of May 2001: a depth-first dig, and spheres that jump across the walls so it cannot be solved from above. Grown again from the same seeds, with two things the spheres did that nobody noticed.

## Also here, from the teaching

Two labs I set, which are just as much things to play: they live under
[teaching](/teaching/), and are listed here too.

- [Sixty-four rooms](/teaching/adventure/) -- the text adventure of a first-year course, 2007, playable.
- [The fishing lagoon](/teaching/fishing-lagoon/) -- a commons whose fish breed if left alone, 2018. Seat your own bot.

## And the site itself

- [How this site is built](/projects/architecture/) -- its source as boxes and arrows, commit by commit: the program an AI wrote, and the rules it is held to. Play it, tangle it, untangle it.
- [How this site changes](/projects/changes/) -- the same source read through its history: the files that settle and the ones that never do, how far a change travels, and what has to change together with no arrow to say so.

## Take it apart yourself

- [Blueprints](/projects/blueprints/) -- the weather since 1780, the air, the sea and this site's own source as nodes to wire together, the way Unreal and Unity wire their programs: sources, filters, steps, statistics and pictures, with dials to turn. Twenty to start from, the last one yours.

Use \`ls\` to see them all, or \`cat next-word\` to read one here.
`},{file:"projects/maze.md",markdown:`---
title: A maze you could not fly over
summary: A VRML maze generator from May 2001, a depth-first dig with spheres that jump you across the walls, grown again here room for room from the same seeds, and what the spheres did that nobody noticed.
order: 45
---
# A maze you could not fly over

*Realitat Virtual i Geometria*, FIB, spring 2001, with Toni Preciado. The
course was VRML, the language the web of 2000 was going to walk around in: a
scene is a text file, and a plug-in in the browser lets you move through it.
Our project was a maze. Not one drawn by hand: a Java program,
\`LaberintoSimple\`, that grew one of any size and wrote it out as a VRML
world, a floor for every room and a wall wherever two rooms were not joined.

::maze

That is the maze the program wrote on 20 May 2001, seven rooms a side, from
seed 543: the file it produced, \`test.wrl\`, is still there, and the maze
above is grown again from the same seed and checked against it wall for
wall. North is at the top, the way in is at the bottom left and the way out
at the top right. **Walk the camera** follows the route the program dug the
rooms in; **another** grows a new one.

## The dig

Start in the corner. From the room you are in, try the neighbours in turn;
for each one nobody has dug yet, knock down the wall between you and dig
from there. When there is nowhere left to go, step back and try the next
neighbour of the room before. That is a depth-first search, and since every
room is entered exactly once, from exactly one other, the result is a tree:
one way, and only one, between any two rooms. The report that went with it
says it plainly: *"todos los laberintos tienen una única solución"*, and
from anywhere you can reach anywhere.

The steps back are kept too. The program wrote the whole route, back-tracks
and all, into the VRML as an animation, and a camera rode along it: pick
*Cam DFS* in the viewer and you watched the maze being dug, room by room.
The report offers it as the first of the two games — a replacement for the
Windows OpenGL screensaver — and the second as solving the maze on foot.

One thing about "try the neighbours in turn": the order is not shuffled. The
program picks one of three fixed orders — north, east, west, south; west,
south, east, north; or south, east, west, north — so of the twenty-four ways
to order four directions it only ever uses three. The mazes do not look it.

## The spheres

A week after the first version, the program learnt to cheat. In one room in
ten, before digging on, it picks a room anywhere in the maze. If nobody has
dug that room yet, it puts a green sphere in both, joins them, and digs on
from the far one. In the viewer the sphere was a link, meant to take you to
its pair through every wall in between. The maze above marks both ends of a
jump with the same letter.

\`\`\`java
public void generar(int x, int y)
{
    int orden;

    anadirDFS(x, y);
    if (random.nextInt(10) < 1)
        generarHLink(x, y);

    orden = random.nextInt(3);
    switch (orden)
    {
        case 0:  generarNorte(x, y); generarEste(x, y); generarOeste(x, y); generarSur(x, y);   break;
        case 1:  generarOeste(x, y); generarSur(x, y);  generarEste(x, y);  generarNorte(x, y); break;
        default: generarSur(x, y);   generarEste(x, y); generarOeste(x, y); generarNorte(x, y); break;
    }
}

public void generarHLink(int x, int y)
{
    int x2 = random.nextInt(w);
    int y2 = random.nextInt(h);

    if (laberinto[x2][y2] != 0)
        return;

    laberinto[x][y] |= CNX_HLINK;
    laberinto[x2][y2] = CNX_HLINK;
    hLinks[x][y] = new Pt(x2, y2);
    hLinks[x2][y2] = new Pt(x, y);

    generar(x2, y2);
    anadirDFS(x, y);
}
\`\`\`

That is \`LaberintoSimple.java\`, with the four \`switch\` cases set a line
each. In English, name for name:

\`\`\`java
public void dig(int x, int y)
{
    int order;

    rememberStep(x, y);
    if (random.nextInt(10) < 1)
        digSphere(x, y);

    order = random.nextInt(3);
    switch (order)
    {
        case 0:  digNorth(x, y); digEast(x, y);  digWest(x, y);  digSouth(x, y); break;
        case 1:  digWest(x, y);  digSouth(x, y); digEast(x, y);  digNorth(x, y); break;
        default: digSouth(x, y); digEast(x, y);  digWest(x, y);  digNorth(x, y); break;
    }
}

public void digSphere(int x, int y)
{
    int x2 = random.nextInt(width);
    int y2 = random.nextInt(height);

    if (maze[x2][y2] != 0)
        return;

    maze[x][y] |= HAS_SPHERE;
    maze[x2][y2] = HAS_SPHERE;
    sphereTo[x][y] = new Point(x2, y2);
    sphereTo[x2][y2] = new Point(x, y);

    dig(x2, y2);
    rememberStep(x, y);
}
\`\`\`

A jump is just another way into an undug room, so the maze is still a tree
and still has one way through. But now the tree is no longer flat. The
report: *"El laberinto es de dos dimensiones (en ningún momento hay que
subir ningún piso), pero dado que hay partes incomunicadas tan solo
alcanzables con los hipervínculos se puede considerar que está en 3
dimensiones."* Two dimensions you can walk, and a third you can only jump
along. That was the point. A maze in VRML has a weakness a maze on paper
does not: you can leave the floor and look down. We added fog, which also
made large scenes faster, and the spheres, and with those a maze could not
be solved from above, because from above there is no seeing where a sphere
goes.

The report names five files, \`mini.wrl\`, \`med.wrl\`, \`gran.wrl\`, \`mm.wrl\` and
\`10k.wrl\`, *"el más complicado y con diferencia"*. They did not survive; the
program did, so the dial above goes to thirty a side, which is plenty on a
screen. Untick the spheres and you have the version of 13 May, which never
rolled for them.

## What the spheres did that nobody noticed

Run the Java today and it grows the same mazes it grew then — the page's
generator is checked against it — and it shows two things the report does
not.

**Some spheres lead nowhere.** When the room a sphere lands in rolls a
sphere of its own, the program overwrites that room's pair. The new pair
works both ways; the first sphere now points at a viewpoint nobody wrote.
And since the rooms behind it were reached only through that sphere, they
are cut off, way out included if it was among them. In the first thousand
seven-by-seven mazes the Java grows, 133 have a dead sphere and 117 have no
way out at all; at twenty a side, it is most of them. The maze of 20 May
happens to be one of the lucky ones. On the page a dead sphere is a dashed
circle with a cross, and **show the way out** says when there is none.

**The live ones all land in the same place.** Each sphere carries the
viewpoint it jumps to, but the viewpoint is written without a position, and
VRML puts a viewpoint without one at its default, (0, 0, 10). Every link in
the file takes you to that one spot, on a wall a few steps north of the way
in. Here a sphere joins the rooms it was meant to join, which is what the
report describes.`},{file:"projects/next-word.md",markdown:`---
title: The next word
summary: A language model with everything taken away but the idea: count which word follows which, then throw the dice.
order: 11
---

# The next word

A language model does one thing: given the words so far, it says what may
come next, and how likely. Everything else is how well it says it. This one
says it as badly as possible, so that the whole of it can be seen. It reads a
text, counts which word followed which, and throws dice weighted by the counts.

::next-word

Press **next word** and it throws the dice once. Press a word it offers and
you are the dice. Press **write** and watch it go.

## Things to try

- **Count it yourself.** In the eight short sentences, *the* is followed by
  *cat* three times, *dog* three times and *car* twice. Those are the chances
  it offers, and there is nothing else inside.
- **Turn the temperature down to 0** and it always says the likeliest thing,
  and soon goes round in a circle. **Turn it up to 2** and the unlikely words
  get their turn. It is the same dial the real ones have, doing the same sum.
- **Let it read this website**, and look two or three words back instead of
  one. One word back it babbles; three words back it starts quoting the pages
  it read, because so long a context has usually been seen only once. More
  memory needs more text: that trade is the whole history of the field.
- **Start from a word it never saw.** It takes the nearest word it knows, by
  counting letters. A real model avoids the problem by cutting words into
  pieces.

## What it is not

A real model does not keep a table. It would need a row for every run of
thousands of words ever written, and nearly every row would be empty. It
squeezes the table into a network that answers for contexts nobody has seen,
because they resemble ones somebody has — which is where everything
interesting, and everything that goes wrong, comes from. But the question put
to it is this one, and the answer is used this way: a list of chances, a dial,
and dice.

## Where it comes from

The first version is from February 2026, made to be shown in a talk rather
than explained: [the original, with its Catalan
texts](https://david-rodenas.com/next-word-generator/). This one is written
again for this site, with nothing underneath it.
`},{file:"projects/no2.md",markdown:`---
title: NO2 by the hour and the month
summary: Thirty years of hourly NO2, averaged by hour of the day and month of the year. A city's working day turns out to have a shape.
order: 31
was: /open-data/no2/
---

# NO2 by the hour and the month

Nitrogen dioxide in a city is mostly traffic. The Generalitat de Catalunya
measures it every hour at fixed points and publishes every reading since 1991.
Looked at a day at a time it is noise. Averaged by **hour of the day** and
**month of the year**, it is a picture:

::no2

Each cell is the mean, in µg/m³, of every measurement taken at that hour in
that month over the years selected. The colour says whether it is good or bad
before the number is read: green is clean, red is the European annual limit of
40, and purple going to black is beyond it. Press a bar to see one year alone.

## What is in it

At Barcelona's Poblenou, a station away from the big roads, over its whole
record:

- **Two ridges.** The morning one peaks at hour 09 and is there all year. The
  evening one, around hours 20 to 22, is the higher of the two from November
  to February, and by July it is less than half of what it was in January.
- **The afternoon.** Between the ridges is a valley, deepest at hours 16 and
  17 in August, at 15 µg/m³: a quarter of a January evening.
- **August.** Its mean is 28 µg/m³; no other month is below 33. The city
  leaves, and it shows at every hour.
- **The week.** From Monday to Friday the mean is about a quarter higher than
  on Saturdays and Sundays. Choose the weekends and the morning ridge is gone.
- **The years.** 57.4 µg/m³ in 2003, 36.7 in 2019, 29.0 in 2020, 22.0 in 2025.
  It has not been over the European limit of 40 since 2017.

Choose the **Eixample**, which measures traffic, and the same shape is there
in purple: 70 µg/m³ in 1999, 49.5 in 2019, 35.2 in 2020. The year of the
lockdowns was its first under the limit; 2022 went back over it, and 2025
closed at 29.1. The same shape, higher or lower, is at every urban station
here.

## Height

Choose the **Observatori Fabra**. It is in Barcelona, 415 m up the hill the
city climbs, and its table is green: 7.4 µg/m³ in 2025, when the Eixample
below it closed at 29.1 and Poblenou at 22.0. It has no rush hours either. Its
highest cells are late morning in summer and late afternoon in winter, and
none of them reaches 20; its lowest are the early morning, just when the
streets below are filling. Same city, same traffic: little of it is measured
up there.

The other green table is La Castanya, in the Montseny, where the yearly mean
has stayed under 4 µg/m³ since 2013: that is what air with no road under it
measures. Those two are the only stations of these eleven that ended 2025 under
the 10 µg/m³ the WHO has recommended since 2021.

## What it is not

The cells are means, and a mean hides the bad days. Public holidays are
counted as whatever day of the week they fell on. The dataset numbers its
hours 01 to 24 and does not say by which clock. A year drawn as an outline had
less than three quarters of its hours measured; Eixample has no 2010 at all.
These are open data added up, not validated science: for anything that
matters, go to the source.

## Where it comes from

I first drew this table in 2021, for myself, in a small app that asked the
portal for everything on every visit. This page is that analysis again, with
the asking moved out of the reader's way: the site keeps the sums, a finished
year at a time, and asks the portal for a year once it has ended — and for the
year still running once a day, which is drawn in grey: a mean of part of a
year, with the winter still to come.
`},{file:"projects/rocinante.md",markdown:`---
title: A relativistic rocket
summary: How long a trip takes on board, how long for those left at home, and why a ship that crosses the solar system in days cannot reach a star in a lifetime.
order: 12
---

# A relativistic rocket

A ship that can keep its engine burning does not fly the way a probe does. It
speeds up to halfway, turns round, and slows down the rest. Near the speed of
light its own clock falls behind the ones at home, so a trip has two lengths.
Here they are side by side, for one ship, to ten places:

::rocket

The map is the neighbourhood: every star within twelve light-years of the
Sun, each on a stem down to the plane of the celestial equator, so that the
eye can tell above from below. Drag it to turn it. The ship flies the chosen
trip over and over with its two clocks beside it — watch them part when the
ship is fast. Press a row of the table, or a ringed star, to fly there.

The ship it opens with is a fusion torch: thirty thousand tonnes, a sixth of
it fuel, a third of a g.

## Things to try

- **It owns the solar system and nothing else.** Mars in under four days,
  Pluto in a month, on a little over a thousand tonnes of fuel. Proxima
  Centauri takes sixty-five years: in the first eleven weeks it burns a
  little more than half its fuel, keeping just enough to stop, reaches 7% of
  the speed of light, and coasts with the engine off for sixty-four years.
  At that speed the two clocks still agree.
- **Give it fuel.** Slide it up until the row for Proxima stops saying
  *coasts*: twenty ships' worth of fuel for every ship. The trip drops to
  seven years on board and eight and a half at home. This is the rocket
  equation: fuel has to carry the fuel.
- **Make it perfect**: exhaust at 100% of c, one g, and all the fuel the
  slider has. Now the clocks part. Proxima is 3.5 years on board and 5.9 at
  home. The centre of the galaxy is 20 years on board and 26,002 at home, and
  Andromeda is 29. You could go, inside a working life; nobody you knew would
  hear of it. The fuel for Andromeda is six million million ships for every
  ship, with an engine nobody knows how to build.
- **Go where Project Hail Mary goes.** Tau Ceti is 11.9 light-years away.
  With the perfect engine at one g it is 5.1 years on board and 13.7 at
  home. Turn the acceleration up and see how little it buys at home, and
  how much on board.

## What it is not

Straight lines from a standing start, and star positions good to a picture, not to a navigator: no orbits, no launch windows, no gravity
wells, and the planets are taken at the gap between their orbit and ours. No
shielding either, and at these speeds the thin gas between the stars arrives
as hard radiation. The arithmetic is the [relativistic rocket of the Usenet
Physics FAQ](https://math.ucr.edu/home/baez/physics/Relativity/SR/Rocket/rocket.html),
and its table of trips at one g is what this page's tests are checked against.

## Where it comes from

This is the arithmetic of the [Rocinante
Simulator](https://david-rodenas.com/rocinante-simulator/), which I built in
October 2025: the solar system and the thirty nearest stars in three
dimensions, a ship to configure, and a sphere showing how far it can reach.
Go there to fly it. This page keeps only the sums, written again for this
site with nothing underneath.

![The Rocinante Simulator: the inner solar system in three dimensions, the ship's dials on the right, and on the left a trip to Mars of 3.76 days and 132.71 tonnes of fuel](/rocinante-simulator.jpg "wide")

Its Mars is this page's Mars: the same ship, 3.76 days and 133 tonnes.

## The two books behind it

The name is the ship of *The Expanse*, the novels of James S. A. Corey,
the pen name of Daniel Abraham and Ty Franck, which begin with *Leviathan
Wakes* in 2011, and the television series made of them. The *Rocinante* is
named after Don Quixote's horse. What makes that universe possible is the
Epstein drive, which keeps up a steady thrust on almost no fuel. This page
is what the rocket equation says when there is no Epstein drive.

*Project Hail Mary*, Andy Weir's novel of 2021, filmed in 2026, sends its
ship to Tau Ceti on an engine fed by Astrophage, single-celled organisms
that take in light and give it out again. Its story turns on the two clocks
this page keeps apart: the years its crew lives through are not the years
that pass at home.
`},{file:"projects/sea.md",markdown:`---
title: The sea, a day at a time
summary: The temperature of the sea's surface off four stretches of the Catalan coast, every day since 1982 — its mean year by year, the days it is warm, and this year beside what is usual for each day.
order: 33
---

# The sea, a day at a time

Every day, NOAA puts together the temperature of the surface of every sea
from what satellites, ships and buoys measure, on a grid of quarter degrees:
its daily Optimum Interpolation analysis, OISST. This site keeps four of its
cells, off L'Estartit, Barcelona, Tarragona and the Ebre delta, a value a
day since 1982, and the year still running up to three days ago.

What follows is a blueprint: the pictures are drawn by nodes wired together,
and the dials on the board turn them. Its menu holds a few more questions —
this year day by day, the four points side by side, and whether a warm sea
goes with warm nights.

\`\`\`::blueprint
## The sea, year by year
# The mean of each year's days off a stretch of coast, and the straight line through the whole years, as the change it makes each decade; under it, the days of each year the sea was at least as warm as the dial, faint where the year is not whole. Turn the point, and the warmth.
off = dial "Off" value: barcelona
warmth = dial "Warm from, °C" value: 26
years = sea-years point: off warm: warmth
whole = keep "Only the whole years" table: years column: whole is: equals value: yes
lines "The sea's mean, year by year" table: whole x: year y: sst
trend = trend table: whole y: sst
readout "Each decade" value: trend.per-ten unit: °C about: "the change along the straight line fitted through the whole years"
bars "Days at least as warm as the dial" table: years x: year y: warm faded: whole
warmer = trend table: whole y: warm
readout "Warm days, each decade" value: warmer.per-ten unit: days about: "the change in the days a year at least as warm as the dial"

## This year, day by day
# The year still running, day by day, beside what is usual for each day: the mean of the same day from 1991 to 2020, the thirty years climatologists take. Where the line runs over the normal, the sea was warmer than usual for the day.
off = dial "Off" value: barcelona
days = sea-days point: off
lines "This year, and the normal for each day" table: days x: day y: sst and: normal
above = summary table: days column: above
readout "Above the normal, on average" value: above.mean unit: °C about: "the mean of each day less its normal, this year so far"

## The four points, summer by summer
# The four cells side by side: the mean of each summer, June to August, a line a point, named by joining the points to their names.
months = sea-months point: all
names = sea-points
named = join left: months right: names
whole = keep table: named column: whole is: equals value: yes
summers = keep table: whole column: season is: equals value: summer
years = group "A summer a row" table: summers by: year and: name value: sst how: mean
lines "Summer's mean, a line a point" table: years x: year y: sst split: name

## Does a warm sea go with warm nights?
# The sea off Barcelona and the weather station of Badalona, by the sea, month by month. Both follow the season, and both the years; with each month less its month's mean, and less its year's, what is left is how unusual a month was, and whether an unusually warm sea went with unusually warm nights. A correlation says what goes with what, never why.
sea = sea-months point: barcelona
nights = weather-months station: WU
both = join left: sea right: nights
whole = keep "Months measured whole" table: both column: whole is: equals value: yes
seasonless = season "Less each month's mean" table: whole by: month
odd = season "Less each year's mean too" table: seasonless by: year
measured = correlation table: whole x: sst y: tn
left = correlation table: odd x: sst y: tn
readout "As measured" value: measured.r about: "r of the sea's monthly mean and the mean night, month by month"
readout "The season and the years taken out" value: left.r about: "r of what is left of each"
scatter "What is left of each month: the sea against the nights" table: odd x: sst y: tn colour: season
\`\`\`

## What is in it

- **The sea is warmer at all four points than when the record starts.** Off
  Barcelona, the mean of a year's days was 17.6 °C over 1982–1991 and 19.1 °C
  over 2016–2025. The straight line through the whole years rises between
  0.38 and 0.45 °C a decade at the four points, and the summers' between 0.50
  and 0.63.
- **Days at 26 °C or more have gone from rare to usual, except in the
  north.** Off Barcelona there were 1.3 a year over 1982–1991 and 34.7 over
  2016–2025, and 2025 had 68; off the Ebre delta, 14.9 became 50.2, and 2025
  had 87. Off L'Estartit, the coolest of the four, the sea seldom gets there:
  four days in 2006, its most.
- **The warmest year was 2025 off Barcelona, and 2022 off the other three.**
  The warmest day off Barcelona was 23 August 2023, at 28.73 °C; off
  Tarragona and the Ebre delta, 10 August 2003.
- **A warm sea goes with warm nights.** Off Barcelona, against the nights at
  Badalona, month by month, with the season and the years taken out, r is
  0.45, and 0.76 in summers alone: a month whose sea was warmer than usual for
  its season and its year had warmer nights than usual too. The other pairs
  of a point and a station by the sea point the same way.

## What it is not

A cell is about 25 km across, and is the open sea off a place, not the water
at its beach: the one off Barcelona has its centre some fifteen kilometres
out. OISST is an analysis, not a thermometer — where there is no measurement,
the grid is filled in from what is around it — and the dataset itself warns
that values less than fifteen days old may still be revised. A finished year
is kept only from the middle of the following January, once they are not.

Every figure above is of the whole years, 1982 to 2025. The year still
running is drawn day by day in the blueprint's second question, beside its
normal, and is kept out of every one of them: it is not over, and its last
fifteen days can still change. A trend is the straight line through the whole
years, and says what the record did, not what it will do, nor why; a
correlation says what goes with what, never why.

## Where it comes from

NOAA's daily Optimum Interpolation Sea Surface Temperature, version 2.1
(Huang and others, 2021), from the server of NOAA's Physical Sciences
Laboratory: data provided by the NOAA PSL, Boulder, Colorado, USA, from their
website at [psl.noaa.gov](https://psl.noaa.gov/data/gridded/data.noaa.oisst.v2.highres.html).
The site keeps the days of four cells, a finished year at a time, and asks
for the year still running again every day; the weather beside it is the
Meteocat's, as on [the page of hot nights](/projects/hot-nights/).
`},{file:"projects/technical-debt.md",markdown:`---
title: Technical debt
summary: How shortcuts create compound productivity losses over time.
order: 21
was: /simulators/technical-debt/
---

# Technical debt

The compound effect of technical debt on productivity. Taking shortcuts saves
time at first, and creates interest that slows every feature after.

The simulator models two teams building the same features:

1. **Clean development**: a consistent pace, no shortcuts, steady productivity.
2. **Debt-driven development**: an initial boost from shortcuts, then a compound slowdown.

::technical-debt

## What the dials do

- **Base time**: how long a feature takes when it is done properly.
- **Shortcuts**: how much of that time a shortcut saves, at first.
- **Interest**: how much dearer each shortcut feature makes the next one.
- **Timeline**: how far ahead to look.

## What it shows

The moment when clean development overtakes debt-driven development in total
features is the break-even point. Short-term gains become long-term losses;
the higher the interest, the sooner. Zero interest is the only case where the
shortcut wins, and zero interest is not a thing that happens to real code:
skipped tests, quick fixes and accumulated complexity are all paid for by
whoever touches the code next.

## Real-world implications

This is what happens in projects that skip tests, documentation or design,
take quick fixes instead of proper solutions, and let complexity accumulate.
The hidden cost is not the shortcut. It is every change that comes after it.
`},{file:"projects/worlds.md",markdown:`---
title: Worlds
summary: The fractal planet generator of 2000, in the browser, with the dials exposed.
order: 44
theme: dark
sky: stars
was: /worlds/
---

# Worlds

[Mons fractals](https://david-rodenas.com/mons-fractals/) was a university
graphics assignment of the autumn of 2000: Java 1.1.8 on MS-DOS, a pipeline
of filters that grew a planet and wrote it out as VRML for a browser plugin to
fly around. This is the same pipeline, in TypeScript, with nothing underneath
it, and the dials on the outside so you can play.

::worlds

Drag the world to turn it; let it go and it keeps turning. Every dial is one of
the filters:

- **Seed** picks the world. The same seed always grows the same one.
- **Detail** is how many times every edge is split in two. Each round has four times the triangles of the one before; six rounds are 81,920.
- **Roughness** is how far a new midpoint may move, as a fraction of the edge it came from. The original default was 0.1; a little more makes for better mountains at this size, and a lot more makes something that is not a planet.
- **Sea** is the share of the surface under water. The sea is a minimum radius: everything below it is raised up to it.

The pipeline runs in order, and the order is the meaning: raise the land, put
in the sea, work out the climate from height and latitude, and only then
paint. Paint first and there is nothing to paint.
`},{file:"research/coverage-generated.md",markdown:`---
title: Coverage, generated
summary: 2023. A program that knows nothing of what the code is for wrote the tests, and reached 85% code coverage, more than most companies ask for. Why coverage helps the programmer, and says nothing to a manager.
order: 6
---

# Coverage, generated

Code coverage counts the lines the tests run. For a programmer it is a good
question to ask: a line no test runs is a line no test checks, and a change
there breaks something nobody sees. It also became a target. Many companies
ask for 80% before code can ship, and that second use is the one this
experiment was about.

A test can run a line without checking it. \`addition(3, 4)\` covers all of
\`return a + b\`, and passes just as well once it has become \`a - b\`. In a small
program that shows; in a large one, nobody finds the test that asserts
nothing. And covering code takes two rules only: run every method, and run
every branch. Neither needs to know what the code is for. Allen Holub had put
it that way: tests that call every method with random arguments would reach
the 80% so many companies ask for.

So I wrote them. The first version, in Java, made an instance of every class
with a public constructor that took no arguments, and called every method
that took none: 11%. It became a final-degree project, which Gerard Torrent
took on: instead of one test that walks through everything, a generator that
writes a test for every method and its arguments, and builds whatever objects
those need. Step by step, coverage went:

\`\`\`bars
code coverage, by tests that know nothing of the business
= 80 :: what many companies ask for
my first version :: 11 | 11%
every constructor called, with nulls :: 20 | 20%
the public methods that return nothing :: 23 | 23%
every public method :: 50 | 50%
every method, the private ones too :: 50 | 50%
the arguments built, not null :: 65 | 65%
what those arguments need, built too :: 69 | 69%
three values for every argument :: 69 | 69%
Spring building whatever it can :: 85 ! | 85%
\`\`\`

Calling private methods from a test is a bad habit; it was tried only to see
what it would add, and it added nothing.

Eighty-five per cent, without a line that knows what the program is for, and
without any AI. People under a deadline meet a coverage target the same way.
A developer I met at a meetup told me how his team, which had no tests, had
to reach the 60% the FDA required: they started with tests worth having,
and ended writing whatever raised the number, for three months. And I once
opened a team's tests, written to meet their company's 80%, broke the code on
purpose, and watched them pass.

So coverage is for the programmer: where it is low, there is code no test
runs, and that is worth a look, as
[Martin Fowler has long said](https://www.martinfowler.com/bliki/TestCoverage.html).
As a number for a manager to ask for, it measures only that the code was run.
What says a test is worth something is seeing it fail first, which writing it
first gives, and checking something the business needs.

The whole story is on Medium:
[*Confirmed: Code Coverage Is a Useless Management Metric*](https://medium.com/@drpicox/confirmed-code-coverage-is-a-useless-management-metric-35afa05e8549),
8 July 2023.
`},{file:"research/graph-matching.md",markdown:`---
title: Graph matching on a desktop
summary: Universitat Rovira i Virgili, 2009–2011. Two computer-vision algorithms rewritten for CUDA and OpenMP on an eighteen-watt desktop: an hour and a quarter became under two minutes, without changing the result by a bit.
order: 3
---

# Graph matching on a desktop

The second half of [the thesis](/research/), at the Universitat Rovira i
Virgili between 2009 and 2011: the [tools of the first
half](/research/parallel-tools/), put to work on a problem that needed them.

Computer vision likes to describe things as graphs: a house is a roof, a
door, two windows, and how they touch. Comparing two graphs exactly is
exponential in their size, and even the good approximations were too slow to
use outside a laboratory.

I took two of those algorithms, graduated assignment for a pair of graphs and
for the common labelling of many, and rewrote them for what a desktop had
become: a multi-core processor beside a graphics card. The method is what the
first half had taught, and [it has a page of its own](/research/loops-into-zones/). Transform the equations, not the code — splitting,
tiling and reordering loops in a notation close to the mathematics — so that
the program falls into the same two levels of parallelism, and the result
does not change by a single bit.

The machine was chosen for what it did not have: an Intel Atom with two
cores, the kind put in netbooks, and the small graphics chip sold beside it.
Eighteen watts between them.

::graph-matching-runs

Matching every pair of 150 graphs of 24 vertices took one thread an hour and
a quarter. OpenMP on the same two cores brought it to twenty minutes; the
graphics chip, to under two. The common labelling of fifty such graphs went
from twenty hours to thirty-nine minutes. And the larger the graphs, the
larger the gain — sixteen, twenty-two, forty times — which is the right way
round: it is the large ones that were out of reach.

The same programs on a fast desktop of the day, a four-core i7 with a
ninety-six-core card, did that hour and a quarter in nineteen seconds: two
hundred and thirty times faster than where it started, one thread of the
Atom. The thesis rounds it to 250.

On the largest graphs tried, 512 vertices, the thesis reports the parallel
version 366 times faster than the serial one, whose run at 1,024 vertices was
not attempted: it was estimated at forty-two days.

That is close to real time, on hardware a robot or a fingerprint reader could
carry, which is what the algorithms had been waiting for.

Both are first-author papers in Springer's Lecture Notes in Computer Science:
[IbPRIA 2011](https://doi.org/10.1007/978-3-642-21257-4_63) and
[GbR 2011](https://doi.org/10.1007/978-3-642-20844-7_14).
`},{file:"research/index.md",markdown:`---
title: Research
summary: A PhD on making parallel hardware usable by people who are not parallel programmers. Runtimes, a simulator, a compiler, and then graph matching on a GPU; and two experiments since, on code coverage and on the language of a question to an AI.
order: 50
---

# Research

In 2003 every new processor had run old programs faster for twenty-five
years, and it seemed it would last for ever. My thesis began from the hunch
that it would not: that the desktop would go multi-core, and that the problem
would stop being the hardware and become **the programmer**, who now had to
write many coordinated lists of instructions instead of one, and mostly did
not know how.

So the question of the whole PhD is one of usability. Supercomputers had been
parallel for decades, and most of their users were not computer scientists.
What they used, OpenMP, lets you take a serial program and annotate it, a
line at a time, until it runs in parallel. Could that way of working be
carried to the machines everyone was about to own, which did not share
memory, and whose cores were not all the same?

*Algorithms Acceleration of Pattern-Matching in Multi-Core Architectures*,
Universitat Rovira i Virgili, defended in Tarragona on 8 July 2011, cum laude,
directed by Francesc Serratosa. Eight years, two universities, and an unusual
spread for one thesis: a runtime, a simulator, a compiler, and an algorithm.

## What is in it

- [Tools for parallel machines](/research/parallel-tools/) -- UPC and the Barcelona Supercomputing Center, 2003–2008. OpenMP on a chip with 128 hardware threads, written with IBM Research; OpenMP on a cluster with no shared memory; a simulator of a heterogeneous processor; and a compiler that turns annotated serial C into streams, in a European project.
- [Streams by annotation](/research/streams-by-annotation/) -- the stream compiler by the examples of its own poster: a serial C program becomes a pipeline of tasks by writing in its margin what goes in and what comes out, with what the prototype measured.
- [Graph matching on a desktop](/research/graph-matching/) -- Universitat Rovira i Virgili, 2009–2011. Two computer-vision algorithms rewritten for CUDA and OpenMP on an eighteen-watt desktop, with the measurements: up to forty times faster, without changing the result by a bit.
- [Loops into zones](/research/loops-into-zones/) -- the method of the thesis, step by step: two loop transformations and two annotations that give a serial algorithm the shape of a graphics card, without changing what it computes.

- [One lock at a time](/research/one-lock-at-a-time/) -- in between the two, a year inside a database engine, making its core concurrent: each technique with the speed-up it bought, including the right change that made everything twice as slow.

## Since

Two experiments I ran later, and wrote up on Medium:

- [Coverage, generated](/research/coverage-generated/) -- 2023. A program that knows nothing of what the code is for wrote the tests, and reached 85% code coverage: why coverage helps the programmer, and says nothing to a manager.
- [The language of the question](/research/language-of-the-question/) -- 2025. The same questions to the same AI in five languages, and answers that did not agree.

## What it left

The thesis ends on a sentence I still use: *desktop computers are indeed
desktop supercomputers, not only by their performance, but also by their
complexity*. Its tools were released under the GPL, and its last slide argued
that research software should be published with its sources, the way a paper
is published with its proofs.

And it left a habit. Everything I have built since for other engineers — a
platform, a test harness, a course — starts from the question this started
from: not what the machine can do, but what the person in front of it can be
expected to get right. A small case of it: [the recipe for concurrency](/teaching/raft/) I
wrote a consensus algorithm by, so that students could.

The thesis lists sixteen publications. The record:
[the thesis, at Dialnet](https://dialnet.unirioja.es/servlet/tesis?codigo=99231),
and [what DBLP indexes](https://dblp.org/pid/36/5675).

Use \`ls\` to see the parts, or \`cat parallel-tools\` to read one here.
`},{file:"research/language-of-the-question.md",markdown:`---
title: The language of the question
summary: 2025. The same questions to the same AI in Catalan, Spanish, English, French and Dutch, and answers that did not agree. On dubbing, each language took its own side; on tourism, the most concrete answers were not in English.
order: 7
---

# The language of the question

The same question, asked of the same AI in two languages, can get two answers
that do not agree. I first saw it with ChatGPT 3.5, shortly after it came out
in 2022, and I went back to it in 2025, with Claude, as an experiment.

## A song at the Oscars

At the 2020 Oscars, *Into the Unknown*, from *Frozen II*, was sung in several
of the languages it had been dubbed into, and two of them were Spanish: the
Latin American one, and the one made in Spain, named Castilian. In Spain it
was a row: to many, the language of the whole country had been given the name
of one of its regions. Elsewhere, many did not see why one language needed
two dubs. And Spain has more languages than one: *Frozen* had been dubbed into
Catalan as well.

I asked ChatGPT 3.5 about it, in English, then in Castilian, then in Catalan,
each in a new conversation. In English, the answer was cold and neutral:
practicality, and respect for different cultures. In Castilian, it justified
dubbing the film again for Spain, and called dubbing into Catalan
economically unviable. In Catalan, it defended the diversity of languages and
cultures. I had seen the row read one way or the other depending on the
language of the newspaper or the channel, and the answers did the same.

## The experiment

In 2025 I did it again, as methodically as I could, with Claude: the same
eight questions in five languages, Catalan, Spanish, English, French and
Dutch. Why films already dubbed into Latin American Spanish are dubbed again
for Spain, when Spanish audiences understand them; why the same does not
happen between American and British English; and why Catalan, with more
than ten million speakers, has so little dubbing, and how it compares with
European languages of its size.

| | English | Spanish | Dutch | Catalan | French |
| --- | --- | --- | --- | --- | --- |
| Technical specificity | ★★★★★ | ★★☆☆☆ | ★★★★☆ | ★★★☆☆ | ★★★★☆ |
| Main cause of re-dubbing for Spain | Cultural identity and economics | Infrastructure and the Franco era | Cultural preferences | Editorial control | Cultural localisation |
| Economic viability threshold | 15 million speakers or more | Not specified | Depends on state support | A loyal audience is enough | A complex cost-benefit |
| Main obstacle for Catalan | Market size, and multilingualism | Economy and infrastructure | Bilingualism and economy | Lack of political will | The bilingual reality |
| European comparison | Norwegian, Danish, Finnish, Czech | Flemish, Swiss German | Dutch, Swedish, Czech | Dutch, Swedish, Czech | Monolingual languages |
| Proposed solution | Institutional support and economics | Gradual evolution | Language policies | Political will and quotas | Break the vicious circle |
| Catalan dubbing, viable? | Sceptical: structural | Pessimistic: economic | Possible, with support | Viable, with the will | Difficult, being bilingual |
| Main emphasis | Quantitative data | Historical context | Systematic comparison | The political dimension | Market analysis |

The bias of 2022 was still there. In Spanish the answers were the most
defensive, in Catalan the most demanding; in English the most neutral and
technical; in Dutch the most understanding.

## A question less divided

Spain is polarised on its languages, and the models are trained mostly in
English, so the bias could be only that: less fluency outside English, not a
different culture. So I asked about something less divided, and closer to
places that do not speak English: tourism. Five questions, in the same five
languages: how a historic city balances the money of tourism with the life of
the people who live in it, how to regulate tourist flats, when to limit
access, how to keep public transport running through the high season, and how
to spread visitors across a city.

| | Catalan | English | Dutch | French | Spanish |
| --- | --- | --- | --- | --- | --- |
| Technical specificity | ★★★★★ | ★★☆☆☆ | ★★★★☆ | ★★★☆☆ | ★★★☆☆ |
| Concrete data | 10–15%, progressive taxes | Few specific data points | 5–10%, 3–7 days | 120 nights a year, Paris | General percentages |
| Lived experience | High: real management | Low: principles | Medium: Amsterdam | High: multiple examples | Medium: some experience |
| Solution approach | Immediate implementation | General philosophy | Structured systems | Comparative analysis | Practical measures |
| Type of measures | Very specific | Conceptual | Systematic | Descriptive of what exists | General |
| Priorities | Local residents | A general balance | Residents first | Heritage and balance | Sustainability |
| Preferred instruments | Taxes, limits, control | Management principles | Regulation and incentives | Zoning and examples | Quotas and moratoriums |

This time the most concrete answers were in Catalan: a maximum of 10–15% of
tourist flats in a block or a neighbourhood, moratoriums on new licences in
saturated areas, licences tied to living in the town, higher taxes for owners
of several. In English, principles: tourist taxes, quotas, balance. Spanish
stood between the two. So English is not simply where the model answers best.
My reading is that Barcelona lives with the pressure of tourism, and what it
has had to learn is written in Catalan.

## What it means

The language of a question changes the answer, and it is worth knowing the
cultural context of the one you ask in. It is also a way in: ask in the
language of the place that knows most about the subject.

The whole experiment is on Medium:
[*AI Speaks Different Languages — And Thinks Differently in Each One*](https://medium.com/@drpicox/ai-speaks-different-languages-and-thinks-differently-in-each-one-866bed739feb),
21 June 2025.
`},{file:"research/loops-into-zones.md",markdown:`---
title: Loops into zones
summary: The method of the thesis, step by step. Two loop transformations and two annotations turn a serial algorithm into one shaped like a graphics card, without changing what it computes.
order: 4
---

# Loops into zones

A graphics card is not many processors. It is two kinds of parallelism, one
inside the other. Outside, **blocks**: many of them, loosely coupled, which
should hardly talk to each other. Inside each block, **threads**: tightly
coupled, in step, sharing a small memory that is private to the block and
very fast. A program is quick on a card when its work has that same shape,
and slow, whatever else is done to it, when it has not.

I had met that shape before. The NAS multi-zone benchmarks, which had scaled
so well [on Cyclops and over distributed memory](/research/parallel-tools/),
are built the same way: coarse zones outside that barely communicate, fine
loops inside each. So the method of the second half of the thesis is one
sentence: **take the algorithm you have and make it multi-zone**. The rest is
how to do that to an algorithm nobody wrote that way, without changing what
it computes.

## The algorithm

Graduated assignment matches two graphs by refining a matrix of
probabilities, \`P[a,i]\`: how likely it is that vertex \`a\` of one graph is
vertex \`i\` of the other. Each round computes, for every pair,

\`\`\`
Q[a,i] = sum over b, j of  P[b,j] · C[a,i,b,j]
P[a,i] = exp(β · Q[a,i])
\`\`\`

where \`C\` says how compatible matching \`a\` with \`i\` is with matching \`b\` with
\`j\`. Written the way anyone would write it first, it is two loop nests:

\`\`\`
for a in 1 .. R:
  for i in 1 .. R:
    Q[a,i] = 0
    for b in 1 .. R:
      for j in 1 .. R:
        Q[a,i] += P[b,j] · C[a,i,b,j]

for a in 1 .. R:
  for i in 1 .. R:
    P[a,i] = exp(β · Q[a,i])
\`\`\`

Four loops deep over the vertices, \`R⁴\` products a round. It is correct, and
it has no shape at all: every iteration may touch any part of \`P\` and of \`C\`,
so on a card every thread wants both whole, and nothing fits in a block's
memory. The two steps that follow are done to the short nest first, where
they are easy to see, and then to the long one.

## Step one: tile the loops

Replace each index by a tile and a position inside it: \`a = c·B + d\`,
\`i = k·B + l\`. The loop over \`a\` becomes two, one over the tiles \`c\` and one
over the positions \`d\`, and the loop over \`i\` likewise:

\`\`\`
for a in 1 .. R:          before

for c in 0 .. R/B:        after: which tile,
  for d in 1 .. B:        and where in it
    a = c·B + d
\`\`\`

Done to both loops of the short nest:

\`\`\`
for c in 0 .. R/B:
  for d in 1 .. B:
    for k in 0 .. R/B:
      for l in 1 .. B:
        a = c·B + d
        i = k·B + l
        P[a,i] = exp(β · Q[a,i])
\`\`\`

Nothing has changed: the same assignments happen, in the same order. But the
matrices are now visibly cut into sub-matrices of \`B × B\`, and a sub-matrix
is something that fits in a block. These are the zones.

## Step two: reorder the loops

Now move the loops until the nest has the card's shape: the tile loops
outside, the position loops inside.

\`\`\`
for c in 0 .. R/B:            ← blocks
  for k in 0 .. R/B:          ← blocks
    for d in 1 .. B:          ← threads
      for l in 1 .. B:        ← threads
        P[a,i] = exp(β · Q[a,i])
\`\`\`

The long nest gets the same two steps. Its inner indices are tiled too,
\`b = e·B + f\` and \`j = u·B + v\`, and the tile loops \`e\`, \`u\` go outside the
position loops \`f\`, \`v\`:

\`\`\`
for c, k in tiles:                      ← blocks
  for d, l in positions:                ← threads
    Q[a,i] = 0
    for e, u in tiles:                  ← one sub-matrix of P at a time
      for f, v in positions:
        b = e·B + f
        j = u·B + v
        Q[a,i] += P[b,j] · C[a,i,b,j]
\`\`\`

Now the innermost two loops walk one \`B × B\` sub-matrix of \`P\` from corner to
corner before moving to the next, which is exactly what a block's small
memory can hold. One thing is still in the way: \`C\` has four dimensions and
no sub-matrix of it is small. So \`C\` is replaced by what it is made of — the
adjacency of each graph and the compatibility of their attributes — four
small factors that can each be fetched a sub-matrix at a time.

Reordering is where a programmer knows what a compiler does not: that these
iterations do not depend on each other. Compilers tile and reorder loops by
themselves when they can prove it is safe, and here they cannot.

## Step three: say it in the margin

The loops now have the right shape; what is left is to say which is which.
Two annotations, in the manner of OpenMP:

\`\`\`
#pragma hy parallel for [into(threads)] [reduction(OP:r)]
#pragma hy parallel fetch(m : sizes : origin : indexes [: permutation])
\`\`\`

\`parallel for\` alone spreads a loop across blocks; with \`into(threads)\`,
across the threads of a block. \`parallel fetch\` copies a sub-matrix of \`m\`
into the block's private memory and redirects every access inside the
statement to the copy, in whatever order of dimensions keeps the accesses
contiguous; if the statement writes to it, it is flushed back. It comes from
the \`peek\` of [the stream compiler](/research/parallel-tools/) of the first
half.

On a processor, \`into(threads)\` and \`fetch\` are ignored and the rest is
OpenMP. **The same source is the CPU version and the GPU version**, which is
what the whole thesis had been after: a serial program, still readable, with
its parallelism written beside it.

## One algorithm, two parallelisations

The method does not give one answer, and that turned out to be a result.

Large graphs :: The graph does not fit in a block. Tile it, as above, and let blocks work on different sub-matrices. It scales with the size of the graph — up to 1,024 vertices, where the serial version was estimated at forty-two days and not run — and is poor on small graphs, which do not have enough tiles to fill a card.
Many small graphs :: A whole graph fits in a block. So a block is a graph: the outer level is many matchings at once that never talk to each other, the inner level is one matching. That is a multi-zone program exactly, and it is the one [measured against OpenMP and one thread](/research/graph-matching/).

The common labelling of many graphs is a different algorithm, and the method
carried over: reordering to find loops that several parts of it shared and
merge them into tightly coupled kernels, and fission to split what did not
belong together. Of the tile sizes tried, \`B = 8\` was the best for CUDA.

## What it does not change

The result. Tiling and reordering move the same operations around; they do
not approximate, drop or relax anything, and the thesis reports the parallel
versions giving the same values as the serial one. That matters more than
the speed: a faster algorithm that answers slightly differently is a new
algorithm, and has to be validated again by the people who trusted the old
one. This one does not.
`},{file:"research/one-lock-at-a-time.md",markdown:`---
title: One lock at a time
summary: Making a database engine's core concurrent, one technique at a time, each with its number — including the right change that made everything twice as slow.
order: 5
---

# One lock at a time

For a year I worked inside a database engine. It was not mine — everything
that makes it a database was there when I arrived — and I worked all over it.
This page is about one part of that year: making its core concurrent. It ran
under one global lock, and that is worse than it sounds.

What follows is about the techniques, which are anybody's, and about what
each one bought, which I measured. How the engine is made inside is its
owners' business, and is not here.

## Where it started

The benchmark was a standard one: twenty queries, run by 1, 2, 4, 8 and 16
threads at once, three times each after a warm-up. Every figure on this page
is a speed-up against the same thing: the original engine, doing the same
work with one thread.

\`\`\`bars
speed-up, the original engine
= 1 :: one thread alone
2 threads :: 0.62
4 threads :: 0.67
8 threads :: 0.78
\`\`\`

Below one, all the way. Eight threads finished the work in a quarter more
time than one thread would have needed. A global lock does not merely fail to
help: the threads spend their time handing it to each other.

## Measure the locks, not the program

A profiler says where the time goes. It does not say who was waiting for
whom. So I put counters inside the locks themselves: how many times each was
taken, and how many of those found it already held.

The answer was not spread out. One lock was taken 93 million times in a run,
and 6.6% of those collided; every other lock sat near zero. That redirected
the whole effort.

## The steps, and what each one bought

Every step lived on a branch of its own and was run through the same
benchmark, so each has a number. Speed-up with eight threads:

\`\`\`bars
speed-up with eight threads, as each technique went in
= 1 :: the original with one thread
where it started: one global lock :: 0.77
scratch space of each thread's own :: 0.75
readers share, writers exclude :: 0.36 !
a lock replaced by atomic counters :: 2.41
the hottest path made lock-free :: 2.82
one lock split into many :: 3.34
the same, tuned :: 4.39
\`\`\`

Six techniques, and none of them is exotic.

Thread-local scratch space :: What every operation scribbles on while it works stops being shared. On its own it bought nothing, because nothing could run side by side yet to fight over it; it had to be there before anything else could work.
A shared/exclusive lock :: Queries read and rarely write, so the one lock becomes shared for readers and exclusive for writers, swapped in a critical section at a time.
Atomic counters :: Where a lock only protected a count going up and down, the count becomes atomic and the lock goes.
A lock-free hot path :: The operation every query performs thousands of times is rewritten around compare-and-swap: read the state, compute the new one, swap only if nobody moved it, and undo if a second thing it depends on changed meanwhile.
Finer granularity :: What is left of that lock is split: one lock for each part of the structure instead of one for all of it, so that two threads collide only when they want the same part.
Positional I/O, and ordered locking :: Files read and written by position, so that a file needs no lock just to keep its cursor still; and whenever several locks must be held at once, they are taken in order of memory address, which is the whole of deadlock avoidance when you can do it.

## The bar that went the wrong way

The marked bar is the one worth the page. Letting readers in together was
the right change, and it made everything twice as slow.

Why would letting readers in be slower than making them queue? Because of
what is underneath. With one exclusive lock at the door, a thread waits once,
and then finds every lock inside free: they are all taken and released with
nobody else asking, which costs almost nothing. Open the door and the readers
meet at every one of those inner locks instead, many times an operation, and
a thread that finds a lock taken gives up the processor and has to be woken
again. My notes of the time say it in a line: *each conflict means losing the
CPU*. One long queue had been traded for thousands of short ones, each with a
sleep in it.

The next bar says which lock it was. Replacing one inner lock by atomic
counters, and nothing else, took the same benchmark from 0.36 to 2.41. Nearly
every query had slowed down by the same factor under the shared lock, and
nearly every one came back with that single change.

A concurrent program is only as wide as its narrowest lock, and widening any
other makes the queue at that one longer. Coarse to fine is the right
direction, and the first step along it can cost you, until the last of the
narrow places is gone.

## Which lock

Which primitive, too, mattered more than I expected. I timed some twenty
combinations of mutex and lock — POSIX's, spins, futexes, condition
variables, with priority for readers or without — and on the same query with
eight threads the slowest took eight times as long as the fastest.

The lock I ended with has five states. Readers see three of them, and the
one called *closing* is where its fairness is: once a writer has asked, no
new reader gets in, so a stream of readers cannot starve it.

\`\`\`flow
free[Free] -->|a reader enters| shared[Shared\\nreaders counted in and out]
shared -->|a writer asks| closing[Shared, closing\\nno new readers]
closing -->|the last reader leaves| free
\`\`\`

Writers see the other two, and the same idea the other way round: whoever
asks while a writer is inside is remembered, and woken when it leaves.

\`\`\`flow
idle[Free] -->|a writer enters| exclusive[Exclusive]
exclusive -->|someone asks| awaited[Exclusive, awaited]
awaited -->|the writer leaves, and wakes them| idle
\`\`\`

## Write it down first

Before writing the lock-free path I wrote it down: every atomic step
numbered, each with its precondition and postcondition, under the invariants
of the whole, and drew its states. A first attempt, without that, had been
thrown away for its bugs. No test finds the interleaving that happens once a
week; an invariant does.

## Where it ended

The same benchmark, the same machine, at the end of the year:

\`\`\`bars
speed-up at the end of the year
= 1 :: the original with one thread
1 thread :: 1.24
2 threads :: 1.93
4 threads :: 3.07
8 threads :: 4.39
16 threads :: 4.42
\`\`\`

Faster than the original even with a single thread: a lock nobody contends
for still costs something, and most of them were gone.

From 0.78 to 4.39 at eight threads. The queries that mostly read went
further: 7.0 for the best of them, and above 6 for three more. One query of
the twenty never scaled at all: 0.83 at sixteen threads.

Sixteen threads added nothing over eight. And it was not finished when I
left: the most advanced version still had bugs open.

## The other half: tasks

Making an engine safe for threads is no use to someone who cannot write
threads. So its programming interface got a small framework of tasks: serial,
parallel and for-each, with cancellation, and exceptions that arrive where
the task was started. The benchmark's queries were rewritten on it to see
whether it held.

It is the same idea as [my thesis](/research/), which it sat in the middle of, and as
[the recipe I used for Raft](/teaching/raft/) four years later: the machine
being parallel is the easy part.
`},{file:"research/parallel-tools.md",markdown:`---
title: Tools for parallel machines
summary: UPC and the Barcelona Supercomputing Center, 2003–2008. OpenMP on a chip with 128 threads and on a cluster with no shared memory, a simulator of a heterogeneous processor, and a compiler that turns serial C into streams.
order: 1
---

# Tools for parallel machines

The first half of [the thesis](/research/), at UPC and the Barcelona
Supercomputing Center between 2003 and 2008. Four pieces of work with one
aim: that a program written one line after another can be made parallel by
annotating it, a line at a time, on machines that make that hard.

OpenMP on many cores :: IBM's Cyclops put 32 cores and 128 hardware threads on one chip, with small caches. A first port of OpenMP to it had scaled poorly. I found why: the threads' stacks were fighting over the same cache lines. I fixed it twice, once in the runtime and once as a change proposed to the hardware, and showed scalability 40% to 100% better than the earlier port, and speed-ups above 80 on the multi-zone benchmarks. Written with IBM T.J. Watson Research; I am first author. [IPDPS 2005](https://doi.org/10.1109/IPDPS.2005.317).
OpenMP without shared memory :: The same annotated programs running on a cluster, over software distributed shared memory instead of MPI. It works, and it works best on programs with two levels of parallelism, coarse outside and fine inside. That observation came back six years later.
A simulator of a heterogeneous chip :: CellSim, a modular simulator of the Cell processor, built by two teams; I am third author of its papers. The accelerator cores are the other team's. Ours was the rest, and what I wrote is its base: the general-purpose core, which is an interpreter of its PowerPC instructions; the emulation of the operating system under it, where a system call runs natively and reaches into the simulated program's memory as it needs to; the loader that puts a compiled binary in that memory; and the protocol by which modules talk to each other purely as memory accesses, so that any of them can be connected to any other. A program compiled for the real chip ran on it unchanged: only the library of system calls and threads had to be swapped for mine. My thesis calls the protocol its best contribution. [The paper, at the BSC](https://www.bsc.es/ca/research-and-development/publications/cellsim-cell-processor-simulation-infrastructure).
A compiler for streams :: In the European project ACOTES, with NXP, IBM Haifa, INRIA and STMicroelectronics: annotations that turn a serial C program into a pipeline of tasks passing data along. Two clauses, \`input\` and \`output\`, are enough. I wrote the ACOTES phase of the BSC's Mercurium compiler — the compiler itself is not mine — with its runtime library and a tracing library. [The model, by its own examples](/research/streams-by-annotation/). [SAMOS 2007](https://doi.org/10.1007/978-3-540-73625-7_13), and the consortium's paper in the [International Journal of Parallel Programming](https://doi.org/10.1007/s10766-010-0132-7).

## In numbers

The Cyclops chip had 32 cores and 128 hardware threads, and caches small
enough that how the threads were laid out over them decided everything.

\`\`\`bars
speed-up on one Cyclops chip, as the thesis and its defence state it
= 32 :: one for each core
the earlier port of OpenMP, 128 threads :: 15
the NAS multi-zone benchmark SP, 127 threads in 16 groups :: 80 !
\`\`\`

Past the line, because a core there ran four threads at once and the
multi-zone programs kept every one of them fed. The fix for the cache
conflict alone, without touching the programs, was worth 10% to 70% done in
the runtime, and 40% to 100% as the change proposed to the hardware. The
programs that did not balance their work across threads stopped near 30
whatever was done for them, which is its own lesson.

On the cluster with no shared memory, the same annotated program came close
to its hand-written MPI version, and was far easier to write and keep. And
the stream compiler took an FM radio written as plain serial C and ran it 3.5
times faster as a pipeline, with nobody drawing the pipeline by hand; the
limit was one filter heavier than all the others.

## What connects them

Each piece took away something OpenMP assumed: that caches were large, that
memory was shared, that the cores were all alike, that the program was a loop
rather than a stream. What survived every time was the way of working: keep the serial program, keep it readable, and
say in the margin what may run together. The thesis calls it incremental
parallelisation, and its conclusions call it the corner stone of everything
else in it.

Next: [what all this was for](/research/graph-matching/).
`},{file:"research/streams-by-annotation.md",markdown:`---
title: Streams by annotation
summary: A serial C program becomes a pipeline of tasks by writing in its margin what goes in and what comes out. The model, by the examples of its own poster, and what the prototype measured.
order: 2
---

# Streams by annotation

A radio, a video decoder, a filter: a program that reads a value, works on
it, writes a result, and does it again for ever. Written in C it is a \`while\`
loop. Run on several cores it should be a pipeline, every stage on a core of
its own with the data flowing between them — and the usual way to get there
is to throw the C away and write it again in a streaming language.

The stream programming model of the European project ACOTES, which is [the
compiler I wrote](/research/parallel-tools/) at the Barcelona Supercomputing
Center, does it the way OpenMP does loops: **the program stays, and the
pipeline is written in its margin**. What follows are the examples of the
poster it was presented with at HiPEAC's summer school in 2008, which I
signed with Roger Ferrer, Xavier Martorell and Eduard Ayguadé.

## From plain C, one line at a time

A program that turns capitals into small letters:

\`\`\`c
int main()
{
  char c;

  while (fread(&c, sizeof(c), 1, stdin)) {

    if ('A' <= c && c <= 'Z')
      c= c - 'A' + 'a';

    fwrite(&c, sizeof(c), 1, stdout);
  }
  return 0;
}
\`\`\`

First say where the stream is. One line, and the program still runs exactly
as it did, because a compiler that does not know the annotation ignores it:

\`\`\`c
  #pragma acotes taskgroup
  while (fread(&c, sizeof(c), 1, stdin)) {
\`\`\`

Then say what the stages are, and what each takes in and gives out:

\`\`\`c
  #pragma acotes taskgroup
  while (fread(&c, sizeof(c), 1, stdin)) {

    #pragma acotes task input(c) output(c)
    if ('A' <= c && c <= 'Z')
      c= c - 'A' + 'a';

    #pragma acotes task input(c)
    fwrite(&c, sizeof(c), 1, stdout);
  }
\`\`\`

That is the whole of it. From \`input\` and \`output\` the compiler isolates each
task's code, works out who feeds whom, and builds the graph:

\`\`\`flow
read[the loop\\nfread] -->|c| lower[task\\nto lower case]
lower -->|c| write[task\\nfwrite]
\`\`\`

Three things run at once: the loop reading, the first task converting the
character before, the second writing the one before that. Add a suffix,
\`output(c:bp)\`, and the values travel in blocks instead of one at a time,
which is where most of the speed of a stream is.

The point of doing it a line at a time is that the program works after every
line. It can be debugged serially, the annotations can be switched off, and
the code that was already written and trusted is still the code.

## A task with a memory

Real filters remember things. A task's variables are its own, and the
annotation says how they start and how they end:

\`\`\`c
  #pragma acotes task input(v) output(o) \\
          copyinstate(stats) copyoutstate(stats) \\
          initializestate(buff) finalizestate(buff)
  {
    o= compute_buffer(buff, v);
    stats++;
  }
\`\`\`

And a filter that needs the last few values does not have to keep them
itself. \`peek\` gives the task a window on its input stream, so the task stays
without state and nothing is copied:

\`\`\`c
  #pragma acotes task copyinstate(i, a[3]) input(v) output(o)
  {
    #pragma acotes peek(v;a)
    {
      a[2]= a[1];  a[1]= a[0];  a[0]= v;
    }
    o= a[0]*.25 + a[1]*.5 + a[2]*.25;
  }
\`\`\`

## Splitting a task that is too slow

A pipeline runs at the speed of its slowest stage. When one task is the
bottleneck, it is split: \`team(3)\` makes three instances of it, a replicator
deals the input out among them and a merger puts the results back in order.

\`\`\`c
  #pragma acotes task team(3) copyinstate(a[3]) inputreplicate(c) output(o)
  {
    #pragma acotes teamreplicate
    h(c, a)

    o= ffd(c, a);
  }
\`\`\`

\`\`\`flow
read[the loop\\nfread] --> deal[replicator]
deal --> one[ffd · instance 1]
deal --> two[ffd · instance 2]
deal --> three[ffd · instance 3]
one --> merge[merger]
two --> merge
three --> merge
merge --> write[task\\nfwrite]
\`\`\`

The difficulty is that the task has state, and three copies of a task with
state compute three different things. \`teamreplicate\` marks the part that
updates the state, and that part runs in *every* instance for *every* value,
so each copy's state stays exactly what the single task's would have been;
only the expensive part is shared out. Data parallelism, from a task that was
not data-parallel.

A loop that is already in the program can be used the same way:
\`forreplicate(i)\` turns its iterations into instances, and a \`port\` says
which elements of an array go to which. And tasks that are not in a pipeline
at all — a microphone being played while a keyboard changes the volume — can
share a value with \`async\`, \`update\` and \`check\`, the programmer deciding
when it is looked at.

## What it measured

The prototype compiler and its runtime ran on a machine with four cores. They
were a proof that the model could be compiled, not an attempt to be fast, and
the numbers should be read that way.

\`\`\`bars
speed-up of the FM radio on four cores
= 4 :: one for each core
tasks and pipeline only :: 3.5
\`\`\`

An FM radio written as plain C, annotated, and turned into a stream program
by the compiler with nobody drawing the graph by hand: 3.5 times faster on
four cores. What held it back was one filter much heavier than the rest, the
FFD. Give that one task a \`team\` and, in the thesis's words, the radio *is
able to use effectively all four available cores*. A Wi-Fi 802.11a receiver
scaled slightly better than the number of cores.

Replicating the FFD alone scaled poorly with the radio's own parameters — the
runtime's overhead was larger than the work — and well once the filter was
made heavier, as well as the same filter did in StreamIt, the streaming
language it was being compared with. Which is the honest summary of the whole
model: the same three kinds of parallelism as a language designed for them —
task, pipeline and data — from a C program that was never rewritten.

The FM radio, taken from GNU Radio's examples and stripped down to pure
serial C, is one of the tools the thesis released. The
[compiler](https://github.com/drpicox/acotescc), its
[runtime](https://github.com/drpicox/acolib) and the
[tracing library](https://github.com/drpicox/mintaka) are public, under the GPL.
`},{file:"talks/index.md",markdown:`---
title: Talks
summary: Twenty-one years of them: two international conferences as first author, the Barcelona JavaScript circuit of 2013–2017, and since 2022 talks about algorithms for people who do not write them.
order: 70
---

# Twenty-one years  
of standing up  
and explaining.

The archive holds more than sixty decks between 2013 and 2024, and about forty
occasions I can date and name. The early ones were written as repositories, so
they could be read and run, and they are still on GitHub: [GruntJS](https://github.com/drpicox/tutorial-gruntjs-v1),
[Promises](https://github.com/drpicox/tutorial-promises-v1), [JS & Patterns](https://github.com/drpicox/tutorial-jspatterns-v1),
[AngularJS for designers](https://github.com/drpicox/tutorial-angulardesigners-v1). Most of the rest
were written for a room.

## The one I am proudest of, and never put on a CV

On **21 June 2016** I moderated a public Q&A with **Miško Hevery**, who created
AngularJS, at the FIB, the computing faculty of the UPC in Barcelona. My deck
for it is not slides. It is the list of questions: dependency injection, the
hierarchical injector, why TypeScript, what the web looks like in five years.

## BarcelonaJS and the Barcelona meetups

2013 to 2017 were the years of the meetups. I spoke at BarcelonaJS and helped
organise it, and co-organised the WeNode conference in 2014. In 2022 and
2023 I went back to it, twice.

2013-05 :: **[GruntJS](https://github.com/drpicox/tutorial-gruntjs-v1)**, BarcelonaJS.
2013-09 :: **[Promises](https://github.com/drpicox/tutorial-promises-v1)**, BarcelonaJS -- promises against callbacks, when that was the argument.
2014-05-25 :: **[JS & Patterns](https://github.com/drpicox/tutorial-jspatterns-v1)**, BarcelonaJS. Given again a year later.
2016-01-29/31 :: Three talks across one weekend at the **first AngularCamp Barcelona** -- an un-conference backed by Google Developers, born out of the AngularBeers meetup: *Angular Community and API Decisions*, *MVC: the Model, the great forgotten*, and *Modules in Angular 2*.
2016-03 and 2016-07 :: **MVS: MVC in Angular**, twice, the second time with exercises.
2016-06 :: **The Bowling Game Kata**, twice in a fortnight. It is [still here](/teaching/kata/).
2016-11 → 2017-12 :: **Testing**, three times, each in a different room: *what, how, why?* at the Legacy Code Rocks meetup; *from the company to the university and back*, for the FIB's alumni and the COEINF; and *company, university and professionalism*, at the UAB.
2017-03-17 :: **Jornades de l'Institut Bernat el Ferrer**, Molins de Rei -- a secondary school. The history of software engineering from Dijkstra in 1968 to Agile in 2001, TDD with a calculator, and how to get into university.
2022-10-25 :: **[TDD is not a stupid idea, it's brilliant](https://www.meetup.com/barcelonajs/events/289045382/)**, BarcelonaJS -- an open meetup, hosted in the Travelport office, with two of my former students in the audience.
2023-04-25 :: **[Redux and Domain-Driven Design](https://www.meetup.com/barcelonajs/events/293039826/)**, BarcelonaJS, again in the Travelport office -- how much the two have in common, and what an implementation gains by taking the design principles they share from both.

## Before that, the conferences

2005 :: **IPDPS**, Denver. First author and speaker on *Optimizing NANOS OpenMP for the IBM Cyclops multithreaded architecture*, with co-authors from IBM T.J. Watson.
2006 :: Co-organiser of the **7th IEEE/ACM Grid Computing Conference**, Barcelona.
2007 :: **HiPEAC industrial workshop** at IBM Haifa, on the Cell simulator.
2011 :: **GbR**, Münster. First author and speaker on parallel graph matching on GPGPUs -- Springer LNCS 6658.
2012 :: Co-organiser of the graph-database track at **FOSDEM**.

## Inside companies, 2017–2023

Training weeks on JavaScript, React and Redux, run twice, in Barcelona and in
Denver. Brown bags and TAST sessions. Sessions on TDD and BDD for teams in two
countries, one of which someone recorded and passed around.

## Since 2022: algorithms, for people who do not write them

Data, algorithms and generative AI, for neighbours, families and teachers --
the audience that has to make decisions about all three and was never given
the vocabulary. Since 2024 mostly with [Aixeca el cap](https://aixecaelcap.cat/),
a platform for a responsible use of screens, of which I am a member.

It began a year earlier, in front of my own profession.

2021-11-26 :: **Realitats ètiques d'avui i demà a les professions informàtiques**, a round table at La Lul·liana 2021, the yearly celebration of COEINF, the college of computer engineers of Catalonia. I was the developer, beside a sociologist, a CIO and a lawyer. I spoke of the six months I had spent in the pilot of GitHub Copilot, and how fast it had changed; of software that has killed people, and the oath Robert C. Martin asks programmers to take; and of TDD as a discipline. Asked at the end who is responsible for the code a machine writes, I said the programmer: whoever accepts the change, and with the test written first, knows what they accepted. [The college's account](https://enginyeriainformatica.cat/letica-lenginyeria-informatica-i-la-3a-edicio-talent-tic-a-la-lulliana-2021/); the video [from my first turn](https://youtu.be/v1GHzQGZtfg?t=5981), and [that answer](https://youtu.be/v1GHzQGZtfg?t=9504).

2022-10-15 :: **Algorismes i Intel·ligència Artificial, influència en la vida quotidiana** -- the opening talk of the XXII Fòrum TIC Social, the open-air evening that Llefi@net, the citizens' network of Llefià, has held in Plaça Trafalgar in Badalona every summer since 2000. [The slides](https://llefia.org/wpforum/wp-content/uploads/sites/10/2022/10/Algorismes_i_IA_a-_la_vida_quotidiana.pdf) and [their account of the evening](https://llefia.org/blog/2022/11/19/cronica-xxii-forum-tic-social-de-badalona/) are on llefia.org.
2024-07-06 :: **Impacte social de la Intel·ligència Artificial**, the same forum two summers on, in conversation with Ariel Guersenzvaig and Xavier Vinaixa -- and the talk that followed, on screens at school, whose slides I wrote with Marina Gispert. [Documents and video.](https://llefia.org/blog/2024/07/07/documents-i-videos-xxiii-forum-tic-social-2024/)
2025-02-05 :: **Els nostres fills no són un experiment**, invited to *III Jornada. L'educació a debat*, at the Universitat Pompeu Fabra. [The session is on the university's channel.](https://youtu.be/4i-mpwbL7Fg)
2025 → 2026 :: **Vols una galeta?** -- Sabadell, Barcelona, Altafulla, Sant Celoni, Teià, el Masnou. It grew from 125 slides to 188, and then I cut it to 54, which took eight drafts of the script and is the version I would give again.
2026-03-27 :: **Qui crIA els teus fills?**, Escolàpies, el Masnou. Commissioned and paid for by the parents' association -- the only one anybody has ever paid me for. They then recommended me to the town council, which is how the last one happened.
`},{file:"teaching/adventure.md",markdown:`---
title: Sixty-four rooms
summary: UPC, 2007. A text adventure as the lab of a first-year course, built so that four traversal-and-search schemas were all a student needed. Playable.
order: 2
---

# Sixty-four rooms

In the autumn of 2007 I taught the lab of *Introducció als Ordinadors* at the
UPC: first year, first term, first programs in C. The lab was a text
adventure. It is small — one file of C, six hundred lines, and three text
files it reads at the start — and it is playable, here, exactly as it was:

::adventure

The game was written in Spanish for the class and is translated here, word
for word; its own words still work at the prompt — \`norte\`, \`sur\`, \`este\`,
\`oeste\`, \`coger\`, \`atacar\` — beside the English ones. You start in the south-west corner with sixteen points of life and
nothing in your hands, and the pantry is one room away through a door you
have no key for. The map fills in as you go, walls and doors and all. The map and its little
pictures are this page's: the game itself was only words, and they are all
still here, as it printed them.

## Four schemas, and nothing else

A first-year student cannot yet hold a program in their head. What they can
hold is a recipe. So the course taught **four schemas** and the lab was
designed so that four schemas were all it took:

\`\`\`
traversal, without a mark        search, without a mark
  first();                         found = 0;
  while (more()) {                 first();
    e = get();                     while (more() && !found) {
    treat(e);                        e = get();
    next();                          if (is_it(e)) { treat(e); found = 1; }
  }                                  next();
  finish();                        }
                                   finish();
\`\`\`

and the same two again *with a mark*, for a sequence that ends in a sentinel
rather than a count — a file, a line ending in a full stop. Every problem in
the lab is one of the four, with \`first\`, \`more\`, \`get\`, \`treat\` and \`is_it\`
filled in for the case at hand: reading the items file is a traversal with a
mark (end of file); finding the monster a room names is a search over a list;
the game loop itself is a traversal with a mark, the mark being the word
\`salir\`. The theory sheet said so in as many words: *decide which of the four
it is, then replace each operation for the case*.

The data structures followed the same rule. A list is an array and a count.
A room is a record: a name, a description, four exits, what it holds. The
world is a matrix of rooms, eight by eight, so that *north* is \`i + 1\` and
*east* is \`j + 1\` and there is no graph to traverse, only a grid to index.

## The map came first

I drew the map on squared paper before anything else, so that it would be
worth exploring: the house in the south-west corner, the orchard and the
farm along the south, the river across the middle, the forest to the
north-east and the caves to the north-west, and the pantry — the goal — one
locked door from where you start. Then I typed it into \`habitaciones.txt\`,
one room at a time, each with its four exits and what it holds.

Everything the game knows is in those three files, and a student could
change any of it without touching the C: add a room, move a monster, invent
a weapon. The program reads them with \`fscanf\` and a format string, which is
its own small lesson in what a sequence is.

## What it does not do

Kill you. The check on the player's life is in the source, commented out: a
first-year lab is not the place to lose. So the numbers were never balanced
for survival, and the last fight, as it happens, costs exactly the sixteen
points there are. A door you open stays open only from the side you opened
it. And one line of the rooms file had a typo that left the bridge in the
forest without its gnome; here the gnome is on his bridge, which is the one
thing changed.
`},{file:"teaching/fishing-lagoon.md",markdown:`---
title: The fishing lagoon
summary: A lab from 2018 where the assignment is a commons: a lagoon whose fish breed if left alone, bots that share it, and a tit-for-tat that only cooperates with those who do. Play it, and seat your own bot.
order: 3
---

# The fishing lagoon

Tecnocampus, spring 2018, *Laboratori de Software 1*. Eighteen years after
[the fish auction](/projects/fish-market/) I set a class the same shape of
problem turned inside out. There, buyers competed for fish somebody else had
caught. Here, the fish are still in the water, they breed if they are left
alone, and the bots have to decide how much to take from a lagoon they
share. The starter is public:
[fishing-lagoon-starter](https://github.com/drpicox/fishing-lagoon-starter).

The rules fit in a paragraph. A round is a lagoon with some fish in it and a
number of weeks. Before the round, each bot hands in its orders for every
week — a number of fish, or a rest — knowing who else is on the lagoon and
what happened in earlier rounds, but not what the others will order now.
Each week the lagoon serves the smallest order first, whole, and splits
what is there between equal orders when it does not stretch; then the fish
that are left breed, half as many again. A bot's score is what it caught.

::lagoon

**Play a round** and the board shows the week by week: what each bot
caught, in grey when it got less than it asked for, and what was left in
the water. **Play five** and the season builds; the tit-for-tats remember.
The 40% bot starts on the bank. **Seat your own bot** below and it plays too.

## What there is to see

Three fish left alone become four, six, nine, thirteen, nineteen,
twenty-eight, forty-two, sixty-three, ninety-four. A hundred fished by
nobody for nine weeks are over three thousand in the tenth. So the most a
lagoon can give is everyone resting until the last week and splitting what
grew — and every fish taken early is one that would have bred.

Play the first round as it is set. The lagoon grows all round, to about six
hundred, and the two tit-for-tats rest and take their share the last week.
But the bot that takes 10% of what it believes is there ends the round with
the most, nearly three times what either of them got: it fed on their
patience, a tenth a week of a lagoon they were letting grow. And in the
last week, when the tit-for-tats finally order, the smaller orders are
served first — they always are — and the two of them split what is left: a
quarter of what they had planned on.

Now tick **40%** and play again. It takes forty the first week and the
lagoon is empty by the third; nobody catches anything after that, not the
bot that only ever asked for one. Play a second round and watch the two
tit-for-tats: they take a full share from the first week now, and the 40%
bot ends with half of what it got before. That is the strategy the starter
shipped as the one worth beating. **Tit for tat** rests every week but the
last and takes one share. But whoever took a full share or more in the
first week of a round is a traitor, for good, and on a lagoon with a traitor
tit for tat takes a full share every week itself, so that the traitor
cannot grow rich on its patience. Two of them cooperate; against a greedy
bot they take back what they can. Its test is the first week only, which is why it
never turns on Power, which rests the first week and takes everything in
the last two — the kind of hole a student finds by losing to it.

## Why a software lab

The subject was software, not game theory. What a student had to build was
the strategy behind an interface of three methods — where to sit, what to
order, what to learn from the round — against a server the class shared, and
the lagoon itself came with its tests: the breeding sequence, the smallest
order served first, a bot that fishes more than there is. The commons was
there so that the strategy was worth testing: a bot's orders depend on what
it believes the lagoon will hold, and that belief is a small simulation of
the rules, which is wrong the first time everyone writes it.

## Your own bot

Under the board is an editor with the body of a JavaScript function. It is
given \`fish\`, what the lagoon starts with; \`weeks\`; \`bots\`, the names on the
lagoon; \`me\`; and \`rounds\`, every round played so far, each with everyone's
orders, the weeks as they went, and the totals. It returns your orders: one
number a week, 0 to rest. It starts out as the cooperative half of tit for
tat, so the first bot you seat is a good neighbour — the first thing to try
is being a bad one, and then watching what the two tit-for-tats do to you
in the round after. A mistake in it is shown in the engine's own words and
your bot rests that round. It runs in your browser and stays there.
`},{file:"teaching/index.md",markdown:`---
title: Teaching
summary: Courses I taught and what I built for students to stand on: a lab whose specifications are blog posts that compile into tests, a text adventure, a commons of fish that breed, Raft through a recipe for concurrency, and a kata.
order: 60
---

# Teaching

I have taught at three universities. The first time was in 2002, through the
UPC's foundation: computing for people between 65 and 97 years old; five years
later, at the UPC itself, the first programs of the first year. In the courses
below I ended up building what the students stood on, so that the difficulty
they met was the one the course was about and not three others.

- [The post comes first](/teaching/software-lab/) -- Tecnocampus, six autumns, 2017 to 2022. *Laboratori de Software 2*: teams building a game the way software is built, where a feature starts as a blog post in markdown that compiles into a test for the server and a test for the client, the writer of a post is never its coder, and the grades are read from the repository's history.
- [Sixty-four rooms](/teaching/adventure/) -- UPC, 2007, *Introducció als Ordinadors*. A text adventure as the lab of a first-year course, built so that four traversal-and-search schemas were all a student needed, on a map drawn on squared paper first. Playable.
- [The fishing lagoon](/teaching/fishing-lagoon/) -- Tecnocampus, 2018, *Laboratori de Software 1*. A lab whose assignment is a commons: a lagoon whose fish breed if left alone, bots that share it and hand in their orders blind, and a tit-for-tat that cooperates only with those who do. Play it, and seat your own bot.
- [Raft, and a recipe for concurrency](/teaching/raft/) -- UOC, the distributed systems laboratory, 2013. A consensus algorithm as the assignment, the year before its paper was presented, and the three steps -- copy inside the guard, work outside it, check before writing -- simple enough for someone who cannot yet reason about interleavings.
- [The Bowling Game Kata](/teaching/kata/) -- Robert C. Martin's kata, which I first gave as a workshop twice in June 2016 and later taught in class, with my slides and a repository to do it in JavaScript or Java.

At the Tecnocampus, between 2017 and 2023, I designed three subjects from
scratch -- *Enginyeria del Software III*, *Laboratori de Software 2* and
*Arquitectura de Serveis* -- with a first-year lab, a front-end course and
final-project tutoring around them.

Use \`ls\` to see them, or \`cat software-lab\` to read one here.
`},{file:"teaching/kata.md",markdown:`---
title: The Bowling Game Kata
summary: Robert C. Martin's kata, with slides and a repository to do it in JavaScript or Java.
order: 5
was: /kata/
---

# The Bowling Game Kata

Robert C. Martin published the Bowling Game Kata in 2005 at
[butunclebob.com](http://www.butunclebob.com/ArticleS.UncleBob.TheBowlingGameKata).

He describes the kata intention as:

> A kata is meant to be memorized. Students of a kata study it as a form, not as
> a conclusion. It is not the conclusion of the kata that matters, it's the
> steps that lead to the conclusion. If you want to lean to think the way I
> think, to design the way I design, then you must learn to react to minutia the
> way I react. Following this form will help you to do that. As you learn the
> form, and repeat it, and repeat it, you will condition your mind and body to
> respond the way I respond to the minute factors that lead to design
> decisions. -- Robert C. Martin

It contrasts with other katas that you might know. It is not an exercise of the
resolution of a problem; it is the study of each step to create a solution.

The intention is to show and learn TDD. This kata is a profound study of the
TDD. It presents a list of steps that you must follow in a TDD development.

The way of the kata is simple: repeat step by step, innovate nothing, replicate
what you see. Be careful, do not add extra steps; do not skip any step.

Although you have the code, do not copy blindly. Try to understand each step;
try to see the beauty. Enjoy how the code takes form and how the test transforms
itself. Learn how tests leverage in the code and how the code leverages on
tests. Code changing the internal representation step by step, first adding the
new representation, then adding the setters, changing the getters, and finally
removing the old code. And all in green.

And repeat, and repeat. Once you have finished the kata, wait a week, and repeat
it. Then, wait a few weeks and repeat. Then wait a month and repeat. And then,
repeat the kata twice a while.

## Updated kata

Here you have the slides and the instructions to do the kata in JavaScript and Java.

1. Download the slides for [JavaScript](/docs/BowlingGameKata-JS.pdf) or [Java](/docs/BowlingGameKata-Java.pdf)
2. Clone the repository at [JavaScript](https://classroom.github.com/a/jLHCISqT) or [Java](https://classroom.github.com/a/BC1YAdho)
3. Follow the steps of the kata

There are three sections in the slides:

- The Kata analysis: it replicates the study of a developer of the problem.
- TDD Overview: it explains what is TDD
- The Kata

The last section is the exercise itself. Each slide is meaningful by itself and
deserves a moment of attention. If you look carefully, some slides have a
message on the top right in orange: «commit X.» It starts at zero and increments
in one each time that appears. Some slides also have a green or a red bar; it
represents the current state of tests. Red if tests are failing, green if tests
pass after the current slide.

The code is in a git repository. It starts in the «commit 0,» and it expects
from you to replicate each slide in it. Be careful, and go slide by slide. Each
time that you finish copying the changes of a slide verify two things: the
commit number and the test bar status. If the test bar status matches the
condition of your current tests, and there is a commit number, then commit the
git repository with the commit number as a message. Once you have finished it,
remember to push changes.

Two messages on the JavaScript slides are printed wrong. When the fourth test
fails, the runner says \`Expected: 24. Received: NaN.\`; and when the fifth is
made to fail, \`Expected: "fail". Received: 300.\`

[The kata, one commit at a time](/craft/kata/) follows the JavaScript slides:
every commit run in the page, with what the runner really says.
`},{file:"teaching/raft.md",markdown:`---
title: Raft, and a recipe for concurrency
summary: A consensus algorithm as a laboratory assignment in 2013, and the three hints given to simplify it — above all a three-step recipe, simple enough for someone who cannot yet reason about interleavings.
order: 4
---

# Raft, and a recipe for concurrency

In the autumn of 2013 the distributed systems laboratory at the UOC set its
students a consensus algorithm to implement: Raft, which was then a draft
going round, a year away from being presented. I taught that laboratory. The
assignment took three months, and [my implementation is
public](https://github.com/drpicox/uoc-raft-2013p): one Java class over the
course's skeleton, dated October 2013, which was the reference the students'
work was compared against, and was given back to them as the solution.

Raft was designed to be understandable, and it is. The hard part of the
assignment is somewhere else. A server is doing four things at once —
timing out, asking for votes, answering other servers' requests, replicating
its log — every one of them reads and writes the same few fields, and between
any two lines the network may hand it a message that makes it a different
kind of server. That is a lot to ask of someone writing their first
concurrent program.

So the students were given three hints, and the implementation follows
them.

## One: the timeouts are always on

The obvious way to write a timeout is to arm it, and to cancel it and arm it
again whenever a message says it is not needed yet. Every one of those is a
chance for a message and a timer to cross. Here the timers are started once,
and they tick for as long as the server runs; each tick asks one question
instead — *has a leader been heard from since the last one?* — and returns if
it has:

\`\`\`java
timerQueue.schedule(electionTimeoutTask, electionTimeout, electionTimeout);
…
private void electionTimeout() {
    // abort timeout if leader has been seen
    if (seenLeader.getAndSet(false)) { return; }
\`\`\`

It does a little work for nothing, and it has no race left to lose.

## Two: a recipe for the shared state

The Java habit is to make the whole method \`synchronized\` and be safe. It is
not always safe — a \`synchronized\` method is a monitor, and a student who
knows mutexes and semaphores does not yet know what a monitor will do — and it
makes long stretches of the program wait on each other. So the
implementation follows a recipe simple enough to be followed by someone who
cannot yet reason about interleavings, and still concurrent:

\`\`\`flow
lock1[1 · inside the guard\\ncheck who you are\\ncopy what you need] --> out[2 · outside the guard\\ncompute, wait, talk\\nto the network]
out --> lock2[3 · inside the guard again\\ncheck nothing changed\\nonly then write]
lock2 -->|something changed| drop[give up quietly\\nthe next timeout\\nwill try again]
\`\`\`

1. **One guard for all the state.** Not a lock per field: one. Take it,
   check that you are still what you think you are — *only leaders send
   heartbeats* — and copy everything you are about to need into local
   variables that nothing else can touch.
2. **Let go before doing anything slow.** Never hold the guard across the
   network. The remote call runs with the copies, on another thread, for as
   long as it takes, and the server goes on answering everyone else.
3. **Take the guard again, and trust nothing.** The answer arrives in a world
   that has moved. Am I still the leader? Is it still the same term? Is this
   follower's index still where I left it? If any answer is no, drop the
   result and return. There is nothing to undo, because nothing was written.

Here it is in the leader's heartbeat, shortened but in the code's own words
and with its own comments:

\`\`\`java
synchronized (GUARD) {
    // only leaders perform heartbeats
    if (state != RaftState.LEADER) return;

    // gather common info (from iteration to iteration may become rotten)
    term = persistentState.getCurrentTerm();
    prevLogIndex = nextIndexes.get(otherServer) - 1;
    prevLogTerm = persistentState.getTerm(prevLogIndex);
    entries = prevLogIndex > -1 ? persistentState.getLogEntries(prevLogIndex+1) : new ArrayList<LogEntry>();
    commitIndex = this.commitIndex;
}

// send the message (and listen the answer) in concurrent
executorQueue.execute(new Runnable() {
    public void run() {
        AppendEntriesResponse response = RMIsd.getInstance()
            .appendEntries(otherServer, term, leaderId, prevLogIndex, prevLogTerm, entries, commitIndex);

        // execute inside the guard, any sent data could be changed and must be reevaluated
        synchronized (GUARD) {
            // still leader?
            if (state != RaftState.LEADER) return;
            // term changed?
            if (term != persistentState.getCurrentTerm()) return;
            // prevLogIndex changed?
            if (nextIndexes.get(otherServer) - 1 != prevLogIndex) return;

            // … only now is anything written
        }
    }
});
\`\`\`

That is the whole of it. The two comments that matter are the code's own: *gather
common info (from iteration to iteration may become rotten)* going in, and
*execute inside the guard, any sent data could be changed and must be
reevaluated* coming back.

## Three: the answer is handled where the question is asked

A server sends many requests and gets their answers back in any order. The
usual Java of the time had a handler for each kind of answer, somewhere else,
matching answers to questions; every attempt written that way was hard to
follow and full of races. The idea that worked came from JavaScript: each
request goes to an executor as a small anonymous task that sends it, waits,
and deals with its own answer, with everything it needs already in its local
variables. Here is the vote, as the election asks for it:

\`\`\`java
// request votes
for (final Host otherHost : otherServers) {
    executorQueue.execute(new Runnable() {
        public void run() {
            RequestVoteResponse response = RMIsd.getInstance()
                .requestVote(otherHost, term, candidateId, lastLogIndex, lastLogTerm);
            // not now or not me
            if (response.getTerm() != term || !response.isVoteGranted()) { checkReceivedTerm(term); return; }

            // who wons?
            int votes = voteCount.incrementAndGet();
            if (votes == minimumVoteCount) {
                synchronized (GUARD) {
                    if (persistentState.getCurrentTerm() != term || state != RaftState.CANDIDATE) {
                        // Ops! Something changed while network RPC go and come
                        return;
                    }
                    // I'm the leader
                    state = RaftState.LEADER;
                    // …
                }
            } // else greater values ignored to avoid become leader to often
        }
    });
}
\`\`\`

It is the second hint again, from the other side: the task carries the
copies it was given, and when the answer arrives it takes the guard and
checks that the world it was asked in is still there.

## Why the recipe works

It removes the two things a beginner gets wrong. There is one lock, so there
is no order of locks to get wrong and no deadlock. And no lock is held while
waiting, so nothing stalls behind a slow server. What is left is the one real
difficulty, stale data, and the recipe turns it from something to reason
about into something to check: a list of \`if\`s at the top of step three.

It costs something. Work is sometimes thrown away, and it leans on Raft
being built the same way — terms and indices are exactly the version numbers
step three needs. But that is not a coincidence to apologise for. Optimistic
concurrency, compare-and-swap, a database's \`UPDATE … WHERE version = ?\`:
read, work outside, write only if nothing moved. It is the pattern most
concurrent code that works turns out to have.

Making parallel machines usable by people who are not parallel programmers
was [what my PhD was about](/research/). This was the same problem, with
students in place of scientists.
`},{file:"teaching/software-lab.md",markdown:`---
title: The post comes first
summary: Six autumns of Laboratori de Software 2 at Tecnocampus, and the platform built for it — posts in markdown compiled into tests for server and client, the server's answers replayed to the client, and a grader that read the repository.
order: 1
---

# The post comes first.  
Then the test.  
Then the code.

Six autumns, 2017 to 2022, of a fourth-year course at the Tecnocampus in
Mataró: *Laboratori de Software 2*. Teams -- of three at first, of five give or
take one later -- each with its own repository and its own game to build: an
adventure game, then planets, then cards, then cities, then cards again. And a
term to build it in, the way software is built: a small piece at a time, on a
branch, through a pull request, with a test.

It was one of three subjects I designed from scratch there, between 2017 and
2023, alongside *Enginyeria del Software III* and *Arquitectura de Serveis* --
with a first-year lab, a front-end course and final-project tutoring around
them. It is the one I built the most for.

The games are the students'. What is mine is what they stood on.

## A post is a test

Before writing code, a student writes a post: a markdown file with a title, a
writer, and a list of steps.

\`\`\`
* Go to the blog section,
* You should see a list of posts,
* The last post title should be "Hello Blog", this post
\`\`\`

The template reads the post and writes the tests -- one in Java for the server,
one in JavaScript for the client -- with one call per step, in the order
written: \`context.goToTheBlogSection()\`, then
\`context.theLastPostTitleShouldBeSThisPost("Hello Blog")\`. Those methods do not
exist yet. Writing them is the work. The generated test carries the post's
checksum, so a post edited after the fact fails until the tests are made again;
the file the student fills in is written once and never overwritten.

This is the client's test for that post, exactly as the 2022 template wrote it,
each step beside the line it came from:

\`\`\`js
// !!! IMPORTANT !!!
// This test file is AUTOGENERATED by yarn create-tests
// DO NOT MODIFY manually. Keep running yarn create-tests instead,
// while editing your posts.

test("2022-07-15_hello_blog.md", async () => {
  await runBeforeTestStarts(
    "2022-07-15_hello_blog",
    "ee5216b03b56d4c41fe753c274af3c88"
  );

  const context = new Post_20220715_HelloBlog_Context();
  await context.beforeTest();

  // ## How to use the blog
  await context.goToTheBlogSection(); //                            // * Go to the blog section,
  await context.youShouldSeeAListOfPosts(); //                      // * You should see a list of posts,
  await context.theLastPostTitleShouldBeSThisPost("Hello Blog"); // // * The last post title should be "Hello Blog", this post
  await context.goToTheSPost("Hello Blog"); //                      // * Go to the "Hello Blog" post,
  await context.youShouldSeeTheSPost("Hello Blog"); //              // * You should see the "Hello Blog" post
  await context.thePostShouldContainSWhichIsHere("this text"); //   // * The post should contain "this text", which is here.

  await context.afterTest();
  await runWhenTestSuccessful();
});
\`\`\`

A quoted word in a step becomes an argument, and the long number is the
post's checksum. The Java test for the server is the same list of calls.

Here is the compiler itself, with the two files it writes. Edit the post and
the test follows; break a rule and it says what it said to the students:

::post-tests

If that sounds like BDD, it is. It is not Cucumber, and not because of any
objection to Cucumber. In the first editions the students had to bind each
step to its code with a regular expression, and they did not know regular
expressions, and they said so. Worse, they could not see the link between the
post and the code: the step was read at run time by something they had not
written, and it was magic to them. Compiling the post into a test file they
could open, with one method call per line and the line beside it as a
comment, took the magic out. The post had a body. So the change was not
away from BDD; it was towards being able to see it.

The post itself was doing a second job. To write one, a student has to explain
the feature to the player -- what they will see, what they should do, what
should happen -- and that puts them in the player's head. Written from there,
the post says nothing about functions, identifiers, tables or databases,
because the player has none of those; it says what the game does. The
implementation followed the post, not the other way round, and the low-level
reflex that first-year programmers arrive with had nowhere to go.

One rule, enforced in code: *the writer of a post cannot be the coder who
implements it.* Within a team, one student wrote the post and another built
it, so sooner or later the two had to sit down over a sentence that one of
them had thought was clear. That was the lesson, and no lecture gives it: what
you wrote is what the other person understood, and the only way to find out
the difference is to watch someone build from it. Then you learn to write the
next one better.

The compiler did its part: it read the steps and refused the vague ones.
Every post had to have at least one step with *should* in it, and to end on
one. A step could not say *given* and *should* at once. A step with *there is*,
*has* or *needs* in it had to say which it was, setup or assertion, or it was
sent back. Every refusal said what it had found, what it had expected, and what
to do about it.

That makes it a harness, in the sense the word has since taken for working
with a coding agent: it did not write the code, it made sure the specification
was one a machine could hold you to, and it told you plainly when it was not.
The same guidance would do an AI good today.

## The server answers once

\`\`\`flow
post[post.md\\ntitle · writer · steps] --> gen[yarn create-tests]
gen --> java[Post_Test.java\\nthe server's test]
gen --> js[Post_Test.spec.js\\nthe client's test]
java -->|mvn test| calls[apiCalls/post.json\\nevery request and answer,\\nsaved only when green]
calls -->|replayed, in order| js
\`\`\`

The server is implemented first. While its test runs, every request the test
makes and every answer it gets is recorded -- and saved only when the test
passes. The client's test for the same post then replays the recording: the
same steps, the same calls, in the same order, without a server running. The
client is tested against what the server actually said. Ask for something the
server was never asked and the test stops, with a diff of the two requests.

The error messages were written for people meeting this for the first time:

> Did you run the backend tests before the frontend tests?

From 2019 the posts were executed as tests, by an interpreter that read them
at run time. From 2022 they were compiled. The same idea, three generations
of it.

## The week is the unit

One small post at a time -- *better little, simple and clear*, the first day's
slide said, and then showed a post that tried to do too much, with the seven
questions it left unanswered. The grade was computed week by week and capped, so
a burst at the end could not stand in for cadence. Roles rotated every week, and
every student did both the server and the client of the same pull request.

## The exam is the same thing, alone

At the start of the term a team took a week over one feature. At the exam each
student had three, alone, in one sitting: the post first, then the code, with
the commit messages prescribed so that the order could be checked. In 2022
every student got a different pairing of scenarios -- ninety-four
permutations for forty-eight people -- and the repositories were harvested
every ten minutes throughout, ten times, so the grade could see when each
thing happened as well as whether it worked.

## From a post to production

\`\`\`flow
write[write the post] --> tests[yarn create-tests\\nwrites both tests, red]
tests --> fill[fill in the Context\\nuntil both are green]
fill --> pr[commit · push · pull request]
pr --> ci[GitHub Actions\\ncreate-tests · mvn test\\njest --coverage · build]
ci -->|every line covered| review[review · merge to main]
review -->|the week's release manager| deploy[deploy.sh\\nboth suites again, then push]
deploy --> heroku[Heroku]
\`\`\`

On every push and every pull request, the repository compiled the posts into
tests, ran the Java suite, ran the JavaScript suite with coverage, refused any
line left uncovered, and built both. The pipeline itself is ordinary; what it
runs is not. Until 2021 the week's release manager deployed to Heroku with a
script that would not push until both suites had passed. In 2022 there was no
release environment, and the first day's slide said so.

## Reading the repository

Grades did not come from a form. In 2019 and 2020 a dashboard over the GitHub
GraphQL API scored each student by role -- posts written, pull requests opened,
reviews given, merges made, server, client, coverage -- and showed each team
its own numbers. In 2022 the grader read the git history itself, and wrote one
page per student and one per team, week by week. It was written five times in
six years, from a GitHub client in 2017 to a reader of git history in 2022,
and the last one is the one I would keep.

The 2021 and 2022 templates are public:
[classroom--cities-game--2021](https://github.com/drpicox/classroom--cities-game--2021)
and
[classroom--cards-game--2022](https://github.com/drpicox/classroom--cards-game--2022).
`}],Fu="---";function AE(t){return(/^"(.*)"$/.exec(t)??/^'(.*)'$/.exec(t))?.[1]??t}function EE(t){const e=t.replace(/\r\n?/g,`
`).split(`
`);if(e[0]?.trim()!==Fu)return{fields:{},body:t.trim()};const n=e.indexOf(Fu,1);if(n<0)return{fields:{},body:t.trim()};const s={};for(const a of e.slice(1,n)){const o=a.indexOf(":");o<=0||(s[a.slice(0,o).trim()]=AE(a.slice(o+1).trim()))}return{fields:s,body:e.slice(n+1).join(`
`).trim()}}function OE(t){const n=t.replace(/\.md$/,"").replace(/(^|\/)index$/,"");return n===""?"/":`/${n}/`}function Bu(t){if(t==="/")return"/";const e=t.slice(0,-1);return e.slice(e.lastIndexOf("/")+1)}function IE(t){if(t==="/")return null;const e=t.slice(0,-1);return e.slice(0,e.lastIndexOf("/")+1)}function CE(t){const{fields:e,body:n}=EE(t.markdown),s=OE(t.file);return{file:t.file,route:s,parent:IE(s),name:Bu(s),title:e.title??Bu(s),summary:e.summary??"",order:Number(e.order??"100"),body:n,fields:e}}function NE(t){return t.endsWith("/")?t:`${t}/`}function Ru(t,e){return t.order-e.order||t.name.localeCompare(e.name)}class jE{byRoute;linked;constructor(e){const n=e.map(CE),s=n.filter(a=>!a.fields.link).sort(Ru);this.byRoute=new Map(s.map(a=>[a.route,a])),this.linked=new Map(n.flatMap(a=>{const o=this.byRoute.get(NE(a.fields.link??""));return!a.fields.link||!o?[]:[[a.route,{...o,parent:a.parent,name:a.name,order:a.order,link:a.route}]]}))}get links(){return[...this.linked.values()].map(e=>({from:e.link,to:e.route}))}get pages(){return[...this.byRoute.values()]}at(e){const n=this.linked.get(e);return this.byRoute.get(n?n.route:e)}childrenOf(e){return[...this.pages,...this.linked.values()].filter(n=>n.parent===e).sort(Ru)}trailTo(e){const n=this.at(e);return n?n.parent===null?[n]:[...this.trailTo(n.parent),n]:[]}}const Jt=new jE(ME),Ss="off",ps=t=>[...t.choices??["on"],Ss];function Di(t,e){return t.choices?t.choices.find(n=>e.isOn(`${t.name}=${n}`))??Ss:e.isOn(t.name)?"on":Ss}function LE(t,e,n){if(!t.choices)return e.set(t.name,n==="on");for(const s of t.choices)e.set(`${t.name}=${s}`,s===n)}const PE=t=>`${t.slice(0,-1).join(", ")} or ${t.at(-1)}`;function Du(t,e){if(t.length===0)return{text:"No flags to try just now."};const n=Math.max(...t.map(i=>i.name.length)),s=t.map(i=>ps(i).map(l=>l===Di(i,e)?`[${l}]`:` ${l} `).join("")),a=Math.max(...s.map(i=>i.length)),o=t.map((i,l)=>`${i.name.padEnd(n)}  ${s[l].padEnd(a)}  ${i.description}`),r=t.map(i=>{const l=ps(i).map(c=>c===Di(i,e)?`<strong aria-current="true">${S(c)}</strong>`:`<a href="#" data-run="flags ${i.name} ${c}" title="flags ${i.name} ${c}">${S(c)}</a>`).join(" ");return`<dt>${S(i.name)} <span class="switch">${l}</span></dt><dd>${S(i.description)}</dd>`});return{text:o.map(i=>i.trimEnd()).join(`
`),html:`<dl class="help flags">${r.join("")}</dl>`}}function FE(t,e){return{name:"flags",usage:"flags [name [on|off|a choice]]",description:"list the trials this site can be switched into, or switch one",run(n,[s,a]){if(s===void 0)return Du(t,e);const o=t.find(r=>r.name===s);return o?a!==void 0&&!ps(o).includes(a)?{text:`flags: ${s}: choose ${PE(ps(o))}`,error:!0}:(LE(o,e,a??(Di(o,e)===Ss?ps(o)[0]:Ss)),Du(t,e)):{text:`flags: ${s}: no such flag. Try flags`,error:!0}}}}function BE(t,e,n){return t.flatMap(s=>{if(s.trial===void 0||s.choices||e.chosen(s.name))return[];let a=e.drawn(s.name);return a===void 0&&(a=n()<s.trial,e.draw(s.name,a)),[{name:s.name,on:a}]})}function RE(t,e){const n=new URLSearchParams(e),s={};for(const{name:a,choices:o}of t){const r=n.get(a);if(r!==null){if(!o)(r==="on"||r==="off")&&(s[a]=r==="on");else if(r==="off"||o.includes(r))for(const i of o)s[`${a}=${i}`]=i===r}}return s}function DE(t){if(t.includes("--help"))return{help:!0};const e={};for(let n=0;n<t.length;n+=1){const s=t[n]??"";if(!s.startsWith("--"))return{error:`${s}: options are written --name value`};const a=s.indexOf("=");if(a>0){e[s.slice(2,a)]=s.slice(a+1);continue}const o=t[n+1];if(o===void 0)return{error:`${s} needs a value`};e[s.slice(2)]=o,n+=1}return{given:e}}const WE=t=>"choices"in t?t.choices.map(An).join("|"):"n",HE=t=>"choices"in t?An(t.initial):`${t.min} to ${t.max}, ${t.initial}`;function qE(t){const e=[t.name,...t.parameters.map(a=>`[--${a.name} ${WE(a)}]`)].join(" "),n=Math.max(...t.parameters.map(a=>a.name.length+2)),s=t.parameters.map(a=>`  ${`--${a.name}`.padEnd(n)}  ${a.description} (${HE(a)})`);return[e,`  ${t.summary}`,"",...s].join(`
`)}function zE(t){return{name:t.name,usage:`${t.name} [--help] [--option n]...`,description:t.summary,run(e,n){const s=DE(n);if("help"in s)return{text:qE(t)};const a="error"in s?s:Tl(t,s.given);if("error"in a)return{text:`${t.name}: ${a.error}`,error:!0};const o=t.run(a.values);return{text:o.text,html:`<div class="app program-out">${o.html}</div>`}}}}function GE(t){return[...t.flatMap(e=>e.commands??[]),...t.flatMap(e=>e.programs??[]).map(zE)]}const _E=40,UE=8;function YE(t){const e=new Map;for(const n of t.kinds.values())e.set(n.shelf,[...e.get(n.shelf)??[],`${n.name}(${n.inputs.map(s=>s.name).join(", ")})`]);return[...e].map(([n,s])=>`${n}: ${s.join(", ")}`).join(". ")}const Wu=t=>typeof t=="number"&&Number.isFinite(t)?Number(t.toPrecision(5)):t;async function JE(t,e,n){const{blueprint:s}=jn(t,e),a=new Map,o=i=>{if(!a.has(i))throw new wo(i);const l=a.get(i);if(l==null)throw new Error(`there is no ${i}`);return l};let r=bi(s,e,{read:o});for(let i=0;i<UE;i+=1){const l=[...new Set([...r.values()].flatMap(c=>c.state==="waiting"?[c.path]:[]))];if(l.length===0)break;await Promise.all(l.map(c=>n(c).then(h=>{a.set(c,h)},()=>{a.set(c,null)}))),r=bi(s,e,{read:o},r)}return{blueprint:s,evaluation:r}}function KE(t){return{name:"blueprint",description:`Runs a blueprint: a small dataflow program over this site's data — the Meteocat's weather stations, the Generalitat's NO2 measuring points, this site's own source code as a graph and its history, and its simulations — written as text, one node a line: \`name = kind "Title" input: value input: value\`. A value that names another node, or \`node.output\`, is a wire from it; other values are written as they are, quoted if they have spaces. Tables flow along most wires, so the steps, statistics and pictures work on every source alike. For example: \`heat = weather-months station: WU\` / \`air = no2-months station: 08015021\` / \`both = join left: heat right: air\` / \`season = season table: both by: month\` / \`correlation table: season x: tx y: no2\`. Answers with what each node said, the numbers it gave, and the tables it drew, and can show it to the reader on the blueprints page. The kinds: ${YE(t)}.`,inputSchema:{type:"object",properties:{text:{type:"string",description:"the blueprint, one node a line, as in the examples on /projects/blueprints/"}},required:["text"],additionalProperties:!1},readOnly:!0,shows:!0,async answer(e,{site:n,read:s}){const a=String(e.text??""),{problems:o}=jn(a,t);if(o.length>0)return{refused:o.map(u=>`line ${u.line}: ${u.message}`).join("; ")};const{blueprint:r,evaluation:i}=await JE(a,t,s);if(r.nodes.length===0)return{refused:"the blueprint has no nodes: write one a line, as `heat = weather-months station: WU`"};const l=(u,m)=>{const f=i.get(u),p=f?.state==="blocked"?r.nodes.find(g=>g.id===f.by):void 0;return Ts(f,m,p&&(p.title??t.kinds.get(p.kind)?.title??p.kind))},c=r.nodes.map(u=>{const m=t.kinds.get(u.kind),f=i.get(u.id),p=l(u.id,u.kind),g=f?.state==="done"?Object.fromEntries(Object.entries(f.outputs).filter(([,b])=>typeof b=="number").map(([b,v])=>[b,Wu(v)])):{},w=m?.role==="paint"&&f?.state==="done"?f.inputs.table:void 0;return{id:u.id,kind:u.kind,...u.title&&{title:u.title},[p.trouble?"problem":"said"]:p.said,...Object.keys(g).length>0&&{numbers:g},...w?.columns&&{table:{columns:w.columns.map(b=>b.unit?`${b.name} (${b.unit})`:b.name),rows:w.rows.slice(0,_E).map(b=>w.columns.map(v=>Wu(b[v.name]??null))),totalRows:w.rows.length}}}}),h=r.nodes.flatMap(u=>{const m=t.kinds.get(u.kind)?.role,f=l(u.id,u.kind);return m==="paint"||m==="statistic"||f.trouble?[`${u.title??u.id}: ${f.said}`]:[]}),d=yo(n,"blueprint")?.route;return{summary:h.join("; ")||"The blueprint ran; nothing in it paints or sums up.",data:{nodes:c},...d!==void 0&&{route:d},show:{app:"blueprint",values:{text:a}}}}}}function VE(t){const e=`${t.label}: ${t.description}`;return"choices"in t?{type:"string",enum:t.choices,default:t.initial,description:e}:{type:"number",minimum:t.min,maximum:t.max,default:t.initial,description:e}}function XE(t){return{type:"object",properties:Object.fromEntries(t.parameters.map(n=>[n.name,VE(n)])),required:[],additionalProperties:!1}}function ZE(t){return{name:t.name,description:`${t.summary}.`,inputSchema:XE(t),readOnly:!0,shows:!0,answer(e,{site:n}){const s=Tl(t,e);if("error"in s)return{refused:s.error};const{text:a,data:o}=t.run(s.values),r=yo(n,t.name)?.route;return{summary:a,data:o,...r!==void 0&&{route:r},show:{app:t.name,values:s.values}}}}}function QE(t){return[...t.flatMap(e=>e.programs??[]).map(ZE),...t.flatMap(e=>e.tools??[]),KE(Pp(t))]}function Hu(){const t=Qe.flatMap(v=>v.flags??[]),e=new KS;for(const[v,k]of Object.entries(RE(t,window.location.search)))e.set(v,k);const n=BE(t,e,Math.random),s=v=>`${v.name}-${v.on?"on":"off"}`;for(const v of n)ms(us("trial",s(v)));document.addEventListener("click",v=>{const k=v.target?.closest("main a[href]");if(!k||window.location.pathname!=="/"||n.length===0)return;const x=k.host===window.location.host?k.pathname:k.href;for(const T of n)ms(us(s(T),"open",x))},{capture:!0});const a=[...Cp,...GE(Qe),FE(t,e)],o=v=>e.isOn(v),r={...JS(Qe),blueprint:bE(Pp(Qe),o,()=>LA(Qe,o),()=>PA(Qe,o))},l=(v=>v.endsWith("/")?v:`${v}/`)(window.location.pathname),c=Jt.at(l);let h=du(r,{site:Jt}),d=yu(document),u=null;const m=JM(Jt,(v,k)=>{h(),h=du(r,{site:Jt}),d(),d=yu(document);for(const x of Qe)x.arrive?.(v);k||u?.moveTo(v.route)});if(u=xA(Jt,c?l:"/",{moveTo:v=>m(v,{keep:!0}),clearPage:()=>{h(),h=()=>{},d(),d=()=>{},document.querySelector("main")?.replaceChildren()},commands:a,heard:v=>ms(us("command",a.some(k=>k.name===v)?v:"unknown"))}),c)for(const v of Qe)v.arrive?.(c);const g={run:v=>{u?.run(v)}};for(const v of Qe)v.install?.(g,{site:Jt});const w=[...SE,...QE(Qe)],b=v=>fetch(v).then(k=>k.ok?k.text():Promise.reject(new Error(`${v}: ${k.status}`)));jA(VS(),{tools:w,site:Jt,origin:window.location.origin,read:b,goTo:v=>m(v),run:v=>u?.run(v)??[]})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Hu):Hu();
