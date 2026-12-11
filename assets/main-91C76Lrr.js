function Kg(t){const e=new Map,n=new Map;return t.changes.map(s=>{for(const a of s.removed)e.delete(a);for(const[a,o,i,r,l]of s.added)e.set(a,l?{id:a,path:o,lines:i,test:r,typesOnly:l}:{id:a,path:o,lines:i,test:r});for(const[a,o]of s.moved){const i=e.get(a);i&&e.set(a,{...i,path:o})}for(const[a,o]of s.resized){const i=e.get(a);i&&e.set(a,{...i,lines:o})}for(const[a,o]of s.retyped){const i=e.get(a);if(!i)continue;const{typesOnly:r,...l}=i;e.set(a,o?{...l,typesOnly:o}:l)}for(const[a,o]of s.unlinked)n.delete(`${a}>${o}`);for(const[a,o,i]of s.linked)n.set(`${a}>${o}`,i);return{modules:[...e.values()].sort((a,o)=>a.id-o.id),dependencies:[...n].map(([a,o])=>{const[i=0,r=0]=a.split(">").map(Number);return{from:i,to:r,typeOnly:o}}).sort((a,o)=>a.from-o.from||a.to-o.to)}})}function qm(t){const e=new Map,n=(s,a)=>{const o=e.get(s);o&&Object.assign(o,a)};return t.changes.forEach((s,a)=>{for(const[o,i,r,l,c=!1]of s.added)e.set(o,{id:o,path:i,lines:r,test:l,typesOnly:c,born:a,changed:[]});for(const[o,i]of s.moved)n(o,{path:i});for(const[o,i]of s.resized)n(o,{lines:i});for(const[o,i]of s.retyped)n(o,{typesOnly:i});for(const o of s.changed)e.get(o)?.changed.push(a);for(const o of s.removed)n(o,{went:a})}),[...e.values()].sort((s,a)=>s.id-a.id)}let si;function Es(t){if(si?.text===t)return si.read;const e=JSON.parse(t),n={history:e,snapshots:Kg(e),lives:qm(e)};return si={text:t,read:n},n}const Vg={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"};function A(t){return t.replace(/[&<>"]/g,e=>Vg[e]??e)}function wt(t){return t.includes("/")?t.split("/")[0]??t:"src"}function le(t){const e=t.split("/");return e.length<=2?t:`${e[0]}/${e[1]}`}const th=t=>[...t].map(([e,n])=>({box:e,files:n.size})).sort((e,n)=>n.files-e.files||e.box.localeCompare(n.box));function Fo(t,e){const n=new Map(t.modules.filter(c=>!c.test).map(c=>[c.id,le(c.path)])),s=[...n].filter(([,c])=>c===e).map(([c])=>c),a=new Map,o=new Map,i=new Set;for(const{from:c,to:h}of t.dependencies){const[d,u]=[n.get(c),n.get(h)];d===void 0||u===void 0||d===u||(u===e&&a.set(d,(a.get(d)??new Set).add(c)),d===e&&(i.add(c),o.set(u,(o.get(u)??new Set).add(c))))}const r=new Set([...a.values()].flatMap(c=>[...c])).size,l=i.size;return{box:e,files:s,neededBy:th(a),needing:[...i].sort((c,h)=>c-h),needs:th(o),ca:r,ce:l,instability:r+l>0?l/(r+l):null}}const Xg=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function Ze(t){const[,e=1,n=1]=t.date.slice(0,10).split("-").map(Number);return`${n} ${Xg[e-1]??""}`}function Bo(t,e=1/0){const n=new Map;for(const{at:s,distance:a,changed:o}of t){if(s>e)continue;const i=n.get(a)??{seen:0,changed:0};n.set(a,{seen:i.seen+1,changed:i.changed+(o?1:0)})}return[...n].map(([s,a])=>({distance:s,...a})).sort((s,a)=>(s.distance??1/0)-(a.distance??1/0))}const Zg=3,nh=t=>t===null?null:Math.min(t,Zg);function gl(t,e,n=1/0){const s=new Map;for(const{distance:i,seen:r,changed:l}of e){const c=nh(i),h=s.get(c)??{seen:0,changed:0};s.set(c,{seen:h.seen+r,changed:h.changed+l})}const a=new Map([...s].map(([i,{seen:r,changed:l}])=>[i,r>0?l/r:0])),o=new Map;for(const{at:i,id:r,distance:l,changed:c}of t){if(i>n)continue;const h=o.get(r)??{expected:0,actual:0};h.expected+=a.get(nh(l))??0,h.actual+=c?1:0,o.set(r,h)}return o}function wl(t,e,n=6,s=new Set){return new Map(t.map(a=>[a.id,a.changed.filter(o=>o<=e&&!s.has(o)).reduce((o,i)=>o+.5**((e-i)/n),0)]))}let ta;function cn(t,e){if(ta?.read===t&&ta.at===e)return ta.then;const n=Math.max(0,Math.min(e,t.history.commits.length-1))+1,s={commits:t.history.commits.slice(0,n),changes:t.history.changes.slice(0,n)},a=n===t.history.commits.length?t:{history:s,snapshots:t.snapshots.slice(0,n),lives:qm(s)};return ta={read:t,at:e,then:a},a}function Qg(t){const e=t.modules.filter(d=>!d.test).map(d=>d.id),n=new Map(e.map((d,u)=>[d,u])),s=e.length,a=Array.from({length:s},()=>new Set);for(const{from:d,to:u}of t.dependencies){const[m,f]=[n.get(d),n.get(u)];m===void 0||f===void 0||m===f||(a[m]?.add(f),a[f]?.add(m))}const o=a.map(d=>[...d]),i=new Float64Array(s),r=new Float64Array(s),l=new Int32Array(s),c=new Float64Array(s),h=new Int32Array(s);for(let d=0;d<s;d+=1){r.fill(0),l.fill(-1),c.fill(0),r[d]=1,l[d]=0;let[u,m]=[0,0];for(h[m++]=d;u<m;){const f=h[u++]??0;for(const p of o[f]??[])l[p]===-1&&(l[p]=(l[f]??0)+1,h[m++]=p),l[p]===(l[f]??0)+1&&(r[p]=(r[p]??0)+(r[f]??0))}for(let f=m-1;f>0;f-=1){const p=h[f]??0;for(const g of o[p]??[])l[g]===(l[p]??0)-1&&(c[g]=(c[g]??0)+(r[g]??0)/(r[p]??1)*(1+(c[p]??0)));i[p]=(i[p]??0)+(c[p]??0)}}return new Map(e.map((d,u)=>[d,(i[u]??0)/2]))}function Ft(t){const e=t.modules.filter(s=>!s.test).map(s=>s.id),n=new Map(e.map(s=>[s,new Map]));for(const{from:s,to:a}of t.dependencies){const[o,i]=[n.get(s),n.get(a)];!o||!i||s===a||(o.set(a,(o.get(a)??0)+1),i.set(s,(i.get(s)??0)+1))}return{ids:e,weights:n}}function ew(t){const{ids:e,weights:n}=Ft(t),s=new Map;let[a,o]=[0,0];for(const r of e){const l=[...n.get(r)?.keys()??[]],c=l.length*(l.length-1)/2;let h=0;l.forEach((d,u)=>{for(const m of l.slice(u+1))n.get(d)?.has(m)&&(h+=1)}),s.set(r,c>0?h/c:0),[a,o]=[a+h,o+c]}const i=[...s.values()];return{local:s,average:i.length>0?i.reduce((r,l)=>r+l,0)/i.length:0,transitivity:o>0?a/o:0}}function sh(t){const e=t.links.length,n=t.links.map((r,l)=>2*(t.inside[l]??0)+[...r.values()].reduce((c,h)=>c+h,0)),s=n.reduce((r,l)=>r+l,0),a=Array.from({length:e},(r,l)=>l),o=[...n];let i=!1;for(let r=!0;r&&s>0;){r=!1;for(let l=0;l<e;l+=1){const c=a[l]??l,h=new Map;for(const[p,g]of t.links[l]??[]){const w=a[p]??p;h.set(w,(h.get(w)??0)+g)}const d=n[l]??0;o[c]=(o[c]??0)-d;const u=p=>(h.get(p)??0)-(o[p]??0)*d/s;let m=c,f=u(c);for(const p of[...h.keys()].sort((g,w)=>g-w)){const g=u(p);g>f+1e-12&&([m,f]=[p,g])}o[m]=(o[m]??0)+d,a[l]=m,m!==c&&(r=i=!0)}}return i?a:null}function tw(t,e){const n=new Map,s=e.map(i=>(n.has(i)||n.set(i,n.size),n.get(i)??0)),a=Array.from({length:n.size},()=>new Map),o=Array.from({length:n.size},()=>0);return t.links.forEach((i,r)=>{const l=s[r]??0;o[l]=(o[l]??0)+(t.inside[r]??0);for(const[c,h]of i){const d=s[c]??0;l===d?o[l]=(o[l]??0)+h/2:a[l]?.set(d,(a[l]?.get(d)??0)+h)}}),{level:{links:a,inside:o},renamed:s}}function nw(t){const{ids:e,weights:n}=Ft(t),s=new Map(e.map((r,l)=>[r,l]));let a={links:e.map(r=>new Map([...n.get(r)??[]].map(([l,c])=>[s.get(l)??0,c]))),inside:e.map(()=>0)},o=e.map((r,l)=>l);for(let r=sh(a);r;r=sh(a)){const l=tw(a,r);o=o.map(c=>l.renamed[c]??c),a=l.level}const i=new Map;return new Map(e.map((r,l)=>{const c=o[l]??l;return i.has(c)||i.set(c,i.size),[r,i.get(c)??0]}))}function sw(t){const{ids:e,weights:n}=Ft(t),s=new Map(e.map(i=>[i,n.get(i)?.size??0])),a=new Map,o=new Set(e);for(let i=0;o.size>0;){const r=Math.min(...[...o].map(c=>s.get(c)??0));i=Math.max(i,r);const l=[...o].filter(c=>(s.get(c)??0)<=i);for(const c of l){o.delete(c),a.set(c,i);for(const h of n.get(c)?.keys()??[])o.has(h)&&s.set(h,(s.get(h)??0)-1)}}return new Map(e.map(i=>[i,a.get(i)??0]))}function yl(t,e){let n=0;const s=new Map,a=new Map,o=[],i=new Set,r=[],l=c=>{s.set(c,n),a.set(c,n),n+=1,o.push(c),i.add(c);for(const d of e(c))s.has(d)?i.has(d)&&a.set(c,Math.min(a.get(c)??0,s.get(d)??0)):(l(d),a.set(c,Math.min(a.get(c)??0,a.get(d)??0)));if(a.get(c)!==s.get(c))return;const h=[];for(let d=o.pop();d!==void 0&&(i.delete(d),h.push(d),d!==c);d=o.pop());r.push(h)};for(const c of t)s.has(c)||l(c);return r}function aw(t){const e=t.modules.filter(i=>!i.test).map(i=>i.id),n=new Set(e),s=new Map(e.map(i=>[i,[]]));for(const{from:i,to:r}of t.dependencies)n.has(i)&&n.has(r)&&i!==r&&s.get(i)?.push(r);const a=new Map,o=[];return yl(e,i=>s.get(i)??[]).forEach((i,r)=>{for(const c of i)a.set(c,r);const l=i.flatMap(c=>(s.get(c)??[]).map(h=>a.get(h))).filter(c=>c!==void 0&&c!==r);o[r]=l.length>0?1+Math.max(...l.map(c=>o[c]??0)):0}),new Map(e.map(i=>[i,o[a.get(i)??0]??0]))}function ow(t,e=.85){const n=t.modules.filter(r=>!r.test).map(r=>r.id),s=new Map(n.map((r,l)=>[r,l])),a=n.length,o=Array.from({length:a},()=>new Set);for(const{from:r,to:l}of t.dependencies){const[c,h]=[s.get(r),s.get(l)];c!==void 0&&h!==void 0&&c!==h&&o[c]?.add(h)}let i=new Float64Array(a).fill(a>0?1/a:0);for(let r=0;r<100;r+=1){const l=new Float64Array(a).fill((1-e)/Math.max(1,a));let c=0;o.forEach((d,u)=>{const m=i[u]??0;if(d.size===0)c+=m;else for(const f of d)l[f]=(l[f]??0)+e*m/d.size});for(let d=0;d<a;d+=1)l[d]=(l[d]??0)+e*c/a;const h=l.reduce((d,u,m)=>d+Math.abs(u-(i[m]??0)),0);if(i=l,h<1e-12)break}return new Map(n.map((r,l)=>[r,i[l]??0]))}function iw(t){const{ids:e,weights:n}=Ft(t),s=new Map(e.map((u,m)=>[u,m])),a=e.map(u=>[...n.get(u)?.keys()??[]].map(m=>s.get(m)??0)),o=new Int32Array(e.length),i=new Int32Array(e.length),r=new Map,l=[];for(const[u,m]of e.entries()){o.fill(-1),o[u]=0,i[0]=u;let[f,p,g]=[1,0,0];for(let w=0;w<f;w+=1){const b=i[w]??0,v=(o[b]??0)+1;for(const k of a[b]??[])(o[k]??0)>=0||(o[k]=v,i[f]=k,f+=1,p+=v,g=v)}l.push({reached:f,total:p,farthest:g}),r.set(m,p>0?(f-1)/p:0)}const c=Math.max(0,...l.map(({reached:u})=>u)),h=l.filter(({reached:u})=>u===c),d=h.length*(c-1);return{diameter:Math.max(0,...h.map(({farthest:u})=>u)),mean:d>0?h.reduce((u,{total:m})=>u+m,0)/d:0,closeness:r}}function bl(t){const e=new Set(t.modules.filter(a=>!a.test).map(a=>a.id)),n=new Map;for(const{from:a,to:o}of t.dependencies)e.has(a)&&e.has(o)&&n.set(o,[...n.get(o)??[],a]);const s=new Map;for(const a of e){const o=new Set([a]),i=[a];for(let r=i.pop();r!==void 0;r=i.pop())for(const l of n.get(r)??[])o.has(l)||(o.add(l),i.push(l));s.set(a,o.size-1)}return s}const dn=30;function rw(t,e,n){const s=new Set([t]);let a=[t];for(let o=1;a.length>0;o+=1){const i=[];for(const r of a)for(const l of e.get(r)??[])if(!s.has(l)){if(n.has(l))return o;s.add(l),i.push(l)}a=i}return null}function zm(t,e,n=dn){const s=[];return t.changes.forEach((a,o)=>{const i=e[o-1];if(!i||a.changed.length===0||a.changed.length>n)return;const r=new Set(i.modules.filter(d=>!d.test).map(d=>d.id)),l=new Set(a.removed),c=new Set(a.changed.filter(d=>r.has(d))),h=new Map;for(const{from:d,to:u}of i.dependencies)r.has(d)&&r.has(u)&&h.set(d,[...h.get(d)??[],u]);for(const d of r)l.has(d)||s.push({at:o,id:d,distance:rw(d,h,c),changed:c.has(d)})}),s}function ht(t){const e=new WeakMap;return n=>{if(e.has(n))return e.get(n);const s=t(n);return e.set(n,s),s}}const te={standings:ht(t=>zm(t.history,t.snapshots)),bridges:ht(t=>Qg(t)),reach:ht(t=>bl(t)),groups:ht(t=>nw(t)),pageRank:ht(t=>ow(t)),cores:ht(t=>sw(t)),heights:ht(t=>aw(t)),paths:ht(t=>iw(t)),clustering:ht(t=>ew(t))};function bt(t,e=dn){return new Set(t.changes.flatMap((n,s)=>n.changed.length>e?[s]:[]))}function Gm(t,e=dn,n=2){const s=new Map;for(const{changed:a}of t.changes){if(a.length>e)continue;const o=[...a].sort((i,r)=>i-r);o.forEach((i,r)=>{for(const l of o.slice(r+1).map(c=>`${i}:${c}`))s.set(l,(s.get(l)??0)+1)})}return[...s].filter(([,a])=>a>=n).map(([a,o])=>{const[i=0,r=0]=a.split(":").map(Number);return{a:i,b:r,together:o}}).sort((a,o)=>o.together-a.together||a.a-o.a||a.b-o.b)}function Os(t,e,n,s){const a=new Map;for(const[r,l]of t){const[c,h]=s==="needs"?[r,l]:[l,r];a.set(c,[...a.get(c)??[],h])}const o=new Map;let i=[e];for(let r=1;r<=n&&i.length>0;r+=1){const l=[];for(const c of i)for(const h of a.get(c)??[])h!==e&&!o.has(h)&&(o.set(h,r),l.push(h));i=l}return o}function _m(t,e,n){const s=Math.min(Os(t,e,1/0,"needs").get(n)??1/0,Os(t,n,1/0,"needs").get(e)??1/0);return s===1?"arrow":Number.isFinite(s)?"through":"none"}function Um(t,e,n=2){const s=new Set(e.modules.filter(o=>!o.test).map(o=>o.id)),a=e.dependencies.map(({from:o,to:i})=>[o,i]);return Gm(t,void 0,n).filter(({a:o,b:i})=>s.has(o)&&s.has(i)).map(({a:o,b:i,together:r})=>({a:o,b:i,together:r,joined:_m(a,o,i)}))}const lw=5;function hw(t,e,n){const s=cn(t,e),a=s.lives.find(d=>d.id===n),o=t.history.commits,i=bt(s.history),r=a?.born??0,l=te.standings(t),c=t.snapshots[e]??{modules:[],dependencies:[]},h=new Map(c.modules.map(d=>[d.id,d.path]));return{born:{at:r,commit:o[r]??{sha:"",date:"",subject:""}},changes:(a?.changed??[]).map(d=>({at:d,commit:o[d]??{sha:"",date:"",subject:""},sweep:i.has(d)})),heat:Math.min(1,wl(s.lives,e,void 0,i).get(n)??0),ground:gl(l,Bo(l,e),e).get(n)??null,partners:Um(s.history,c).flatMap(({a:d,b:u,together:m,joined:f})=>d===n||u===n?[{id:d===n?u:d,together:m,joined:f}]:[]).sort((d,u)=>u.together-d.together||d.id-u.id).slice(0,lw).map(d=>({...d,path:h.get(d.id)??""}))}}function cw(t){const{ids:e,weights:n}=Ft(t),s=new Map(e.map(h=>[h,n.get(h)?.size??0]));let[a,o,i,r]=[0,0,0,0];for(const h of e)for(const d of n.get(h)?.keys()??[]){if(d<h)continue;const[u,m]=[s.get(h)??0,s.get(d)??0];a+=1,o+=u*m,i+=(u+m)/2,r+=(u*u+m*m)/2}if(a===0)return 0;const l=i/a,c=r/a-l*l;return c>0?(o/a-l*l)/c:0}function dw(t){const{ids:e,weights:n}=Ft(t),s=new Set,a=[];for(const o of e){if(s.has(o))continue;const i=[o];s.add(o);for(let r=0;r<i.length;r+=1)for(const l of n.get(i[r]??o)?.keys()??[])s.has(l)||(s.add(l),i.push(l));a.push(i.sort((r,l)=>r-l))}return a.sort((o,i)=>i.length-o.length||(o[0]??0)-(i[0]??0))}function vl(t){const e=t.modules.filter(w=>!w.test).map(w=>w.id),n=new Set(e),s=new Map(e.map(w=>[w,new Set])),a=new Map(e.map(w=>[w,new Set]));for(const{from:w,to:b}of t.dependencies)!n.has(w)||!n.has(b)||w===b||(s.get(w)?.add(b),a.get(b)?.add(w));const o=e.length,i=[...s.values()].reduce((w,b)=>w+b.size,0),{weights:r}=Ft(t),l=[...r.values()].reduce((w,b)=>w+b.size,0)/2,c=o>0?2*l/o:0,h=dw(t),d=yl(e,w=>s.get(w)??[]).filter(w=>w.length>1),u=te.paths(t),m=te.clustering(t),f=o>1?c/(o-1):0,p=c>1?Math.log(o)/Math.log(c):0,g=f>0&&p>0&&u.mean>0?m.average/f/(u.mean/p):0;return{files:o,arrows:i,links:l,density:o>1?i/(o*(o-1)):0,meanDegree:c,parts:h.length,largestPart:h[0]?.length??0,circles:d.length,inCircles:d.reduce((w,b)=>w+b.length,0),diameter:u.diameter,meanPath:u.mean,clustering:m.average,transitivity:m.transitivity,assortativity:cw(t),deepestCore:Math.max(0,...te.cores(t).values()),tallest:Math.max(0,...te.heights(t).values()),sources:e.filter(w=>(a.get(w)?.size??0)===0).length,sinks:e.filter(w=>(s.get(w)?.size??0)===0).length,randomClustering:f,randomPath:p,smallWorld:g,neededBy:e.map(w=>a.get(w)?.size??0),needs:e.map(w=>s.get(w)?.size??0)}}function we(t,e){if(e===0)return"–";const n=t/e*100;return`${n>=10?Math.round(n):Math.round(n*10)/10}%`}function _(t,e,n=`${e}s`){return`${t} ${t===1?e:n}`}function uw(t,e){const n=new Map(t.modules.filter(f=>!f.test).map(f=>[f.id,f.path])),s=new Set(t.modules.filter(f=>f.test).map(f=>f.id)),a=t.dependencies.filter(({from:f,to:p})=>n.has(f)&&n.has(p)).map(({from:f,to:p})=>[f,p]),o=(f,p)=>Os(a,e,p,f).size,i=n.size-1,r=i*(i-1)/2,l=[...te.pageRank(t).values()],c=te.pageRank(t).get(e)??0,h=f=>Math.abs(f-c)<=1e-9*Math.max(f,c),d=te.groups(t),u=d.get(e),m=new Map;for(const[f,p]of d){if(p!==u)continue;const g=le(n.get(f)??"");m.set(g,(m.get(g)??0)+1)}return{needs:o("needs",1),neededBy:o("neededBy",1),reaches:o("neededBy",1/0),dependsOn:o("needs",1/0),bridge:r>0?(te.bridges(t).get(e)??0)/r:0,rank:{place:1+l.filter(f=>f>c&&!h(f)).length,of:l.length,share:c,tied:l.filter(h).length-1},links:new Set(a.flatMap(([f,p])=>f===p?[]:f===e?[p]:p===e?[f]:[])).size,closeness:te.paths(t).closeness.get(e)??0,core:te.cores(t).get(e)??0,height:te.heights(t).get(e)??0,clustering:te.clustering(t).local.get(e)??0,tests:new Set(t.dependencies.filter(({from:f,to:p})=>p===e&&s.has(f)).map(({from:f})=>f)).size,group:{files:[...m.values()].reduce((f,p)=>f+p,0),boxes:[...m].sort((f,p)=>p[1]-f[1]||f[0].localeCompare(p[0]))}}}const O=t=>t.toFixed(1),ah=300,Jn=12,oh=3;function Ym(t,e,n=e){const s=i=>O(oh+i/Math.max(1,n-1)*(ah-oh*2)),a=t.went??e-1,o=t.changed.map(i=>`<line class="change" x1="${s(i)}" x2="${s(i)}" y1="1.5" y2="${Jn-1.5}"/>`).join("");return`<svg class="life" viewBox="0 0 ${ah} ${Jn}" role="img" aria-label="written at commit ${t.born+1}, changed at ${t.changed.length} commits after"><line class="lived" x1="${s(t.born)}" x2="${s(a)}" y1="${Jn/2}" y2="${Jn/2}"/>${o}<circle class="written" cx="${s(t.born)}" cy="${Jn/2}" r="2.4"/></svg>`}const mw="https://github.com/drpicox/david-rodenas.com";function Jm(t,e,n="file"){const s=n==="box"&&!/\.[a-z]+$/.test(e);return`${mw}/${s?"tree":"blob"}/${t}/src/${e}`}function Ro(t,e,n=new Set){const s=t.modules.filter(c=>!c.test),a=new Map(s.map(c=>[c.id,le(c.path)])),o=new Map(e.map(c=>[c.id,c.changed.filter(h=>!n.has(h)).length])),i=new Map,r=new Map;for(const{from:c,to:h}of t.dependencies){const[d,u]=[a.get(c),a.get(h)];d===void 0||u===void 0||d===u||(r.set(d,(r.get(d)??new Set).add(c)),i.set(u,(i.get(u)??new Set).add(c)))}return[...new Set(a.values())].sort((c,h)=>c.localeCompare(h)).map(c=>{const h=s.filter(m=>a.get(m.id)===c),[d,u]=[i.get(c)?.size??0,r.get(c)?.size??0];return{box:c,files:h.length,neededBy:d,needs:u,instability:d+u>0?u/(d+u):null,abstractness:h.filter(m=>m.typesOnly).length/h.length,changes:h.reduce((m,f)=>m+(o.get(f.id)??0),0)}})}const kl={modules:[],dependencies:[]},Is=3,st=t=>t.toFixed(2).replace("-","−"),Km=t=>t.split("/").pop()??t,fw=t=>`${t}${t%100>=11&&t%100<=13?"th":["th","st","nd","rd"][t%10]??"th"}`,ee=(t,e)=>`<dt>${t}</dt><dd>${e}</dd>`,fo=t=>`<span class="details-by">${t}</span>`,Vm=(t,e,n,s=`${n}s`)=>`${t.join(", ")}${e>0?` and ${e} more ${e===1?n:s}`:""}`,Xm=(t,e)=>`<a href="${A(t)}" target="_blank" rel="noopener noreferrer">${e}</a>`,$l=t=>`<button type="button" data-file="${A(t)}">${A(Km(t))}</button>`,po=(t,e=t)=>`<button type="button" data-box="${A(t)}">${A(e)}</button>`,go='<button type="button" class="details-back" data-back>← the whole network</button>',ih=t=>Vm(t.slice(0,Is).map(({box:e,files:n})=>`${po(e)} ${n}`),t.length-Is,"box","boxes");function pw(t){const e=vl(t),n=new Map(t.modules.filter(h=>!h.test).map(h=>[h.id,h.path])),s=h=>[...h].filter(([d,u])=>n.has(d)&&u>0).sort((d,u)=>u[1]-d[1]||d[0]-u[0]).slice(0,Is).map(([d])=>$l(n.get(d)??"")).join(", ")||"none",a=Math.abs(e.assortativity),o=a<.05?"files with many links lean neither way":`files with many links lean to files with ${e.assortativity<0?"few":"many"}${a<.2?", a little":""}`,i=[...te.cores(t).values()].filter(h=>h===e.deepestCore).length,r=e.randomPath>0&&e.meanPath>0,[l,c]=[e.clustering/(e.randomClustering||1),e.meanPath/(e.randomPath||1)];return'<h3>The network</h3><p class="details-hint">Click a file or a box for its details, and a way to its code.</p><dl>'+ee("files",`${e.files}, joined by ${_(e.arrows,"arrow")}: ${we(e.density,1)} of those there could be`)+ee("links",`${st(e.meanDegree)} a file, on average, the arrows read either way`)+ee("parts",e.parts===1?"one: every file is joined to every other, some way":`${e.parts}; the largest holds ${_(e.largestPart,"file")}`)+ee("circles",e.circles===0?"none: no files need each other round in a circle":`${e.circles}, holding ${_(e.inCircles,"file")}`)+ee("apart",e.meanPath>0?`${st(e.meanPath)} arrows between two files${e.parts>1?" of the largest part":""}, on average, and ${e.diameter} at most${r?`; ${st(e.randomPath)} in a random network as big`:""}`:"no two files joined yet")+ee("clustering",`${st(e.clustering)}: of the pairs of files joined to a file, the share joined to each other too, on average over the files${r?`; ${e.randomClustering.toPrecision(2)} in a random network as big`:""}`)+ee("small-world-ness",r?`${e.smallWorld.toFixed(1)}: ${Math.round(l)} times as clustered as chance, with ways ${c.toFixed(1)} times as long${e.smallWorld>1?": a small world":""}`:"none yet: too few links to set against chance")+ee("assortativity",`${st(e.assortativity)}: ${o}`)+ee("deepest core",`${e.deepestCore}, ${_(i,"file")}: what is left when every file with fewer links than that is taken away, again and again`)+ee("tallest stack",`${_(e.tallest,"arrow")}: the longest chain of what needs what`)+ee("needed by none",_(e.sources,"file"))+ee("needing none",_(e.sinks,"file"))+"</dl><h4>The files it hinges on</h4><dl>"+ee("most needed",`${s(te.pageRank(t))} ${fo("by PageRank")}`)+ee("most between",s(te.bridges(t)))+ee("reaching furthest",s(te.reach(t)))+"</dl>"}function gw(t,e,n){const s=uw(t,e),a=Fo(t,le(n)),o=Math.max(0,...te.cores(t).values()),{boxes:i,files:r}=s.group;return"<h4>In the network</h4><dl>"+ee("needs",`${s.needs} directly, ${s.dependsOn} near or far`)+ee("needed by",`${s.neededBy} directly; a change to it could reach ${_(s.reaches,"file")}`)+ee("between",s.bridge===0?"on none of the shortest ways between two others":`on ${s.bridge<.001?"under 0.1%":we(s.bridge,1)} of the shortest ways between two others`)+ee("PageRank",`${s.rank.tied>0?"joint ":""}${fw(s.rank.place)} of ${s.rank.of}${s.rank.tied>0?`, with ${_(s.rank.tied,"other")}`:""}`)+ee("apart",s.closeness>0?`${st(1/s.closeness)} arrows from the rest of its part, on average`:"joined to nothing")+ee("core",s.core===o?`${s.core}, the deepest there is`:`${s.core}; the deepest is ${o}`)+ee("stack under it",_(s.height,"arrow"))+ee("clustering",s.links<2?"none: fewer than two files joined to it":`${st(s.clustering)}: of the pairs of files joined to it, the share joined to each other too`)+ee("its group",`${_(r,"file")}: ${Vm(i.slice(0,Is).map(([l,c])=>`${po(l,Km(l))} ${c}`),i.length-Is,"box","boxes")}`)+ee("its box",`${po(a.box)}: Ca ${a.ca}, Ce ${a.ce}, I ${a.instability===null?"none":st(a.instability)}`)+ee("tests",s.tests===0?"no test imports it":`${_(s.tests,"test")} ${s.tests===1?"imports":"import"} it`)+"</dl>"}function ww(t,e,n,s){const a=t.snapshots[e]??kl,o=a.modules.find(g=>g.path===n),i=t.history.commits[e];if(!o||!i)return`${go}<p class="details-hint"><code>${A(n)}</code> is not there at this commit.</p>`;const r=hw(t,e,o.id),l=cn(t,e),c=l.lives.find(g=>g.id===o.id),h=s?.sha===i.sha?s.lines[n]:void 0,d=r.changes.filter(g=>g.sweep).length,u=r.changes.at(-1),m=r.partners.map(({path:g,together:w,joined:b})=>`${$l(g)} ${w}×${b==="none"?` ${fo("no arrow")}`:""}`),f=[...r.changes].reverse().map(({commit:g,sweep:w})=>`<li>${Ze(g)} · ${A(g.subject)}${w?` ${fo("a sweep")}`:""}</li>`).join(""),p=a.dependencies.filter(({from:g})=>g===o.id).length;return`${go}<h3 class="details-name"><code>${A(n)}</code></h3><p class="details-where">${o.test?"a test":po(le(n))} · ${_(o.lines,"line")}${h===void 0?"":` · tests run ${Math.round(h)}% of it`} · ${Xm(Jm(i.sha,n),"its code")}</p>`+(o.test?`<p class="details-hint">A test, which imports ${_(p,"file")}: the network is what ships, and a test stands outside it.</p>`:gw(a,o.id,n))+"<h4>In the history</h4><dl>"+ee("written",`${Ze(r.born.commit)}, commit ${r.born.at+1}: ${A(r.born.commit.subject)}`)+ee("changed",`${r.changes.length===0?"not since":_(r.changes.length,"time")}${d>0?`, ${d} of them in a sweep`:""}${c?Ym(c,l.history.commits.length,t.history.commits.length):""}`)+(u?ee("last changed",`${Ze(u.commit)}, ${u.at===e?"at the commit shown":`${_(e-u.at,"commit")} back`}`):"")+(r.ground?ee("its ground",`would lead one to expect ${r.ground.expected.toFixed(1)} changes; it had ${r.ground.actual}${d>0?", the sweeps left out":""}`):"")+(o.test?"":ee("changed with",m.length>0?m.join(", "):"no file twice"))+"</dl>"+(f?`<details class="details-commits"><summary>the ${_(r.changes.length,"commit")} that changed it</summary><ol reversed>${f}</ol></details>`:"")}function yw(t,e,n){const s=t.snapshots[e]??kl,a=t.history.commits[e],o=Fo(s,n);if(!a||o.files.length===0)return`${go}<p class="details-hint"><code>${A(n)}</code> is not there at this commit.</p>`;const i=cn(t,e),r=bt(i.history),l=Ro(s,i.lives,r).find(v=>v.box===n),{ca:c,ce:h,instability:d}=o,u=l?.abstractness??0,m=new Map(s.modules.map(v=>[v.id,v.path])),f=new Map(i.lives.map(v=>[v.id,v.changed.filter(k=>!r.has(k)).length])),p=[...o.files].sort((v,k)=>(f.get(k)??0)-(f.get(v)??0)||(m.get(v)??"").localeCompare(m.get(k)??"")),g=wt(n)==="platform"?"a box of the frame":wt(n)==="features"?"a feature":"the top of the source",w=/\.[a-z]+$/.test(n),b=d===null?null:Math.abs(u+d-1);return`${go}<h3 class="details-name"><code>${A(n)}</code></h3><p class="details-where">${g} · ${_(o.files.length,"file")} · ${Xm(Jm(a.sha,n,"box"),w?"its code":"its folder")}</p><h4>As Robert C. Martin measures it</h4><dl>`+ee("Ca",`${c}: files elsewhere that need it${o.neededBy.length>0?`, in ${ih(o.neededBy)}`:""}`)+ee("Ce",`${h}: its files that need elsewhere${o.needs.length>0?`, needing ${ih(o.needs)}`:""}`)+ee("instability",d===null?"none: it neither needs nor is needed":`I = Ce / (Ca + Ce) = ${h} / (${c} + ${h}) = ${Math.round(d*100)/100}`)+ee("abstractness",`A = ${st(u)}, the share of its files of nothing but types`)+(b===null?"":ee("distance",`D = |A + I − 1| = ${st(b)}${u+(d??0)<.5?": in the zone of pain":""}`))+"</dl><h4>In the history</h4><dl>"+ee("changes",`${l?.changes??0} to its files, ${((l?.changes??0)/o.files.length).toFixed(1)} a file, the sweeps left out`)+'</dl><h4>Its files, the most changed first</h4><ol class="details-files">'+p.map(v=>`<li>${$l(m.get(v)??"")} ${fo(_(f.get(v)??0,"change"))}</li>`).join("")+"</ol>"}function Zm(t,e,n,s){return n&&"file"in n?ww(t,e,n.file,s):n&&"box"in n?yw(t,e,n.box):pw(t.snapshots[e]??kl)}function Qm(t){const e=new Map;for(const{from:n,to:s}of t.dependencies){const[a,o]=[le(n),le(s)];a!==o&&(e.has(a)||e.set(a,new Set),e.has(o)||e.set(o,new Set),e.get(a)?.add(o))}return yl([...e.keys()],n=>e.get(n)??[]).filter(n=>n.length>1).map(n=>n.sort()).sort((n,s)=>(n[0]??"").localeCompare(s[0]??""))}function Ds(t,e=!1){const n=new Map(t.modules.filter(a=>e||!a.test).map(a=>[a.id,le(a.path)])),s=new Map;for(const{from:a,to:o,typeOnly:i}of t.dependencies){const[r,l]=[n.get(a),n.get(o)];if(r===void 0||l===void 0||r===l)continue;const c=s.get(`${r}>${l}`)??{from:r,to:l,count:0,typeOnly:!0};s.set(`${r}>${l}`,{...c,count:c.count+1,typeOnly:c.typeOnly&&i})}return[...s.values()].sort((a,o)=>a.from.localeCompare(o.from)||a.to.localeCompare(o.to))}const gn=12,ai=6,ef=14,wo=14,oi=12,bw=14,rh=40,Kn=10,vw=16,kw=t=>Math.min(6,2.2+Math.sqrt(t)/4),tf=t=>t.split("/").pop()?.replace(/\.ts$/,"")??t;function lh(t,e){const n=new Map,s=a=>{const o=n.get(a);if(o!==void 0)return o;n.set(a,0);const i=Math.max(-1,...[...e.get(a)??[]].map(s))+1;return n.set(a,i),i};for(const a of t)s(a);return n}function $w(t,e,n){const s=new Map(t.map(u=>[u,u]));for(const u of n)for(const m of u)s.set(m,u[0]??m);const a=u=>s.get(u)??u,o=new Map,i=new Map;for(const{from:u,to:m}of e){const[f,p]=[wt(u),wt(m)];f!==p?o.set(f,(o.get(f)??new Set).add(p)):a(u)!==a(m)&&i.set(a(u),(i.get(a(u))??new Set).add(a(m)))}const r=[...new Set(t.map(wt))],l=lh(r,o);r.sort((u,m)=>(l.get(m)??0)-(l.get(u)??0)||u.localeCompare(m));const c=lh([...new Set(t.map(a))],i),h=r.flatMap(u=>{const m=t.filter(p=>wt(p)===u);return[...new Set(m.map(p=>c.get(a(p))??0))].sort((p,g)=>g-p).map(p=>({band:u,boxes:m.filter(g=>(c.get(a(g))??0)===p).sort()}))}),d=new Map;for(const u of h){const m=f=>{const p=e.filter(g=>g.to===f&&d.has(g.from)).map(g=>d.get(g.from)??.5);return p.length?p.reduce((g,w)=>g+w,0)/p.length:.5};u.boxes.sort((f,p)=>m(f)-m(p)||f.localeCompare(p)),u.boxes.forEach((f,p)=>d.set(f,p/Math.max(1,u.boxes.length-1)))}return h}function ii(t,e){const n=Math.max(1,Math.ceil(Math.sqrt(e*2.2))),s=n*wo;return{columns:n,inner:s,width:Math.max(s+ai*2,tf(t).length*6+ai*2),height:ef+Math.ceil(e/n)*wo+ai}}function xw(t,e){const n=a=>{const o=e.get(a);return o?o.x+o.width/2:0},s=(a,o,i)=>a?a.x+a.width*(o+1)/(i+1):0;return t.map(a=>{const[o,i]=[e.get(a.from),e.get(a.to)],r=t.filter(c=>c.from===a.from).sort((c,h)=>n(c.to)-n(h.to)),l=t.filter(c=>c.to===a.to).sort((c,h)=>n(c.from)-n(h.from));return{...a,x1:s(o,r.indexOf(a),r.length),y1:o?o.y+o.height:0,x2:s(i,l.indexOf(a),l.length),y2:i?i.y:0}})}function Do(t,{tests:e=!1,width:n=1100}={}){const s=t.modules.filter(f=>e||!f.test),a=new Map(s.map(f=>[f.id,f])),o=new Map;for(const f of[...s].sort((p,g)=>p.path.localeCompare(g.path))){const p=le(f.path);o.set(p,[...o.get(p)??[],f])}const i=Ds(t,e),r=Qm({dependencies:t.dependencies.flatMap(({from:f,to:p,typeOnly:g})=>{const[w,b]=[a.get(f),a.get(p)];return w&&b?[{from:w.path,to:b.path,typeOnly:g}]:[]})}),l=new Set(r.flat()),c=$w([...o.keys()],i,r),h=[],d=new Map,u=[];let m=gn;return c.forEach((f,p)=>{const g=p===0||c[p-1]?.band!==f.band,w=c[p+1]?.band!==f.band;g&&(h.push({name:f.band,x:gn,y:m,width:n-gn*2,height:0}),m+=vw+Kn);const b=n-(gn+Kn)*2,v=[[]];let k=0;for(const T of f.boxes){const $=ii(T,o.get(T)?.length??0).width;k>0&&k+$>b&&(v.push([]),k=0),v[v.length-1]?.push(T),k+=$+oi}let x=0;if(v.forEach((T,$)=>{$>0&&(m+=x+bw);const M=T.map(N=>ii(N,o.get(N)?.length??0)),I=M.reduce((N,C)=>N+C.width,0)+oi*(T.length-1);let j=gn+Kn+(b-I)/2;x=0,T.forEach((N,C)=>{const B=M[C]??ii(N,0);d.set(N,{name:N,label:tf(N),x:j,y:m,width:B.width,height:B.height,rank:c.length-p,cyclic:l.has(N)});const G=j+(B.width-B.inner)/2;(o.get(N)??[]).forEach((S,P)=>{const[q,H]=[P%B.columns,Math.floor(P/B.columns)];u.push({id:S.id,path:S.path,box:N,x:G+(q+.5)*wo,y:m+ef+(H+.5)*wo,radius:kw(S.lines),test:S.test,typesOnly:S.typesOnly??!1})}),j+=B.width+oi,x=Math.max(x,B.height)})}),m+=x,w){const T=h[h.length-1];T&&(h[h.length-1]={...T,height:m+Kn-T.y}),m+=Kn}m+=rh}),{width:n,height:m-rh+gn,bands:h,boxes:[...d.values()],balls:u,links:xw(i,d)}}function Sw(t,e=!1){const n=t.modules.filter(a=>!e||!a.test),s=new Map(n.map(a=>[a.id,a.path]));return{modules:n.map(({path:a,lines:o,test:i,typesOnly:r=!1})=>({path:a,lines:o,test:i,typesOnly:r})),dependencies:t.dependencies.flatMap(({from:a,to:o,typeOnly:i})=>{const[r,l]=[s.get(a),s.get(o)];return r!==void 0&&l!==void 0?[{from:r,to:l,typeOnly:i}]:[]})}}function xl(t){const e=new Set(t.modules.filter(n=>n.test).map(n=>n.id));return new Set(t.dependencies.filter(n=>e.has(n.from)&&!e.has(n.to)).map(n=>n.to))}function Cs(t){const e=Sw(t,!0),n=new Set(t.modules.filter(a=>!a.test&&!a.typesOnly).map(a=>a.id)),s=e.dependencies.filter(a=>le(a.from)!==le(a.to));return{files:e.modules.length,tests:t.modules.length-e.modules.length,lines:e.modules.reduce((a,o)=>a+o.lines,0),boxes:new Set(e.modules.map(a=>le(a.path))).size,arrows:e.dependencies.length,crossing:s.length,typeOnly:e.dependencies.filter(a=>a.typeOnly).length,inCycles:Qm(e).flat().length,testable:n.size,tested:[...xl(t)].filter(a=>n.has(a)).length}}const Tw=new Intl.DateTimeFormat("en-GB",{day:"numeric",month:"long",year:"numeric",timeZone:"Europe/Madrid"});function nf(t,e){const n=[`${_(e.files,"file")} in ${_(e.boxes,"box","boxes")}, ${_(e.tests,"test")}`,`${_(e.crossing,"arrow")} between boxes, ${e.typeOnly} of all ${e.arrows} onto a type`,`a test reaches ${e.tested} of the ${e.testable} files with something to test`,e.inCycles?`${_(e.inCycles,"box","boxes")} in a circle`:"no boxes in a circle"].join(" · "),s=A(t.sha);return`<a href="https://github.com/drpicox/david-rodenas.com/commit/${s}" target="_blank" rel="noopener noreferrer"><code>${s}</code></a> ${Tw.format(new Date(t.date))} — ${A(t.subject)}<br><span class="measured">${n}</span>`}const ue=t=>Math.round(t*10)/10;function Mw({x1:t,y1:e,x2:n,y2:s}){const a=Math.max(18,(s-e)/2);return`M${ue(t)} ${ue(e)} C${ue(t)} ${ue(e+a)} ${ue(n)} ${ue(s-a)} ${ue(n)} ${ue(s)}`}function sf(t,e={}){const n=t.bands.map(r=>`<g class="band" data-band="${A(r.name)}"><rect x="${ue(r.x)}" y="${ue(r.y)}" width="${ue(r.width)}" height="${ue(r.height)}" rx="6"/><text x="${ue(r.x+8)}" y="${ue(r.y+12)}">${A(r.name)}</text></g>`).join(""),s=t.links.map(r=>{const l=ue(Math.min(4,.8+Math.log2(r.count)*.7));return`<path class="link${r.typeOnly?" type-only":""}" stroke-width="${l}" d="${Mw(r)}" marker-end="url(#arrowhead)"><title>${A(`${r.from} → ${r.to}: ${r.count}`)}</title></path>`}).join(""),a=t.boxes.map(r=>`<g class="box${r.cyclic?" cyclic":""}" data-box="${A(r.name)}"><rect x="${ue(r.x)}" y="${ue(r.y)}" width="${ue(r.width)}" height="${ue(r.height)}" rx="4"/><text x="${ue(r.x+6)}" y="${ue(r.y+10)}">${A(r.label)}</text></g>`).join(""),o=t.balls.map(r=>{const l=e.classes?.get(r.id),c=e.fills?.get(r.id);return`<circle class="ball${r.test?" test":""}${l?` ${A(l)}`:""}" cx="${ue(r.x)}" cy="${ue(r.y)}" r="${ue(e.radii?.get(r.id)??r.radius)}"${c?` style="fill: ${A(c)}"`:""}><title>${A(r.path)}</title></circle>`}).join(""),i=`${t.boxes.length} boxes, ${t.balls.length} files, ${t.links.length} arrows between boxes`;return`<svg class="architecture" viewBox="0 0 ${t.width} ${ue(t.height)}" role="img" aria-label="${i}"><defs><marker id="arrowhead" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z"/></marker></defs><g class="bands">${n}</g><g class="links">${s}</g><g class="boxes">${a}</g><g class="balls">${o}</g></svg>`}const ri=600,Vn=60,qt=4;function af(t,e){const n=r=>qt+r/Math.max(1,t.length-1)*(ri-qt*2),s=(r,l)=>{const c=Math.max(1,...t.map(r)),h=t.map((d,u)=>`${n(u).toFixed(1)},${(Vn-qt-r(d)/c*(Vn-qt*2)).toFixed(1)}`).join(" ");return`<polyline class="${l}" points="${h}"/>`},a=(ri-qt*2)/Math.max(1,t.length-1),o=t.map((r,l)=>r.inCycles?`<rect class="cycle" x="${(n(l)-a/2).toFixed(1)}" y="0" width="${a.toFixed(1)}" height="${Vn}"/>`:"").join(""),i=n(e).toFixed(1);return`<svg class="sparks" viewBox="0 0 ${ri} ${Vn}" role="img" aria-label="Files and arrows between boxes, commit by commit">${o}${s(r=>r.files,"files")}${s(r=>r.crossing,"crossing")}<line class="now" x1="${i}" x2="${i}" y1="0" y2="${Vn}"/><text x="${qt}" y="11" class="files">files</text><text x="${qt+34}" y="11" class="crossing">arrows between boxes</text></svg>`}function Aw(t,e){const[n,s]=[t.snapshots[e],t.history.commits[e]];return!n||!s?"":`<figure class="architecture-figure"><div class="architecture-stage"><div class="architecture-view">${sf(Do(n))}</div><aside class="architecture-details" aria-label="Details">${Zm(t,e,null,null)}</aside></div><figcaption>${nf(s,Cs(n))}</figcaption>${af(t.snapshots.map(Cs),e)}</figure>`}const of=t=>{const e=Es(t("/data/architecture.json"));return Aw(e,e.history.commits.length-1)};function Sl(t,e){const n=new Map(e.map(s=>[s.box,s.instability]));return t.flatMap(({from:s,to:a,count:o})=>{const[i,r]=[n.get(s),n.get(a)];return i!=null&&r!==void 0&&r!==null&&r>i?[{from:s,to:a,count:o,rise:r-i}]:[]}).sort((s,a)=>a.rise-s.rise||a.count-s.count||s.from.localeCompare(a.from))}function Ew(t,e,n=dn){return Bo(zm(t,e,n))}function rf(t){const e=[...bl(t).values()];return e.length>0?e.reduce((n,s)=>n+s+1,0)/e.length**2:0}function Ow(t){const e=new Map(t.ratchets??[]);let n=null;return t.changes.map((s,a)=>(n=e.get(a)??n,n))}function Ns(t){return A(t).replaceAll("/","/<wbr>")}const Iw=8;function Cw(t,e){const n=t.modules.filter(m=>!m.test),s=new Map(n.map(m=>[m.id,m.path])),a=m=>f=>new Set(t.dependencies.filter(p=>p[m]===f&&s.has(m==="from"?p.to:p.from)).map(p=>m==="from"?p.to:p.from)).size,[o,i]=[a("from"),a("to")],r=n.length-1,l=r*(r-1)/2,c=[...e].filter(([m,f])=>f>0&&s.has(m)).sort((m,f)=>f[1]-m[1]).slice(0,Iw),h=c.map(([m,f])=>`<tr><td><code>${Ns(s.get(m)??"")}</code></td><td>${we(f,l)}</td><td>${o(m)}</td><td>${i(m)}</td></tr>`).join(""),[d]=c,u=d?`${s.get(d[0])} stands on ${we(d[1],l)} of the shortest ways between two other files that ship, the arrows read either way; where several ways are as short, each counts for its share.`:"No file stands between two others: nothing needs anything.";return`<figure class="changes-figure"><table class="bridges"><thead><tr><th>file</th><th>of the ways between two others</th><th>needs</th><th>needed by</th></tr></thead><tbody>${h}</tbody></table><figcaption>${A(u)}</figcaption></figure>`}const hh=640,na=180,ch=26,li=14,Nw=150,jw=4,dh=t=>t.reduce((e,n)=>({seen:e.seen+n.seen,changed:e.changed+n.changed}),{seen:0,changed:0});function Lw(t,e){const n=f=>dh(t.filter(p=>p.distance===f)),s=[["a file it needs changed",n(1)],["two arrows down",n(2)],["three",n(3)],["four or more",dh(t.filter(f=>f.distance!==null&&f.distance>=jw))],["nothing it needs changed",n(null)]],a=({seen:f,changed:p})=>f>0?p/f:0,o=Math.max(1e-4,...s.map(([,f])=>a(f))),i=hh-na-Nw,r=s.map(([f,p],g)=>{const w=8+g*ch,b=Math.max(1,a(p)/o*i);return`<text class="label" x="${na-8}" y="${O(w+li-3)}" text-anchor="end">${f}</text><rect class="bar${g===s.length-1?" none":""}" x="${na}" y="${O(w)}" width="${O(b)}" height="${li}" rx="2"/><text class="value" x="${O(na+b+6)}" y="${O(w+li-3)}">${we(p.changed,p.seen)} · ${p.changed} of ${p.seen}</text>`}).join(""),l=8+s.length*ch,c=`<svg class="cascade" viewBox="0 0 ${hh} ${l}" role="img" aria-label="The share of files that changed with a change below them, by how far below it was">${r}</svg>`,[h,d,,,u]=s.map(([,f])=>we(f.changed,f.seen)),m=`In theory, a change to one file can reach ${we(e,1)} of the source, on average: itself, what needs it, and what needs that, as far as the arrows go. In the history, of the times something a file needs changed, the file changed too in ${h}; when the nearest change was two arrows down, in ${d}; when nothing it needs changed, in ${u}.`;return`<figure class="changes-figure">${c}<figcaption>${m}</figcaption></figure>`}function lf(t){return t.went===void 0?le(t.path):null}function Pw(t,e){const n=new Map,s=(o,i,r,l)=>{const[,c,h]=o.cells.get(i)??[i,0,0];o.cells.set(i,[i,c+r,h+l])};for(const o of t){if(o.test)continue;const i=lf(o),r=n.get(i)??{born:o.born,cells:new Map};r.born=Math.min(r.born,o.born),n.set(i,r),s(r,o.born,0,1);for(const l of o.changed)s(r,l,1,0)}const a=o=>o===null?1/0:e.includes(o)?e.indexOf(o):e.length;return[...n].map(([o,{born:i,cells:r}])=>({box:o,band:o===null?null:wt(o),born:i,cells:[...r.values()].sort((l,c)=>l[0]-c[0])})).sort((o,i)=>a(o.band)-a(i.band)||o.born-i.born||(o.box??"").localeCompare(i.box??"")).map(({box:o,band:i,cells:r})=>({box:o,band:i,cells:r}))}const uh=1100,Qa=150,Fw=6,gs=11,Bw=16,Rw=8,Dw=20,Ww=t=>Math.min(1,.25+.25*Math.log2(t)),Hw=t=>t.box===null?"gone":t.box.slice(t.box.indexOf("/")+1);function qw(t,e,n){const s=[];let a=0,o;for(const i of t){i.band!==o&&(a+=o===void 0?0:Rw,i.band!==null&&(s.push(`<text class="band" x="0" y="${O(a+11)}">${A(i.band)}</text>`),a+=Bw),o=i.band);const r=i.cells.reduce((h,[,d])=>h+d,0),l=i.cells.reduce((h,[,,d])=>h+d,0),c=`${i.box??"the files that are gone"}: ${_(r,"change")}, ${_(l,"file")} written`;s.push(`<text class="row" data-box="${A(i.box??"")}" data-top="${O(a)}" x="${Qa-6}" y="${O(a+gs-2.5)}" text-anchor="end">${A(Hw(i))}<title>${A(c)}</title></text>`);for(const[h,d,u]of i.cells)d>0&&s.push(`<rect class="changed" x="${O(e(h)+.5)}" y="${O(a+.5)}" width="${O(Math.max(1,n-1))}" height="${gs-2}" rx="1" style="--v:${Ww(d).toFixed(2)}"/>`),u>0&&s.push(`<circle class="written" cx="${O(e(h)+n/2)}" cy="${O(a+gs/2-.5)}" r="1.7"/>`);a+=gs}return{markup:s.join(""),bottom:a}}function zw(t,e,n){const s=[];let a=-1/0;return t.forEach((o,i)=>{const r=Ze(o);i>0&&Ze(t[i-1]??o)===r||e(i)-a<36||(a=e(i),s.push(`<line class="day" x1="${O(e(i))}" x2="${O(e(i))}" y1="${O(n+2)}" y2="${O(n+6)}"/><text class="day" x="${O(e(i))}" y="${O(n+16)}">${r}</text>`))}),s.join("")}function Gw(t,e,n,s=e.length-1){const a=(uh-Qa-Fw)/Math.max(1,e.length),o=h=>Qa+h*a,{markup:i,bottom:r}=qw(t,o,a),l=s<e.length-1?`<rect class="future" x="${O(o(s+1))}" y="0" width="${O(o(e.length)-o(s+1))}" height="${O(r)}"/><line class="now" x1="${O(o(s)+a/2)}" x2="${O(o(s)+a/2)}" y1="0" y2="${O(r+4)}"/>`:"",c=[...n].map(h=>{const d=e[h];return d?`<rect class="sweep" x="${O(o(h))}" y="0" width="${O(a)}" height="${O(r)}"><title>${A(`${Ze(d)}, a sweep: ${d.subject}`)}</title></rect>`:""}).join("");return`<svg class="change-matrix" data-left="${Qa}" data-step="${Number(a.toFixed(3))}" data-row="${gs}" viewBox="0 0 ${uh} ${O(r+Dw)}" role="img" aria-label="${t.length} boxes over ${e.length} commits: where each commit changed files, and where it wrote new ones">${c}${i}${l}${zw(e,o,r)}</svg>`}const mh=["January","February","March","April","May","June","July","August","September","October","November","December"];function _w(t,e){const[n,s=1,a]=t.date.slice(0,10).split("-").map(Number),[o,i=1,r]=e.date.slice(0,10).split("-").map(Number),[l,c]=[mh[s-1],mh[i-1]];return n!==o?`from ${a} ${l} ${n} to ${r} ${c} ${o}`:s!==i?`from ${a} ${l} to ${r} ${c} ${o}`:a===r?`on ${a} ${l} ${n}`:`from ${a} to ${r} ${c} ${o}`}function Uw(t,e=t.history.commits.length-1){const{history:n,snapshots:s,lives:a}=t,o=s.at(-1)??{modules:[],dependencies:[]},i=Do(o).bands.map(w=>w.name),r=bt(n),l=cn(t,e),c=l.lives.filter(w=>!w.test),h=c.reduce((w,b)=>w+b.changed.length,0),[d,u]=[n.commits[0],l.history.commits.at(-1)],m=l.history.commits.length===n.commits.length?_(n.commits.length,"commit"):`${l.history.commits.length} of ${_(n.commits.length,"commit")}`,f=d&&u?`${m}, ${_w(d,u)}`:"no commits",p=(w,b)=>`<span class="key ${w}"></span>${b}`,g=(w,b)=>`<span class="key shade" style="--v:${w}"></span>${b}`;return`<figure class="changes-figure">${Gw(Pw(a,i),n.commits,r,l.history.commits.length-1)}<p class="changes-pointed" aria-live="polite"></p><p class="changes-legend">${g(.25,"one file changed")}${g(.5,"two")}${g(.75,"four")}${g(1,"eight or more")}${p("written","a file written")}${p("sweep",`a sweep, over ${dn} files at once`)}</p><figcaption>${f}: ${_(h,"change")} to files that ship, and ${_(c.length,"file")} written.</figcaption></figure>`}const sa=720,wn=220,ct={x:300,width:120},yn=34,aa=22,oa=13,fh=8;function Yw(t){const e=[...new Set(t.modules.filter(a=>!a.test).map(a=>le(a.path)))].map(a=>Fo(t,a)),n=e.filter(({ca:a,ce:o})=>a>=3&&o>=2);return[...n.length>0?n:e].sort((a,o)=>Math.abs((a.instability??1)-.5)-Math.abs((o.instability??1)-.5)||o.files.length-a.files.length||a.box.localeCompare(o.box))[0]?.box??""}function ph(t){const e=t.slice(0,fh).map(({box:s,files:a})=>`${s} · ${_(a,"file")}`),n=t.slice(fh);return n.length>0&&e.push(`and ${_(n.length,"box","boxes")} more · ${_(n.reduce((s,a)=>s+a.files,0),"file")}`),e}const Jw=t=>t===null?"Neither needed nor needing, it has no instability to speak of.":t<.3?"Stable: much stands on it, and it stands on little — hard to change, and seldom made to.":t>.7?"Unstable: it stands on much, and little stands on it — often made to change, and free to.":"Between the two: it is needed, and it needs.";function Kw(t){const[e,n]=[ph(t.neededBy),ph(t.needs)],s=Math.max(1,Math.min(8,Math.ceil(Math.sqrt(t.files.length*1.6)))),a=Math.max(aa*2,24+Math.ceil(t.files.length/s)*oa+8),o=yn+Math.max(e.length*aa,n.length*aa,a)+12,i=new Set(t.needing),r=(p,g)=>yn+a*(g+1)/(p+1),l=p=>yn+12+p*aa,c=(p,g,w,b)=>`M${O(p)} ${O(g)} C${O((p+w)/2)} ${O(g)} ${O((p+w)/2)} ${O(b)} ${O(w)} ${O(b)}`,h=e.map((p,g)=>{const w=l(g);return`<text class="coupled in" x="${wn-8}" y="${O(w+4)}" text-anchor="end">${A(p)}</text><path class="arrow in" d="${c(wn,w,ct.x-3,r(e.length,g))}" marker-end="url(#coupled-in)"/>`}).join(""),d=n.map((p,g)=>{const w=l(g);return`<path class="arrow out" d="${c(ct.x+ct.width,r(n.length,g),sa-wn-3,w)}" marker-end="url(#coupled-out)"/><text class="coupled out" x="${sa-wn+8}" y="${O(w+4)}">${A(p)}</text>`}).join(""),u=ct.x+(ct.width-s*oa)/2,m=t.files.map((p,g)=>`<circle class="file${i.has(p)?" needing":""}" cx="${O(u+(g%s+.5)*oa)}" cy="${O(yn+22+Math.floor(g/s)*oa)}" r="4"/>`).join(""),f=p=>`<marker id="coupled-${p}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="head ${p}" d="M0 0 L10 5 L0 10 z"/></marker>`;return`<svg class="coupling" data-box="${A(t.box)}" viewBox="0 0 ${sa} ${O(o)}" role="img" aria-label="${A(`${t.box}: ${t.ca} files elsewhere need it, ${t.ce} of its files need elsewhere`)}"><defs>${f("in")}${f("out")}</defs><text class="side in" x="${wn-8}" y="14" text-anchor="end">Ca = ${t.ca}: files elsewhere that need it</text><text class="side out" x="${sa-wn+8}" y="14">Ce = ${t.ce}: its files that need elsewhere</text><rect class="box" x="${ct.x}" y="${yn}" width="${ct.width}" height="${O(a)}" rx="5"/><text class="box-name" x="${ct.x+ct.width/2}" y="${yn+11}" text-anchor="middle">${A(t.box.split("/").pop()??t.box)}</text>${m}${h}${d}</svg>`}function hf(t,e=Yw(t)){const n=Fo(t,e),{ca:s,ce:a,instability:o}=n,i=o===null?"I has nothing to divide":`I = Ce / (Ca + Ce) = ${a} / (${s} + ${a}) = ${Math.round(o*100)/100}`;return`<figure class="changes-figure coupling-figure">${Kw(n)}<figcaption><strong>${A(e)}</strong>: Ca = ${s}, the files elsewhere that need something in it; Ce = ${a}, its own files that need something elsewhere. ${i}. ${Jw(o)}</figcaption></figure>`}function Vw(t,e,n,s=12){const a=new Map(e.map(p=>[p.id,p])),o=new Set(n.modules.map(p=>p.id)),i=p=>o.has(p)&&a.get(p)?.test===!1,r=n.dependencies.map(({from:p,to:g})=>[p,g]),l={arrow:"an arrow",through:"arrows through others",none:"no arrow at all"},c=(p,g)=>l[_m(r,p,g)],d=t.filter(({a:p,b:g})=>i(p)&&i(g)).slice(0,s).map(({a:p,b:g,together:w})=>({together:w,a:a.get(p)?.path??"",b:a.get(g)?.path??"",joined:c(p,g)})),u=d.filter(p=>p.joined==="no arrow at all").length,m=d.map(p=>`<tr${p.joined==="no arrow at all"?' class="hidden"':""}><td>${p.together}</td><td><code>${Ns(p.a)}</code></td><td><code>${Ns(p.b)}</code></td><td>${p.joined}</td></tr>`).join(""),f=`The ${d.length} pairs of files that changed together most, the tests and the sweeps left out, and what joins them in the source now. ${u} of them ${u===1?"has":"have"} no arrow between them, near or far.`;return`<figure class="changes-figure"><table class="together"><thead><tr><th>commits</th><th>one file</th><th>and the other</th><th>between them</th></tr></thead><tbody>${m}</tbody></table><figcaption>${f}</figcaption></figure>`}const gh=560,ia=400,Fe={left:44,right:16,top:12,bottom:44},Xw=[0,1,2,5,10,20,50,100],hi=3,ra=t=>`${Math.round(t*10)/10}`,ci=t=>t.length>1?`${t.slice(0,-1).join(", ")} and ${t.at(-1)}`:t[0]??"";function Zw(t,e){const n=new Map(e.filter(k=>!k.test&&k.went===void 0).map(k=>[k.id,k.path])),s=[...t].flatMap(([k,x])=>{const T=n.get(k);return T===void 0?[]:[{path:T,...x}]}),a=Math.max(1,...s.map(({expected:k,actual:x})=>Math.max(k,x))),[o,i]=[gh-Fe.left-Fe.right,ia-Fe.top-Fe.bottom],r=k=>Fe.left+Math.sqrt(k/a)*o,l=k=>Fe.top+i-Math.sqrt(k/a)*i,c=s.filter(({expected:k,actual:x})=>x>=2*k&&x-k>=2).sort((k,x)=>x.actual-x.expected-(k.actual-k.expected)),h=s.filter(({expected:k,actual:x})=>x<=k/2&&k-x>=1).sort((k,x)=>x.expected-x.actual-(k.expected-k.actual)),d=[...s].sort((k,x)=>x.expected-k.expected).slice(0,hi),u=Xw.filter(k=>k<=a).map(k=>`<text x="${O(r(k))}" y="${O(ia-Fe.bottom+14)}" text-anchor="middle">${k}</text><text x="${O(Fe.left-6)}" y="${O(l(k)+3)}" text-anchor="end">${k}</text>`).join(""),m=s.map(k=>`<circle class="file${c.includes(k)?" above":h.includes(k)?" below":""}" cx="${O(r(k.expected))}" cy="${O(l(k.actual))}" r="3.2"><title>${A(`${k.path}: ${k.actual} changes, ${ra(k.expected)} from its ground`)}</title></circle>`).join(""),f=(k,x,T)=>{const $=l(k.actual)+(x==="above"?-4:12)+T*11,M=$>Fe.top+i-3?l(k.actual)-6-T*11:$;return`<text class="name ${x}" x="${O(r(k.expected)+6)}" y="${O(M)}">${A(k.path.split("/").pop()??k.path)}</text>`},p=[...c.slice(0,2).map((k,x)=>f(k,"above",x)),...h.slice(0,2).map((k,x)=>f(k,"below",x))].join(""),g=`<svg class="ground" viewBox="0 0 ${gh} ${ia}" role="img" aria-label="Every file by the changes its ground would lead one to expect and the changes it had"><rect class="frame" x="${Fe.left}" y="${Fe.top}" width="${o}" height="${i}"/><line class="even" x1="${O(r(0))}" y1="${O(l(0))}" x2="${O(r(a))}" y2="${O(l(a))}"/><text class="even-name" x="${O(r(a*.62))}" y="${O(l(a*.62)+14)}">as its ground would lead one to expect</text>${m}${p}${u}<text class="axis" x="${O(Fe.left+o/2)}" y="${ia-8}" text-anchor="middle">what its ground would lead one to expect, in changes</text><text class="axis" transform="translate(12 ${O(Fe.top+i/2)}) rotate(-90)" text-anchor="middle">the changes it had</text></svg>`,w=[`The files whose ground would lead one to expect the most changes: ${ci(d.map(k=>`${k.path} (${ra(k.expected)})`))}.`,c.length>0?`The ones that changed far more than theirs would: ${ci(c.slice(0,hi).map(k=>`${k.path} (${k.actual} against ${ra(k.expected)})`))}.`:"",h.length>0?`The ones that changed far less: ${ci(h.slice(0,hi).map(k=>`${k.path} (${k.actual} against ${ra(k.expected)})`))}.`:""].filter(Boolean).join(" "),b=(k,x)=>`<span class="key dot ${k}"></span>${x}`,v=`<p class="changes-legend">${b("above","changed far more than its ground would lead one to expect")}${b("below","far less")}${b("even","about as much")}</p>`;return`<figure class="changes-figure">${g}${v}<figcaption>${A(w)}</figcaption></figure>`}function Br(t,e){const{ids:n,weights:s}=Ft(t),a=l=>[...s.get(l)?.values()??[]].reduce((c,h)=>c+h,0),o=n.reduce((l,c)=>l+a(c),0);if(o===0)return 0;const i=new Map,r=new Map;for(const l of n){const c=e.get(l)??-1-l;r.set(c,(r.get(c)??0)+a(l));for(const[h,d]of s.get(l)??[])(e.get(h)??-1-h)===c&&i.set(c,(i.get(c)??0)+d)}return[...r].reduce((l,[c,h])=>l+(i.get(c)??0)/o-(h/o)**2,0)}const Qw=720,wh=240,yh=20,bh=12,vh=3,di=3,ey={platform:"frame",features:"feature"};function ty(t,e){const n=new Map(t.modules.map(v=>[v.id,v.path])),s=new Map;for(const[v,k]of e){const x=le(n.get(v)??""),T=s.get(k)??new Map;T.set(x,(T.get(x)??0)+1),s.set(k,T)}const a=[...s.values()].map(v=>({boxes:[...v].sort((k,x)=>x[1]-k[1]||k[0].localeCompare(x[0])),files:[...v.values()].reduce((k,x)=>k+x,0)})).sort((v,k)=>k.files-v.files||(v.boxes[0]?.[0]??"").localeCompare(k.boxes[0]?.[0]??"")),o=a.filter(v=>v.files>=vh),i=Math.max(1,...o.map(v=>v.files)),r=o.map((v,k)=>{const x=6+k*yh;let T=0;const $=v.boxes.map(([j,N])=>{const C=N/i*wh,B=`<rect class="part ${ey[wt(j)]??"root"}" x="${O(T)}" y="${O(x)}" width="${O(Math.max(1,C-2))}" height="${bh}" rx="2"><title>${A(`${j}: ${N}`)}</title></rect>`;return T+=C,B}).join(""),M=v.boxes.slice(0,di).map(([j,N])=>`${j.split("/").pop()} ${N}`).join(", "),I=v.boxes.length>di?` and ${v.boxes.length-di} more`:"";return`${$}<text class="group" x="${wh+12}" y="${O(x+bh-2)}">${A(`${_(v.files,"file")}: ${M}${I}`)}</text>`}).join(""),l=6+o.length*yh+4,c=`<svg class="groups" viewBox="0 0 ${Qw} ${l}" role="img" aria-label="The groups the arrows make of the files, each as the boxes its files are in">${r}</svg>`,h=new Map(t.modules.filter(v=>!v.test).map(v=>[v.id,le(v.path)])),d=[...new Set(h.values())],u=new Map([...h].map(([v,k])=>[v,d.indexOf(k)])),m=new Map;for(const v of h.values())m.set(v,(m.get(v)??0)+1);const f=[...m.keys()].filter(v=>wt(v)==="features"&&v.includes("/")&&!v.endsWith(".ts")),p=f.filter(v=>a.some(k=>k.boxes.length===1&&k.boxes[0]?.[0]===v&&k.files===m.get(v))),g=a.length-o.length,w=`The arrows alone, with no box said, gather the ${_(e.size,"file")} that ship into ${_(a.length,"group")}${g>0?`, ${_(g,"group")} of fewer than ${vh} files among them, not drawn`:""}. ${p.length} of the ${_(f.length,"feature")} ${p.length===1?"is a group to itself":"are a group to themselves"}: all of ${p.length===1?"its":"their"} files, and nothing else. Drawn as the boxes say, the source has a modularity of ${Br(t,u).toFixed(2)}; drawn as the arrows would, ${Br(t,e).toFixed(2)}.`,b=(v,k)=>`<span class="key ${v}"></span>${k}`;return`<figure class="changes-figure">${c}<p class="changes-legend">${b("frame","a box of the frame")}${b("feature","a feature")}${b("root","the top of the source")}</p><figcaption>${A(w)}</figcaption></figure>`}function ny(t,e,n,s=12,a=e){const o=t.filter(h=>!h.test&&h.went===void 0).sort((h,d)=>d.changed.length-h.changed.length||d.lines-h.lines||h.path.localeCompare(d.path)).slice(0,s),i=h=>n?.lines[h.path],r=o.map(h=>{const d=i(h);return`<tr><td><code>${Ns(h.path)}</code></td><td>${h.changed.length}</td><td>${h.lines}</td><td>${d===void 0?"–":`${Math.round(d)}%`}</td><td>${Ym(h,e,a)}</td></tr>`}).join(""),l=o.filter(h=>i(h)===0).length,c=[`The ${o.length} files changed most, each one's life on the same line of commits, from the first to the last: a dot where it was written, and a mark for every commit that changed it.`,n?`${l} of them ${l===1?"has":"have"} no line a test runs.`:""].join(" ");return`<figure class="changes-figure"><table class="hotspots"><thead><tr><th>file</th><th>changes</th><th>lines</th><th>tests run</th><th>its life, commit by commit</th></tr></thead><tbody>${r}</tbody></table><figcaption>${c.trim()}</figcaption></figure>`}const ui={width:440,height:290},ge={left:52,right:428,top:14,bottom:238},Rr={width:250,height:214,bar:130},sy=[1,2,5,10,20,50,100,200,500],ay=[1,.1,.01,.001],kh=t=>t>=10?`${Math.round(t)}`:t.toFixed(1),yo=t=>t.split("/").pop()??t;function $h(t){const e=new Map;for(const s of t)s>0&&e.set(s,(e.get(s)??0)+1);let n=[...e.values()].reduce((s,a)=>s+a,0);return[...e].sort((s,a)=>s[0]-a[0]).map(([s,a])=>{const o={degree:s,files:n};return n-=a,o})}function bo(t,e){const n=Math.max(0,...t);return{degree:n,path:e[t.indexOf(n)]?.path??""}}function xh(t,e,n,s,a){const o=Math.max(n,s)||1,i=(r,l,c,h)=>{const d=Math.max(1.5,r/o*Rr.bar);return`<rect class="bar ${l}" x="4" y="${c}" width="${O(d)}" height="11" rx="2"/><text class="value" x="${O(4+d+6)}" y="${c+9}">${a(r)} ${h}</text>`};return`<text class="pair" x="4" y="${t}">${e}</text>${i(n,"mine",t+7,"here")}${i(s,"chance",t+22,"at random")}`}function oy(t,e){const n=Math.max(2,...t.neededBy,...t.needs),s=Math.max(2,t.files),a=d=>ge.left+Math.log(d)/Math.log(n)*(ge.right-ge.left),o=d=>ge.top+-Math.log(d)/Math.log(s)*(ge.bottom-ge.top),i=(d,u,m)=>{const f=d.map(({degree:w,files:b})=>`${O(a(w))},${O(o(b/t.files))}`),p=f.length>1?`<polyline class="tail ${u}" points="${f.join(" ")}"/>`:"",g=d.map(({degree:w,files:b})=>`<circle class="dot ${u}" cx="${O(a(w))}" cy="${O(o(b/t.files))}" r="3"><title>${m} ${w} or more: ${_(b,"file")}, ${we(b,t.files)}</title></circle>`).join("");return p+g},[r,l]=[bo(t.neededBy,e),bo(t.needs,e)],c=[{end:r,kind:"in",words:`${yo(r.path)}, needed by ${r.degree}`},{end:l,kind:"out",words:`${yo(l.path)}, needing ${l.degree}`}].filter(({end:d})=>d.degree>0).map(({kind:d,words:u},m)=>`<circle class="dot ${d}" cx="${ge.right-9}" cy="${ge.top+13+m*15}" r="3"/><text class="end" x="${ge.right-17}" y="${ge.top+16.5+m*15}" text-anchor="end">${A(u)}</text>`).join(""),h=sy.filter(d=>d<=n).map(d=>`<text class="tick" x="${O(a(d))}" y="${ge.bottom+14}" text-anchor="middle">${d}</text>`).join("")+ay.filter(d=>d>=1/s).map(d=>`<text class="tick" x="${ge.left-6}" y="${O(o(d)+3)}" text-anchor="end">${d*100}%</text>`).join("");return`<svg class="network tails" viewBox="0 0 ${ui.width} ${ui.height}" role="img" aria-label="The share of files needed by so many others or more, and the share needing so many or more, on log scales"><rect class="frame" x="${ge.left}" y="${ge.top}" width="${ge.right-ge.left}" height="${ge.bottom-ge.top}"/>${h}${i($h(t.needs),"out","needing")}${i($h(t.neededBy),"in","needed by")}${c}<text class="axis" x="${(ge.left+ge.right)/2}" y="${ui.height-22}" text-anchor="middle">how many others: needed by, or needing (a log scale)</text><text class="axis" transform="translate(12 ${(ge.top+ge.bottom)/2}) rotate(-90)" text-anchor="middle">the share of files (a log scale)</text></svg>`}function iy(t){return`<svg class="network chance" viewBox="0 0 ${Rr.width} ${Rr.height}" role="img" aria-label="The network's clustering and paths against a random network as big"><text class="side-title" x="4" y="22">against a random network as big</text>`+xh(52,"clustering",t.clustering,t.randomClustering,e=>e.toPrecision(2))+xh(112,"mean way between two files, in arrows",t.meanPath,t.randomPath,e=>e.toFixed(2))+`<text class="pair" x="4" y="176">small-world-ness</text><text class="hero" x="4" y="206">${t.smallWorld.toFixed(1)}</text></svg>`}function ry(t){const e=vl(t),n=t.modules.filter(c=>!c.test),s=e.randomPath>0&&e.meanPath>0,[a,o]=[bo(e.neededBy,n),bo(e.needs,n)],i=e.neededBy.filter(c=>c<=2).length,r=e.arrows===0?`The ${_(e.files,"file")} that ship need nothing of each other yet.`:`Of the ${_(e.files,"file")} that ship, ${we(i,e.files)} are needed by two others or fewer, and ${yo(a.path)} is needed by ${a.degree}, the most; ${yo(o.path)} needs ${o.degree}, the most. `+(s?`The network is ${kh(e.clustering/e.randomClustering)} times as clustered as a random network of as many files and links, and the ways between its files are ${kh(e.meanPath/e.randomPath)} times as long: a small-world-ness of ${e.smallWorld.toFixed(1)}.`:"It has too few links yet to set against a random network."),l=(c,h)=>`<span class="key ${c}"></span>${h}`;return`<figure class="changes-figure"><div class="network-drawings">${oy(e,n)}${s?iy(e):""}</div><p class="changes-legend">${l("needed-by","needed by so many or more")}${l("needing","needing so many or more")}</p><figcaption>${A(r)}</figcaption></figure>`}const Sh=240,la=36,ha=4,ly=new Intl.DateTimeFormat("en-GB",{day:"numeric",month:"long",year:"numeric",timeZone:"Europe/Madrid"}),Bn=[{key:"againstStability",name:"arrows against stability",counts:"box arrows from a box to one less stable than itself, by Robert C. Martin's measure; the composition's aside, which has to point at every feature",said:t=>`${t} box ${t===1?"arrow":"arrows"} against stability`},{key:"deepestCore",name:"deepest core",counts:"how deep the knot of files goes: what is left when every file with fewer links than that is taken away, again and again",said:t=>`a core ${t} deep`},{key:"tallestStack",name:"tallest stack",counts:"the longest chain of what needs what, in arrows",said:t=>`a stack ${t} ${t===1?"arrow":"arrows"} tall`},{key:"untested",name:"untested files",counts:"files that ship with something in them to run that no test imports",said:t=>`${t} ${t===1?"file":"files"} with something to run that no test imports`}],Wo=t=>t.length>1?`${t.slice(0,-1).join(", ")} and ${t.at(-1)}`:t[0]??"",Dr=t=>Wo(Bn.map(({key:e,said:n})=>n(t[e]??0))),Wr=t=>ly.format(new Date(t??""));function hy(t,e,n,s,a){const o=Math.max(1,...t,...e.filter(h=>h!==null)),i=h=>ha+h/Math.max(1,t.length-1)*(Sh-ha*2),r=h=>la-ha-h/o*(la-ha*2),l=(h,d)=>t.slice(h,d+1).map((u,m)=>`${O(i(h+m))},${O(r(u))}`).join(" ");let c="";if(s!==null){c=`M${O(i(s))} ${O(r(e[s]??0))}`;for(let h=s+1;h<e.length;h+=1)c+=` H${O(i(h))} V${O(r(e[h]??0))}`;c+=" h0.1"}return`<svg class="ratchet-line" viewBox="0 0 ${Sh} ${la}" role="img" aria-label="${a}: measured at every commit, and held by the ratchet from where it began">`+(s===null?"":`<line class="began" x1="${O(i(s))}" x2="${O(i(s))}" y1="0" y2="${la}"/><path class="held-band" d="${c}"/>`)+`<polyline class="after" points="${l(n,t.length-1)}"/><polyline class="measured" points="${l(0,n)}"/><circle class="now" cx="${O(i(n))}" cy="${O(r(t[n]??0))}" r="2.5"/></svg>`}function cy(t,e,n,s){if(!e)return n===null?"":`The ratchet began on ${Wr(s[n])}, after this commit.`;const a=Bn.filter(({key:i})=>t[i]!==(e[i]??t[i]));if(a.length===0)return`At this commit, the ratchet holds ${Dr(e)}, and the source measures the same.`;const o=a.map(({key:i,said:r})=>`${r(t[i])}, ${t[i]>(e[i]??0)?"above":"below"} what it holds`);return`At this commit, the ratchet holds ${Dr(e)}; the source measures ${Wo(o)}.`}function dy(t,e,n,s){const a=t.slice(s,n+1).flatMap((i,r)=>{const l=e[s+r],c=Bn.filter(({key:h})=>l&&i[h]>(l[h]??i[h]));return c.length>0?[c]:[]});if(a.length===0)return"At no commit since it began has the source measured more than the ratchet held.";const o=Bn.filter(i=>a.some(r=>r.includes(i))).map(({name:i})=>`the ${i}`);return`At ${_(a.length,"commit")} since it began, the source measured more than the ratchet held: ${Wo(o)}.`}function uy(t,e,n){const s=[];return t.slice(0,e+1).forEach((a,o)=>{const i=t[o-1]??null;if(!a||JSON.stringify(a)===JSON.stringify(i))return;if(!i){s.push(`${Wr(n[o])}: began, holding ${Dr(a)}`);return}const r=Bn.filter(({key:h})=>a[h]!==i[h]),l=r.filter(({key:h})=>(a[h]??0)<(i[h]??0)).length,c=l===r.length?"tightened":l===0?"loosened":"changed";s.push(`${Wr(n[o])}: ${c}, ${Wo(r.map(({key:h,name:d})=>`the ${d} from ${i[h]} to ${a[h]}`))}`)}),s.length>0?`<p class="ratchet-log-title">How the ratchet went</p><ol class="ratchet-log">${s.map(a=>`<li>${a}</li>`).join("")}</ol>`:""}function my(t,e,n,s){const a=t[e]??t.at(-1);if(!a)return"";const o=n.findIndex(h=>h!==null),i=o<0?null:o,r=Bn.map(({key:h,name:d,counts:u})=>{const m=n.map(f=>f?f[h]??null:null);return`<tr><td><strong>${d}</strong><br><span class="ratchet-counts">${u}</span></td><td>${hy(t.map(f=>f[h]),m,e,i,d)}</td><td class="held">${m[e]??"–"}</td><td class="now">${a[h]}</td></tr>`}).join(""),l=[cy(a,n[e]??null,i,s),i!==null&&e>=i?dy(t,n,e,i):""].filter(Boolean).join(" "),c=(h,d)=>`<span class="key ${h}"></span>${d}`;return`<figure class="changes-figure"><table class="ratchet"><thead><tr><th>what the ratchet holds</th><th>over the history</th><th>held</th><th>measured</th></tr></thead><tbody>${r}</tbody></table><p class="changes-legend">${c("ratchet-measured","measured at every commit")}${c("ratchet-held","held by the ratchet")}</p>${uy(n,e,s)}${l?`<figcaption>${l}</figcaption>`:""}</figure>`}function Ho(t){if(t<=0)return[0];const e=10**Math.floor(Math.log10(t)),n=t/e>=5?e:t/e>=2?e/2:e/5,s=[];for(let a=0;a<=t;a+=n)s.push(Math.round(a*100)/100);return s}const mi=600,ca=150,dt={top:12,right:12,bottom:22,left:40},fy=3,Th=new WeakMap,py=t=>{const e=Th.get(t);if(e!==void 0)return e;const n=rf(t);return Th.set(t,n),n};function gy(t,e){const n=t.slice(0,e+1),s=n.map(py),a=Math.max(.01,...s),o=p=>dt.left+p/Math.max(1,t.length-1)*(mi-dt.left-dt.right),i=p=>dt.top+(1-p/a)*(ca-dt.top-dt.bottom),r=s.map((p,g)=>`${O(o(g))},${O(i(p))}`).join(" "),l=Ho(Math.round(a*1e3)/10).map(p=>p/100).map(p=>`<line class="grid" x1="${dt.left}" x2="${mi-dt.right}" y1="${O(i(p))}" y2="${O(i(p))}"/><text x="${dt.left-6}" y="${O(i(p)+3)}" text-anchor="end">${we(p,1)}</text>`).join(""),c=`<svg class="reach" viewBox="0 0 ${mi} ${ca}" role="img" aria-label="The share of the source a change to one file could reach, commit by commit">${l}<polyline class="reach" points="${r}"/><text x="${O(o(0))}" y="${ca-6}">the first commit</text><text x="${O(o(t.length-1))}" y="${ca-6}" text-anchor="end">the last</text></svg>`,h=n.at(-1)??{modules:[],dependencies:[]},d=new Map(h.modules.map(p=>[p.id,p.path])),m=[...bl(h)].sort((p,g)=>g[1]-p[1]||(d.get(p[0])??"").localeCompare(d.get(g[0])??"")).slice(0,fy).map(([p,g])=>`${d.get(p)}, whose change could reach ${_(g,"file")}`),f=`In theory a change to one file could reach ${we(s.at(-1)??0,1)} of the source, on average; at the first commit, ${we(s[0]??0,1)}. The farthest reaching: ${m.length>1?`${m.slice(0,-1).join("; ")}; and ${m.at(-1)}`:m[0]??"none"}.`;return`<figure class="changes-figure">${c}<figcaption>${A(f)}</figcaption></figure>`}function Mh(t,e){const[n,s]=[we(t.carried,t.changes),we(e.carried,e.changes)],[a,o]=[t.carried/Math.max(1,t.changes),e.carried/Math.max(1,e.changes)];return{how:n===s?"as often":a<o?"less often":"more often",shares:`${n} against ${s}`}}function wy(t){const{most:e}=t;if(!e||e.changes*2<=t.changes)return"";const n={changes:t.changes-e.changes,carried:t.carried-e.carried};return` But ${e.changes} of those ${t.changes} were changes to one file, ${A(e.path)}, and carried ${we(e.carried,e.changes)}; the rest carried ${we(n.carried,n.changes)}.`}function yy(t){const e=(i,r)=>t.find(l=>l.across===i&&l.typeOnly===r)??{across:i,typeOnly:r,changes:0,carried:0,most:null},n=i=>`<td>${we(i.carried,i.changes)} · ${i.carried} of ${i.changes}</td>`,s=(i,r)=>`<tr><th scope="row">${r}</th>${n(e(i,!1))}${n(e(i,!0))}</tr>`,a=Mh(e(!0,!0),e(!0,!1)),o=Mh(e(!1,!0),e(!1,!1));return`<figure class="changes-figure"><table class="ripples"><thead><tr><th></th><th>onto a value</th><th>onto only a type</th></tr></thead><tbody>${s(!1,"inside a box")}${s(!0,"across two boxes")}</tbody></table><figcaption>Across boxes, an arrow onto a type carried a change ${a.how} ${a.how==="as often"?"as":"than"} one onto a value: ${a.shares}.${wy(e(!0,!0))} Inside a box, ${o.how}: ${o.shares}.</figcaption></figure>`}function by(t,e){const n=o=>(o.went??e)-1-o.born,s=Math.max(0,...t.map(n)),a=[];for(let o=1,i=1;o<=s;o=i+1,i*=2){const r=Math.min(i,s),l=t.reduce((h,d)=>h+Math.max(0,Math.min(r,n(d))-o+1),0),c=t.reduce((h,d)=>h+d.changed.filter(u=>u-d.born>=o&&u-d.born<=r).length,0);a.push({from:o,to:r,lived:l,changed:c})}return a}const da=600,fi=190,zt={top:18,right:8,bottom:36,left:8},vy=34,ky=({from:t,to:e})=>t===e?`${t}`:`${t}–${e}`,Ah=t=>t.reduce((e,n)=>({lived:e.lived+n.lived,changed:e.changed+n.changed}),{lived:0,changed:0});function $y(t,e){const n=t.filter(w=>!w.test),s=by(n,e),a=w=>w.lived>0?w.changed/w.lived:0,o=Math.max(1e-4,...s.map(a)),i=(da-zt.left-zt.right)/Math.max(1,s.length),r=Math.min(vy,i*.6),l=fi-zt.bottom,c=s.map((w,b)=>{const v=a(w)/o*(l-zt.top),[k,x]=[zt.left+i*b+(i-r)/2,l-v];return`<rect class="bar" x="${O(k)}" y="${O(x)}" width="${O(r)}" height="${O(v)}" rx="2"><title>${w.changed} of ${w.lived}</title></rect><text class="value" x="${O(k+r/2)}" y="${O(x-4)}" text-anchor="middle">${we(w.changed,w.lived)}</text><text class="age" x="${O(k+r/2)}" y="${O(l+13)}" text-anchor="middle">${ky(w)}</text>`}).join(""),h=`<svg class="settling" viewBox="0 0 ${da} ${fi}" role="img" aria-label="The share of commits that changed a file, by how many commits old it was"><line class="base" x1="${zt.left}" x2="${da-zt.right}" y1="${O(l)}" y2="${O(l)}"/>${c}<text class="axis" x="${da/2}" y="${fi-6}" text-anchor="middle">its age: the commits since the one that wrote it</text></svg>`,d=n.filter(w=>w.went===void 0),u=d.filter(w=>w.changed.length===0).length,m=Ah(s.filter(w=>w.to<=2)),f=Ah(s.filter(w=>w.from>8)),p=[`${u} of the ${_(d.length,"file")} that ship have not changed since the commit that wrote them.`];if(m.lived>0){const w=f.lived>0?`, and in ${we(f.changed,f.lived)} of those after its eighth`:"";p.push(`A file changed in ${we(m.changed,m.lived)} of the first two commits it lived through${w}.`)}const g=p.join(" ");return`<figure class="changes-figure">${h}<figcaption>${g}</figcaption></figure>`}const Eh=560,ua=420,Qe={left:46,right:14,top:14,bottom:44},xy=2.5,Nt=t=>t.changes/Math.max(1,t.files),cf=t=>`${Math.round(t*10)/10}`,Sy=t=>Math.abs(t.abstractness+(t.instability??0)-1),df=t=>t.instability!==null&&t.abstractness+t.instability<.5,uf=t=>t.filter(e=>df(e)&&e.changes>0).sort((e,n)=>Nt(n)-Nt(e)||n.changes-e.changes);function Ty(t){const[e,n]=[Eh-Qe.left-Qe.right,ua-Qe.top-Qe.bottom],s=u=>Qe.left+u*e,a=u=>Qe.top+(1-u)*n,o=(u,m)=>`<polygon class="zone ${u}" points="${m.map(([f,p])=>`${O(s(f))},${O(a(p))}`).join(" ")}"/>`,r=t.filter(u=>u.instability!==null).sort((u,m)=>Nt(u)-Nt(m)||m.files-u.files).map(u=>{const m=`${u.box}: needed by ${_(u.neededBy,"file")} elsewhere, needs ${u.needs}; ${_(u.changes,"change")} to its ${_(u.files,"file")}`;return`<circle class="box" data-box="${A(u.box)}" cx="${O(s(u.instability??0))}" cy="${O(a(u.abstractness))}" r="${O(2.5+Math.sqrt(u.files)*.9)}" style="--v:${Math.min(1,Nt(u)/xy).toFixed(2)}"><title>${A(m)}</title></circle>`}).join(""),l=uf(t).slice(0,4).sort((u,m)=>m.abstractness-u.abstractness||(u.instability??0)-(m.instability??0)).map((u,m)=>({box:u,x:s(.17),y:a(.44)+m*14})),c=l.map(({box:u,x:m,y:f})=>`<line class="leader" x1="${O(m-3)}" y1="${O(f-3)}" x2="${O(s(u.instability??0))}" y2="${O(a(u.abstractness))}"/>`).join(""),h=l.map(({box:u,x:m,y:f})=>`<text class="name" x="${O(m)}" y="${O(f)}">${A(u.box)}</text>`).join(""),d=[0,.5,1].map(u=>`<text x="${O(s(u))}" y="${O(ua-Qe.bottom+14)}" text-anchor="middle">${u}</text>${u===0?"":`<text x="${O(Qe.left-6)}" y="${O(a(u)+3)}" text-anchor="end">${u}</text>`}`).join("");return`<svg class="stability" viewBox="0 0 ${Eh} ${ua}" role="img" aria-label="Every box by how unstable and how abstract it is, and how often it changed">`+o("pain",[[0,0],[.5,0],[0,.5]])+o("useless",[[1,1],[.5,1],[1,.5]])+`<rect class="frame" x="${Qe.left}" y="${Qe.top}" width="${e}" height="${n}"/><line class="sequence" x1="${O(s(0))}" y1="${O(a(1))}" x2="${O(s(1))}" y2="${O(a(0))}"/><text class="zone-name" x="${O(s(.01))}" y="${O(a(.5)-5)}">zone of pain</text><text class="zone-name" x="${O(s(.99))}" y="${O(a(.5)+13)}" text-anchor="end">zone of uselessness</text><text class="zone-name" transform="translate(${O(s(.62))} ${O(a(.38)-6)}) rotate(${O(Math.atan2(n,e)*180/Math.PI)})" text-anchor="middle">the main sequence</text>${c}${r}${h}${d}<text class="axis" x="${O(s(.5))}" y="${ua-8}" text-anchor="middle">instability: how little needs it, so how free it is to change</text><text class="axis" transform="translate(12 ${O(a(.5))}) rotate(-90)" text-anchor="middle">abstractness: its files of nothing but types</text></svg>`}function My(t){const[e]=t;if(!e)return" No arrow between boxes goes against his rule of stable dependencies.";const n=new Map;for(const{from:i}of t)n.set(i,(n.get(i)??0)+1);const[s,a=0]=[...n].sort((i,r)=>r[1]-i[1])[0]??[],o=s&&a*2>t.length?` ${a} of them leave ${s}.`:"";return` ${_(t.length,"arrow")} between boxes ${t.length===1?"goes":"go"} from a box to a less stable one, against his rule of stable dependencies; the steepest, from ${e.from} to ${e.to}.${o}`}function Ay(t){const e=t.filter(df).length,n=uf(t).map((a,o)=>`${a.box} (${cf(Nt(a))}${o===0?` ${Nt(a)===1?"change":"changes"} a file`:""})`),s=n.length>1?`${n.slice(0,-1).join(", ")} and ${n.at(-1)}`:n[0]??"none of them";return`${_(e,"box","boxes")} ${e===1?"stands":"stand"} in the zone of pain. The ones there that have changed, the most first: ${s}.`}function Ey(t){return`<details class="numbers"><summary>every box's figures</summary><table><thead><tr><th>box</th><th>files</th><th>needed by</th><th>needs</th><th>I</th><th>A</th><th>D</th><th>changes a file</th></tr></thead><tbody>${[...t].sort((n,s)=>n.box.localeCompare(s.box)).map(n=>`<tr><td><code>${Ns(n.box)}</code></td><td>${n.files}</td><td>${n.neededBy}</td><td>${n.needs}</td><td>${n.instability===null?"–":n.instability.toFixed(2)}</td><td>${n.abstractness.toFixed(2)}</td><td>${n.instability===null?"–":Sy(n).toFixed(2)}</td><td>${cf(Nt(n))}</td></tr>`).join("")}</tbody></table></details>`}function Oy(t,e=[]){return`<figure class="changes-figure">${Ty(t)}<figcaption>${Ay(t)}${My(e)}</figcaption>${Ey(t)}</figure>`}function Iy({tested:t,withTest:e,untested:n}){return`<figure class="changes-figure tested"><p class="figure-number"><strong>${we(e,t)}</strong> of the changes to a file a test imports came with its test</p><figcaption>${e} of the ${t} changes to a file a test imports came with a change to that test, or a new one, in the same commit. Another ${n} changes went to files with something to run that no test imports.</figcaption></figure>`}function Cy(t,e,n=dn){const s=[!1,!0].flatMap(a=>[!1,!0].map(o=>({across:a,typeOnly:o,changes:0,carried:0,heads:new Map})));return t.changes.forEach((a,o)=>{const i=e[o-1];if(!i||a.changed.length===0||a.changed.length>n)return;const r=new Map(i.modules.filter(h=>!h.test).map(h=>[h.id,h.path])),l=new Set(a.changed),c=new Set(a.removed);for(const{from:h,to:d,typeOnly:u}of i.dependencies){const[m,f]=[r.get(h),r.get(d)];if(m===void 0||f===void 0||c.has(h)||!l.has(d))continue;const p=le(m)!==le(f),g=s.find(v=>v.across===p&&v.typeOnly===u);if(!g)continue;const w=l.has(h)?1:0,b=g.heads.get(d)??{changes:0,carried:0};g.heads.set(d,{path:f,changes:b.changes+1,carried:b.carried+w}),g.changes+=1,g.carried+=w}}),s.map(({heads:a,...o})=>({...o,most:[...a.values()].sort((i,r)=>r.changes-i.changes||i.path.localeCompare(r.path))[0]??null}))}const Ny=["main.ts","features/allFeatures.ts"];function jy(t){const e=new Set(Ny.map(le));return Sl(Ds(t),Ro(t,[])).filter(({from:n})=>!e.has(n))}function Ly(t){const e=xl(t);return t.modules.filter(n=>!n.test&&!n.typesOnly&&!e.has(n.id))}function Py(t){return{againstStability:jy(t).length,deepestCore:Math.max(0,...te.cores(t).values()),tallestStack:Math.max(0,...te.heights(t).values()),untested:Ly(t).length}}const Oh=new WeakMap;function Fy(t){const e=Oh.get(t);if(e)return e;const n=t.snapshots.map(Py);return Oh.set(t,n),n}function By(t,e,n=dn){const s={tested:0,withTest:0,untested:0};return t.changes.forEach((a,o)=>{const i=e[o];if(!i||a.changed.length>n)return;const r=new Map(i.modules.map(h=>[h.id,h])),l=new Map;for(const{from:h,to:d}of i.dependencies)r.get(h)?.test&&!r.get(d)?.test&&l.set(d,[...l.get(d)??[],h]);const c=new Set([...a.changed,...a.added.map(([h])=>h)]);for(const h of a.changed){const d=r.get(h);if(!d||d.test||d.typesOnly)continue;const u=l.get(h)??[];u.length===0?s.untested+=1:(s.tested+=1,u.some(m=>c.has(m))&&(s.withTest+=1))}}),s}const Ry={modules:[],dependencies:[]},He=(t,e)=>{const n=cn(t,e);return{...n,source:n.snapshots.at(-1)??Ry}},mf={"change-matrix":(t,e)=>Uw(t,e),"change-settling":(t,e)=>{const{history:n,lives:s}=He(t,e);return $y(s,n.commits.length)},"change-hotspots":(t,e,n)=>{const{history:s,lives:a}=He(t,e),o=n?.sha===s.commits.at(-1)?.sha?n:null;return ny(a,s.commits.length,o,12,t.history.commits.length)},"change-stability":(t,e)=>{const{history:n,source:s,lives:a}=He(t,e),o=Ro(s,a,bt(n));return Oy(o,Sl(Ds(s),o))},"change-cascade":(t,e)=>{const{history:n,snapshots:s,source:a}=He(t,e);return Lw(Ew(n,s),rf(a))},"change-ripples":(t,e)=>{const{history:n,snapshots:s}=He(t,e);return yy(Cy(n,s))},"change-together":(t,e)=>{const{history:n,lives:s,source:a}=He(t,e);return Vw(Gm(n),s,a)},"change-tests":(t,e)=>{const{history:n,snapshots:s}=He(t,e);return Iy(By(n,s))},"change-ground":(t,e)=>{const n=te.standings(t);return Zw(gl(n,Bo(n,e),e),He(t,e).lives)},"change-coupling":(t,e)=>hf(He(t,e).source),"tangle-network":(t,e)=>ry(He(t,e).source),"tangle-groups":(t,e)=>{const{source:n}=He(t,e);return ty(n,te.groups(n))},"tangle-bridges":(t,e)=>{const{source:n}=He(t,e);return Cw(n,te.bridges(n))},"tangle-reach":(t,e)=>gy(t.snapshots,e),ratchet:(t,e)=>my(Fy(t),e,Ow(t.history),t.history.commits.map(n=>n.date))};function y(t,e={},...n){const s=document.createElement(t);for(const[a,o]of Object.entries(e))o===void 0||o===!1||(typeof o=="function"?s.addEventListener(a.slice(2).toLowerCase(),o):o===!0?s.setAttribute(a,""):s.setAttribute(a,String(o)));for(const a of n)a==null||a===!1||s.append(a);return s}function Ws(t){let e=!0;if(typeof IntersectionObserver!="function")return{onScreen:()=>e,stop:()=>{}};const n=new IntersectionObserver(s=>{for(const a of s)e=a.isIntersecting},{rootMargin:"100px"});return n.observe(t),{onScreen:()=>e,stop:()=>n.disconnect()}}function ff(t,e,n=new Set){return new Map(t.map(s=>[s.id,s.changed.filter(a=>a<=e&&!n.has(a)).length]))}const Dy=6,Ih=2.2;function Wy(t,e){const n=new Map;for(const{from:s,to:a}of t.dependencies){const[o,i]=e==="neededBy"?[a,s]:[s,a];n.set(o,(n.get(o)??new Set).add(i))}return new Map([...n].map(([s,a])=>[s,a.size]))}function Hy(t,e,n){if(e==="lines")return null;const s=e==="neededBy"||e==="needs"?Wy(t,e):n?.counts??new Map,a=Math.max(1,n?.most??0,...s.values());return new Map(t.modules.map(o=>[o.id,Ih+(Dy-Ih)*Math.sqrt((s.get(o.id)??0)/a)]))}const qy={modules:[],dependencies:[]},zy={neededBy:"a ball as big as the files that need it",needs:"a ball as big as the files it needs",reachedBy:"a ball as big as all the files a change to it could reach",bridges:"a ball as big as it stands between the others",changes:"a ball as big as the commits that changed it so far",lines:"a ball as big as its lines"},Gy={plain:"",heat:"warm as it changed lately, cooling by half every six commits",exposure:"warm as often as files that stood where it stood changed",stability:"as deep as its box is stable, by Robert C. Martin's measure, with the box arrows that go against it in red"},_y={1:"point at a file for what it needs and what needs it, keyed on the line over the picture",2:"point at a file for what it needs and what needs it, two arrows out",3:"point at a file for what it needs and what needs it, three arrows out",all:"point at a file for everything it needs and everything that needs it",group:"point at a file for its group: the files the arrows gather with it, whatever their box",together:"point at a file for what changed with it"};function Uy(t){const e=Math.max(0,...t.values());return new Map([...t].map(([n,s])=>[n,e>0?s/e:0]))}function Yy(t,e,n,s){const a={tones:null,ramp:null,against:new Set};if(n==="plain")return a;if(n==="heat")return{...a,ramp:"warm",tones:new Map([...wl(t.lives,e,void 0,bt(t.history))].map(([h,d])=>[h,Math.min(1,d)]))};if(n==="exposure"){const h=te.standings(t),d=gl(h,Bo(h,e),e),u=new Set(s.modules.map(m=>m.id));return{...a,ramp:"warm",tones:Uy(new Map([...d].filter(([m])=>u.has(m)).map(([m,{expected:f}])=>[m,f])))}}const o=cn(t,e),i=Ro(s,o.lives,bt(o.history)),r=new Map(i.map(h=>[h.box,h.instability])),l=new Map(s.modules.flatMap(h=>{const d=r.get(le(h.path));return d==null?[]:[[h.id,1-d]]})),c=new Set(Sl(Ds(s),i).map(({from:h,to:d})=>`${h}>${d}`));return{tones:l,ramp:"cool",against:c}}function Jy(t,e,n){const s=t.snapshots[e]??qy,a={changes:()=>{const l=bt(t.history);return{counts:ff(t.lives,e,l),most:Math.max(0,...t.lives.map(c=>c.changed.filter(h=>!l.has(h)).length))}},reachedBy:()=>({counts:te.reach(s)}),bridges:()=>({counts:te.bridges(s)})},o=Hy(s,n.sizing,a[n.sizing]?.()),i=n.together?Um(cn(t,e).history,s):[],r=[zy[n.sizing],Gy[n.colour],n.together?"a warm thread for two files that changed together twice or more, dashed where no arrow joins them":"",_y[n.pointing]];return{sizes:o,...Yy(t,e,n.colour,s),threads:i,groups:n.pointing==="group"?te.groups(s):null,said:r.filter(Boolean).join(" · ")}}const vo=3,Ky={1:1,2:2,3:3,all:1/0},Ch=t=>t.split("/").pop()??t,Nh=t=>t>vo?` and ${t-vo} more`:"";function Vy(t,e,n,s,a){const o=a===void 0?"":` · tests run ${Math.round(a)}% of it`,i=`<code>${A(t)}</code> · `;if(e==="group"){const c=new Map;for(const u of n.tied){const m=le(s.get(u)??"");c.set(m,(c.get(m)??0)+1)}const h=[...c].sort((u,m)=>m[1]-u[1]||u[0].localeCompare(m[0])),d=h.slice(0,vo).map(([u,m])=>`${Ch(u)} ${m}`).join(", ");return`${i}<span class="key group"></span>${A(`its group: ${n.tied.size} files in ${h.length} ${h.length===1?"box":"boxes"}: ${d}${Nh(h.length)}`)}${o}`}if(e==="together"){const c=n.partners.slice(0,vo).map(([h,d])=>`${Ch(s.get(h)??"")} ${d}×`).join(", ");return`${i}<span class="key together"></span>${A(n.partners.length>0?`changed with ${c}${Nh(n.partners.length)}`:"changed with no file twice")}${o}`}const r=Ky[e]??1,l=c=>{const h=[...c.values()].filter(d=>d===1).length;return r>1&&c.size>h?`${h} (${c.size} within ${Number.isFinite(r)?r:"any"})`:`${h}`};return`${i}<span class="key needs"></span>needs ${l(n.needs)} · <span class="key needed-by"></span>needed by ${l(n.neededBy)}${o}`}function Xy(t,e,n,s){const a=(o,i)=>i===e?0:o.get(i);return t.flatMap(([o,i])=>{const[r,l]=[a(n,o),a(s,i)];return[...r!==void 0&&n.get(i)===r+1?[{from:o,to:i,kind:"needs",distance:r+1}]:[],...l!==void 0&&s.get(o)===l+1?[{from:o,to:i,kind:"neededBy",distance:l+1}]:[]]})}const Zy={1:1,2:2,3:3,all:1/0};function Qy(t,e,n,s,a){const o={needs:new Map,neededBy:new Map,partners:[]};if(e==="group"){const c=s?.get(t);return{...o,tied:new Set([t,...[...s??[]].filter(([,h])=>h===c).map(([h])=>h)])}}if(e==="together"){const c=a.flatMap(({a:h,b:d,together:u})=>h===t?[[d,u]]:d===t?[[h,u]]:[]).sort((h,d)=>d[1]-h[1]||h[0]-d[0]);return{...o,partners:c,tied:new Set([t,...c.map(([h])=>h)])}}const i=Zy[e]??1,r=Os(n,t,i,"needs"),l=Os(n,t,i,"neededBy");return{...o,needs:r,neededBy:l,tied:new Set([t,...r.keys(),...l.keys()])}}function jh(t){const e=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(t.trim())?.[1];if(!e)return null;const n=e.length===3?[...e].map(s=>s+s).join(""):e;return[0,2,4].map(s=>parseInt(n.slice(s,s+2),16))}function eb(t,e){const n=Math.min(1,Math.max(0,e))*Math.max(0,t.length-1),s=Math.min(t.length-2,Math.floor(n)),[a,o]=[t[Math.max(0,s)]??"#000000",t[Math.max(0,s)+1]??t[0]??"#000000"],i=t.length>1?n-Math.max(0,s):0,[r,l]=[jh(a),jh(o)];return!r||!l?i<.5?a:o:`#${r.map((c,h)=>Math.round(c+((l[h]??c)-c)*i).toString(16).padStart(2,"0")).join("")}`}const Lh=90,Ph=15;function Fh(t,e,n,s){const a=Math.min(s,.03333333333333333);t.vx+=((e-t.x)*Lh-t.vx*Ph)*a,t.vy+=((n-t.y)*Lh-t.vy*Ph)*a,t.x+=t.vx*a,t.y+=t.vy*a}const tb=900,nb=34,sb=.02,Bh=.004,Rh=.82,ab=100,ob=12;function pf(t,e,{width:n,height:s,heat:a=1}){const o=new Float64Array(t.length),i=new Float64Array(t.length);for(let l=0;l<t.length;l+=1){const c=t[l];for(let h=l+1;h<t.length;h+=1){const d=t[h];let u=c.x-d.x,m=c.y-d.y;u===0&&m===0&&([u,m]=[l%7-3||1,h%5-2||1]);const f=Math.max(ab,u*u+m*m),p=tb/f,g=Math.sqrt(f);o[l]=(o[l]??0)+u/g*p,i[l]=(i[l]??0)+m/g*p,o[h]=(o[h]??0)-u/g*p,i[h]=(i[h]??0)-m/g*p}}for(const[l,c]of e){const[h,d]=[t[l],t[c]];if(!h||!d)continue;const u=d.x-h.x,m=d.y-h.y,f=Math.hypot(u,m)||1,p=(f-nb)*sb;o[l]=(o[l]??0)+u/f*p,i[l]=(i[l]??0)+m/f*p,o[c]=(o[c]??0)-u/f*p,i[c]=(i[c]??0)-m/f*p}const r=ob*a;t.forEach((l,c)=>{l.vx=(l.vx+(o[c]??0)+(n/2-l.x)*Bh)*Rh,l.vy=(l.vy+(i[c]??0)+(s/2-l.y)*Bh)*Rh;const h=Math.hypot(l.vx,l.vy);h>r&&([l.vx,l.vy]=[l.vx/h*r,l.vy/h*r]);const[d,u]=[l.x+l.vx,l.y+l.vy];l.x=Math.min(n,Math.max(0,d)),l.y=Math.min(s,Math.max(0,u)),l.x!==d&&(l.vx=0),l.y!==u&&(l.vy=0)})}const pi=760,Dh=260,ib=10,It=(t,e,n,s=8)=>t+(e-t)*(1-Math.exp(-s*n)),rb=(t,e,n)=>{t.x=It(t.x,e.x,n),t.y=It(t.y,e.y,n),t.width=It(t.width,e.width,n),t.height=It(t.height,e.height,n)};class lb{constructor(e,n){this.width=e,this.still=n}width;still;balls=new Map;boxes=new Map;bands=new Map;layout=null;mode="boxes";time=0;boxAlpha=1;fileLinks=[];hovered={};selected={};pointing="1";seen={tones:null,ramp:null,threads:[],against:new Set,groups:null};height=pi;get wanted(){const e=this.layout?.height??pi;return this.mode==="tangle"?Math.max(e,pi):e}reached=null;coverage=null;show(e,n,{untangling:s=!1,reached:a=null,coverage:o=null,sizes:i=null,changed:r=null,seen:l=null}={}){l&&(this.seen=l),this.reached=a,this.coverage=o,this.layout=n,this.mode==="tangle"&&(this.tangleClock=Math.min(this.tangleClock,1.2)),(this.still||this.balls.size===0)&&(this.height=this.wanted);const c=Math.max(0,...n.boxes.map(f=>f.rank)),h=new Map(n.boxes.map(f=>[f.name,f.rank])),d=new Set;for(const f of n.balls){d.add(f.id);const p=this.balls.get(f.id),g=s?(c-(h.get(f.box)??0))*.07+Math.random()*.12:0,w=i?.get(f.id)??f.radius;if(p)Object.assign(p,{leaving:!1,box:f.box,path:f.path,test:f.test,typesOnly:f.typesOnly,radius:w,wait:g}),r?.has(f.id)&&(p.touchedAt=this.time);else{const[b,v]=this.mode==="tangle"?[this.width/2+(Math.random()-.5)*80,this.height/2+(Math.random()-.5)*80]:[f.x,f.y];this.balls.set(f.id,{id:f.id,body:{x:b,y:v,vx:0,vy:0},size:{x:this.still?w:0,y:0,vx:0,vy:0},radius:w,alpha:this.still?1:0,leaving:!1,box:f.box,path:f.path,test:f.test,typesOnly:f.typesOnly,wait:g,trail:[],bornAt:this.time,touchedAt:-1/0})}}for(const[f,p]of this.balls)d.has(f)||(p.leaving=!0);const u=(f,p)=>{const g=new Set(p.map(w=>w.name));for(const w of p){const b={x:w.x,y:w.y,width:w.width,height:w.height},v=f.get(w.name);v?Object.assign(v,{target:b,leaving:!1,cyclic:w.cyclic??!1,label:w.label??w.name}):f.set(w.name,{...b,target:b,label:w.label??w.name,alpha:this.still?1:0,leaving:!1,cyclic:w.cyclic??!1})}for(const[w,b]of f)g.has(w)||(b.leaving=!0)};u(this.boxes,n.boxes),u(this.bands,n.bands);const m=new Map(n.balls.map((f,p)=>[f.id,p]));this.fileLinks=e.dependencies.flatMap(({from:f,to:p})=>m.has(f)&&m.has(p)?[[f,p]]:[])}setMode(e){e==="tangle"&&this.mode!=="tangle"&&(this.tangleClock=0),this.mode=e}tangleClock=0;get heat(){return Math.exp(-this.tangleClock/1.8)}step(e){this.time+=e,this.height=this.still?this.wanted:It(this.height,this.wanted,e,6);const n=new Map(this.layout?.balls.map(s=>[s.id,s])??[]);if(this.boxAlpha=It(this.boxAlpha,this.mode==="boxes"?1:0,e,5),this.mode==="tangle"){this.tangleClock+=e;const s=[...this.balls.entries()].filter(([,r])=>!r.leaving),a=new Map(s.map(([r],l)=>[r,l])),i=[...this.fileLinks,...this.seen.threads.map(({a:r,b:l})=>[r,l])].flatMap(([r,l])=>{const[c,h]=[a.get(r),a.get(l)];return c!==void 0&&h!==void 0?[[c,h]]:[]});pf(s.map(([,r])=>r.body),i,{width:this.width,height:this.height,heat:this.heat})}for(const[s,a]of this.balls){const o=n.get(s);this.mode==="boxes"&&o&&(a.wait>0?a.wait-=e:this.still?Object.assign(a.body,{x:o.x,y:o.y,vx:0,vy:0}):Fh(a.body,o.x,o.y,e)),Fh(a.size,a.leaving?0:a.radius,0,e),a.alpha=It(a.alpha,a.leaving?0:1,e,6);const i=Math.hypot(a.body.vx,a.body.vy);i>Dh&&this.mode==="boxes"&&a.trail.push({x:a.body.x,y:a.body.y}),(a.trail.length>ib||i<Dh&&a.trail.length)&&a.trail.shift(),a.leaving&&a.alpha<.02&&this.balls.delete(s)}for(const s of[this.boxes,this.bands])for(const[a,o]of s)this.still?Object.assign(o,o.target):rb(o,o.target,e),o.alpha=It(o.alpha,o.leaving?0:1,e,6),o.leaving&&o.alpha<.02&&s.delete(a)}hit(e,n){for(const s of this.balls.values())if(Math.hypot(s.body.x-e,s.body.y-n)<=Math.max(5,s.size.x+2))return{path:s.path,box:s.box};if(this.mode==="boxes"){for(const[s,a]of this.boxes)if(e>=a.x&&e<=a.x+a.width&&n>=a.y&&n<=a.y+a.height)return{box:s}}return{}}draw(e,n){e.clearRect(0,0,this.width,this.height),e.lineCap="round";const s=.5+.5*Math.sin(this.time*4);e.font="bold 10px ui-monospace, Menlo, monospace";for(const h of this.bands.values())e.globalAlpha=h.alpha*this.boxAlpha*.9,e.setLineDash([2,4]),e.strokeStyle=n.rule,e.lineWidth=1,e.beginPath(),e.roundRect(h.x,h.y,h.width,h.height,6),e.stroke(),e.setLineDash([]),e.fillStyle=n.dim,e.fillText(h.label,h.x+8,h.y+12);e.font="9px ui-monospace, Menlo, monospace";const a=this.pointer;for(const[h,d]of this.boxes){const u=a.box===h||this.selected.box===h;e.globalAlpha=d.alpha*this.boxAlpha,e.fillStyle=n.sunken,e.strokeStyle=d.cyclic?n.warn:u?n.accent:n.rule,e.lineWidth=d.cyclic?1.5+s*1.5:u?1.5:1,d.cyclic&&(e.shadowColor=n.warn,e.shadowBlur=6+s*10),e.beginPath(),e.roundRect(d.x,d.y,d.width,d.height,4),e.fill(),e.stroke(),e.shadowBlur=0,e.fillStyle=u?n.accent:n.dim,e.fillText(d.label,d.x+6,d.y+10)}const{focus:o,pointed:i}=this.focusOf(a.path),r=i?.tied??new Set;this.drawLinks(e,n,o!==void 0,a.box),this.drawThreads(e,n,o?.id,i),o&&i&&this.drawFileArrows(e,n,o,i.needs,i.neededBy);const l=this.seen.ramp==="warm"?[n.dim,n.heat,n.heatTop]:[n.rule,n.soft,n.accent],c=h=>this.seen.tones&&!h.test?eb(l,this.seen.tones.get(h.id)??0):n.accent;for(const h of this.balls.values()){const d=Math.max(0,h.size.x);if(h.trail.length>1){e.strokeStyle=n.accent;for(let b=1;b<h.trail.length;b+=1)e.globalAlpha=b/h.trail.length*.35*h.alpha,e.lineWidth=d*(b/h.trail.length)*1.4,e.beginPath(),e.moveTo(h.trail[b-1].x,h.trail[b-1].y),e.lineTo(h.trail[b].x,h.trail[b].y),e.stroke()}const u=this.time-h.bornAt;u<.8&&!this.still&&(e.globalAlpha=(1-u/.8)*.6,e.strokeStyle=n.accent,e.lineWidth=1.2,e.beginPath(),e.arc(h.body.x,h.body.y,d+u*22,0,Math.PI*2),e.stroke());const m=this.time-h.touchedAt;m<.9&&!this.still&&(e.globalAlpha=(1-m/.9)*.8,e.strokeStyle=n.heat,e.lineWidth=1.8,e.beginPath(),e.arc(h.body.x,h.body.y,d+1.5+m*14,0,Math.PI*2),e.stroke());const f=this.hovered.path===h.path,p=o!==void 0&&!r.has(h.id),g=this.reached!==null&&!h.test&&!h.typesOnly&&!this.reached.has(h.id),w=!h.test&&!h.typesOnly?this.coverage?.get(h.path):void 0;if(e.globalAlpha=h.alpha*(p?.22:1),e.beginPath(),e.arc(h.body.x,h.body.y,f?d+2:Math.max(0,g||w!==void 0?d-.6:d),0,Math.PI*2),w!==void 0)e.strokeStyle=w>=99.5?n.accent:n.warn,e.lineWidth=1.2,e.stroke(),e.fillStyle=c(h),e.beginPath(),e.moveTo(h.body.x,h.body.y),e.arc(h.body.x,h.body.y,Math.max(0,d-.6),-Math.PI/2,-Math.PI/2+Math.PI*2*w/100),e.closePath(),e.fill();else if(h.test){const b=Math.max(0,(f?d+2:d)*1.6);e.beginPath(),e.rect(h.body.x-b/2,h.body.y-b/2,b,b),e.fillStyle=n.test,e.fill()}else g?(e.strokeStyle=n.warn,e.lineWidth=1.2,e.stroke()):(e.fillStyle=c(h),e.fill());f&&(e.strokeStyle=n.ink,e.lineWidth=1.5,e.stroke()),this.selected.path===h.path&&(e.globalAlpha=h.alpha,e.strokeStyle=n.ink,e.lineWidth=1.5,e.beginPath(),e.arc(h.body.x,h.body.y,d+4.5,0,Math.PI*2),e.stroke())}e.globalAlpha=1}get pointer(){return this.hovered.path||this.hovered.box?this.hovered:this.selected}focusOf(e){const n=e?[...this.balls.values()].find(s=>s.path===e):void 0;return{focus:n,pointed:n?Qy(n.id,this.pointing,this.fileLinks,this.seen.groups,this.seen.threads):null}}focused(){const{focus:e,pointed:n}=this.focusOf(this.pointer.path);return e&&n?{path:e.path,test:e.test,typesOnly:e.typesOnly,pointed:n}:null}drawThreads(e,n,s,a){if(this.seen.threads.length===0)return;const o=this.pointing==="together"&&a!==null;e.strokeStyle=n.heat;for(const{a:i,b:r,together:l,joined:c}of this.seen.threads){const[h,d]=[this.balls.get(i),this.balls.get(r)];if(!h||!d)continue;const u=o&&(i===s||r===s);e.globalAlpha=Math.min(h.alpha,d.alpha)*(s===void 0?c==="none"?.75:.45:u?.95:.06),e.lineWidth=.8+Math.log2(l)*.9,e.setLineDash(c==="none"?[4,3]:[]),e.beginPath(),e.moveTo(h.body.x,h.body.y),e.lineTo(d.body.x,d.body.y),e.stroke()}e.setLineDash([])}drawFileArrows(e,n,s,a,o){const i=(l,c,h,d)=>{const[u,m]=[c.body.x-l.body.x,c.body.y-l.body.y],f=Math.hypot(u,m)||1,[p,g]=[u/f,m/f],w={x:c.body.x-p*(c.size.x+2),y:c.body.y-g*(c.size.x+2)},b={x:(l.body.x+w.x)/2-g*f*.12,y:(l.body.y+w.y)/2+p*f*.12};e.globalAlpha=d,e.strokeStyle=h,e.fillStyle=h,e.lineWidth=1.4,e.beginPath(),e.moveTo(l.body.x,l.body.y),e.quadraticCurveTo(b.x,b.y,w.x,w.y),e.stroke();const[v,k]=[w.x-b.x,w.y-b.y],x=Math.atan2(k,v);e.beginPath(),e.moveTo(w.x,w.y),e.lineTo(w.x-7*Math.cos(x-.4),w.y-7*Math.sin(x-.4)),e.lineTo(w.x-7*Math.cos(x+.4),w.y-7*Math.sin(x+.4)),e.closePath(),e.fill()},r=l=>Math.max(.25,.95-(l-1)*.25);for(const{from:l,to:c,kind:h,distance:d}of Xy(this.fileLinks,s.id,a,o)){const[u,m]=[this.balls.get(l),this.balls.get(c)];u&&m&&i(u,m,h==="needs"?n.accent:n.arrowIn,r(d))}}drawLinks(e,n,s,a){if(this.boxAlpha<.98){e.globalAlpha=(1-this.boxAlpha)*.22,e.strokeStyle=n.accent,e.lineWidth=.7,e.beginPath();for(const[o,i]of this.fileLinks){const[r,l]=[this.balls.get(o),this.balls.get(i)];!r||!l||(e.moveTo(r.body.x,r.body.y),e.lineTo(l.body.x,l.body.y))}e.stroke()}if(!(!this.layout||this.boxAlpha<.02))for(const o of this.layout.links){const[i,r]=[this.boxes.get(o.from),this.boxes.get(o.to)],[l,c]=[this.layout.boxes.find(v=>v.name===o.to),this.layout.boxes.find(v=>v.name===o.from)];if(!i||!r||!l||!c)continue;const h=i.x+(o.x1-c.x)/c.width*i.width,d=i.y+i.height,u=r.x+(o.x2-l.x)/l.width*r.width,m=r.y,f=a!==void 0&&(o.from===a||o.to===a),p=a!==void 0&&!f,g=this.seen.ramp==="cool"&&this.seen.against.has(`${o.from}>${o.to}`),w=this.seen.threads.length>0?.2:.4;e.globalAlpha=this.boxAlpha*Math.min(i.alpha,r.alpha)*(s?.06:f?.95:p?.08:g?.85:w),e.strokeStyle=g?n.warn:f?n.accent:n.soft,e.lineWidth=Math.min(4,.8+Math.log2(o.count)*.7)*(f||g?1.4:1),e.setLineDash(o.typeOnly?[4,3]:[]);const b=Math.max(18,(m-d)/2);e.beginPath(),e.moveTo(h,d),e.bezierCurveTo(h,d+b,u,m-b,u,m-4),e.stroke(),e.setLineDash([]),e.fillStyle=e.strokeStyle,e.beginPath(),e.moveTo(u,m),e.lineTo(u-3.5,m-7),e.lineTo(u+3.5,m-7),e.closePath(),e.fill()}}}let gi;function qo(){return gi??=Promise.all([fetch("/data/architecture.json").then(t=>{if(!t.ok)throw new Error(`the history: ${t.status}`);return t.text()}),fetch("/data/coverage.json").then(t=>t.ok?t.json():null).catch(()=>null)]).then(([t,e])=>({read:Es(t),coverage:e})).catch(t=>{throw gi=void 0,t}),gi}const hb=60;function cb(t,e,n){const s=y("aside",{class:"architecture-details","aria-label":"Details"});let a="",o=0;s.addEventListener("click",r=>{const l=r.target instanceof Element?r.target.closest("button"):null;if(!l)return;const{file:c,box:h}=l.dataset;l.hasAttribute("data-back")?n(null):c?n({file:c}):h&&n({box:h})});const i=(r,l)=>{const c=`${r}|${JSON.stringify(l)}`;if(c===a)return;const h=s.querySelector("details")?.open??!1;s.innerHTML=Zm(t,r,l,e);const d=s.querySelector("details");d&&h&&a.endsWith(`|${JSON.stringify(l)}`)&&(d.open=!0),a=c};return{element:s,tell(r,l,c=!1){window.clearTimeout(o),c?i(r,l):o=window.setTimeout(()=>i(r,l),hb)},stop:()=>window.clearTimeout(o)}}const Gt=1100,db=.45,Wh="Point at a file for what it brings out; click a file or a box for its details.",ub={sizing:"neededBy",colour:"plain",together:!1,pointing:"1"};function Hh(t){const e=getComputedStyle(t),n=(s,a)=>e.getPropertyValue(s).trim()||a;return{ink:n("--ink","#16181c"),dim:n("--dim","#6b7280"),rule:n("--rule","#d8dbe1"),sunken:n("--sunken","#f2f4f8"),accent:n("--accent","#1a4b9c"),soft:n("--accent-soft","#6b83b8"),warn:n("--warn","#b4443c"),test:n("--hl-string","#2f6f4e"),arrowIn:n("--arrow-in","#c96a24"),heat:n("--heat-warm","#e08a5b"),heatTop:n("--heat-warm-top","#5c1609")}}function gf(t={}){return e=>{let n=!1,s=()=>{n=!0};return t.lead?.set(null),qo().then(({read:a,coverage:o})=>{n||(s=mb(e,a,o,t))}).catch(()=>{}),()=>s()}}function mb(t,e,n,s){const{history:a,snapshots:o}=e,i=n&&a.commits.findIndex(R=>R.sha===n.sha),r=n?new Map(Object.entries(n.lines)):null,l=o.map(Cs),c=new Map,h=(R,Y)=>{const me=`${R}:${Y}`;let pe=c.get(me);return pe||(pe=Do(o[R]??{modules:[],dependencies:[]},{tests:Y,width:Gt}),c.set(me,pe)),pe},d=o.length-1,u=window.matchMedia("(prefers-reduced-motion: reduce)").matches,m=new lb(Gt,u),{follow:f}=s;let p=f?.get()??d,g=!1,w={...ub,...s.lenses},b="boxes",v=!1,k=0,x=null,T=-1;m.pointing=w.pointing;const $=y("canvas",{class:"architecture-canvas","aria-label":"The source of this site: its files as balls, its folders as boxes, and arrows for what needs what"}),M=y("figcaption"),I=y("div",{class:"sparks-host"}),j=y("input",{type:"range",min:0,max:d,step:1,value:p,"aria-label":"Commit",hidden:f!==void 0}),N=y("button",{type:"button",hidden:f!==void 0},"▶ play the history"),C=y("button",{type:"button"},"tangle it"),B=y("input",{type:"checkbox"}),G=y("input",{type:"checkbox",checked:w.together}),S=(R,Y)=>y("option",{value:R,selected:!1},Y),P=(R,Y,me)=>{const pe=y("select",{"aria-label":R},...me.map(([Je,ni])=>S(Je,ni)));return pe.value=Y,pe},q=P("What a ball's size says",w.sizing,[["neededBy","needed by"],["needs","needs"],["reachedBy","reach"],["bridges","bridges"],["changes","changes"],["lines","lines"]]),H=P("What a ball's colour says",w.colour,[["plain","plain"],["heat","heat"],["exposure","exposure"],["stability","stability"]]),D=P("What pointing at a file shows",w.pointing,[["1","its arrows"],["2","arrows, 2 out"],["3","arrows, 3 out"],["all","all its arrows"],["group","its group"],["together","what changed with it"]]),Z=y("div",{class:"architecture-controls"},N,C,y("label",{},B," the tests"),y("label",{},G," what changed together"),j),ae=y("div",{class:"architecture-controls lenses"},y("label",{},"size: ",q),y("label",{},"colour: ",H),y("label",{},"pointing shows: ",D)),z=y("p",{class:"architecture-legend lenses-said"}),W=y("p",{class:"architecture-status"},Wh),se=cb(e,n,R=>re(R)),E=y("p",{class:"architecture-legend",hidden:!0},y("span",{class:"key file"}),"a file, as full as the tests run it",y("span",{class:"key untested"}),"a file no test reaches",y("span",{class:"key test"}),"a test"),F=(R,Y=!1)=>{p=Math.max(0,Math.min(d,R)),j.value=String(p);const me=o[p],pe=a.commits[p];if(!me||!pe)return;const Je=Jy(e,p,w);m.show(me,h(p,g),{untangling:Y,reached:g?xl(me):null,coverage:g&&p===i?r:null,sizes:Je.sizes,changed:p===T?null:new Set(a.changes[p]?.changed??[]),seen:Je}),T=p,s.lead?.set(p>=d?null:p),se.tell(p,x),J(),z.textContent=Je.said,M.innerHTML=nf(pe,l[p]??Cs(me)),I.innerHTML=af(l,p)},U=()=>new Map((o[p]?.modules??[]).map(R=>[R.id,R.path])),he=R=>"file"in R?R.file:R.box,J=()=>{const R=m.focused(),Y=m.hovered.path?void 0:m.hovered.box,me=R&&!R.test&&!R.typesOnly&&p===i?r?.get(R.path):void 0,pe=x?' · <span class="architecture-chosen">chosen: click it again, or press Esc, to let it go</span>':"";R&&(m.hovered.path||x&&"file"in x)?W.innerHTML=Vy(R.path,w.pointing,R.pointed,U(),me)+(m.hovered.path?"":pe):Y?W.innerHTML=`<code>${A(Y)}</code> · click for its details`:x?W.innerHTML=`<code>${A(he(x))}</code>${pe}`:W.textContent=Wh},ne=()=>getComputedStyle(Zs).gridTemplateColumns.trim().split(/\s+/).length>1,re=(R,Y=!1)=>{x=R,m.selected=R===null?{}:"file"in R?{path:R.file}:{box:R.box},se.tell(p,x,!0),J(),Y&&R&&!ne()&&se.element.scrollIntoView({block:"start",behavior:u?"auto":"smooth"})},ce=R=>{w={...w,...R},m.pointing=w.pointing,F(p)},Ae=R=>f?f.set(R>=d?null:R):F(R),un=R=>{v=R,N.textContent=v?"❚❚ pause":"▶ play the history",v&&p===d&&F(0),k=0};N.addEventListener("click",()=>un(!v)),C.addEventListener("click",()=>{b=b==="boxes"?"tangle":"boxes",m.setMode(b),C.textContent=b==="boxes"?"tangle it":"untangle it",b==="boxes"&&F(p,!0)}),B.addEventListener("change",()=>{g=B.checked,E.hidden=!g,F(p)}),G.addEventListener("change",()=>ce({together:G.checked})),q.addEventListener("change",()=>ce({sizing:q.value})),H.addEventListener("change",()=>ce({colour:H.value})),D.addEventListener("change",()=>ce({pointing:D.value})),j.addEventListener("input",()=>{un(!1),F(Number(j.value))});let Dt=p;const ei=f?.on(R=>{Dt=R??d})??(()=>{}),ti=R=>{const Y=I.querySelector("svg"),me=Y?.getScreenCTM();if(!Y||!me)return null;const pe=new DOMPoint(R.clientX,R.clientY).matrixTransform(me.inverse()).x,{x:Je,width:ni}=Y.viewBox.baseVal,eh=4;return Math.round((pe-Je-eh)/(ni-eh*2)*d)},Ks=R=>{const Y=ti(R);Y!==null&&(un(!1),Math.max(0,Math.min(d,Y))!==p&&Ae(Math.max(0,Math.min(d,Y))))};I.addEventListener("pointerdown",R=>{I.setPointerCapture(R.pointerId),Ks(R)}),I.addEventListener("pointermove",R=>{I.hasPointerCapture(R.pointerId)&&Ks(R)});const Vs=R=>{const Y=$.getBoundingClientRect();return[(R.clientX-Y.left)/Y.width*Gt,(R.clientY-Y.top)/Y.height*m.height]};$.addEventListener("mousemove",R=>{const[Y,me]=Vs(R),pe=$.dataset.hovered;m.hovered=m.hit(Y,me),$.style.cursor=m.hovered.path||m.hovered.box?"pointer":"",$.dataset.hovered=m.hovered.path??m.hovered.box??"",$.dataset.hovered!==pe&&J()}),$.addEventListener("mouseleave",()=>{m.hovered={},$.dataset.hovered="",J()}),$.addEventListener("click",R=>{const[Y,me]=Vs(R),pe=m.hit(Y,me),Je=pe.path?{file:pe.path}:pe.box?{box:pe.box}:null;re(Je&&x&&he(Je)===he(x)?null:Je,!0)});const Xs=R=>{R.key==="Escape"&&x&&re(null)};document.addEventListener("keydown",Xs);const Zs=y("div",{class:"architecture-stage"},y("div",{class:"architecture-view"},W,$,z,E),se.element);t.replaceChildren(y("figure",{class:"architecture-figure"},Z,ae,Zs,M,I)),F(p),se.tell(p,x,!0);const Qs=()=>{ei(),se.stop(),document.removeEventListener("keydown",Xs)},$t=$.getContext("2d");if(!$t)return Qs;const Wt=Ws($);let mn=Hh(t),Un=0,ea=performance.now(),fn=0,pn={width:0,height:0};const Ht=()=>{const R=window.devicePixelRatio||1,Y=$.clientWidth||Gt,me=Math.round(Y*m.height/Gt);Y===pn.width&&Math.abs(me-pn.height)<1||(pn={width:Y,height:me},$.width=Math.round(Y*R),$.height=Math.round(me*R),$.style.height=`${me}px`)};Ht(),window.addEventListener("resize",Ht);const Yn=R=>{fn=requestAnimationFrame(Yn);const Y=Math.min(.05,(R-ea)/1e3);ea=R,Wt.onScreen()&&(Un++%30===0&&(mn=Hh(t)),f&&Dt!==p&&F(Dt),v&&(k+=Y,k>=db&&(k=0,p>=d?un(!1):F(p+1))),m.step(Y),Ht(),$t.setTransform($.width/Gt,0,0,$.width/Gt,0,0),m.draw($t,mn))};return fn=requestAnimationFrame(Yn),()=>{cancelAnimationFrame(fn),Wt.stop(),Qs(),window.removeEventListener("resize",Ht)}}class wf{listeners=new Set;send(e){for(const n of[...this.listeners])n(e)}on(e){return this.listeners.add(e),()=>{this.listeners.delete(e)}}}class fb{at=null;moved=new wf;get(){return this.at}set(e){e!==this.at&&(this.at=e,this.moved.send(e))}on(e){return this.moved.on(e)}}const Te=new fb;function pb(t,e){return n=>{let s=null,a=null,o=!0,i=!1,r=()=>{};const l=(d=!1)=>{if(!s||i||!o&&!d)return;const u=Te.get()??s.read.history.commits.length-1;u!==a&&(n.innerHTML=t(s.read,u,s.coverage),a=u)},c=typeof IntersectionObserver=="function"?new IntersectionObserver(d=>{for(const u of d)o=u.isIntersecting;l()},{rootMargin:"200px"}):null;c?.observe(n);const h=Te.on(()=>l());return qo().then(d=>{i||(s=d,n.querySelector("figure")&&Te.get()===null&&(a=d.read.history.commits.length-1),l(!0),e&&(r=e(n,d.read)))}).catch(()=>{}),()=>{i=!0,h(),c?.disconnect(),r()}}}const gb=new Intl.DateTimeFormat("en-GB",{day:"numeric",month:"long",year:"numeric",timeZone:"Europe/Madrid"});function yf(t,e){const n=t[e];if(!n)return"";const s=e===t.length-1?`the last of ${t.length} commits`:`commit ${e+1} of ${t.length}`,a=A(n.sha);return`${s}: <a href="https://github.com/drpicox/david-rodenas.com/commit/${a}" target="_blank" rel="noopener noreferrer"><code>${a}</code></a> ${gb.format(new Date(n.date))} — ${A(n.subject)}`}const wb=450;function yb(t){Te.set(null);let e=[],n,s=!1;const a=y("p",{class:"shown-commit"});a.innerHTML=t.querySelector(".shown-commit")?.innerHTML??"";const o=y("button",{type:"button"},"▶ play the history"),i=y("input",{type:"range",min:0,max:0,step:1,value:0,"aria-label":"The commit every figure below shows"});t.replaceChildren(y("div",{class:"change-player"},o,i,a));const r=()=>e.length-1,l=u=>{const m=u??r();i.value=String(m),a.innerHTML=yf(e,m)},c=u=>{if(clearTimeout(n),s=u,o.textContent=u?"❚❚ pause":"▶ play the history",!u)return;(Te.get()??r())>=r()&&Te.set(0);const m=()=>{n=setTimeout(()=>{const f=(Te.get()??r())+1;Te.set(f>=r()?null:f),f>=r()?c(!1):m()},wb)};m()},h=Te.on(l);o.addEventListener("click",()=>c(!s)),i.addEventListener("input",()=>{c(!1);const u=Number(i.value);Te.set(u>=r()?null:u)});let d=!1;return qo().then(({read:u})=>{d||(e=u.history.commits,i.max=String(r()),l(Te.get()))}).catch(()=>{o.disabled=!0,i.disabled=!0}),()=>{d=!0,clearTimeout(n),h()}}function bb(t){let e=!1,n=null,s=null,a="";const o=y("select",{"aria-label":"The box whose couplings are drawn"}),i=y("div",{class:"coupling-picture"}),r=()=>{if(!n||e)return;const c=n.snapshots[Te.get()??n.snapshots.length-1];if(!c)return;const h=[...new Set(c.modules.filter(d=>!d.test).map(d=>le(d.path)))].sort((d,u)=>d.localeCompare(u));h.join()!==a&&(o.replaceChildren(...h.map(d=>y("option",{value:d},d))),a=h.join()),i.innerHTML=hf(c,s&&h.includes(s)?s:void 0),o.value=i.querySelector("svg.coupling")?.dataset.box??""};o.addEventListener("change",()=>{s=o.value,r()});const l=Te.on(r);return qo().then(c=>{e||(n=c.read,t.replaceChildren(y("label",{class:"coupling-choice"},"the box: ",o),i),r())}).catch(()=>{}),()=>{e=!0,l()}}const wi=3;function qh(t){const e=t.map(n=>n.split("/").pop()??n);return e.length>wi?`${e.slice(0,wi).join(", ")} and ${e.length-wi} more`:e.length>1?`${e.slice(0,-1).join(", ")} and ${e.at(-1)}`:e[0]??""}function vb(t,e,{changed:n,written:s}){const a=[n.length>0?`changed ${qh(n)}`:"",s.length>0?`wrote ${qh(s)}`:""].filter(Boolean).join("; ");return`${t??"the files now gone"}, ${Ze(e)}: ${a||"nothing"} — ${e.subject}`}function kb(t){const e=new Map,n=(a,o)=>{const i=`${a??""}@${o}`,r=e.get(i)??{changed:[],written:[]};return e.set(i,r),r};for(const a of t){if(a.test)continue;const o=lf(a);n(o,a.born).written.push(a.path);for(const i of a.changed)n(o,i).changed.push(a.path)}const s=({changed:a,written:o})=>({changed:[...a].sort(),written:[...o].sort()});return{get:(a,o)=>s(e.get(`${a??""}@${o}`)??{changed:[],written:[]})}}const $b="http://www.w3.org/2000/svg";function xb(t,e){const n=kb(e.lives),s=e.history.commits,a=h=>{const d=t.querySelector("svg.change-matrix"),u=d?.getScreenCTM();if(!d||!u)return null;const m=new DOMPoint(h.clientX,h.clientY).matrixTransform(u.inverse()),[f,p,g]=[Number(d.dataset.left),Number(d.dataset.step),Number(d.dataset.row)],w=Math.floor((m.x-f)/p);if(!(w>=0&&w<s.length))return null;const b=[...d.querySelectorAll("text.row")].find(v=>m.y>=Number(v.dataset.top)&&m.y<Number(v.dataset.top)+g);return{svg:d,at:w,x:f+w*p,row:b?{box:b.dataset.box||null}:null}},o=h=>{const d=t.querySelector(".changes-pointed");d&&(d.textContent=h)},i=(h,d,u)=>{if(t.querySelector("rect.pointed")?.remove(),!h)return;const m=document.createElementNS($b,"rect");m.setAttribute("class","pointed"),m.setAttribute("x",String(d)),m.setAttribute("y","0"),m.setAttribute("width",String(u)),m.setAttribute("height",String(h.viewBox.baseVal.height-20)),h.prepend(m)},r=h=>{const d=a(h),u=d&&s[d.at];if(!d||!u)return i(null,0,0),o("");i(d.svg,d.x,Number(d.svg.dataset.step)),o(d.row?vb(d.row.box,u,n.get(d.row.box,d.at)):`${Ze(u)} — ${u.subject}`)},l=()=>{i(null,0,0),o("")},c=h=>{const d=a(h);d&&Te.set(d.at>=s.length-1?null:d.at)};return t.addEventListener("pointermove",r),t.addEventListener("pointerleave",l),t.addEventListener("pointerdown",c),()=>{t.removeEventListener("pointermove",r),t.removeEventListener("pointerleave",l),t.removeEventListener("pointerdown",c)}}const Sb={"change-matrix":xb},Tb={"change-player":yb,"change-graph":gf({follow:Te,lenses:{sizing:"changes",colour:"heat",together:!0,pointing:"together"}}),...Object.fromEntries(Object.entries(mf).map(([t,e])=>[t,pb(e,Sb[t])])),"change-coupling":bb},zh="/data/architecture.json",Mb="/data/coverage.json";function Ab(t){try{return JSON.parse(t(Mb))}catch{return null}}const Eb={"change-graph":of,"change-player":t=>{const{history:e}=Es(t(zh));return`<p class="shown-commit">${yf(e.commits,e.commits.length-1)}</p>`},...Object.fromEntries(Object.entries(mf).map(([t,e])=>[t,n=>{const s=Es(n(zh));return e(s,s.history.commits.length-1,Ab(n))}]))};function zo(t,e){return{...t,snapshot:{modules:t.snapshot.modules.filter(n=>e.has(n.id)),dependencies:t.snapshot.dependencies.filter(({from:n,to:s})=>e.has(n)&&e.has(s))},...t.members&&{members:new Map([...t.members].filter(([n])=>e.has(n)))}}}const Ob={name:"around",title:"Around a file",role:"step",shelf:"This site",summary:"One file and the files around it, as many arrows out as asked: what it needs, what needs it, or both.",sentence:"Keep {file} and the files around it, up to {steps} arrows away, along {way}",inputs:[{name:"graph",label:"graph",type:"graph"},{name:"file",label:"file",type:"text",initial:"Feature.ts",hint:"words its path contains: the first file that does"},{name:"steps",label:"arrows out",type:"number",initial:1,editor:{kind:"number",min:1,max:12,step:1}},{name:"way",label:"along",type:"text",initial:"both",editor:{kind:"choice",choices:[{value:"needs",label:"what it needs"},{value:"needed",label:"what needs it"},{value:"both",label:"both"}]}}],outputs:[{name:"graph",label:"graph",type:"graph"}],run:t=>{const e=t.graph,n=String(t.file??""),s=e.snapshot.modules.find(l=>l.path.endsWith(`/${n}`)||l.path===n)??e.snapshot.modules.find(l=>l.path.includes(n));if(!s||n==="")throw new Error(`file: no ${e.of==="boxes"?"box":"file"}'s path has ${n||"nothing"} in it`);const a=String(t.way),o=new Map;for(const{from:l,to:c}of e.snapshot.dependencies)a!=="needed"&&o.set(l,[...o.get(l)??[],c]),a!=="needs"&&o.set(c,[...o.get(c)??[],l]);const i=new Set([s.id]);let r=[s.id];for(let l=0;l<Math.round(Number(t.steps))&&r.length>0;l+=1){r=r.flatMap(c=>(o.get(c)??[]).filter(h=>!i.has(h)));for(const c of r)i.add(c)}return{outputs:{graph:zo(e,i)},said:`${s.path} and ${i.size-1} around it`,settled:{file:s.path}}}},Ib={name:"arrows",title:"Its arrows",role:"step",shelf:"This site",summary:"A graph as the table of its arrows: what needs what, between which boxes, and whether all it needs is a type.",sentence:"Turn the graph into a table, a row an arrow",inputs:[{name:"graph",label:"graph",type:"graph"}],outputs:[{name:"table",label:"table",type:"table"}],run:t=>{const e=t.graph,n=new Map(e.snapshot.modules.map(i=>[i.id,i.path])),s=i=>e.of==="boxes"?i:le(i),a=e.snapshot.dependencies.map(({from:i,to:r,typeOnly:l})=>{const[c,h]=[n.get(i)??"",n.get(r)??""];return{from:c,to:h,"from box":s(c),"to box":s(h),crossing:s(c)===s(h)?"no":"yes","types only":l?"yes":"no"}});return{outputs:{table:{columns:[{name:"from",kind:"text",key:!0},{name:"to",kind:"text",key:!0},{name:"from box",kind:"text"},{name:"to box",kind:"text"},{name:"crossing",kind:"text",about:"yes when it goes from one box into another"},{name:"types only",kind:"text",about:"yes when all it needs is a type: an interface, not what implements it"}],rows:a}}}}},Cb={name:"boxes",title:"Into boxes",role:"step",shelf:"This site",summary:"Every file gathered into its box — a folder of the frame, or a feature — and the arrows between boxes, its files' measures added up.",sentence:"Gather every file into its box: a folder of the frame, or a feature",inputs:[{name:"graph",label:"graph",type:"graph"}],outputs:[{name:"graph",label:"graph",type:"graph"}],run:t=>{const e=t.graph;if(e.of==="boxes")return{outputs:{graph:e}};const n=[...new Set(e.snapshot.modules.map(c=>le(c.path)))].sort((c,h)=>c.localeCompare(h)),s=new Map(n.map((c,h)=>[c,h])),a=new Map(n.map((c,h)=>[h,[]]));for(const c of e.snapshot.modules)a.get(s.get(le(c.path))??0)?.push(c.id);const o=new Map(e.snapshot.modules.map(c=>[c.id,c.lines])),i=n.map((c,h)=>({id:h,path:c,lines:(a.get(h)??[]).reduce((d,u)=>d+(o.get(u)??0),0),test:!1})),r=Ds(e.snapshot,!0).map(c=>({from:s.get(c.from)??0,to:s.get(c.to)??0,typeOnly:c.typeOnly})),l=e.measured.filter(c=>c.column.kind==="number").map(c=>({column:{...c.column,about:`its files' ${c.column.name}, added up`},values:new Map([...a].map(([h,d])=>[h,d.reduce((u,m)=>u+Number(c.values.get(m)??0),0)]))}));return{outputs:{graph:{snapshot:{modules:i,dependencies:r},of:"boxes",members:a,measured:l,read:e.read,at:e.at}}}}};function Hr(t){return Es(t("/data/architecture.json"))}const Nb=t=>{const e=t.split(new RegExp("(?<=\\.)\\s"))[0]??t;return e.length>90?`${e.slice(0,89)}…`:e},jb={name:"commits",title:"Commits",role:"source",shelf:"This site",summary:"This site's history, a row a commit: when, what it said, how many files it changed, and the files, tests, lines and arrows after it.",sentence:"Take this site's history, a row a commit",inputs:[],outputs:[{name:"table",label:"table",type:"table"}],run:(t,{read:e})=>{const{history:n,snapshots:s}=Hr(e),a=n.commits.map((i,r)=>{const l=Cs(s[r]??{modules:[],dependencies:[]});return{commit:r,date:i.date.slice(0,10),changed:n.changes[r]?.changed.length??0,files:l.files,tests:l.tests,lines:l.lines,arrows:l.arrows,crossing:l.crossing,tested:l.tested,subject:Nb(i.subject)}});return{outputs:{table:{columns:[{name:"commit",kind:"number",key:!0,about:"its place in the history, from 0"},{name:"date",kind:"text"},{name:"changed",kind:"number",about:"the files it changed"},{name:"files",kind:"number",about:"the files that ship, after it"},{name:"tests",kind:"number"},{name:"lines",kind:"number"},{name:"arrows",kind:"number",about:"the arrows between files that ship"},{name:"crossing",kind:"number",about:"the arrows from one box into another"},{name:"tested",kind:"number",about:"the files a test imports directly"},{name:"subject",kind:"text"}],rows:a,credits:[{said:"This site's own history, read by the TypeScript compiler at every commit."}]}}}}};function Lb(t){const e=new Map,n=new Map;for(const{from:a,to:o}of t.dependencies)a!==o&&(e.set(o,(e.get(o)??new Set).add(a)),n.set(a,(n.get(a)??new Set).add(o)));const s=a=>new Map(t.modules.map(o=>[o.id,a.get(o.id)?.size??0]));return{neededBy:s(e),needs:s(n)}}function js(t){const{snapshot:e}=t,{neededBy:n,needs:s}=Lb(e),a=t.of==="boxes",o=[a?{name:"box",kind:"text",key:!0}:{name:"file",kind:"text",key:!0},...a?[{name:"files",kind:"number"}]:[{name:"box",kind:"text"}],{name:"lines",kind:"number"},...a?[]:[{name:"test",kind:"text"}],{name:"needed",kind:"number",about:`the ${t.of} that need it`},{name:"needs",kind:"number",about:`the ${t.of} it needs`},...t.measured.map(l=>l.column)],i=e.modules.map(l=>({...a?{box:l.path,files:t.members?.get(l.id)?.length??0}:{file:l.path,box:le(l.path)},lines:l.lines,...!a&&{test:l.test?"yes":"no"},needed:n.get(l.id)??0,needs:s.get(l.id)??0,...Object.fromEntries(t.measured.map(c=>[c.column.name,c.values.get(l.id)??null]))})),r=t.read.history.commits[t.at];return{columns:o,rows:i,credits:r?[{said:`This site's source at commit ${r.sha.slice(0,7)}, of ${Ze(r)} ${r.date.slice(0,4)}.`}]:[]}}const Pb={name:"files",title:"As a table",role:"step",shelf:"This site",summary:"A graph as the table of its files, or boxes: path, box, lines, how many need it and it needs, and every column measured on the way.",sentence:"Turn the graph into a table, a row a file",inputs:[{name:"graph",label:"graph",type:"graph"}],outputs:[{name:"table",label:"table",type:"table"}],run:t=>({outputs:{table:js(t.graph)}})},bn=(t,e)=>typeof t=="number"?t-Number(e):t.localeCompare(e),Ke=t=>t!=null&&t!=="",Gh=t=>t.split(/[\s,]+/).filter(Boolean),yi=(t,e)=>typeof t=="number"?t===Number(e):t===e,it={equals:{label:"equals",asks:"one",test:(t,e)=>Ke(t)&&yi(t,e.trim())},differs:{label:"differs from",asks:"one",test:(t,e)=>Ke(t)&&!yi(t,e.trim())},below:{label:"is below",asks:"one",test:(t,e)=>Ke(t)&&bn(t,e)<0},"at-most":{label:"is at most",asks:"one",test:(t,e)=>Ke(t)&&bn(t,e)<=0},above:{label:"is above",asks:"one",test:(t,e)=>Ke(t)&&bn(t,e)>0},"at-least":{label:"is at least",asks:"one",test:(t,e)=>Ke(t)&&bn(t,e)>=0},between:{label:"is between",asks:"two",test:(t,e)=>{if(!Ke(t))return!1;const[n="",s=""]=Gh(e),a=i=>i===""||bn(t,i)>=0,o=i=>i===""||bn(t,i)<=0;return a(n)&&o(s)||s!==""&&a(s)&&o(n)}},"one-of":{label:"is one of",asks:"several",test:(t,e)=>Ke(t)&&Gh(e).some(n=>yi(t,n))},contains:{label:"contains",asks:"words",test:(t,e)=>Ke(t)&&String(t).toLowerCase().includes(e.toLowerCase())},"has-a-value":{label:"has a value",asks:"nothing",test:t=>Ke(t)},"is-empty":{label:"is empty",asks:"nothing",test:t=>!Ke(t)}};function Tl(t,e,n,s){const a=it[String(n)];if(!a)throw new Error(`is: there is no test ${String(n)}: there are ${Object.keys(it).join(", ")}`);const o=String(s??"");return a.asks!=="nothing"&&o.trim()===""?{rows:t,asked:!1}:{rows:t.filter(i=>a.test(i[e],o)),asked:!0}}function bf(t,e){let n;for(const s of t.rows){const a=s[e];typeof a=="number"&&(n===void 0||a<n)&&(n=a)}return n}function qr(t,e){try{return e(t===void 0||t===""?void 0:String(t))}catch{return}}function vf(t,e,n,s,a){if(e==="column")return Fb(t,n.column,s,a);if(e==="is")return Bb(t,n,s,a)}function Fb(t,e,n,s){const a=it[String(n.is)],o=String(n.value??"").trim();if(!a||a.asks==="nothing"||o==="")return;const i=qr(n.column,s),r=qr(e,s);if(!r||r.name===i?.name)return;const l=eo(i?.name??String(n.column??""),String(n.is),o),c=t.rows.every(d=>it["has-a-value"]?.test(d[r.name],""))?"keeping every row":`keeping every row with a value of ${r.name}`,h=r.kind==="number"?bf(t,r.name):void 0;return h===void 0?{values:{is:"has-a-value",value:void 0},was:l,now:`${eo(r.name,"has-a-value")}, ${c}`}:{values:{is:"at-least",value:String(h)},was:l,now:`${eo(r.name,"at-least",String(h))}, ${c}`}}function Bb(t,e,n,s){const a=it[String(e.is)],o=String(e.value??"").trim();if(!a||a.asks==="nothing"||o===""||t.rows.length===0)return;const i=qr(e.column,s);if(!(!i||Tl(t.rows,i.name,e.is,o).rows.length>0))return{values:{value:void 0},was:eo(i.name,String(n.is),String(n.value??"").trim()),now:`keeping every row until a value is chosen, as no row's ${i.name} ${a.label} ${o}`}}function eo(t,e,n=""){const s=it[e]?.asks==="two"?n.split(/[\s,]+/).filter(Boolean):[];return s.length===1?`${t} is from ${s[0]} on`:[t,it[e]?.label??e,s.length>1?s.slice(0,2).join(" and "):n].filter(a=>a!=="").join(" ")}function Q(t,e,n,s={}){if(e!==void 0&&e!==""){const i=t.columns.find(r=>r.name===e);if(!i)throw new Error(`${n}: the table has no column ${e} — it has ${t.columns.map(r=>r.name).join(", ")}`);if(s.numeric&&i.kind!=="number")throw new Error(`${n}: ${e} holds words, and this needs numbers`);return i}const a=t.columns.filter(i=>(!s.numeric||i.kind==="number")&&!s.besides?.includes(i.name)),o=(s.measured?a.find(i=>!i.key):void 0)??a[0];if(!o)throw new Error(`${n}: the table has no column ${s.numeric?"of numbers":"left"}`);return o}const Rb={name:"keep-files",title:"Keep files",role:"step",shelf:"This site",summary:"Only the files whose column is as asked — changed ten times or more, of one group, needed by many — kept as a graph, to measure and draw.",words:["filter","where","select"],sentence:"Keep the files where {column} {is}[ {value}]",inputs:[{name:"graph",label:"graph",type:"graph"},{name:"column",label:"column",type:"text",optional:!0,editor:{kind:"column",of:"graph"}},{name:"is",label:"is",type:"text",initial:"at-least",editor:{kind:"choice",choices:Object.entries(it).map(([t,e])=>({value:t,label:e.label}))}},{name:"value",label:"value",type:"text",initial:"",editor:{kind:"values",of:"graph",column:"column",test:"is"},hint:"a number or a word; two, for between; several, for one of"}],outputs:[{name:"graph",label:"graph",type:"graph"}],run:t=>{const e=t.graph,n=js(e),s=Q(n,t.column,"column",{measured:!0}),{rows:a,asked:o}=Tl(n.rows,s.name,t.is,t.value),i=n.columns[0]?.name??"file",r=new Map(e.snapshot.modules.map(c=>[c.path,c.id])),l=new Set(a.flatMap(c=>r.get(String(c[i]))??[]));return{outputs:{graph:zo(e,l)},said:`${l.size} of ${e.snapshot.modules.length} ${e.of}${o?"":" · choose a value"}`,settled:{column:s.name}}},refit:(t,e,n)=>{const s=n.graph;if(!s)return;const a=js(s);return vf(a,t,e,n,o=>Q(a,o,"column",{measured:!0}))}},Db={name:"knot",title:"The knot",role:"step",shelf:"This site",summary:"Only the files of a core at least as deep as asked — the deepest, left to it: the files that hold each other up (Seidman, 1983).",sentence:"Keep only the files of the knot[, at least {depth} deep]",inputs:[{name:"graph",label:"graph",type:"graph"},{name:"depth",label:"at least",type:"number",optional:!0,editor:{kind:"number",min:1,max:20,step:1}}],outputs:[{name:"graph",label:"graph",type:"graph"}],run:t=>{const e=t.graph,n=te.cores(e.snapshot),s=Math.max(0,...n.values()),a=t.depth===void 0?s:Math.round(Number(t.depth)),o=new Set([...n].filter(([,i])=>i>=a).map(([i])=>i));return{outputs:{graph:zo(e,o)},said:`core ${a} or deeper: ${o.size} ${e.of}; the deepest is ${s}`,settled:{depth:a}}}},_t=t=>e=>t(e.snapshot),_h=t=>e=>{const n=t(e);return e.of==="files"||!e.members?n:new Map([...e.members].map(([s,a])=>[s,a.reduce((o,i)=>o+(n.get(i)??0),0)]))},bi={pagerank:{label:"PageRank",about:"how much it is needed by what is itself needed (Brin and Page, 1998)",of:_t(te.pageRank)},bridges:{label:"bridges",about:"the share of the shortest ways between two others that pass through it (Freeman, 1978)",of:_t(te.bridges)},reach:{label:"reach",about:"how many others a change to it could reach, as far as the arrows go",of:_t(te.reach)},core:{label:"core",about:"how deep in the knot it sits: its core number (Seidman, 1983)",of:_t(te.cores)},stack:{label:"stack",about:"the arrows of the longest chain of what it needs",of:_t(te.heights)},closeness:{label:"closeness",about:"how near it is to the rest, the arrows read either way (Freeman, 1978)",of:_t(t=>te.paths(t).closeness)},clustering:{label:"clustering",about:"the share of its neighbours that are neighbours of each other",of:_t(t=>te.clustering(t).local)},group:{label:"group",about:"the group the arrows gather it into, found by the Louvain method (Blondel and others, 2008)",kind:"text",of:t=>new Map([...te.groups(t.snapshot)].map(([e,n])=>[e,`group ${n+1}`]))},changes:{label:"changes",about:"the commits that changed it so far, sweeps left out",of:_h(t=>ff(t.read.lives,t.at,bt(t.read.history)))},heat:{label:"heat",about:"how lately it changed: a change counts one, halving every six commits",of:_h(t=>wl(t.read.lives,t.at,6,bt(t.read.history)))}},Wb={name:"measure",title:"Measure",role:"statistic",shelf:"This site",summary:"One more column for every file: PageRank, bridges, reach, core, stack, closeness, clustering, group — or how often and how lately it changed.",sentence:"Measure each file by {what}",inputs:[{name:"graph",label:"graph",type:"graph"},{name:"what",label:"what",type:"text",initial:"pagerank",editor:{kind:"choice",choices:Object.entries(bi).map(([t,e])=>({value:t,label:e.label}))}}],outputs:[{name:"graph",label:"graph",type:"graph"}],run:t=>{const e=t.graph,n=String(t.what),s=bi[n];if(!s)throw new Error(`what: there is no measure ${n}: there are ${Object.keys(bi).join(", ")}`);const a={name:n,kind:s.kind??"number",about:s.about},o=new Map(e.snapshot.modules.map(i=>[i.id,s.of(e).get(i.id)??null]));return{outputs:{graph:{...e,measured:[...e.measured.filter(i=>i.column.name!==n),{column:a,values:o}]}},said:`+ ${s.label}`}}};function oe(t,{signed:e=!1}={}){if(!Number.isFinite(t))return"—";const n=Math.abs(t),s=Number.isInteger(t)?0:n>=100?1:n>=1?2:Math.max(0,2-Math.floor(Math.log10(n))),a=String(Number(n.toFixed(s)));return a==="0"?a:t<0?`−${a}`:e?`+${a}`:a}const Uh=[["files","files","the files that ship"],["arrows","arrows","files that need another, each pair once"],["density","density","the arrows there are over the arrows there could be"],["clustering","clustering","how much a file's neighbours are neighbours of each other, on average"],["path","mean path","the mean of the shortest ways between two files"],["small-world","small world","the clustering over a random network's, over the paths over a random network's (Humphries and Gurney, 2008)"],["core","deepest core","how deep the knot is"],["stack","tallest stack","the longest chain of what needs what, in arrows"],["modularity","modularity","how much the groups the arrows make keep their arrows inside (Newman and Girvan, 2004)"]],Hb={name:"network",title:"Network figures",role:"statistic",shelf:"This site",summary:"The graph in the figures network science reads any network by: files, arrows, density, clustering, mean path, small-world-ness, core, stack, modularity.",sentence:"Measure the whole graph in the figures network science reads any network by",inputs:[{name:"graph",label:"graph",type:"graph"}],outputs:[...Uh.map(([t,e])=>({name:t,label:e,type:"number"})),{name:"table",label:"as a table",type:"table"}],run:t=>{const{snapshot:e}=t.graph,n=vl(e),s={files:n.files,arrows:n.arrows,density:n.density,clustering:n.clustering,path:n.meanPath,"small-world":n.smallWorld,core:n.deepestCore,stack:n.tallest,modularity:Br(e,te.groups(e))},a={columns:[{name:"figure",kind:"text",key:!0},{name:"value",kind:"number"},{name:"what",kind:"text"}],rows:Uh.map(([o,i,r])=>({figure:i,value:s[o],what:r}))};return{outputs:{...s,table:a},said:`${n.files} files · small world ${oe(n.smallWorld)}`}}};function qb(t,e){return e.includes("*")?new RegExp(`^${e.split("*").map(s=>s.replace(/[.+?^${}()|[\]\\]/g,"\\$&")).join(".*")}$`).test(t):t.includes(e)}const zb={name:"only-files",title:"Only some files",role:"step",shelf:"This site",summary:"Only the files whose path is as asked — words it contains, or a pattern with stars, as platform/* — or every file but those.",words:["filter","path","folder","exclude"],sentence:"Keep {keep} files whose path matches {path}",inputs:[{name:"graph",label:"graph",type:"graph"},{name:"path",label:"path",type:"text",initial:"platform/",hint:"words the path contains, or a pattern with stars: features/*/browser/*"},{name:"keep",label:"keep",type:"text",initial:"matching",editor:{kind:"choice",choices:[{value:"matching",label:"those"},{value:"others",label:"all but those"}]}}],outputs:[{name:"graph",label:"graph",type:"graph"}],run:t=>{const e=t.graph,n=String(t.path??""),s=t.keep!=="others",a=new Set(e.snapshot.modules.filter(o=>qb(o.path,n)===s).map(o=>o.id));return{outputs:{graph:zo(e,a)},said:`${a.size} of ${e.snapshot.modules.length} ${e.of}`}}};function kf(t){return t.replace(/\s*[\r\n]\s*/g," ")}const ke={pin:{name:"caption",label:"caption",type:"text",optional:!0,editor:{kind:"text"},hint:"words of your own, said under the picture",dial:!1},under(t,e){const n=e==null?"":kf(String(e)).trim();return n===""?t:{...t,words:n}}};function Gn(t){return(t.credits??[]).map(e=>e.refreshed?`${e.said} Brought up to date ${e.refreshed}.`:e.said)}const $f=t=>t==null||t===!1?"":Array.isArray(t)?t.map($f).join(""):typeof t=="object"?t.html:A(String(t));function L(t,e={},...n){const s=Object.entries(e).flatMap(([o,i])=>i==null||i===!1?[]:i===!0?[` ${o}`]:[` ${o}="${A(String(i))}"`]).join(""),a=n.map($f).join("");return{html:`<${t}${s}>${a}</${t}>`}}const Ut=t=>Math.round(t*10)/10;function Gb(t,e,n,s,a){const o=t.dependencies.flatMap(({from:r,to:l})=>{const[c,h]=[e.get(r),e.get(l)];return c&&h?[`M${Ut(c.x)} ${Ut(c.y)}L${Ut(h.x)} ${Ut(h.y)}`]:[]}).join(""),i=t.modules.map(r=>{const l=e.get(r.id)??{x:0,y:0},c=n.fills?.get(r.id);return L("circle",{class:["ball",r.test?"test":"",n.classes?.get(r.id)??""].filter(Boolean).join(" "),cx:Ut(l.x),cy:Ut(l.y),r:Ut(n.radii?.get(r.id)??3),style:c?`fill: ${c}`:void 0},L("title",{},r.path))});return L("svg",{class:"architecture tangle",viewBox:`0 0 ${s} ${a}`,role:"img","aria-label":`${t.modules.length} nodes tangled by ${t.dependencies.length} arrows`},L("path",{class:"thread",d:o}),L("g",{class:"balls"},i)).html}const _b=5,Ub=6e7,Yh=2,Jh=16;function Yb(t,e,n){const[s,a]=[e*Yh,n*Yh],o=t.modules.length,i=new Map([...t.modules].sort((b,v)=>b.path.localeCompare(v.path)).map((b,v)=>[b.id,v])),r=t.modules.map(b=>{const v=((i.get(b.id)??0)+.5)/Math.max(1,o),[k,x]=[v*_b*Math.PI*2,(.12+.88*v)*Math.min(e,n)*.45];return{x:s/2+Math.cos(k)*x,y:a/2+Math.sin(k)*x,vx:0,vy:0}}),l=new Map(t.modules.map((b,v)=>[b.id,v])),c=t.dependencies.flatMap(({from:b,to:v})=>{const[k,x]=[l.get(b),l.get(v)];return k!==void 0&&x!==void 0&&k!==x?[[k,x]]:[]}),h=Math.max(60,Math.min(400,Math.round(Ub/Math.max(1,o*o))));for(let b=0;b<h;b+=1)pf(r,c,{width:s,height:a,heat:Math.exp(-b/h*2.5)});const d=r.map(b=>b.x),u=r.map(b=>b.y),[m,f]=[Math.min(...d),Math.min(...u)],p=Math.min((e-Jh*2)/Math.max(1,Math.max(...d)-m),(n-Jh*2)/Math.max(1,Math.max(...u)-f),1),[g,w]=[(e-(Math.max(...d)-m)*p)/2,(n-(Math.max(...u)-f)*p)/2];return new Map(t.modules.map((b,v)=>[b.id,{x:g+((r[v]?.x??0)-m)*p,y:w+((r[v]?.y??0)-f)*p}]))}const vi=1100,Kh=760,Jb={boxes:[2.2,6],tangle:[2.4,10]},Kb=900,Vb={name:"picture",title:"Picture of the source",role:"paint",shelf:"This site",summary:"The graph drawn in its boxes, or tangled, each ball as big as one column and coloured by another.",sentence:"Draw the files {layout}[, each as big as {size}][, coloured by {colour}][, captioned {caption}]",inputs:[{name:"graph",label:"graph",type:"graph"},{name:"size",label:"as big as",type:"text",optional:!0,editor:{kind:"column",of:"graph",numeric:!0}},{name:"colour",label:"coloured by",type:"text",optional:!0,editor:{kind:"column",of:"graph"}},{name:"layout",label:"drawn",type:"text",initial:"boxes",editor:{kind:"choice",choices:[{value:"boxes",label:"in boxes"},{value:"tangle",label:"tangled"}]}},ke.pin],outputs:[],run:t=>{const e=t.graph,n=js(e),s=n.columns[0]?.name??"file",a=new Map(e.snapshot.modules.map(I=>[I.path,I.id])),o=I=>new Map(n.rows.map(j=>[a.get(String(j[s]))??-1,j[I]??null])),i=t.layout==="tangle",[r,l]=Jb[i?"tangle":"boxes"],c=t.size?Q(n,t.size,"as big as",{numeric:!0}):void 0,h=c?o(c.name):void 0,d=h?Math.max(1e-9,...[...h.values()].map(I=>typeof I=="number"?I:0)):1,u=h&&new Map([...h].map(([I,j])=>[I,r+(l-r)*Math.sqrt(Math.max(0,Number(j??0))/d)])),m=t.colour?Q(n,t.colour,"coloured by"):void 0,f=m?o(m.name):void 0,p=f?[...f.values()].filter(I=>typeof I=="number"):[],[g,w]=[Math.min(...p),Math.max(...p)],b=m?.kind==="text"&&f?[...new Set([...f.values()].map(String))].sort((I,j)=>I.localeCompare(j,void 0,{numeric:!0})):[],v=I=>Math.round(30+70*Math.sqrt((I-g)/Math.max(1e-9,w-g))),k=m?.kind==="number"&&f?new Map([...f].flatMap(([I,j])=>typeof j=="number"?[[I,`color-mix(in srgb, var(--bp-heat) ${v(j)}%, var(--paper))`]]:[])):void 0,x=b.length>0&&f?new Map([...f].map(([I,j])=>[I,`bp-s${b.indexOf(String(j))%8}`])):void 0,T={...u&&{radii:u},...k&&{fills:k},...x&&{classes:x}};if(i&&e.snapshot.modules.length>Kb)throw new Error(`${e.snapshot.modules.length} ${e.of} are too many to tangle here: keep some first`);const $=i?Gb(e.snapshot,Yb(e.snapshot,vi,Kh),T,vi,Kh):sf(Do(e.snapshot,{tests:!0,width:vi}),T),M=[`${e.snapshot.modules.length} ${e.of}`,c&&`as big as ${c.name}`,m&&`coloured by ${m.name}`].filter(Boolean).join(", ");return{painting:ke.under({html:`<div class="bp-picture">${$}</div>`,caption:M,credits:Gn(n)},t.caption)}}},Xb={modules:[],dependencies:[]},Zb={name:"source",title:"The source",role:"source",shelf:"This site",summary:"This site's own source as a graph, at any commit of its history: a node a file, an arrow a file that needs another.",plain:{summary:"This site's own source as a graph, at any commit of its history: a ball a file, an arrow a file that needs another."},sentence:"Take this site's source as a graph[, at {commit}][, {tests}]",inputs:[{name:"commit",label:"commit",type:"number",optional:!0,editor:t=>{const{history:e}=Hr(t),n=e.commits.length-1;return{kind:"number",min:0,max:n,step:1,show:s=>e.commits[s]?`${Ze(e.commits[s])}, ${s===n?"the last":`commit ${s+1} of ${n+1}`}`:""}},hint:"which commit of the history, counted from 0; the last when left empty"},{name:"tests",label:"with the tests",type:"flag",initial:!1,editor:{kind:"flag"}}],outputs:[{name:"graph",label:"graph",type:"graph"}],run:(t,{read:e})=>{const n=Hr(e),s=n.snapshots.length-1,a=t.commit===void 0?s:Math.round(Number(t.commit));if(a<0||a>s)throw new Error(`commit: the history runs from 0 to ${s}`);const o=n.snapshots[a]??Xb,i=new Set(o.modules.filter(h=>t.tests===!0||!h.test).map(h=>h.id)),r={modules:o.modules.filter(h=>i.has(h.id)),dependencies:o.dependencies.filter(({from:h,to:d})=>i.has(h)&&i.has(d))},l={snapshot:r,of:"files",measured:[],read:n,at:a},c=n.history.commits[a];return{outputs:{graph:l},settled:{commit:a},said:`${r.modules.length} files · ${r.dependencies.length} arrows${c?` · ${Ze(c)}`:""}`}}},Qb=[Zb,jb,Wb,zb,Rb,Ob,Db,Cb,Pb,Ib,Hb,Vb],ev={name:"graph",label:"a graph",colour:"--bp-graph",describe:t=>{const{snapshot:e,of:n}=t;return`${e.modules.length} ${n} · ${e.dependencies.length} arrows`},becomes:{table:t=>js(t)}},tv={name:"architecture",apps:{architecture:gf({lead:Te}),...Tb},stills:{architecture:of,...Eb},nodes:Qb,pinTypes:[ev]},nv=[{name:"llave de laton",kind:"key",value:111},{name:"cristal magico",kind:"key",value:1112},{name:"llave de casa",kind:"key",value:1314},{name:"llave de la verja",kind:"key",value:2636},{name:"llave del puente",kind:"key",value:3444},{name:"llave del gnomo",kind:"key",value:4636},{name:"barca",kind:"key",value:3233},{name:"llave de la despensa",kind:"key",value:2010},{name:"diario",kind:"weapon",value:1},{name:"matamoscas",kind:"weapon",value:2},{name:"espada de madera",kind:"weapon",value:4},{name:"espada",kind:"weapon",value:8},{name:"espada venenosa",kind:"weapon",value:12},{name:"Thurmei",kind:"weapon",value:16},{name:"camisa",kind:"shield",value:2},{name:"escudo de madera",kind:"shield",value:4},{name:"escudo de escamas",kind:"shield",value:8},{name:"escudo",kind:"shield",value:12},{name:"Rharmei",kind:"shield",value:16},{name:"caramelo",kind:"food",value:2},{name:"judia",kind:"food",value:4},{name:"manzana",kind:"food",value:8},{name:"naranja",kind:"food",value:12},{name:"pocima",kind:"food",value:16}],sv=[{name:"mosca acida",attack:4,defence:0,drops:"cristal magico"},{name:"mosca",attack:0,defence:0,drops:"caramelo"},{name:"mosquito",attack:2,defence:0,drops:"matamoscas"},{name:"polilla",attack:1,defence:1,drops:"camisa"},{name:"cucaracha",attack:1,defence:1,drops:"llave de casa"},{name:"raton",attack:2,defence:2,drops:"judia"},{name:"rana venenosa",attack:2,defence:1,drops:"espada de madera"},{name:"planta carnivora",attack:1,defence:3,drops:"escudo de madera"},{name:"raton salvaje",attack:3,defence:3,drops:"llave de la verja"},{name:"escorpion dorado",attack:12,defence:2,drops:"espada venenosa"},{name:"trucha",attack:3,defence:3,drops:"manzana"},{name:"trucha asesina",attack:4,defence:7,drops:"escudo de escamas"},{name:"minimonstruo aquatico",attack:8,defence:4,drops:"llave del puente"},{name:"lobo",attack:8,defence:6,drops:"manzana"},{name:"lobo asesino",attack:12,defence:7,drops:"escudo"},{name:"ogro",attack:6,defence:10,drops:"naranja"},{name:"gnomo de puente",attack:11,defence:11,drops:"llave del gnomo"},{name:"murcielago",attack:8,defence:8,drops:"judia"},{name:"aranya",attack:14,defence:4,drops:"Thurmei"},{name:"vampiro",attack:12,defence:13,drops:"Rharmei"},{name:"aranya gigante",attack:14,defence:14,drops:"barca"},{name:"monstruo aquatico enorme",attack:32,defence:15,drops:"llave de la despensa"}],av={"0,0":{name:"Bienvenida",exits:[-1,-1,0,-1],holds:"diario",text:`Bienvenido a este juego de aventura. 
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
sus otros habitantes.`}},ov={items:nv,monsters:sv,rooms:av},{items:iv,monsters:rv,rooms:lv}=ov,Ml={"llave de laton":"brass key","cristal magico":"magic crystal","llave de casa":"house key","llave de la verja":"gate key","llave del puente":"bridge key","llave del gnomo":"gnome's key",barca:"boat","llave de la despensa":"pantry key",diario:"newspaper",matamoscas:"fly swatter","espada de madera":"wooden sword",espada:"sword","espada venenosa":"poisoned sword",Thurmei:"Thurmei",camisa:"shirt","escudo de madera":"wooden shield","escudo de escamas":"scale shield",escudo:"shield",Rharmei:"Rharmei",caramelo:"sweet",judia:"bean",manzana:"apple",naranja:"orange",pocima:"potion"},xf={"mosca acida":"acid fly",mosca:"fly",mosquito:"mosquito",polilla:"moth",cucaracha:"cockroach",raton:"mouse","rana venenosa":"poison frog","planta carnivora":"carnivorous plant","raton salvaje":"wild mouse","escorpion dorado":"golden scorpion",trucha:"trout","trucha asesina":"killer trout","minimonstruo aquatico":"small water monster",lobo:"wolf","lobo asesino":"killer wolf",ogro:"ogre","gnomo de puente":"bridge gnome",murcielago:"bat",aranya:"spider",vampiro:"vampire","aranya gigante":"giant spider","monstruo aquatico enorme":"enormous water monster"},hv={Bienvenida:"Welcome","Usa las llaves":"Use the keys","Comedor sur":"Dining room, south",Salita:"Sitting room","Huerto de pepinos":"Cucumber patch","Huerto de tomates":"Tomato patch",Caminito:"Little path",Despensa:"Pantry","Aprende a atacar":"Learn to attack",Comedor:"Dining room",Recibidor:"Hall",Patio:"Yard","Huerto de Judias":"Bean patch",Manzanos:"Apple trees",Ciruelos:"Plum trees",Banyo:"Bathroom",Habitacion:"Bedroom","Comedor norte":"Dining room, north",Cocina:"Kitchen","Huerto de calabazas":"Pumpkin patch",Naranjos:"Orange trees",Entrada:"Gate",Nogal:"Walnut trees",Cueva:"Cave","Lago interno":"Underground lake","Centro del lago":"Middle of the lake","Rio salvaje":"Wild river",Rio:"River","Bosque oscuro":"Dark forest","Rio oscuro":"Dark river","Bosque tenebroso":"Gloomy forest","Bosque sombrio":"Shadowy forest","Bosque humedo":"Damp forest",Bosque:"Forest","Claro del Bosque":"Forest clearing","Puente del bosque":"Forest bridge"},et=`The tunnel of the dark, gloomy cave goes on. The walls are damp and
water can be heard running somewhere far off. Walk carefully, or you
will slip or trip.`,Xn=`The forest stretches out, dark and mysterious. The light blurs
through the leaves. You can hear the animals and the forest's other
inhabitants.`,ki=`Though it is day, barely a glimmer of light gets in. Bushes, trees
and brambles make the going hard. Something moves in the dark.`,Vh=`Little light comes through the leaves of the trees. Brambles and
bushes give way to a small stream. Something moves in the dark.`,cv={"0,0":`Welcome to this adventure game.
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
the apples, they are hardy and get you through the winters.`,"3,0":et,"3,1":et,"3,2":`An immense underground lake opens up before you. It is dark and you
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
but something stirs beneath the surface.`,"4,0":et,"4,1":et,"4,2":et,"4,3":ki,"4,4":`The north bank of the river is dismal. Strange noises can be heard,
and you sense a curse. Here is the bridge that crosses to the south
bank; the air feels hostile and urges you across.`,"4,5":`The river flows under the rocks and the roots of the forest's trees.
The sounds of the forest grow louder and you feel watched.`,"4,6":`A gap between brambles and bushes lets you into the gloomy forest.
Light is scarce and the shadows are threatening.`,"4,7":ki,"5,0":`The tunnel of the dark, gloomy cave goes on. A great cobweb blocks
the way south. One careless move could make you its prey.`,"5,1":et,"5,2":`The tunnel of the dark, gloomy cave goes on. The walls are damp, and
the sound of water grows louder. Walk carefully, or you will slip or
trip.`,"5,3":`The forest is dark, and beside you you have found a great wall of
solid rock to the west: the mountain, probably.`,"5,4":Vh,"5,5":Xn,"5,6":`The forest stretches out, dark and mysterious. You are in a small
clearing where the sky can be seen. You notice the forest is
restless.`,"5,7":Xn,"6,0":et,"6,1":et,"6,2":`You are inside the cave; it is dark and gloomy. The walls are damp and
water can be heard running somewhere far off. You try to look ahead,
but it seems to have no end.`,"6,3":`The forest is dark, and beside you you have found a great wall of
solid rock to the west: the mountain, probably. You notice the rock
is damp; there is very likely a cave.`,"6,4":`Little light comes through the leaves of the trees. Brambles and
bushes give way to a small stream. A bridge crosses the stream to the
eastern part of the forest; there, under a tree, is the house of a
troll you will have to get past if you want to go east.`,"6,5":ki,"6,6":`The forest stretches out, dark, mysterious and restless. You are in a
small clearing where the sky can be seen.`,"6,7":`In this part of the forest the light begins to fail. Tangles of
bushes and brambles slow your steps. You notice something moving
among the shadows.`,"7,0":et,"7,1":et,"7,2":`You are a few steps inside the cave. Cold, damp air reaches you from
within. You try to see where it ends, but you cannot. You hear
murmurs from deep inside.`,"7,3":`Little light comes through the leaves of the trees. A tangle of
climbing plants stirs to the west: it is the mouth of a cave. You
feel a presence watching you.`,"7,4":Vh,"7,5":Xn,"7,6":Xn,"7,7":Xn},jn=(t,e)=>t[e]??e,dv=iv.map(t=>({...t,name:jn(Ml,t.name)})),uv=rv.map(t=>({...t,name:jn(xf,t.name),drops:jn(Ml,t.drops)})),mv=Object.fromEntries(Object.entries(lv).map(([t,e])=>[t,{...e,name:jn(hv,e.name),holds:jn(Ml,jn(xf,e.holds)),text:cv[t]??e.text}])),fv={items:dv,monsters:uv,rooms:mv},ko=16,{items:zr,monsters:pv,rooms:gv}=fv,Xh=["norte","sur","este","oeste"],wv={norte:[1,0],sur:[-1,0],este:[0,1],oeste:[0,-1]},Zh=[0,0],Qh=[1,0],$o=(t,e)=>t.find(n=>n.name===e);function ec(t){const e=$o(zr,t);if(e)return{item:e};const n=$o(pv,t);return n?{monster:n}:null}class Rn{places=new Map;at=[Zh[0],Zh[1]];life=ko;weapon=null;shield=null;key=null;visited=new Set;constructor(){for(const[e,n]of Object.entries(gv))this.places.set(e,{room:n,exits:[...n.exits],holds:ec(n.holds)});this.visited.add(this.here())}here(){return`${this.at[0]},${this.at[1]}`}place(){const e=this.places.get(this.here());if(!e)throw new Error(`no room at ${this.here()}`);return e}get won(){return this.at[0]===Qh[0]&&this.at[1]===Qh[1]}get spent(){return this.life<=0}save(){return JSON.stringify({at:this.at,life:this.life,held:[this.weapon?.name??null,this.shield?.name??null,this.key?.name??null],visited:[...this.visited],places:[...this.places].map(([e,n])=>[e,n.exits,n.holds?"item"in n.holds?n.holds.item.name:n.holds.monster.name:null])})}static load(e){const n=JSON.parse(e),s=new Rn;s.at=n.at,s.life=n.life,[s.weapon,s.shield,s.key]=n.held.map(a=>a?$o(zr,a)??null:null),s.visited.clear();for(const a of n.visited)s.visited.add(a);for(const[a,o,i]of n.places){const r=s.places.get(a);r&&Object.assign(r,{exits:o,holds:i?ec(i):null})}return s}charted(){return[...this.visited].sort().flatMap(e=>{const n=this.places.get(e);if(!n)return[];const{holds:s}=n;return[{where:e,name:n.room.name,exits:[n.exits[0],n.exits[1],n.exits[2],n.exits[3]],holds:s?"item"in s?{kind:s.item.kind,name:s.item.name}:{kind:"monster",name:s.monster.name}:null}]})}look(){const{room:e,exits:n,holds:s}=this.place();return{name:e.name,text:e.text,...s&&"monster"in s?{monster:s.monster.name}:{},...s&&"item"in s?{item:s.item.name,itemKind:s.item.kind}:{},exits:Xh.flatMap((a,o)=>(n[o]??-1)>=0?[{direction:a,locked:(n[o]??0)>0}]:[]),at:[this.at[0],this.at[1]],life:this.life,...this.weapon?{weapon:this.weapon.name}:{},...this.shield?{shield:this.shield.name}:{},...this.key?{key:this.key.name}:{}}}go(e){const n=this.place(),s=Xh.indexOf(e),a=n.exits[s]??-1;if(a<0)return"There is no way out that way.";if(a>0){if(!this.key||this.key.value!==a)return"The way is locked and you are not carrying the key.";n.exits[s]=0,this.key=null}const[o,i]=wv[e];return this.at=[this.at[0]+o,this.at[1]+i],this.visited.add(this.here()),""}take(){const e=this.place();if(!e.holds||!("item"in e.holds))return"There is nothing here to take!";const{item:n}=e.holds;if(n.kind==="food")return this.life=Math.min(ko,this.life+n.value),e.holds=null,"Yum yum!";const s=n.kind,a=this[s];return this[s]=n,e.holds=a?{item:a}:null,{weapon:"You have taken a weapon.",shield:"You have taken a shield.",key:"You have taken a key."}[s]}attack(){const e=this.place();if(!e.holds||!("monster"in e.holds))return"There is no monster to attack!";if(!this.weapon)return"You have no weapon to attack with!";const{monster:n}=e.holds,s=[];if(this.weapon.value-n.defence>0){const o=$o(zr,n.drops);e.holds=o?{item:o}:null,s.push("The monster has been defeated!")}const a=n.attack-(this.shield?.value??0);return a>0&&(this.life-=a,s.push("OUCH!")),s.join(" ")||"Neither of you gets anywhere."}run(e){const n=e.trim().toLowerCase(),s={norte:"norte",north:"norte",n:"norte",sur:"sur",south:"sur",s:"sur",este:"este",east:"este",e:"este",oeste:"oeste",west:"oeste",w:"oeste"}[n];return s?this.go(s):n==="coger"||n==="take"||n==="get"?this.take():n==="atacar"||n==="attack"||n==="hit"?this.attack():n==="mirar"||n==="look"||n==="l"||n===""?"":"I do not understand you."}}function vn(t,e){const n=Math.max(...t.map(a=>a.length)),s=[];return t.forEach((a,o)=>{for(let i=0;i<a.length;){const r=a[i]??".";let l=i+1;for(;a[l]===r;)l+=1;const c=e[r];r!=="."&&c&&s.push(`<rect x="${i}" y="${o}" width="${l-i}" height="1" fill="${c}"/>`),i=l}}),`<svg class="pixel" viewBox="0 0 ${n} ${t.length}" shape-rendering="crispEdges" aria-hidden="true">${s.join("")}</svg>`}const kn={k:"var(--ink)",a:"var(--accent)",m:"#aeb8c4",g:"#d4a017",b:"#8a5a2b",r:"#c0392b",w:"#f1f1ee",l:"#3f9b4b"},Ls={weapon:vn(["......mm",".....mmm","....mmm.","g..mmm..",".gmmm...","..bg....",".b..g...","b......."],kn),shield:vn([".kkkkkk.","kmmrrmmk","kmmrrmmk","krrrrrrk","kmmrrmmk",".kmrrmk.","..kmmk..","...kk..."],kn),food:vn(["....b...","...b.ll.",".rrbrr..","rrrrrrr.","rwrrrrr.","rrrrrrr.",".rrrrr..","..r.r..."],kn),key:vn(["........",".ggg....","g...g...","g...gggg","g...g.g.",".ggg..gg","........","........"],kn),monster:vn(["........","...rr...","..rrrr..",".rwrrwr.",".rkrrkr.","rrrrrrrr","rrkkkkrr","r.r..r.r"],kn),player:vn(["...kk...","..kkkk..","...kk...",".aaaaaa.","a.aaaa.a","..aaaa..","..a..a..",".kk..kk."],kn)},ma=8,yv=["n","s","e","w"];function bv(t,e){const n=new Map(t.map(a=>[a.where,a])),s=[];for(let a=ma-1;a>=0;a-=1)for(let o=0;o<ma;o+=1){const i=`${a},${o}`,r=n.get(i),l=e[0]===a&&e[1]===o;if(!r){s.push(`<span class="cell" data-where="${i}"><span></span></span>`);continue}const c=yv.flatMap((m,f)=>{const p=r.exits[f]??-1;return p<0?[`wall-${m}`]:p>0?[`door-${m}`]:[]}),h=["cell","seen",l?"here":"",...c].filter(Boolean).join(" "),d=r.holds?`<span class="thing${r.holds.kind==="monster"?" monster":""}" title="${A(r.holds.name)}">${Ls[r.holds.kind]}</span>`:"",u=l?`<span class="player">${Ls.player}</span>`:"";s.push(`<span class="${h}" data-where="${i}" title="${A(r.name)}"><span class="room">${A(r.name)}</span>${d}${u}</span>`)}return`<div class="map" role="img" aria-label="The map: ${t.length} of ${ma*ma} rooms seen">${s.join("")}</div>`}const vv={norte:"north",sur:"south",este:"east",oeste:"west"};function kv(t){const e=["weapon","shield","key"].flatMap(s=>t[s]?[`<span class="held">${Ls[s]}${A(t[s]??"")}</span>`]:[]),n=Array.from({length:ko},(s,a)=>`<span class="heart${a<t.life?" full":""}"></span>`).join("");return`<p class="gear"><span class="hearts" title="${t.life} of ${ko} life">${n}</span>${e.join("")}</p>`}function $v(t){const e=t.exits.map(({direction:s,locked:a})=>`${vv[s]}${a?" (locked)":""}`),n=[t.weapon&&`weapon:${t.weapon}`,t.shield&&`shield:${t.shield}`,t.key&&`key:${t.key}`].filter(Boolean).join(" ");return`<div class="seen"><h4>===== ${A(t.name)} =====</h4><p>${A(t.text).replace(/\n/g,"<br>")}</p>`+(t.monster?`<p class="monster">${Ls.monster}There is a monster here: ${A(t.monster)}</p>`:"")+(t.item?`<p class="item">${Ls[t.itemKind??"weapon"]}There is: ${A(t.item)}</p>`:"")+`<p class="exits">Exits: ${e.length?e.join(", "):"none"}.</p>`+kv(t)+`<p class="status">(${t.at[1]},${t.at[0]})| ${A(n)} ${t.life}&gt;</p></div>`}function Sf(t){return`<div class="adventure">${bv(t.charted(),t.look().at)}${$v(t.look())}</div>`}const xv=()=>Sf(new Rn),Tf="adventure",Sv=["north","south","east","west","take","attack"];function Tv(t){let e=Mv()??new Rn;const n=y("div"),s=y("p",{class:"said"}),a=y("input",{type:"text",autocomplete:"off",spellcheck:!1,placeholder:"north, south, east, west, take, attack"});function o(h=""){n.innerHTML=Sf(e),s.textContent=e.spent&&!h?"Game over; better luck next time.":h,e.won&&(s.textContent="CONGRATULATIONS! You have reached the pantry."),r()}function i(h){const d=e.run(h);o(d),a.value="",a.focus()}function r(){try{localStorage.setItem(Tf,e.save())}catch{}}const l=y("form",{onsubmit:h=>(h.preventDefault(),i(a.value))},y("span",{class:"ps1"},"> "),a),c=y("div",{class:"row"},...Sv.map(h=>y("button",{type:"button",onclick:()=>i(h)},h)),y("button",{type:"button",class:"quiet",onclick:()=>(e=new Rn,o(""))},"start again"));return t.replaceChildren(n,s,l,c),o(""),()=>r()}function Mv(){try{const t=localStorage.getItem(Tf);return t?Rn.load(t):null}catch{return null}}const Av={name:"adventure",apps:{adventure:Tv},stills:{adventure:xv}},rn="program-asked";function Bt(t,e){try{const n=JSON.parse(t(e));return typeof n?.year=="number"&&typeof n.through=="string"?n:null}catch{return null}}async function Al(t){try{const e=await fetch(t),n=e.ok?await e.text():"";return Bt(()=>n,t)}catch{return null}}const Ev=["January","February","March","April","May","June","July","August","September","October","November","December"];function vt(t){return`${Number(t.slice(8,10))} ${Ev[Number(t.slice(5,7))-1]}`}function Go(t,e=null){const n=e&&!t.years.includes(e.year)?e:null,s=n&&n.refreshed>t.refreshed?n.refreshed:t.refreshed,a=`${vt(s)} ${s.slice(0,4)}`,o=`${Math.min(...t.years)} to ${Math.max(...t.years)}`,i=n?`, and ${n.year} so far, to ${vt(n.through)}`:"";return`<p class="source">Source: ${A(t.attribution)} <a href="${A(t.dataset)}">The dataset, at its source.</a> This site keeps sums of the finished years ${o}${i}, last added to on ${a}.</p>`}function El(t,e,n){const s=t.querySelector("p.source");if(s)return s;const a=document.createElement("div");return Promise.all([fetch(e).then(o=>o.json()),n?Al(n):null]).then(([o,i])=>{a.innerHTML=Go(o,i)}).catch(()=>{}),a}function kt(t,e,n){const s=e?.files[n]?.years[e.year];return!e||s===void 0||String(e.year)in t.years?t:{...t,years:{...t.years,[e.year]:s},soFar:{year:e.year,through:e.through}}}const $e=[{code:"08019004",name:"Barcelona (Poblenou)",kind:"background",area:"urban"},{code:"08019043",name:"Barcelona (Eixample)",kind:"traffic",area:"urban"},{code:"08019044",name:"Barcelona (Gràcia - Sant Gervasi)",kind:"traffic",area:"urban"},{code:"08019057",name:"Barcelona (Palau Reial)",kind:"background",area:"urban"},{code:"08019058",name:"Barcelona (Observatori Fabra)",kind:"background",area:"suburban"},{code:"08015021",name:"Badalona",kind:"background",area:"urban"},{code:"08187012",name:"Sabadell",kind:"traffic",area:"urban"},{code:"17079003",name:"Girona (Escola de Música)",kind:"traffic",area:"urban"},{code:"25120001",name:"Lleida",kind:"traffic",area:"urban"},{code:"43148028",name:"Tarragona (Parc de la Ciutat)",kind:"background",area:"urban"},{code:"08137001",name:"Montseny (La Castanya)",kind:"background",area:"rural"}];function Ps(t,e){return e==="workdays"?[t.workdays]:e==="weekends"?[t.weekends]:[t.workdays,t.weekends]}const Ov=t=>(t%4===0&&t%100!==0||t%400===0?366:365)*24,$i=t=>t.reduce((e,n)=>e+n.reduce((s,a)=>s+a,0),0);function Ol(t,e){return Object.entries(t.years).map(([n,s])=>{const a=Ps(s,e),o=a.reduce((l,c)=>l+$i(c.counts),0),i=a.reduce((l,c)=>l+$i(c.sums),0),r=Ps(s,"all").reduce((l,c)=>l+$i(c.counts),0);return{year:Number(n),mean:o>0?i/o:Number.NaN,measured:r/Ov(Number(n))}}).filter(({mean:n})=>!Number.isNaN(n)).sort((n,s)=>n.year-s.year)}function Il(t,e){const n=Object.entries(t.years).filter(([s])=>Number(s)>=e.from&&Number(s)<=e.to).flatMap(([,s])=>Ps(s,e.days));return Array.from({length:24},(s,a)=>Array.from({length:12},(o,i)=>{const r=n.reduce((c,h)=>c+(h.sums[i]?.[a]??0),0),l=n.reduce((c,h)=>c+(h.counts[i]?.[a]??0),0);return{mean:l>0?r/l:null,count:l}}))}const $n=[[0,[0,255,0]],[20,[225,225,0]],[40,[255,0,0]],[60,[225,0,225]],[80,[64,0,64]],[230,[16,0,8]]],Iv=([t,e,n])=>(.299*t+.587*e+.114*n)/255;function Cl(t){const e=Math.max(0,Math.min(t,230)),n=Math.max(1,$n.findIndex(([c])=>c>=e)),[s,a]=$n[n-1]??$n[0],[o,i]=$n[n]??$n[$n.length-1],r=(e-s)/(o-s),l=a.map((c,h)=>Math.round(c+((i[h]??0)-c)*r));return{background:`rgb(${l.join(",")})`,light:Iv(l)<.45}}const to=80,Mf=["January","February","March","April","May","June","July","August","September","October","November","December"],Af=t=>String(t+1).padStart(2,"0");function Cv(t,e,n){if(t.mean===null)return'<td class="none"></td>';const{background:s,light:a}=Cl(t.mean),o=a?' class="deep"':"",i=`${Mf[n]}, hour ${Af(e)}: ${t.mean.toFixed(1)} µg/m³, the mean of ${t.count} measurements`;return`<td${o} style="background:${s}" title="${i}">${Math.round(t.mean)}</td>`}function Nv(t){const e=`<tr><th></th>${Mf.map(s=>`<th scope="col">${s.slice(0,3)}</th>`).join("")}</tr>`,n=t.map((s,a)=>`<tr><th scope="row">${Af(a)}</th>${s.map((o,i)=>Cv(o,a,i)).join("")}</tr>`);return`<table class="heat graded"><thead>${e}</thead><tbody>${n.join("")}</tbody></table>`}const fa=720,xi=190,qe={top:14,right:8,bottom:22,left:34};function Ef(t,e,n){const s=Math.min(...t),a=Math.max(...t),o=fa-qe.left-qe.right,i=xi-qe.top-qe.bottom,r=o/Math.max(1,a-s+1),l=f=>qe.left+(f-s)*r,c=f=>qe.top+i-(f-e)/Math.max(1e-9,n-e)*i,d=Ho(n-e).map(f=>Math.round((f+e)*100)/100).map(f=>`<line class="grid" x1="${qe.left}" x2="${fa-qe.right}" y1="${O(c(f))}" y2="${O(c(f))}"/><text x="${qe.left-4}" y="${O(c(f)+3)}" text-anchor="end">${f}</text>`).join(""),u=a-s>12?5:1,m=Array.from({length:a-s+1},(f,p)=>s+p).filter(f=>f%u===0).map(f=>`<text x="${O(l(f)+r/2)}" y="${xi-6}" text-anchor="middle">${f}</text>`).join("");return{slot:r,x:l,y:c,left:qe.left,right:fa-qe.right,top:qe.top,height:i,levels:f=>f.map(({from:p,to:g,value:w,label:b})=>`<line class="span" x1="${O(l(p))}" x2="${O(l(g)+r)}" y1="${O(c(w))}" y2="${O(c(w))}"/><text class="span" x="${O((l(p)+l(g)+r)/2)}" y="${O(c(w)-5)}" text-anchor="middle">${b}</text>`).join(""),wrap:(f,p)=>`<svg class="years" viewBox="0 0 ${fa} ${xi}" role="img" aria-label="${f}">${d}${m}${p}</svg>`}}function Gr(t,e){const n=Math.max(e.top??0,...t.map(({value:h})=>h),1),s=Ef(t.map(({year:h})=>h),0,n),{x:a,y:o,slot:i}=s,r=t.map(({year:h,value:d,title:u,chosen:m,partial:f,running:p,colour:g})=>`<rect class="${["bar",m?"chosen":"",p?"running":f?"partial":""].filter(Boolean).join(" ")}" data-year="${h}"${g?` style="--bar:${g}"`:""} x="${O(a(h)+i*.15)}" y="${O(o(d))}" width="${O(i*.7)}" height="${O(o(0)-o(d))}"/><rect class="hit" data-year="${h}" x="${O(a(h))}" y="${s.top}" width="${O(i)}" height="${s.height}"><title>${u}</title></rect>`).join(""),l=(e.references??[]).map(({value:h,label:d})=>`<line class="reference" x1="${s.left}" x2="${s.right}" y1="${O(o(h))}" y2="${O(o(h))}"/><text class="reference" x="${s.right-2}" y="${O(o(h)-3)}" text-anchor="end">${d}</text>`).join(""),c=s.levels(e.spans??[]);return s.wrap(e.label,`${r}${l}${c}`)}const jv=.75,Lv=[{value:40,label:"EU limit, 40"},{value:10,label:"WHO guideline, 10"}];function Pv(t,e,n){const s=t.map(({year:a,mean:o,measured:i})=>{const r=a>=e.from&&a<=e.to;if(a===n?.year)return{year:a,value:o,running:!0,chosen:r,title:`${a} so far, to ${vt(n.through)}: ${o.toFixed(1)} µg/m³`};const l=i<jv,c=l?`, from only ${Math.round(i*100)}% of the year's hours`:"";return{year:a,value:o,partial:l,colour:Cl(o).background,chosen:r,title:`${a}: ${o.toFixed(1)} µg/m³${c}`}});return Gr(s,{label:"Mean NO2 of each year, µg/m³",top:to,references:Lv})}const tc={all:"every day of the week",workdays:"Monday to Friday",weekends:"Saturdays and Sundays"};function Fv(){const t=Array.from({length:to/5+1},(n,s)=>Cl(s*5).background),e=[0,20,40,60,to].map(n=>`<span>${n===to?`${n}+`:n}</span>`).join("");return`<div class="scale" aria-hidden="true"><div class="ramp" style="background:linear-gradient(to right,${t.join(",")})"></div><div class="ticks">${e}</div><div class="ticks words"><span>clean</span><span>EU limit</span><span>twice it</span></div></div>`}function Of(t,e){const n=Object.keys(t.years).map(Number),s=Math.max(e.from,Math.min(...n)),a=Math.min(e.to,Math.max(...n)),{soFar:o}=t,i=o&&o.year>=s&&o.year<=a?`, ${o.year} to ${vt(o.through)}`:"",r=`${s===a?String(s):`${s}–${a}`}${i}`;return`<figure class="no2"><figcaption><strong>${t.name}</strong> · ${t.kind}, ${t.area} · mean NO2 in µg/m³ by hour of the day and month of the year · ${tc[e.days]}, ${r}</figcaption>`+Nv(Il(t,e))+Fv()+`<h4>The mean of each year, ${tc[e.days]}</h4>`+Pv(Ol(t,e.days),{from:s,to:a},o)+"</figure>"}function ws(t){const e=Object.keys(t.years).map(Number);return{from:Math.min(...e),to:Math.max(...e),days:"all"}}const Bv=[["all","every day"],["workdays","Monday to Friday"],["weekends","Saturday and Sunday"]];function Rv(t){const e=new Map,n=Al("/data/no2/running.json"),s=El(t,"/data/no2/index.json","/data/no2/running.json"),a=y("div");a.append(...t.querySelectorAll("figure"));let o=null,i={from:0,to:9999,days:"all"},r=null,l=!1;const c=(v,k=String(v))=>y("option",{value:v},k),h=y("select",{onchange:()=>{w(h.value)}},...$e.map(({code:v,name:k})=>c(v,k))),d=y("select",{onchange:()=>g({days:d.value})},...Bv.map(([v,k])=>c(v,k))),u=y("select",{onchange:()=>g({from:Number(u.value),to:Math.max(Number(u.value),i.to)})}),m=y("select",{onchange:()=>g({to:Number(m.value),from:Math.min(Number(m.value),i.from)})}),f=y("button",{type:"button",onclick:()=>o&&g(ws(o))},"every year");function p(){o&&(a.innerHTML=Of(o,i),u.value=String(i.from),m.value=String(i.to),d.value=i.days)}function g(v){i={...i,...v},p()}async function w(v){const k=e.get(v)??fetch(`/data/no2/${v}.json`).then(x=>x.json());e.set(v,k);try{const[x,T]=await Promise.all([k,n]);if(l||h.value!==v)return;const $=kt(x,T,`${v}.json`),M=ws($),I=r!==null||o!==null&&(i.from!==ws(o).from||i.to!==ws(o).to);r&&(i=r),r=null;const j=Object.keys($.years).map(Number).filter(B=>B>=i.from&&B<=i.to),N=I&&j.length>0?{from:Math.min(...j),to:Math.max(...j)}:M;o=$,i={...N,days:i.days};const C=Object.keys($.years);u.replaceChildren(...C.map(B=>c(B))),m.replaceChildren(...C.map(B=>c(B))),p()}catch{e.delete(v),a.replaceChildren(y("p",{},"The measurements for this station did not arrive. The rest of the page does not depend on them."))}}t.addEventListener(rn,v=>{const{station:k,from:x,to:T,days:$}=v.detail;r={from:Number(x),to:Number(T),days:$},h.value=String(k),d.value=r.days,w(h.value)}),a.addEventListener("click",v=>{const k=v.target?.closest("[data-year]")?.getAttribute("data-year");k&&g({from:Number(k),to:Number(k)})});const b=y("div",{class:"row"},y("label",{},"Station ",h),y("label",{},"Days ",d),y("label",{},"Years ",u," to ",m),f);return t.replaceChildren(b,a,s),w(h.value),()=>{l=!0}}const Hs=["winter","spring","summer","autumn"],Dv=["winter","winter","spring","spring","spring","summer","summer","summer","autumn","autumn","autumn","winter"];function qs(t){return Dv[((Math.round(t)-1)%12+12)%12]??"winter"}const Nl={kind:"choice",choices:[{value:"all",label:"every day"},{value:"workdays",label:"Monday to Friday"},{value:"weekends",label:"Saturday and Sunday"}]};class _o extends Error{constructor(e){super(`waiting for ${e}`),this.path=e}path}function jl(t,e){try{return t(e)}catch(n){if(n instanceof _o)throw n;return null}}const nc="/data/no2/running.json";function Ll(t,e){const n=e==="all"?$e.map(l=>l.code):[e];if(!$e.some(l=>l.code===n[0]))throw new Error(`station: there is no measuring point ${e}`);const s=jl(t,nc),a=s===null?null:Bt(()=>s,nc),o=n.map(l=>kt(JSON.parse(t(`/data/no2/${l}.json`)),a,`${l}.json`)),i=JSON.parse(t("/data/no2/index.json")),r=a&&a.refreshed>i.refreshed?a.refreshed:i.refreshed;return{stations:o,credit:{said:i.attribution,refreshed:r}}}const Wv={kind:"choice",choices:$e.map(t=>({value:t.code,label:t.name}))},Hv={name:"no2-hours",title:"NO2 by hour",role:"source",shelf:"Air",summary:"A measuring point's mean NO2 at each hour of the day, in each month, over the years asked for — together, or each year apart: the shape of a working day.",words:["pollution","air","nitrogen","dioxide"],sentence:"Take the NO2 of {days} at {station}, hour by hour in each month[, from {from}][, until {to}], the years {years}",inputs:[{name:"station",label:"measuring point",type:"text",initial:$e[0]?.code??"08019004",editor:Wv},{name:"from",label:"from",type:"number",optional:!0,editor:{kind:"number",min:1991,max:2100,step:1}},{name:"to",label:"to",type:"number",optional:!0,editor:{kind:"number",min:1991,max:2100,step:1}},{name:"days",label:"days",type:"text",initial:"all",editor:Nl},{name:"years",label:"the years",type:"text",initial:"together",editor:{kind:"choice",choices:[{value:"together",label:"all together"},{value:"each",label:"each apart"}]}}],outputs:[{name:"table",label:"table",type:"table"}],run:(t,{read:e})=>{const n=String(t.station);if(n==="all")throw new Error("measuring point: the hours are of one measuring point at a time");const{stations:s,credit:a}=Ll(e,n),o=s[0];if(!o)throw new Error(`station: there is no measuring point ${n}`);const i=Object.keys(o.years).map(Number),r=t.from===void 0?Math.min(...i):Number(t.from),l=t.to===void 0?Math.max(...i):Number(t.to),c=String(t.days),h=t.years==="each",u=(h?i.filter(p=>p>=r&&p<=l).sort((p,g)=>p-g).map(p=>[p,p]):[[r,l]]).flatMap(([p,g])=>Il(o,{from:p,to:g,days:c}).flatMap((w,b)=>w.map((v,k)=>({cell:v,month:k,hour:b}))).filter(({cell:w})=>w.mean!==null).sort((w,b)=>w.month-b.month||w.hour-b.hour).map(({cell:w,month:b,hour:v})=>({...h&&{year:p},month:b+1,season:qs(b+1),hour:v+1,no2:w.mean,hours:w.count})));return{outputs:{table:{columns:[...h?[{name:"year",kind:"number",key:!0}]:[],{name:"month",kind:"number",key:!0},{name:"season",kind:"text",key:!0,about:"winter is December to February, as meteorologists count it",order:Hs},{name:"hour",kind:"number",key:!0,about:"the network's hour, 1 to 24; it does not say by which clock"},{name:"no2",kind:"number",unit:"µg/m³",about:h?"the mean of that hour, that month, that year":`the mean, ${r} to ${l}`},{name:"hours",kind:"number",about:"the hours the mean is of"}],rows:u,credits:[a]}},said:`${o.name}, ${r}–${l}`,settled:{from:r,to:l}}}},If={kind:"choice",choices:[...$e.map(t=>({value:t.code,label:t.name})),{value:"all",label:"every measuring point",pools:!0}]},qv=(t,e)=>new Date(Date.UTC(t,e+1,0)).getUTCDate()*24,Si=t=>(t??[]).reduce((e,n)=>e+n,0),zv={name:"no2-months",title:"NO2 by month",role:"source",shelf:"Air",summary:"A measuring point of the Generalitat month by month: the mean NO2 of the month's hours, and how much of the month was measured.",words:["pollution","air","nitrogen","dioxide"],sentence:"Take the NO2 of {days} at {station}, month by month",inputs:[{name:"station",label:"measuring point",type:"text",initial:$e[0]?.code??"08019004",editor:If},{name:"days",label:"days",type:"text",initial:"all",editor:Nl}],outputs:[{name:"table",label:"table",type:"table"}],run:(t,{read:e})=>{const n=String(t.station),s=String(t.days),{stations:a,credit:o}=Ll(e,n),i=a.flatMap(l=>Object.entries(l.years).flatMap(([c,h])=>Array.from({length:12},(d,u)=>{const m=Ps(h,s),f=m.reduce((w,b)=>w+Si(b.counts[u]),0);if(f===0)return null;const p=m.reduce((w,b)=>w+Si(b.sums[u]),0),g=Ps(h,"all").reduce((w,b)=>w+Si(b.counts[u]),0);return{...n==="all"&&{station:l.code},year:Number(c),month:u+1,season:qs(u+1),no2:p/f,hours:f,measured:g/qv(Number(c),u)}}).filter(d=>d!==null)));return{outputs:{table:{columns:[...n==="all"?[{name:"station",kind:"text",key:!0}]:[],{name:"year",kind:"number",key:!0},{name:"month",kind:"number",key:!0},{name:"season",kind:"text",key:!0,about:"winter is December to February, as meteorologists count it",order:Hs},{name:"no2",kind:"number",unit:"µg/m³",about:"the mean of the month's hours"},{name:"hours",kind:"number",about:"the hours the mean is of"},{name:"measured",kind:"number",about:"the share of the month's hours measured, 0 to 1"}],rows:i,credits:[o]}}}}},Gv={name:"no2-stations",title:"Measuring points",role:"source",shelf:"Air",summary:"The NO2 measuring points themselves: their code, name, and what the network says each measures — traffic, or the background — and where.",words:["pollution","air","stations"],sentence:"Take the list of the measuring points",inputs:[],outputs:[{name:"table",label:"table",type:"table"}],run:()=>({outputs:{table:{columns:[{name:"station",kind:"text",key:!0},{name:"name",kind:"text"},{name:"kind",kind:"text",about:"traffic, or the background away from it"},{name:"area",kind:"text"}],rows:$e.map(e=>({station:e.code,name:e.name,kind:e.kind,area:e.area}))}}})},_v={name:"no2-years",title:"NO2 by year",role:"source",shelf:"Air",summary:"A measuring point year by year: the mean NO2 of every hour measured, and the share of the year that was.",words:["pollution","air","nitrogen","dioxide"],sentence:"Take the NO2 of {days} at {station}, year by year",inputs:[{name:"station",label:"measuring point",type:"text",initial:$e[0]?.code??"08019004",editor:If},{name:"days",label:"days",type:"text",initial:"all",editor:Nl}],outputs:[{name:"table",label:"table",type:"table"}],run:(t,{read:e})=>{const n=String(t.station),{stations:s,credit:a}=Ll(e,n),o=s.flatMap(r=>Ol(r,String(t.days)).map(({year:l,mean:c,measured:h})=>({...n==="all"&&{station:r.code},year:l,no2:c,measured:h,whole:r.soFar?.year===l?"no":"yes"})));return{outputs:{table:{columns:[...n==="all"?[{name:"station",kind:"text",key:!0}]:[],{name:"year",kind:"number",key:!0},{name:"no2",kind:"number",unit:"µg/m³",about:"the mean of every hour measured"},{name:"measured",kind:"number",about:"the share of the year's hours measured, 0 to 1"},{name:"whole",kind:"text",about:"no for the year still running"}],rows:o,credits:[a]}}}}},Uv=[zv,_v,Hv,Gv],Yv="https://analisi.transparenciacatalunya.cat/resource";function Cf(t,e){const n=new URL(`${Yv}/${t}.json`);for(const[s,a]of Object.entries(e))a!==void 0&&n.searchParams.set(`$${s}`,String(a));return n.toString()}const sc="tasf-thgu",Nf=Array.from({length:24},(t,e)=>String(e+1).padStart(2,"0")),Jv=0,Kv=6,pa=()=>Array.from({length:12},()=>new Array(24).fill(0)),Vv=()=>({workdays:{sums:pa(),counts:pa()},weekends:{sums:pa(),counts:pa()}});function ac(t){if(!Array.isArray(t))throw new Error("the portal did not answer with rows");if(t.length===0)throw new Error("the portal answered with no rows");return t}function Xv(t,e){const n=Number(e.month)-1;Nf.forEach((s,a)=>{const o=t.sums[n],i=t.counts[n];if(!o||!i)throw new Error(`month ${e.month} is not a month`);o[a]=(o[a]??0)+Number(e[`s${s}`]??0),i[a]=(i[a]??0)+Number(e[`n${s}`]??0)})}function oc(t,e,n){if(n.some(a=>Number(a.days)>5))throw new Error("some days are in the portal twice");const s=new Map;for(const a of n){const o=a.codi_eoi??"",i=s.get(o)??Vv();s.set(o,i);const r=Number(a.dow);Xv(r===Jv||r===Kv?i.weekends:i.workdays,a)}return Object.fromEntries($e.map(a=>{const o=`${a.code}.json`,i=s.get(a.code),r={...t[o]?.years,...i?{[e]:i}:{}};return[o,{...a,years:r}]}))}const Zv={name:"no2",directory:"public/data/no2",firstYear:1991,files:$e.map(t=>`${t.code}.json`),about:{measures:"NO2, hourly, µg/m³",network:"Xarxa de Vigilància i Previsió de la Contaminació Atmosfèrica",attribution:"Generalitat de Catalunya, Xarxa de Vigilància i Previsió de la Contaminació Atmosfèrica. Dades obertes.",dataset:`https://analisi.transparenciacatalunya.cat/d/${sc}`,stations:$e},requestsFor(t){const e=$e.map(s=>`'${s.code}'`).join(","),n=Nf.map(s=>`sum(h${s}) as s${s}, count(h${s}) as n${s}`).join(", ");return[Cf(sc,{select:`codi_eoi, date_extract_m(data) as month, date_extract_dow(data) as dow, count(*) as days, max(data) as last, ${n}`,where:`contaminant='NO2' and codi_eoi in (${e}) and data between '${t}-01-01T00:00:00' and '${t}-12-31T23:59:59'`,group:"codi_eoi,month,dow",limit:5e3})]},withYear(t,e,n){const s=ac(n[0]);if(!s.some(a=>a.month==="12"))throw new Error("the year does not reach December yet");return oc(t,e,s)},soFar(t,e){const n=ac(e[0]),s=n.reduce((a,o)=>(o.last??"")>a?o.last??"":a,"").slice(0,10);return{files:oc({},t,n),through:s}}};function Uo(t,e){const n=new RegExp(`^(\`\`\`)?::${e}(\\s+--[a-z0-9-]+)*$`);return t.pages.find(s=>s.body.split(`
`).some(a=>n.test(a.trim())))}const Ti="all",ic=["all","workdays","weekends"],rc=t=>`${t.slice(0,-1).join(", ")} or ${t.at(-1)}`,Qv=t=>typeof t=="number"?t:typeof t=="string"&&t.trim()!==""?Number(t):Number.NaN;function ga(t,e,n,s=-1/0,a=1/0){if(e===void 0)return{};const o=Qv(e);return Number.isInteger(o)&&o>=s&&o<=a?{value:o}:{refused:`${t}: ${String(e)} is not ${n}`}}function e0(t){const e=$e.map(({code:r})=>r),n=String(t.station??e[0]);if(n!==Ti&&!e.includes(n))return{refused:`station: ${n} is not one of ${rc([...e,Ti])}`};const s=String(t.days??"all");if(!ic.includes(s))return{refused:`days: ${s} is not one of ${rc(ic)}`};const a={from:ga("from",t.from,"a year"),to:ga("to",t.to,"a year"),month:ga("month",t.month,"a month from 1 to 12",1,12),hour:ga("hour",t.hour,"an hour from 1 to 24",1,24)},o=Object.values(a).find(r=>"refused"in r);if(o)return o;const i=Object.fromEntries(Object.entries(a).flatMap(([r,l])=>"value"in l&&l.value!==void 0?[[r,l.value]]:[]));return{codes:n===Ti?e:[n],days:s,...i}}const lc="no2",t0=["January","February","March","April","May","June","July","August","September","October","November","December"],_r={all:"every day of the week",workdays:"Monday to Friday",weekends:"Saturdays and Sundays"},In=t=>Math.round(t*10)/10,n0=t=>String(t).padStart(2,"0"),Mi=({month:t,hour:e,meanMicrogramsPerM3:n})=>`hour ${n0(e)} of ${t0[t-1]}: ${n} µg/m³`,s0=t=>t("/data/no2/running.json").then(e=>Bt(()=>e,""),()=>null);async function a0(t,e,n){return(await Promise.allSettled(t.map(a=>e(`/data/no2/${a}.json`).then(o=>kt(JSON.parse(o),n,`${a}.json`))))).flatMap(a=>a.status==="fulfilled"?[a.value]:[])}function jf(t,e){return Ol(t,e).map(({year:n,mean:s,measured:a})=>({year:n,meanMicrogramsPerM3:In(s),measuredShare:Math.round(a*100)/100,...n===t.soFar?.year&&{soFarThrough:t.soFar.through}}))}function o0(t){return t.flatMap((e,n)=>e.flatMap((s,a)=>s.mean===null?[]:[{month:a+1,hour:n+1,meanMicrogramsPerM3:In(s.mean),measurements:s.count}]))}function i0(t,e){const n=Object.keys(t.years).map(Number),s=Math.max(e.from??-1/0,Math.min(...n)),a=Math.min(e.to??1/0,Math.max(...n)),o=Il(t,{from:s,to:a,days:e.days}),i=o0(o),r=i.reduce((m,f)=>m+f.measurements,0),l=r?In(o.flat().reduce((m,f)=>m+(f.mean??0)*f.count,0)/r):null,c=[...i].sort((m,f)=>f.meanMicrogramsPerM3-m.meanMicrogramsPerM3),{month:h,hour:d}=e,u=h!==void 0&&d!==void 0?{cell:i.find(m=>m.month===h&&m.hour===d)??null}:h!==void 0?{byHour:o.map(m=>m[h-1]?.mean===null?null:In(m[h-1].mean))}:d!==void 0?{byMonth:(o[d-1]??[]).map(m=>m.mean===null?null:In(m.mean))}:{byHourAndMonth:o.map(m=>m.map(f=>f.mean===null?null:In(f.mean)))};return{station:{code:t.code,name:t.name,kind:t.kind,area:t.area},days:_r[e.days],from:s,to:a,meanMicrogramsPerM3:l,...c[0]&&{highest:c[0],lowest:c.at(-1)},...u,annualMeans:jf(t,e.days).filter(({year:m})=>m>=s&&m<=a)}}function r0(t,e){const{station:n,days:s,from:a,to:o,meanMicrogramsPerM3:i,highest:r,lowest:l,annualMeans:c}=t,h=`${a===o?a:`${a}–${o}`}${e&&e.year>=a&&e.year<=o?`, ${e.year} to ${vt(e.through)}`:""}`,d="cell"in t&&t.cell?` In ${Mi(t.cell)}.`:"",u=r&&l?`; highest in ${Mi(r)}, lowest in ${Mi(l)}`:"",m=c.filter(({soFarThrough:g})=>!g).at(-1),f=c.find(({soFarThrough:g})=>g),p=`${m?` ${m.year}: ${m.meanMicrogramsPerM3} µg/m³.`:""}${f?` ${f.year} so far, to ${vt(f.soFarThrough)}: ${f.meanMicrogramsPerM3} µg/m³.`:""}`;return`${n.name}, ${s}, ${h}: ${i??"nothing measured"}${i===null?"":" µg/m³ on average"}${u}.${d}${p}`}const l0={name:"no2",description:"Hourly NO2 at eleven measuring points of the Generalitat de Catalunya, from 1991, added up by hour of the day and month of the year: for a station, the mean of the years and days asked for, hour by month, where it is highest and lowest, and the mean of every year, the year still running so far; for all, the stations side by side. The EU's annual limit is 40 µg/m³; the WHO's guideline, since 2021, is 10.",inputSchema:{type:"object",properties:{station:{type:"string",enum:[...$e.map(({code:t})=>t),"all"],default:$e[0]?.code,description:`${$e.map(({code:t,name:e,kind:n})=>`${t} ${e}, ${n}`).join("; ")}; or all of them`},days:{type:"string",enum:["all","workdays","weekends"],default:"all",description:"every day, Monday to Friday, or Saturdays and Sundays"},from:{type:"integer",description:"the first year; the station's first when left out"},to:{type:"integer",description:"the last year; the station's last, the year still running among them, when left out"},month:{type:"integer",minimum:1,maximum:12,description:"one month of the table, January being 1"},hour:{type:"integer",minimum:1,maximum:24,description:"one hour of the table, numbered 1 to 24 as the network numbers them, without saying by which clock"}},required:[],additionalProperties:!1},readOnly:!0,shows:!0,async answer(t,{site:e,read:n}){const s=e0(t);if("refused"in s)return s;const a=JSON.parse(await n("/data/no2/index.json")),o=await s0(n),i=await a0(s.codes,n,o);if(i.length===0)return{refused:"the measurements did not arrive; ask again"};const r=Uo(e,lc)?.route,l={source:a.attribution,refreshed:o&&i.some(m=>m.soFar)?o.refreshed:a.refreshed,...r!==void 0&&{route:r}};if(s.codes.length===1){const[m]=i,f=i0(m,s);return{summary:r0(f,m.soFar),data:f,...l,show:{app:lc,values:{station:m.code,from:f.from,to:f.to,days:s.days}}}}const c=i.map(m=>{const f=jf(m,s.days);return{station:m,means:f,finished:f.filter(({soFarThrough:p})=>!p)}}),h=Math.max(...c.flatMap(({finished:m})=>m.map(({year:f})=>f))),d=c.map(({station:m,means:f,finished:p})=>({code:m.code,name:m.name,kind:m.kind,area:m.area,year:h,meanMicrogramsPerM3:p.find(g=>g.year===h)?.meanMicrogramsPerM3??null,soFar:f.find(({soFarThrough:g})=>g)??null})).sort((m,f)=>(f.meanMicrogramsPerM3??-1)-(m.meanMicrogramsPerM3??-1)),u=d.map(({name:m,meanMicrogramsPerM3:f})=>`${m} ${f===null?"not measured":`${f} µg/m³`}`).join("; ");return{summary:`The mean of ${h}, ${_r[s.days]}: ${u}.`,data:{days:_r[s.days],stations:d},...l}}},h0=t=>{const e=`${$e[0]?.code}.json`,n=Bt(t,"/data/no2/running.json"),s=kt(JSON.parse(t(`/data/no2/${e}`)),n,e),a=JSON.parse(t("/data/no2/index.json"));return Of(s,ws(s))+Go(a,n)},c0={name:"air-quality",apps:{no2:Rv},stills:{no2:h0},sources:[Zv],tools:[l0],nodes:Uv},d0={TM:/href="(https:\/\/[^"]+\/Barcelona_TM_m_[^"/]+\.txt)"/,PPT:/href="(https:\/\/[^"]+\/Barcelona_PPT_m_[^"/]+\.txt)"/},u0={TM:"temperatures",PPT:"rain"};function m0(t,e){const n=d0[e].exec(t)?.[1];if(!n)throw new Error(`the Meteocat's page no longer links to the series of ${u0[e]}`);return n}const f0=-99;function p0(t){const e=t.split(/\r?\n/),n=e.findIndex(a=>a.startsWith("ANY	"));if(n<0)throw new Error("the answer is not the series: it names no columns");const s=new Map;for(const a of e.slice(n+1)){if(a.trim()==="")continue;const[o,...i]=a.trim().split("	"),r=Number(o);if(!Number.isInteger(r))throw new Error(`the series has a row that is not a year: ${o}`);if(i.length!==12)throw new Error(`${r} has ${i.length} months, not 12`);if(s.has(r))throw new Error(`the series has ${r} twice`);s.set(r,i.map(l=>{const c=Number(l);return Number.isFinite(c)&&c>f0?c:null}))}return s}const hc="https://www.meteo.cat/wpweb/climatologia/dades-i-productes-climatics/serie-climatica-de-barcelona-des-de-1780/";function Lf({name:t,file:e,kept:n,firstYear:s,measures:a,attribution:o}){return{name:t,directory:`public/data/${t}`,firstYear:s,answers:"text",files:[n],about:{measures:a,series:"Barcelona, placed by the Meteocat at the Observatori Fabra: 41.41864 N, 2.12379 E, 411 m",attribution:o,dataset:hc},requestsFor:()=>[hc],follow:i=>m0(i,e),withYear(i,r,l){const c=p0(String(l[0])).get(r);if(!c)throw new Error(`the series does not reach ${r} yet`);return{[n]:{years:{...i[n]?.years,[r]:c}}}}}}const g0=Lf({name:"barcelona-rain",file:"PPT",kept:"rain.json",firstYear:1786,measures:"the rain of every month, since 1786",attribution:"Servei Meteorològic de Catalunya: the series of rain of Barcelona since 1786 (Prohom, Barriendos and Sanchez-Lorenzo, 2015)."}),w0=Lf({name:"barcelona-series",file:"TM",kept:"temperature.json",firstYear:1780,measures:"the mean temperature of every month, since 1780",attribution:"Servei Meteorològic de Catalunya: the climate series of Barcelona since 1780 (Prohom, Barriendos, Aguilar and Ripoll, 2012)."}),cc={temperature:"/data/barcelona-series/temperature.json",rain:"/data/barcelona-rain/rain.json"};function xo(t,e){const n=JSON.parse(t(cc[e])),s=JSON.parse(t(cc[e].replace(/[^/]+$/,"index.json")));return{series:n,credit:{said:s.attribution,refreshed:s.refreshed}}}const y0={name:"barcelona-months",title:"Barcelona since 1780, by month",role:"source",shelf:"Barcelona",summary:"Barcelona month by month, from the Meteocat's long series: the mean temperature since 1780 and the rain since 1786, each month in its season.",sentence:"Take Barcelona's mean temperature since 1780 and its rain since 1786, month by month",inputs:[],outputs:[{name:"table",label:"table",type:"table"}],run:(t,{read:e})=>{const n=xo(e,"temperature"),s=xo(e,"rain"),o=[...new Set([...Object.keys(n.series.years),...Object.keys(s.series.years)])].map(Number).sort((r,l)=>r-l).flatMap(r=>Array.from({length:12},(l,c)=>{const h=n.series.years[r]?.[c]??null,d=s.series.years[r]?.[c]??null;return h===null&&d===null?[]:[{year:r,month:c+1,season:qs(c+1),mean:h,rain:d}]}).flat());return{outputs:{table:{columns:[{name:"year",kind:"number",key:!0},{name:"month",kind:"number",key:!0},{name:"season",kind:"text",key:!0,about:"winter is December to February, as meteorologists count it",order:Hs},{name:"mean",kind:"number",unit:"°C",about:"the month's mean temperature, since 1780"},{name:"rain",kind:"number",unit:"mm",about:"the month's rain, since 1786"}],rows:o,credits:[n.credit,s.credit]}}}}},b0=t=>Math.round(t*10)/10,v0={name:"barcelona-rain",title:"Barcelona's rain since 1786",role:"source",shelf:"Barcelona",summary:"Barcelona's rain year by year since 1786, from the Meteocat's long series: the total of each year's twelve months.",sentence:"Take Barcelona's rain, year by year since 1786",inputs:[],outputs:[{name:"table",label:"table",type:"table"}],run:(t,{read:e})=>{const{series:n,credit:s}=xo(e,"rain"),a=Object.entries(n.years).map(([i,r])=>{const l=r.filter(h=>h!==null),c=l.length===12;return{year:Number(i),rain:c?b0(l.reduce((h,d)=>h+d,0)):null,whole:c?"yes":"no"}});return{outputs:{table:{columns:[{name:"year",kind:"number",key:!0},{name:"rain",kind:"number",unit:"mm",about:"the rain of the year's twelve months; none for a year that misses a month"},{name:"whole",kind:"text",about:"yes when every month of the year has its rain"}],rows:a,credits:[s]}}}}},k0=t=>Math.round(t*100)/100,$0={name:"barcelona-years",title:"Barcelona since 1780",role:"source",shelf:"Barcelona",summary:"Barcelona's mean temperature year by year since 1780, from the Meteocat's long series: the mean of each year's twelve months.",sentence:"Take Barcelona's mean temperature, year by year since 1780",inputs:[],outputs:[{name:"table",label:"table",type:"table"}],run:(t,{read:e})=>{const{series:n,credit:s}=xo(e,"temperature"),a=Object.entries(n.years).map(([i,r])=>{const l=r.filter(h=>h!==null),c=l.length===12;return{year:Number(i),mean:c?k0(l.reduce((h,d)=>h+d,0)/12):null,whole:c?"yes":"no"}});return{outputs:{table:{columns:[{name:"year",kind:"number",key:!0},{name:"mean",kind:"number",unit:"°C",about:"the mean of the year's twelve monthly means; none for a year that misses a month"},{name:"whole",kind:"text",about:"yes when every month of the year has its mean"}],rows:a,credits:[s]}}}}},x0=[$0,v0,y0],S0={name:"barcelona-series",sources:[w0,g0],nodes:x0},T0=9,dc=8,Ne={days:5,hoursADay:dc,dayNames:["Mon","Tue","Wed","Thu","Fri"],hourNames:Array.from({length:dc},(t,e)=>`${T0+e}:00`)},Zn=t=>Math.max(0,Math.min(100,t));function uc(t){const{focus:e,fatigue:n,featureSize:s,weeks:a,calendar:o,meetingTypes:i}=t,r=[];let l=0,c=0;for(let h=0;h<a;h+=1)for(let d=0;d<Ne.days;d+=1){let u=0,m=0;for(let f=0;f<Ne.hoursADay;f+=1){const p=i[o[`${d}-${f}`]??""];if(p){u=Zn(u+p.focus),m=Zn(m+p.fatigue),r.push({week:h,day:d,hour:f,inMeeting:!0,hourFocus:u,hourFatigue:m,hourProductivity:0,accumulatedProductivity:l,completedFeatures:c,featureCompleted:!1});continue}u=Zn(u+e),m=Zn(m+n);const g=Zn(u-m),w=s-l,b=g>w,v=b?w:g;b?(c+=1,l=0):l+=v,r.push({week:h,day:d,hour:f,inMeeting:!1,hourFocus:u,hourFatigue:m,hourProductivity:v,accumulatedProductivity:l,completedFeatures:c,featureCompleted:b}),b&&(u=0)}}return r}function wa(){return Array.from({length:Ne.hoursADay},()=>new Array(Ne.days).fill(0))}function ya(t,{hour:e,day:n},s){const a=t[e];a&&(a[n]=(a[n]??0)+s)}function mc(t,{featureSize:e,weeks:n}){const s=t[t.length-1],a=s?.completedFeatures??0,o=s?.accumulatedProductivity??0,i=a+Math.round(10*o/e)/10,r=a*e+o,l=Array.from({length:Ne.days},()=>({productivity:0,features:0,meetings:0})),c={focus:wa(),fatigue:wa(),productivity:wa(),features:wa()};for(const d of t){const u=l[d.day];u.productivity+=d.hourProductivity,d.featureCompleted&&(u.features+=1),d.inMeeting&&(u.meetings+=1),ya(c.focus,d,d.hourFocus),ya(c.fatigue,d,d.hourFatigue),ya(c.productivity,d,d.hourProductivity),d.featureCompleted&&ya(c.features,d,1)}const h=d=>d.map(u=>u.map(m=>n>0?m/n:0));return{totalFeatures:i,totalProductivity:r,averageFeaturesPerWeek:n>0?i/n:0,averageProductivityPerWeek:n>0?r/n:0,days:l,hours:{focus:h(c.focus),fatigue:h(c.fatigue),productivity:h(c.productivity),features:c.features}}}const Pl={width:480,height:240,pad:{top:10,right:10,bottom:34,left:36}},{width:fc,height:Ai,pad:ze}=Pl;function Pf(t,e,n,s){const a=fc-ze.left-ze.right,o=Ai-ze.top-ze.bottom,i=c=>ze.top+o-(t>0?c/t*o:0),r=s.map(c=>`<line class="grid" x1="${ze.left}" x2="${fc-ze.right}" y1="${i(c)}" y2="${i(c)}"/><text x="${ze.left-4}" y="${i(c)+3}" text-anchor="end">${c}</text>`).join(""),l=(n>1?[1,Math.ceil(n/2),n]:[]).filter((c,h,d)=>d.indexOf(c)===h).map(c=>`<text x="${ze.left+(c-1)/Math.max(1,n-1)*a}" y="${Ai-ze.bottom+14}" text-anchor="middle">${c}</text>`).join("");return`${r}${l}<text x="${ze.left+a/2}" y="${Ai-6}" text-anchor="middle">${e.x}</text><text transform="translate(9 ${ze.top+o/2}) rotate(-90)" text-anchor="middle">${e.y}</text>`}const{width:pc,height:Qn,pad:Be}=Pl;function Ff(t,e,n){const s=Math.max(...t.map(f=>f.values.length),1),a=Math.max(1,...t.flatMap(f=>f.values)),o=pc-Be.left-Be.right,i=Qn-Be.top-Be.bottom,r=o/s,l=r*.7/t.length,c=f=>Be.top+i-f/a*i,h=t.map((f,p)=>f.values.map((g,w)=>{const b=Be.left+w*r+r*.15+p*l;return`<rect class="${f.className}" x="${b.toFixed(1)}" y="${c(g).toFixed(1)}" width="${l.toFixed(1)}" height="${(Be.top+i-c(g)).toFixed(1)}"><title>${f.name}: ${Math.round(g*10)/10}</title></rect>`}).join("")).join(""),d=(n??[]).map((f,p)=>`<text x="${Be.left+p*r+r/2}" y="${Qn-Be.bottom+14}" text-anchor="middle">${f}</text>`).join(""),u=t.map((f,p)=>`<rect class="${f.className}" x="${Be.left+p*90}" y="${Qn-Be.bottom+20}" width="10" height="3"/><text x="${Be.left+p*90+14}" y="${Qn-Be.bottom+24}">${f.name}</text>`).join(""),m=Pf(a,e,n?0:s,Ho(a));return`<svg viewBox="0 0 ${pc} ${Qn}" role="img" aria-label="${e.y} by ${e.x}">${m}${h}${d}${u}</svg>`}const gc={sizeAt(t){return t<=500?t:t<=750?500+(t-500)*2:t<1e3?1e3+(t-750)*35:1e4},positionOf(t){return t<=500?t:t<=1e3?500+(t-500)/2:t<1e4?750+(t-1e3)/35:1e3}};function ba(t,e){const n=e.flat(),s=Math.min(...n),a=Math.max(...n),o=y("div",{class:"week"},y("span"),...Ne.dayNames.map(i=>y("span",{class:"head"},i)));return e.forEach((i,r)=>{o.append(y("span",{class:"hour"},Ne.hourNames[r]??""));for(const l of i){const c=a>s?(l-s)/(a-s):0;o.append(y("span",{class:"cell",style:`--heat:${(.1+c*.9).toFixed(2)}`},String(Math.round(l))))}}),y("div",{},y("h4",{},t),o)}function M0(t){const e={focus:25,fatigue:15,featureSize:300,weeks:8},n={"🍽️ Lunch":{focus:-100,fatigue:-100},"🏃 Sprint plan":{focus:-100,fatigue:50},"😴 Boring":{focus:-50,fatigue:-25}},s={};for(let N=0;N<Ne.days;N+=1)s[`${N}-3`]="🍽️ Lunch";let a="🏃 Sprint plan",o=null;const i=y("div",{class:"figures"}),r=y("div",{class:"chart"}),l=y("div",{class:"maps"}),c=y("div",{class:"week"}),h=y("select"),d=y("input",{type:"number",min:-100,max:100}),u=y("input",{type:"number",min:-100,max:100}),m=y("input",{type:"text",placeholder:"New meeting name",size:16}),f=(N,C,B,G,S=q=>q,P=q=>q)=>{const q=y("output",{},String(e[N])),H=y("input",{type:"range",min:B,max:G,value:P(e[N]),oninput:()=>{e[N]=S(Number(H.value)),q.textContent=String(e[N]),j()}});return y("label",{},`${C}: `,q,H)},p=y("div",{class:"dials"},f("focus","Focus an hour",0,100),f("fatigue","Fatigue an hour",0,100),f("featureSize","Feature size",0,1e3,gc.sizeAt,gc.positionOf),f("weeks","Weeks",1,16));function g(){h.replaceChildren(...Object.keys(n).map(C=>y("option",{value:C,selected:C===a},C)));const N=n[a];d.value=String(N?.focus??0),u.value=String(N?.fatigue??0)}h.addEventListener("change",()=>{a=h.value,g()});const w=()=>{n[a]={focus:Number(d.value)||0,fatigue:Number(u.value)||0},j()};d.addEventListener("change",w),u.addEventListener("change",w);const b=()=>{const N=m.value.trim();!N||n[N]||(n[N]={focus:0,fatigue:0},a=N,m.value="",g())},v=y("div",{class:"row"},y("span",{},"Paint: "),h,y("span",{},"focus "),d,y("span",{},"fatigue "),u,m,y("button",{type:"button",onclick:b},"Add"));let k=null;const x=N=>{if(k==="add"&&!s[N])s[N]=a;else if(k==="remove"&&s[N])delete s[N];else return;j()};function T(){c.replaceChildren(y("span"),...Ne.dayNames.map(N=>y("span",{class:"head"},N))),Ne.hourNames.forEach((N,C)=>{c.append(y("span",{class:"hour"},N));for(let B=0;B<Ne.days;B+=1){const G=`${B}-${C}`,S=s[G];c.append(y("span",{class:S?"slot meeting":"slot",title:S??"free",onpointerdown:P=>{P.preventDefault(),k=s[G]?"remove":"add",x(G)},onpointerenter:()=>{k&&x(G)}},S?S.slice(0,2):""))}})}window.addEventListener("pointerup",()=>{k=null});const $=y("div",{class:"row"}),M=()=>{o={summary:mc(uc({...e,calendar:s,meetingTypes:n}),e),weeks:e.weeks},j()},I=()=>{o=null,j()};function j(){T();const N=uc({...e,calendar:s,meetingTypes:n}),C=mc(N,e),B=e.weeks*Ne.days*Ne.hoursADay;i.replaceChildren(y("div",{class:"clean"},y("strong",{},C.totalFeatures.toFixed(1)),"features finished"),y("div",{},y("strong",{},C.averageFeaturesPerWeek.toFixed(2)),"features a week"),y("div",{},y("strong",{},Math.round(C.totalProductivity/B).toString()),"productivity an hour"),y("div",{},y("strong",{},String(B)),"hours simulated")),$.replaceChildren(o?y("span",{},`Baseline: ${o.summary.averageFeaturesPerWeek.toFixed(2)} features a week over ${o.weeks} weeks; now ${C.averageFeaturesPerWeek.toFixed(2)}. `):y("span",{},"Keep this run to compare against: "),y("button",{type:"button",onclick:M},o?"Save again":"Save as baseline")),o&&$.append(y("button",{type:"button",onclick:I},"Clear")),r.innerHTML=Ff([{name:"Productivity",className:"clean",values:C.days.map(G=>G.productivity/e.weeks)},{name:"Features ×100",className:"debt",values:C.days.map(G=>G.features/e.weeks*100)}],{x:"",y:"A day, on average"},Ne.dayNames),r.prepend(y("h4",{},"The shape of a week")),l.replaceChildren(ba("Focus",C.hours.focus),ba("Fatigue",C.hours.fatigue),ba("Productivity",C.hours.productivity),ba("Features finished",C.hours.features))}g(),t.append(p,v,y("div",{class:"charts"},c,r),i,$,l),j()}const A0={name:"developer-meetings",apps:{"developer-meetings":M0}},es={exams:[.01,.01,.02,.01,.05,.2,.05,.1,.2,.3,.5,.4,.3,.2,.1,.05,.1,.3,.8,1,.4],labs:[.01,.02,.03,.04,.06,.09,.12,.17,.23,.32,.44,.48,.58,.78,.87,.89,.78,.75,.62,.45,.2]},Ei={x:{frames:1,pace:1},normal:{frames:2,pace:1},normal1:{frames:2,pace:1},normal2:{frames:2,pace:1},est:{frames:7,pace:5},zz:{frames:2,pace:5},bt:{frames:6,pace:1},http:{frames:8,pace:2},pract:{frames:5,pace:1},no:{frames:4,pace:3},bar0:{frames:6,pace:1},amig:{frames:4,pace:3},suplica:{frames:2,pace:3}};class Bf{static everyImage=Object.entries(Ei).flatMap(([e,{frames:n}])=>Array.from({length:n},(s,a)=>`${e}${a}`));series="x";frame=0;wait=0;after=null;shaking=-1;get image(){return`${this.series}${this.frame}`}play(e){if(this.shaking>=0){this.after=e;return}e!==this.series&&(this.wait=0),this.show(e)}flash(e,n){this.shaking<0&&(this.after=this.series),this.shaking=n,this.show(e)}stop(){this.shaking=-1,this.after=null,this.series="x",this.frame=0}beat(){if(this.shaking===0&&this.after&&this.show(this.after),this.shaking>=0&&(this.shaking-=1),this.wait>0&&(this.wait-=1),this.wait>0)return;const{frames:e,pace:n}=Ei[this.series];this.frame=(this.frame+1)%e,this.wait=n}show(e){this.series=e,this.frame%=Ei[e].frames}}const De=3,Yt=16,E0=25,xt=20,wc=22,Oi=200,Ii=100,Ci=100,yc=30,bc=-10,O0=.05,I0=.3,vc=10/De,kc={superior:40,tecnica:25},C0={step:0,hour:0,day:0,term:1,doing:"idle",boredom:0,stress:0,labHabit:10,studyHabit:10,chatHabit:10,barHabit:10,friends:10,sleep:0,terminal:0,exams:Array(10).fill(0),labs:Array(10).fill(0),enrolled:4,passed:0,left:9,selection:!0,alfas:Array(6).fill(1),asks:null,suggested:0,ended:null,said:[]},N0=`Sorry, but you no longer belong to this faculty. :(



Normal.`,j0=`Hey, what are you playing at????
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
attention, doesn't it?)`,L0=`Don't you know that stress is really bad
for your health? Your Fibergochi has had to
leave the faculty, be more careful next time!
See if you can take its mind off things a little,
make new and interesting friends... or not so much...`;class Ur{constructor(e,n={}){this.random=e;const s={...C0,...n};this.s={...s,exams:[...s.exams],labs:[...s.labs],alfas:[...s.alfas],said:[...s.said]},this.s.ended===null&&this.show(this.s.doing)}random;s;sprite=new Bf;beats=0;get state(){return{...this.s,exams:[...this.s.exams],labs:[...this.s.labs],alfas:[...this.s.alfas],said:[...this.s.said]}}get picture(){return this.sprite.image}get clock(){const e=this.s.step+this.s.hour*De,n=e*30%60;return`${this.s.day+1}, ${Math.floor(e/(De*Yt)*24)}:${n<10?"0":""}${n}h (${this.s.term})`}get examsPending(){return this.studyLeft>0}get labsPending(){return this.labLeft>0}get studyLeft(){return this.taken(this.s.exams).reduce((e,n)=>e+Math.max(n,0),0)}get labLeft(){return this.taken(this.s.labs).reduce((e,n)=>e+Math.max(n,0),0)}get hasTerminal(){return this.s.terminal>0}get lampsLit(){return this.s.day<xt||this.beats%3===1}get enrolment(){return{most:Math.min(10,this.s.left),suggested:this.s.suggested}}get alive(){return this.s.ended===null}get waiting(){return this.s.said.length>0||this.s.asks!==null}step(){!this.alive||this.waiting||(this.keepHabits(),this.studyOrWork(),this.holdTerminal(),this.browseOn(),this.getBored(),this.calmDown(),this.alive&&(this.searchTerminal(),this.followHabits(),this.stayAtBar(),this.s.step+=1,this.s.step>=De&&(this.s.step=0,this.nextHour())))}animate(){!this.alive||this.waiting||(this.beats+=1,this.sprite.beat())}studyOrSleep(){this.alive&&(this.s.day<=xt?this.set(this.random()<.5?"studying":"asleep"):this.sprite.flash("no",24))}browse(){this.alive&&(this.s.terminal?this.set("browsing"):this.sprite.flash("no",14))}goToBar(){this.alive&&this.set("bar")}makeFriends(){this.alive&&this.set("friends")}lookForTerminal(){this.alive&&(this.s.terminal<=0?this.set("looking"):this.sprite.flash("no",10))}beg(){if(!this.alive)return;const{exams:e,labs:n}=this.s,s=i=>e[i]+n[i],a=this.taken(e).map((i,r)=>r).filter(i=>s(i)>0);if(this.s.day<xt||a.length===0)return this.sprite.flash("no",10);const o=a.reduce((i,r)=>s(r)<s(i)?r:i);this.sprite.flash("suplica",20),this.random()<I0&&(e[o]-=this.random()*vc),this.s.stress+=vc*this.random()}alfa(){if(!this.alive)return;const{term:e,left:n,selection:s,alfas:a,enrolled:o,exams:i,labs:r,day:l,passed:c}=this.s;let h=`Score: this is term ${e} you have been at the FIB.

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

`}if(l<=wc){const d=[0,0,0,0,0];for(let m=0;m<o;m+=1){const f=i[m]+r[m];d[f<=0?0:f<=2*De?1:f<=5*De?2:f<=8*De?3:4]+=1}const u=["subjects going well","that will go well with a little effort","subjects you should get down to","subjects you find hard","subjects you had better pray for"];d.forEach((m,f)=>{m>0&&(h+=`You have ${m} ${u[f]}.
`)}),h+=`You are enrolled in ${o} subjects in all.`}else h+=`Of ${o}, ${c} are passed.`;this.s.said.push(h)}dismiss(){this.s.said.shift()}enrol(e){return this.s.asks!=="enrol"||!Number.isInteger(e)||e<1||e>this.enrolment.most?!1:(this.s.enrolled=e,this.s.asks=null,!0)}choose(e){this.s.asks==="degree"&&(this.s.left=kc[e],this.askEnrolment())}keepHabits(){const{doing:e}=this.s;e==="lab"?this.s.labHabit+=1:e==="studying"?this.s.studyHabit+=1:e==="browsing"?this.s.chatHabit+=1:e==="friends"?this.s.friends+=1:e==="bar"&&(this.s.barHabit+=1,this.s.friends+=.4),this.s.friends=Math.min(this.s.friends,Ci)}studyOrWork(){if(this.s.doing==="lab"){if(!this.labsPending)return this.set("idle");const e=this.easiest(this.s.labs);100-this.s.exams[e]>this.random()*100&&(this.s.labs[e]-=1)}else if(this.s.doing==="studying"){if(!this.examsPending)return this.set("idle");this.s.exams[this.easiest(this.s.exams)]-=1}}easiest(e){const{exams:n,labs:s}=this.s;let a=this.taken(e).findIndex(i=>i>0),o=n[a]+s[a]+a;for(let i=a+1;i<this.s.enrolled;i+=1){const r=n[i]+s[i];o>r&&e[i]>0&&(a=i,o=r+i)}return a}holdTerminal(){if(this.s.day>xt||this.s.terminal<=0){this.s.terminal=0;return}this.s.doing==="idle"&&this.labsPending&&this.set("lab"),this.s.doing==="lab"?this.s.terminal=Math.round(this.s.terminal+this.random()):(this.s.doing!=="browsing"||this.random()<=es.labs[this.s.day])&&(this.s.terminal-=1),this.s.terminal=Math.max(this.s.terminal,0)}browseOn(){this.s.doing==="browsing"&&(this.s.boredom+=Math.round(.5*this.random()),this.s.terminal<=0&&this.set("idle"))}getBored(){const{doing:e}=this.s;if(e==="idle"?(this.s.boredom+=1,this.s.boredom%10===0&&this.set("idle")):e==="studying"?this.s.boredom+=.1:e==="lab"?this.s.boredom+=this.random()/2:e==="asleep"?this.s.boredom-=1:e==="bar"&&(this.s.boredom-=this.random()),this.s.boredom>Oi)return this.end("bad",j0);this.s.boredom=Math.max(this.s.boredom,-Oi/2)}calmDown(){this.s.doing==="bar"&&(this.s.stress-=1),this.s.stress=Math.max(this.s.stress,0),this.s.stress>Ii&&this.end("bad",L0)}searchTerminal(){const{doing:e,day:n}=this.s;if(e==="looking"&&n<=xt&&this.s.terminal<=0){this.s.stress+=1;const s=(.5+es.exams[n])*(1-es.labs[n]),a=this.random();if(a<=s){const o=(a<=s/2?4:2)*(De+1);this.s.terminal=Math.round(o*this.random()),this.set("idle")}}else e==="looking"&&this.set("idle");n>xt&&(this.s.terminal=0)}followHabits(){const{doing:e,hour:n}=this.s,s=this.s.labHabit/this.s.chatHabit/2,a=this.s.chatHabit/this.s.labHabit/2,o=this.s.studyHabit/this.s.barHabit/2,i=this.labsPending,r=l=>this.random()<l;if(this.s.terminal>0)if(e==="lab")s<=.5?r(.5-s)&&this.set("browsing"):i||this.set(this.random()>(.5-a)*2?"browsing":"idle");else if(e==="browsing")if(i){const[l,c]=this.s.terminal<De?[2,1]:[1,2];(a<=.5?r((.5-a)*l):this.random()>(.5-s)*c)&&this.set("lab")}else a<.5&&this.random()*.4>a&&this.set("idle");else(e==="idle"||e==="studying")&&(this.s.friends>Ci/2&&r(.5-o)&&this.set("bar"),a<=.5&&r(.5-a)&&this.set("browsing"),s<=.5&&r(.5-s)&&i&&this.set("lab"));else if(e==="studying"&&o<=.5){const l=n<Yt/4?De:n>3*Yt/4?De/2:1;this.random()*l<.5-o&&this.set("bar")}}stayAtBar(){this.s.doing==="bar"&&this.s.friends/Ci<this.random()/2&&this.set("idle")}nextHour(){if(this.getSleepy(),this.s.doing==="lab"&&(this.s.boredom+=Math.round(4*this.random())),this.classInTheRoom(),this.s.hour<Yt-1){this.s.hour+=1;return}this.s.hour=0,this.nextDay()}getSleepy(){const e=this.s.hour<Yt*3/4;this.s.doing!=="asleep"?(e?this.s.sleep+=1:this.s.doing==="idle"&&this.s.sleep>5?this.set("asleep"):this.s.sleep+=2+(this.s.terminal>0?1:0),this.s.sleep>(this.s.terminal>0?yc*1.25:yc)&&this.set("asleep")):e&&this.s.sleep<bc/4?this.set("idle"):(this.s.sleep-=2,this.s.sleep<bc&&this.set("idle"))}classInTheRoom(){const{hour:e}=this.s;e>=Yt/3&&e<=2*Yt/3&&this.random()<O0&&(this.s.terminal=0)}nextDay(){const{day:e}=this.s;if(this.fadeHabits(),e<xt?this.bringWork():e===wc&&this.mark(),e<E0-1){this.s.day+=1;return}this.s.day=0,this.nextTerm()}fadeHabits(){const e=n=>Math.max(1,Math.round(n*.9));this.s.labHabit=e(this.s.labHabit),this.s.studyHabit=e(this.s.studyHabit),this.s.barHabit=e(this.s.barHabit),this.s.chatHabit=e(this.s.chatHabit),this.s.friends=e(this.s.friends)}bringWork(){const e=this.s.day+5;if(this.s.day===0)for(let n=e;n>=0;n-=1)this.bringWorkFor(n);else e<xt&&this.bringWorkFor(e)}bringWorkFor(e){for(let n=0;n<this.s.enrolled;n+=1){const s=De*((n+1)/2)+1;this.random()<=es.labs[e]&&(this.s.labs[n]+=Math.round(s*this.random())),this.random()<=es.exams[e]&&(this.s.exams[n]+=Math.round(s*this.random()))}}mark(){for(let e=0;e<this.s.enrolled;e+=1)this.s.exams[e]+this.s.labs[e]<De&&(this.s.passed+=1);this.s.alfas=[...this.s.alfas.slice(1),this.s.alfas[5]],this.s.exams.fill(0),this.s.labs.fill(0)}nextTerm(){const{enrolled:e,passed:n,selection:s,term:a}=this.s;if(this.s.alfas[5]=s?1:e?n/e:0,this.s.alfas.filter(o=>o<.5).length>3)return this.end("bad","You have 4 Alfa parameters below 0.5, bye, bye.");if(this.s.left-=n,this.s.passed=0,this.s.term+=1,this.s.left<=0){if(!s)return this.end("good",`Very Good!
You did it!!!!!!!
Your Fibergochi has finished the degree!!!!!
`,`ERROR 315: in module KERNEL386.EXE,
page 0137:0A285F43.
An UNFORESEEN situation has occurred,
we are very sorry, but we thought that
nobody would ever get here, where no
other man has gone before!.`);this.s.selection=!1,this.s.said.push("You have SUCCESSFULLY finished the SELECTION PHASE!!!!!"),this.s.asks="degree";return}if(s&&a===2&&this.s.left>8)return this.end("bad","BACARRA!!!!");if(s&&a>3){if(this.s.left>2)return this.end("bad","You have not got through the Selection Phase.");this.s.said.push(`You have not passed everything, but it is not serious.
YOU HAVE GOT THROUGH THE SELECTION PHASE, but... They will not throw you out, but you have to go to
the Técnica (or rather, they make you).`),this.s.left=kc.tecnica,this.s.selection=!1}this.askEnrolment()}askEnrolment(){this.s.asks="enrol",this.s.suggested=Math.min(Math.round(this.random()*4)+3,this.s.left)}taken(e){return e.slice(0,this.s.enrolled)}set(e){this.s.doing=e,this.show(e)}show(e){if(e==="lab")this.sprite.play("pract");else if(e==="studying")this.sprite.play("est");else if(e==="asleep")this.sprite.play("zz");else if(e==="looking")this.sprite.play("bt");else if(e==="friends")this.sprite.play("amig");else if(e==="browsing")this.sprite.play("http");else if(e==="bar")this.sprite.play("bar0");else{const n=this.s.boredom+this.s.stress,s=Oi+Ii;n<s/3?this.sprite.play("normal"):n<s/1.5?this.sprite.play("normal1"):this.sprite.play("normal2"),this.s.stress>Ii*2/3&&this.sprite.play("normal2")}}end(e,...n){this.s.said.push(...n),e==="bad"&&this.s.said.push(N0),this.s.ended=e,this.s.asks=null,this.sprite.stop()}}const P0=["step","hour","day","term","boredom","stress","labHabit","studyHabit","chatHabit","barHabit","friends","sleep","terminal","enrolled","passed","left","suggested"],F0=["idle","asleep","studying","browsing","looking","lab","bar","friends"],Ni=(t,e)=>Array.isArray(t)&&t.length===e&&t.every(n=>Number.isFinite(n));function B0(t){let e;try{e=JSON.parse(t??"null")}catch{return null}return typeof e!="object"||e===null||Array.isArray(e)?null:P0.every(s=>Number.isFinite(e[s]))&&F0.includes(e.doing)&&Ni(e.exams,10)&&Ni(e.labs,10)&&Ni(e.alfas,6)&&typeof e.selection=="boolean"&&[null,"enrol","degree"].includes(e.asks)&&[null,"good","bad"].includes(e.ended)&&Array.isArray(e.said)&&e.said.every(s=>typeof s=="string")?e:null}const R0={x:"A cross: there is no Fibergochi.",normal:"The Fibergochi, standing about.",normal1:"The Fibergochi, standing about, getting bored.",normal2:"The Fibergochi, bored stiff.",est:"The Fibergochi at a desk, studying.",zz:"The Fibergochi, asleep.",bt:"A room full of terminals, all taken, and the Fibergochi looking for a free one.",http:"A terminal, and the Fibergochi browsing: http.",pract:"The Fibergochi at a terminal, doing a lab.",no:"The Fibergochi, shaking its head.",bar0:"The Fibergochi at the bar with its friends, drinks on the table.",amig:"The Fibergochi with a group of friends.",suplica:"The Fibergochi on the floor, begging."},D0=[[["study","estudio","Study/Sleep","to study or to sleep."]],[["http","http","http","to have a good time at a terminal (if you have one)."],["alfa","alfa","alfa","see the score."],["bar","bar","Bar","go to the bar, have a drink or play mus."]],"screen",[["friends","amigos","Friends","to make new friends."],["terminal","bt","Find terminal","look for a terminal to do labs, or not."],["beg","suplica","Beg","to try to get more passes."]]],W0={slow:"slow",normal:"normal",fast:"fast"};function $c(t,[e,n,s,a]){if(t<=0)return e;if(t<3)return`${n}, under an hour`;const o=Math.round(t/3);return`${t<15?s:a}, about ${o} ${o===1?"hour":"hours"}`}const gt=(t,e,{title:n="",disabled:s=!1}={})=>`<button type="button" data-do="${t}"${n?` title="${A(n)}"`:""}${s?" disabled":""}>${e}</button>`;function Rf(t,{running:e,confirmingNew:n,pace:s,picked:a=null}){const o=!t.alive||t.waiting||n,i=f=>f&&t.lampsLit?"on":"off",r=[["exam",i(t.examsPending),$c(t.studyLeft,["nothing to study","a little to study","something to study","a lot to study"])],["lab",i(t.labsPending),$c(t.labLeft,["no lab to do","a little lab work","some lab work","a lot of lab work"])],["terminal",t.hasTerminal?"on":"off",t.hasTerminal?"a terminal":t.labsPending?"no terminal, and labs need one":"no terminal"]],l=r.map(([f,p,g])=>`<li><button type="button" class="lamp ${p}" data-do="lamp-${f}" data-lamp="${f}" title="${f}: ${g}">${f}</button></li>`).join(""),c=r.map(([f,p,g])=>`<li class="${p}${f===a?" picked":""}" data-lamp="${f}"><b>${f}</b> ${g}</li>`).join(""),h=t.picture,d=R0[h.replace(/\d$/,"")]??"",u=`<div class="screen"><ul class="lamps" data-show="lamps">${l}</ul><img data-show="picture" src="/fibergochi/${h}.gif" alt="${d}" width="200" height="160"></div>`;return`<div class="fibergochi"><div class="egg"><p class="by"><span>by</span> Night</p>${D0.map(f=>f==="screen"?u:`<div class="keys">${f.map(([p,g,w,b])=>{const[v,k]=g==="alfa"?[15,11]:[22,21];return gt(p,`<img src="/fibergochi/keys/${g}.gif" alt="${w}" width="${v*2}" height="${k*2}">`,{title:`${w}: ${b}`,disabled:o})}).join("")}</div>`).join("")}</div><div class="panel"><p class="time"><output data-show="clock">${t.clock}</output> ${gt("pause",e?"pause":"go on")} ${gt("speed",`speed: ${W0[s]}`,{title:"Change the speed of time."})} ${gt("new","new")}</p><ul class="legend" data-show="legend">${c}</ul>${H0(t,n)}</div></div>`}function H0(t,e){const{said:n,asks:s}=t.state,a=(o,...i)=>`<div class="dialog" role="alertdialog"><p>${A(o).replaceAll(`
`,"<br>")}</p><p>${i.join(" ")}</p></div>`;if(e)return a("Are you sure you want a new Fibergochi?",gt("new-yes","OK"),gt("new-no","Cancel"));if(n.length>0)return a(n[0],gt("ok","OK"));if(s==="degree")return a("Do you want to do the Superior?",gt("superior","OK"),gt("tecnica","Cancel"));if(s==="enrol"){const{most:o,suggested:i}=t.enrolment;return`<form class="dialog" data-do="enrol"><label>How many credits do you want to enrol in? [1..${o}] <input type="number" name="credits" min="1" max="${o}" value="${i}"></label> <button type="submit">OK</button></form>`}return""}const xc="fibergochi:1999-03-02",ji={slow:1e3,normal:400,fast:10},q0={slow:"normal",normal:"fast",fast:"slow"},z0=100,G0=10;function _0(t){let e=new Ur(Math.random,m()??{}),n=!0,s=!1,a=null,o="slow",i=0;const r=Ws(t),l=document.createElement("div"),c=y("div",{hidden:!0},...Bf.everyImage.map($=>y("img",{src:`/fibergochi/${$}.gif`,alt:"",width:50,height:40}))),h=()=>Rf(e,{running:n,confirmingNew:s,pace:o,picked:a});function d(){const $=document.activeElement instanceof HTMLElement&&l.contains(document.activeElement)?document.activeElement.dataset.do:void 0;l.innerHTML=h(),$&&l.querySelector(`[data-do="${$}"]`)?.focus()}function u(){const $=document.createElement("div");$.innerHTML=h();for(const M of l.querySelectorAll("[data-show]")){const I=$.querySelector(`[data-show="${M.dataset.show}"]`);I&&(M instanceof HTMLImageElement?M.getAttribute("src")!==I.getAttribute("src")&&(M.src=I.getAttribute("src")??"",M.alt=I.getAttribute("alt")??""):M.innerHTML!==I.innerHTML&&(M.innerHTML=I.innerHTML))}}function m(){try{return B0(localStorage.getItem(xc))}catch{return null}}function f(){try{localStorage.setItem(xc,JSON.stringify(e.state))}catch{}}const p=()=>n&&r.onScreen()&&e.alive&&!e.waiting;let g=setTimeout(w,ji[o]);function w(){if(g=setTimeout(w,ji[o]),!!p()){if(e.step(),i+=1,e.waiting||!e.alive){f(),d();return}i%G0===0&&f(),u()}}const b=setInterval(()=>{p()&&(e.animate(),u())},z0),v={study:()=>e.studyOrSleep(),http:()=>e.browse(),alfa:()=>e.alfa(),bar:()=>e.goToBar(),friends:()=>e.makeFriends(),terminal:()=>e.lookForTerminal(),beg:()=>e.beg()},k={pause:()=>n=!n,speed:()=>{o=q0[o],clearTimeout(g),g=setTimeout(w,ji[o])},new:()=>s=!0,"new-no":()=>s=!1,"new-yes":()=>{e=new Ur(Math.random),s=!1,n=!0},ok:()=>e.dismiss(),superior:()=>e.choose("superior"),tecnica:()=>e.choose("tecnica")};function x($){const M=$.target.closest("button[data-do]")?.dataset.do??"";M.startsWith("lamp-")?(a=M.slice(5),u()):v[M]?(v[M](),e.waiting?d():u()):k[M]&&(k[M](),f(),d())}function T($){$.preventDefault();const M=$.target.querySelector("input[name=credits]");M&&e.enrol(Number(M.value))&&(f(),d())}return t.addEventListener("click",x),t.addEventListener("submit",T),window.addEventListener("pagehide",f),t.replaceChildren(l,c),d(),()=>{clearTimeout(g),clearInterval(b),r.stop(),f(),t.removeEventListener("click",x),t.removeEventListener("submit",T),window.removeEventListener("pagehide",f)}}const U0=()=>Rf(new Ur(Math.random),{running:!0,confirmingNew:!1,pace:"slow"}),Y0={name:"fibergochi",apps:{fibergochi:_0},stills:{fibergochi:U0}},ut=t=>[...t.replace(/\s/g,"")].map(e=>e==="#"?1:0),Dn={A:ut(".###. #...# ##### #...# #...#"),B:ut("####. #...# ####. #...# ####."),C:ut(".#### #.... #.... #.... .####"),D:ut("####. #...# #...# #...# ####."),E:ut("##### #.... ####. #.... #####"),H:ut("#...# #...# ##### #...# #...#"),O:ut(".###. #...# #...# #...# .###."),T:ut("##### ..#.. ..#.. ..#.. ..#.."),X:ut("#...# .#.#. ..#.. .#.#. #...#")};function zs(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const J0=t=>1/(1+Math.exp(-t));class K0{weights;constructor(e,n){const s=zs(n);this.weights=e.slice(1).map((a,o)=>Array.from({length:a},()=>Array.from({length:e[o]+1},()=>s()-.5)))}forward(e){const n=[[...e]];for(const s of this.weights){const a=[...n[n.length-1],1];n.push(s.map(o=>J0(o.reduce((i,r,l)=>i+r*a[l],0))))}return n}answer(e){return this.forward(e).pop()}learn(e,n,s){const a=this.forward(e),o=a[a.length-1];let i=o.map((l,c)=>(l-n[c])*l*(1-l));for(let l=this.weights.length-1;l>=0;l-=1){const c=[...a[l],1],h=this.weights[l],d=a[l].map((u,m)=>{let f=0;for(let p=0;p<h.length;p+=1)f+=h[p][m]*i[p];return f*u*(1-u)});for(let u=0;u<h.length;u+=1)for(let m=0;m<c.length;m+=1)h[u][m]-=s*i[u]*c[m];i=d}let r=0;for(let l=0;l<o.length;l+=1)r+=(o[l]-n[l])**2;return r/2}}const V0=10,Sc=.5;class Df{constructor(e,n){this.shapes=e,this.network=new K0([25,V0,e.length],n),this.noise=zs(n+1)}shapes;network;noise;rounds=0;error=0;train(e){for(let n=0;n<e;n+=1){let s=0;this.shapes.forEach(({pixels:a},o)=>{const i=this.shapes.map((l,c)=>c===o?1:0),r=Math.floor(this.noise()*a.length);s+=this.network.learn(a,i,Sc),s+=this.network.learn(a.map((l,c)=>c===r?1-l:l),i,Sc)}),this.error=s,this.rounds+=1}}read(e){const n=this.network.answer(e);return this.shapes.map(({name:s},a)=>({letter:s,score:n[a]}))}}const X0=[{name:"A",pixels:Dn.A},{name:"B",pixels:Dn.B}];function Yr(t=X0){const e=new Df(t,1);return e.train(200),e}const Z0=3;function Wf(t,e,n){const s=t.trim();return s===""?"Give it a name first.":[...s].length>Z0?"A name of three characters at most.":n.includes(s)?`“${s}” is already a letter it knows.`:e.some(Boolean)?null:"There is no ink on the grid to remember."}const Q0=t=>Array.isArray(t)&&t.length===25&&t.every(e=>e===0||e===1);function ek(t,e=[]){let n;try{n=JSON.parse(t??"[]")}catch{return[]}if(!Array.isArray(n))return[];const s=[];for(const a of n){const{name:o,pixels:i}=a??{};typeof o!="string"||!Q0(i)||Wf(o,i,[...e,...s.map(r=>r.name)])||s.push({name:o.trim(),pixels:i})}return s}function Hf(t,e){const n=e.map((r,l)=>`<button type="button" class="cell" data-at="${l}" aria-pressed="${r?"true":"false"}" aria-label="cell ${l+1}"></button>`).join(""),s=t.read(e),a=s.reduce((r,l)=>l.score>r.score?l:r),o=s.map(({letter:r,score:l})=>`<tr${r===a.letter?' class="best"':""}><th scope="row">${A(r)}</th><td class="sure"><span class="bar" style="--p:${l.toFixed(3)}"></span>${Math.round(l*100)}%</td></tr>`).join(""),i=t.rounds===0?"It has not been taught anything yet: every answer is a guess.":`It reads <b>${A(a.letter)}</b>, after ${t.rounds} rounds of lessons.`;return`<div class="letters"><div class="grid" role="group" aria-label="the drawing, five cells by five">${n}</div><div class="reading"><p>${i}</p><table class="answers"><tbody>${o}</tbody></table></div></div>`}const Tc="first-network:own",Mc=Object.entries(Dn).map(([t,e])=>({name:t,pixels:e}));function tk(t){let e=p();const n=new Set(["A","B",...e.map(({name:$})=>$)]),s=()=>[...Mc,...e];let a=Yr(m()),o=[...Dn.A];const i=y("div",{onclick:$=>{const M=$.target.closest("[data-at]")?.dataset.at;M!==void 0&&(o[Number(M)]=1-o[Number(M)],d())}}),r=y("div",{class:"row"}),l=y("div",{class:"row taught"}),c=y("input",{type:"text",maxlength:3,size:4,"aria-label":"a name for the drawing"}),h=y("p",{class:"error",hidden:!0});function d(){i.innerHTML=Hf(a,o)}function u($){o=$,d()}function m(){return s().filter($=>n.has($.name))}function f(){a=Yr(m()),d()}function p(){try{return ek(localStorage.getItem(Tc),Object.keys(Dn))}catch{return[]}}function g(){try{localStorage.setItem(Tc,JSON.stringify(e))}catch{}}function w(){const $=Wf(c.value,o,s().map(I=>I.name));if(h.textContent=$??"",h.hidden=$===null,$)return;const M={name:c.value.trim(),pixels:[...o]};e=[...e,M],n.add(M.name),c.value="",g(),k(),f()}function b($){e=e.filter(M=>M.name!==$),n.delete($);for(const M of Mc)n.size<2&&n.add(M.name);g(),k(),f()}const v=($,M)=>y("button",{type:"button",onclick:M},$);function k(){r.replaceChildren("Draw ",...s().map($=>v($.name,()=>u([...$.pixels]))),v("one cell wrong",()=>{const $=Math.floor(Math.random()*o.length);u(o.map((M,I)=>I===$?1-M:M))}),v("clear",()=>u(o.map(()=>0)))),l.replaceChildren("Taught: ",...s().map($=>{const M=y("input",{type:"checkbox",value:$.name,checked:n.has($.name),onchange:()=>{M.checked?n.add($.name):n.size>2?n.delete($.name):M.checked=!0,f()}}),I=e.includes($)&&y("button",{type:"button",class:"forget","aria-label":`forget ${$.name}`,onclick:()=>b($.name)},"×");return y("label",{},M,` ${$.name}`,I)}))}const x=y("div",{class:"row"},v("teach 100 more rounds",()=>{a.train(100),d()}),v("forget everything",()=>{a=new Df(a.shapes,1),d()})),T=y("div",{class:"row own"},"Your own: draw it, name it ",c,v("remember this drawing",()=>w()),h);k(),t.replaceChildren(r,i,l,x,T),d()}const nk=()=>Hf(Yr(),Dn.A),sk={name:"first-network",apps:{letters:tk},stills:{letters:nk}},ak=1.5,ok=.02,ik=.25;class rk{constructor(e,n,s,a){this.credit=s,this.random=a,this.remaining=[...e],this.buyers=n.map(o=>({bidder:o,credit:s,won:[],error:null}))}credit;random;buyers;remaining;sold=[];turns=[];get over(){return this.remaining.length===0}get next(){return this.remaining[0]}get market(){return{lots:this.remaining,credits:Object.fromEntries(this.buyers.map(e=>[e.bidder.name,e.credit])),sales:this.sold}}demands(){const e=this.next;return Object.fromEntries(this.buyers.map(n=>[n.bidder.name,e?this.demandOf(n,e):null]))}sell(){const e=this.remaining.shift();if(!e)throw new Error("the floor is empty");const n=this.buyers.map(o=>this.demandOf(o,e)),s=Object.fromEntries(this.buyers.map((o,i)=>[o.bidder.name,n[i]===null?null:e.value/(1+n[i])])),a=this.buyers.filter(o=>(s[o.bidder.name]??0)>o.credit).map(o=>o.bidder.name);for(let o=e.value*ak;o>=e.value*ik;o-=e.value*ok){const i=(e.value-o)/o,r=this.buyers.filter((c,h)=>c.credit>=o&&i>=(n[h]??1/0));if(r.length===0)continue;const l=r[Math.min(r.length-1,Math.floor(this.random()*r.length))];return l.credit-=o,l.won.push(e),this.record({lot:e,buyer:l.bidder.name,price:o},s,a)}return this.record({lot:e,buyer:null,price:null},s,a)}standings(){return this.buyers.map(({bidder:e,credit:n,won:s,error:a})=>{const o=s.reduce((r,l)=>r+l.value,0),i=this.credit-n;return{name:e.name,credit0:this.credit,credit:n,spent:i,lots:s.length,value:o,profit:o-i,error:a}})}record(e,n,s){return this.sold.push(e),this.turns.push({sale:e,bids:n,short:s}),e}demandOf(e,n){try{const s=e.bidder.demands(n,this.market,e.bidder.name);if(typeof s!="number"||Number.isNaN(s))throw new Error(`demanded ${String(s)}, not a margin`);return e.error=null,s}catch(s){return e.error=s instanceof Error?s.message:String(s),null}}}const Ac=[["sardines",30],["anchovies",40],["squid",90],["hake",120],["sole",180],["prawns",250],["monkfish",300],["tuna",400]];function lk(t,e){return Array.from({length:t},(n,s)=>{const[a,o]=Ac[Math.floor(e()*Ac.length)];return{id:s+1,kind:a,value:Math.round(o*(.7+.6*e()))}})}const hk=60;function qf(t,e,n){const s=zs(t),a=lk(hk,s),o=a.reduce((i,r)=>i+r.value,0);return new rk(a,e,n*o/Math.max(1,e.length),s)}function Ec(t,e="You"){const n=new Function("lot","market","me",t);return{name:e,demands:n}}const Oc=`// Return the margin you demand: (value - price) / price.
// You are told the lots still to sell, everyone's credit, and every sale so far.
// This is Vicente. Change the 0.9 first.
const fish = market.lots.reduce((sum, lot) => sum + lot.value, 0);
const money = 0.9 * Object.values(market.credits).reduce((sum, c) => sum + c, 0);
if (money <= 0) return 0.001;
return Math.max(0.001, (fish - money) / money);
`,ck=12,tt=t=>Math.round(t).toString(),Ic=t=>t===null?"—":t===1/0?"∞":`${Math.round(t*100)}%`;function zf(t){const e=t.next,n=t.demands(),s=[...t.standings()].sort((h,d)=>d.profit-h.profit),a=Math.max(1,...s.map(h=>Math.abs(h.profit))),o=e?`<p class="lot">Next on the floor: <b>a box of ${A(e.kind)}</b>, which resells for ${tt(e.value)}. The price starts at ${tt(e.value*1.5)} and falls.</p>`:'<p class="lot">The floor is empty.</p>',r=`<table class="board"><thead><tr><th>buyer</th><th>asks</th><th>holds</th><th>spent</th><th>worth</th><th>credit</th><th>profit</th></tr></thead><tbody>${s.map(({name:h,lots:d,spent:u,value:m,profit:f,credit:p,error:g})=>{const w=g?`<td class="asks error" colspan="5">${A(g)}</td>`:`<td class="asks">${Ic(n[h]??null)}</td>`;return`<tr${f<0?' class="loss"':""}><th scope="row">${A(h)}</th>${w}`+(g?"":`<td>${d} lot${d===1?"":"s"}</td><td>${tt(u)}</td><td>${tt(m)}</td><td>${tt(p)}</td>`)+`<td class="profit"><span class="bar" style="--p:${(Math.abs(f)/a).toFixed(3)}"></span>${tt(f)}</td></tr>`}).join("")}</tbody></table>`,l=t.turns,c=l.length?`<ol class="sales" reversed start="${l.length}">${[...l].reverse().slice(0,ck).map(({sale:{lot:h,buyer:d,price:u},bids:m,short:f})=>{const p=u===null||d===null?"<i>withdrawn</i>":`sold at <b>${tt(u)}</b>, a margin of ${Ic((h.value-u)/u)}`,g=Object.entries(m).map(([w,b])=>{if(b===null)return`${A(w)} —`;const v=w===d?`<b>${A(w)}</b>`:A(w);return f.includes(w)?`<s title="more than it had">${v} at ${tt(b)}</s>`:`${v} at ${tt(b)}`}).join(", ");return`<li><span class="went">${A(h.kind)}, ${tt(h.value)}: ${p}.</span> <span class="ready">Ready to shout: ${g}.</span></li>`}).join("")}</ol>`:"";return`<div class="fish-market">${o}${r}${c}</div>`}function Cc(t,e){return{name:t,demands:()=>e}}const Nc=.001;function Fl(t,e){const n=t.lots.reduce((a,o)=>a+o.value,0),s=e*Object.values(t.credits).reduce((a,o)=>a+o,0);return s<=0?Nc:Math.max(Nc,(n-s)/s)}const dk=.9,uk=3,va=10;function mk(t="Planner"){return{name:t,demands(e,n,s){const a=Fl(n,dk),o=a*(uk-1)/va,i=m=>a+m*o,r=m=>Math.max(0,Math.min(va-1,Math.floor((m-a)/o))),l=new Array(va).fill(0);for(const m of n.sales){if(m.price===null)continue;const f=r((m.lot.value-m.price)/m.price);l[f]=l[f]+m.lot.value}const c=l.reduce((m,f)=>m+f,0);if(c===0)return a;const h=n.lots.reduce((m,f)=>m+f.value,0),d=n.credits[s]??0;let u=0;for(let m=va-1;m>=0;m-=1)if(u+=h*l[m]/c/(1+i(m)),u>=d)return i(m);return a}}}function fk(t=.9,e="Vicente"){return{name:e,demands:(n,s)=>Fl(s,t)}}const pk=.98,gk=1.05,wk=.95,yk=t=>(t.lot.value-t.price)/t.price;function jc(t,e){const n=e.filter(a=>a.buyer===t),s=n.reduce((a,o)=>a+o.price,0);return s>0?(n.reduce((a,o)=>a+o.lot.value,0)-s)/s:0}function bk(t="Wanda"){return{name:t,demands(e,n,s){const a=Fl(n,pk),o=jc(s,n.sales);let i=1;for(const r of n.sales)r.buyer!==null&&(r.buyer===s?i*=gk:jc(r.buyer,n.sales)>=o&&yk(r)>=a&&(i*=wk));return a*i}}}function Gf(t=.9){return[Cc("Patient",1),Cc("Hasty",.05),fk(t),bk(),mk()]}const vk=250,kk=1,Lc="fish-market:own",ka="fish-market:seated";function $k(t){let e=kk,n=null,s,a=null;const o=y("div"),i=y("p",{class:"error",hidden:!0}),r=y("output",{},"90%"),l=y("input",{type:"range",min:.5,max:1,step:.02,value:.9,oninput:()=>f()}),c=y("output",{},"50%"),h=y("input",{type:"range",min:.3,max:1.2,step:.05,value:.5,oninput:()=>f()}),d=y("textarea",{class:"agent",spellcheck:!1,rows:9,oninput:()=>b()}),u=y("button",{type:"button",onclick:()=>a?w():g()},"run");function m(){o.innerHTML=zf(s)}function f(){w(),r.textContent=`${Math.round(Number(l.value)*100)}%`,c.textContent=`${Math.round(Number(h.value)*100)}%`,s=qf(e,[...Gf(Number(l.value)),...n?[n]:[]],Number(h.value)),m()}function p(){return s.over?!1:(s.sell(),m(),!0)}function g(){u.textContent="stop",a=setInterval(()=>{p()||w()},vk)}function w(){a&&clearInterval(a),a=null,u.textContent="run"}function b(){try{localStorage.setItem(Lc,d.value)}catch{}}function v(){try{n=Ec(d.value),i.hidden=!0,localStorage.setItem(ka,"yes")}catch(I){n=null,i.textContent=I instanceof Error?I.message:String(I),i.hidden=!1,localStorage.removeItem(ka)}f()}function k(){n=null,localStorage.removeItem(ka),f()}const x=y("div",{class:"dials"},y("label",{},"Vicente believes the others will spend: ",r,l),y("label",{},"Money in the room, as a share of the fish: ",c,h)),T=y("div",{class:"row"},y("button",{type:"button",onclick:()=>{p()}},"next lot"),u,y("button",{type:"button",onclick:()=>{for(w();p(););}},"whole morning"),y("button",{type:"button",onclick:()=>{e=Math.floor(Math.random()*1e9),f()}},"new morning")),$=y("div",{class:"row"},y("button",{type:"button",onclick:()=>v()},"seat it"),y("button",{type:"button",onclick:()=>k()},"stand it down")),M=y("details",{class:"own"},y("summary",{},"Seat your own agent"),d,$,i);try{d.value=localStorage.getItem(Lc)??Oc,localStorage.getItem(ka)&&(n=Ec(d.value))}catch{d.value=Oc}return t.replaceChildren(x,T,o,M),f(),w}const xk=()=>zf(qf(1,Gf(),.5)),Sk={name:"fish-market",apps:{"fish-market":$k},stills:{"fish-market":xk}};function Tk(t,e){const n=[];for(let s=t.length-1;s>=0;s-=1)n.push(t.slice(0,s));for(let s=1;s<=e.length;s+=1)n.push(e.slice(0,s));return n}const Mk=3800,Ak=6500,Ek=26,Ok=46,Ik=420;function Ck(t){return[...t.childNodes].map(e=>e.nodeName==="BR"?`
`:e.textContent??"").join("")}function Nk(t){const e=document.querySelector("main h1");if(!e||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return()=>{};const n={text:Ck(e)};e.setAttribute("aria-label",n.text),e.classList.add("typing");const s=document.createElement("span");s.className="caret idle",s.setAttribute("aria-hidden","true");const a=(h,d)=>{const u=h.split(`
`).flatMap((m,f)=>f===0?[m]:[document.createElement("br"),m]);if(d){const m=document.createElement("a");m.href=d,m.append(...u,s),e.replaceChildren(m)}else e.replaceChildren(...u,s)};a(n.text);let o=n,i=[],r=performance.now()+Mk,l=0;const c=h=>{if(l=requestAnimationFrame(c),h<r)return;if(i.length===0){const u=t(o,n);i=Tk(o.text,u.text),o=u,s.classList.remove("idle")}const d=i.shift()??o.text;a(d,i.length===0?o.href:void 0),i.length===0?(s.classList.add("idle"),r=h+Ak):d===""?r=h+Ik:r=h+(d.length<(i[0]?.length??0)?Ok:Ek)};return l=requestAnimationFrame(c),()=>{cancelAnimationFrame(l),a(n.text),s.remove(),e.classList.remove("typing"),e.removeAttribute("aria-label")}}function jk(t,e){const n=[...t];for(let s=n.length-1;s>0;s-=1){const a=Math.min(s,Math.floor(e()*(s+1)));[n[s],n[a]]=[n[a],n[s]]}return n}function Lk(t,e){let n=[];return s=>(n.length===0&&(n=jk(t,e),n.length>1&&n[0]===s&&n.push(n.shift())),n.shift()??s)}const Pk=[{text:`More than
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
as this page opened.`,href:"/projects/worlds/"}];let Li=null;const Fk={name:"headline",arrive:t=>{if(Li?.(),Li=null,t.route!=="/")return;let e=null;Li=Nk((n,s)=>(e??=Lk([s,...Pk],Math.random),e(n)))}};function Pc(t,e="You"){const n=new Function("fish","weeks","bots","me","rounds",t);return{name:e,orders:n}}const Fc=`// Return your orders for the round: one number a week, 0 to rest.
// You know the fish at the start, the weeks, who is on the lagoon (bots),
// your name (me), and every round before (rounds), but not what the others
// will do this time.
// This one rests, lets the lagoon grow, and takes one share the last week.
let grown = fish;
for (let week = 1; week < weeks; week++) grown += Math.floor(grown / 2);
const orders = new Array(weeks).fill(0);
orders[weeks - 1] = Math.floor(grown / bots.length);
return orders;
`;function _f(t){const e=t.rounds[t.rounds.length-1],n=t.scores(),s=Math.max(1,...Object.values(n)),a=[...t.names].sort((u,m)=>n[m]-n[u]).map(u=>{const m=t.errors[u];return`<tr><th scope="row">${A(u)}</th>`+(m?`<td class="error" colspan="2">${A(m)}</td>`:`<td>${e?.totals[u]??0}</td><td class="profit"><span class="bar" style="--p:${(n[u]/s).toFixed(3)}"></span>${n[u]}</td>`)+"</tr>"}).join(""),o=t.rounds.length,i=`<table class="board"><caption>${o===0?"The season has not started":`After ${o} round${o===1?"":"s"}`}</caption><thead><tr><th>bot</th><th>last round</th><th>season</th></tr></thead><tbody>${a}</tbody></table>`;if(!e)return`<div class="lagoon"><p class="lot">The lagoon has <b>${t.fish} fish</b>, and ${t.weeks} weeks ahead. Nobody has been out yet.</p>${i}</div>`;const r=e.weeks.map((u,m)=>`<th>${m+1}</th>`).join(""),l=Math.max(1,...e.weeks.map(u=>u.fish)),c=e.weeks.map(u=>`<td><span class="fish" style="--p:${(u.fish/l).toFixed(3)}"></span>${u.fish}</td>`).join(""),h=t.names.map(u=>{const m=e.weeks.map((f,p)=>{const g=e.orders[u]?.[p]??0,w=f.caught[u]??0;return`<td${g>w?' class="short"':""} title="asked for ${g}">${w}</td>`}).join("");return`<tr><th scope="row">${A(u)}</th>${m}<td class="total">${e.totals[u]}</td></tr>`}).join("");return`<div class="lagoon">${`<table class="weeks"><caption>Round ${o}, week by week: what each bot caught, and what was left in the lagoon</caption><thead><tr><th>week</th>${r}<th>total</th></tr></thead><tbody>${h}<tr class="water"><th scope="row">in the lagoon</th>${c}<td></td></tr></tbody></table>`}${i}</div>`}function Uf(t,e,n){const s=[];let a=t;for(let o=0;o<e;o+=1){const i=Math.max(0,Math.min(a,Math.floor(n(a,o))));s.push(i),a-=i,a+=Math.floor(a/2)}return s}const $a={rest:{name:"Rest",orders:(t,e)=>new Array(e).fill(0)},one:{name:"One",orders:(t,e)=>new Array(e).fill(1)},power:{name:"Power",orders:(t,e)=>Array.from({length:e},(n,s)=>s*s)},percent:t=>({name:`${Math.round(t*100)}%`,orders:(e,n)=>Uf(e,n,s=>s*t)})},Bc=(t,e)=>Math.ceil(t/e);function Rc(t="Tit for tat"){const e=new Set;return{name:t,orders(n,s,a,o,i){for(const l of i)for(const c of Object.keys(l.orders))c!==o&&(l.orders[c]?.[0]??0)>=Bc(l.start,a.length)&&e.add(c);if(a.some(l=>l!==o&&e.has(l)))return Uf(n,s,l=>Bc(l,a.length));let r=n;for(let l=1;l<s;l+=1)r+=Math.floor(r/2);return[...new Array(s-1).fill(0),Math.floor(r/a.length)]}}}function Yf(){return[{fisher:$a.one,seated:!0},{fisher:$a.power,seated:!0},{fisher:$a.percent(.1),seated:!0},{fisher:$a.percent(.4),seated:!1},{fisher:Rc("Tit for tat"),seated:!0},{fisher:Rc("Tat for tit"),seated:!0}]}function Bk(t,e,n){const s=Object.keys(n),a=[],o=Object.fromEntries(s.map(r=>[r,0]));let i=t;for(let r=0;r<e;r+=1){const l=Object.fromEntries(s.map(h=>[h,0])),c=s.map(h=>({name:h,order:Math.max(0,Math.floor(n[h]?.[r]??0))})).filter(({order:h})=>h>0);for(const h of[...new Set(c.map(({order:d})=>d))].sort((d,u)=>d-u)){const d=c.filter(m=>m.order===h),u=Math.min(Math.floor(i/d.length),h);for(const{name:m}of d)l[m]=u,o[m]=o[m]+u;i-=u*d.length}i+=Math.floor(i/2),a.push({fish:i,caught:l})}return{start:t,orders:n,weeks:a,totals:o}}class Jf{constructor(e,n,s){this.fish=e,this.weeks=n,this.fishers=s}fish;weeks;fishers;rounds=[];errors={};get names(){return this.fishers.map(e=>e.name)}play(){const e=Object.fromEntries(this.fishers.map(s=>[s.name,this.ordersOf(s)])),n=Bk(this.fish,this.weeks,e);return this.rounds.push(n),n}scores(){return Object.fromEntries(this.names.map(e=>[e,this.rounds.reduce((n,s)=>n+(s.totals[e]??0),0)]))}ordersOf(e){try{const n=e.orders(this.fish,this.weeks,this.names,e.name,this.rounds);if(!Array.isArray(n)||n.some(s=>typeof s!="number"||Number.isNaN(s)))throw new Error("orders must be an array of numbers, one a week");return delete this.errors[e.name],Array.from({length:this.weeks},(s,a)=>n[a]??0)}catch(n){return this.errors[e.name]=n instanceof Error?n.message:String(n),new Array(this.weeks).fill(0)}}}const Dc="lagoon:own",xa="lagoon:seated";function Rk(t){let e=null,n;const s=y("div"),a=y("p",{class:"error",hidden:!0}),o=y("output",{},"100"),i=y("input",{type:"range",min:5,max:200,step:1,value:100,oninput:()=>u()}),r=y("output",{},"10"),l=y("input",{type:"range",min:4,max:14,step:1,value:10,oninput:()=>u()}),c=y("textarea",{class:"agent",spellcheck:!1,rows:11,oninput:()=>f()}),h=Yf().map(({fisher:T,seated:$})=>({fisher:T,box:y("input",{type:"checkbox",checked:$,onchange:()=>u()})}));function d(){s.innerHTML=_f(n)}function u(){o.textContent=i.value,r.textContent=l.value;const T=h.filter(({box:$})=>$.checked).map(({fisher:$})=>$);n=new Jf(Number(i.value),Number(l.value),[...T,...e?[e]:[]]),d()}function m(T){for(let $=0;$<T;$+=1)n.play();d()}function f(){try{localStorage.setItem(Dc,c.value)}catch{}}function p(){try{e=Pc(c.value),a.hidden=!0,localStorage.setItem(xa,"yes")}catch(T){e=null,a.textContent=T instanceof Error?T.message:String(T),a.hidden=!1,localStorage.removeItem(xa)}u()}function g(){e=null,localStorage.removeItem(xa),u()}const w=y("div",{class:"dials"},y("label",{},"Fish in the lagoon at the start: ",o,i),y("label",{},"Weeks in a round: ",r,l)),b=y("div",{class:"row bench"},"On the lagoon: ",...h.map(({fisher:T,box:$})=>y("label",{},$,` ${T.name}`))),v=y("div",{class:"row"},y("button",{type:"button",onclick:()=>m(1)},"play a round"),y("button",{type:"button",onclick:()=>m(5)},"play five"),y("button",{type:"button",onclick:()=>u()},"new season")),k=y("div",{class:"row"},y("button",{type:"button",onclick:()=>p()},"seat it"),y("button",{type:"button",onclick:()=>g()},"stand it down")),x=y("details",{class:"own"},y("summary",{},"Seat your own bot"),c,k,a);try{c.value=localStorage.getItem(Dc)??Fc,localStorage.getItem(xa)&&(e=Pc(c.value))}catch{c.value=Fc}t.replaceChildren(w,b,v,s,x),u()}const Dk=()=>_f(new Jf(100,10,Yf().filter(({seated:t})=>t).map(({fisher:t})=>t))),Wk={name:"lagoon",apps:{lagoon:Rk},stills:{lagoon:Dk}};function Kf(t,e){if(!t.nodes.some(a=>a.id===e))return new Set;const n=new Set([e]),s=[e];for(let a=s.pop();a!==void 0;a=s.pop())for(const o of t.wires)o.to.node===a&&!n.has(o.from.node)&&(n.add(o.from.node),s.push(o.from.node));return n}function Vf(t,e,n){const s=i=>e.kinds.get(t.nodes.find(r=>r.id===i)?.kind??"")?.role==="paint",a=new Set([n]),o=[n];for(let i=o.pop();i!==void 0;i=o.pop()){if(s(i))return!0;for(const r of t.wires)r.from.node===i&&!a.has(r.to.node)&&(a.add(r.to.node),o.push(r.to.node))}return!1}function Bl(t,e){const n=s=>e.kinds.get(s)?.role;return t.nodes.some(s=>n(s.kind)==="paint")?new Set(t.nodes.filter(s=>n(s.kind)!=="note"&&!Vf(t,e,s.id)).map(s=>s.id)):new Set}function So(t,e,n){const s=a=>n==="input"?a.to:a.from;return{...t,wires:t.wires.filter(a=>s(a).node!==e.node||s(a).pin!==e.pin)}}function Jr(t,e,n){return{...t,nodes:t.nodes.map(s=>{if(s.id!==e)return s;const{title:a,...o}=s;return n?.trim()?{...o,title:n.trim()}:o})}}function yt(t,e){const n=({to:a})=>a.node===e.to.node&&a.pin===e.to.pin,s=t.wires.some(n);return{...t,wires:s?t.wires.map(a=>n(a)?e:a):[...t.wires,e]}}function To(t,e,n){const s=t.nodes.find(l=>l.id===n),a=e.kinds.get(s?.kind??""),o=a?.inputs.find(l=>l.name===a.shows);if(!s||!o)return n;const i=t.wires.find(l=>l.to.node===n&&l.to.pin===o.name);return i?i.from.node:s.values[o.name]!==void 0&&e.types.get(o.type)?.writable===!0||o.initial!==void 0?n:null}function Xf(t,e){const n=t.ownerDocument.activeElement;n instanceof HTMLElement&&t.contains(n)&&n.closest("[hidden]")===null&&!n.matches(":disabled")||e.focus({preventScroll:!0})}function Mo(t,e){t.title===e&&t.getAttribute("aria-label")===e||(t.title=e,t.setAttribute("aria-label",e))}function lt(t){const e=t.activeElement;return n=>{!n.contains(t.activeElement)||!(e instanceof HTMLElement)||e===t.body||!e.isConnected||e.focus({preventScroll:!0})}}const Hk=t=>t.length>1?`${t.slice(0,-1).join(", ")} and ${t.at(-1)}`:t[0]??"";function Wn(t,e,n,s=!1){const a=qk(t,e,n);return s&&!a.trouble?{said:["changes no answer",a.said].filter(Boolean).join(" · "),trouble:!1}:a}function qk(t,e,n){return t?t.state==="done"?{said:t.said,trouble:!1}:t.state==="failed"?{said:t.message,trouble:!0}:t.state==="waiting"?{said:"fetching its data…",trouble:!1}:t.state==="blocked"?{said:`${t.fetching===void 0?"held back by":"waits for"} ${n??t.by}`,trouble:!1}:t.state==="missing"?{said:`choose where it reads its ${Hk(t.pins)} from`,trouble:!0}:{said:`there is no kind of node called ${e}`,trouble:!0}:{said:"",trouble:!1}}function Rl(t,e,n,s,a=!1){return t?.state==="unknown"?{said:n.foot.unknown(e),trouble:!0}:Wn(t,e,s,a)}const Me=t=>t.length>1?`${t.slice(0,-1).join(", ")} and ${t.at(-1)}`:t[0]??"",Wc=t=>`${t.charAt(0).toUpperCase()}${t.slice(1)}.`,Jt=t=>`${t.charAt(0).toUpperCase()}${t.slice(1)}`,Hc=t=>t.endsWith("s")?`${t}'`:`${t}'s`,zk={node:{a:"a node",one:"node",many:"nodes"},input:{a:"an input",one:"input",many:"inputs"},output:{a:"an output",one:"output"},pin:{a:"a pin",one:"pin"},wire:{a:"a wire",one:"wire",many:"wires",verb:"wire",done:"wired",from:"from",into:"into",outOf:"out of"},dial:{a:"a dial",one:"dial",many:"dials",verb:"turn",does:"turns",done:"turned"},canvas:{one:"canvas",the:"the canvas",on:"on the canvas"},board:{the:"the board",on:"on the board"}};function Zf({node:t,input:e,output:n,pin:s,wire:a,dial:o,canvas:i,board:r}){const l=`＋ ${Jt(t.one)}`,c=[[`Choose ${t.a}`,`and what could come next is offered under ${i.the}, some of its rows kept first: a click puts it in after it. A step that changes nothing yet, keeping every row until a value is chosen on it, goes into the chain: whatever read the ${t.one} reads it, a column further on, and the answers after it move together when the value is chosen. One that would change an answer at once, or makes something else of what it is given, a picture, a statistic, stands beside it. Either way it is ${a.done} and written.`],[`＋ on ${a.a}`,`puts ${t.a} in after what the ${a.one} carries, offering only what takes that. It stands halfway along every ${a.one} out of the ${t.one} chosen, along the ${a.one} chosen and along ${a.a} pointed at, but on none ${a.outOf} ${o.a}, which is ${a.done} by hand ${a.into} what it ${o.does}. A step that changes nothing yet, a filter keeping every row, goes into the chain, and whatever read what the ${a.one} carries reads it; anything else stands beside it, ${a.done} ${a.from} the same place.`],[`Press ${n.a}'s name`,`to look at what it gives: a table's first rows, and what its columns are, as they are now while it is open, ${o.a} played or a file come.`],[`Drag from ${s.a}`,`to ${a.verb} it: let go on another ${s.one}, or in empty space to choose what comes next.`],[`Press ${n.a}'s ${s.one}`,`and then ${t.a}, or tap them, to ${a.verb} them without dragging: the ${a.one} goes ${a.into} the ${e.one} of it that takes what the ${s.one} gives, and where more than one does, you choose which. A step handed what it gives on, which nothing reads yet, is held next, so that a third press puts it in the chain. A press elsewhere, or Escape, lets go, and one beside a ${s.one} of ${t.a} is a press on that ${t.one}; under fingers, ${n.a}'s ${s.one} is taken by a tap a fingertip from it.`],["How is this worked out?",`under a picture ${r.on} chooses the ${t.one} that works it out, and lights ${i.on} what the picture stands on, while the rest stands back, for as long as that ${t.one} is the one chosen.`],[`${l}, or the space bar,`,`to add any ${t.one}, which either puts in after the one chosen, as what comes next is, unless that is a picture or ${o.asNode??o.a}: type what it is called, or what it does in your own words — filter, chart, average.`],[`Drag ${t.a} by its title`,`to move it, and ${i.the} to move about; Ctrl and the wheel zoom, as + and − do at the foot of ${i.the}, and a double-click, or two taps, comes nearer where it lands; F, or Fit under them, fits as much of it as can be read, from where its data comes in, or around what is chosen, in the page as on the whole window, so that a browser zoomed in draws it bigger.`],["Shift and drag",`chooses several. Delete takes what is chosen out, and joins again the chain it stood in: whatever read it reads what fed it, and ${o.a} that ${o.done} nothing else goes with it. Ctrl+D copies them, Ctrl+Z undoes.`],["Undo, or Ctrl+Z,","takes back the last thing done, which it names, pointed at, and the line says once it has; Ctrl+Z in a field too: all that was typed into the field at once, or, in a box of several lines, the line being typed, or a paste. Redo, or Ctrl+Shift+Z, does it again."],[`Under the ${o.many}`,`is what the last thing done did, until the next: each figure it changed, as it is now and as it was, then the pictures drawn again. A tag that says changed marks each ${t.one} ${i.on} and each picture whose answer it changed, and a figure it changed says under it what it was. ↶ Undo there takes it back, and Redo, there in its place, does it again.`],["Reset","goes back to the blueprint as the page wrote it. Beside it is whose the one open is: the page's own; from a link, as a link carried it, until you change it; or yours, which this browser keeps and ● marks among the Examples."],["New",`on the whole window, begins a blueprint of your own: choose where its data comes from, and it opens with a picture of it ${r.on}. This browser keeps it, and Examples lists it among yours, to rename or throw away.`],[`Alt and a click on ${s.a}`,`lets go of its ${a.many}; so does dragging ${a.a} off its ${e.one} into empty space.`],["◉ beside a value",`puts it ${r.on} as ${o.a}; ▶ on ${o.a} plays it to its end, unless it is set otherwise meanwhile, and waits while neither ${r.the} nor ${i.the} is on screen.`],["Words of your own",`go under a picture in its caption, the last of its ${e.many}, and in a note ${i.on}, added as any ${t.one} is: type note. Both are said ${r.on} as you write them, a note among the pictures, where the blueprint has it: right after the picture chosen as you add it, if one is, and the keyboard in its box.`],["Double-click a title",`to rename the ${t.one}, or press ✎ beside it, which under fingers stands on the ${t.one} chosen.`],[`${Jt(t.a)} drawn dashed`,`changes no answer: what it gives goes to no picture ${r.on}, so nothing done to it changes one until it is ${a.done} on the way to one.`],["Text",`shows the blueprint as text, opened at the line of the ${t.one} chosen, to read, to copy or to write by hand: what is typed there is kept, not applied, when it is put away by Escape or Close, until Apply writes it or Throw away lets it go. Apply writes nothing while a line cannot be read, and says which; it leaves every ${t.one} where it stood, and stands one written anew beside what feeds it; one written into a chain gets a column of its own, what follows it moved a column further on.`],["The line along the top","says what was just done, or why it could not be, until the next thing is; and, on its right, what is under the pointer."],["Full screen","gives it the whole window to work in, as Work on it does under fingers; ← Back to the page, Escape or the browser's Back gives the page back, where you were. ⤢ there hides the browser's own frame too, where it can."],["Escape",`lets go of one thing at a time: a menu or a panel, then a drag or ${s.a} held, then the keyboard in ${t.a}'s field, then what is chosen, then the browser's full screen ⤢ took, and last the whole window. A browser that keeps Escape to itself gives its full screen back first.`]];return{begin:{hand:`Drag ${s.a} to ${a.verb} it; drop ${a.a} in empty space to add what comes next. ${l}, or the space bar, adds ${t.a}.`,fingers:"Tap Work on it to work on it with your fingers.",taps:`Tap ${s.a}, then ${t.a}, to ${a.verb} them, or drag it for what comes next. Tap ${l} to add one.`},blank:{hand:`An empty blueprint. Press ${l}, or the space bar, to add ${t.a}.`,fingers:`An empty blueprint. Tap ${l} to add ${t.a}.`},kept:"As you left it: your changes are kept in this browser. Reset goes back to the page's own.",draftKept:"What you typed into the text is kept, not applied: Text shows it again, to apply it or throw it away.",draft:h=>h?"What you typed before, not applied yet. The blueprint has changed since: Apply writes this over it, and Throw away shows it as it is now.":"What you typed before, not applied yet: Apply writes it, and Throw away shows the blueprint as it is.",notApplied:h=>`Not applied: line ${h} cannot be read. Mend it, or take it out, then Apply.`,resumed:h=>`As you left it: Undo still takes back what you did to it${h?", and Reset goes back to the page's own":""}.`,fromALink:"Opened as a link carried it. Reset goes back to the page's own.",opened:h=>`Opened here: ${h}`,byAnAgent:"Written by an agent. Undo, or Reset, goes back.",byAnAgentTheSame:"Written by an agent as it already was: nothing changed.",backToThePage:"Back to the blueprint as the page wrote it.",undone:h=>h?`Undone: ${h}. Redo does it again.`:"Undone: Redo does it again.",redone:h=>h?`Done again: ${h}. Undo takes it back.`:"Done again: Undo takes it back.",edit:{set:(h,d)=>`${h} set to ${d}`,cleared:h=>h?`${h} cleared`:"cleared",written:(h,d)=>`${h}: ${d.join(", ")}`,value:(h,d)=>h?`${h} ${d}`:d,lines:(h,d)=>h?`${h} of ${d} lines`:`${d} lines`,added:h=>h.length>3?`${h.length} ${t.many} added`:`${Me(h)} added`,addedFrom:(h,d)=>`${h} added, ${a.done} ${a.from} ${d}`,addedInto:(h,d)=>`${h} added, ${a.done} ${a.into} ${d}`,putAfter:(h,d)=>`${h} put after ${d}`,dialled:(h,d)=>d===void 0?`${h} put ${r.on}`:`${h} of ${d} put ${r.on}`,takenOut:h=>h.length>3?`${h.length} ${t.many} taken out`:`${Me(h)} taken out`,wired:(h,d)=>`${h} ${a.done} ${a.into} ${d}`,unwired:h=>h.length===1?`${a.one} ${a.into} ${h[0]} taken away`:`${h.length} ${a.many} taken away`,rewired:h=>`${h} ${a.many} changed`,renamed:(h,d)=>`${h} renamed ${d}`,moved:h=>h.length>3?`${h.length} ${t.many} moved`:`${Me(h)} moved`,reordered:h=>h.length>3?`${h.length} ${t.many} put in another order`:`${Me(h)} put in another order`,reset:"Reset",tidy:"Tidy",byAnAgent:"written by an agent"},whose:{page:{said:"the page's own",about:"As the page wrote it."},yours:{said:"yours",about:"Yours: changed here, and kept in this browser. Reset goes back to the page's own."},link:{said:"from a link",about:"As a link carried it: kept in this browser once you change it. Reset goes back to the page's own."},begun:{said:"yours",about:"Yours: kept in this browser, with nothing of the page's for Reset to go back to. Examples renames it, or throws it away."}},yours:{about:h=>`Yours, begun from ${h}.`,linked:"Yours, from a link.",begun:h=>`${h}: a blueprint of your own, kept in this browser. Examples lists it among yours, to rename or throw away.`,takenIn:h=>`${h}: as a link carried it, a blueprint of your own now, kept in this browser. Examples lists it among yours, to rename or throw away.`,thrownAway:h=>`${h} thrown away: this browser keeps nothing of it.`},added:(h,d,u)=>d.length>0?`${h} added, ${a.done} ${a.from} ${Me(d)}.`:u?`${h} added, ${a.done} ${a.into} ${u}.`:`${h} added.`,putAfter:(h,d,u)=>`${h} put after ${d}: ${Me(u)} now ${u.length===1?"reads":"read"} it.`,setBeside:(h,d,u,m=[])=>`${h} added beside ${d}, ${a.done} ${a.from} ${Me(["it",...m])}: nothing reads it yet, and ${Me(u)} ${u.length===1?"reads":"read"} ${d} as before.`,workedOut:(h,d)=>`${h} is ${d===null?`drawn by its own ${t.one}`:`worked out by ${d}`}, lit with what it stands on.`,nothingWorksOut:h=>`Nothing works out ${h} yet: ${a.verb} something ${a.into} its ${t.one}, chosen ${i.on}.`,dialled:h=>`${h} is ${r.on} now, as ${o.a} — and ${i.on}, beside the ${t.one} it ${o.does}.`,wired:(h,d)=>`${Jt(a.done)}: ${h} ${a.into} ${d}.`,notWired:h=>`Not ${a.done}: ${h}.`,readsNow:(h,d,u)=>`${Hc(h)} “${d}” now reads ${u}.`,readsAlready:(h,d,u)=>`${Hc(h)} “${d}” reads ${u} already.`,cannotTake:(h,d)=>`${h} cannot take ${d}`,takenAway:(h,d=[])=>{const u=d.length>0?`, and ${Me(d)}, which ${o.done} nothing else`:"";return h.length===1?`${h[0]} taken away, with its ${a.many}${u}. Undo brings ${d.length>0?"them":"it"} back.`:`${h.length} ${t.many} taken away, with their ${a.many}${u}. Undo brings them back.`},takenOut:(h,d,u=[])=>{const m=h.length===1,f=u.length>0?`; ${Me(u)}, which ${o.done} nothing else, went with ${m?"it":"them"}`:"";return`${m?h[0]:`${h.length} ${t.many}`} taken out: ${d.map(({from:p,readers:g})=>`${Me(g)} now ${g.length===1?"reads":"read"} ${p}`).join("; ")}${f}. Undo brings ${m&&u.length===0?"it":"them"} back.`},unwired:h=>`The ${a.one} ${a.into} ${h} taken away. Undo brings it back.`,refit:(h,d,u=[])=>`Before: ${h}. Now: ${d}${u.length>0?`; ${Me(u)}`:""}. Undo brings it back.`,dialSet:(h,d)=>d===""?`${h} cleared`:`${h} set to ${d}`,leftAsking:(h,d,u)=>u?`${h} still asks for what ${d} gives, which ${o.does} other ${e.many} too: ${o.verb} it, or Undo.`:`${h} still asks for what ${d} gives: Undo brings it back.`,unwiredOut:(h,d)=>d===1?`The ${a.one} ${a.outOf} ${h} taken away. Undo brings it back.`:`${d} ${a.many} ${a.outOf} ${h} taken away. Undo brings them back.`,linkCopied:"A link to this blueprint, as it is now, is copied: whoever opens it sees it so.",choosing:{hand:`Choose ${t.a}, typing to narrow it; Escape closes the menu.`,fingers:`Choose ${t.a}, tapping the search to narrow it; a tap elsewhere closes the menu.`},choosingAfter:{hand:h=>`Choose what comes after ${h}, typing to narrow it; Escape closes the menu.`,fingers:h=>`Choose what comes after ${h}, tapping the search to narrow it; a tap elsewhere closes the menu.`},holding:{hand:h=>`Now press the ${t.one} that should read ${h}; a press elsewhere, or Escape, lets it go.`,fingers:h=>`Now tap the ${t.one} that should read ${h}; a tap elsewhere lets it go.`},holdingOn:{hand:(h,d)=>`${h} reads it now. Now press the ${t.one} that should read ${d}.`,fingers:(h,d)=>`${h} reads it now. Now tap the ${t.one} that should read ${d}.`},which:{asked:(h,d)=>`Which ${e.one} of ${h} should read ${d}?`,inPlaceOf:h=>`in place of ${h}`,hand:h=>`Choose the ${e.one} of ${h} that should read it; Escape lets it go.`,fingers:h=>`Tap the ${e.one} of ${h} that should read it; a tap elsewhere lets it go.`},choosingNext:{hand:`Choose what comes next, typing to narrow it; Escape lets the ${a.one} go.`,fingers:`Choose what comes next, tapping the search to narrow it; a tap elsewhere lets the ${a.one} go.`},wireChosen:`${Jt(a.a)} chosen: ＋ on it puts ${t.a} in after what it carries; Delete takes it away; or drag its end off the ${e.one} it goes into.`,dialWireChosen:`${Jt(a.a)} chosen: Delete takes it away; or drag its end off the ${e.one} it goes into.`,pinOf:(h,d)=>`${h} of ${d}`,gives:(h,d)=>`${h} gives ${d}`,node:(h,d)=>`${h}: ${d}`,canBe:(h,d)=>`${h}: ${d}.`,pin:({name:h,type:d,flowing:u,side:m,hint:f})=>`${h}, ${d}${u?`: ${u}`:""}. ${m==="output"?`Drag it to ${e.a}, or into empty space for what comes next; or press it, then ${t.a}.`:`Drag ${a.a} into it, or out of it for what could feed it.`}${f?` ${Wc(f)}`:""}`,carries:(h,d,u)=>`${h}: ${d}${u?`, read here as ${u}`:""}`,letGoInto:h=>`Let go to ${a.verb} it ${a.into} ${h}.`,letGo:`Let go on ${s.a} to ${a.verb} it, or in empty space to choose what comes next.`,notHere:h=>`Not here: ${h}.`,turns:(h,d)=>`${h} ${o.does} ${d.length>0?Me(d):`nothing yet: ${a.verb} it ${a.into} ${e.a}`}. It is lit ${i.on}.`,comesFrom:(h,d)=>`${h} comes from the ${d} ${t.one} lit ${i.on}.`,holdsBack:(h,d)=>`${h} holds ${d} back: it is the ${t.one} lit ${i.on}.`,worksOut:(h,d)=>`${h} is worked out by ${d}, the ${t.one} lit ${i.on}.`,refused:{itself:`${t.a} cannot feed itself`,dial:`${o.asNode??o.a} is ${o.done} by hand, and takes no ${a.one}`},foot:{unknown:h=>`there is no kind of ${t.one} called ${h}`},next:{said:"Next:",rest:`choose ${t.a}, and what could come after it is offered here.`,nothingAfter:h=>`nothing is offered after ${h}.`,take:h=>`Add it, ${a.done} ${a.from} what is chosen: ${h}`,shown:h=>`${Jt(r.on)}: ${h}`},bench:{add:l,addTitle:`Add ${t.a} (space bar)`,tidyTitle:`Tidy the ${t.many}, laid out again as the data flows`,canvasLabel:`The blueprint's ${i.one}: its ${t.many} and ${a.many}`,dialFoot:h=>`${r.on}: ${h}`,thisDial:`This ${o.one}`,undo:h=>h?`Undo: ${h} (Ctrl+Z)`:"Undo (Ctrl+Z)",redo:h=>h?`Redo: ${h} (Ctrl+Shift+Z)`:"Redo (Ctrl+Shift+Z)",plus:(h,d)=>d===void 0?`Put ${t.a} in after ${h}`:`Put ${t.a} in after ${h}, from its ${n.one} ${d}`},nodes:{rename:`Rename the ${t.one}`,promote:`Put it ${r.on}, as ${o.a}`,promoteLabel:h=>`Put ${h} ${r.on} as ${o.a}`,unknown:h=>`There is no kind of ${t.one} called ${h}.`},board:{label:`${Jt(r.the)}: ${o.many} and pictures`,empty:h=>`The pictures a blueprint paints come here. Add ${t.a} from the shelf called Paint — ${h.join(", ")} — and ${a.verb} a table ${a.into} it.`,fetching:"Fetching its data…",heldBack:(h,d)=>d===""?`Held back: ${h} cannot run`:`Held back: ${h} cannot run — ${d}`,find:h=>`Find ${h}`,how:"How is this worked out?",howOf:h=>`${h}: how is this worked out?`,renameDial:`Give the ${o.one} a name of its own`},report:{done:h=>h?Wc(h):"",undone:h=>h?`Undone: ${h}.`:"Undone.",redone:h=>h?`Done again: ${h}.`:"Done again.",figure:(h,d,u)=>u===void 0?`${h}: ${d}.`:`${h}: ${d}, was ${u}.`,redrawn:h=>h.length>3?`${h.length} pictures redrawn.`:`${Me(h)} redrawn.`,stopped:h=>h.length>3?`${h.length} pictures cannot be worked out now.`:`${Me(h)} cannot be worked out now.`,nothing:`No picture ${r.on} changed.`,was:h=>`was ${h}`,undo:"↶ Undo",redo:"↷ Redo"},menu:{label:`Add ${t.a}`,search:`Search for ${t.a}…`,searchLabel:`Search for a kind of ${t.one}`,listLabel:`Kinds of ${t.one}`,paints:`paints ${r.on}`,turned:`${o.done} by hand`},text:{before:`One ${t.one} a line: `,line:`name = kind "Title" ${e.one}: value`,after:`. A value that names another ${t.one}, or name.${n.one}, is ${a.a} from it; @ x y says where it stands.`},help:c}}const qc=Zf(zk),Rt={...qc,in:t=>t?Zf(t):qc},Gk=/^(yes|true|on|1)$/,_k=/^(no|false|off|0)$/;function _n(t){if(t===!0||t===1||typeof t=="string"&&Gk.test(t))return!0;if(t===!1||t===0||typeof t=="string"&&_k.test(t))return!1}function Gs(t,e){if(t.kind==="choice")return t.choices.find(n=>n.value===String(e))?.label??String(e);if(t.kind==="span"){const[n,s]=String(e).split(/[\s,]+/).filter(Boolean);return s===void 0?n===void 0?"":`from ${n}`:`${n} to ${s}`}return t.kind==="number"?t.show?t.show(Number(e)):oe(Number(e)):t.kind==="flag"?_n(e)===!0?"yes":"no":(t.lines??1)>1||t.pasted===!0?String(e):kf(String(e))}function Uk(t,e,n){const s=Kk(t,e,n);return t.hint&&(s.element.title=t.hint),s}function Yk(t,e,{changed:n,label:s}){const a=t.choices.map(h=>h.value),o=h=>y("select",{"aria-label":`${s}, ${h}`},...t.choices.map(d=>y("option",{value:d.value},d.label))),[i,r]=[o("from"),o("to")],l=h=>{const[d,u]=String(h??"").split(/[\s,]+/).filter(Boolean);i.value=d??a[0]??"",r.value=u??a.at(-1)??""},c=()=>{const h=[i.value,r.value].sort((d,u)=>a.indexOf(d)-a.indexOf(u));l(h.join(" ")),n(h.join(" "),!0)};return i.addEventListener("change",c),r.addEventListener("change",c),l(e),{element:y("span",{class:"wb-span"},i,y("span",{class:"wb-span-to"},"to"),r),show:l}}function zc(t){return(t.inputType??"").startsWith("insertFrom")}function Qf(t,e,n){let s=!1;const a=i=>{s=!i,n(i)},o=i=>["insertLineBreak","insertParagraph"].includes(i.inputType)||zc(i);e&&t.addEventListener("beforeinput",i=>s&&zc(i)&&a(!0)),t.addEventListener("input",i=>a(e&&o(i))),t.addEventListener("change",()=>a(!0))}function Jk(t,e,{changed:n,label:s,settled:a}){const o=y("textarea",{rows:t,wrap:"off",spellcheck:"false","aria-label":s}),i=y("button",{type:"button",class:"wb-clear",title:"Empty it, to paste your own in its place","aria-label":`Clear ${s}`},"Clear"),r=()=>o.setSelectionRange(0,o.value.length);let l,c=!1;const h=()=>o.value!==l;o.addEventListener("mousedown",()=>{c=!h()&&o.ownerDocument.activeElement!==o}),o.addEventListener("focus",()=>{h()||r()}),o.addEventListener("mouseup",m=>{const f=c;c=!1;const p=o.selectionStart!==o.selectionEnd&&o.selectionEnd-o.selectionStart<o.value.length;!f||p||(m.preventDefault(),r())});const d=m=>{i.disabled=o.value==="",n(o.value,m)};Qf(o,!0,d),i.addEventListener("click",()=>{o.value="",o.focus(),d(!0)});const u=m=>{const f=m===void 0?a??"":String(m);o.value!==f&&(o.value=f,l=f),i.disabled=o.value===""};return u(e),{element:y("span",{class:"wb-pasted"},o,i),show:u}}function Kk(t,e,n){const{changed:s,label:a}=n;if(t.kind==="span")return Yk(t,e,n);if(t.kind==="choice"){const l=n.optional?[y("option",{value:""},n.settled?`auto: ${n.settled}`:"auto")]:[],c=y("select",{"aria-label":a},...l,...t.choices.map(d=>y("option",{value:d.value},d.label)));c.addEventListener("change",()=>s(c.value===""?void 0:c.value,!0));const h=d=>{c.value=d===void 0?"":String(d)};return h(e),{element:c,show:h}}if(t.kind==="flag"){const l=y("input",{type:"checkbox","aria-label":a});l.addEventListener("change",()=>s(l.checked,!0));const c=h=>{l.checked=_n(h)===!0};return c(e),{element:l,show:c}}if(t.kind==="number"&&n.style==="dial"&&t.min!==void 0&&t.max!==void 0){const[l,c]=[t.min,t.max],h=y("input",{type:"range",min:l,max:c,step:t.step??"any","aria-label":a}),d=y("output"),u=y("button",{type:"button",class:"wb-play",title:`Play ${a} from where it is to its end`,"aria-label":`Play ${a}`},"▶"),m=v=>{d.textContent=t.show?t.show(v):String(v)};let f;const p=(v,k)=>{h.value=String(v),m(v),f=v,s(v,k)};let g=null;const w=()=>{g!==null&&(clearInterval(g.timer),g.watched.stop()),g=null,u.textContent="▶",u.setAttribute("aria-label",`Play ${a}`)};u.addEventListener("click",()=>{if(g!==null)return w(),s(Number(h.value),!0);const v=t.step??(c-l)/100,k=Math.max(1,Math.round((c-l)/v));Number(h.value)>=c&&p(l,!1),u.textContent="❚❚",u.setAttribute("aria-label",`Pause ${a}`);const x=Ws(h.closest("[data-bench]")??h);g={timer:setInterval(()=>{if(h.isConnected&&!x.onScreen())return;const $=Math.min(c,Number(h.value)+v);if(!h.isConnected||$>=c){w(),h.isConnected&&p(c,!0);return}p($,!1)},Math.min(600,Math.max(80,1e4/k))),watched:x}}),h.addEventListener("input",()=>{w(),p(Number(h.value),!1)}),h.addEventListener("change",()=>s(Number(h.value),!0));const b=v=>{if(g!==null){if(Number(v)===f)return;w()}v!==void 0&&(f=Number(v),h.value=String(v),m(Number(v)))};return b(e),{element:y("span",{class:"wb-slider"},u,h,d),show:b}}if(t.kind==="number"){const l=t.min!==void 0&&t.max!==void 0?`${oe(t.min)} to ${oe(t.max)}`:"",c=y("input",{type:"number",step:t.step??"any",min:t.min,max:t.max,placeholder:n.settled||l,"aria-label":a});c.addEventListener("input",()=>{(c.value===""||Number.isFinite(c.valueAsNumber))&&s(c.value===""?void 0:c.valueAsNumber,!1)}),c.addEventListener("change",()=>s(c.value===""?void 0:c.valueAsNumber,!0));const h=d=>{const u=c.value===""?void 0:c.valueAsNumber;c.ownerDocument.activeElement===c&&u===(d===void 0?void 0:Number(d))||(c.value=d===void 0?"":String(d))};return h(e),{element:c,show:h}}if(t.kind==="text"&&t.pasted)return Jk(t.lines??5,e,n);const o=t.kind==="text"?t.lines??1:1,i=o>1?y("textarea",{rows:o,spellcheck:!1,"aria-label":a}):y("input",{type:"text",spellcheck:!1,placeholder:n.settled??"","aria-label":a});Qf(i,o>1,l=>s(i.value===""&&n.optional?void 0:i.value,l));const r=l=>{const c=l===void 0?"":Gs(t,l);i.value!==c&&(i.value=c)};return r(e),{element:i,show:r}}const Vk="select, input, textarea, button";class Dl{constructor(e){this.element=e}element;control=null;editor=null;signature="";show({editor:e,value:n,options:s,beside:a}){const o=JSON.stringify([e,s.settled??null,s.label]),i=this.element.ownerDocument,r=i.activeElement instanceof HTMLElement&&this.element.contains(i.activeElement)?i.activeElement:null,l=r!==null&&(r.matches("textarea")||r.matches('input:not([type]), input[type="text"], input[type="number"]'));if(this.control&&(o===this.signature||l&&e.kind===this.editor?.kind))return this.control.show(n);const c=Uk(e,n,{...s,changed:(d,u)=>this.control===c&&s.changed(d,u)});if(this.element.replaceChildren(c.element,...a?.()??[]),[this.control,this.editor,this.signature]=[c,e,o],!r)return;const h=[...this.element.querySelectorAll(Vk)];(h.find(d=>d.getAttribute("aria-label")===r.getAttribute("aria-label"))??h[0])?.focus({preventScroll:!0})}clear(){this.element.replaceChildren(),[this.control,this.editor,this.signature]=[null,null,""]}}const Gc=(t,e)=>t.nodeType===e.nodeType&&t.nodeName===e.nodeName&&(t.nodeType!==Node.ELEMENT_NODE||t.getAttribute("data-key")===e.getAttribute("data-key"));function Xk(t,e){for(const{name:n}of[...t.attributes])e.hasAttribute(n)||t.removeAttribute(n);for(const{name:n,value:s}of[...e.attributes])t.getAttribute(n)!==s&&t.setAttribute(n,s);ep(t,e)}function Zk(t,e,n){if(!n||!e.contains(e.ownerDocument?.activeElement??null))return void t.insertBefore(e,n??null);const s=[];for(let a=n;a&&a!==e;a=a.nextSibling)s.push(a);e.after(...s)}function ep(t,e){const n=new Map;for(const a of[...t.childNodes])a instanceof Element&&a.hasAttribute("data-key")&&n.set(a.getAttribute("data-key")??"",a);const s=[...e.childNodes];for(s.forEach((a,o)=>{const i=a instanceof Element?a.getAttribute("data-key"):null,r=t.childNodes[o],l=i!==null?n.get(i):r&&Gc(r,a)?r:void 0;l&&Gc(l,a)?(l!==r&&Zk(t,l,r),l instanceof Element?Xk(l,a):l.textContent!==a.textContent&&(l.textContent=a.textContent)):t.insertBefore(a.cloneNode(!0),r??null)});t.childNodes.length>s.length;)t.lastChild?.remove()}function Yo(t,e){const n=t.ownerDocument.createElement("template");n.innerHTML=e,ep(t,n.content)}let _c=0;class tp{constructor(e,n=Rt,s=["Bars","Lines","Scatter"]){this.hands=e,this.phrases=n,this.empty=y("p",{class:"wb-empty"},n.board.empty(s)),this.back=y("button",{type:"button",class:"wb-report-back",hidden:!0},n.report.undo),this.back.addEventListener("click",()=>{this.backing==="undo"?this.hands.undo():this.hands.redo(),this.letGo()}),this.report=y("div",{class:"wb-report"},y("p",{},this.done,this.between,this.answers),this.back),this.element=y("aside",{class:"wb-board","aria-label":n.board.label},this.dials,this.report,this.cards,this.empty),this.cards.addEventListener("click",a=>{const o=a.target?.closest("button[data-trace], button[data-node]");o?.dataset.trace?this.hands.trace(o.dataset.trace):o?.dataset.node&&this.hands.find(o.dataset.node)}),this.element.addEventListener("pointerover",a=>{const o=a.target?.closest(".wb-how[data-trace]")?.dataset.trace;if(o)return this.hands.pointHow(o);const i=a.target?.closest(".wb-dial[data-node], .bp-problem [data-node], [data-key^='card:']"),r=i?.closest("[data-key^='card:']")?.dataset.key?.slice(5),l=i?.dataset.node??r??null;this.hands.point(l,l!==r?r:void 0)}),this.element.addEventListener("pointerleave",()=>this.hands.point(null))}hands;phrases;element;dials=y("div",{class:"wb-dials"});cards=y("div",{class:"wb-cards"});empty;report;done=y("span",{class:"wb-report-done"});between=document.createTextNode("");answers=y("span",{class:"wb-report-answers","aria-live":"polite"});back;backing="undo";whole=!1;ours=null;controls=new Map;showStill(e){this.cards.innerHTML=e,this.empty.hidden=!0}show(e,n,s=null,a=null){this.showDials(e);const o=this.showReport(a);Yo(this.cards,n.map(i=>this.cardOf(i,i.node===s,a).html).join("")),this.empty.hidden=n.length>0||e.length>0,o&&this.bring()}onTheWholeWindow(e){this.whole=e}letGo(){this.ours=this.done.textContent,this.bring()}bring(){this.whole&&this.ours!==null&&this.report.scrollIntoView?.({block:"nearest"})}showReport(e){const n=e?.done??"",s=e?.answers??"",a=this.done.textContent!==n||this.answers.textContent!==s;return n!==this.ours&&(this.ours=null),this.done.textContent=n,this.between.textContent=this.done.textContent&&s?" ":"",this.answers.textContent!==s&&(this.answers.textContent=s),this.report.classList.toggle("told",e!==null),this.back.hidden=e===null,e&&(this.backing=e.back,this.back.textContent=e.back==="undo"?this.phrases.report.undo:this.phrases.report.redo,this.back.title=e.back==="undo"?this.phrases.bench.undo(e.edit):this.phrases.bench.redo(e.edit)),a}reveal(e){[...this.cards.children].find(n=>n instanceof HTMLElement&&n.dataset.key===`card:${e}`)?.scrollIntoView?.({block:"nearest"})}cardOf(e,n,s){const a=e.painting??e.was,o=e.painting?"":e.waiting?" waiting":" unpainted",i=e.note?" note":"",r=s?.was.get(e.node);return L("figure",{class:`bp-card${i}${o}${e.painting===void 0&&e.was?" stale":""}${n?" traced":""}${s?.changed.has(e.node)?" changed":""}`,"data-key":`card:${e.node}`},e.note&&!e.title?null:L("figcaption",{},e.title),L("p",{class:"bp-problem"},this.whyOf(e)),a&&!e.note?L("div",{class:"bp-painting"},{html:a.html}):null,r===void 0?null:L("p",{class:"bp-was"},this.phrases.report.was(r)),a?.words?L("p",{class:"bp-words"},a.words):null,a?.caption?L("p",{class:"bp-caption"},a.caption):null,e.leftOut?L("p",{class:"bp-left-out"},e.leftOut):null,(a?.credits??[]).length>0?L("p",{class:"bp-credits"},`Source: ${(a?.credits??[]).join(" ")}`):null,e.note?null:L("button",{type:"button",class:"wb-how","data-key":"how","data-trace":e.node,"aria-label":this.phrases.board.howOf(e.title)},this.phrases.board.how))}whyOf(e){if(e.painting)return[];if(e.problem!==void 0)return[e.problem];if(e.waiting)return[this.phrases.board.fetching];if(!e.held)return[];const{node:n,title:s,kind:a,result:o}=e.held;return[this.phrases.board.heldBack(s,Rl(o,a,this.phrases).said)," ",L("button",{type:"button",class:"wb-held","data-node":n},this.phrases.board.find(s))]}renaming(e,n){const s=n.textContent??"",a=lt(n.ownerDocument);n.setAttribute("contenteditable","true"),n.focus(),n.ownerDocument.getSelection()?.selectAllChildren(n);const o=l=>{n.removeEventListener("blur",i),n.removeEventListener("keydown",r),a(n),n.removeAttribute("contenteditable");const c=(n.textContent??"").trim();l&&c!==""&&c!==s?this.hands.rename(e,c):n.textContent=s},i=()=>o(!0),r=l=>{l.stopPropagation(),l.key==="Enter"?(l.preventDefault(),o(!0)):l.key==="Escape"&&o(!1)};n.addEventListener("blur",i),n.addEventListener("keydown",r)}showDials(e){const n=new Set(e.map(s=>s.node));for(const[s,a]of this.controls)n.has(s)||(a.element.remove(),this.controls.delete(s));e.forEach((s,a)=>{let o=this.controls.get(s.node);if(!o){const r=y("span",{class:"wb-dial-name"}),l=y("button",{type:"button",class:"wb-rename",title:this.phrases.board.renameDial},"✎");l.addEventListener("click",d=>{d.preventDefault(),this.renaming(s.node,r)});const c=new Dl(y("span",{class:"wb-dial-control"}));_c+=1;const h=y("p",{class:"wb-dial-about",id:`wb-dial-about-${_c}`});o={element:y("div",{class:"wb-dial","data-node":s.node},y("span",{class:"wb-dial-head"},r,l),c.element,h),name:r,rename:l,input:c,about:h},this.controls.set(s.node,o)}o.about.textContent=s.about??"",o.about.hidden=s.about===void 0,o.name.getAttribute("contenteditable")!=="true"&&(o.name.textContent=s.label),o.rename.setAttribute("aria-label",`Rename ${s.label}`);const i=(r,l)=>{r!==void 0&&(this.hands.turn(s.node,r,l),l&&this.letGo())};o.input.show({editor:s.editor,value:s.value,options:{style:"dial",label:s.label,changed:i}});for(const r of o.input.element.querySelectorAll("select, input, textarea"))s.about===void 0?r.removeAttribute("aria-describedby"):r.setAttribute("aria-describedby",o.about.id);this.dials.children[a]!==o.element&&this.dials.insertBefore(o.element,this.dials.children[a]??null)})}}const Qk=Math.random().toString(36).slice(2,10);let e$=0;class np{constructor(e,n){this.bench=e,this.hands=n,window.addEventListener("popstate",this.travelled),document.addEventListener("fullscreenchange",this.browserFullChanged)}bench;hands;id=`focus-${Qk}-${e$+=1}`;on=!1;leaving=!1;from=null;stood=null;locked=!1;outOfReach=[];place=null;pageTitle="";titled="";address="";get open(){return this.on}get browserFull(){return this.on&&document.fullscreenElement===this.bench}get browserFullOffered(){return document.fullscreenEnabled===!0&&typeof this.bench.requestFullscreen=="function"}enter(e=null){this.on||(window.history.pushState({...window.history.state,focus:this.id},""),this.show(e),this.hands.entered?.())}leave(){!this.on||this.leaving||(this.leaving=!0,window.history.back())}relabel(){if(!this.on)return;const e=this.hands.title();this.bench.setAttribute("aria-label",e||"Blueprint"),this.titled=`Editing: ${e||"a blueprint"}`,document.title=this.titled,this.address=window.location.href}toggleBrowserFull(){if(this.on){if(this.browserFull){document.exitFullscreen().catch(()=>{});return}this.browserFullOffered&&this.bench.requestFullscreen({navigationUI:"hide"}).then(()=>(this.locked=!0,navigator.keyboard?.lock?.(["Escape"]))).catch(()=>{})}}stop(){window.removeEventListener("popstate",this.travelled),document.removeEventListener("fullscreenchange",this.browserFullChanged),this.on&&this.hide(!1)}show(e){const{bench:n}=this;this.on=!0,this.leaving=!1,this.from=e;const s=e??n;this.stood={element:s,top:s.getBoundingClientRect().top,room:window.innerHeight};const a=n.parentElement;a&&a!==document.body&&(this.place={element:a,minHeight:a.style.minHeight},a.style.minHeight=`${a.getBoundingClientRect().height}px`);for(let o=n;o.parentElement&&o!==document.body;o=o.parentElement)for(const i of o.parentElement.children)i!==o&&!i.hasAttribute("inert")&&(i.setAttribute("inert",""),this.outOfReach.push(i));n.classList.add("full"),n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.tabIndex=-1,document.body.classList.add("focus-mode"),this.pageTitle=document.title,this.relabel(),document.addEventListener("keydown",this.escaped),this.hands.wake(),this.hands.changed(),this.hands.home().focus({preventScroll:!0})}hide(e){const{bench:n}=this;this.on=!1,this.leaving=!1,document.removeEventListener("keydown",this.escaped),document.fullscreenElement===n&&document.exitFullscreen().catch(()=>{});for(const i of this.outOfReach.splice(0))i.removeAttribute("inert");n.classList.remove("full");for(const i of["role","aria-modal","aria-label","tabindex"])n.removeAttribute(i);if(document.body.classList.remove("focus-mode"),document.title===this.titled&&(document.title=this.pageTitle),this.place&&(this.place.element.style.minHeight=this.place.minHeight),this.place=null,this.hands.changed(),!e)return;this.readdress();const s=this.from,a=s?.isConnected&&s.closest("[hidden]")===null?s:this.hands.home();a.focus({preventScroll:!0}),this.settle();const o=()=>{this.settle(),(document.activeElement===null||document.activeElement===document.body)&&a.focus({preventScroll:!0})};setTimeout(o,0),window.requestAnimationFrame?.(o)}readdress(){const{address:e}=this;!e||e===window.location.href||new URL(e).pathname!==window.location.pathname||window.history.replaceState(window.history.state,"",e)}settle(){const{stood:e}=this;if(!e?.element.isConnected)return;const n=e.element.getBoundingClientRect(),s=window.innerHeight,a=s===e.room||e.room<=0?e.top:Math.round(e.top*s/e.room),o=n.top-Math.max(0,Math.min(a,s-n.height));Math.abs(o)>=1&&window.scrollBy(0,o)}travelled=e=>{if(!this.bench.isConnected)return;const n=e.state?.focus===this.id;this.on&&(!n||this.leaving)?this.hide(!0):!this.on&&n&&this.show(this.from)};escaped=e=>{e.key!=="Escape"||e.defaultPrevented||e.isComposing||(e.preventDefault(),!(this.hands.dismiss()||e.repeat)&&(this.browserFull?this.toggleBrowserFull():this.leave()))};browserFullChanged=()=>{this.locked&&document.fullscreenElement!==this.bench&&(this.locked=!1,navigator.keyboard?.unlock?.()),this.on&&this.hands.changed()}}function Jo(t,e,n=!0){const s=t.ownerDocument,a=r=>{if(!t.isConnected)return i();const l=r.target instanceof Node?r.target:null;if(l===null||t.contains(l))return;const c=t.parentElement?.closest("[data-bench]")??t.parentElement,h=l instanceof Element?l.closest('button[aria-expanded="true"]'):null;h&&c?.contains(h)||e()},o=r=>{if(!t.isConnected)return i();r.key!=="Escape"||r.defaultPrevented||r.isComposing||(r.preventDefault(),e())},i=()=>{s.removeEventListener("pointerdown",a,!0),s.removeEventListener("keydown",o)};return n&&s.addEventListener("pointerdown",a,!0),s.addEventListener("keydown",o),i}function sp(t,e,n,s,a=()=>{},o=()=>!1,i){const r=y("ul",{}),l=y("ul",{class:"wb-yours"}),c=y("p",{class:"wb-yours-head"},"Yours, kept in this browser:"),h=y("button",{type:"button",class:"wb-help-close","aria-label":"Close"},"✕"),d=y("p",{},"Open one of the page's blueprints here. Your changes to each are kept apart, and ● marks those you changed; Reset goes back to the one open."),u=y("div",{class:"wb-examples",role:"dialog","aria-label":"Blueprints to open here"},h,d,r),m=lt(t.ownerDocument);let f=!0;const p=()=>{f&&(f=!1,g(),m(u),u.remove(),a())},g=Jo(u,p);h.addEventListener("click",p);const w=[];let b=!1;const v=["pointerup","pointercancel"],k=()=>{b=!1;for(const M of v)t.ownerDocument.removeEventListener(M,k);for(const M of w.splice(0))setTimeout(M)};u.addEventListener("pointerdown",()=>{b=!0;for(const M of v)t.ownerDocument.addEventListener(M,k)});const x=M=>b?w.push(M):setTimeout(M);u.addEventListener("keydown",M=>{M.key==="Escape"&&(M.stopPropagation(),M.preventDefault(),p())});const T=(M,I)=>{const j=y("button",{type:"button",class:M===n?"current":void 0,"data-n":String(e.indexOf(M)+1).padStart(2,"0")},y("strong",{},M.title),I&&y("em",{class:"wb-mine",role:"img","aria-label":"yours",title:"Yours: you changed it, and this browser keeps it so. Reset, with it open, goes back to the page's own."},"●"),M.about?y("span",{},M.about):"");return j.addEventListener("click",()=>{p(),s(M)}),j};for(const M of e)i?.isYours(M)?l.append($(M,i)):r.append(y("li",{},T(M,o(M))));l.childElementCount>0&&d.before(c,l);function $(M,I){const j=y("button",{type:"button",class:"wb-yours-rename",title:"Give it another name"},"✎"),N=y("button",{type:"button",class:"wb-throw",title:"Throw it away for good, once asked again"},"Throw away");j.addEventListener("click",q),N.addEventListener("click",H);const C=()=>{j.setAttribute("aria-label",`Rename ${M.title}`),N.setAttribute("aria-label",`Throw away ${M.title}`)},B=y("span",{class:"wb-yours-tools"}),G=()=>(C(),B.replaceChildren(j,N),N),S=y("li",{},T(M,!1),B);G();let P=null;function q(){P?.();const D=y("input",{type:"text",class:"wb-name",value:M.title,"aria-label":`A new name for ${M.title}`});let Z=!1;const ae=(z,W=!1)=>{if(Z)return;Z=!0,P=null,z&&I.rename(M,D.value);const se=T(M,!1);D.replaceWith(se),C(),W&&se.focus()};P=()=>ae(!0),D.addEventListener("keydown",z=>{z.key!=="Enter"&&z.key!=="Escape"||(z.preventDefault(),z.stopPropagation(),ae(z.key==="Enter",!0))}),D.addEventListener("blur",()=>x(()=>ae(!0))),S.firstElementChild?.replaceWith(D),D.focus(),D.select()}function H(){P?.();const D=y("button",{type:"button",class:"wb-throw-yes"},"Throw it away"),Z=y("button",{type:"button",class:"wb-keep"},"Keep it");D.addEventListener("click",()=>{I.throwAway(M),S.remove(),l.childElementCount===0&&(c.remove(),l.remove()),u.querySelector("li > button:not(.current)")?.focus()}),Z.addEventListener("click",()=>{S.classList.remove("asking"),G().focus()}),S.classList.add("asking"),B.replaceChildren(y("span",{class:"wb-ask"},`Throw ${M.title} away for good?`),D,Z),Z.focus()}return S}return t.append(u),u.querySelector("li > button:not(.current)")?.focus(),p}function ap(t,e,n=()=>{}){const s=(h,d)=>y("li",{},y("strong",{},h),` ${d}`),a=y("button",{type:"button",class:"wb-help-close","aria-label":"Close"},"✕"),o=y("div",{class:e.className??"wb-help",role:"dialog","aria-label":e.label},a,y("ul",{},...e.lines.map(([h,d])=>s(h,d)))),i=lt(t.ownerDocument);let r=!0;const l=()=>{r&&(r=!1,c(),i(o),o.remove(),n())},c=Jo(o,l);return a.addEventListener("click",l),o.addEventListener("keydown",h=>{h.key==="Escape"&&(h.stopPropagation(),h.preventDefault(),l())}),t.append(o),l}function op(t,e,n,s=()=>{}){const a=y("button",{type:"button",class:"wb-help-close","aria-label":"Close"},"✕"),o=[...new Set(e.map(u=>u.shelf))].flatMap(u=>[y("p",{class:"wb-shelf"},u),y("ul",{},...e.filter(m=>m.shelf===u).map(m=>y("li",{},d(m))))]),i=y("div",{class:"wb-examples wb-new",role:"dialog","aria-label":"Where does the data come from?"},a,y("p",{},"Where does the data come from? A blueprint of your own begins with it, and a picture of it: this browser keeps it, and Examples lists it among yours."),...o),r=lt(t.ownerDocument);let l=!0;const c=()=>{l&&(l=!1,h(),r(i),i.remove(),s())},h=Jo(i,c);a.addEventListener("click",c),i.addEventListener("keydown",u=>{u.key==="Escape"&&(u.stopPropagation(),u.preventDefault(),c())});function d(u){const m=y("button",{type:"button"},y("strong",{},u.title),y("span",{},u.summary));return m.addEventListener("click",()=>{c(),n(u.kind)}),m}return t.append(i),i.querySelector("li button")?.focus(),c}const[Uc,Yc,Jc,Kc,Vc]=[300,14,46,6,10],je={width:560,height:Uc,pad:{top:Yc,right:18,bottom:Jc,left:58},said:{away:Kc,line:Vc,letter:9,room:(Kc+Vc)/(Uc-Yc-Jc)}},Sa=t=>Math.round(t*10)/10,{away:t$,line:n$,letter:s$}=je.said,[no,Xc]=[je.pad.top,je.height-je.pad.bottom],Zc=([t,e],[n,s],a)=>[t+(n-t)*(a-e)/(s-e),a];function a$(t){const e=s=>s[1]>=no&&s[1]<=Xc,n=s=>s[1]<no?no:Xc;return t.flatMap((s,a)=>{const o=t[a-1],i=t[a+1];return e(s)?[s]:[...o&&e(o)?[Zc(o,s,n(s))]:[],...i&&e(i)?[Zc(s,i,n(s))]:[]]})}function ip(t,e,n=[]){const s=a$(t),[a,o]=[s[0],s.slice(1).at(-1)];if(a===void 0||o===void 0)return null;const i=s.map(([u,m],f)=>`${f===0?"M":"L"}${Sa(u)} ${Sa(m)}`).join(" "),r=o[0]-e.length*s$,l=Math.max(a[0],r),c=a[1]+(o[1]-a[1])*(l-a[0])/(o[0]-a[0]),h=n.filter(u=>u.right>=r&&u.left<=o[0]).map(u=>u.top),d=Math.max(no+n$,Math.min(c,o[1],...h)-t$);return L("g",{class:"fitted"},L("path",{class:"fit","data-key":"fit",d:i}),L("text",{class:"fit-said","data-key":"fit-said",x:Sa(o[0]),y:Sa(d),"text-anchor":"end"},e))}const o$=12;function Wl(t,e){const{width:n,height:s,pad:a}=je,[o,i,r,l]=[a.left,n-a.right,a.top,s-a.bottom],c=e.scale,h=b=>c?l-c.at(b)*(l-r):l,d=t.bands,u=d?{width:(i-o)/Math.max(1,d.length),at:b=>o+(b+.5)*(i-o)/Math.max(1,d.length)}:void 0,m=b=>u?u.at(b):t.scale?o+t.scale.at(b)*(i-o):o,f=(c?.ticks??[]).map(b=>[L("line",{class:"grid",x1:o,x2:i,y1:h(b),y2:h(b)}),L("text",{class:"tick y",x:o-6,y:h(b)+3.5,"text-anchor":"end"},oe(b))]),p=d?Math.max(1,Math.ceil(d.length/o$)):1,g=d?d.flatMap((b,v)=>v%p===0?[L("text",{class:"tick x",x:m(v),y:l+15,"text-anchor":"middle"},b)]:[]):(t.scale?.ticks??[]).map(b=>[L("line",{class:"grid",x1:m(b),x2:m(b),y1:r,y2:l}),L("text",{class:"tick x",x:m(b),y:l+15,"text-anchor":"middle"},oe(b))]);return{grid:L("g",{class:"frame"},f,g,L("line",{class:"axis",x1:o,x2:i,y1:l,y2:l}),L("text",{class:"axis-name x",x:(o+i)/2,y:s-8,"text-anchor":"middle"},t.label),L("text",{class:"axis-name y",transform:`translate(14 ${(r+l)/2}) rotate(-90)`,"text-anchor":"middle"},e.label)),x:m,y:h,...u&&{band:u}}}function Ko(t,e,...n){return L("svg",{class:"bp-plot",viewBox:`0 0 ${je.width} ${je.height+e}`,role:"img","aria-label":t},n)}function i$(t,e){const n=t/Math.max(1,e),s=10**Math.floor(Math.log10(n));return([1,2,2.5,5,10].find(o=>o*s>=n)??10)*s}const Pi=t=>Number(t.toPrecision(12));function Hn(t,{zero:e=!1,count:n=5,room:s=0}={}){const a=t.filter(Number.isFinite);let[o,i]=a.length>0?[Math.min(...a),Math.max(...a)]:[0,1];e&&([o,i]=[Math.min(0,o),Math.max(0,i)]),o===i&&([o,i]=o===0?[0,1]:[o-Math.abs(o)/2,i+Math.abs(i)/2]);const r=i$(i-o,n),l=Pi(Math.floor(o/r)*r),c=Pi(Math.ceil((i-s*l)/(1-s)/r)*r),h=[];for(let d=l;d<=c+r/2;d+=r)h.push(Pi(d));return{low:l,high:c,ticks:h,at:d=>c>l?(d-l)/(c-l):.5}}const r$=.78;function l$({categories:t,values:e,faded:n=[],x:s,y:a,unit:o,line:i}){const r=e.filter(g=>g!==null),l=Math.min(0,...r),c=(i?.at??[]).filter(g=>g!==null&&g>l),h=Wl({label:s,bands:t},{label:o?`${a} (${o})`:a,scale:Hn([...r,...c],{zero:!0,room:i?je.said.room:0})}),d=(h.band?.width??0)*r$,u=e.flatMap((g,w)=>{if(g===null)return[];const[b,v]=[h.y(Math.max(0,g)),h.y(Math.min(0,g))],k=t[w]??"";return[L("rect",{class:n[w]?"bar faded":"bar","data-key":`bar:${k}`,x:Ta(h.x(w)-d/2),y:Ta(b),width:Ta(d),height:Ta(Math.max(.5,v-b))},L("title",{},`${k}: ${oe(g)}${o?` ${o}`:""}`))]}),m=(i?.at??[]).flatMap((g,w)=>g===null?[]:[[h.x(w),h.y(g)]]),f=e.flatMap((g,w)=>g===null?[]:[{left:h.x(w)-d/2,right:h.x(w)+d/2,top:h.y(Math.max(0,g))}]),p=i?ip(m,i.said,f):null;return Ko(`${a} by ${s}${i?", with a straight line":""}`,0,h.grid,L("g",{class:"marks"},u),...p?[p]:[])}const Ta=t=>Math.round(t*10)/10;function Le(t){return t==null?"—":typeof t=="number"?String(Math.round(t*1e3)/1e3):t}function rp(t,e,n){const s=new Set;if(!n.some(i=>{const r=Le(i[e.name]);return s.has(r)||!s.add(r)}))return;const o=t.columns.find(i=>i.key&&i.name!==e.name&&new Set(n.map(r=>Le(r[i.name]))).size>1);return o?{apart:o}:{}}function lp(t,e,n){const[s,a]=[oe(e),oe(n)];if(t==="year")return{"per-ten":{per:"a decade",over:"each decade"},slope:{per:"a year",over:"each year"},change:{per:`from ${s} to ${a}`,over:`in ${a} than in ${s}`}};const o=`as ${t} rises`;return{"per-ten":{per:`for each ten of ${t}`,over:o},slope:{per:`for each one of ${t}`,over:o},change:{per:`from ${s} to ${a} of ${t}`,over:o}}}function Hl(t,e=t.unit??t.y){return`${oe(t.slope*10,{signed:!0})} ${e} ${lp(t.x,t.from,t.to)["per-ten"].per}`}function hp(t,e,n,s){if(t===void 0)return;const a=t;if(a.x!==e.name)throw new Error(`fitted line: it runs along ${a.x}, and the ${s} along ${e.name}`);if(a.y!==n.name)throw new Error(`fitted line: it is of ${a.y}, and the ${s} of ${n.name}`);const o=Hl(a,n.unit??n.name),i=`the straight line fitted from ${oe(a.from)} to ${oe(a.to)}`;return{line:a,said:o,fitted:i,caption:`, and ${i}, ${o}`}}const h$=240,c$=t=>t===0||t===!1||t==="no"||t===null;function d$(t){const e=t.flatMap((s,a)=>s===null?[]:[{x:s,index:a}]),n=(e[1]?.x??0)-(e[0]?.x??0);return e.every((s,a)=>{const o=e[a-1];return o===void 0||s.index===o.index+1&&Math.abs(s.x-o.x-n)<=Math.abs(n)*1e-9})}const u$={name:"bars",title:"Bars",role:"paint",shelf:"Paint",summary:"A bar a row, as tall as a column: the nights of each year, the files of each box.",words:["chart","graph","picture","plot"],plain:{title:"Bar chart"},sentence:"Draw a bar for each {x}, as tall as {y}[, faint unless {faded}][, with the fitted line from {line} where they stand one {x} after another][, captioned {caption}]",oneSeries:{},inputs:[{name:"table",label:"table",type:"table"},{name:"x",label:"x",type:"text",optional:!0,editor:{kind:"column",of:"table"}},{name:"y",label:"height",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0}},{name:"faded",label:"faint unless",type:"text",optional:!0,editor:{kind:"column",of:"table"},hint:"a column that says no, or 0, for the rows to draw faint: a year not measured whole"},{name:"line",label:"fitted line",type:"line",optional:!0,hint:"what a trend fits through the same columns, drawn over the bars, with how much it changes beside it"},ke.pin],outputs:[],run:t=>{const e=t.table,n=Q(e,t.x,"x"),s=Q(e,t.y,"height",{numeric:!0,measured:!0,besides:[n.name]}),a=rp(e,n,e.rows);if(a)throw new Error(`each ${n.name} comes more than once: ${a.apart?`choose one ${a.apart.name}`:`group the rows by ${n.name} first`}`);if(e.rows.length>h$)throw new Error(`${e.rows.length} rows would be ${e.rows.length} bars: group them, or keep the top ones, first`);const o=t.faded?Q(e,t.faded,"faint unless"):void 0,i=hp(t.line,n,s,"bars"),r=e.rows.map(u=>{const m=u[n.name];return i&&typeof m=="number"&&m>=i.line.from&&m<=i.line.to?m:null}),l=r.filter(u=>u!==null).length<2,c=i&&!l&&d$(r)?i:void 0,h=l$({categories:e.rows.map(u=>Le(u[n.name])),values:e.rows.map(u=>typeof u[s.name]=="number"?u[s.name]:null),faded:e.rows.map(u=>o?c$(u[o.name]):!1),x:n.name,y:s.name,...s.unit&&{unit:s.unit},...c&&{line:{at:r.map(u=>u===null?null:c.line.intercept+c.line.slope*u),said:c.said}}}).html,d=c?c.caption:i?l?`; ${i.fitted} stands over too few of them to be drawn`:`; ${i.fitted} is drawn only over bars in order of ${n.name}, none missing between them`:"";return{painting:ke.under({html:h,caption:`${s.name} by ${n.name}, ${e.rows.length} bars${d}`,credits:Gn(e)},t.caption),settled:{x:n.name,y:s.name}}}};function Ao(t,e){const n=Math.min(t.length,e.length);if(n<2)return{n,r:Number.NaN,slope:Number.NaN,intercept:Number.NaN};const s=h=>h.slice(0,n).reduce((d,u)=>d+u,0)/n,[a,o]=[s(t),s(e)];let[i,r,l]=[0,0,0];for(let h=0;h<n;h+=1){const[d,u]=[(t[h]??0)-a,(e[h]??0)-o];i+=d*d,r+=u*u,l+=d*u}const c=i>0?l/i:Number.NaN;return{n,r:i>0&&r>0?l/Math.sqrt(i*r):Number.NaN,slope:c,intercept:o-c*a}}function Qc(t){const e=t.map((s,a)=>({value:s,at:a})).sort((s,a)=>s.value-a.value),n=new Array(t.length).fill(0);for(let s=0;s<e.length;){let a=s;for(;a+1<e.length&&e[a+1]?.value===e[s]?.value;)a+=1;for(let o=s;o<=a;o+=1)n[e[o]?.at??0]=(s+a)/2+1;s=a+1}return n}function Fs(t,e,n){const s=t.rows.filter(a=>typeof a[e]=="number"&&typeof a[n]=="number");return{xs:s.map(a=>a[e]),ys:s.map(a=>a[n]),rows:s}}const cp={name:"correlation",title:"Correlation",role:"statistic",shelf:"Statistics",summary:"How nearly two columns rise and fall together, from −1 to 1, over the rows that have both: Pearson's r, or Spearman's, of the ranks.",words:["relationship","association"],sentence:"Measure how nearly {x} and {y} go up and down together, by {of}",inputs:[{name:"table",label:"table",type:"table"},{name:"x",label:"x",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0}},{name:"y",label:"y",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0}},{name:"of",label:"of",type:"text",initial:"values",editor:{kind:"choice",choices:[{value:"values",label:"the values (Pearson)"},{value:"ranks",label:"the ranks (Spearman)"}]}}],outputs:[{name:"r",label:"r",type:"number"},{name:"n",label:"rows",type:"number"},{name:"slope",label:"slope",type:"number"},{name:"intercept",label:"intercept",type:"number"}],run:t=>{const e=t.table,n=Q(e,t.x,"x",{numeric:!0,measured:!0}),s=Q(e,t.y,"y",{numeric:!0,measured:!0,besides:[n.name]}),{xs:a,ys:o}=Fs(e,n.name,s.name);if(a.length<3)throw new Error(`only ${a.length} rows have both ${n.name} and ${s.name}`);const i=Ao(a,o),r=t.of==="ranks"?Ao(Qc(a),Qc(o)).r:i.r;if(!Number.isFinite(r))throw new Error(`${Number.isFinite(i.slope)?s.name:n.name} never changes, so nothing can go with it`);return{outputs:{r,n:i.n,slope:i.slope,intercept:i.intercept},said:`r = ${oe(r)} over ${i.n} rows`,settled:{x:n.name,y:s.name}}}},m$={name:"dial",title:"Dial",role:"dial",shelf:"Dials",summary:"A value to turn by hand, on the board above the pictures: wire it into any input that takes a number, some words, or yes and no.",words:["control","slider","choice","setting","knob","parameter"],plain:{title:"Setting",shelf:"Settings",summary:"A value to set by hand, among the answers above the pictures: connect it to any setting that takes a number, some words, or yes and no."},inputs:[{name:"value",label:"value",type:"value",initial:0}],outputs:[{name:"value",label:"value",type:"value"}],run:({value:t})=>({outputs:{value:t}})},ed={abs:Math.abs,sqrt:Math.sqrt,log:Math.log,log10:Math.log10,exp:Math.exp,round:Math.round,floor:Math.floor,ceil:Math.ceil,min:Math.min,max:Math.max},Fi=/\s*(\d+\.?\d*(?:e[-+]?\d+)?|\.\d+|[A-Za-z_]\w*|[-+*/^(),×÷]|\S)/gy;class td extends Error{}const f$=/^(?:[\d.]|[A-Za-z_]|[-+*/^(),×÷]$)/;function p$(t){const e=[];Fi.lastIndex=0;for(let n=Fi.exec(t);n;n=Fi.exec(t)){const s=n[1]??"";if(!f$.test(s))throw new Error(`the formula has a ${s}, which it cannot read`);e.push(s)}return e}function g$(t){const e=p$(t),n=[];let s=0;const a=()=>e[s],o=()=>e[s++],i=()=>{let f=r();for(let p=a();p==="+"||p==="-";p=a()){o();const[g,w]=[f,r()];f=p==="+"?b=>g(b)+w(b):b=>g(b)-w(b)}return f},r=()=>{let f=l();for(let p=a();p==="*"||p==="/"||p==="×"||p==="÷";p=a()){o();const[g,w]=[f,l()];f=p==="*"||p==="×"?b=>g(b)*w(b):b=>g(b)/w(b)}return f},l=()=>{if(a()==="-"||a()==="+"){const f=o(),p=l();return f==="-"?g=>-p(g):p}return c()},c=()=>{const f=h();if(a()!=="^")return f;o();const p=l();return g=>f(g)**p(g)},h=()=>{const f=o();if(f===void 0)throw new Error("the formula ends where a value was expected");if(/^[\d.]/.test(f)){const p=Number(f);return()=>p}if(f==="("){const p=i();if(o()!==")")throw new Error("a bracket in the formula is not closed");return p}if(/^[A-Za-z_]/.test(f))return a()==="("?d(f):u(f);throw new Error(`the formula has a ${f} where a value was expected`)},d=f=>{const p=ed[f];if(!p)throw new Error(`there is no function ${f}: there are ${Object.keys(ed).join(", ")}`);o();const g=[];if(a()!==")")for(g.push(i());a()===",";)o(),g.push(i());if(o()!==")")throw new Error(`${f}( is not closed`);return w=>p(...g.map(b=>b(w)))},u=f=>(n.includes(f)||n.push(f),p=>{const g=p[f];if(typeof g!="number")throw new td;return g}),m=i();if(s<e.length)throw new Error(`the formula goes on after it should end, at ${e[s]}`);return{names:n,at:f=>{try{const p=m(f);return Number.isFinite(p)?p:null}catch(p){if(p instanceof td)return null;throw p}}}}const w$={name:"formula",title:"Formula",role:"step",shelf:"Tables",summary:"A new column worked out of the others, row by row, with + − × ÷ ^, brackets and a few functions: tx - tn, log(lines).",words:["calculate","compute","difference","ratio","expression"],sentence:"Add a column called {name}[, worked out as {formula}][, in {unit}]",inputs:[{name:"table",label:"table",type:"table"},{name:"name",label:"new column",type:"text",initial:"result",editor:{kind:"text"}},{name:"formula",label:"is",type:"text",initial:"",editor:{kind:"text"},hint:"the names of columns, numbers, + - * / ^, brackets, and abs sqrt log log10 exp round min max"},{name:"unit",label:"unit",type:"text",optional:!0,editor:{kind:"text"}}],outputs:[{name:"table",label:"table",type:"table"}],run:t=>{const e=t.table,n=String(t.formula??"").trim();if(n==="")throw new Error("is: write a formula, as: tx - tn");const s=g$(n),a=s.names.find(l=>!e.columns.some(c=>c.name===l));if(a)throw new Error(`formula: the table has no column ${a} — it has ${e.columns.map(l=>l.name).join(", ")}`);const o=String(t.name??"result").trim()||"result",i=t.unit?String(t.unit):void 0,r=[...e.columns.filter(l=>l.name!==o),{name:o,kind:"number",...i&&{unit:i},about:n}];return{outputs:{table:{...e,columns:r,rows:e.rows.map(l=>({...l,[o]:s.at(l)}))}}}}},dp=(t,e)=>typeof t=="number"&&typeof e=="number"?t-e:String(t??"").localeCompare(String(e??""));function Vo(t,e){const n=new Map;for(const s of t){const a=e(s),o=n.get(a);o===void 0?n.set(a,[s]):o.push(s)}return n}function nn(t){const e=t.length,n=[...t].sort((r,l)=>r-l),s=e>0?t.reduce((r,l)=>r+l,0)/e:Number.NaN,a=Math.floor(e/2),o=e===0?Number.NaN:e%2===1?n[a]??Number.NaN:((n[a-1]??0)+(n[a]??0))/2,i=e>1?Math.sqrt(t.reduce((r,l)=>r+(l-s)**2,0)/(e-1)):Number.NaN;return{count:e,mean:s,median:o,deviation:i,lowest:n[0]??Number.NaN,highest:n[e-1]??Number.NaN}}const Bi={mean:t=>nn(t).mean,sum:t=>t.reduce((e,n)=>e+n,0),median:t=>nn(t).median,lowest:t=>nn(t).lowest,highest:t=>nn(t).highest},y$={name:"group",title:"Group",role:"step",shelf:"Tables",summary:"One row a group of rows that share a column, with another column summed up: the mean of each year, the total of each month.",words:["pivot","sum","total","average","mean","median","count","per","aggregate"],plain:{title:"Group rows"},sentence:"Group the rows by {by}[ and {and}], with the {how}[ of {value}][, called {name}]",inputs:[{name:"table",label:"table",type:"table"},{name:"by",label:"by",type:"text",optional:!0,editor:{kind:"column",of:"table"}},{name:"and",label:"and by",type:"text",optional:!0,editor:{kind:"column",of:"table"}},{name:"value",label:"summing up",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0}},{name:"how",label:"as its",type:"text",initial:"mean",editor:{kind:"choice",choices:[...Object.keys(Bi),"count"].map(t=>({value:t,label:t}))}},{name:"name",label:"call it",type:"text",optional:!0,editor:{kind:"text"},hint:"what to call the column summed up; its own name when left empty"}],outputs:[{name:"table",label:"table",type:"table"}],run:t=>{const e=t.table,n=Q(e,t.by,"by"),s=t.and?Q(e,t.and,"and by"):void 0,a=String(t.how),o=a==="count",i=o?void 0:Q(e,t.value,"summing up",{numeric:!0,measured:!0,besides:[n.name,s?.name??""]}),r=Bi[a];if(!o&&!r)throw new Error(`as its: there is no ${a}: there are ${[...Object.keys(Bi),"count"].join(", ")}`);const l=[n,...s?[s]:[]],c=String(t.name??"").trim()||void 0,d=[...Vo(e.rows,m=>JSON.stringify(l.map(f=>m[f.name]??null))).values()].map(m=>{const f=m[0]??{},p=i?m.map(w=>w[i.name]).filter(w=>typeof w=="number"):[],g=i&&r?{[c??i.name]:p.length>0?r(p):null}:{};return{...Object.fromEntries(l.map(w=>[w.name,f[w.name]??null])),...g,rows:m.length}}).sort((m,f)=>l.reduce((p,g)=>p||dp(m[g.name],f[g.name]),0)),u=[...l.map(m=>({...m,key:!0})),...i?[{...i,name:c??i.name,key:!1,about:`the ${a} of ${i.name}`}]:[],{name:"rows",kind:"number",key:!1}];return{outputs:{table:{...e,columns:u.map(({key:m,...f})=>m?{...f,key:m}:f),rows:d}},settled:{by:n.name,...i&&{value:i.name}}}}};function Xo(t,e,n){const s=new Map;for(const a of t){const o=n(a);if(typeof o!="number")continue;const i=e(a);let r=s.get(i);r===void 0&&s.set(i,r={sum:0,count:0}),r.sum+=o,r.count+=1}return new Map([...s].map(([a,{sum:o,count:i}])=>[a,o/i]))}const b$=12,Ma=150,mt=t=>Math.round(t*10)/10;function nd(t,e,n){if(e<0&&n>0){const a=Math.round(Math.abs(t)/Math.max(-e,n)*92)+4;return`color-mix(in srgb, var(${t<0?"--bp-cold":"--bp-warm"}) ${a}%, var(--paper))`}return`color-mix(in srgb, var(--bp-heat) ${Math.round((t-e)/Math.max(1e-9,n-e)*88)+8}%, var(--paper))`}function v$({xs:t,ys:e,values:n,x:s,y:a,unit:o}){const{width:i,height:r,pad:l}=je,[c,h,d,u]=[l.left,l.top,i-l.right,r-l.bottom],[m,f]=[(d-c)/Math.max(1,t.length),(u-h)/Math.max(1,e.length)],p=[...n.values()],[g,w]=p.length>0?[Math.min(...p),Math.max(...p)]:[0,1],b=[...n].map(([j,N])=>{const[C,B]=j.split(":").map(Number);return L("rect",{class:"cell","data-key":`cell:${t[C]}:${e[B]}`,x:mt(c+C*m),y:mt(h+B*f),width:mt(m+.4),height:mt(f+.4),style:`fill: ${nd(N,g,w)}`},L("title",{},`${s} ${t[C]}, ${a} ${e[B]}: ${oe(N)}${o?` ${o}`:""}`))}),v=j=>Math.max(1,Math.ceil(j/b$)),k=t.flatMap((j,N)=>N%v(t.length)===0?[L("text",{class:"tick x",x:mt(c+(N+.5)*m),y:u+14,"text-anchor":"middle"},j)]:[]),x=e.flatMap((j,N)=>N%v(e.length)===0?[L("text",{class:"tick y",x:c-6,y:mt(h+(N+.5)*f+3.5),"text-anchor":"end"},j)]:[]),T=`${oe(w)}${o?` ${o}`:""}`,$=d-T.length*6.2-6,M=L("g",{class:"heat-key"},L("text",{class:"tick",x:mt($-Ma-6),y:r-8,"text-anchor":"end"},oe(g)),[0,1,2,3,4,5,6,7].map(j=>L("rect",{x:mt($-Ma+j*Ma/8),y:r-18,width:mt(Ma/8+.4),height:10,style:`fill: ${nd(g+(w-g)*(j+.5)/8,g,w)}`})),L("text",{class:"tick",x:d,y:r-8,"text-anchor":"end"},T)),I=L("g",{},L("text",{class:"axis-name x",x:c,y:r-8},s),L("text",{class:"axis-name y",transform:`translate(14 ${(h+u)/2}) rotate(-90)`,"text-anchor":"middle"},a));return Ko(`${o?`${o} `:""}by ${s} and ${a}`,0,L("g",{class:"marks"},b),L("g",{class:"frame"},k,x,I),M)}function sd(t,e){const n=[...new Set(t.rows.map(s=>s[e]??null))];return n.every(s=>typeof s=="number")?n.sort((s,a)=>s-a):n}const k$={name:"heatmap",title:"Heat map",role:"paint",shelf:"Paint",summary:"A grid, a column of cells for each value of x and a row for each of y, each as deep as a third column: the hour of the day against the month.",words:["chart","graph","picture","plot","grid"],sentence:"Draw a grid of cells, {x} across and {y} down, each as deep as {value}[, captioned {caption}]",inputs:[{name:"table",label:"table",type:"table"},{name:"x",label:"across",type:"text",optional:!0,editor:{kind:"column",of:"table"}},{name:"y",label:"down",type:"text",optional:!0,editor:{kind:"column",of:"table"}},{name:"value",label:"as deep as",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0}},ke.pin],outputs:[],run:t=>{const e=t.table,n=Q(e,t.x,"across"),s=Q(e,t.y,"down",{besides:[n.name]}),a=Q(e,t.value,"as deep as",{numeric:!0,measured:!0,besides:[n.name,s.name]}),[o,i]=[sd(e,n.name),sd(e,s.name)];if(o.length*i.length>6e3)throw new Error(`${o.length} by ${i.length} cells are too many to see: group the rows first`);const r=Xo(e.rows,c=>`${o.indexOf(c[n.name]??null)}:${i.indexOf(c[s.name]??null)}`,c=>c[a.name]),l=v$({xs:o.map(Le),ys:i.map(Le),values:r,x:n.name,y:s.name,...a.unit&&{unit:a.unit}}).html;return{painting:ke.under({html:l,caption:`${a.name} by ${n.name} and ${s.name}`,credits:Gn(e)},t.caption),settled:{x:n.name,y:s.name,value:a.name}}}},$$={name:"histogram",title:"Histogram",role:"statistic",shelf:"Statistics",summary:"How a column's values are spread: its range cut into bins with round edges, and how many values fall in each.",words:["distribution","frequency","spread"],sentence:"Count how many values of {column} fall in each of about {bins} bins",inputs:[{name:"table",label:"table",type:"table"},{name:"column",label:"column",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0}},{name:"bins",label:"about how many bins",type:"number",initial:12,editor:{kind:"number",min:2,max:60,step:1}}],outputs:[{name:"table",label:"table",type:"table"}],run:t=>{const e=t.table,n=Q(e,t.column,"column",{numeric:!0,measured:!0}),s=e.rows.map(r=>r[n.name]).filter(r=>typeof r=="number");if(s.length===0)throw new Error(`${n.name} holds no numbers to spread`);const{ticks:a}=Hn(s,{count:Math.max(2,Math.round(Number(t.bins)))}),o=a.length>1?a:[a[0]??0,(a[0]??0)+1],i=o.slice(0,-1).map((r,l)=>{const c=o[l+1]??r,h=l===o.length-2;return{from:r,to:c,count:s.filter(d=>d>=r&&(d<c||h&&d<=c)).length}});return{outputs:{table:{columns:[{name:"from",kind:"number",key:!0,...n.unit&&{unit:n.unit}},{name:"to",kind:"number",key:!0},{name:"count",kind:"number"}],rows:i,...e.credits&&{credits:e.credits}}},said:`${i.length} bins of ${s.length} values`,settled:{column:n.name}}}};function _s(t,e,n="-"){let s=t;for(let a=2;e.has(s);a+=1)s=`${t}${n}${a}`;return s}function up(...t){const e=new Map;for(const n of t.flatMap(s=>s.credits??[]))e.has(n.said)||e.set(n.said,n);return[...e.values()]}function x$(t,e){const n=new Map(e.columns.map(o=>[o.name,o])),s=t.columns.filter(o=>n.has(o.name)),a=s.filter(o=>o.key&&n.get(o.name)?.key);return(a.length>0?a:s).map(o=>o.name)}const mp={name:"join",title:"Join",role:"step",shelf:"Tables",summary:"Two tables side by side, a row for each pair of rows that agree on the columns joined on: the same year and month in both.",words:["combine","merge","match","lookup"],plain:{title:"Combine two tables"},sentence:"Set the rows of {left} beside those of {right} that agree with them[ on {on}]",inputs:[{name:"left",label:"left",type:"table"},{name:"right",label:"right",type:"table"},{name:"on",label:"on",type:"text",optional:!0,editor:{kind:"text"},hint:"the names of the columns to match, as: year month; the keys both have when left empty"}],outputs:[{name:"table",label:"table",type:"table"}],run:t=>{const[e,n]=[t.left,t.right],s=String(t.on??"").split(/[\s,]+/).filter(Boolean),a=s.length>0?s:x$(e,n);if(a.length===0)throw new Error("on: the two tables have no column in common to join on");for(const[d,u]of[[e,"left"],[n,"right"]]){const m=a.find(f=>!d.columns.some(p=>p.name===f));if(m)throw new Error(`on: the ${u} table has no column ${m}`)}const o=new Set(e.columns.map(d=>d.name)),i=new Map,r=[];for(const d of n.columns.filter(u=>!a.includes(u.name))){const u=_s(d.name,o,"");o.add(u),i.set(d.name,u),r.push({...d,name:u,joined:!0})}const l=d=>JSON.stringify(a.map(u=>d[u]??null)),c=Vo(n.rows,l),h=e.rows.flatMap(d=>(c.get(l(d))??[]).map(u=>({...d,...Object.fromEntries([...i].map(([m,f])=>[f,u[m]??null]))})));return{outputs:{table:{columns:[...e.columns,...r],rows:h,credits:up(e,n)}},said:`${h.length} rows matched, of ${e.rows.length} and ${n.rows.length}`,settled:{on:a.join(" ")}}}},fp={name:"keep",title:"Keep rows",role:"step",shelf:"Tables",summary:"Only the rows whose column is as asked: equal to a value, above or below it, between two, one of several, containing some words, holding something or nothing.",words:["filter","where","only","select","exclude","remove"],plain:{title:"Keep some rows"},sentence:"Keep the rows where {column} {is}[ {value}]",inputs:[{name:"table",label:"table",type:"table"},{name:"column",label:"column",type:"text",optional:!0,editor:{kind:"column",of:"table"}},{name:"is",label:"is",type:"text",initial:"equals",editor:{kind:"choice",choices:Object.entries(it).map(([t,e])=>({value:t,label:e.label}))}},{name:"value",label:"value",type:"text",initial:"",editor:{kind:"values",of:"table",column:"column",test:"is"},hint:"a number or a word; two, for between, as 2000 2020; several, for one of, as 6 7 8"}],outputs:[{name:"table",label:"table",type:"table"}],run:t=>{const e=t.table,n=Q(e,t.column,"column"),{rows:s,asked:a}=Tl(e.rows,n.name,t.is,t.value);return{outputs:{table:{...e,rows:s}},said:`${s.length} of ${e.rows.length} rows${a?"":" · choose a value"}`,settled:{column:n.name}}},refit:(t,e,n)=>{const s=n.table;return s?vf(s,t,e,n,a=>Q(s,a,"column")):void 0}},Aa=8,ad=16,od=6.2;function pp(t){if(t.length<2)return{markup:L("g",{class:"legend"}),height:0};const[e,n]=[je.pad.left,je.width-je.pad.right];let[s,a]=[e,0];const o=l=>{s+l>n&&s>e&&([s,a]=[e,a+1]);const c={x:s,y:je.height+4+a*ad};return s+=l+14,c},i=t.slice(0,Aa).map((l,c)=>{const h=l.length>24?`${l.slice(0,23)}…`:l,d=o(14+h.length*od);return L("g",{class:`entry bp-s${c%Aa}`},L("rect",{x:d.x,y:d.y,width:10,height:10,rx:2}),L("text",{x:d.x+14,y:d.y+9},h))}),r=t.length>Aa?[`+${t.length-Aa} more`].map(l=>L("text",{class:"more",...(c=>({x:c.x,y:c.y+9}))(o(l.length*od))},l)):[];return{markup:L("g",{class:"legend"},i,r),height:(a+1)*ad+6}}const S$=60,Ea=t=>Math.round(t*10)/10;function T$({series:t,x:e,y:n,unit:s,line:a}){const o=[...t.flatMap(d=>d.points),...a?[a.from,a.to]:[]],i=Wl({label:e,scale:Hn(o.map(([d])=>d))},{label:s?`${n} (${s})`:n,scale:Hn(o.map(([,d])=>d),{room:a?je.said.room:0})}),r=t.map((d,u)=>{const m=d.points.slice(1).map(([w],b)=>w-(d.points[b]?.[0]??w)),f=m.length>0?[...m].sort((w,b)=>w-b)[Math.floor(m.length/2)]??0:0,p=d.points.map(([w,b],v)=>`${v>0&&w-(d.points[v-1]?.[0]??w)>f*1.5||v===0?"M":"L"}${Ea(i.x(w))} ${Ea(i.y(b))}`).join(" "),g=d.points.length<=S$?d.points.map(([w,b])=>L("circle",{class:"dot",cx:Ea(i.x(w)),cy:Ea(i.y(b)),r:2.4},L("title",{},`${d.name?`${d.name}, `:""}${oe(w)}: ${oe(b)}${s?` ${s}`:""}`))):[];return L("g",{class:`series bp-s${u%8}`,"data-key":`line:${d.name}`},L("path",{class:"line",d:p}),g)}),l=pp(t.map(d=>d.name)),c=t.flatMap(d=>d.points.map(([u,m])=>({left:i.x(u),right:i.x(u),top:i.y(m)}))),h=a?ip([a.from,a.to].map(([d,u])=>[i.x(d),i.y(u)]),a.said,c):null;return Ko(`${n} by ${e}${t.length>1?`, ${t.length} lines`:""}${a?", with a straight line":""}`,l.height,i.grid,L("g",{class:"marks"},r),...h?[h]:[],l.markup)}function gp(t,e){const n=[...new Set(e)],{order:s}=t;if(!s)return n;const a=o=>s.includes(o)?s.indexOf(o):s.length;return n.map((o,i)=>({name:o,first:i})).sort((o,i)=>a(o.name)-a(i.name)||o.first-i.first).map(({name:o})=>o)}const M$={name:"lines",title:"Lines",role:"paint",shelf:"Paint",summary:"A line of one column along another — and of a second, given one — or a line for each value of a third: NO2 by year, a line a station.",words:["chart","graph","picture","plot"],plain:{title:"Line chart"},sentence:"Draw a line of {y} along {x}[, and another of {and}][, one for each {split}][, with the fitted line from {line}][, captioned {caption}]",oneSeries:{unless:"split"},inputs:[{name:"table",label:"table",type:"table"},{name:"x",label:"along",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0}},{name:"y",label:"of",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0}},{name:"and",label:"and of",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0}},{name:"split",label:"a line for each",type:"text",optional:!0,editor:{kind:"column",of:"table"}},{name:"line",label:"fitted line",type:"line",optional:!0,hint:"what a trend fits through the same columns, drawn over the lines, with how much it changes beside it"},ke.pin],outputs:[],run:t=>{const e=t.table,n=Q(e,t.x,"along",{numeric:!0}),s=Q(e,t.y,"of",{numeric:!0,measured:!0,besides:[n.name]}),a=t.split?Q(e,t.split,"a line for each"):void 0,o=t.and&&!a?Q(e,t.and,"and of",{numeric:!0}):void 0,i=a?void 0:rp(e,n,Fs(e,n.name,s.name).rows);if(i)throw new Error(`each ${n.name} comes more than once: ${i.apart?`choose one ${i.apart.name}, or a line for each ${i.apart.name}`:`group the rows by ${n.name} first`}`);const r=(m,f,p)=>{const{xs:g,ys:w}=Fs({...e,rows:f},n.name,p);return{name:m,points:g.map((b,v)=>[b,w[v]??0]).sort((b,v)=>b[0]-v[0])}},l=a?gp(a,e.rows.map(m=>Le(m[a.name]))).map(m=>r(m,e.rows.filter(f=>Le(f[a.name])===m),s.name)):[r(s.name,e.rows,s.name),...o?[r(o.name,e.rows,o.name)]:[]],c=hp(t.line,n,s,"lines"),h=c&&{from:[c.line.from,c.line.intercept+c.line.slope*c.line.from],to:[c.line.to,c.line.intercept+c.line.slope*c.line.to],said:c.said},d=T$({series:l,x:n.name,y:o?s.unit??"":s.name,...s.unit&&!o&&{unit:s.unit},...h&&{line:h}}).html,u=`${s.name}${o?` and ${o.name}`:""} along ${n.name}${a?`, a line for each ${a.name}`:""}${c?.caption??""}`;return{painting:ke.under({html:d,caption:u,credits:Gn(e)},t.caption),settled:{x:n.name,y:s.name}}}},A$={name:"note",title:"Note",role:"note",shelf:"Notes",summary:"Words on the canvas, and on the board among the pictures, for whoever reads the blueprint next; a picture's own go in its caption, the last of its inputs.",words:["comment","annotation","label","text","explain"],plain:{summary:"Words in the drawing, and among the answers, for whoever reads the blueprint next; a picture's own go in its caption, the last of its settings."},inputs:[{name:"text",label:"",type:"text",initial:"",editor:{kind:"text",lines:4},dial:!1}],outputs:[],run:t=>{const e=String(t.text??"").trim();return e===""?{said:""}:{said:"",painting:{html:"",words:e}}}};function E$({figure:t,unit:e,way:n,about:s}){return L("div",{class:"bp-readout"},L("span",{class:"value"},t),e?L("span",{class:"unit"},` ${e}`):null,n?L("p",{class:"way"},n):null,s?L("p",{class:"about"},s):null)}function O$(t,e){return`${t>0?"more":t<0?"less":"the same"} ${e.over}`}const I$={name:"readout",title:"Number",role:"paint",shelf:"Paint",summary:"One number on the board, large: a correlation, a trend, a count.",words:["figure","answer","result"],plain:{summary:"One number among the answers, large: a correlation, a trend, a count."},sentence:"Show {value}[ {unit}][, {about}][, captioned {caption}]",shows:"value",inputs:[{name:"value",label:"value",type:"number"},{name:"unit",label:"unit",type:"text",optional:!0,editor:{kind:"text"}},{name:"about",label:"what it is",type:"text",optional:!0,editor:{kind:"text"},hint:"what the number is, said small under it, as part of it; words of your own about it go in its caption"},ke.pin],outputs:[],run:(t,{changeOf:e})=>{const n=Number(t.value),s=e?.("value"),a=oe(n,{signed:s!==void 0}),o=[t.unit?String(t.unit):"",s?.per??""].filter(Boolean).join(" ")||void 0,i=s&&O$(n,s),r=t.about?String(t.about):void 0;return{painting:ke.under({html:E$({figure:a,unit:o,way:i,about:r}).html,figure:{said:a,...o&&{unit:o}}},t.caption),said:[o?`${a} ${o}`:a,i].filter(Boolean).join(", ")}}},xn=t=>Math.round(t*10)/10;function C$({points:t,groups:e=[],x:n,y:s,fit:a}){const o=Wl({label:n,scale:Hn(t.map(h=>h.x))},{label:s,scale:Hn(t.map(h=>h.y))}),i=t.map(h=>L("circle",{class:`dot bp-s${(h.group??0)%8}`,"data-key":`dot:${h.key}`,cx:xn(o.x(h.x)),cy:xn(o.y(h.y)),r:3.2},L("title",{},`${h.label??h.key}: ${oe(h.x)}, ${oe(h.y)}`))),r=t.map(h=>h.x),l=a&&Number.isFinite(a.slope)&&t.length>1?L("line",{class:"fit","data-key":"fit",x1:xn(o.x(Math.min(...r))),y1:xn(o.y(a.intercept+a.slope*Math.min(...r))),x2:xn(o.x(Math.max(...r))),y2:xn(o.y(a.intercept+a.slope*Math.max(...r)))}):null,c=pp(e);return Ko(`${s} against ${n}, ${t.length} points`,c.height,o.grid,L("g",{class:"marks"},i),l??L("g",{}),c.markup)}const N$=5e3,wp={name:"scatter",title:"Scatter",role:"paint",shelf:"Paint",summary:"Two columns against each other, a dot a row, with the line fitted through them: what goes with what.",words:["chart","graph","picture","plot","dots"],plain:{title:"Scatter chart"},sentence:"Draw a dot for each row, {y} against {x}[, coloured by {colour}][, named by {label}][, with the {fit}][, captioned {caption}]",inputs:[{name:"table",label:"table",type:"table"},{name:"x",label:"x",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0}},{name:"y",label:"y",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0}},{name:"colour",label:"coloured by",type:"text",optional:!0,editor:{kind:"column",of:"table"}},{name:"label",label:"named by",type:"text",optional:!0,editor:{kind:"column",of:"table"}},{name:"fit",label:"fitted line",type:"flag",initial:!0,editor:{kind:"flag"}},ke.pin],outputs:[],run:t=>{const e=t.table,n=Q(e,t.x,"x",{numeric:!0,measured:!0}),s=Q(e,t.y,"y",{numeric:!0,measured:!0,besides:[n.name]}),a=t.colour?Q(e,t.colour,"coloured by"):void 0,o=t.label?Q(e,t.label,"named by"):void 0,{xs:i,ys:r,rows:l}=Fs(e,n.name,s.name);if(l.length>N$)throw new Error(`${l.length} dots are too many to see: keep some rows first`);const c=a?gp(a,l.map(p=>Le(p[a.name]))):[],h=l.map((p,g)=>({x:i[g]??0,y:r[g]??0,key:o?Le(p[o.name]):String(g),...o&&{label:Le(p[o.name])},...a&&{group:c.indexOf(Le(p[a.name]))}})),d=Ao(i,r),u=t.fit===!0&&Number.isFinite(d.slope),m=C$({points:h,groups:c,x:`${n.name}${n.unit?` (${n.unit})`:""}`,y:`${s.name}${s.unit?` (${s.unit})`:""}`,...u&&{fit:d}}).html,f=`${s.name} against ${n.name}, ${h.length} rows${Number.isFinite(d.r)?`, r = ${oe(d.r)}`:""}`;return{painting:ke.under({html:m,caption:f,credits:Gn(e)},t.caption),settled:{x:n.name,y:s.name}}}},Kr={name:"season",title:"Take the season out",role:"step",shelf:"Tables",summary:"Each value less the mean of its month, so what is left is how unusual it was for the time of year.",words:["usual","seasonal","anomaly","normal"],sentence:"Take from each value[ of {column}] the mean of its {by}",inputs:[{name:"table",label:"table",type:"table"},{name:"column",label:"column",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0},hint:"left empty, every column of what was measured"},{name:"by",label:"by",type:"text",initial:"month",editor:{kind:"column",of:"table"}}],outputs:[{name:"table",label:"table",type:"table"}],run:t=>{const e=t.table,n=Q(e,t.by,"by"),s=t.column?[Q(e,t.column,"column",{numeric:!0})]:e.columns.filter(l=>l.kind==="number"&&!l.key&&l.name!==n.name),a=new Set(s.map(l=>l.name)),o=new Map(s.map(l=>[l.name,Xo(e.rows,c=>c[n.name],c=>c[l.name])])),i=e.rows.map(l=>({...l,...Object.fromEntries([...a].map(c=>{const h=l[c],d=o.get(c)?.get(l[n.name]);return[c,typeof h=="number"&&d!==void 0?Math.round((h-d)*1e9)/1e9:null]}))})),r=e.columns.map(l=>a.has(l.name)?{...l,about:`${l.name} less its ${n.name}'s mean`}:l);return{outputs:{table:{...e,columns:r,rows:i}},settled:{by:n.name}}}};function yp(t,e){const n=t.rows.slice(0,Math.max(0,e)),s=L("tr",{},t.columns.map(i=>L("th",{class:i.kind==="number"?"number":void 0},i.name,i.unit?L("span",{class:"unit"},` ${i.unit}`):null))),a=n.map(i=>L("tr",{},t.columns.map(r=>{const l=i[r.name];return L("td",{class:r.kind==="number"?"number":void 0},l==null?"":typeof l=="number"?oe(l):l)}))),o=t.rows.length-n.length;return L("div",{class:"bp-table"},L("table",{},L("thead",{},s),L("tbody",{},a)),o>0?L("p",{class:"more"},`and ${o} ${o===1?"row":"rows"} more`):null)}const j$={name:"show-table",title:"Table",role:"paint",shelf:"Paint",summary:"A table on the board, as a table: its first rows, every column.",words:["view","list"],plain:{summary:"A table among the answers, as a table: its first rows, every column."},sentence:"Show the first {rows} rows of the table[, captioned {caption}]",shows:"table",inputs:[{name:"table",label:"table",type:"table"},{name:"rows",label:"rows shown",type:"number",initial:12,editor:{kind:"number",min:1,max:200,step:1}},ke.pin],outputs:[],run:t=>{const e=t.table,n=Math.max(1,Math.round(Number(t.rows)));return{painting:ke.under({html:yp(e,n).html,caption:`${e.rows.length} rows of ${e.columns.map(s=>s.name).join(", ")}`,credits:Gn(e)},t.caption)}}};function id(t,e){return t==null?e==null?0:1:e==null?-1:typeof t=="number"&&typeof e=="number"?t-e:String(t).localeCompare(String(e))}const L$={name:"sort",title:"Sort",role:"step",shelf:"Tables",summary:"The rows in the order of a column, rising or falling.",words:["order","arrange","ascending","descending"],sentence:"Sort the rows by {by}, {order}",inputs:[{name:"table",label:"table",type:"table"},{name:"by",label:"by",type:"text",optional:!0,editor:{kind:"column",of:"table"}},{name:"order",label:"order",type:"text",initial:"rising",editor:{kind:"choice",choices:[{value:"rising",label:"rising"},{value:"falling",label:"falling"}]}}],outputs:[{name:"table",label:"table",type:"table"}],run:t=>{const e=t.table,n=Q(e,t.by,"by"),s=t.order==="falling"?-1:1,a=[...e.rows].sort((o,i)=>{const[r,l]=[o[n.name],i[n.name]];return r==null||l===null||l===void 0?id(r,l):s*id(r,l)});return{outputs:{table:{...e,rows:a}},settled:{by:n.name}}}},P$={name:"stack",title:"Stack",role:"step",shelf:"Tables",summary:"The rows of one table under the other's, with a column, from, that says which each came from.",words:["append","union","concatenate"],sentence:"Put the rows of {b} under those of {a}, with a column, from, that says {a-name} or {b-name}",inputs:[{name:"a",label:"first",type:"table"},{name:"b",label:"second",type:"table"},{name:"a-name",label:"first is",type:"text",initial:"first"},{name:"b-name",label:"second is",type:"text",initial:"second"}],outputs:[{name:"table",label:"table",type:"table"}],run:t=>{const[e,n]=[t.a,t.b],s=[{name:"from",kind:"text",key:!0}];for(const o of[...e.columns,...n.columns])s.some(i=>i.name===o.name)||s.push(o);const a=(o,i)=>o.rows.map(r=>Object.fromEntries(s.map(l=>[l.name,l.name==="from"?i:r[l.name]??null])));return{outputs:{table:{columns:s,rows:[...a(e,String(t["a-name"])),...a(n,String(t["b-name"]))],credits:up(e,n)}}}}},rd=[["mean","mean"],["median","median"],["lowest","lowest"],["highest","highest"],["deviation","deviation"],["count","count"]],F$={name:"summary",title:"Sum up",role:"statistic",shelf:"Statistics",summary:"A column in a few figures: the mean, the median, the lowest and highest, the standard deviation, and how many.",words:["average","mean","median","minimum","maximum","statistics"],sentence:"Sum up {column} in a few figures: its mean, median, lowest and highest, how far it spreads, and how many",inputs:[{name:"table",label:"table",type:"table"},{name:"column",label:"column",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0}}],outputs:[...rd.map(([t,e])=>({name:t,label:e,type:"number"})),{name:"table",label:"as a table",type:"table"}],run:t=>{const e=t.table,n=Q(e,t.column,"column",{numeric:!0,measured:!0}),s=nn(e.rows.map(o=>o[n.name]).filter(o=>typeof o=="number")),a={columns:[{name:"figure",kind:"text",key:!0},{name:n.name,kind:"number",...n.unit&&{unit:n.unit}}],rows:rd.map(([o])=>({figure:o,[n.name]:Number.isFinite(s[o])?s[o]:null})),...e.credits&&{credits:e.credits}};return{outputs:{...s,table:a},said:`mean ${oe(s.mean)}${n.unit?` ${n.unit}`:""} of ${s.count}`,settled:{column:n.name}}}},B$={name:"top",title:"Top rows",role:"step",shelf:"Tables",summary:"The rows with the most of a column, or the least, as many as asked: of the whole table, or of each group of rows that share a column.",words:["most","largest","highest","biggest","best","rank","least","lowest","smallest"],sentence:"Keep the rows with the {end} {by}, {count} of them[ in each {per}]",inputs:[{name:"table",label:"table",type:"table"},{name:"by",label:"by",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0}},{name:"count",label:"how many",type:"number",initial:10,editor:{kind:"number",min:1,max:100,step:1}},{name:"end",label:"with the",type:"text",initial:"highest",editor:{kind:"choice",choices:[{value:"highest",label:"most"},{value:"lowest",label:"least"}]}},{name:"per",label:"in each",type:"text",optional:!0,editor:{kind:"column",of:"table"},hint:"as many from each group of rows that share this column, a group after another; from the whole table when left empty"}],outputs:[{name:"table",label:"table",type:"table"}],run:t=>{const e=t.table,n=Q(e,t.by,"by",{numeric:!0,measured:!0}),s=t.per?Q(e,t.per,"in each"):void 0,a=t.end==="lowest"?1:-1,o=Math.max(0,Math.round(Number(t.count))),r=[...Vo(e.rows.filter(l=>typeof l[n.name]=="number"),l=>s&&l[s.name]).entries()].sort(([l],[c])=>dp(l,c)).flatMap(([,l])=>[...l].sort((c,h)=>a*(Number(c[n.name])-Number(h[n.name]))).slice(0,o));return{outputs:{table:{...e,rows:r}},settled:{by:n.name}}}},R$={name:"trend",title:"Trend",role:"statistic",shelf:"Statistics",summary:"Which way a column goes along another, most often the years: the slope of the line fitted through it, a step and ten steps of x.",words:["slope","change","rise","regression","decade"],plain:{title:"Straight-line trend"},sentence:"Fit a straight line through {y} along {x}",inputs:[{name:"table",label:"table",type:"table"},{name:"x",label:"along",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0}},{name:"y",label:"of",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0}}],outputs:[{name:"per-ten",label:"for each ten",type:"number"},{name:"slope",label:"for each one",type:"number"},{name:"change",label:"over it all",type:"number"},{name:"line",label:"fitted line",type:"line",hint:"the line itself, to be drawn over bars or lines of the same columns"}],run:t=>{const e=t.table,n=Q(e,t.x??(e.columns.some(h=>h.name==="year")?"year":void 0),"along",{numeric:!0}),s=Q(e,t.y,"of",{numeric:!0,measured:!0,besides:[n.name]}),{xs:a,ys:o}=Fs(e,n.name,s.name),i=Ao(a,o);if(!Number.isFinite(i.slope)){const[h]=new Set(a);throw new Error(`a trend needs ${s.name} for at least two different ${n.name}s, and has ${h===void 0?"none":`only ${oe(h)}`}`)}const[r,l]=[Math.min(...a),Math.max(...a)],c={x:n.name,y:s.name,...s.unit&&{unit:s.unit},slope:i.slope,intercept:i.intercept,from:r,to:l};return{outputs:{"per-ten":i.slope*10,slope:i.slope,change:i.slope*(l-r),line:c},said:Hl(c),changes:lp(n.name,r,l),settled:{x:n.name,y:s.name}}}},D$=t=>t.includes("	")?"	":t.includes(";")?";":",",ld=(t,e)=>t.split(e).flatMap(n=>n.split("	")).map(n=>n.trim()),hd=(t,e)=>`${t} ${e}${t===1?"":"s"}`;function Us(t){let e=t.length;for(;e>0&&t[e-1]==="";)e-=1;return t.slice(0,e)}function W$(t){const e=t.replace(/\s+/g," ").trim();return e.length>40?`${e.slice(0,40).trimEnd()}…`:e}const cd=t=>Us(t).map(e=>e.toLowerCase().replace(/\s+/g," ")).join("	");function H$(t,e){return t.slice(0,Math.max(Us(t).length,Math.min(t.length,e))).map((n,s)=>n||`column${s+1}`)}const bp=(t,e)=>t.length>=e.length&&Us(t).length<=e.length;function q$(t,e,n){const s=t.filter(({values:a})=>bp(a,e)&&n(a[0]??""));return e.map((a,o)=>{const i=s.map(({values:r})=>r[o]??"").filter(r=>r!=="");return i.length>0&&i.every(n)})}function z$(t,e,n,s){const a=q$(t,n,s),o=r=>r!==""&&!s(r),i=r=>{if(!bp(r,n))return`${hd(Us(r).length,"value")}, where the first line has ${hd(n.length,"name")}`;if(cd(r)===cd(e))return"the first line's names again";const l=r.filter((c,h)=>h>0&&a[h]);if(!s(r[0]??"")&&l.length>0&&l.every(o))return"a line of names, among rows of numbers"};for(const{line:r,number:l,values:c}of t){const h=i(c);if(h)throw new Error(`line ${l} does not read: ${W$(r)} (${h})`)}return t.map(({values:r})=>r)}const G$=t=>typeof t=="number"&&Number.isInteger(t)&&t>=1e3&&t<=2999,_$=new Set(["year","years","yr","any","anys","año","años","ano","anos","année","années","annee","annees","jahr","jahre","anno","anni"]);function U$(t,e){const n=a=>e.length>0&&e.every(o=>G$(o[a]??null)),s=t.findIndex(a=>_$.has(a.toLowerCase())&&n(a));return s>=0?s:t[0]!==void 0&&n(t[0])?0:-1}const Y$={name:"your-data",title:"Your numbers",role:"source",shelf:"Tables",summary:"A table you paste as text, a first line of names, then a line a row: your own numbers, beside the site's.",words:["paste","import","csv","spreadsheet","data"],sentence:"Take your own table, pasted as text: {text}",inputs:[{name:"text",label:"",type:"text",initial:`year, value
2024, 1
2025, 2`,editor:{kind:"text",lines:5,pasted:!0}}],outputs:[{name:"table",label:"table",type:"table"}],run:t=>{const[e,...n]=String(t.text??"").split(/\r?\n/).map((p,g)=>({line:p,number:g+1})).filter(({line:p})=>p.trim()!==""),s=D$(e?.line??""),a=s!==",",o=p=>Number(a?p.replace(",","."):p),i=p=>p!==""&&Number.isFinite(o(p)),r=n.map(({line:p,number:g})=>({line:p,number:g,values:ld(p,s)})),l=ld(e?.line??"",s),c=H$(l,r.reduce((p,g)=>Math.max(p,Us(g.values).length),0));if(c.length===0)throw new Error("paste a table: a first line of names, then a line a row");const h=z$(r,l,c,i),d=c.map((p,g)=>h.every(w=>(w[g]??"")===""||i(w[g]??""))),u=h.map(p=>Object.fromEntries(c.map((g,w)=>[g,(p[w]??"")===""?null:d[w]?o(p[w]??""):p[w]??""]))),m=U$(c,u);return{outputs:{table:{columns:c.map((p,g)=>({name:p,kind:d[g]?"number":"text",...g===m&&{key:!0}})),rows:u,credits:[{said:"Your own numbers."}]}}}}},vp=[Y$,fp,L$,B$,y$,mp,P$,w$,Kr,F$,cp,R$,$$,u$,M$,wp,k$,j$,I$,m$,A$];function Lt(t,e,n){return e===n||t.types.get(e)?.becomes?.[n]!==void 0}const so=t=>t.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);function J$(t){return t.length<=3||!t.endsWith("s")?[t]:[t,t.slice(0,-1),...t.endsWith("es")?[t.slice(0,-2)]:[],...t.endsWith("ies")?[`${t.slice(0,-3)}y`]:[]]}function K$(t){const e=[...so(t.title),...so(t.name),...t.words??[]],n=`${e.join(" ")} ${t.shelf} ${t.summary}`.toLowerCase();return{names:e,line:n,said:so(n)}}function V$({names:t,line:e,said:n},s){const a=J$(s);if(a.some(o=>t.includes(o)))return 2;if(t.some(o=>o.startsWith(s)))return 1;if(e.includes(s)||a.some(o=>n.includes(o)))return 0}function X$(t,e,n){if(!n)return{kind:e};if(n.side==="output"&&e.role==="dial")return;const s=n.side==="output"?e.inputs.find(a=>Lt(t,n.type,a.type)):e.outputs.find(a=>Lt(t,a.type,n.type));return s&&{kind:e,pin:s.name}}function Z$(t,e,n){const s=so(e);return[...t.kinds.values()].flatMap(a=>{const o=K$(a),i=s.map(l=>V$(o,l)),r=i.every(l=>l!==void 0)?X$(t,a,n):void 0;return r?[{offer:r,weight:i.reduce((l,c)=>l+(c??0),0)}]:[]}).sort((a,o)=>o.weight-a.weight).map(({offer:a})=>a)}const dd=4;function Q$(t,e){const n=new Set(vp.map(a=>e.kinds.get(a.name)?.shelf??a.shelf)),s=[...new Set(t.map(a=>a.kind.shelf))];return[...s.filter(a=>!n.has(a)),...s.filter(a=>n.has(a))]}function e1(t,e,n){const{kind:s}=t,a=(l,c)=>y("span",{class:"wb-menu-pin"},y("span",{class:"wb-dot",style:`--pin: var(${e.types.get(c)?.colour??"--dim"})`,"aria-hidden":"true"}),l),o=l=>l.flatMap((c,h)=>[...h>0?[", "]:[],a(c.label||c.name,c.type)]),i=s.outputs.length>0?["gives ",...o(s.outputs)]:s.role==="paint"?[n.menu.paints]:[],r=s.role==="dial"?[n.menu.turned]:s.inputs.length>0?["takes ",...o(s.inputs)]:["takes nothing"];return y("p",{class:"wb-menu-pins"},...r,...i.length>0?[" · ",...i]:[])}function t1(t,e){const n=s=>s.hint??(s.optional&&typeof s.editor=="object"&&s.editor.kind==="column"?"chosen for you when left empty":void 0);return y("ul",{class:"wb-menu-inputs"},...t.kind.inputs.map(s=>y("li",{},y("span",{class:"wb-dot",style:`--pin: var(${e.types.get(s.type)?.colour??"--dim"})`,"aria-hidden":"true"}),s.label||s.name,n(s)?` — ${n(s)}`:"")))}function kp(t,e,n,s,a,o,i=()=>[],r=Rt,l=()=>{}){const c=y("input",{type:"search",placeholder:s?`What could ${e.types.get(s.type)?.label??s.type} ${s.side==="output"?"go into":"come from"}?`:r.menu.search,"aria-label":r.menu.searchLabel,spellcheck:"false"}),h=y("ul",{role:"listbox","aria-label":r.menu.listLabel}),d=y("div",{class:"wb-menu-about"}),u=n.height===void 0?"":` max-height: ${Math.round(n.height)}px;`,m=y("div",{class:n.side?"wb-menu side":"wb-menu",role:"dialog","aria-label":r.menu.label,tabindex:-1,style:`left: ${Math.round(n.left)}px; top: ${Math.round(n.top)}px;${u}`},c,h,d);let f=[],p=0,g=!1;const w=lt(t.ownerDocument),b=M=>{p=Math.max(0,Math.min(f.length-1,M));for(const C of h.querySelectorAll("[role=option]"))C.setAttribute("aria-selected",String(Number(C.dataset.at)===p));const I=f[p],j=I?i(I.kind):[],N=I&&n.side?[t1(I,e),...j.length>0?[y("p",{class:"wb-menu-seen"},`In the examples: ${j.join(", ")}.`)]:[]]:[];d.replaceChildren(...I?[y("p",{},I.kind.summary),e1(I,e,r),...N]:[y("p",{},"Nothing fits. Try other words.")]),h.querySelector(`[data-at="${p}"]`)?.scrollIntoView?.({block:"nearest"})},v=()=>{const M=Z$(e,c.value,s),I=c.value.trim();f=I?M:Q$(M,e).flatMap(C=>M.filter(B=>B.kind.shelf===C));const j=[];let N="";f.forEach((C,B)=>{!I&&C.kind.shelf!==N&&(N=C.kind.shelf,j.push(y("li",{class:"wb-shelf",role:"presentation"},N))),j.push(y("li",{role:"option","data-at":B,"data-kind":C.kind.name,class:`wb-role-${C.kind.role}`},y("span",{class:"wb-glyph","aria-hidden":"true"}),y("span",{class:"wb-offer"},C.kind.title)))}),h.replaceChildren(...j),b(0),I&&f.length===0&&!g&&l(),g=I!==""&&f.length===0},k=M=>{w(m),m.remove(),t.ownerDocument.removeEventListener("pointerdown",T,!0),o(M)},x=M=>{const I=f[M];I&&(k(),a(I))},T=M=>{m.contains(M.target)||k(M)};c.addEventListener("input",v),m.addEventListener("keydown",M=>{if(M.stopPropagation(),M.key==="ArrowDown")b(p+1);else if(M.key==="ArrowUp")b(p-1);else if(M.key==="Enter")x(p);else if(M.key==="Escape")k();else return M.key==="Tab"?k():M.target!==c&&M.key.length===1&&!M.ctrlKey&&!M.metaKey&&!M.altKey?c.focus():void 0;M.preventDefault()},!0),m.addEventListener("mousedown",M=>{M.target!==c&&M.preventDefault()}),h.addEventListener("pointermove",M=>{const I=M.target.closest("[role=option]");I&&Number(I.dataset.at)!==p&&b(Number(I.dataset.at))}),m.addEventListener("wheel",M=>M.stopPropagation()),h.addEventListener("click",M=>{const I=M.target.closest("[role=option]");I&&x(Number(I.dataset.at))}),t.append(m);const $=Math.round(n.left)+m.offsetWidth-(t.clientWidth-dd);return t.clientWidth>0&&$>0&&(m.style.left=`${Math.max(dd,Math.round(n.left)-$)}px`),v(),t.ownerDocument.defaultView?.matchMedia?.("(pointer: coarse)").matches?m.focus():c.focus(),t.ownerDocument.addEventListener("pointerdown",T,!0),()=>k()}function $p(t){return typeof t.editor=="object"&&(t.editor.kind==="column"||t.editor.kind==="text")}function ql(t){const e=new Set(t.flatMap(n=>n.id===void 0?[]:[n.id]));return t.map(n=>{if(n.id!==void 0)return n.id;const s=_s(n.kind,e);return e.add(s),s})}const n1=/^[A-Za-z_][\w-]*$/,s1=/^[a-z][a-z0-9-]*$/,a1=/^([a-z][a-z0-9-]*):(.*)$/,o1=/^([A-Za-z_][\w-]*?)(?:\.([a-z][a-z0-9-]*))?$/,i1={n:`
`,'"':'"',"\\":"\\"},r1="a line names a kind of node, as in: heat = weather-months station: D5";function l1(t){const e=[];let n=0;for(;n<t.length;){const s=t[n]??"";if(/\s/.test(s))n+=1;else{if(s==="#")break;if(s==='"'){let a="";for(n+=1;t[n]!=='"';n+=1){if(n>=t.length)return"a quote is not closed";t[n]==="\\"?(n+=1,a+=i1[t[n]??""]??t[n]??""):a+=t[n]}n+=1,e.push({text:a,quoted:!0})}else{const a=n;for(;n<t.length&&!/\s/.test(t[n]??"")&&t[n]!=='"';)n+=1;e.push({text:t.slice(a,n),quoted:!1})}}}return e}function h1({text:t,quoted:e}){const n=e?null:o1.exec(t);return n?.[1]?{text:t,names:{node:n[1],...n[2]!==void 0&&{output:n[2]}}}:{text:t}}function c1(t,e){const n=t[1]?.text==="="&&!t[1].quoted,s=n?t[0]:void 0;if(s&&(s.quoted||!n1.test(s.text)))return`${s.text} cannot name a node: a name is letters, digits and dashes`;const a=t[n?2:0];if(!a||a.quoted||!s1.test(a.text))return r1;let o=n?3:1;const i=t[o]?.quoted?t[o]?.text:void 0;i!==void 0&&(o+=1);const r=[];let l;for(;o<t.length;){const c=t[o];if(!c.quoted&&c.text==="@"){const[m,f]=[Number(t[o+1]?.text),Number(t[o+2]?.text)];if(!Number.isFinite(m)||!Number.isFinite(f)||o+3!==t.length)return"@ ends a line with where the node stands: @ 40 120";l={x:m,y:f};break}const h=c.quoted?null:a1.exec(c.text);if(!h)return`${c.text} is not an input and its value, as in: station: D5`;const d=h[2]??"",u=d!==""?{text:d,quoted:!1}:t[o+1];if(!u)return`${h[1]}: has no value`;r.push({name:h[1]??"",value:h1(u)}),o+=d!==""?1:2}return{line:e,...s&&{id:s.text},kind:a.text,...i!==void 0&&{title:i},args:r,...l&&{at:l}}}function d1(t){const e=[],n=[],s=new Map,a=[];t.split(/\r?\n/).forEach((i,r)=>{const l=r+1,c=l1(i);if(Array.isArray(c)&&c.length===0)return;const h=typeof c=="string"?c:c1(c,l);typeof h=="string"?n.push({line:l,message:h}):h.id!==void 0&&s.has(h.id)?a.push({line:l,id:h.id,kind:h.kind}):(h.id!==void 0&&s.set(h.id,l),e.push(h))});const o=new Set(ql(e));for(const{line:i,id:r,kind:l}of a)n.push({line:i,message:`${r} is the name of line ${s.get(r)} already: give this one another name, as in: ${_s(r,o)} = ${l}`});return{statements:e,problems:n}}function u1({names:t},e,n,s,a){if(t===void 0||t.node===e.node||!s.has(t.node)||n!==void 0&&$p(n)&&t.output===void 0)return;const o=s.get(t.node),i=t.output??o?.outputs[0]?.name??"value",r=o?.outputs.find(l=>l.name===i)?.type;return n===void 0||r===void 0||Lt(a,r,n.type)?{from:{node:t.node,pin:i},to:e}:void 0}function m1(t,e,n){return t.type==="number"?Number.isFinite(Number(e))&&e.trim()!==""?Number(e):{problem:`${t.name} takes a number, not ${e}`}:t.type==="flag"?_n(e)??{problem:`${t.name} takes yes or no, not ${e}`}:t.type==="text"?e:{problem:`${t.name} takes ${n}, wired from a node: ${e} names none`}}function f1(t,e){if(t==="text")return e;if(t==="flag")return _n(e)===!0;const n=Number(e);return t==="number"||Number.isFinite(n)&&e.trim()!==""?n:e}function qn(t,e){const n=d1(t),{statements:s}=n,a=[...n.problems],o=ql(s),i=new Map(s.map((u,m)=>[o[m],e.kinds.get(u.kind)])),r=[],l=[],c=s.map((u,m)=>{const f=o[m],p=i.get(f),g={};for(const{name:w,value:b}of u.args){const v=p?.inputs.find(x=>x.name===w);if(p&&!v){a.push({line:u.line,message:`${u.kind} takes no ${w}`});continue}const k=u1(b,{node:f,pin:w},v,i,e);if(k)r.push(k);else if(!v)g[w]=b.text;else if(v.type==="value")l.push({node:f,values:g,pin:w,text:b.text});else{const x=m1(v,b.text,e.types.get(v.type)?.label??v.type);typeof x=="object"?a.push({line:u.line,message:x.problem}):g[w]=x}}return{id:f,kind:u.kind,x:u.at?.x??0,y:u.at?.y??0,...u.title!==void 0&&{title:u.title},values:g}});for(const{node:u,values:m,pin:f,text:p}of l){const g=r.find(b=>b.from.node===u),w=g&&i.get(g.to.node)?.inputs.find(b=>b.name===g.to.pin)?.type;m[f]=f1(w,p)}a.sort((u,m)=>u.line-m.line);const h=new Set(s.flatMap((u,m)=>u.at===void 0?[]:[o[m]])),d=new Map(s.map((u,m)=>[o[m],u.line]));return{blueprint:{nodes:c,wires:r},problems:a,placed:h.size===s.length,standing:h,lines:d}}const p1=(t,e)=>t.split(`
`).slice(0,e-1).reduce((n,s)=>n+s.length+1,0);function xp(t,e,n,s=()=>{},a=Rt){const o=y("textarea",{class:"wb-text-area",spellcheck:!1,"aria-label":"The blueprint as text",rows:14});o.value=e.draft?.typed??e.text;let i=e.draft?.over??e.text;const r=y("p",{class:"wb-text-help wb-text-draft","aria-live":"polite"},e.draft?a.draft(e.draft.over!==e.text):"");r.hidden=!e.draft;const l=y("ul",{class:"wb-problems","aria-live":"polite"}),c=y("button",{type:"button",class:"wb-apply"},"Apply"),h=y("button",{type:"button",title:"Throw away what was typed, and show the blueprint's text again"},"Throw away"),d=y("button",{type:"button"},"Close"),u=y("button",{type:"button"},"Copy"),m=y("div",{class:"wb-text",role:"dialog","aria-label":"The blueprint as text"},y("p",{class:"wb-text-help"},a.text.before,y("code",{},a.text.line),a.text.after),r,o,l,y("div",{class:"wb-text-buttons"},c,u,h,d)),f=()=>o.value!==e.text,p=T=>{const $=qn(o.value,e.kit),M=$.problems.map(I=>y("li",{},`line ${I.line}: ${I.message}`));return l.replaceChildren(...T===void 0?[]:[y("li",{},a.notApplied(T))],...M),h.disabled=!f(),$},g=({lines:T})=>{const $=Math.min(...(e.chosen??[]).flatMap(M=>T.get(M)??[]));return Number.isFinite($)?p1(o.value,$):0},w=T=>{o.setSelectionRange(T,T),o.focus()},b=lt(t.ownerDocument);let v=!0;const k=(T=!0)=>{v&&(v=!1,x(),b(m),m.remove(),n.kept(T&&f()?{typed:o.value,over:i}:null),s())},x=Jo(m,()=>k(),!1);return o.addEventListener("input",()=>p()),o.addEventListener("keydown",T=>{T.stopPropagation(),T.key==="Escape"&&k()}),m.addEventListener("keydown",T=>{T.key==="Escape"&&(T.stopPropagation(),T.preventDefault(),k())}),c.addEventListener("click",()=>{const T=p().problems.map(M=>M.line);if(T.length===0)return k(!1),n.applied(o.value);const $=Math.min(...T);p($),w(o.value.split(`
`).slice(0,$).join(`
`).length)}),h.addEventListener("click",()=>{o.value=e.text,i=e.text,r.hidden=!0,n.kept(null),w(g(p()))}),d.addEventListener("click",()=>k()),u.addEventListener("click",()=>{navigator.clipboard?.writeText(o.value).then(()=>{u.textContent="Copied"})}),t.append(m),w(g(p())),()=>k()}function ud(t,e){if(t===null||e.contains(t)||t.contains(e))return null;let n=t;for(;n.parentElement&&!n.parentElement.contains(e);)n=n.parentElement;return n}function Eo(t){const e=t.ownerDocument,n=t.getBoundingClientRect();let s=Math.max(n.top,0),a=Math.min(n.bottom,e.defaultView?.innerHeight??n.bottom);if(a>s&&typeof e.elementFromPoint=="function"){const o=n.left+8,i=ud(e.elementFromPoint(o,a-1),t);i&&(a=Math.min(a,i.getBoundingClientRect().top));const r=ud(e.elementFromPoint(o,s+1),t);r&&(s=Math.max(s,r.getBoundingClientRect().bottom))}return{top:s-n.top,bottom:Math.max(s,a)-n.top}}const g1=new Map([["z","undo"],["y","redo"],["d","duplicate"],["a","all"]]),w1=new Map([[" ","add"],["a","add"],["f","fit"]]);function Sp(t,e){const n=t.key.toLowerCase();if(t.isComposing||n==="tab")return null;if(n==="escape")return"let-go";if(e==="panel")return null;if(e!=="field"&&(n==="delete"||n==="backspace"))return"remove";if(t.altKey)return null;if(t.ctrlKey||t.metaKey){const s=n==="z"&&t.shiftKey?"redo":g1.get(n)??null;return e!=="field"||s==="undo"||s==="redo"?s:null}return e==="field"||e==="control"&&n===" "?null:w1.get(n)??null}const Ri={narrow:280,side:580},md=280;function Vr(t,e,n){const s=e>=Ri.side+16,a=Math.max(4,Math.min(t.left,e-(s?Ri.side:Ri.narrow))),o=Math.max(n.top+6,Math.min(t.top,n.bottom-md));return{left:a,top:o,height:Math.min(420,n.bottom-o-8),side:s,cramped:n.bottom-n.top<md}}const y1=(t,e)=>t===e||JSON.stringify(t)===JSON.stringify(e),b1=(t,e)=>t===e||[...new Set([...Object.keys(t),...Object.keys(e)])].every(n=>y1(t[n],e[n])),v1=(t,e)=>t.said===e.said&&t.refreshed===e.refreshed;function Tp(t,e){if(t===e)return!0;const[n,s]=[t.credits??[],e.credits??[]];if(t.rows.length!==e.rows.length||t.columns.length!==e.columns.length||n.length!==s.length||!t.columns.every((o,i)=>b1(o,e.columns[i]))||!n.every((o,i)=>v1(o,s[i])))return!1;const a=t.columns.map(o=>o.name);return t.rows.every((o,i)=>{const r=e.rows[i];return o===r||a.every(l=>Object.is(o[l],r[l]))})}const fd=t=>typeof t=="object"&&t!==null&&Array.isArray(t.rows)&&Array.isArray(t.columns),Di=t=>{try{return JSON.stringify(t)}catch{return}},ao=(t,e)=>Object.is(t,e)||(fd(t)&&fd(e)?Tp(t,e):Di(t)!==void 0&&Di(t)===Di(e));function k1(t,e){const n=new Set([...Object.keys(t.outputs),...Object.keys(e.outputs)]);return t.said===e.said&&ao(t.painting,e.painting)&&[...n].every(s=>ao(t.outputs[s],e.outputs[s]))&&ao([t.settled,t.changes,t.means],[e.settled,e.changes,e.means])}function $1(t,e){if(t===e)return!0;if(t.state==="done"&&e.state==="done")return k1(t,e);if(t.state==="done"||e.state==="done")return!1;const{was:n,...s}=t,{was:a,...o}=e;return ao(s,o)}const x1=t=>t.state==="waiting"||t.state==="blocked"&&t.fetching!==void 0;function pd(t,e){const n=new Set;for(const[s,a]of e){const o=t.get(s);x1(a)||o===void 0&&t.size===0||(o===void 0||!$1(o,a))&&n.add(s)}return n}function S1(t,e,n){const s=new Map(t.nodes.map(r=>[r.id,r])),a=r=>{const l=s.get(r),c=l&&e.kinds.get(l.kind)?.oneSeries;if(!l||!c)return!1;const{unless:h}=c;return h===void 0||l.values[h]===void 0&&!t.wires.some(d=>d.to.node===r&&d.to.pin===h)},o=new Set(n),i=[...n];for(let r=i.pop();r!==void 0;r=i.pop()){if(a(r))return!0;for(const l of t.wires)l.from.node===r&&!o.has(l.to.node)&&(o.add(l.to.node),i.push(l.to.node))}return!1}const T1=40,gd=new Set(["below","at-most","above","at-least"]),M1=t=>t!=null&&t!=="",A1=t=>typeof t=="object"&&t!==null&&Array.isArray(t.columns)&&Array.isArray(t.rows);function Mp(t,e,n,s){const a=s?.get(t.id);if(a?.state!=="done"&&a?.state!=="failed")return;const o=n.kinds.get(t.kind)?.inputs.find(l=>l.name===e),i=a.inputs[e];if(!o||i===void 0)return;const r=o.type==="table"?i:n.types.get(o.type)?.becomes?.table?.(i);return A1(r)?r:void 0}function E1(t,e,n){return`from ${oe(e)} to ${oe(n)}${t.unit?` ${t.unit}`:""}, the values of ${t.name} here`}function O1(t){if(t.length===0)return;let[e,n]=[Number.POSITIVE_INFINITY,Number.NEGATIVE_INFINITY];for(const s of t)[e,n]=[Math.min(e,s),Math.max(n,s)];return{low:e,high:n}}function I1(t,e,n,s,a,o){const i=Mp(t,n.of,s,a),r=a?.get(t.id),l=s.kinds.get(t.kind),c=t.values[n.column]??(r?.state==="done"?r.settled[n.column]:void 0),h=i?.columns.find(I=>I.name===c),d=String(t.values[n.test]??l?.inputs.find(I=>I.name===n.test)?.initial??"");if(!i||!h)return{kind:"text"};const u=i.rows.map(I=>I[h.name]).filter(M1),m=h.kind==="number"?u:void 0,f=m&&O1(m),p=m?.some(I=>!Number.isInteger(I))===!0,g=()=>f===void 0?{kind:"number"}:{kind:"number",min:Math.floor(f.low),max:Math.ceil(f.high),step:p&&Number(((f.high-f.low)/100).toPrecision(1))||1},w=[...new Set(u.map(String))],b=it[d]?.asks,v=gd.has(d)&&m!==void 0,k=w.length>0&&w.length<=T1,x=I=>C1(I,m!==void 0);if(o==="board")return v?g():b==="one"&&!gd.has(d)&&k?{kind:"choice",choices:x(w)}:{kind:"text"};const T=f===void 0?{}:{hint:E1(h,f.low,f.high)},$=String(t.values[e]??"").trim();if(v&&p)return{...g(),...T};if(b==="one"&&k)return{kind:"choice",choices:x($===""?w:[...w,$]),...T};const M=!p&&w.every(I=>!/[\s,]/.test(I));return b==="two"&&k&&M?{kind:"span",choices:x([...w,...$.split(/[\s,]+/).filter(Boolean)]),...T}:v?{...g(),...T}:{kind:"text",...T}}function C1(t,e){const n=a=>e&&Number.isFinite(Number(a))?Number(a):void 0,s=(a,o)=>{const[i,r]=[n(a),n(o)];return i!==void 0&&r!==void 0?i-r:i!==void 0?-1:r!==void 0?1:a.localeCompare(o)};return[...new Set(t)].sort(s).map(a=>{const o=n(a);return{value:a,label:o===void 0?a:oe(o)}})}function Oo(t,e,n,s,a,o="node"){let i;try{i=typeof e.editor=="function"?e.editor(s):e.editor}catch{i=void 0}if(i?.kind==="values")return I1(t,e.name,i,n,a,o);if(i?.kind==="column"){const l=(Mp(t,i.of,n,a)?.columns??[]).filter(d=>!i.numeric||d.kind==="number"),c=t.values[e.name],h=l.map(d=>({value:d.name,label:d.name}));return typeof c=="string"&&!h.some(d=>d.value===c)&&h.push({value:c,label:c}),{kind:"choice",choices:h}}return i||(e.type==="number"?{kind:"number"}:e.type==="flag"?{kind:"flag"}:{kind:"text"})}function N1(t,e,n){const s=e&&t?.get(e.node),a=s===void 0||s.state==="unknown"?void 0:s.state==="done"?s:s.was;return e&&a&&String(a.inputs[e.pin])===String(n)?a.means?.[e.pin]:void 0}function wd(t,e,n,s){const a=new Map(t.nodes.map(o=>[o.id,o]));return t.nodes.filter(o=>e.kinds.get(o.kind)?.role==="dial").map(o=>{const i=t.wires.filter(p=>p.from.node===o.id).map(p=>p.to),r=i[0],l=r&&a.get(r.node),c=l&&e.kinds.get(l.kind)?.inputs.find(p=>p.name===r.pin),h=l&&c?Oo(l,c,e,n,s,"board"):{kind:"text"},d=o.values.value??0,m=h.kind==="choice"&&h.choices.some(p=>p.pools)&&S1(t,e,i.map(p=>p.node))&&h.kind==="choice"?{...h,choices:h.choices.filter(p=>!p.pools||p.value===String(d))}:h,f=N1(s,r,d)??(m.kind==="choice"?m.choices.find(p=>p.value===String(d))?.about:void 0);return{node:o.id,label:o.title??c?.label??e.kinds.get(o.kind)?.title.toLowerCase()??"dial",value:d,editor:m,said:Gs(m,d),...f&&{about:f},targets:i}})}function yd(t,e){return t==="number"?Number(e):t==="flag"?_n(e)===!0:t==="text"?String(e):e}function j1(t){const e=new Map(t.nodes.map(r=>[r.id,0])),n=new Map;for(const{from:r,to:l}of t.wires)!e.has(r.node)||!e.has(l.node)||(e.set(l.node,(e.get(l.node)??0)+1),n.set(r.node,[...n.get(r.node)??[],l.node]));const s=new Map(t.nodes.map(r=>[r.id,r])),a=t.nodes.filter(r=>e.get(r.id)===0).map(r=>r.id),o=[];for(let r=a.shift();r!==void 0;r=a.shift()){const l=s.get(r);l&&o.push(l);for(const c of n.get(r)??[]){const h=(e.get(c)??0)-1;e.set(c,h),h===0&&a.push(c)}}const i=new Set(o);return{order:o,circled:t.nodes.filter(r=>!i.has(r))}}const Ap=(t,e)=>`${t}\0${e}`;function L1(t,e,{into:n,kindOf:s},a,o){const i={},r={},l=[];for(const c of e.inputs){const h=n.get(Ap(t.id,c.name));if(h){const d=o.get(h.from.node);if(d?.state!=="done")return{result:P1(h.from.node,d)};const u=s.get(h.from.node)?.outputs.find(p=>p.name===h.from.pin);if(!u)return{result:{state:"failed",inputs:i,message:`${h.from.node} gives no ${h.from.pin}`,key:[]}};const m=B1(d.outputs[h.from.pin],u.type,c,a);if("refused"in m)return{result:{state:"failed",inputs:i,message:m.refused,key:[]}};i[c.name]=m.value;const f=d.changes?.[h.from.pin];f&&u.type===c.type&&(r[c.name]=f)}else t.values[c.name]!==void 0&&a.types.get(c.type)?.writable===!0?i[c.name]=yd(c.type,t.values[c.name]):c.initial!==void 0?i[c.name]=yd(c.type,c.initial):c.optional||l.push(c.label)}return l.length>0?{result:{state:"missing",pins:l}}:{inputs:i,changes:r}}function P1(t,e){return e?.state==="blocked"?{state:"blocked",by:e.by,...e.fetching!==void 0&&{fetching:e.fetching}}:{state:"blocked",by:t,...e?.state==="waiting"&&{fetching:e.path}}}function F1(t,e){if(t===void 0||t.state==="unknown")return;const n=t.state==="done"?t:t.was;return n?.key[0]===e?n:void 0}function Wi(t,e){return e===void 0||t.state==="done"||t.state==="unknown"?t:{...t,was:e}}function B1(t,e,n,s){if(e===n.type)return{value:t};const a=s.types.get(e)?.becomes?.[n.type];if(a)return{value:a(t)};const o=i=>s.types.get(i)?.label??i;return{refused:`${o(e)} cannot go into ${n.label}, which takes ${o(n.type)}`}}const R1=(t,e)=>t.length===e.length&&t.every((n,s)=>Object.is(n,e[s]));function D1(t,e,n){if(e.said!==void 0)return e.said;const s=t.outputs[0];return s&&e.outputs&&s.name in e.outputs?n.types.get(s.type)?.describe(e.outputs[s.name])??"":e.painting?.caption??""}function Io(t,e,n,s){const a=new Map,o={into:new Map(t.wires.map(c=>[Ap(c.to.node,c.to.pin),c])),kindOf:new Map(t.nodes.map(c=>[c.id,e.kinds.get(c.kind)]))},{order:i,circled:r}=j1(t),l=c=>F1(s?.get(c),o.kindOf.get(c));for(const c of r)a.set(c.id,Wi({state:"failed",inputs:{},message:"it waits on itself, round a circle of wires",key:[]},l(c.id)));for(const c of i){const h=e.kinds.get(c.kind);if(!h){a.set(c.id,{state:"unknown"});continue}const d=L1(c,h,o,e,a);if("result"in d){a.set(c.id,Wi(d.result,l(c.id)));continue}const{inputs:u,changes:m}=d,f=[h,...h.inputs.map(g=>u[g.name]),...h.inputs.map(g=>m[g.name])],p=s?.get(c.id);if((p?.state==="done"||p?.state==="failed")&&R1(p.key,f)){a.set(c.id,p);continue}try{const g=h.run(u,{read:w=>n.read(w),changeOf:w=>m[w]});a.set(c.id,{state:"done",inputs:u,outputs:g.outputs??{},painting:g.painting,settled:g.settled??{},said:D1(h,g,e),...g.changes&&{changes:g.changes},...g.means&&{means:g.means},key:f})}catch(g){const w=g instanceof _o?{state:"waiting",path:g.path}:{state:"failed",inputs:u,message:g instanceof Error?g.message:String(g),key:f};a.set(c.id,Wi(w,l(c.id)))}}return a}function sn(t,e){return _s(e,new Set(t.nodes.map(n=>n.id)))}const W1=/^[^\s"#@=:]+$/,H1=/^-?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i,bd=t=>`"${t.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\n/g,"\\n")}"`;function q1(t,e){if(e==="all")return new Set(t.nodes.map(s=>s.id));const n=new Set(t.wires.map(s=>s.from.node));if(e==="wired")return n;for(;;){const s=ql(t.nodes.map(o=>n.has(o.id)?o:{kind:o.kind})),a=t.nodes.find((o,i)=>s[i]!==o.id);if(!a)return n;n.add(a.id)}}function Oa(t,e,{positions:n=!0,names:s="wired"}={}){const a=new Set(t.nodes.map(c=>c.id)),o=q1(t,s),i=new Map(t.nodes.map(c=>[c.id,e.kinds.get(c.kind)])),r=({node:c,pin:h},d)=>i.get(c)?.outputs[0]?.name===h&&!d?c:`${c}.${h}`,l=(c,h)=>typeof c=="boolean"?c?"yes":"no":typeof c=="number"?String(c):!W1.test(c)||a.has(c)||a.has(c.split(".")[0]??"")||h!=="text"&&H1.test(c)?bd(c):c;return t.nodes.map(c=>{const h=e.kinds.get(c.kind),d=new Map(t.wires.filter(g=>g.to.node===c.id).map(g=>[g.to.pin,g.from])),u=h?h.inputs.map(g=>g.name):[...new Set([...Object.keys(c.values),...d.keys()])],m=new Map(h?.inputs.map(g=>[g.name,g.type])),f=new Set(h?.inputs.filter($p).map(g=>g.name)),p=u.flatMap(g=>{const w=d.get(g);if(w)return[`${g}: ${r(w,f.has(g))}`];const b=c.values[g];return b===void 0?[]:[`${g}: ${l(b,m.get(g))}`]});return[o.has(c.id)?`${c.id} =`:"",c.kind,c.title!==void 0?bd(c.title):"",...p,n?`@ ${Math.round(c.x)} ${Math.round(c.y)}`:""].filter(Boolean).join(" ")}).join(`
`)}const z1=(t,e)=>{const n=Object.keys(t.values);return t.id===e.id&&t.kind===e.kind&&t.x===e.x&&t.y===e.y&&t.title===e.title&&n.length===Object.keys(e.values).length&&n.every(s=>s in e.values&&t.values[s]===e.values[s])},vd=({from:t,to:e})=>`${t.node}\0${t.pin}\0${e.node}\0${e.pin}`;function G1(t,e){if(t===e)return!0;if(t.nodes.length!==e.nodes.length||t.wires.length!==e.wires.length||!t.nodes.every((a,o)=>z1(a,e.nodes[o])))return!1;const[n,s]=[new Set(t.wires.map(vd)),new Set(e.wires.map(vd))];return n.size===s.size&&[...n].every(a=>s.has(a))}const _1=new Map([["year","years"],["month","months"],["season","seasons"],["hour","hours"],["day","days"],["station","stations"],["point","points"],["file","files"],["box","boxes"],["commit","commits"]]);function U1(t){return _1.get(t.toLowerCase())}const Y1=8,J1=new Set(["text","flag","value"]);function K1(t,e){const n=new Set([e]);for(let s=!0;s;){s=!1;for(const a of t.wires)n.has(a.from.node)!==n.has(a.to.node)&&(n.add(a.from.node),n.add(a.to.node),s=!0)}return n}const V1=2;function X1(t,e,n,s,a,o){const i=new Set(t.columns.filter(l=>l.key).map(l=>l.name)),r=K1(n,s);return n.nodes.flatMap(l=>{const c=o.get(l.id),h=a.kinds.get(l.kind),d=h?.outputs.find(f=>f.type==="table");if(r.has(l.id)||!h||!d||c?.state!=="done")return[];const u=new Set((c.outputs[d.name]?.columns??[]).filter(f=>f.key).map(f=>f.name)),m=[...u].filter(f=>i.has(f)).length;return m===0||m<u.size&&m<i.size?[]:[{shared:m,suggestion:{label:`Join with ${l.title??h.title}`,kind:"join",from:e,into:"left",values:{},also:{from:{node:l.id,pin:d.name},into:"right"}}}]}).sort((l,c)=>c.shared-l.shared).slice(0,V1).map(({suggestion:l})=>l)}const Z1=new Set(["from","to"]),Q1=t=>U1(t)??`rows by ${t}`;function ex(t,e){const n=t.rows[0]?.[e];return t.rows.some(s=>s[e]!==n)}function tx(t,e){const n=e.kind==="number"?bf(t,e.name):void 0;return n===void 0?{column:e.name,is:"equals"}:{column:e.name,is:"at-least",value:String(n)}}function nx(t,e,n,s,a,o){const i=(z,W,se)=>a.kinds.has(W)?[{label:z,kind:W,from:e,into:"table",values:se}]:[],r=z=>t.columns.find(W=>W.name===z),l=z=>r(z)?.key===!0,c=t.columns.filter(z=>z.key),h=c.filter(z=>z.kind==="number").map(z=>z.name),d=c.filter(z=>z.kind!=="number").map(z=>z.name),u=t.columns.filter(z=>!z.key&&z.kind==="number"),m=u[0]?.name,f=(t.credits?.length??0)>=2,p=u.filter(z=>z.name!==m&&z.unit&&z.unit!==u[0]?.unit),g=(f?u.find(z=>z.joined&&z.name!==m)??p.at(-1):p[0])?.name,w=r("whole")!==void 0,b=w&&t.rows.some(z=>z.whole==="no")?i("Only what was measured whole","keep",{column:"whole",is:"equals",value:"yes"}):[],v=o.get(s.id),k=s.kind==="keep"&&v?.state==="done"?v.settled.column:void 0,x=a.kinds.get(s.kind)?.role==="statistic"?[]:c.filter(z=>z.name!==k&&!Z1.has(z.name)&&ex(t,z.name)),$=x.filter(z=>z.name!=="month"||!x.some(W=>W.name==="season")).flatMap(z=>i(`Keep some ${Q1(z.name)}…`,"keep",tx(t,z))),[M,I]=h,j=d[0],N=h.includes("month")?"month":M,C=m?h.length===1&&M==="year"&&d.length===0?i(`Bars of ${m}, year by year`,"bars",{x:"year",y:m,...w&&{faded:"whole"}}):h.length===1&&M&&d.length<=1?i(`Lines of ${m} along ${M}${j?`, a line a ${j}`:""}`,"lines",{x:M,y:m,...j&&{split:j}}):h.length===2&&N&&M&&I?i(`Heat map of ${m}: ${N} by ${N===M?I:M}`,"heatmap",{x:N,y:N===M?I:M,value:m}):[]:[],B=m&&r("year")?i(`Trend of ${m}`,"trend",{x:"year",y:m}):[],G=z=>c.some(W=>!z.includes(W.name)),S=l("season")?"season":void 0,P=m?[...l("year")&&G(["year"])?i(`Mean of ${m} by year`,"group",{by:"year",value:m,how:"mean"}):[],...l("hour")&&G(["hour",...S?[S]:[]])?i(`Mean of ${m} by hour${S?` and ${S}`:""}`,"group",{by:"hour",...S&&{and:S},value:m,how:"mean"}):[],...l("month")&&l("year")?i(`Mean of ${m} by month`,"group",{by:"month",value:m,how:"mean"}):[]]:[],q=s.kind==="season"?String(s.values.by??"month"):void 0,H=!m||!l("month")||!l("year")?[]:q==="month"?i("Take the years out too","season",{by:"year"}):q?[]:i("Take the season out","season",{by:"month"}),D=m&&g?[...i(`Correlation of ${m} and ${g}`,"correlation",{x:g,y:m}),...i(`Scatter: ${m} against ${g}`,"scatter",{x:g,y:m})]:[],Z=X1(t,e,n,s.id,a,o),ae=[...m?i(`Summary of ${m}`,"summary",{column:m}):[],...m?i(`The ten with the most ${m}`,"top",{by:m,count:10}):[],...m&&t.rows.length>=30?i(`Histogram of ${m}`,"histogram",{column:m}):[],...i("Show the table","show-table",{})];return{keeps:[...b,...$],rest:f?[...D,...H,...Z,...C,...B,...P,...ae]:[...Z,...C,...B,...P,...H,...D,...ae]}}const Hi=["paint","statistic","step"];function sx(t,e){if(J1.has(t.type))return[];const n=s=>Hi.includes(s)?Hi.indexOf(s):Hi.length;return[...e.kinds.values()].filter(s=>s.inputs[0]?.type===t.type&&s.role!=="dial").sort((s,a)=>n(s.role)-n(a.role)).map(s=>({label:s.title,kind:s.name,from:t.name,into:s.inputs[0]?.name??"",values:{}}))}function ax(t,e,n,s,a,o){return t.type==="table"?nx(e,t.name,n,s,a,o):t.type==="number"?{keeps:[],rest:[{label:`On the board: ${t.label}`,kind:"readout",from:t.name,into:"value",values:{}}]}:{keeps:[],rest:sx(t,a)}}function ox(t,e,n,s){const a=t.nodes.find(c=>c.id===e),o=a&&n.kinds.get(a.kind),i=s.get(e);if(!o||i?.state!=="done")return[];const r=[];let l=Y1;for(const c of o.outputs){if(!(c.name in i.outputs))continue;const{keeps:h,rest:d}=ax(c,i.outputs[c.name],t,a,n,s),u=d.slice(0,l);r.push(...h,...u),l-=u.length}return r}function Ep(t){const e=new Map,n=new Map;for(const{from:o,to:i}of t.wires)e.set(i.node,[...e.get(i.node)??[],o.node]),n.set(o.node,[...n.get(o.node)??[],i.node]);const s=new Map,a=(o,i)=>{const r=s.get(o);if(r!==void 0)return r;const l=(e.get(o)??[]).filter(h=>!i.has(h)),c=l.length===0?0:1+Math.max(...l.map(h=>a(h,new Set([...i,o]))));return s.set(o,c),c};for(const o of t.nodes)a(o.id,new Set);for(const o of t.nodes){const i=n.get(o.id)??[];(e.get(o.id)??[]).length===0&&i.length>0&&s.set(o.id,Math.max(0,Math.min(...i.map(r=>s.get(r)??0))-1))}return s}const xe={width:236,dial:176,header:30,row:26,foot:22},kd=t=>typeof t.editor=="object"&&t.editor.kind==="text"?t.editor.lines??1:1;function ln(t){const e=new Map,n=new Map,s=new Map,a=t?.role==="dial"?xe.dial:xe.width;let o=xe.header;for(const i of t?.outputs??[])e.set(i.name,{x:a,y:o+xe.row/2}),o+=xe.row;for(const i of t?.inputs??[])n.set(i.name,{x:0,y:o+xe.row/2}),s.set(i.name,kd(i)),o+=xe.row*kd(i);return{width:a,height:o+xe.foot,inputs:n,outputs:e,rows:s}}const $d=40,ix=80,rx=20,lx=2;function oo(t,e){const n=new Map(t.nodes.map(u=>[u.id,ln(e.kinds.get(u.kind))])),s=Ep(t),a=new Map(t.nodes.map((u,m)=>[u.id,m])),o=[...new Set(s.values())].sort((u,m)=>u-m),i=u=>t.nodes.filter(m=>s.get(m.id)===u).map(m=>m.id),r=new Map,l=(u,m)=>{const f=t.wires.flatMap(({from:p,to:g})=>{const[w,b]=m==="upstream"?[g,p]:[p,g];if(w.node!==u||!r.has(b.node))return[];const v=n.get(b.node)?.[m==="upstream"?"outputs":"inputs"].get(b.pin)?.y??0,k=n.get(u)?.[m==="upstream"?"inputs":"outputs"].get(w.pin)?.y??0;return[(r.get(b.node)??0)+v-k]});return f.length>0?f.reduce((p,g)=>p+g,0)/f.length:void 0},c=(u,m)=>{const f=u.map(g=>({id:g,wish:l(g,m)??r.get(g)}));f.sort((g,w)=>(g.wish??1/0)-(w.wish??1/0)||(a.get(g.id)??0)-(a.get(w.id)??0));let p=-1/0;for(const{id:g,wish:w}of f){const b=Math.max(w??p,p);r.set(g,Number.isFinite(b)?b:0),p=(r.get(g)??0)+(n.get(g)?.height??0)+rx}};for(const u of o)c(i(u),"upstream");for(let u=0;u<lx;u+=1){for(const m of[...o].reverse())c(i(m),"downstream");for(const m of o)c(i(m),"upstream")}const h=Math.min(...r.values()),d=u=>({...u,x:$d+(s.get(u.id)??0)*(xe.width+ix),y:Math.round((r.get(u.id)??0)-h+$d)});return{...t,nodes:t.nodes.map(d)}}function Co(t,e,n){const s=t.nodes.findIndex(a=>a.id===n);return{...t,nodes:s<0?[...t.nodes,e]:[...t.nodes.slice(0,s+1),e,...t.nodes.slice(s+1)]}}function io(t,e,n,s){return{...t,nodes:t.nodes.map(a=>{if(a.id!==e)return a;const{[n]:o,...i}=a.values;return{...a,values:s===void 0?i:{...i,[n]:s}}})}}function hx(t,e,n,s,a,o){const i=t.nodes.find(h=>h.id===n),r=i&&e.kinds.get(i.kind)?.inputs.find(h=>h.name===s);if(!i||!r)return null;const l=i.values[s]??a??r.initial??(r.type==="number"?0:r.type==="flag"?!1:""),c={id:sn(t,s.replace(/[^\w-]/g,"")||"dial"),kind:"dial",x:o.x,y:o.y,title:r.label||s,values:{value:l}};return{blueprint:yt(io(Co(t,c),n,s,void 0),{from:{node:c.id,pin:"value"},to:{node:n,pin:s}}),dial:c.id}}function cx(t,e){const n=new Set(e);return{nodes:t.nodes.filter(s=>!n.has(s.id)),wires:t.wires.filter(({from:s,to:a})=>!n.has(s.node)&&!n.has(a.node))}}function dx(t,e,n){const s=r=>e.kinds.get(t.nodes.find(l=>l.id===r)?.kind??""),a=r=>s(r.from.node)?.outputs.find(l=>l.name===r.from.pin)?.type,o=t.wires.filter(r=>r.to.node===n&&s(r.from.node)?.role!=="dial"),i=t.wires.flatMap(r=>{if(r.to.node===n)return[];if(r.from.node!==n)return[r];const l=s(r.to.node)?.inputs.find(d=>d.name===r.to.pin),c=l?o.filter(d=>{const u=a(d);return u!==void 0&&Lt(e,u,l.type)}):[],[h]=c;return h&&c.length===1?[{from:h.from,to:r.to}]:[]});return{nodes:t.nodes.filter(r=>r.id!==n),wires:i}}function ux(t,e,n,s,a){const o=f=>e.kinds.get(t.nodes.find(p=>p.id===f)?.kind??""),i=o(n.node),r=i?.outputs.find(f=>f.name===n.pin)?.type,l=e.kinds.get(s.kind);if(r===void 0||i?.role==="dial"||!l||l.role==="dial"||l.role==="note")return null;const[c]=l.inputs,h=a===void 0?c&&Lt(e,r,c.type)?c:void 0:l.inputs.find(f=>f.name===a);if(!h)return null;const d=l.role==="step"?l.outputs.find(f=>f.type===r):void 0,u=f=>{if(!d||f.from.node!==n.node||f.from.pin!==n.pin)return!1;const p=o(f.to.node)?.inputs.find(g=>g.name===f.to.pin);return p!==void 0&&Lt(e,d.type,p.type)},m=t.wires.map(f=>d&&u(f)?{from:{node:s.id,pin:d.name},to:f.to}:f);return{blueprint:{nodes:[...t.nodes,s],wires:[...m,{from:n,to:{node:s.id,pin:h.name}}]},readers:[...new Set(t.wires.filter(u).map(f=>f.to.node))]}}const mx=["hour","day","month","season","year"];function fx(t){const e=n=>mx.indexOf(n.name.toLowerCase());return t.filter(n=>e(n)>=0).sort((n,s)=>e(n)-e(s))}const px=3,gx=["January","February","March","April","May","June","July","August","September","October","November","December"],wx=["hour","day"],xs=t=>t.name.toLowerCase();function xd(t,e){const n=t[e.name];return typeof n!="number"||xs(e)==="year"?Le(n):xs(e)==="month"?gx[n-1]??Le(n):`${e.name} ${Le(n)}`}function yx(t,e){const n=fx(e),s=e.filter(i=>!n.includes(i)),a=n.filter(i=>xs(i)!=="season"||!n.some(r=>xs(r)==="month")),o=a.map((i,r)=>`${xd(t,i)}${wx.includes(xs(i))&&r<a.length-1?" of":""}`);return[...s.map(i=>xd(t,i)),...o].join(" ")}function bx(t,e){const n=new Set(t.rows);if(!e.rows.every(r=>n.has(r)))return;const s=new Set(e.rows),a=t.rows.filter(r=>!s.has(r));if(a.length===0||a.length>px)return{count:a.length};const o=t.columns.filter(r=>r.key),i=o.length>0?o:t.columns.slice(0,1);return{count:a.length,named:a.map(r=>yx(r,i))}}const vx=t=>t.length>1?`${t.slice(0,-1).join(", ")} and ${t.at(-1)}`:t[0]??"";function kx(t,e,n,s){const a=new Map(t.nodes.map(d=>[d.id,d])),o=a.get(s),i=o&&e.kinds.get(o.kind);if(i===void 0)return;const r=i.shows!==void 0?[i.shows]:i.inputs.filter(d=>d.type==="table").map(d=>d.name),l=t.wires.filter(d=>d.to.node===s&&r.includes(d.to.pin)).map(d=>d.from.node),c=new Set,h=[];for(let d=l.pop();d!==void 0;d=l.pop()){if(c.has(d))continue;c.add(d);const u=a.get(d),m=u&&e.kinds.get(u.kind);if(m===void 0)continue;const f=n.get(d);if(f?.state!=="done")continue;const p=m.inputs.filter(g=>g.type==="table");for(const g of p){const w=f.inputs[g.name];if(w!==void 0)for(const b of m.outputs.filter(v=>v.type==="table")){const v=f.outputs[b.name],k=v&&bx(w,v);if(!(k===void 0||k.count===0)){if(k.named===void 0)return;h.push(`${vx(k.named)} left out by ${u?.title??m.title}`)}}}for(const g of t.wires)g.to.node===d&&p.some(w=>w.name===g.to.pin)&&l.push(g.from.node)}return h.length>0?h.join("; "):void 0}function ts(t,e,n){const s=new Map(t.nodes.map(i=>[i.id,i])),a=i=>i.title??e.kinds.get(i.kind)?.title??i.kind,o=i=>e.kinds.get(i.kind)?.role;return t.nodes.filter(i=>o(i)==="paint"||o(i)==="note").map(i=>{const r=n.get(i.id),l=o(i)==="note"?{node:i.id,title:i.title??"",note:!0}:{node:i.id,title:a(i)};if(r===void 0||r.state==="unknown")return l;if(r.state==="done"){if(!r.painting)return l;const d=kx(t,e,n,i.id);return{...l,painting:r.painting,...d&&{leftOut:d}}}const c=r.was?.painting?{...l,was:r.was.painting}:l;if(r.state==="failed"||r.state==="missing")return{...c,problem:Wn(r,i.kind).said};if(r.state==="waiting"||r.fetching!==void 0)return{...c,waiting:!0};const h=s.get(r.by);return{...c,held:{node:r.by,title:h?a(h):r.by,kind:h?.kind??"",result:n.get(r.by)}}}).filter(i=>!i.note||i.painting!==void 0||i.was!==void 0)}class $x{constructor(e,n=Object.is,s=()=>""){this.same=n,this.said=s,this.present={state:e,said:""}}same;said;past=[];future=[];present;open=null;get now(){return this.present.state}get canUndo(){return this.past.length>0}get canRedo(){return this.future.length>0}get undoing(){return this.canUndo?this.present.said:""}get redoing(){return this.future.at(-1)?.said??""}push(e,n,s){if(this.joins(n)){const a=this.past[this.past.length-1];if(this.same(e,a.state)){this.present=a,this.past.pop(),this.open=null;return}this.present={state:e,said:s??this.said(a.state,e)};return}this.same(e,this.present.state)||(this.past.push(this.present),this.present={state:e,said:s??this.said(this.present.state,e)},this.future=[],this.open=n??null)}joins(e){return e!==void 0&&this.open===e}close(){this.open=null}undo(){const e=this.past.pop();return e!==void 0&&(this.future.push(this.present),this.present=e),this.open=null,this.present.state}redo(){const e=this.future.pop();return e!==void 0&&(this.past.push(this.present),this.present=e),this.open=null,this.present.state}}const qi=40,Ia=t=>[t.from.node,t.from.pin,t.to.node,t.to.pin].join("\0"),Ss=(t,e,n)=>{const s=t.nodes.find(a=>a.id===e);return s?n.title(s):e};function xx(t,e,n,s){const a=new Map(t.nodes.map(m=>[m.id,m])),o=t.nodes.filter(m=>!e.nodes.some(f=>f.id===m.id)),i=e.nodes.filter(m=>!a.has(m.id));if(o.length>0||i.length>0)return[o.length>0?s.takenOut(o.map(m=>n.title(m))):"",i.length>0?Ax(t,e,i,n,s):""].filter(m=>m!=="").join("; ");const r=e.nodes.map(m=>[a.get(m.id),m]),l=r.filter(([m,f])=>Op(m,f).length>0).map(([m,f])=>Tx(e,m,f,n,s));if(l.length>0)return l.join("; ");const c=Ox(t,e,n,s);if(c!=="")return c;const h=r.filter(([m,f])=>n.title(m)!==n.title(f));if(h.length>0)return h.map(([m,f])=>s.renamed(n.title(m),n.title(f))).join("; ");const d=r.filter(([m,f])=>m.x!==f.x||m.y!==f.y);if(d.length>0)return s.moved(d.map(([,m])=>n.title(m)));const u=Sx(t,e);return u.length>0?s.reordered(u.map(m=>n.title(m))):""}function Sx(t,e){const n=t.nodes.map(r=>r.id),s=e.nodes.map(r=>r.id),a=[],o=(r,l)=>a[r]?.[l]??0;for(let r=1;r<=n.length;r+=1){const l=[];a[r]=l;for(let c=1;c<=s.length;c+=1)l[c]=n[r-1]===s[c-1]?o(r-1,c-1)+1:Math.max(o(r-1,c),o(r,c-1))}const i=new Set;for(let r=n.length,l=s.length;r>0&&l>0;)n[r-1]===s[l-1]?(i.add(s[l-1]??""),r-=1,l-=1):o(r-1,l)>=o(r,l-1)?r-=1:l-=1;return e.nodes.filter(r=>!i.has(r.id))}function Op(t,e){return[...new Set([...Object.keys(e.values),...Object.keys(t.values)])].filter(s=>t.values[s]!==e.values[s])}function Tx(t,e,n,s,a){if(s.dial(n)){const{label:o,editor:i}=s.input(t,n,"value"),r=n.values.value;return r===void 0?a.cleared(o):a.set(o,Gs(i,r))}return a.written(s.title(n),Op(e,n).map(o=>Mx(s.input(t,n,o),n.values[o],a)))}function Mx({label:t,editor:e,listed:n},s,a){const o=s===void 0?"":Gs(e,s);if(o==="")return a.cleared(t);const i=o.split(`
`).filter(c=>c.trim()!=="").length;if(i>1)return a.lines(t,i);const r=o.lastIndexOf(" ",qi),l=o.length>qi?`${o.slice(0,r>0?r:qi)}…`:o;return n?l:a.value(t,l)}function Ax(t,e,n,s,a){const[o]=n;if(n.length>1||!o)return a.added(n.map(l=>s.title(l)));if(s.dial(o))return Ex(e,o,s,a);const i=e.wires.find(l=>l.to.node===o.id);if(i){const l=new Set(t.wires.filter(d=>d.from.node===i.from.node&&d.from.pin===i.from.pin).map(d=>`${d.to.node}\0${d.to.pin}`)),c=e.wires.some(d=>d.from.node===o.id&&l.has(`${d.to.node}\0${d.to.pin}`)),h=Ss(e,i.from.node,s);return c?a.putAfter(s.title(o),h):a.addedFrom(s.title(o),h)}const r=e.wires.find(l=>l.from.node===o.id);return r?a.addedInto(s.title(o),Ss(e,r.to.node,s)):a.added([s.title(o)])}function Ex(t,e,n,s){const{label:a}=n.input(t,e,"value"),[o,...i]=t.wires.filter(c=>c.from.node===e.id),r=o&&i.length===0?t.nodes.find(c=>c.id===o.to.node):void 0;return r!==void 0&&o!==void 0&&n.input(t,r,o.to.pin).label===a?s.dialled(a,n.title(r)):s.dialled(a)}function Ox(t,e,n,s){const a=new Set(t.wires.map(Ia)),o=new Set(e.wires.map(Ia)),i=e.wires.filter(c=>!a.has(Ia(c))),r=t.wires.filter(c=>!o.has(Ia(c))),[l]=i;return l&&i.length===1&&r.length<=1?s.wired(Ss(e,l.from.node,n),Ss(e,l.to.node,n)):i.length===0&&r.length>0?s.unwired(r.map(c=>Ss(e,c.to.node,n))):i.length+r.length>0?s.rewired(i.length+r.length):""}const Ix=({said:t,unit:e})=>e?`${t} ${e}`:t,Cx=t=>t!==void 0&&(t.painting!==void 0||t.was!==void 0||t.problem!==void 0||t.held!==void 0||t.waiting===!0);function Nx(t,e,n,s,a,o){const{report:i}=o,r=t.how==="undone"?i.undone(t.said):t.how==="redone"?i.redone(t.said):i.done(t.said),l=t.how==="undone"?"redo":"undo",c=new Map(e.map(v=>[v.node,v])),h=n.filter(v=>s.has(v.node)&&!v.note&&Cx(c.get(v.node))),d=new Map,u=h.flatMap(v=>{const k=v.painting?.figure;if(!k)return[];const x=c.get(v.node),T=(x?.painting??x?.was)?.figure;return T&&T.said!==k.said&&d.set(v.node,T.said),[i.figure(v.title,Ix(k),d.get(v.node))]}),m=h.filter(v=>v.painting&&!v.painting.figure).map(v=>v.title),f=h.filter(v=>!v.painting).map(v=>v.title),p=n.some(v=>v.waiting),g=[...u,m.length>0?i.redrawn(m):"",f.length>0?i.stopped(f):"",p?o.board.fetching:""].filter(Boolean),w=n.some(v=>s.has(v.node)),b=g.length>0?g.join(" "):a&&!w?i.nothing:"";return{edit:t.said,done:r,answers:b,back:l,changed:s,was:d}}const Sd=t=>t?.problem!==void 0||t?.held!==void 0;function jx(t,e,n){const s=new Map(t.map(o=>[o.node,o])),a=o=>o?.painting!==void 0||o?.was!==void 0;return{moved:e.some(o=>!o.note&&o.painting!==void 0&&n.has(o.node)&&a(s.get(o.node))),trouble:e.some(o=>Sd(o)&&!Sd(s.get(o.node)))}}const Td={title:"",slug:"",about:"",text:""};function Lx(){const t=new Map;return{get:e=>t.get(e)??null,set:(e,n)=>n?t.set(e,n):t.delete(e)}}const zi=t=>t,Px=t=>t,Md="yours-",ns="\0handed",Ad=t=>[t.from.node,t.from.pin,t.to.node,t.to.pin].join("\0");class Ip{constructor(e,n,s={positions:!0},a=Rt,o=()=>{}){this.setting=e,this.drawn=n,this.kept=s,this.phrases=a,this.pictured=o,this.yours=[...e.yours?.get()??[]],this.drafts=e.drafts??Lx();const{text:i,name:r}=e.start??{},l=i!==void 0&&r?.trim()?this.takenIn(r.trim(),i):void 0,c=l?void 0:i;this.example=l??e.start?.example??e.examples[0]??Td,this.visiting=this.visit(this.example,c??e.own.get(this.example),!!c),this.begun=this.unpictured(this.example),this.said=e.start?.said??(l?a.yours.takenIn(l.title):c?a.fromALink:this.draft?a.draftKept:this.canReset?a.kept:""),this.still=this.example===e.examples[0]&&!this.own?e.stillBoard:void 0,this.stopListening=e.files.listen(()=>this.schedule()),l&&e.opened?.(l)}setting;drawn;kept;phrases;pictured;example;evaluation=new Map;runs=new Map;still;ran=!1;said;times=0;last=null;reported=null;visiting;visits=new Map;drafts;yours;begun=null;feeding=new Set;judging=null;scheduled=!1;stopped=!1;awake=!1;stopListening;get original(){return this.visiting.original}get history(){return this.visiting.history}get now(){return this.history.now}get own(){return this.isYours(this.example)||this.whoseIn(this.visiting)!=="page"}get canReset(){return this.own&&!this.isYours(this.example)}get examples(){return[...this.setting.examples,...this.yours]}isYours(e){return this.yours.includes(e)}sources(){return[...this.setting.kit.kinds.values()].filter(e=>e.role==="source"&&this.offers(e))}get notice(){return this.said}get tellings(){return this.times}get canUndo(){return this.history.canUndo}get canRedo(){return this.history.canRedo}get undoing(){return this.history.undoing}get redoing(){return this.history.redoing}get whose(){if(this.isYours(this.example))return{is:"yours",...this.phrases.whose.begun};const e=this.whoseIn(this.visiting);return{is:e,...this.phrases.whose[e]}}mine(e){if(this.isYours(e))return!0;const n=this.visits.get(e);if(n)return this.whoseIn(n)==="yours";const s=this.setting.own.get(e);return s!==null&&this.seenOf(this.laidOut(s))!==this.seenOf(this.laidOut(e.text))}open(e){const n=this.opening(e);return n&&this.told("example"),n}opening(e){if(e===this.example)return!1;this.history.close(),this.example=e;const n=this.visits.get(e);return this.visiting=n??this.visit(e,this.setting.own.get(e)),this.begun=this.unpictured(e),this.still=void 0,this.evaluation=new Map,this.runs.clear(),this.last=null,this.judging=null,this.feeding.clear(),this.say(this.draft?this.phrases.draftKept:n&&this.canUndo?this.phrases.resumed(this.canReset):this.canReset?this.phrases.kept:this.phrases.opened(e.title)),this.drawn(),this.setting.opened?.(e),this.wake(),!0}get draft(){return this.drafts.get(this.example)}keep(e){if(!e){const n=this.draft!==null;this.drafts.set(this.example,null),n&&this.said===this.phrases.draftKept&&this.tell("");return}this.drafts.set(this.example,e),this.tell(this.phrases.draftKept)}ask(e){const n=this.history.now;this.history.push(this.laidOut(e),void 0,this.phrases.edit.byAnAgent),this.history.now===n?this.tell(this.phrases.byAnAgentTheSame):(this.last={said:this.history.undoing,how:"done",before:this.evaluation},this.judging=null,this.say(this.phrases.byAnAgent),this.changed()),this.wake()}tell(e){this.say(e),this.drawn()}stopSaying(e){this.said===e&&(this.said="")}say(e){this.said=e,e&&(this.times+=1)}wake(){this.awake=!0,this.schedule()}stop(){this.stopped=!0,this.stopListening()}begin(e){const{kit:n}=this.setting,s=n.kinds.get(e)?.title??e,a={id:e,kind:e,x:0,y:0,values:{}},o=this.added(s,this.phrases.yours.about(s),Oa({nodes:[a],wires:[]},n,{positions:!1}));return this.opening(o),this.tell(this.phrases.yours.begun(o.title)),o}takenIn(e,n){const s=this.seenOf(this.laidOut(n)),a=r=>r===e||r.startsWith(`${e} `)&&/^\d+$/.test(r.slice(e.length+1)),o=this.yours.find(r=>a(r.title)&&this.seenOf(this.laidOut(this.setting.own.get(r)??r.text))===s);if(o)return o;const i=this.added(e,this.phrases.yours.linked,n);return this.setting.own.set(i,n),i}added(e,n,s){this.refreshed();const a=_s(e,new Set(this.examples.map(r=>r.title))," ");let o=1;for(;this.yours.some(r=>r.slug===`${Md}${o}`);)o+=1;const i={title:a,slug:`${Md}${o}`,about:n,text:s};return this.setting.own.set(i,null),this.drafts.set(i,null),this.yours.push(i),this.keepYours(),i}refreshed(){const e=this.setting.yours?.get();e&&this.yours.splice(0,this.yours.length,...e)}rename(e,n){this.refreshed();const s=n.trim(),a=this.yours.find(o=>o===e);!a||!s||s===a.title||(a.title=s,this.keepYours(),this.drawn())}throwAway(e){this.refreshed(),this.isYours(e)&&(e===this.example&&this.opening(this.setting.examples[0]??Td),this.yours.splice(this.yours.indexOf(e),1),this.visits.delete(e),this.setting.own.set(e,null),this.drafts.set(e,null),this.keepYours(),this.tell(this.phrases.yours.thrownAway(e.title)),this.drawn())}keepYours(){this.setting.yours?.set([...this.yours])}unpictured(e){const{nodes:n}=this.history.now;if(n.length!==1||!this.isYours(e)||this.setting.own.get(e)!==null)return null;const s=n[0];return this.setting.kit.kinds.get(s.kind)?.role==="source"?{example:e,source:s.id}:null}picture(){const e=this.begun,n=e&&this.evaluation.get(e.source);if(!e||e.picture===void 0&&n?.state==="waiting"||(this.begun=null,e.example!==this.example))return null;if(e.picture!==void 0)return e.picture;const s=!this.history.canUndo&&n?.state==="done"?this.painting(e.source):null;if(!s)return null;const a=oo(s.blueprint,this.setting.kit);return this.visiting={original:a,history:this.historyOf(a)},this.visits.set(this.example,this.visiting),this.begun={...e,picture:s.put.added},this.changed(),null}painting(e){const{kit:n}=this.setting;for(const s of this.nextFor(e).filter(a=>n.kinds.get(a.kind)?.role==="paint")){const a={id:sn(this.history.now,s.kind),kind:s.kind,x:0,y:0,values:s.values},o=[{from:{node:e,pin:s.from},into:s.into},...s.also?[s.also]:[]],i=o.map(l=>this.lastGiven(l.from));if(this.ranAlone(a,o,i)?.state!=="done")continue;const r=this.putting(a,o[0].from,s.into,zi,s.also);if(r)return r}return null}laidOut(e){const{blueprint:n,placed:s}=qn(e,this.setting.kit);return s?n:oo(n,this.setting.kit)}edit(e,n){this.step(e,void 0,n)}step(e,n,s,a=!1){const o=this.history.now,i=this.history.joins(n);if(this.history.push(e,n,s),this.history.now===o)return this.drawn();const r=i&&!this.history.joins(n);this.last=r?null:{said:this.history.undoing,how:"done",before:i&&this.last?this.last.before:this.evaluation},this.judging=r?null:i&&this.judging?this.judging:{moved:a,troubled:!1},this.say(""),this.changed(),this.stepsTold(o,this.history.now)}stepsTold(e,n){const{kit:s}=this.setting,a=r=>new Set(r.nodes.filter(l=>!["dial","note"].includes(s.kinds.get(l.kind)?.role??"")).map(l=>l.id)),o=a(e),i=a(n);for(const r of i)o.has(r)||(this.feeding.add(r),this.told("step-added"));for(const r of o)i.has(r)||this.told("step-removed")}told(e){this.setting.told?.(e)}undo(){if(!this.history.canUndo)return;const e=this.history.undoing;this.history.undo(),this.last={said:e,how:"undone",before:this.evaluation},this.judging=null,this.say(this.phrases.undone(e)),this.changed(),this.told("undo")}redo(){if(!this.history.canRedo)return;const e=this.history.redoing;this.history.redo(),this.last={said:e,how:"redone",before:this.evaluation},this.judging=null,this.say(this.phrases.redone(e)),this.changed()}reset(){if(this.isYours(this.example))return;const e=this.history.now;this.history.push(this.original,void 0,this.phrases.edit.reset);const n=this.history.now!==e;n&&(this.last={said:this.history.undoing,how:"done",before:this.evaluation}),this.judging=null,this.say(this.phrases.backToThePage),this.changed(),n&&this.told("reset")}write(e,n,s,a){const o=this.history.now,i=`${e}\0${n}`,r=this.writtenAs(e,n);if(o.nodes.find(l=>l.id===e)?.values[n]!==s){const l=io(o,e,n,s),c=this.refitted(l,e,n);this.step(c?.blueprint??l,i,void 0,r==="dial"),c&&this.tell(c.said)}a&&(this.history.joins(i)&&this.told(r),this.history.close())}writtenAs(e,n){const s=this.setting.kit.kinds.get(this.history.now.nodes.find(o=>o.id===e)?.kind??"");if(s?.role==="dial")return"dial";const a=s?.inputs.find(o=>o.name===n)?.editor;return typeof a=="object"&&a.kind==="text"&&a.pasted===!0?"own":"choice"}add(e,n,s,a){const o={id:sn(this.history.now,e),kind:e,x:n.x,y:n.y,values:{}},i=Co(this.history.now,o,a);return this.edit(s?yt(i,{from:s.from,to:{node:o.id,pin:s.pin}}):i),o.id}follow(e,n,s=zi){const a={id:sn(this.history.now,n.kind),kind:n.kind,x:0,y:0,values:n.values};return this.put(a,{node:e,pin:n.from},n.into,s,n.also)}putAfter(e,n,s=zi,a){const o=this.history.now,i={id:sn(o,n),kind:n,x:0,y:0,values:{}},r=this.setting.kit.kinds.get(o.nodes.find(l=>l.id===e)?.kind??"")?.outputs??[];for(const{name:l}of r.filter(c=>a===void 0||c.name===a)){const c=this.put(i,{node:e,pin:l},void 0,s);if(c)return c}return null}takeOut(e){const n=this.history.now,{kit:s}=this.setting,a=new Set(e),o=d=>{const u=n.wires.filter(m=>m.from.node===d);return u.length>0&&u.every(m=>a.has(m.to.node))},i=n.nodes.filter(d=>!a.has(d.id)&&s.kinds.get(d.kind)?.role==="dial"&&o(d.id)).map(d=>d.id),r=cx(e.reduce((d,u)=>dx(d,s,u),n),i),l=new Set(n.wires.map(Ad)),c=r.wires.filter(d=>!l.has(Ad(d)));return this.edit(r),{joined:[...new Set(c.map(d=>d.from.node))].map(d=>({from:d,readers:[...new Set(c.filter(u=>u.from.node===d).map(u=>u.to.node))]})),dials:i}}followable(e){const n=this.setting.kit.kinds.get(this.history.now.nodes.find(s=>s.id===e)?.kind??"");return n!==void 0&&n.role!=="dial"&&n.outputs.length>0}promote(e,n,s){const a=this.evaluation.get(e),o=hx(this.history.now,this.setting.kit,e,n,a?.state==="done"?a.settled[n]:void 0,s);return o&&this.edit(o.blueprint),o?.dial??null}text(){return Oa(this.history.now,this.setting.kit,{positions:!1,names:"all"})}rewrite(e,n=Px){const s=qn(e,this.setting.kit),a=new Map(this.history.now.nodes.map(c=>[c.id,c])),o=s.blueprint.nodes.map(c=>{const h=a.get(c.id);return!h||s.standing.has(c.id)?c:{...c,x:h.x,y:h.y}}),i=o.filter(c=>!a.has(c.id)).map(c=>c.id),r=i.filter(c=>!s.standing.has(c)),l={...s.blueprint,nodes:o};return r.length===0?this.edit(l):this.edit(r.length===o.length?oo(l,this.setting.kit):n(l,r)),i}link(){return this.setting.linkTo(this.example,this.keptOf(this.history.now))}dials(){return wd(this.history.now,this.setting.kit,this.setting.files.read,this.evaluation)}get report(){const{last:e,evaluation:n}=this;if(!e)return null;if(this.reported?.last===e&&this.reported.evaluation===n)return this.reported.report;const{kit:s}=this.setting,a=this.history.now,o=[...n].some(([r,l])=>l!==e.before.get(r)),i=Nx(e,ts(a,s,e.before),ts(a,s,n),pd(e.before,n),o,this.phrases);return this.reported={last:e,evaluation:n,report:i},i}cards(){return ts(this.history.now,this.setting.kit,this.evaluation)}editorsOf(e){const{kit:n,files:s}=this.setting,a=(n.kinds.get(e.kind)?.inputs??[]).filter(o=>n.types.get(o.type)?.writable===!0);return new Map(a.map(o=>[o.name,Oo(e,o,n,s.read,this.evaluation)]))}nextFor(e){const{kit:n}=this.setting;return ox(this.history.now,e,n,this.evaluation).filter(s=>this.offers(n.kinds.get(s.kind)))}offers(e){return e!==void 0&&(e.flag===void 0||this.setting.isOn?.(e.flag)===!0)}put(e,n,s,a,o){const i=this.putting(e,n,s,a,o);return i&&this.edit(i.blueprint),i?.put??null}putting(e,n,s,a,o){const i=this.history.now,r=ux(i,this.setting.kit,n,e,s),l=r?.blueprint.wires.find(p=>p.to.node===e.id)?.to.pin;if(!r||l===void 0)return null;const c=[{from:n,into:l},...o?[{from:o.from,into:o.into}]:[]],h=r.blueprint.wires.find(p=>p.from.node===e.id)?.from.pin,d=r.readers.length>0&&h!==void 0&&this.changesNothing(e,c,h),u=d?r.readers:[],m=d?r.blueprint:yt(Co(i,e),{from:n,to:{node:e.id,pin:l}}),f=o?yt(m,{from:o.from,to:{node:e.id,pin:o.into}}):m;return{blueprint:a(f,{id:e.id,feeds:c.map(p=>p.from),into:l,readers:u}),put:{added:e.id,readers:u,asBefore:d?[]:r.readers}}}changesNothing(e,n,s){const a=n.map(r=>this.lastGiven(r.from)),o=a.includes(void 0)?void 0:this.ranAlone(e,n,a),i=this.asTable(n[0].from);return o?.state==="done"&&i!==void 0&&Tp(i(a[0]),i(o.outputs[s]))}asTable(e){const n=this.typeOf(e),s=n==="table"?a=>a:this.setting.kit.types.get(n??"")?.becomes?.table;return s&&(a=>s(a))}lastGiven(e){const n=this.evaluation.get(e.node);return(n?.state==="done"?n:n?.state==="unknown"?void 0:n?.was)?.outputs[e.pin]}typeOf(e){const{kit:n}=this.setting;return n.kinds.get(this.history.now.nodes.find(s=>s.id===e.node)?.kind??"")?.outputs.find(s=>s.name===e.pin)?.type}ranAlone(e,n,s){const{kit:a,files:o}=this.setting,i=n.map((c,h)=>({name:String(h),label:"",type:this.typeOf(c.from)??""})),r={name:ns,title:"",role:"source",shelf:"",summary:"",inputs:[],outputs:i,run:()=>({outputs:Object.fromEntries(s.map((c,h)=>[String(h),c]))})},l={nodes:[{id:ns,kind:ns,x:0,y:0,values:{}},e],wires:n.map((c,h)=>({from:{node:ns,pin:String(h)},to:{node:e.id,pin:c.into}}))};return Io(l,{kinds:new Map(a.kinds).set(ns,r),types:a.types},{read:o.read}).get(e.id)}refitted(e,n,s){const{kit:a}=this.setting,o=e.nodes.find(f=>f.id===n),i=o&&a.kinds.get(o.kind);if(!o||!i?.refit)return null;const r=e.wires.filter(f=>f.to.node===n),l=Object.fromEntries(Object.entries(o.values).filter(([f])=>!r.some(p=>p.to.pin===f))),c=this.evaluation.get(n),h=i.refit(s,l,c?.state==="done"||c?.state==="failed"?c.inputs:{});if(!h)return null;const d=f=>f.title??a.kinds.get(f.kind)?.title??f.kind;let u=e;const m=[];for(const[f,p]of Object.entries(h.values)){const g=r.find(x=>x.to.pin===f);if(!g){u=io(u,n,f,p);continue}const w=e.nodes.find(x=>x.id===g.from.node),b=w!==void 0&&a.kinds.get(w.kind)?.role==="dial",v=e.wires.every(x=>x.from.node!==g.from.node||x.to.node===n&&x.to.pin===f);if(!w||!b||!v)return{blueprint:e,said:this.phrases.leftAsking(d(o),w?d(w):g.from.node,b)};const k=p??i.inputs.find(x=>x.name===f)?.initial;u=io(u,w.id,"value",k),m.push(this.phrases.dialSet(d(w),k===void 0?"":String(k)))}return{blueprint:u,said:this.phrases.refit(h.was,h.now,m)}}visit(e,n,s=!1){const a=this.laidOut(e.text),o=n?this.laidOut(n):a,i={original:a,history:this.historyOf(o),...s&&n&&{linked:o}};return this.visits.set(e,i),i}historyOf(e){return new $x(e,(n,s)=>this.same(n,s),(n,s)=>xx(n,s,this.naming,this.phrases.edit))}whoseIn({original:e,history:n,linked:s}){const a=this.seenOf(n.now);return a===this.seenOf(e)?"page":s&&a===this.seenOf(s)?"link":"yours"}keptOf(e){return Oa(e,this.setting.kit,{positions:this.kept.positions,names:"kept"})}seenOf(e){return Oa(e,this.setting.kit,{positions:this.kept.positions})}naming={title:e=>e.title??this.setting.kit.kinds.get(e.kind)?.title??e.kind,dial:e=>this.setting.kit.kinds.get(e.kind)?.role==="dial",input:(e,n,s)=>{const{kit:a,files:o}=this.setting;if(this.naming.dial(n)){const c=wd(e,a,o.read,this.evaluation).find(h=>h.node===n.id);return{label:c?.label??this.naming.title(n),editor:c?.editor??{kind:"text"}}}const i=a.kinds.get(n.kind)?.inputs.find(c=>c.name===s);if(!i)return{label:s,editor:{kind:"text"}};const r=typeof i.editor=="function"?void 0:i.editor?.kind,l=Oo(n,i,a,o.read,this.evaluation);return{label:i.label,editor:l,listed:l.kind==="choice"&&r!=="column"&&r!=="values"}}};same(e,n){return G1(e,n)&&this.kept.beside?.(e)===this.kept.beside?.(n)}changed(){this.setting.own.set(this.example,this.own?this.keptOf(this.history.now):null),this.drawn(),this.schedule()}heard(){if(!this.setting.told)return;const{kit:e}=this.setting,n=this.history.now;for(const r of this.feeding)this.evaluation.get(r)?.state==="done"&&Vf(n,e,r)&&(this.feeding.delete(r),this.told("step-feeds-answer"));const{judging:s,last:a}=this;if(!s||!a||s.moved&&s.troubled)return;const{moved:o,trouble:i}=jx(ts(n,e,a.before),ts(n,e,this.evaluation),pd(a.before,this.evaluation));o&&!s.moved&&(s.moved=!0,this.told("answer-moved")),i&&!s.troubled&&(s.troubled=!0,this.told("trouble"))}schedule(){this.scheduled||this.stopped||!this.awake||(this.scheduled=!0,setTimeout(()=>{if(this.scheduled=!1,this.stopped)return;const e=this.evaluation;this.evaluation=Io(this.history.now,this.setting.kit,{read:this.setting.files.read},e);for(const[s,a]of this.evaluation)a.state==="done"&&a!==e.get(s)&&this.runs.set(s,(this.runs.get(s)??0)+1);this.ran||=[...this.evaluation.values()].every(s=>s.state!=="waiting"),this.heard();const n=this.picture();this.drawn(),n!==null&&this.pictured(n)},0))}}class Cp{open=null;get kind(){return this.open?.kind??null}toggle(e,n,s=()=>{}){const a=this.open;if(a?.close(),a?.kind===e)return;let o=!0;const i={kind:e,close:()=>{}};i.close=n(()=>{o&&(o=!1,s(!1),this.open=null)}),this.open=i,s(!0)}close(){return this.open?(this.open.close(),this.open=null,!0):!1}}function Fx(t,e,n){const s=new Set,a=[e];for(let o=a.pop();o!==void 0;o=a.pop()){if(o===n)return!0;if(!s.has(o)){s.add(o);for(const i of t.wires)i.to.node===o&&a.push(i.from.node)}}return!1}function Ys(t,e,n){if(n.from.node===n.to.node)return"a node cannot feed itself";const s=c=>t.nodes.find(h=>h.id===c),a=c=>e.kinds.get(s(c)?.kind??""),o=c=>s(c)?.title??a(c)?.title??c;if(a(n.to.node)?.role==="dial")return"a dial is turned by hand, and takes no wire";const i=a(n.from.node)?.outputs.find(c=>c.name===n.from.pin),r=a(n.to.node)?.inputs.find(c=>c.name===n.to.pin);if(!i||!r)return"there is no such pin";const l=c=>e.types.get(c)?.label??c;return Lt(e,i.type,r.type)?Fx(t,n.from.node,n.to.node)?`that would make a circle: ${o(n.from.node)} needs ${o(n.to.node)} already`:null:`${l(i.type)} cannot go into ${r.label||r.name}, which takes ${l(r.type)}`}function Gi(t,e,n,s){const a=g=>t.nodes.find(w=>w.id===g),o=g=>e.kinds.get(a(g)?.kind??""),i=g=>({wires:[],plain:null,refused:g});for(const g of[n,s])if(!o(g.node))return i(`there is no kind of node called ${a(g.node)?.kind??g.node}`);const r=n.pin===void 0?(o(n.node)?.outputs??[]).map(g=>g.name):[n.pin],l=s.pin===void 0?(o(s.node)?.inputs??[]).map(g=>g.name):[s.pin];if(r.length===0)return i(`${o(n.node)?.title} gives nothing to run a conduit from`);if(l.length===0)return i(`${o(s.node)?.title} takes nothing`);const c=r.flatMap(g=>l.map(w=>({from:{node:n.node,pin:g},to:{node:s.node,pin:w}}))),h=c.map(g=>Ys(t,e,g)),d=g=>t.wires.find(w=>w.to.node===g.to.node&&w.to.pin===g.to.pin),u=g=>d(g)?.from.node===g.from.node&&d(g)?.from.pin===g.from.pin,m=c.filter((g,w)=>h[w]===null),f=m.filter(g=>!u(g));if(f.length===0)return i(m.length>0?"it feeds it there already":h[0]??"nothing fits");const p=f.filter(g=>!d(g));return{wires:f,plain:f.length===1?f[0]??null:p.length===1?p[0]??null:null,refused:null}}function Bx(t,e,n){const[s]=n;if(!s)return{asked:"",choices:[]};const a=m=>t.nodes.find(f=>f.id===m),o=m=>e.kinds.get(a(m)?.kind??""),i=m=>a(m)?.title??o(m)?.title??a(m)?.kind??m,r=m=>o(m.from.node)?.outputs.find(f=>f.name===m.from.pin),l=m=>r(m)?.label||m.from.pin,c=m=>o(m.to.node)?.inputs.find(f=>f.name===m.to.pin)?.label||m.to.pin,h={outs:new Set(n.map(m=>m.from.pin)).size>1,ins:new Set(n.map(m=>m.to.pin)).size>1},[d,u]=[i(s.from.node),i(s.to.node)];return{asked:h.outs?`What of ${d} feeds ${h.ins?"which input":c(s)} of ${u}?`:`Which input of ${u} does ${d} feed?`,choices:n.map(m=>{const f=t.wires.find(g=>g.to.node===m.to.node&&g.to.pin===m.to.pin),p=e.types.get(r(m)?.type??"")?.colour;return{label:h.outs&&h.ins?`${l(m)} → ${c(m)}`:h.outs?l(m):c(m),said:f?`in place of ${i(f.from.node)}`:"nothing feeds it yet",...p!==void 0&&{colour:p}}})}}const ie={name:100,tab:50,out:44,seam:3,pad:32,port:17,line:12,said:15,between:16,channel:38,lane:10,curve:7};function Rx(t,e){const[n]=t;if(!n)return 0;if(e<n.top-ie.between/2)return-1;const s=t.findIndex(a=>e<a.top+a.height+ie.between/2);return s<0?t.length:s}const Cn=t=>Math.round(t*10)/10,Ca=({x:t,y:e})=>`${Cn(t)} ${Cn(e)}`,Ed=(t,e)=>Cn(t.x)===Cn(e.x)&&Cn(t.y)===Cn(e.y),Xr=(t,e)=>Math.hypot(e.x-t.x,e.y-t.y),Od=(t,e,n)=>{const s=Xr(t,e)||1;return{x:t.x+(e.x-t.x)*n/s,y:t.y+(e.y-t.y)*n/s}},Dx=(t,e,n)=>Math.abs((e.x-t.x)*(n.y-e.y)-(e.y-t.y)*(n.x-e.x))>1e-6;function Id(t,e){const n=t.filter((c,h)=>h===0||!Ed(c,t[h-1])),s=n.filter((c,h)=>h===0||h===n.length-1||Dx(n[h-1],c,n[h+1])),[a,...o]=s;if(!a||o.length===0)return"";const i=[`M${Ca(a)}`];let r=a;const l=c=>{Ed(r,c)||i.push(`L${Ca(c)}`),r=c};return o.forEach((c,h)=>{const d=s[h],u=o[h+1];if(!u)return l(c);const m=Math.min(e,Xr(d,c)/2,Xr(c,u)/2);l(Od(c,d,m)),r=Od(c,u,m),i.push(`Q${Ca(c)} ${Ca(r)}`)}),i.join(" ")}function Wx(t,e){return t.split(`
`).flatMap(n=>n.split(" ").reduce((s,a)=>{const o=s.at(-1);return o!==void 0&&`${o} ${a}`.length<=e?s[s.length-1]=`${o} ${a}`:s.push(a),s},[]))}const Cd={source:"SRC",step:"STEP",statistic:"STAT",paint:"VIEW",dial:"DIAL",note:"NOTE"},Hx=5,qx=/[−-]?\d+(?:\.\d+)?/;function zx(t,e,n){const s=e.kinds.get(t.kind);if(n?.state==="unknown"||!s)return"???";if(n?.state==="failed")return"ERR";if(n?.state==="missing")return"---";if(n?.state!=="done")return"···";if(s.role==="dial"){const o=t.values.value,i=typeof o=="boolean"?o?"yes":"no":String(o??"");return i!==""&&i.length<=Hx?i:Cd.dial}const a=s.outputs.flatMap(o=>o.name in n.outputs?[e.types.get(o.type)?.describe(n.outputs[o.name])??""]:[]);for(const o of[...a,n.said]){const i=qx.exec(o)?.[0];if(i)return i}return Cd[s.role]}const Na={room:16,lines:4},Gx=t=>{const e=Wx(t.trim(),Na.room).filter(n=>n!=="");return e.length>Na.lines?[...e.slice(0,Na.lines-1),`${e[Na.lines-1]}…`]:e};function _x(t,e,n,s,a){const o=n.kinds.get(t.kind),i=s.get(t.id),r=b=>n.types.get(b??"")?.colour??"--dim",l=b=>{const v=e.nodes.find(k=>k.id===b?.from.node);return r(n.kinds.get(v?.kind??"")?.outputs.find(k=>k.name===b?.from.pin)?.type)},c=new Map(e.wires.filter(b=>b.to.node===t.id).map(b=>[b.to.pin,b])),h=[...new Set(e.wires.filter(b=>b.from.node===t.id).map(b=>b.from.pin))],d=zx(t,n,i);if(!o)return{ins:[...c].map(([b,v])=>({pin:b,said:b,colour:l(v)})),outs:h.map(b=>({pin:b,said:d,colour:"--dim",figure:!0})),rows:[]};const u=o.inputs.filter(b=>c.has(b.name)).map(b=>({pin:b.name,said:b.label||b.name,colour:l(c.get(b.name))})),[m]=o.outputs,f=o.outputs.filter(b=>h.includes(b.name)).map(b=>({pin:b.name,said:b.label||b.name,colour:r(b.type)})),p=m?o.outputs.length>1&&f.length>0?f:[{pin:m.name,said:d,colour:r(m.type),figure:!0}]:[],g=i?.state==="done"?i.settled:{},w=(o.role==="dial"?[]:o.inputs).flatMap(b=>{if(c.has(b.name))return[];const[v,k,x]=[{pin:b.name,label:b.label||b.name},t.values[b.name],g[b.name]];return o.role==="note"?Gx(String(k??"")).map(T=>({pin:b.name,label:"",value:T,how:"written"})):k!==void 0?[{...v,value:Gs(Oo(t,b,n,a,s),k),how:"written"}]:x!==void 0?[{...v,value:String(x),how:"settled"}]:b.initial===void 0&&!b.optional?[{...v,value:"—",how:"missing"}]:[]});return{ins:u,outs:p,rows:w}}const Ux=({points:t})=>t.reduce((e,n,s)=>e+(s>0?Math.abs(n.x-(t[s-1]?.x??0))+Math.abs(n.y-(t[s-1]?.y??0)):0),0);function Yx(t){const e=new Map(t.modules.map(a=>[a.id,a])),n=new Map,s=(a,o)=>{const i=n.get(a);if(i!==void 0)return i;const r=e.get(a),l=t.conduits.filter(({wire:d})=>d.to.node===a&&!o.has(d.from.node)),c=l.length>0?Math.max(...l.map(d=>s(d.wire.from.node,new Set([...o,a]))+Ux(d))):r?.x??0,h=Math.round(c+(r?.width??0));return n.set(a,h),h};return new Map(t.conduits.map(({wire:a})=>[a,s(a.from.node,new Set)]))}const Jx=2,ja=12,Nd=t=>t.length>0?t.reduce((e,n)=>e+n,0)/t.length:void 0,jd=t=>`${t.from.node}\0${t.from.pin}`;function Np(t,e=new Map,n=new Map){const s=Ep(t),a=new Map(t.nodes.map((E,F)=>[E.id,F])),o=t.wires.filter(E=>a.has(E.from.node)&&a.has(E.to.node)),i=E=>s.get(E)??0,r=E=>i(E.to.node)>i(E.from.node),l=new Map,c=new Map,h=new Map,d=(E,F)=>{c.get(F)?.includes(E)||(c.set(F,[...c.get(F)??[],E]),h.set(E,[...h.get(E)??[],F]))};for(const E of o){const F=jd(E),U=l.get(F)??{key:F,node:E.from.node,wires:[],passes:new Map};if(l.set(F,U),U.wires.push(E),!r(E))continue;let he=E.from.node;for(let J=i(E.from.node)+1;J<i(E.to.node);J+=1){const ne=U.passes.get(J)??`\0${F}\0${J}`;U.passes.has(J)||(U.passes.set(J,ne),s.set(ne,J),a.set(ne,a.size)),d(he,ne),he=ne}d(he,E.to.node)}const u=[...new Set([...a.keys()].map(i))].sort((E,F)=>E-F),m=E=>[...a.keys()].filter(F=>i(F)===E),f=new Map,p=(E,F)=>{const U=new Set;for(const ne of m(E)){let re=n.get(ne);if(re!==void 0){for(;U.has(re);)re+=1;f.set(ne,re),U.add(re)}}const he=m(E).filter(ne=>!n.has(ne)).map(ne=>({id:ne,wish:Nd((F.get(ne)??[]).flatMap(re=>f.has(re)?[f.get(re)]:[]))??f.get(ne)}));he.sort((ne,re)=>(ne.wish??1/0)-(re.wish??1/0)||(a.get(ne.id)??0)-(a.get(re.id)??0));let J=0;for(const{id:ne,wish:re}of he){let ce=Math.max(re===void 0?J:Math.ceil(re-.5),J);for(;U.has(ce);)ce+=1;f.set(ne,ce),J=ce+1}};for(const E of u)p(E,c);for(let E=0;E<Jx;E+=1){for(const F of[...u].reverse())p(F,h);for(const F of u)p(F,c)}const g=[...new Set(f.values())].sort((E,F)=>E-F),w=E=>g.indexOf(f.get(E)??0),b=E=>e.get(E)??{ins:[...new Set(o.filter(F=>F.to.node===E).map(F=>F.to.pin))],outs:[...new Set(o.filter(F=>F.from.node===E).map(F=>F.from.pin))],rows:0},v=(E,F)=>E.length<=1?ie.pad/2:(ie.pad-ie.port)/2+Math.max(0,E.indexOf(F))*ie.port,k=({ins:E,outs:F,rows:U})=>{const he=Math.max(E.length,F.length);return Math.max(ie.pad+U*ie.line+ie.said,he>2?ie.pad-ie.port+(he-1)*ie.port:0)},x=g.map((E,F)=>Math.max(ie.pad,...t.nodes.filter(U=>w(U.id)===F).map(U=>k(b(U.id))))+ie.between),T=x.map((E,F)=>x.slice(0,F).reduce((U,he)=>U+he,0)),$=E=>T[w(E)]??0,M=E=>$(E)+ie.pad/2,I=new Map;for(const E of l.values())I.set(E.key,$(E.node)+v(b(E.node).outs,E.wires[0]?.from.pin??""));const j=(E,F)=>F-1===i(E.node)?I.get(E.key)??0:M(E.passes.get(F-1)??E.node),N=new Map;for(const E of o)N.set(E,$(E.to.node)+v(b(E.to.node).ins,E.to.pin));const C=(E,F)=>[...E.wires.filter(U=>r(U)&&i(U.to.node)===F+1).map(U=>N.get(U)??0),...E.passes.has(F+1)?[M(E.passes.get(F+1))]:[]],B=new Map;for(const E of u){const F=[...l.values()].flatMap(J=>{const[ne,re]=[j(J,E+1),C(J,E)];return(E===i(J.node)||J.passes.has(E))&&re.some(Ae=>Ae!==ne)?[{key:J.key,from:ne,rises:(Nd(re)??ne)<ne}]:[]}),[U,he]=[F.filter(J=>J.rises).sort((J,ne)=>J.from-ne.from),F.filter(J=>!J.rises).sort((J,ne)=>ne.from-J.from)];B.set(E,[...U,...he].map(J=>J.key))}const G=({ins:E,outs:F})=>ie.name+(E.length>0?ie.tab+ie.seam:0)+(F.length>0?ie.seam+ie.out:0),S=new Map(u.map(E=>[E,Math.max(0,...t.nodes.filter(F=>i(F.id)===E).map(F=>G(b(F.id))))])),P=E=>S.get(E)??0,q=new Map;let H=0;for(const E of u)q.set(E,H),H+=P(E)+Math.max(ie.channel,((B.get(E)?.length??0)+1)*ie.lane);const D=E=>q.get(E)??0,Z=E=>D(E+1)-D(E)-P(E),ae=(E,F)=>{const U=B.get(F)??[];return D(F)+P(F)+(U.indexOf(E.key)+1)*Z(F)/(U.length+1)},z=o.map(E=>{const F=l.get(jd(E)),[U,he]=[i(E.from.node),i(E.to.node)],J={x:D(U)+P(U),y:I.get(F.key)??M(E.from.node)};if(!r(E)){const[ce,Ae]=[{x:D(he),y:N.get(E)??M(E.to.node)},$(E.to.node)-ie.between/2];return{wire:E,points:[J,{x:J.x+ja,y:J.y},{x:J.x+ja,y:Ae},{x:ce.x-ja,y:Ae},{x:ce.x-ja,y:ce.y},ce]}}const ne=[J];let re=J.y;for(let ce=U;ce<he;ce+=1){const Ae=ce+1===he?N.get(E)??re:M(F.passes.get(ce+1));Ae!==re&&ne.push({x:ae(F,ce),y:re},{x:ae(F,ce),y:Ae}),re=Ae}return{wire:E,points:[...ne,{x:D(he),y:re}]}}),W=(E,F)=>Object.fromEntries(F.map(U=>[U,$(E)+v(F,U)])),se=t.nodes.map(E=>{const[F,U]=[i(E.id),b(E.id)];return{id:E.id,column:u.indexOf(F),row:w(E.id),x:D(F),y:$(E.id),width:P(F),ins:W(E.id,U.ins),outs:W(E.id,U.outs)}});return{width:se.length>0?Math.max(...se.map(E=>E.x+E.width)):0,height:Math.max(0,x.reduce((E,F)=>E+F,0)-ie.between),rows:x.map((E,F)=>({top:T[F]??0,height:E-ie.between})),modules:se,conduits:z}}function Kx({blueprint:t,kit:e,evaluation:n,chosen:s=null,pointed:a=null,lineage:o=null,runs:i=new Map,changed:r=new Set,set:l=new Map,read:c=()=>"",joining:h,put:d,moving:u}){const m=new Map(t.nodes.map(S=>[S.id,_x(S,t,e,n,c)])),f=Np(t,new Map([...m].map(([S,P])=>[S,{ins:P.ins.map(q=>q.pin),outs:P.outs.map(q=>q.pin),rows:P.rows.length}])),d),p=new Map(f.modules.map(S=>[S.id,S])),g=new Map(t.nodes.map(S=>[S.id,S])),w=new Set(f.conduits.map(({wire:S})=>S.from.node)),b=Yx(f),v=S=>i.get(S)?`${i.get(S)%2}`:null,k=f.conduits.map(({wire:S,points:P})=>{const q=g.get(S.from.node),H=e.kinds.get(q?.kind??"")?.outputs.find(ae=>ae.name===S.from.pin)?.type??"value",D=Id(P,ie.curve),Z=["lc-conduit",n.get(S.from.node)?.state==="done"?"":"idle",v(S.from.node)?`flow-${v(S.from.node)}`:"",(o?o.has(S.to.node):s!==null&&(S.from.node===s||S.to.node===s))?"near":"",h?.lifted?.node===S.to.node&&h.lifted.pin===S.to.pin?"lifted":""];return L("g",{class:Z.filter(Boolean).join(" "),"data-key":`wire:${S.to.node}.${S.to.pin}:${S.from.node}.${S.from.pin}`,style:`--pin: var(${e.types.get(H)?.colour??"--dim"}); --lc-step: ${p.get(S.from.node)?.column??0}; --lc-from: ${b.get(S)??0}`},L("path",{class:"lc-line",d:D}),L("path",{class:"lc-stream",d:D}),L("path",{class:"lc-pulse",d:D,pathLength:100}))}),x=(S,P)=>[h?.into.get(S)?.includes(P)?"fits":"",h?.over?.node===S&&h.over.pin===P?"over":""],T=(S,P,q)=>P.length>0?L("span",{class:S},P.map(H=>L("i",{class:["lc-tab",H.figure?"lc-figure":"",...S==="lc-ins"?x(q,H.pin):[]].filter(Boolean).join(" "),"data-pin":H.pin,style:`--pin: var(${H.colour})`},H.said))):null,$=Bl(t,e),M=t.nodes.map(S=>{const P=e.kinds.get(S.kind),q=n.get(S.id),H=Wn(q,S.kind,void 0,$.has(S.id)),D=p.get(S.id),Z=m.get(S.id),z=[S.title!==void 0&&P!==void 0&&S.title!==P.title||P?.role==="dial"?P?.title:"",l.get(S.id)??H.said].filter(Boolean).join(" · "),W=["lc-module",`lc-role-${P?.role??"unknown"}`,Z?.ins.length?"":"begins",w.has(S.id)?"":"ends",S.id===s?"chosen":"",S.id===a?"pointed":"",o&&!o.has(S.id)?"aside":"",H.trouble?"trouble":"",$.has(S.id)?"no-answer":"",q?.state==="waiting"?"waiting":"",q?.state==="done"||H.trouble?"":"idle",v(S.id)?`ran-${v(S.id)}`:"",r.has(S.id)?"changed":"",h?.from.node===S.id?"feeds":"",h?.into.has(S.id)?"takes":"",h?.over?.node===S.id?"over":"",u?.node===S.id?"moving":""],se=u?.node===S.id&&D?`; transform: translateY(${u.top-D.y}px)`:"";return L("button",{type:"button",class:W.filter(Boolean).join(" "),"data-key":`node:${S.id}`,"data-node":S.id,"data-column":D?.column??0,"data-row":D?.row??0,"aria-pressed":S.id===s?"true":"false",title:P?.summary??`There is no kind of node called ${S.kind}.`,style:`left: ${D?.x??0}px; top: ${D?.y??0}px; width: ${D?.width??0}px; --lc-step: ${D?.column??0}${se}`},L("span",{class:"lc-pad"},T("lc-ins",Z?.ins??[],S.id),L("span",{class:"lc-name"},L("b",{},S.title??P?.title??S.kind)),T("lc-outs",Z?.outs??[],S.id)),Z?.rows.length?L("span",{class:"lc-told"},Z.rows.map(E=>L("span",{class:["lc-row",E.how,...x(S.id,E.pin)].filter(Boolean).join(" "),"data-pin":E.pin},L("i",{},E.label),L("b",{},E.value)))):null,L("span",{class:"lc-said"},z))}),I=h?p.get(h.from.node):void 0,j=e.kinds.get(g.get(h?.from.node??"")?.kind??"")?.outputs.find(S=>S.name===h?.from.port),N=(()=>{if(!h?.at||!I)return null;const S={x:I.x+I.width,y:I.outs[h.from.port??""]??I.y+ie.pad/2},P=S.x+ie.channel/2;return L("path",{class:"lc-rubber",d:Id([S,{x:P,y:S.y},{x:P,y:h.at.y},h.at],ie.curve)})})(),C=u?p.get(u.node):void 0,[B,G]=[f.width,f.height];return L("div",{class:["lc-world",s!==null?"tracing":"",h?"joining":""].filter(Boolean).join(" "),style:`width: ${B}px; height: ${G}px${h?`; --join: var(${e.types.get(j?.type??"")?.colour??"--dim"})`:""}`,"data-rows":f.rows.map(S=>`${S.top}:${S.height}`).join(" ")},L("svg",{class:"lc-conduits",width:B,height:G,viewBox:`0 0 ${B} ${G}`,"aria-hidden":"true"},k,N),C?L("i",{class:"lc-slot",style:`left: ${C.x}px; top: ${C.y}px; width: ${C.width}px`}):null,M).html}function Ld(t,e,n){return t.nodes.flatMap(s=>{const a=e.kinds.get(s.kind),o=s.title??a?.title??s.kind,i=a?.outputs??[];return i.filter(r=>Ys(t,e,{from:{node:s.id,pin:r.name},to:n})===null).map(r=>({node:s.id,pin:r.name,said:i.length>1?`${o} · ${r.label||r.name}`:o}))})}function _i(t,e){return JSON.stringify(Np(t,new Map,e))}function Pd(t,e,n){const s=new Map(t.map(i=>[i.id,i.row])),a=t.find(i=>i.id===e);if(!a)return s;const o=t.find(i=>i.id!==e&&i.column===a.column&&i.row===n);return o&&s.set(o.id,a.row),s.set(e,n),s}function Vx(t,e,n,s,a,o){const i=s.map(u=>y("button",{type:"button",...u.colour&&{style:`--pin: var(${u.colour})`}},y("strong",{},u.label),...u.said?[y("span",{},u.said)]:[])),r=y("div",{class:"lc-choice",role:"dialog","aria-label":n,style:`left: ${Math.round(e.left)}px; top: ${Math.round(e.top)}px`},y("p",{},n),y("ul",{},...i.map(u=>y("li",{},u))));let l=!0;const c=lt(t.ownerDocument),h=()=>{l&&(l=!1,c(r),r.remove(),t.ownerDocument.removeEventListener("pointerdown",d,!0),o())},d=u=>{r.contains(u.target)||h()};return i.forEach((u,m)=>u.addEventListener("click",()=>{h(),a(m)})),r.addEventListener("keydown",u=>{u.stopPropagation();const m=i.indexOf(t.ownerDocument.activeElement);if(u.key==="Escape")h();else if(u.key==="ArrowDown")i[Math.min(i.length-1,m+1)]?.focus();else if(u.key==="ArrowUp")i[Math.max(0,m-1)]?.focus();else return;u.preventDefault()}),t.append(r),i[0]?.focus(),t.ownerDocument.addEventListener("pointerdown",d,!0),h}const Xx=8;function Zx(t){const e=t.columns.filter(n=>n.about);return e.length>0?L("ul",{class:"bp-peek-columns"},e.map(n=>L("li",{},L("strong",{},n.name),` ${n.about}`))):null}function jp(t,e,n){const s=n.types.get(e),a=L("p",{class:"bp-peek-said"},`${s?.label??e}: ${s?s.describe(t):String(t)}`),o=e==="table"?void 0:s?.becomes?.table,i=e==="table"?t:o?o(t):void 0;return L("div",{class:"bp-peek"},a,o?L("p",{},`Wherever ${n.types.get("table")?.label??"a table"} is taken, it is this one:`):null,i?yp(i,Xx):null,i?Zx(i):null)}const Qx=new Set(["number","text","flag"]);class e2{constructor(e,n){this.kit=e,this.hands=n;const s=y("button",{type:"button",class:"lc-remove",title:"Take this module out of the blueprint (Delete)"},"Remove");s.addEventListener("click",()=>this.shown&&this.hands.remove(this.shown.id)),this.element=y("section",{class:"lc-deck lc-query","aria-label":"The module chosen",hidden:!0},y("p",{class:"lc-deck-head"},y("span",{class:"lc-deck-name"},"Query"),this.title,this.kindSaid,s),y("div",{class:"lc-query-body"},y("div",{class:"lc-query-what"},this.summary,this.said),this.takes,this.gives),this.next),this.gives.addEventListener("click",a=>{const o=a.target.closest(".lc-feed")?.dataset.feed;o!==void 0&&this.shown&&this.hands.feed(this.shown.id,o)})}kit;hands;element;title=y("span",{class:"lc-query-name"});kindSaid=y("span",{class:"lc-query-kind"});summary=y("p",{class:"lc-query-summary"});said=y("p",{class:"lc-query-said"});takes=y("dl",{class:"lc-takes"});gives=y("dl",{class:"lc-gives"});next=y("div",{class:"lc-next",role:"toolbar","aria-label":"What could come next"});rows=new Map;shown=null;offered="";show(e){if(this.element.hidden=e===null,!e){this.shown=null;return}const{node:n,result:s}=e,a=this.kit.kinds.get(n.kind);(this.shown?.id!==n.id||this.shown.kind!==n.kind)&&this.build(n);const o=Wn(s,n.kind,e.holder,e.noAnswer);this.title.textContent=n.title??a?.title??n.kind,this.kindSaid.textContent=n.title!==void 0&&a&&n.title!==a.title?a.title:"",this.summary.textContent=a?.summary??`There is no kind of node called ${n.kind}.`,this.said.textContent=e.said??o.said,this.said.classList.toggle("trouble",o.trouble);const i=s?.state==="done"?s.settled:{};for(const r of a?.inputs??[]){const l=this.rows.get(r.name);if(!l)continue;const c=e.from.get(r.name),h=e.editors.get(r.name);l.row.classList.toggle("wired",c!==void 0),h?c?this.showFrom(n,r,l,c):this.showControl(n,r,l,h,i[r.name]):this.showSources(n,r,l,e.sources(r.name),c)}this.showGives(e),this.showNext(e)}build(e){const n=this.kit.kinds.get(e.kind);this.shown={id:e.id,kind:e.kind},this.rows.clear(),this.offered="",this.takes.replaceChildren(...(n?.inputs??[]).map(s=>{const a=y("dd",{}),o=y("i",{class:"lc-port",style:`--pin: var(${this.kit.types.get(s.type)?.colour??"--dim"})`,"aria-hidden":"true"}),i=y("div",{class:"lc-take","data-pin":s.name,title:`${this.kit.types.get(s.type)?.label??s.type}${s.hint?` — ${s.hint}`:""}`},y("dt",{},o,s.label||s.name),a);return this.rows.set(s.name,{row:i,input:new Dl(a),said:""}),i})),this.next.replaceChildren()}stand(e,n,...s){const a=e.input.element,o=a.contains(a.ownerDocument.activeElement);e.input.clear(),a.append(...s),e.said=n,o&&a.querySelector("select, button")?.focus()}showFrom(e,n,s,a){const o=`from\0${a.node}\0${a.said}`;if(s.said===o)return;const i=y("button",{type:"button",class:"lc-from",title:"Go to the module it comes from"},a.said);i.addEventListener("click",()=>this.hands.go(a.node)),this.stand(s,o,i,this.cutPad(e,n))}cutPad(e,n){const s=this.kit.types.get(n.type)?.writable===!0?"the input is written by hand again":"it asks again where it reads from",a=y("button",{type:"button",class:"lc-cut",title:`Take this conduit out: ${s}`,"aria-label":`Take out the conduit into ${n.label||n.name}`},"Cut");return a.addEventListener("click",()=>this.hands.cut(e.id,n.name)),a}showSources(e,n,s,a,o){const i=m=>o!==void 0&&m.node===o.node&&m.pin===o.pin,r=o===void 0||a.some(i)?a:[...a,o],l=`sources\0${r.map(m=>`${m.node}\0${m.pin}\0${m.said}`).join("\0")}`;if(r.length===0)return this.stand(s,l,y("span",{class:"lc-reads-none"},`No module here gives ${this.kit.types.get(n.type)?.label??n.type} yet: Add one.`));s.said!==l&&this.stand(s,l,this.listOf(e,n,r));const c=s.input.element,h=c.querySelector(".lc-reads");if(!h)return;h.selectedIndex=r.findIndex(i)+1;const d=c.querySelector(".lc-cut");if(o&&!d&&c.append(this.cutPad(e,n)),o||!d)return;const u=d.contains(c.ownerDocument.activeElement);d.remove(),u&&h.focus()}listOf(e,n,s){const a=y("select",{class:"lc-reads","aria-label":`Where ${n.label||n.name} reads from`},y("option",{disabled:!0},"Choose…"),...s.map(o=>y("option",{},o.said)));return a.addEventListener("change",()=>{const o=s[a.selectedIndex-1];o&&this.hands.readFrom(e.id,n.name,{node:o.node,pin:o.pin})}),a}showControl(e,n,s,a,o){s.said="";const i=a.kind==="choice"||a.kind==="flag",r=o??n.initial,l=n.label||n.name,c=this.kit.kinds.get(e.kind)?.role,h=()=>{const d=y("button",{type:"button",class:"lc-promote",title:"Put it on the board, as a dial","aria-label":`Put ${l} on the board as a dial`},"Dial");return d.addEventListener("click",()=>this.hands.promote(e.id,n.name)),[d]};s.input.show({editor:a,value:e.values[n.name]??(i?n.initial:void 0),options:{style:"inline",optional:n.optional===!0||!i&&n.initial!==void 0,...r!==void 0&&{settled:String(r)},label:l,changed:(d,u)=>this.hands.write(e.id,n.name,d,u)},...Qx.has(n.type)&&c!=="dial"&&n.dial!==!1&&{beside:h}})}showGives({node:e,result:n,feeding:s,holder:a}){const i=(this.kit.kinds.get(e.kind)?.outputs??[]).map(r=>{const l=n?.state==="done"&&r.name in n.outputs?jp(n.outputs[r.name],r.type,this.kit):L("p",{class:"bp-peek-said"},Wn(n,e.kind,a).said||"It has not run yet."),c=L("i",{class:"lc-port",style:`--pin: var(${this.kit.types.get(r.type)?.colour??"--dim"})`,"aria-hidden":"true"}),h=L("button",{type:"button",class:"lc-feed","data-feed":r.name,"aria-pressed":String(s===r.name),title:"Run a conduit from it: the module pressed next is what it feeds"},"Feed");return L("div",{class:"lc-give","data-key":`give:${r.name}`,"data-pin":r.name},L("dt",{},c,r.label||r.name,h),L("dd",{class:"lc-peek"},l)).html});Yo(this.gives,i.join("")),this.gives.hidden=i.length===0}showNext({node:e,next:n}){const s=n.map(a=>a.label).join("\0");this.next.hidden=n.length===0,s!==this.offered&&(this.offered=s,this.next.replaceChildren(y("span",{class:"lc-next-said"},"Next"),...n.map(a=>{const o=y("button",{type:"button",title:`Add it, wired from this module: ${this.kit.kinds.get(a.kind)?.title??a.kind}`},a.label);return o.addEventListener("click",()=>this.hands.follow(e.id,a.label)),o})))}}const t2="Press a module to ask what it takes and gives. Drag the port at its end onto another module to feed it.",n2="Press the module it should feed: those that can take it are lit. Escape, or Feed again, lets it go.",Fd="Moved: everything else stays where it stood. Tidy hands the layout back to the display.",La={below:"Already alone on the last row: there is no row below it to put it on.",above:"Already alone on the first row: there is no row above it to put it on."},Bd=4,Rd=28,Dd=14,Pa=t=>String(t).padStart(2,"0"),Sn=t=>t.length>1?`${t.slice(0,-1).join(", ")} and ${t.at(-1)}`:t[0]??"",Kt=new Map,s2=["examples","new","text","help"],a2=[["Press a module","to ask what it does, what it takes and what it gives: its inputs are written there, and a table is chosen from a list of what could feed it, which says what does."],["The line at the top","says what was just done, or what to do next. Pressed where it is cut short, it shows the whole of it."],["Drag the port at a module's end","onto the module it should feed: the display finds the input that takes it, and asks where several could. Let go where nothing stands, it offers what could take it."],["Drag the port a conduit arrives at","to lift it: onto another module, or off into nothing, which takes it out."],["How is this worked out?","under a picture of the board chooses the module that works it out, and lights the conduits the picture stands on, while the rest stand back, for as long as that module is the one chosen."],["Drag a module","up or down its column to stand it on another row; with Alt, the arrows do it for the one chosen. Its column is the flow's to say. Tidy hands the layout back to the display."],["Feed","beside an output does the same pad by pad: the module pressed next is fed. Cut, beside an input, takes its conduit out."],["Next","offers what could come after the module chosen: a press puts it in after it, wired and written. A step that changes nothing yet, keeping every row until a value is chosen on it, goes into the flow: whatever read the module reads it, and the answers after it move together when the value is chosen. One that would change an answer at once, or makes something else of what it is given, a picture, a statistic, is fed beside it."],["Dial","beside a value puts it on the board; a dial is turned there, or where it is chosen."],["Words of your own","go under a picture in its caption, written where its module is asked, and in a note, added by Add: type note. Both are said on the board as you write them, a note among the pictures, where the blueprint has it: right after the picture chosen as you add it, if one is, and the keyboard in its box; its module shows the first of its words."],["A module ringed in dashes","changes no answer: what it gives goes to no picture on the board, so nothing done to it changes one until a conduit takes it on the way to one."],["Add","adds a module of any kind, put in after the one chosen as Next puts it, where it takes what that one gives, unless that is a picture or a dial; Remove, or Delete, takes the one chosen out, and joins again the flow it stood in: whatever read it reads what fed it, and a dial that turned nothing else goes with it; Undo, or Ctrl+Z, brings it back."],["Undo, or Ctrl+Z,","takes back the last thing done, which it names, pointed at, and the line says once it has; Ctrl+Z in a field too: all that was typed into the field at once, or, in a box of several lines, the line being typed, or a paste. Redo, or Ctrl+Shift+Z, does it again."],["Under the dials","is what the last thing done did, until the next: each figure it changed, as it is now and as it was, then the pictures drawn again. A light marks each module and each picture whose answer it changed, and a figure it changed says under it what it was. ↶ Undo there takes it back, and Redo, there in its place, does it again."],["Reset","goes back to the blueprint as the page wrote it. Beside it is whose the one open is: the page's own; from a link, as a link carried it, until you change it; or yours, which this browser keeps and ● marks among the Examples."],["New","on the whole window, begins a blueprint of your own: choose where its data comes from, and it opens with a picture of it on the board. This browser keeps it, and Examples lists it among yours, to rename or throw away."],["What moves along a conduit","is what flows; the brighter pulse is what ran again, which is only what follows the dial that was turned. Flow puts the stream to rest."],["Full display","gives it the whole window; ← Back to the page, Escape or the browser's Back gives the page back, where you were. ⤢ there hides the browser's own frame too, where it can."],["Escape","lets go of one thing at a time: a menu, a question or a panel, then a conduit being run or a module carried, then the keyboard in a field of the module asked, then the module chosen, then the browser's full screen ⤢ took, and last the whole window. A browser that keeps Escape to itself gives its full screen back first."],["Text","is the blueprint as it is written, for whatever the pads do not reach, opened at the line of the module chosen: what is typed there is kept, not applied, when it is put away, until Apply writes it or Throw away lets it go. Apply writes nothing while a line cannot be read, and says which; it leaves every module on the row it stood on, and finds a place for what is new. The workbench is a flag away: flags lcars off."]];class o2{constructor(e){this.setting=e,this.work=new Ip(e,()=>this.render(),{positions:!1,beside:i=>_i(i,this.layoutOf(i))},void 0,i=>this.pictured(i)),this.query=new e2(e.kit,{write:(i,r,l,c)=>this.work.write(i,r,l,c),promote:(i,r)=>this.promote(i,r),go:i=>this.choose(i),follow:(i,r)=>this.follow(i,r),remove:i=>this.remove(i),feed:(i,r)=>this.feed(i,r),cut:(i,r)=>this.cut(i,r),readFrom:(i,r,l)=>this.readFrom({from:l,to:{node:i,pin:r}})}),this.board=new tp({turn:(i,r,l)=>this.work.write(i,"value",r,l),find:i=>{this.setting.told?.("traced"),this.choose(i)},trace:i=>{this.setting.told?.("traced"),this.trace(i)},point:i=>this.point(i),pointHow:i=>this.point(To(this.work.now,this.setting.kit,i)??i),rename:(i,r)=>this.work.edit(Jr(this.work.now,i,r)),undo:()=>this.work.undo(),redo:()=>this.work.redo()});const n=(i,r,l,c)=>{const h=y("button",{type:"button",class:`lc-key lc-key-${i}`,title:l,"aria-label":l},y("span",{class:"lc-key-code","aria-hidden":"true"}),r);return h.addEventListener("click",c),h};this.keys={examples:n("examples","Examples","Open another blueprint here: one of the page's examples, or one of your own",()=>this.toggleExamples()),new:n("new","New","New: begin a blueprint of your own, from where its data comes from",()=>this.toggleNew()),text:n("text","Text","The blueprint as text, to read, copy or write",()=>this.toggleText()),help:n("help","Help","Help: how this display is worked",()=>this.toggleHelp()),undo:n("undo","Undo","Undo (Ctrl+Z)",()=>this.work.undo()),redo:n("redo","Redo","Redo (Ctrl+Shift+Z)",()=>this.work.redo()),reset:n("reset","Reset","Reset the blueprint to what the page wrote",()=>this.work.reset()),tidy:n("tidy","Tidy","Tidy: hand the layout back to the display, every module where it would stand of itself",()=>this.arrange(Kt,"Tidied: the layout is the display's again.",void 0,"Tidy")),flow:n("flow","Flow","The flow along the conduits, seen flowing: pressed, it rests",()=>this.toggleFlow()),full:n("full","Full display","Full display: give the display the whole window (Esc gives the page back)",()=>this.focus.enter(this.keys.full)),back:n("back","← Back to the page","Back to the page (Esc)",()=>this.focus.leave()),browserFull:n("browser-full","⤢ Whole screen","Whole screen: hide the browser's own frame too",()=>this.focus.toggleBrowserFull())};for(const i of s2)this.keys[i].setAttribute("aria-expanded","false");const s=(i,r,l,c)=>{const h=y("button",{type:"button",class:`lc-flip lc-flip-${i}`,title:l,"aria-label":l},r);return h.addEventListener("click",()=>this.flip(c)),h};this.flips=[s("back","◀","The blueprint before this one",-1),s("on","▶","The next blueprint",1)];const a=(...i)=>y("span",{class:"lc-rail","aria-hidden":"true"},...i.map(r=>y("i",{class:r}))),o=y("div",{class:"lc-side",role:"toolbar","aria-label":"Blueprint"},this.keys.back,this.keys.examples,this.keys.new,n("add","Add","Add a module: a source, a step, a picture, a note",()=>this.add()),this.keys.undo,this.keys.redo,this.keys.reset,this.whose,this.keys.tidy,this.keys.text,n("link","Link","Copy a link to the blueprint as it is now",()=>{this.share()}),this.keys.help,this.keys.flow,this.keys.browserFull,this.keys.full,this.fill);this.body=y("div",{class:"lc-body"},y("div",{class:"lc-work"},this.status,y("section",{class:"lc-deck lc-flow","aria-label":"The blueprint, as a schematic"},y("p",{class:"lc-deck-head"},y("span",{class:"lc-deck-name"},"Schematic"),this.counted),this.schematic),this.query.element),y("section",{class:"lc-deck lc-readings","aria-label":"The board: dials and pictures"},y("p",{class:"lc-deck-head"},y("span",{class:"lc-deck-name"},"Board")),this.board.element)),this.element=y("div",{class:"lcars","data-bench":"lcars"},y("div",{class:"lc-top"},y("div",{class:"lc-top-side","aria-hidden":"true"},y("span",{},"LCARS")),y("div",{class:"lc-top-body"},y("div",{class:"lc-headline"},this.title,y("p",{class:"lc-sub"},this.flips[0],this.count,this.flips[1])),this.about),y("span",{class:"lc-elbow","aria-hidden":"true"}),y("div",{class:"lc-bar"},a("a wide","b","c thin"),this.lights,a("d","a"))),y("div",{class:"lc-main"},y("span",{class:"lc-elbow","aria-hidden":"true"}),y("div",{class:"lc-bar"},a("c wide","a","d thin","b","c")),o,this.body));for(const[i,r]of Object.entries(ie))this.element.style.setProperty(`--lc-${i}`,`${r}px`);this.focus=new np(this.element,{title:()=>this.work.example.title,dismiss:()=>this.dismiss(),home:()=>this.schematic,wake:()=>this.wake(),changed:()=>this.focusChanged(),entered:()=>this.setting.told?.("full")}),this.focusChanged(),this.watched=typeof IntersectionObserver=="function"?new IntersectionObserver(i=>{for(const r of i)this.onScreen=r.isIntersecting;this.showFlow()}):void 0,this.watched?.observe(this.element),this.showFlow(),this.listen(),this.work.still&&this.board.showStill(this.work.still),this.tellAbout(),this.render()}setting;element;work;chosen=null;reveal=null;traced=null;pointed=null;closeMenu=null;running=null;letGo=null;swallow=!1;stood=new WeakMap;last=Kt;moving=null;flowing=!0;onScreen=!0;watched;title=y("p",{class:"lc-title"});count=y("span",{class:"lc-count"});about=y("p",{class:"lc-about"});lights=y("span",{class:"lc-lights","aria-hidden":"true"});schematic=y("div",{class:"lc-schematic",tabindex:0,role:"group","aria-label":"The schematic: the blueprint's modules and conduits"});counted=y("span",{class:"lc-deck-said"});fill=y("span",{class:"lc-fill","aria-hidden":"true"});body;status=y("p",{class:"lc-status","aria-live":"polite"});query;board;keys;flips;whose=y("span",{class:"lc-whose"});focus;panels=new Cp;open(e){e!==this.work.example&&(this.forgetHand(),this.last=Kt,this.work.open(e),this.tellAbout(),this.focus.relabel())}dismiss(){if(this.closeMenu)return this.closeMenu(),!0;if(this.panels.close())return!0;if(this.running)return this.endRun(),!0;if(this.moving)return this.letGo?.(),this.moving=null,this.render(),!0;const e=document.activeElement?.closest("input, select, textarea, [contenteditable]");if(e&&this.element.contains(e)){if(this.query.element.contains(e))return this.schematic.focus({preventScroll:!0}),!0;if(!this.focus.open)return!1}return this.chosen!==null?(this.choose(null),!0):!1}ask(e){this.forgetHand(),this.work.ask(e),this.say()}forgetHand(){this.letGo?.(),this.closeMenu?.(),this.element.querySelector(".wb-examples, .wb-text, .lc-help")?.contains(document.activeElement)&&this.schematic.focus({preventScroll:!0}),this.panels.close(),this.running=null,this.moving=null,this.pointed=null,this.chosen=null,this.reveal=null,this.swallow=!1}putAway(){this.closeMenu?.(),this.panels.kind!=="text"&&this.panels.close(),!(!this.running&&!this.moving)&&(this.letGo?.(),this.running=null,this.moving=null,this.render())}wake(){this.work.wake()}placed(){}stop(){this.work.stop(),this.watched?.disconnect(),this.forgetHand(),this.focus.stop()}tellAbout(){const{title:e,about:n}=this.work.example,{examples:s}=this.work,a=s.indexOf(this.work.example);this.title.textContent=e||"Blueprint",this.about.textContent=n,this.about.title=n,this.about.hidden=!n,this.count.textContent=s.length>1&&a>=0?`Blueprint ${a+1} of ${s.length}`:"Blueprint";const o=this.keys.examples.querySelector(".lc-key-code");o&&(o.textContent=a>=0?`${Pa(a+1)}-${Pa(s.length)}`:"")}render(){const e=this.element.contains(document.activeElement),{work:n}=this;this.chosen!==null&&!n.now.nodes.some(o=>o.id===this.chosen)&&(this.chosen=null),this.drawSchematic(),this.showQuery(),this.reveal&&n.evaluation.has(this.reveal.node)&&this.revealList(),(n.ran||!n.still)&&this.board.show(n.dials(),n.cards(),this.traced?.picture,n.report),this.keys.undo.disabled=!n.canUndo,this.keys.redo.disabled=!n.canRedo,this.keys.reset.disabled=!n.canReset;const s=n.examples.length>1;this.keys.examples.hidden=!s;for(const o of this.flips)o.hidden=!s;Mo(this.keys.undo,n.undoing?`Undo: ${n.undoing} (Ctrl+Z)`:"Undo (Ctrl+Z)"),Mo(this.keys.redo,n.redoing?`Redo: ${n.redoing} (Ctrl+Shift+Z)`:"Redo (Ctrl+Shift+Z)");const a=n.whose;this.whose.title!==a.about&&(this.whose.dataset.whose=a.is,this.whose.textContent=a.said,this.whose.title=a.about),this.keys.tidy.disabled=_i(n.now,this.put())===_i(n.now,Kt),this.say(),e&&Xf(this.element,this.schematic)}drawSchematic(){const{now:e,evaluation:n,runs:s}=this.work,a=new Map(this.work.dials().map(r=>[r.node,r.said])),o=this.joining(),{moving:i}=this;Yo(this.schematic,Kx({blueprint:e,kit:this.setting.kit,evaluation:n,chosen:this.chosen,pointed:this.pointed,lineage:this.tracing(),runs:s,changed:this.work.report?.changed,set:a,read:this.setting.files.read,put:i?.rows??this.put(),...o&&{joining:o},...i&&{moving:i}})),this.schematic.classList.toggle("blank",e.nodes.length===0),this.counted.textContent=`${e.nodes.length} ${e.nodes.length===1?"module":"modules"} · ${e.wires.length} ${e.wires.length===1?"conduit":"conduits"}`,this.fill.textContent=`${Pa(e.nodes.length)}-${Pa(e.wires.length)}`,this.lights.replaceChildren(...e.nodes.map(r=>y("i",{class:n.get(r.id)?.state??"idle"})))}showQuery(){const{kit:e}=this.setting,n=this.work.now,s=n.nodes.find(l=>l.id===this.chosen);if(!s)return this.query.show(null);const a=this.work.dials().find(l=>l.node===s.id),o=new Map(n.wires.flatMap(l=>{const c=n.nodes.find(m=>m.id===l.from.node),h=c&&e.kinds.get(c.kind);if(l.to.node!==s.id||!c)return[];const d=h?.outputs.find(m=>m.name===l.from.pin),u=c.title??h?.title??c.kind;return[[l.to.pin,{node:c.id,pin:l.from.pin,said:(h?.outputs.length??0)>1&&d?`${u} · ${d.label}`:u}]]})),i=this.work.evaluation.get(s.id),r=i?.state==="blocked"?n.nodes.find(l=>l.id===i.by):void 0;this.query.show({node:s,result:i,from:o,editors:a?new Map([["value",a.editor]]):this.work.editorsOf(s),sources:l=>Ld(n,e,{node:s.id,pin:l}),next:this.work.nextFor(s.id),...a&&{said:`on the board: ${a.said}`},...r&&{holder:r.title??e.kinds.get(r.kind)?.title??r.kind},noAnswer:Bl(n,e).has(s.id),...this.running&&!this.running.held&&this.running.from.node===s.id&&{feeding:this.running.from.port}})}say(e){const n=e??(this.running&&!this.running.held?n2:this.work.notice||t2);n!==this.status.textContent&&this.status.classList.remove("whole"),this.status.textContent=n,this.status.title=n}choose(e){this.chosen=e,this.render(),e!==null&&this.inView(e)}inView(e){[...this.schematic.querySelectorAll("[data-node]")].find(n=>n.dataset.node===e)?.scrollIntoView?.({block:"nearest",inline:"nearest"})}trace(e){const n=To(this.work.now,this.setting.kit,e),s=n??e;if(!this.work.now.nodes.some(o=>o.id===s))return;const a=n===null?`Nothing works out ${this.titleOf(e)} yet: feed its module from another.`:`${this.titleOf(e)} is ${n===e?"drawn by its own module":`worked out by ${this.titleOf(n)}`}, lit with the conduits it stands on.`;this.traced=n===null?null:{picture:e,by:n,said:a},this.chosen=s,this.work.tell(a),this.inView(s)}tracing(){const{traced:e}=this,n=e&&e.by===this.chosen&&!this.running?Kf(this.work.now,e.picture):null;return(!n||n.size===0)&&(e&&this.work.stopSaying(e.said),this.traced=null),this.traced&&n}point(e){e!==this.pointed&&(this.pointed=e,this.drawSchematic())}follow(e,n){const s=this.work.nextFor(e).find(o=>o.label===n),a=s&&this.work.follow(e,s);a&&this.stepPut(a,e)}stepPut(e,n){this.choose(e.added);const s=this.titleOf(e.added),a=this.titleOf(n),o=e.readers.map(l=>this.titleOf(l)),i=e.asBefore.map(l=>this.titleOf(l)),r=o.length>0?`${s}: put in after ${a}; ${Sn(o)} now ${o.length===1?"reads":"read"} it.`:i.length>0?`${s}: added beside ${a}, wired from it; nothing reads it yet, and ${Sn(i)} ${i.length===1?"reads":"read"} ${a} as before.`:`${s}: added, wired from ${a}.`;this.work.tell(`${r} What could come after it is offered in turn.`)}addedAlone(e,n){this.choose(e);const{kit:s}=this.setting,a=this.work.now,o=this.kindOf(e),i=c=>a.wires.some(h=>h.to.node===e&&h.to.pin===c),r=(o?.inputs??[]).filter(c=>s.types.get(c.type)?.writable!==!0&&c.initial===void 0&&c.optional!==!0&&!i(c.name)),l=r.filter(c=>Ld(a,s,{node:e,pin:c.name}).length>0);if(r.length===0)return this.work.tell(`${n} added.`);if(l.length===0)return this.work.tell(`${n} added: no module here gives it ${s.types.get(r[0]?.type??"")?.label??"what it reads"} yet.`);this.work.tell(`${n} added: choose where it reads its ${Sn(l.map(c=>c.label||c.name))} from in the ${l.length===1?"list":"lists"} below.`),this.reveal={node:e,pin:l[0]?.name??""},this.revealList()}revealList(){const{reveal:e}=this;e&&(e.node===this.chosen&&this.query.element.querySelector(`.lc-take[data-pin="${e.pin}"] .lc-reads`)?.scrollIntoView?.({block:"nearest"}),(e.node!==this.chosen||this.work.evaluation.has(e.node))&&(this.reveal=null))}promote(e,n){this.work.promote(e,n,{x:0,y:0})!==null&&this.work.tell("On the board now, as a dial: turn it there.")}remove(e){const n=new Map(this.work.now.nodes.map(l=>[l.id,this.titleOf(l.id)])),s=l=>n.get(l)??l,{joined:a,dials:o}=this.work.takeOut([e]),i=`Undo brings ${o.length>0?"them":"it"} back.`;if(a.length===0)return this.work.tell(`Taken out, with its conduits${o.length>0?`, and ${Sn(o.map(s))}, which turned nothing else`:""}. ${i}`);const r=a.map(({from:l,readers:c})=>`${Sn(c.map(s))} now ${c.length===1?"reads":"read"} ${s(l)}`);this.work.tell(`${s(e)}: taken out; ${r.join("; ")}${o.length>0?`; ${Sn(o.map(s))}, which turned nothing else, went with it`:""}. ${i}`)}offer(e){const{kit:n}=this.setting,s=this.body.getBoundingClientRect();let a=Vr({left:8,top:8},s.width,Eo(this.body));a.cramped&&s.height>0&&(this.body.scrollIntoView?.({block:"nearest",behavior:"instant"}),a=Vr({left:8,top:8},s.width,Eo(this.body)));const o=e?null:this.chosen,i=o!==null&&this.work.followable(o)?o:null,r=this.element.ownerDocument.defaultView?.matchMedia?.("(pointer: coarse)").matches??!1,[l,c]=r?["tapping the search to narrow it","a tap elsewhere"]:["typing to narrow it","Escape"];this.say(e?`Choose what it feeds, ${l}; ${c} lets the conduit go.`:i!==null?`Choose what comes after ${this.titleOf(i)}, ${l}; ${c} closes the menu. It goes in after it, as Next puts what it offers.`:`Choose what to add, ${l}; ${c} closes the menu. What it needs is run to it once it is there.`),this.closeMenu=kp(this.body,{kinds:new Map([...n.kinds].filter(([,h])=>this.work.offers(h))),types:n.types},{left:a.left,top:a.top,...s.height>0&&{height:a.height},side:a.side},e&&{type:e.type,side:"output"},({kind:h,pin:d})=>{if(i!==null){const m=this.work.putAfter(i,h.name);if(m)return this.stepPut(m,i)}const u=h.role==="note";this.addedAlone(this.work.add(h.name,{x:0,y:0},e&&d!==void 0?{pin:d,from:{node:e.node,pin:e.pin}}:void 0,u&&o!==null?o:void 0),h.title),u&&this.query.element.querySelector('.lc-take[data-pin="text"] textarea')?.focus()},()=>{this.closeMenu=null,this.say()},void 0,void 0,()=>this.setting.told?.("search-none"))}add(){if(this.closeMenu)return this.closeMenu();this.offer()}put(){const e=this.work.now,n=this.layoutOf(e);return this.stood.set(e,n),this.last=n,n}layoutOf(e){return this.stood.get(e)??(e===this.work.original?Kt:this.last)}laid(){const e=[...this.schematic.querySelectorAll("[data-node]")].map(a=>({id:a.dataset.node??"",column:Number(a.dataset.column),row:Number(a.dataset.row),y:Number.parseFloat(a.style.top)||0})),s=(this.schematic.querySelector(".lc-world")?.dataset.rows??"").split(" ").filter(Boolean).map(a=>({top:Number(a.split(":")[0]),height:Number(a.split(":")[1])}));return{modules:e,rows:s}}arrange(e,n,s=n,a=""){const o=this.work.now,i={...o};this.stood.set(i,e),this.work.edit(i,a),this.work.tell(this.work.now===o?s:n)}carry(e,n){const s=e.clientY,a=this.laid(),o=a.modules.find(i=>i.id===n);o&&this.track(i=>{if(!this.moving&&Math.abs(i.clientY-s)<Bd)return;this.moving||this.closeMenu?.();const r=o.y+i.clientY-s,l=Rx(a.rows,r+ie.pad/2);this.moving={node:n,top:r,rows:l===o.row?this.put():Pd(a.modules,n,l),changed:l!==o.row},this.drawSchematic(),this.say("Let go to stand it on this row. A module keeps its column: the flow says which.")},i=>{const{moving:r}=this;return r?(this.moving=null,i.type==="pointercancel"||!r.changed?this.render():this.arrange(r.rows,Fd,(r.rows.get(n)??o.row)>o.row?La.below:La.above,`${this.titleOf(n)} put on another row`),!0):!1})}nudge(e){const n=this.laid(),s=n.modules.find(a=>a.id===this.chosen);s&&this.arrange(Pd(n.modules,s.id,s.row+e),Fd,e>0?La.below:La.above,`${this.titleOf(s.id)} put on another row`)}track(e,n){const s=this.element.ownerDocument,a=o=>{this.letGo?.(),n(o)&&(this.swallow=!0,setTimeout(()=>this.swallow=!1,0))};s.addEventListener("pointermove",e),s.addEventListener("pointerup",a),s.addEventListener("pointercancel",a),this.letGo=()=>{s.removeEventListener("pointermove",e),s.removeEventListener("pointerup",a),s.removeEventListener("pointercancel",a),this.letGo=null}}kindOf(e){return this.setting.kit.kinds.get(this.work.now.nodes.find(n=>n.id===e)?.kind??"")}titleOf(e){return this.work.now.nodes.find(n=>n.id===e)?.title??this.kindOf(e)?.title??e}under(e){return e.lifted?So(this.work.now,e.lifted.to,"input"):this.work.now}joining(){const{running:e}=this;if(!e)return null;const n=this.under(e),s=new Map(n.nodes.flatMap(a=>{const o=[...new Set(Gi(n,this.setting.kit,e.from,{node:a.id}).wires.map(i=>i.to.pin))];return o.length>0?[[a.id,o]]:[]}));return{from:{node:e.from.node,port:e.from.port},into:s,...e.at&&{at:e.at},...e.over&&{over:e.over},...e.lifted&&{lifted:e.lifted.to}}}endAt(e){if(!(e instanceof Element)||!this.schematic.contains(e))return null;const n=e.closest("[data-node]")?.dataset.node,s=e.closest(".lc-ins .lc-tab, .lc-row")?.dataset.pin;return n===void 0?null:{node:n,...s!==void 0&&{pin:s}}}pressed(e){if(this.swallow=!1,e.button!==0||this.running)return;const n=e.target.closest(".lc-tab"),s=e.target.closest("[data-node]")?.dataset.node,a=n?.dataset.pin;if(s===void 0)return;if(!n||a===void 0)return e.pointerType==="touch"?void 0:this.carry(e,s);const o=n.closest(".lc-ins")!==null,i=o?this.work.now.wires.find(h=>h.to.node===s&&h.to.pin===a):void 0;if(o&&!i)return;const r=n.classList.contains("lc-figure")&&(this.kindOf(s)?.outputs.length??0)>1,l=i?{node:i.from.node,pin:i.from.pin,port:i.from.pin}:{node:s,port:a,...!r&&{pin:a}};try{n.releasePointerCapture?.(e.pointerId)}catch{}const c={x:e.clientX,y:e.clientY};this.track(h=>{if(!this.running){if(Math.hypot(h.clientX-c.x,h.clientY-c.y)<Bd)return;this.closeMenu?.(),this.running={from:l,lifted:i??null,held:!0}}this.runTo(h)},h=>this.running?.held?(h.type==="pointercancel"?this.endRun():(this.runTo(h),this.drop(this.running.over??null,{x:h.clientX,y:h.clientY})),!0):!1)}runTo(e){const{running:n}=this;if(!n)return;const s=this.element.ownerDocument,a=this.schematic.getBoundingClientRect();a.width>0&&e.clientX>a.right-Rd?this.schematic.scrollLeft+=Dd:a.width>0&&e.clientX<a.left+Rd&&(this.schematic.scrollLeft-=Dd);const o=this.schematic.querySelector(".lc-world")?.getBoundingClientRect();n.at={x:Math.round(e.clientX-(o?.left??0)),y:Math.round(e.clientY-(o?.top??0))},n.over=this.endAt(s.elementFromPoint?.(e.clientX,e.clientY)??e.target),this.drawSchematic();const{over:i}=n;if(!i)return this.say(n.lifted?"Let go on a module to feed it instead, or where nothing stands to take the conduit out.":"Let go on a module that is lit to feed it, or where nothing stands for what could come next.");const r=Gi(this.under(n),this.setting.kit,n.from,i),l=this.titleOf(i.node);this.say(r.plain?`Let go to feed ${this.inputSaid(r.plain)} of ${l}.`:r.wires.length>0?`Let go, and say which input of ${l} it feeds.`:`Not there: ${r.refused}.`)}inputSaid(e){return this.kindOf(e.to.node)?.inputs.find(s=>s.name===e.to.pin)?.label||e.to.pin}outputSaid(e){const n=this.kindOf(e.from.node)?.outputs??[],s=n.find(a=>a.name===e.from.pin);return n.length>1?`${this.titleOf(e.from.node)} (${s?.label||e.from.pin})`:this.titleOf(e.from.node)}drop(e,n){const{running:s}=this;if(!s)return;const a=this.under(s);if(this.running=null,!e&&s.lifted)return this.work.edit(a,this.cutSaid(s.lifted)),this.work.tell("Conduit taken out. Undo brings it back.");if(!e){this.render();const i=this.kindOf(s.from.node)?.outputs.find(r=>r.name===s.from.port);s.held&&i&&this.offer({node:s.from.node,pin:i.name,type:i.type});return}const o=Gi(a,this.setting.kit,s.from,e);if(o.plain)return this.join(a,o.plain,s.lifted);if(this.render(),o.wires.length===0)return this.work.tell(`Not wired: ${o.refused}.`);this.askWhich(a,o.wires,s.lifted,n)}join(e,n,s){if(s!==null&&s.from.node===n.from.node&&s.from.pin===n.from.pin&&s.to.node===n.to.node&&s.to.pin===n.to.pin)return this.render();this.work.edit(yt(e,n),this.feedsSaid(n)),this.choose(n.to.node),this.work.tell(this.fedSaid(n))}readFrom(e){this.work.edit(yt(this.work.now,e),this.feedsSaid(e)),this.work.tell(this.fedSaid(e))}fedSaid(e){return`${this.outputSaid(e)} now feeds ${this.inputSaid(e)} of ${this.titleOf(e.to.node)}.`}feedsSaid(e){return`${this.outputSaid(e)} feeds ${this.inputSaid(e)} of ${this.titleOf(e.to.node)}`}cutSaid(e){return`conduit into ${this.inputSaid(e)} of ${this.titleOf(e.to.node)} taken out`}askWhich(e,n,s,a){const{asked:o,choices:i}=Bx(e,this.setting.kit,n),r=this.body.getBoundingClientRect();this.say("Say which, at the pads; Escape lets the conduit go."),this.closeMenu=Vx(this.body,{left:Math.max(8,Math.min(a.x-r.left,r.width-260))+this.body.scrollLeft,top:Math.max(8,a.y-r.top)+this.body.scrollTop},o,i,l=>{const c=n[l];c&&this.join(e,c,s)},()=>{this.closeMenu=null,this.say()})}feed(e,n){const{running:s}=this;this.closeMenu?.(),this.running=s&&!s.held&&s.from.node===e&&s.from.pin===n?null:{from:{node:e,pin:n,port:n},lifted:null,held:!1},this.render()}cut(e,n){this.work.edit(So(this.work.now,{node:e,pin:n},"input"),this.cutSaid({to:{node:e,pin:n}})),this.work.tell("Conduit taken out. Undo brings it back.")}endRun(){this.letGo?.(),this.running=null,this.render()}toggleText(){this.toggle("text",e=>xp(this.body,{text:this.work.text(),draft:this.work.draft,kit:this.setting.kit,chosen:this.chosen===null?[]:[this.chosen]},{applied:n=>this.rewrite(n),kept:n=>this.work.keep(n)},e)),this.panels.kind==="text"&&this.setting.told?.("text")}rewrite(e){this.last=new Map(this.laid().modules.map(n=>[n.id,n.row])),this.work.rewrite(e)}toggle(e,n){const s=this.keys[e];this.panels.toggle(e,n,a=>s.setAttribute("aria-expanded",String(a))),this.panels.kind===e&&this.body.lastElementChild?.scrollIntoView?.({block:"nearest"})}async share(){const e=this.work.link();try{await this.setting.copy(e),this.work.tell("A link to this blueprint, as it is now, is copied: whoever opens it sees it so.")}catch{this.work.tell(e)}}toggleExamples(){const{work:e}=this;this.toggle("examples",n=>sp(this.body,e.examples,e.example,s=>this.open(s),n,s=>e.mine(s),{isYours:s=>e.isYours(s),rename:(s,a)=>this.rename(s,a),throwAway:s=>this.throwAway(s)}))}toggleNew(){const e=this.work.sources().map(n=>({kind:n.name,title:n.title,summary:n.summary,shelf:n.shelf}));this.toggle("new",n=>op(this.body,e,s=>this.begin(s),n))}begin(e){this.forgetHand(),this.last=Kt,this.work.begin(e),this.tellAbout(),this.focus.relabel(),this.choose(this.work.now.nodes[0]?.id??null)}pictured(e){this.focus.open&&this.board.reveal(e)}rename(e,n){this.work.rename(e,n),this.tellAbout(),this.focus.relabel()}throwAway(e){const n=e===this.work.example;n&&(this.forgetHand(),this.last=Kt),this.work.throwAway(e),this.tellAbout(),n&&this.focus.relabel()}flip(e){const{examples:n}=this.work,s=n.indexOf(this.work.example),a=n[(s+e+n.length)%n.length];a&&this.open(a)}toggleHelp(){this.toggle("help",e=>ap(this.body,{label:"How this display is worked",lines:a2,className:"lc-help"},e))}toggleFlow(){this.flowing=!this.flowing,this.showFlow()}showFlow(){this.element.classList.toggle("flowing",this.flowing&&this.onScreen),this.keys.flow.setAttribute("aria-pressed",String(this.flowing))}focusChanged(){const{open:e}=this.focus;e||this.putAway(),this.board.onTheWholeWindow(e),this.keys.back.hidden=!e,this.keys.new.hidden=!e,this.keys.full.hidden=e,this.keys.browserFull.hidden=!e||!this.focus.browserFullOffered,this.keys.browserFull.setAttribute("aria-pressed",String(this.focus.browserFull))}listen(){this.status.addEventListener("click",()=>this.status.classList.toggle("whole")),this.schematic.addEventListener("pointerdown",e=>this.pressed(e)),this.schematic.addEventListener("click",e=>{if(this.swallow)return void(this.swallow=!1);if(this.running)return this.drop(this.endAt(e.target),{x:e.clientX,y:e.clientY});const n=e.target?.closest("[data-node]");this.choose(n?.dataset.node&&n.dataset.node!==this.chosen?n.dataset.node:null)}),this.element.addEventListener("keydown",e=>{if(e.key==="Escape"){!e.defaultPrevented&&!e.isComposing&&this.dismiss()&&e.preventDefault();return}const n=o=>{const i=e.target.closest(o);return i!==null&&i!==this.element},s=n("[role=dialog]")?"panel":n("input, select, textarea, [contenteditable]")?"field":"canvas",a=Sp(e,s);if(a==="undo")this.work.undo();else if(a==="redo")this.work.redo();else{if(s!=="canvas")return;if((e.key==="Delete"||e.key==="Backspace")&&this.chosen!==null)this.remove(this.chosen);else if(e.altKey&&(e.key==="ArrowDown"||e.key==="ArrowUp")&&this.chosen!==null)this.nudge(e.key==="ArrowDown"?1:-1);else return}e.preventDefault()})}}const i2={name:"lcars",flags:[{name:"lcars",description:"the blueprints as a starship's display: modules on a grid and pads to press, conduits run and modules moved by hand"}],benches:{lcars:t=>new o2(t)}},_e={N:1,S:2,E:4,W:8};function Lp(t){const{width:e,height:n,cells:s,links:a}=t,o=e*n-1,i=new Map([[0,-1]]),r=[0];for(let c=0;c<r.length;c+=1){const h=r[c];if(h===o)break;const d=h%e,u=Math.floor(h/e),m=s[h],f=[];m&_e.E&&d+1<e&&f.push(h+1),m&_e.W&&d>0&&f.push(h-1),m&_e.N&&u+1<n&&f.push(h+e),m&_e.S&&u>0&&f.push(h-e);const p=a.get(h);p!==void 0&&a.get(p)===h&&f.push(p);for(const g of f)i.has(g)||(i.set(g,h),r.push(g))}if(!i.has(o))return null;const l=[];for(let c=o;c!==-1;c=i.get(c))l.unshift({x:c%e,y:Math.floor(c/e)});return l}function Pp(t){const e=Lp(t);if(!e)return"There is no way out: the only one ran through a sphere that leads nowhere.";const n=e.slice(1).filter((a,o)=>Math.abs(a.x-e[o].x)+Math.abs(a.y-e[o].y)>1).length,s=n===0?"touches no sphere":`jumps through ${n===1?"one sphere":`${n} spheres`}`;return`The way out is ${e.length} rooms long, and ${s}.`}const Wd=0x5deece66dn,r2=0xbn,Hd=(1n<<48n)-1n;class l2{seed;constructor(e){this.seed=(BigInt(e)^Wd)&Hd}nextInt(e){if((e&-e)===e)return Number(BigInt(e)*BigInt(this.next(31))>>31n);for(;;){const n=this.next(31),s=n%e;if((n-s+(e-1)|0)>=0)return s}}next(e){return this.seed=this.seed*Wd+r2&Hd,Number(BigInt.asIntN(32,this.seed>>BigInt(48-e)))}}const qd=16,h2=[["N","E","W","S"],["W","S","E","N"],["S","E","W","N"]],c2={N:[0,1,"S"],S:[0,-1,"N"],E:[1,0,"W"],W:[-1,0,"E"]};function Fp(t,e,n,{spheres:s=!0}={}){const a=new l2(n),o=new Array(t*e).fill(0),i=new Map,r=[],l=(d,u)=>d+u*t;function c(d,u){r.push({x:d,y:u}),s&&a.nextInt(10)<1&&h(d,u);for(const m of h2[a.nextInt(3)]){const[f,p,g]=c2[m],w=d+f,b=u+p;w<0||b<0||w>=t||b>=e||o[l(w,b)]!==0||(o[l(d,u)]|=_e[m],o[l(w,b)]=_e[g],c(w,b),r.push({x:d,y:u}))}}function h(d,u){const m=a.nextInt(t),f=a.nextInt(e);o[l(m,f)]===0&&(o[l(d,u)]|=qd,o[l(m,f)]=qd,i.set(l(d,u),l(m,f)),i.set(l(m,f),l(d,u)),c(m,f),r.push({x:d,y:u}))}return c(0,0),o[l(0,0)]|=_e.S,o[l(t-1,e-1)]|=_e.N,{width:t,height:e,cells:o,links:i,path:r}}const Ee=10,Fa=4;function Bp(t,{trail:e,way:n}={}){const{width:s,height:a,cells:o,links:i}=t,r=w=>Fa+w*Ee,l=w=>Fa+(a-1-w)*Ee,c=({x:w,y:b})=>[r(w)+Ee/2,l(b)+Ee/2],h=[];for(let w=0;w<a;w+=1)for(let b=0;b<s;b+=1){const v=o[b+w*s];v&_e.S||h.push(`M${r(b)} ${l(w)+Ee}h${Ee}`),v&_e.W||h.push(`M${r(b)} ${l(w)}v${Ee}`),w===a-1&&!(v&_e.N)&&h.push(`M${r(b)} ${l(w)}h${Ee}`),b===s-1&&!(v&_e.E)&&h.push(`M${r(b)+Ee} ${l(w)}v${Ee}`)}const d=new Map;let u=0;const m=[...i].map(([w,b])=>{const v=i.get(b)===w;if(!v)u+=1;else if(!d.has(w)){const T=String.fromCharCode(97+d.size/2%26);d.set(w,T).set(b,T)}const[k,x]=c({x:w%s,y:Math.floor(w/s)});return`<circle class="sphere${v?"":" dead"}" cx="${k}" cy="${x}" r="${Ee*.3}"/><text class="letter" x="${k}" y="${x}">${v?d.get(w):"×"}</text>`}),f=w=>w.map((b,v)=>{const k=w[v-1];return`${k&&Math.abs(b.x-k.x)+Math.abs(b.y-k.y)===1?"L":"M"}${c(b).join(" ")}`}).join(""),p=[];if(n&&p.push(`<path class="way" d="${f(n)}"/>`),e!==void 0&&e>0){const w=t.path.slice(0,e),[b,v]=c(w[w.length-1]);p.push(`<path class="trail" d="${f(w)}"/>`,`<circle class="walker" cx="${b}" cy="${v}" r="${Ee*.22}"/>`)}return`<svg class="maze" role="img" aria-label="${`A ${s} by ${a} maze with ${i.size} sphere${i.size===1?"":"s"}`+(u?`, ${u} leading nowhere`:"")+"."}" viewBox="0 0 ${s*Ee+2*Fa} ${a*Ee+2*Fa}">`+p.join("")+`<path class="walls" d="${h.join("")}"/>`+m.join("")+"</svg>"}const Ln={size:7,seed:543},d2=100;function u2(t){let e,n=0,s=!1,a=null;const o=y("div",{class:"figure"}),i=y("p",{class:"status"}),r=y("output",{},String(Ln.size)),l=y("input",{type:"range",min:5,max:30,step:1,value:Ln.size,oninput:()=>f()}),c=y("input",{type:"number",value:Ln.seed,onchange:()=>f()}),h=y("input",{type:"checkbox",checked:!0,onchange:()=>f()}),d=y("button",{type:"button",onclick:()=>a?g():p()},"walk the camera"),u=y("button",{type:"button",onclick:()=>w()},"show the way out");function m(){o.innerHTML=Bp(e,{trail:n,way:s?Lp(e):null})}function f(){g(),n=0,r.textContent=l.value,e=Fp(Number(l.value),Number(l.value),Number(c.value),{spheres:h.checked}),i.textContent=Pp(e),m()}function p(){n>=e.path.length&&(n=0),d.textContent="stop",a=setInterval(()=>{n+=1,m(),n>=e.path.length&&g()},d2)}function g(){a&&clearInterval(a),a=null,d.textContent="walk the camera"}function w(){s=!s,u.textContent=s?"hide the way out":"show the way out",m()}const b=y("button",{type:"button",onclick:()=>(c.value=String(Math.floor(Math.random()*1e6)),f())},"another"),v=y("div",{class:"dials"},y("label",{},"Rooms a side: ",r,l),y("label",{},"Seed: ",c,b),y("label",{},h," spheres, as on 20 May (unticked: 13 May)"));return t.replaceChildren(y("div",{class:"maze-app"},o,i,y("div",{class:"row"},d,u),v)),f(),g}const m2=()=>{const t=Fp(Ln.size,Ln.size,Ln.seed);return`<div class="maze-app"><div class="figure">${Bp(t)}</div><p class="status">${Pp(t)}</p></div>`},f2={name:"maze",apps:{maze:u2},stills:{maze:m2}};function p2(t,e){let n=Array.from({length:e.length+1},(s,a)=>a);for(let s=1;s<=t.length;s+=1){const a=[s];for(let o=1;o<=e.length;o+=1){const i=(n[o-1]??0)+(t[s-1]===e[o-1]?0:1);a[o]=Math.min(i,(n[o]??0)+1,(a[o-1]??0)+1)}n=a}return n[e.length]??0}function g2(t,e){if(e.includes(t))return t;let n=null,s=1/0;for(const a of e){const o=p2(t,a);o<s&&([n,s]=[a,o])}return n}const w2=/[\p{L}\p{M}\p{N}']+|[.,!?;:]/gu,y2=/\]\([^)]*\)|^---[\s\S]*?\n---|[#*_`>\[\]|]|::[a-z-]+/gm;function No(t){return t.normalize("NFKC").replace(y2," ").toLowerCase().match(w2)??[]}const Ba=" ";class Zr{constructor(e,n){this.memory=n;const s=No(e),a=new Map;for(const o of s)a.set(o,(a.get(o)??0)+1);this.vocabulary=[...a.keys()],this.commonest=[...a].reduce((o,i)=>o&&o[1]>=i[1]?o:i,null)?.[0]??null;for(let o=1;o<s.length;o+=1)for(let i=1;i<=n&&i<=o;i+=1){const r=s.slice(o-i,o).join(Ba),l=this.followers.get(r)??new Map;l.set(s[o]??"",(l.get(s[o]??"")??0)+1),this.followers.set(r,l)}}memory;vocabulary;commonest;followers=new Map;after(e){for(let n=Math.min(this.memory,e.length);n>=1;n-=1){const s=e.slice(-n),a=this.followers.get(s.join(Ba));if(a)return{context:s,candidates:zd(a)}}return{context:[],candidates:[]}}transitions(){return[...this.followers].filter(([e])=>e.split(Ba).length===this.memory).flatMap(([e,n])=>zd(n).map(s=>({context:e.split(Ba),...s}))).sort((e,n)=>n.probability-e.probability||n.count-e.count)}}function zd(t){const e=[...t.values()].reduce((n,s)=>n+s,0);return[...t].map(([n,s])=>({word:n,count:s,probability:s/e})).sort((n,s)=>s.count-n.count)}function b2(t,e){let n=e();for(const s of t)if(n-=s.probability,n<=0)return s.word;return t[t.length-1]?.word??null}function Gd(t){return t.reduce((e,n)=>e===""||/^[.,!?;:]$/.test(n)?e+n:`${e} ${n}`,"")}function Rp(t,e){if(e<=0)return t.map((a,o)=>({...a,probability:o===0?1:0}));const n=t.map(a=>a.probability**(1/e)),s=n.reduce((a,o)=>a+o,0);return t.map((a,o)=>({...a,probability:(n[o]??0)/s}))}const Ui=40,_d=8,Yi=t=>`${Math.round(t*100)}%`;function Dp(t,e,n){const{context:s,candidates:a}=t.after(e),o=a.slice(0,_d),i=Rp(a,n).slice(0,_d),r=a.reduce((p,{count:g})=>p+g,0),l=e.slice(0,e.length-s.length),c=`<p class="written">${A(Gd(l))}${l.length&&s.length?" ":""}${s.length?`<mark>${A(Gd(s))}</mark>`:""}<span class="caret"></span></p>`,h=o.length?`<ol class="offered">${o.map(({word:p,count:g,probability:w},b)=>{const v=i[b]?.probability??0;return`<li><button type="button" data-word="${A(p)}" title="seen ${g} of ${r} times: ${Yi(w)} as learnt"><span class="word">${A(p)}</span><span class="chance" style="--p:${v.toFixed(3)}"></span><span class="figure">${Yi(v)}</span></button></li>`}).join("")}</ol>`:`<p class="offered">It never saw anything follow “${A(e[e.length-1]??"")}”. This is where it stops.</p>`,d=p=>s.length===t.memory&&p.context.join(" ")===s.join(" "),u=t.transitions(),m=[...u.filter(d),...u.filter(p=>!d(p))].slice(0,Ui).map(p=>`<tr${d(p)?' class="now"':""}><td>${A(p.context.join(" "))}</td><td>${A(p.word)}</td><td>${p.count}</td><td>${Yi(p.probability)}</td></tr>`).join(""),f=`<table class="learnt"><caption>What it learnt: ${u.length} transitions between ${t.vocabulary.length} words${u.length>Ui?`, the first ${Ui} shown`:""}</caption><thead><tr><th>after</th><th>comes</th><th>seen</th><th>chance</th></tr></thead><tbody>${m}</tbody></table>`;return`<div class="next-word">${c}<h4>What may come next</h4>${h}${f}</div>`}const ro="The cat is happy. The dog is glad. The cat sleeps. The dog plays. The cat eats. The dog runs. The car is fast. The car goes far.",v2=350;function k2(t,{site:e}){const n={small:()=>ro,site:()=>e.pages.map($=>$.body).join(`

`),own:()=>h.value};let s=new Zr(ro,1),a=No("the"),o=null;const i=y("div"),r=($,M)=>y("option",{value:$},M),l=y("select",{onchange:()=>w()},r("small","eight short sentences"),r("site","this website"),r("own","your own text")),c=y("select",{onchange:()=>w()},r(1,"one word back"),r(2,"two words back"),r(3,"three words back")),h=y("textarea",{rows:5,hidden:!0,placeholder:"Paste any text here. The longer, the better it pretends.",oninput:()=>w()}),d=y("output",{},"1"),u=y("input",{type:"range",min:0,max:2,step:.1,value:1,oninput:()=>p()}),m=y("input",{type:"text",value:"the",onchange:()=>g()}),f=y("button",{type:"button",onclick:()=>o?k():v()},"write");function p(){d.textContent=u.value,i.innerHTML=Dp(s,a,Number(u.value))}function g(){k();const $=No(m.value).flatMap(M=>g2(M,s.vocabulary)??[]);a=$.length?$:s.commonest?[s.commonest]:[],p()}function w(){h.hidden=l.value!=="own",s=new Zr(n[l.value]?.()??ro,Number(c.value)),g()}function b(){const $=b2(Rp(s.after(a).candidates,Number(u.value)),Math.random);return $===null?!1:(a=[...a,$],p(),!0)}function v(){f.textContent="stop",o=setInterval(()=>{b()||k()},v2)}function k(){o&&clearInterval(o),o=null,f.textContent="write"}i.addEventListener("click",$=>{const M=$.target?.closest("[data-word]")?.getAttribute("data-word");M&&(a=[...a,M],p())});const x=y("div",{class:"dials"},y("label",{},"It has read",l),y("label",{},"It looks",c),y("label",{},"Temperature: ",d,u),y("label",{},"Start from",m)),T=y("div",{class:"row"},y("button",{type:"button",onclick:()=>{b()}},"next word"),f,y("button",{type:"button",onclick:()=>g()},"start over"));return t.replaceChildren(x,h,T,i),p(),k}const $2=()=>Dp(new Zr(ro,1),No("the"),1),x2={name:"next-word",apps:{"next-word":k2},stills:{"next-word":$2}},Ji={"string-cache-map":"a WeakMap replacement for string keys, with a bounded cache behind it","async-barrier":"a helper that makes async/await tests say what they wait for","spy-middleware":"a Redux middleware for spying on actions in tests","grunt-frontmatter":"a Grunt task: many files with YAML front matter into one JSON","object-canonical-keys":"always the same array of keys for the same keys, so comparisons stay cheap","async-deferrer":"one function that returns a promise, or resolves it"},Ud=160,Ki=28,lo=t=>t.toLocaleString("en-US");function Vi(t,e){const n=Math.max(1,...t.map(e)),s=Ud/t.length,a=t.map((o,i)=>{const r=e(o)/n*(Ki-2);return`<rect x="${(i*s+1).toFixed(1)}" y="${(Ki-r).toFixed(1)}" width="${(s-2).toFixed(1)}" height="${r.toFixed(1)}"><title>${o}: ${lo(e(o))}</title></rect>`}).join("");return`<svg class="spark" viewBox="0 0 ${Ud} ${Ki}" role="img" aria-label="Downloads a year, ${t[0]} to ${t[t.length-1]}">${a}</svg>`}function Wp(t){const e=Object.keys(t.years).sort(),n=h=>d=>t.years[d]?.[h]??0,s=h=>e.reduce((d,u)=>d+h(u),0),a=Object.keys(Ji).sort((h,d)=>s(n(d))-s(n(h))),o=[...new Set(e.flatMap(h=>Object.keys(t.years[h]??{})))].filter(h=>!(h in Ji)),i=h=>o.reduce((d,u)=>d+n(u)(h),0),r=h=>Object.values(t.years[h]??{}).reduce((d,u)=>d+u,0),l=a.filter(h=>s(n(h))>0).map(h=>`<tr><th scope="row"><a href="https://www.npmjs.com/package/${h}"><code>${h}</code></a><span>${Ji[h]}</span></th><td>${Vi(e,n(h))}</td><td>${lo(s(n(h)))}</td></tr>`).join(""),c=o.length?`<tr><th scope="row">the other ${o.length}<span>mostly AngularJS and Redux helpers written for one project each</span></th><td>${Vi(e,i)}</td><td>${lo(s(i))}</td></tr>`:"";return`<figure class="packages"><table class="packages"><thead><tr><th>package</th><th>${e[0]} to ${e[e.length-1]}, a bar a year</th><th>downloads</th></tr></thead><tbody>${l}${c}</tbody><tfoot><tr><th scope="row">all of them</th><td>${Vi(e,r)}</td><td>${lo(s(r))}</td></tr></tfoot></table></figure>`}function S2(t){if(t.querySelector("figure"))return;const e=El(t,"/data/npm/index.json");fetch("/data/npm/downloads.json").then(n=>n.json()).then(n=>{t.innerHTML=Wp(n),t.append(e)}).catch(()=>{t.textContent="The download counts did not arrive. The rest of the page does not depend on them."})}const Xi=["string-cache-map","async-barrier","spy-middleware","grunt-frontmatter","object-canonical-keys","gherkin-genie","async-deferrer","egg-hatchery","angular-tags","class-strict","micro-egg-hatchery","node-dio","ducks-middleware","drpx-updateable","generator-drpx","grunt-ngtags","teal-redux-egg","ducks-reducer","drpx-storage-mocks","strict-classes","ngtags","redux-egg","esmoquin","drpx-storage","dio-provider","drpx-components","grunt-angular-tags","drpx-bind-angular","drpx-toggle","drpx-id","drpx-seo","drpx-otherwisehome","drpx-class-route","drpx-transcludeto"],Zi="downloads.json",T2={name:"npm",directory:"public/data/npm",firstYear:2015,files:[Zi],about:{measures:"downloads a year of the npm packages published as drpicox",attribution:"npm, Inc. Download counts of the public registry.",dataset:"https://github.com/npm/registry/blob/main/docs/download-counts.md",packages:Xi},requestsFor(t){return[`https://api.npmjs.org/downloads/point/${t}-01-01:${t}-12-31/${Xi.join(",")}`]},withYear(t,e,n){const s=n[0],a=Object.entries(typeof s=="object"&&s!==null?s:{}).flatMap(([o,i])=>{const r=i?.downloads;return Xi.includes(o)&&typeof r=="number"&&r>0?[[o,r]]:[]});if(a.length===0)throw new Error("the registry did not answer with downloads");return{[Zi]:{years:{...t[Zi]?.years,[e]:Object.fromEntries(a)}}}}},M2=t=>Wp(JSON.parse(t("/data/npm/downloads.json")))+Go(JSON.parse(t("/data/npm/index.json"))),A2={name:"packages",apps:{packages:S2},stills:{packages:M2},sources:[T2]},E2={node:{a:"a box",one:"box",many:"boxes"},input:{a:"a setting",one:"setting",many:"settings"},output:{a:"an answer",one:"answer",many:"answers"},pin:{a:"a dot",one:"dot",many:"dots"},wire:{a:"a connection",one:"connection",many:"connections",verb:"connect",done:"connected",from:"to",into:"to",outOf:"from"},dial:{a:"a setting",one:"setting",many:"settings",verb:"set",does:"sets",done:"set",asNode:"a Setting box"},canvas:{one:"drawing",the:"the drawing",on:"in the drawing"},board:{one:"answers",the:"the answers",on:"among the answers"},plainTitles:!0},O2={name:"plain",flags:[{name:"plain",description:"the blueprints in plain words: box, setting and answer, where the canvas says node, pin and wire"}],words:{plain:E2}},I2={name:"portfolio",flags:[{name:"portfolio",description:"the lists with pictures as cards, the width of a program",trial:.5}]},C2=/^\s*\* (.*)$/,N2=/^#{1,6} /;function j2(t){let e="";const n=[],s={s:0,n:0},a=r=>e+=e===""?r.toLowerCase():r[0].toUpperCase()+r.slice(1).toLowerCase(),o=(r,l)=>{s[l]+=1;const c=/shouldBe/i.test(e)&&!n.some(h=>h.name==="expected");n.push({value:r,name:c?"expected":`${l}${s[l]}`})},i=t.matchAll(/([A-Za-z]+)|("[^"]+")|(\d+)/g);for(const[,r,l,c]of i)r?a(r):l?(o(l,"s"),a("S")):c&&(o(c,"n"),a("N"));return{name:e,args:n}}const L2=["there","is","are","has","have","need","needs"],ss=(t,e)=>new RegExp(`\\b${e}\\b`,"i").test(t);function P2(t,e){if(t.length===0)return[{line:e,message:'does not have any executable instruction by tests. Post lines that run must begin with " * ".'}];if(!t.some(a=>/should/i.test(a.name)))return[{line:t[t.length-1].line,message:'does not have any executable instruction that contains "should": at least one line must test that the outcome is the expected.'}];for(const a of t){const o=L2.find(i=>ss(a.text,i));if(o&&!ss(a.text,"given")&&!ss(a.text,"should"))return[{line:a.line,message:`has an instruction with the word "${o}" but no "should" or "given". Add "given" if it sets up, or "should" if it checks a result.`}]}const n=t.find(a=>ss(a.text,"given")&&ss(a.text,"should"));if(n)return[{line:n.line,message:'has an instruction with the word "given" and "should" at the same time. Keep "given" for a setup, "should" for an assertion.'}];if(t.some(a=>a.name===""))return[{line:t.find(a=>a.name==="").line,message:"has an instruction with no words in it."}];const s=t[t.length-1];return/should/i.test(s.name)?[]:[{line:s.line,message:'the last instruction must contain "should": a post ends by checking what it set out to show.'}]}function F2(t){const[e="",...n]=t.replace(/\.md$/,"").split("_");return`Post_${e.replace(/-/g,"")}_${n.map(s=>s[0].toUpperCase()+s.slice(1)).join("")}_Context`}function Hp(t,e){const n=t.replace(/^---[\s\S]*?\n---\n/,m=>m.replace(/[^\n]/g,"")).split(`
`),s=n.find(m=>/^# /.test(m))?.slice(2).trim()??e,a=F2(e),o=[],i=[];n.forEach((m,f)=>{const p=C2.exec(m);if(p){const{name:g,args:w}=j2(p[1]??""),b=`${g}(${w.map(v=>v.value).join(", ")})`;o.push({line:f+1,text:m.trim(),name:g,args:w,call:b}),i.push(`  await context.${b};	// ${m.trim()}`)}else N2.test(m)&&i.push("",`  // ${m.trim()}`)});const r=Math.max(0,...i.map(m=>m.indexOf("	"))),l=i.map(m=>m.includes("	")?m.replace("	"," ".repeat(r-m.indexOf("	")+1)):m),c=["// !!! IMPORTANT !!!","// This test file is AUTOGENERATED by yarn create-tests","// DO NOT MODIFY manually.","",`test("${e}", async () => {`,`  const context = new ${a}();`,"  await context.beforeTest();",...l,"","  await context.afterTest();","});",""].join(`
`),h=new Set,d=o.filter(m=>!h.has(m.name)&&h.add(m.name)),u=[`export class ${a} {`,"  async beforeTest() {}","",...d.flatMap(m=>[`  async ${m.name}(${m.args.map(f=>f.name).join(", ")}) {`,"    // TODO","  }",""]),"  async afterTest() {}","}",""].join(`
`);return{title:s,className:a,steps:o,test:c,context:u,problems:P2(o,n.length)}}const ys=[{file:"2022-07-15_hello_blog.md",label:"Hello Blog — the first post of the course",markdown:`---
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
`}],Zo=t=>new Set(t.split(/\s+/).filter(Boolean)),B2=Zo(`
  var let const function return if else for while do break continue new this
  true false null undefined class extends import export from default async await
  throw try catch finally typeof instanceof in of switch case delete void yield`),R2=Zo(`
  auto break case char const continue default do double else enum extern float for goto if
  inline int long register restrict return short signed sizeof static struct switch typedef
  union unsigned void volatile while NULL true false`),D2=Zo(`
  abstract assert boolean break byte case catch char class const continue default do double
  else enum extends final finally float for goto if implements import instanceof int interface
  long native new package private protected public return short static strictfp super switch
  synchronized this throw throws transient try var void volatile while true false null`),W2=Zo(`
  AND AS CASE CLS CONST DECLARE DEFDBL DIM DO DOUBLE ELSE END EXIT FOR FUNCTION IF IS
  LOCATE LOOP NEXT NOT OR PRINT RANDOMIZE SCREEN SELECT SHARED STATIC STEP SUB THEN TO
  UNTIL WHILE OPTION BASE`);function fe(t,e){return`<span class="hl-${t}">${A(e)}</span>`}function zl(t,e,n){for(let s=e+1;s<t.length;s+=1)if(t[s]==="\\")s+=1;else if(t[s]===n)return s+1;return t.length}function Qi(t,e,n){let s="",a=0;for(;a<t.length;){const o=t.slice(a);let i;const r=t.lastIndexOf(`
`,a-1)+1,l=/^\s*$/.test(t.slice(r,a));if(o.startsWith("//")||n&&o[0]==="#"&&l){const c=t.indexOf(`
`,a),h=c<0?t.length:c;s+=fe(o[0]==="#"?"a":"c",t.slice(a,h)),a=h}else if(o.startsWith("/*")){const c=t.indexOf("*/",a+2),h=c<0?t.length:c+2;s+=fe("c",t.slice(a,h)),a=h}else if(o[0]==='"'||o[0]==="'"||o[0]==="`"){const c=zl(t,a,o[0]??"");s+=fe("s",t.slice(a,c)),a=c}else if(i=/^[A-Za-z_$][\w$]*/.exec(o)){const c=i[0];s+=e.has(c)?fe("k",c):A(c),a+=c.length}else(i=/^\d+(?:\.\d+)?/.exec(o))?(s+=fe("n",i[0]),a+=i[0].length):(s+=A(o[0]??""),a+=1)}return s}function H2(t){let e="",n=0;for(;n<t.length;){const s=t.slice(n);let a;if(s.startsWith("%")){const o=t.indexOf(`
`,n),i=o<0?t.length:o;e+=fe("c",t.slice(n,i)),n=i}else if(s.startsWith("/*")){const o=t.indexOf("*/",n+2),i=o<0?t.length:o+2;e+=fe("c",t.slice(n,i)),n=i}else if(s[0]==="'"){const o=zl(t,n,"'");e+=fe("s",t.slice(n,o)),n=o}else if(s.startsWith("-->")||s.startsWith(":-")){const o=s.startsWith("-->")?"-->":":-";e+=fe("k",o),n+=o.length}else(a=/^[A-Z_][\w]*/.exec(s))?(e+=fe("a",a[0]),n+=a[0].length):(a=/^[a-z][\w]*/.exec(s))?(e+=A(a[0]),n+=a[0].length):(e+=A(s[0]??""),n+=1)}return e}function q2(t){let e="",n=0;for(;n<t.length;){const s=t.slice(n);let a;if(s[0]==="'"||/^REM\b/i.test(s)){const o=t.indexOf(`
`,n),i=o<0?t.length:o;e+=fe("c",t.slice(n,i)),n=i}else if(s[0]==='"'){const o=t.indexOf('"',n+1),i=o<0?t.length:o+1;e+=fe("s",t.slice(n,i)),n=i}else(a=/^[A-Za-z_][\w]*[$!#%&]?/.exec(s))?(e+=W2.has(a[0].toUpperCase())?fe("k",a[0]):A(a[0]),n+=a[0].length):(a=/^\d+(?:\.\d+)?/.exec(s))?(e+=fe("n",a[0]),n+=a[0].length):(e+=A(s[0]??""),n+=1)}return e}function z2(t){let e="",n=0;for(;n<t.length;){const s=t.slice(n);if(s.startsWith("<!--")){const o=t.indexOf("-->",n+4),i=o<0?t.length:o+3;e+=fe("c",t.slice(n,i)),n=i;continue}const a=/^<(\/?)([A-Za-z][\w-]*)/.exec(s);if(!a){const o=t.indexOf("<",n+1),i=o<0?t.length:o;e+=A(t.slice(n,i)),n=i;continue}for(e+=`&lt;${a[1]}${fe("t",a[2]??"")}`,n+=a[0].length;n<t.length&&t[n]!==">";){const o=t.slice(n);let i;if(i=/^\s+/.exec(o))e+=i[0],n+=i[0].length;else if(i=/^[A-Za-z_:][\w:.-]*/.exec(o))e+=fe("a",i[0]),n+=i[0].length;else if(o[0]==="="&&(o[1]==='"'||o[1]==="'")){const r=zl(t,n+1,o[1]??"");e+=`=${fe("s",t.slice(n+1,r))}`,n=r}else e+=A(o[0]??""),n+=1}t[n]===">"&&(e+="&gt;",n+=1)}return e}const G2=/^(\s*)(Feature:|Background:|Scenario Outline:|Scenario:|Example:|Examples:|Rule:|Given|When|Then|And|But|\*)(?=\s|$)/;function _2(t){return t.split(`
`).map(e=>{const n=e.trimStart(),s=e.slice(0,e.length-n.length);if(n.startsWith("#"))return s+fe("c",n);if(n.startsWith("@"))return s+fe("a",n);const a=G2.exec(e),o=a?s+fe("k",a[2]??""):"",i=a?e.slice(a[0].length):e;return a?o+i.split(/("[^"]*"|\b\d+(?:\.\d+)?\b)/).map(r=>/^"/.test(r)?fe("s",r):/^\d/.test(r)?fe("n",r):A(r)).join(""):A(e)}).join(`
`)}function We(t,e){return e==="js"||e==="javascript"?Qi(t,B2,!1):e==="c"?Qi(t,R2,!0):e==="java"?Qi(t,D2,!1):e==="prolog"?H2(t):e==="html"?z2(t):e==="basic"?q2(t):e==="gherkin"||e==="feature"?_2(t):A(t)}function qp(t,e){return`<div class="compiled">${t.problems.length?`<div class="refused"><strong>${A(e)}</strong> line ${t.problems[0].line}: ${A(t.problems[0].message)}<br>The tests are not written until the post is fixed.</div>`:""}<h4>${A(e.replace(/\.md$/,""))} → the test, never edited by hand</h4><pre><code>${We(t.test,"js")}</code></pre><h4>→ the context, written once and filled in by the coder</h4><pre><code>${We(t.context,"js")}</code></pre></div>`}function U2(t){const e=y("div"),n=y("textarea",{class:"post",spellcheck:!1,rows:28,oninput:()=>i()}),s=y("input",{type:"text",value:ys[0].file,oninput:()=>i()}),a=y("select",{onchange:()=>o(Number(a.value))},...ys.map((r,l)=>y("option",{value:l},r.label)));function o(r){const l=ys[r]??ys[0];n.value=l.markdown,s.value=l.file,i()}function i(){e.innerHTML=qp(Hp(n.value,s.value),s.value)}t.replaceChildren(y("div",{class:"row"},y("label",{},"Post ",a),y("label",{},"File ",s)),y("div",{class:"post-tests"},n,e)),o(0)}const Y2=()=>{const t=ys[0];return`<div class="post-tests"><pre class="post">${t.markdown.replace(/&/g,"&amp;").replace(/</g,"&lt;")}</pre>${qp(Hp(t.markdown,t.file),t.file)}</div>`},J2={name:"post-tests",apps:{"post-tests":U2},stills:{"post-tests":Y2}},Ra=t=>t.outputs?.table,Yd=(t,e)=>t.columns.some(n=>n.name===e&&n.key),K2={name:"cross",title:"Cross two sources",role:"paint",shelf:"Recipes",flag:"recipes",summary:"Two tables in one node: joined on the keys they share, kept to what was measured whole, the season and the years taken out if asked, and a column of one against a column of the other — their correlation, and a scatter.",plain:{summary:"Two tables in one box: joined on the keys they share, kept to what was measured whole, the season and the years taken out if asked, and a column of one against a column of the other — their correlation, and a scatter."},sentence:"Set the rows of {left} beside those of {right}, keep what was measured whole, take out {out}, and measure how nearly {x} and {y} go up and down together, drawing their dots[, captioned {caption}]",inputs:[{name:"left",label:"one",type:"table"},{name:"right",label:"the other",type:"table"},{name:"x",label:"x, of the one",type:"text",optional:!0,editor:{kind:"column",of:"left",numeric:!0}},{name:"y",label:"y, of the other",type:"text",optional:!0,editor:{kind:"column",of:"right",numeric:!0}},{name:"out",label:"taking out",type:"text",initial:"both",editor:{kind:"choice",choices:[{value:"nothing",label:"nothing"},{value:"season",label:"the season"},{value:"both",label:"the season and the years"}]}},ke.pin],outputs:[{name:"r",label:"r",type:"number"},{name:"table",label:"what is left",type:"table"}],run:(t,e)=>{const[n,s]=[t.left,t.right],a=Q(n,t.x,"x, of the one",{numeric:!0,measured:!0}),o=Q(s,t.y,"y, of the other",{numeric:!0,measured:!0}),i=mp.run({left:n,right:s},e),r=Ra(i),l=String(i.settled?.on??"").split(" "),c=s.columns.filter(v=>!l.includes(v.name)).findIndex(v=>v.name===o.name),h=r.columns[n.columns.length+c]?.name??o.name,d=r.columns.some(v=>v.name==="whole")?Ra(fp.run({table:r,column:"whole",is:"equals",value:"yes"},e)):r,u=String(t.out??"both"),m=Yd(d,"year")&&Yd(d,"month"),f=m&&u!=="nothing"?Ra(Kr.run({table:d,by:"month"},e)):d,p=m&&u==="both"?Ra(Kr.run({table:f,by:"year"},e)):f,g={table:p,x:a.name,y:h},w=cp.run({...g,of:"values"},e),b=wp.run({...g,...p.columns.some(v=>v.name==="season")&&{colour:"season"},fit:!0,caption:t.caption},e);return{outputs:{r:w.outputs?.r,table:p},...b.painting&&{painting:b.painting},...w.said&&{said:w.said},settled:{x:a.name,y:o.name}}}};function Jd(t,e){const[n,s]=String(t??"").split(/[\s,–-]+/).filter(Boolean).map(Number);if(n===void 0||s===void 0||!Number.isFinite(n)||!Number.isFinite(s))throw new Error(`${e}: two hours, as 13 16`);return[Math.min(n,s),Math.max(n,s)]}const V2={name:"day-parts",title:"Two times of day",role:"step",shelf:"Recipes",flag:"recipes",summary:"Two times of a day compared in one node: for every day the hours make up — a month of a year — the mean of the first hours and of the second, and how much the second rose over the first.",plain:{summary:"Two times of a day compared in one box: for every day the hours make up — a month of a year — the mean of the first hours and of the second, and how much the second rose over the first."},sentence:"Compare the mean[ of {value}] in the hours {first} with that in the hours {second}, month by month",inputs:[{name:"table",label:"table",type:"table"},{name:"value",label:"of",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0}},{name:"first",label:"first, hours",type:"text",initial:"13 16",hint:"two hours, as 13 16: from the one to the other, both in"},{name:"second",label:"then, hours",type:"text",initial:"19 22",hint:"two hours, as 19 22"}],outputs:[{name:"table",label:"table",type:"table"}],run:t=>{const e=t.table,n=Q(e,"hour","hours"),s=Q(e,t.value,"of",{numeric:!0,measured:!0,besides:[n.name]}),[a,o]=[Jd(t.first,"first, hours"),Jd(t.second,"then, hours")],i=e.columns.filter(f=>f.key&&f.name!==n.name),r=f=>JSON.stringify(i.map(p=>f[p.name]??null)),l=([f,p])=>Xo(e.rows,r,g=>Number(g[n.name])>=f&&Number(g[n.name])<=p?g[s.name]:null),[c,h]=[l(a),l(o)],d=[...Vo(e.rows,r)].map(([f,[p]])=>{const[g,w]=[c.get(f)??null,h.get(f)??null];return{...Object.fromEntries(i.map(b=>[b.name,p?.[b.name]??null])),early:g,late:w,rise:g===null||w===null?null:w-g}}),u=s.unit===void 0?{}:{unit:s.unit};return{outputs:{table:{columns:[...i,{name:"early",kind:"number",...u,about:`the mean of ${s.name}, hours ${a[0]} to ${a[1]}`},{name:"late",kind:"number",...u,about:`the mean of ${s.name}, hours ${o[0]} to ${o[1]}`},{name:"rise",kind:"number",...u,about:"the later less the earlier"}],rows:d,credits:e.credits}},said:`${d.length} rows: hours ${a.join("–")} against ${o.join("–")}`,settled:{value:s.name}}}},X2={name:"recipes",flags:[{name:"recipes",description:"bigger nodes in the blueprints: two sources crossed, two times of a day compared, each one node"}],nodes:[K2,V2]},Ue=[{code:"estartit",name:"Off L'Estartit",lat:42.125,lon:3.375},{code:"barcelona",name:"Off Barcelona",lat:41.375,lon:2.375},{code:"tarragona",name:"Off Tarragona",lat:41.125,lon:1.375},{code:"ebre",name:"Off the Ebre delta",lat:40.625,lon:.875}],jo={kind:"choice",choices:[...Ue.map(t=>({value:t.code,label:t.name})),{value:"all",label:"every point",pools:!0}]},Kd="/data/sea/running.json";function Gl(t,e){const n=e==="all"?Ue.map(l=>l.code):[e];if(!Ue.some(l=>l.code===n[0]))throw new Error(`off: there is no point ${e}`);const s=jl(t,Kd),a=s===null?null:Bt(()=>s,Kd),o=n.map(l=>kt(JSON.parse(t(`/data/sea/${l}.json`)),a,`${l}.json`)),i=JSON.parse(t("/data/sea/index.json")),r=a&&a.refreshed>i.refreshed?a.refreshed:i.refreshed;return{points:o,credit:{said:i.attribution,refreshed:r}}}const Z2=864e5,Vd=t=>Math.round(t*100)/100,Xd=(t,e)=>new Date(Date.UTC(t,0,1)+e*Z2).toISOString().slice(0,10),Q2={name:"sea-days",title:"Sea day by day",role:"source",shelf:"Sea",summary:"A year of the sea off a stretch of the coast, day by day, beside the normal for each day — the mean of the same day over the years asked — and how far above it.",sentence:"Take the sea's temperature, day by day[ in {year}], beside its normal from {from} to {to}: {point}",inputs:[{name:"point",label:"off",type:"text",initial:"barcelona",editor:{kind:"choice",choices:jo.kind==="choice"?jo.choices.filter(t=>t.value!=="all"):[]}},{name:"year",label:"the year",type:"number",optional:!0,editor:{kind:"number",min:1982,max:2100,step:1},hint:"the latest the site has when left empty"},{name:"from",label:"normal from",type:"number",initial:1991,editor:{kind:"number",min:1982,max:2100,step:1}},{name:"to",label:"normal to",type:"number",initial:2020,editor:{kind:"number",min:1982,max:2100,step:1}}],outputs:[{name:"table",label:"table",type:"table"}],run:(t,{read:e})=>{const{points:[n],credit:s}=Gl(e,String(t.point));if(!n)throw new Error("off: there is no point to read");const a=Object.keys(n.years).map(Number),o=t.year===void 0||t.year===""?Math.max(...a):Number(t.year),i=n.years[String(o)];if(!i)throw new Error(`the year: the site holds ${a[0]} to ${a.at(-1)}, not ${o}`);const[r,l]=[Number(t.from),Number(t.to)],c=Object.entries(n.years).flatMap(([m,f])=>Number(m)<r||Number(m)>l?[]:f.map((p,g)=>({year:Number(m),day:g,value:p}))),h=Xo(c,({year:m,day:f})=>Xd(m,f).slice(5),({value:m})=>m),d=i.map((m,f)=>{const p=Xd(o,f),g=h.get(p.slice(5)),w=g===void 0?null:Vd(g);return{day:f+1,date:p,sst:m,normal:w,above:m===null||w===null?null:Vd(m-w)}});return{outputs:{table:{columns:[{name:"day",kind:"number",key:!0,about:`the day of ${o}, from the first of January`},{name:"date",kind:"text"},{name:"sst",kind:"number",unit:"°C",about:`the temperature of the sea's surface, ${o}`},{name:"normal",kind:"number",unit:"°C",about:`the mean of the same day, ${r} to ${l}`},{name:"above",kind:"number",unit:"°C",about:"how far the day was above its normal; below it, less than nothing"}],rows:d,credits:[s]}},settled:{year:o}}}},eS=.95,tS=t=>Math.round(t*100)/100,nS={name:"sea-months",title:"Sea by month",role:"source",shelf:"Sea",summary:"The temperature of the sea's surface off a stretch of the Catalan coast, month by month: the mean of its days, the warmest and the coolest.",sentence:"Take the sea's temperature, month by month: {point}",inputs:[{name:"point",label:"off",type:"text",initial:"barcelona",editor:jo}],outputs:[{name:"table",label:"table",type:"table"}],run:(t,{read:e})=>{const n=String(t.point),{points:s,credit:a}=Gl(e,n),o=s.flatMap(r=>Object.entries(r.years).flatMap(([l,c])=>{const h=Number(l),d=r.soFar?.year===h;return Array.from({length:12},(u,m)=>{const f=new Date(Date.UTC(h,m+1,0)).getUTCDate(),p=(Date.UTC(h,m,1)-Date.UTC(h,0,1))/864e5,g=c.slice(p,p+f).filter(k=>k!==null);if(g.length===0)return null;const{mean:w,highest:b,lowest:v}=nn(g);return{...n==="all"&&{point:r.code},year:h,month:m+1,season:qs(m+1),sst:tS(w),warmest:b,coolest:v,days:g.length,whole:!d&&g.length>=eS*f?"yes":"no"}}).filter(u=>u!==null)}));return{outputs:{table:{columns:[...n==="all"?[{name:"point",kind:"text",key:!0}]:[],{name:"year",kind:"number",key:!0},{name:"month",kind:"number",key:!0},{name:"season",kind:"text",key:!0,about:"winter is December to February, as meteorologists count it",order:Hs},{name:"sst",kind:"number",unit:"°C",about:"the mean temperature of the sea's surface over the month's days"},{name:"warmest",kind:"number",unit:"°C",about:"the month's warmest day"},{name:"coolest",kind:"number",unit:"°C",about:"the month's coolest day"},{name:"days",kind:"number",about:"the days measured"},{name:"whole",kind:"text",about:"yes when nearly every day was measured, and the month is over"}],rows:o,credits:[a]}}}}},sS={name:"sea-points",title:"Sea points",role:"source",shelf:"Sea",summary:"The four cells of sea off the Catalan coast the site keeps, north to south: their names and where they are.",sentence:"Take the list of the sea's points, north to south",inputs:[],outputs:[{name:"table",label:"table",type:"table"}],run:()=>({outputs:{table:{columns:[{name:"point",kind:"text",key:!0},{name:"name",kind:"text"},{name:"lat",kind:"number",unit:"°N",about:"the latitude of the cell's centre"},{name:"lon",kind:"number",unit:"°E",about:"the longitude of the cell's centre"}],rows:Ue.map(t=>({point:t.code,name:t.name,lat:t.lat,lon:t.lon})),credits:[]}}})},aS=.95,oS=t=>Math.round(t*100)/100,iS=t=>(Date.UTC(t+1,0,1)-Date.UTC(t,0,1))/864e5,rS={name:"sea-years",title:"Sea by year",role:"source",shelf:"Sea",summary:"The temperature of the sea off a stretch of the Catalan coast, year by year: the mean of its days, its warmest day, and the days at least as warm as asked.",sentence:"Take the sea's temperature, year by year, and the days at {warm} or more: {point}",inputs:[{name:"point",label:"off",type:"text",initial:"barcelona",editor:jo},{name:"warm",label:"warm from",type:"number",initial:26,editor:{kind:"number",min:10,max:30,step:.5,show:t=>`${oe(t)} °C`}}],outputs:[{name:"table",label:"table",type:"table"}],run:(t,{read:e})=>{const n=String(t.point),s=Number(t.warm),{points:a,credit:o}=Gl(e,n),i=a.flatMap(l=>Object.entries(l.years).flatMap(([c,h])=>{const d=Number(c),u=h.filter(g=>g!==null);if(u.length===0)return[];const{mean:m,highest:f}=nn(u),p=l.soFar?.year!==d&&u.length>=aS*iS(d);return[{...n==="all"&&{point:l.code},year:d,sst:oS(m),warmest:f,warm:u.filter(g=>g>=s).length,days:u.length,whole:p?"yes":"no"}]}));return{outputs:{table:{columns:[...n==="all"?[{name:"point",kind:"text",key:!0}]:[],{name:"year",kind:"number",key:!0},{name:"sst",kind:"number",unit:"°C",about:"the mean temperature of the sea's surface over the year's days"},{name:"warmest",kind:"number",unit:"°C",about:"the year's warmest day"},{name:"warm",kind:"number",unit:"days",about:`the days the sea was at ${oe(s)} °C or more`},{name:"days",kind:"number",about:"the days measured"},{name:"whole",kind:"text",about:"yes when nearly every day was measured, and the year is over"}],rows:i,credits:[o]}}}}},lS=[nS,rS,Q2,sS],hS=-1e30,Zd=t=>(t??"").split(",").map(e=>Number(e.trim()));function cS(t,e="sst"){const n=/message\s*=\s*"([^"]*)"/.exec(t);if(t.trimStart().startsWith("Error")||n)throw new Error(n?.[1]??"the server answered with an error");const s=t.split(`
`),a=c=>Zd(s[s.findIndex(h=>h.startsWith(`${e}.${c}[`))+1]),o=s.findIndex(c=>c.startsWith(`${e}.${e}[`));if(o<0)throw new Error(`the answer has no ${e}`);const[i=0,r=0]=[...(s[o]??"").matchAll(/\[(\d+)\]/g)].map(c=>Number(c[1])),l=Array.from({length:i},(c,h)=>Array.from({length:r},(d,u)=>{const m=s[o+1+h*r+u]??"";if(!m.startsWith(`[${h}][${u}],`))throw new Error(`the answer breaks off at day ${h}`);return Zd(m.slice(m.indexOf(",")+1)).map(f=>Number.isFinite(f)&&f>hS?f:null)}));return{times:a("time"),lats:a("lat"),lons:a("lon"),values:l}}const dS="https://psl.noaa.gov/thredds/dodsC/Datasets/noaa.oisst.v2.highres",_l=864e5,uS=Date.UTC(1800,0,1),er=92,mS=3,fS=15,tr=t=>(Date.UTC(t+1,0,1)-Date.UTC(t,0,1))/_l,pS=t=>Math.round((t+89.875)/.25),gS=t=>Math.round((t-.125)/.25),wS=(()=>{const[t,e]=[Ue.map(n=>pS(n.lat)),Ue.map(n=>gS(n.lon))];return`[${Math.min(...t)}:1:${Math.max(...t)}][${Math.min(...e)}:1:${Math.max(...e)}]`})(),yS=t=>t===null?null:Math.round(t*100)/100,Qd=(t,e)=>Math.abs(t-e)<1e-6;function eu(t,e){const n=new Map(Ue.map(o=>[o.code,[]])),s=(Date.UTC(t,0,1)-uS)/_l;let a=0;for(const o of e){const i=cS(String(o));for(const[r,l]of i.times.entries()){if(l!==s+a)throw new Error(`the days of ${t} are not in order: day ${l-s} came where day ${a} was due`);for(const c of Ue){const h=i.lats.findIndex(u=>Qd(u,c.lat)),d=i.lons.findIndex(u=>Qd(u,c.lon));if(h<0||d<0)throw new Error(`the answer has no cell at ${c.lat}, ${c.lon}`);n.get(c.code)?.push(yS(i.values[r]?.[h]?.[d]??null))}a+=1}}return{count:a,values:n}}const bS={name:"sea",directory:"public/data/sea",firstYear:1982,answers:"text",files:Ue.map(t=>`${t.code}.json`),about:{measures:"the temperature of the sea's surface, a day at a time, in cells of a quarter of a degree",dataset:"https://psl.noaa.gov/data/gridded/data.noaa.oisst.v2.highres.html",attribution:"NOAA OISST v2.1 (Huang and others, 2021): data provided by the NOAA PSL, Boulder, Colorado, USA, from their website at https://psl.noaa.gov.",points:Ue},requestsFor(t,e){if(t<e.getUTCFullYear()&&e.getTime()<Date.UTC(t+1,0,fS))throw new Error(`the last days of ${t} are revised until the middle of January`);const n=Math.min(tr(t),Math.floor((e.getTime()-Date.UTC(t,0,1))/_l)-mS+1);if(n<1)throw new Error(`the server has no day of ${t} yet`);return Array.from({length:Math.ceil(n/er)},(s,a)=>{const o=`[${a*er}:1:${Math.min(n,(a+1)*er)-1}]${wS}`;return`${dS}/sst.day.mean.${t}.nc.ascii?sst${o.replaceAll("[","%5B").replaceAll("]","%5D")}`})},withYear(t,e,n){const{count:s,values:a}=eu(e,n);if(s!==tr(e))throw new Error(`${e} has ${s} days, not ${tr(e)}`);return Object.fromEntries(Ue.map(o=>[`${o.code}.json`,{...o,years:{...t[`${o.code}.json`]?.years,[e]:a.get(o.code)??[]}}]))},soFar(t,e){const{count:n,values:s}=eu(t,e);if(n===0)throw new Error(`the server has no day of ${t} yet`);return{files:Object.fromEntries(Ue.map(o=>[`${o.code}.json`,{...o,years:{[t]:s.get(o.code)??[]}}])),through:new Date(Date.UTC(t,0,n)).toISOString().slice(0,10)}}},vS={name:"sea",sources:[bS],nodes:lS};function zp(t,e=t){const n=t.ownerDocument;if(!t.isConnected||typeof n.elementFromPoint!="function")return!1;const s=t.getBoundingClientRect(),a=n.elementFromPoint(s.left+s.width/2,s.top+s.height/2);return a!==null&&!e.contains(a)}function Ct(t){let e="";for(const n of t){if(n.length>1){e+=n;continue}const s=(n.normalize("NFD")[0]??n).toLowerCase();e+=s.length===1?s:n}return e}const jt=t=>t.replace(/\]\([^)]*\)/g,"]").replace(/[#*_`>\[\]]/g,"").trim(),kS=/[\p{L}\p{N}]/u;function Js(t,e){const n=[];if(!e)return n;for(let s=t.indexOf(e);s>=0;s=t.indexOf(e,s+1))(s===0||!kS.test(t[s-1]))&&n.push(s);return n}const Tn={title:8,summary:3,route:2,said:.5,saidAtMost:5,whole:1},$S=/[\p{L}\p{N}]/u,nr=180,tu=new WeakMap;function xS(t){const e=[];let n=!1;for(const s of t.split(`
`))s.trimStart().startsWith("```")?n=!n:!n&&!s.trimStart().startsWith("::")&&e.push(jt(s));return e.filter(Boolean)}function nu(t){const e=tu.get(t);if(e)return e;const n=xS(t.body),s={title:Ct(t.title),summary:Ct(t.summary),route:Ct(t.route),lines:n,folded:n.map(Ct)};return tu.set(t,s),s}const ho=(t,e)=>Js(t,e).length>0,SS=(t,e)=>Js(t,e).some(n=>!$S.test(t[n+e.length]??""));function TS(t,e){let n=0;for(const s of e){const a=t.folded.reduce((c,h)=>c+Js(h,s).length,0),[o,i,r]=[ho(t.title,s),ho(t.summary,s),ho(t.route,s)];if(!o&&!i&&!r&&a===0)return null;const l=[t.title,t.summary,...t.folded].some(c=>SS(c,s));n+=(o?Tn.title:0)+(i?Tn.summary:0)+(r?Tn.route:0)+Math.min(a,Tn.saidAtMost)*Tn.said+(l?Tn.whole:0)}return n}function MS(t,e,n){const s=t.folded.map(c=>e.filter(h=>ho(c,h)).length),a=s.indexOf(Math.max(0,...s));if(a<0||s[a]===0)return n;const o=t.lines[a];if(o.length<=nr)return o;const i=Math.min(...e.flatMap(c=>Js(t.folded[a],c).slice(0,1))),r=Math.max(0,o.lastIndexOf(" ",Math.max(0,i-nr/3))+1),l=Math.min(o.length,r+nr);return`${r>0?"…":""}${o.slice(r,l).trim()}${l<o.length?"…":""}`}function Gp(t,e){const n=Ct(e).split(/\s+/).filter(Boolean);return n.length===0?[]:t.pages.flatMap(s=>{const a=TS(nu(s),n);return a===null?[]:[{page:s,score:a}]}).sort((s,a)=>a.score-s.score||s.page.route.localeCompare(a.page.route)).map(({page:s})=>({route:s.route,title:s.title,summary:s.summary,section:s.route.split("/").filter(Boolean)[0]??"",line:MS(nu(s),n,s.summary)}))}function _p(t,e){const n=Ct(t),s=Array.from({length:t.length},()=>!1);for(const o of e)for(const i of Js(n,o))s.fill(!0,i,i+o.length);for(let o=1;o<t.length;o+=1){if(s[o]||!/\s/.test(t[o])||!s[o-1])continue;let i=o;for(;i<t.length&&/\s/.test(t[i]);)i+=1;s[i]&&s.fill(!0,o,i)}let a="";for(let o=0;o<t.length;){let i=o;for(;i<t.length&&s[i]===s[o];)i+=1;const r=A(t.slice(o,i));a+=s[o]?`<mark>${r}</mark>`:r,o=i}return a}const AS=8,ES=t=>t==="/"?"README.md":t.slice(1);function OS(t,e,n=AS){if(t.length===0)return'<p class="none">No page says that.</p>';const s=t.slice(0,n),a=`<ol class="found">${s.map(({route:i,title:r,line:l})=>`<li><a href="${A(i)}">${A(ES(i))}</a><span class="hint"> # ${A(r)}</span><span class="said">${_p(l,e)}</span></li>`).join("")}</ol>`,o=t.length-s.length;return o>0?`${a}<p class="more">${o} more. Another word narrows it.</p>`:a}function IS(t,e,n){return e===0?-1:n==="ArrowDown"?t<0?0:(t+1)%e:n==="ArrowUp"?t<0?e-1:(t-1+e)%e:t}function CS(t,e,n,s){let a=-1;const o=()=>[...n.querySelectorAll("a")],i=()=>o().forEach((l,c)=>l.closest("li")?.classList.toggle("chosen",c===a)),r=()=>{const l=Ct(e.value).split(/\s+/).filter(Boolean);n.innerHTML=l.length?OS(Gp(t,e.value),l):`<p class="none">${s}</p>`,a=o().length?0:-1,i()};return e.addEventListener("input",r),e.addEventListener("keydown",l=>{l.key==="ArrowDown"||l.key==="ArrowUp"?(l.preventDefault(),a=IS(a,o().length,l.key),i(),o()[a]?.scrollIntoView?.({block:"nearest"})):l.key==="Enter"&&(l.preventDefault(),o()[Math.max(0,a)]?.click())}),{show:r,clear:()=>{e.value="",n.replaceChildren(),a=-1}}}function NS(t){const e=t.target;return e instanceof Element&&e.closest("input, textarea, select, [contenteditable]")!==null}function jS(t){const e=document.querySelector(".site-header .session"),n=e?.querySelector(":scope > p.ran");if(!e||!n)return()=>{};const s=document.querySelector(".terminal form.prompt input"),a=y("button",{class:"search-open",type:"button",title:"search the site"},y("kbd",{},"/")," search"),o=y("input",{type:"text",class:"search-input",autocomplete:"off",autocapitalize:"off",spellcheck:"false","aria-label":"Search the site"}),i=y("p",{class:"ran search-line"},y("a",{class:"brand",href:"/"},"@drpicox"),y("span",{class:"ps1"},"~ $"),y("span",{},"search"),o),r=y("div",{class:"found-here","aria-live":"polite"}),l=y("button",{class:"search-key",type:"button",title:"search the site"},y("kbd",{},"/")," search");n.append(" ",a),e.append(i,r),s?.form?.append(l);const c=CS(t,o,r,"Every page that says the words, as they are typed.");let h="";const d=w=>{s&&(s.value=w,s.dispatchEvent(new KeyboardEvent("keyup")),h=w)},u=()=>{e.classList.add("searching"),window.scrollTo({top:0}),o.focus({preventScroll:!0}),c.show(),d(`search ${o.value}`)},m=(w=!1)=>{e.classList.contains("searching")&&(e.classList.remove("searching"),c.clear(),!w&&s?.value===h&&d(""))};o.addEventListener("input",()=>d(`search ${o.value}`)),o.addEventListener("keydown",w=>{w.key==="Escape"&&(w.preventDefault(),m())}),a.addEventListener("click",u),l.addEventListener("click",w=>{w.stopPropagation(),u()}),r.addEventListener("click",w=>{w.target.closest("a")&&setTimeout(()=>m())});const f=w=>{const b=w.target;e.contains(b)||m(s?.form?.contains(b)??!1)},p=w=>w.target instanceof Element&&w.target.closest("[data-bench]")!==null,g=w=>{w.key!=="/"||NS(w)||w.metaKey||w.ctrlKey||w.altKey||p(w)||zp(l)||(w.preventDefault(),w.stopImmediatePropagation(),u())};return document.addEventListener("click",f),window.addEventListener("keydown",g,{capture:!0}),()=>{window.removeEventListener("keydown",g,{capture:!0}),document.removeEventListener("click",f),m(),a.remove(),i.remove(),r.remove(),l.remove()}}const sr=10,LS={name:"search",usage:"search <words>",description:"the pages that say some words, the best first, each with a line that says them",run({site:t},e){if(e.length===0)return{text:"search: usage: search <words>",error:!0};const n=e.join(" "),s=Gp(t,n);if(s.length===0)return{text:`search: no page says "${n}"`};const a=Ct(n).split(/\s+/).filter(Boolean),o=s.slice(0,sr),i=s.length>sr?[`… and ${s.length-sr} more. Another word narrows it.`]:[],r=Math.max(...o.map(({route:l})=>l.length));return{text:[...o.flatMap(({route:l,title:c,line:h})=>[`${l.padEnd(r)}  # ${c}`,`  ${h}`]),...i].join(`
`),html:`<pre class="listing wrap found">${[...o.map(({route:l,title:c,line:h})=>`<span class="line"><a href="${A(l)}">${A(l)}</a>${" ".repeat(r-l.length)}<span class="hint">  # ${A(c)}</span></span><span class="line said">  ${_p(h,a)}</span>`),...i.map(l=>`<span class="line">${A(l)}</span>`)].join("")}</pre>`}}},PS={name:"search",commands:[LS],install:(t,{site:e})=>jS(e)};function Qr(t,e){t.dispatchEvent(new CustomEvent(rn,{detail:e}))}function Pn(t){return t.toLowerCase().replace(/\s+/g,"-")}const ar=t=>typeof t=="string"?Pn(t):String(Number(t.toPrecision(4)));function FS(t,e){const n=t.parameters.flatMap(s=>{const a=e[s.name];return a===void 0||ar(a)===ar(s.initial)?[]:[`--${s.name} ${ar(a)}`]});return[t.name,...n].join(" ")}function Ul(t){return Object.fromEntries(t.parameters.map(e=>[e.name,e.initial]))}function BS(t){return t.scale!=="log"?{min:t.min,max:t.max,step:t.step,positionOf:e=>e,valueAt:e=>e}:{min:Math.log10(t.min),max:Math.log10(t.max),step:t.step,positionOf:e=>Math.log10(e),valueAt:e=>10**e}}const el="program-ran";function RS(t,e){const n=BS(t),s=t.show??String,a=y("output"),o=y("input",{type:"range",name:t.name,min:n.min,max:n.max,step:n.step});return o.addEventListener("input",()=>e(n.valueAt(Number(o.value)))),{label:y("label",{},`${t.label}: `,a,o),settle:i=>{o.value=String(n.positionOf(Number(i))),a.textContent=s(Number(i))}}}function DS(t,e){const n=y("select",{name:t.name},...t.choices.map(s=>y("option",{value:s},s)));return n.addEventListener("change",()=>e(n.value)),{label:y("label",{},`${t.label} `,n),settle:s=>{n.value=String(s)}}}function Up(t){return e=>{let n=Ul(t);const s=e.dataset.dials?.split(" "),a=s!==void 0&&t.glance!==void 0,o=y("code"),i=y("div",{class:a?"program-figure glance":"program-figure"}),r=d=>u=>{n={...n,[d]:u},c()},l=t.parameters.filter(d=>!s||s.includes(d.name)).map(d=>({name:d.name,dial:"choices"in d?DS(d,r(d.name)):RS(d,r(d.name))}));function c(){for(const{name:d,dial:u}of l)u.settle(n[d]??"");o.textContent=`$ ${FS(t,n)}`,i.innerHTML=a?t.glance?.(n)??"":t.run(n).html,e.dispatchEvent(new CustomEvent(el,{detail:n}))}const h=d=>{n={...n,...d.detail},c()};return e.addEventListener(rn,h),e.replaceChildren(y("div",{class:"dials"},...l.map(({dial:d})=>d.label)),y("p",{class:"program-line"},o),i),c(),()=>e.removeEventListener(rn,h)}}const Da=149597870700,Mn=94607e11,Fn=[{name:"the Moon",metres:3844e5,said:"384,400 km"},{name:"Mars",metres:.52*Da,said:"0.52 au"},{name:"Jupiter",metres:4.2*Da,said:"4.2 au"},{name:"Saturn",metres:8.5*Da,said:"8.5 au"},{name:"Pluto",metres:38.5*Da,said:"38.5 au"},{name:"Proxima Centauri",metres:4.24*Mn,said:"4.24 light-years"},{name:"Sirius",metres:8.58*Mn,said:"8.58 light-years"},{name:"Epsilon Eridani",metres:10.52*Mn,said:"10.52 light-years"},{name:"Tau Ceti",metres:11.91*Mn,said:"11.91 light-years"},{name:"the centre of the galaxy",metres:26e3*Mn,said:"26,000 light-years",towards:{ra:17.76,dec:-29}},{name:"Andromeda",metres:25e5*Mn,said:"2.5 million light-years",towards:{ra:.712,dec:41.27}}],Ts={dryMass:25e3,fuel:5e3,exhaust:.72},WS=299792458;function Yl(t){if(t<.01)return`${Math.round(t*WS/1e3).toLocaleString("en-US")} km/s`;if(t<.99)return`${(t*100).toPrecision(2)}% of c`;const e=Math.min(12,Math.ceil(-Math.log10(1-t)));return`${(Math.floor(t*10**e)/10**(e-2)).toFixed(e-2)}% of c`}const HS=[[365.25*86400*1e6,"million years"],[365.25*86400,"years"],[86400,"days"],[3600,"hours"],[60,"minutes"],[1,"seconds"]];function Pt(t){const[e,n]=HS.find(([o])=>t>=o)??[1,"seconds"],s=t/e;return`${s>=10?Math.round(s).toLocaleString("en-US"):String(Math.round(s*10)/10)} ${n}`}const qS=new Intl.NumberFormat("en-US",{notation:"compact",maximumSignificantDigits:3});function Lo(t){return t>=1e6?`${qS.format(t)} t`:`${t>=100?Math.round(t).toLocaleString("en-US"):t.toPrecision(2)} t`}const Ve=299792458,zS=9.81;function Jl(t,e){const n=e.acceleration*zS,s=e.dryMass+e.fuel,a=e.exhaust*Ve,o=Ve/n*Math.acosh(1+n*t/(2*Ve*Ve)),i=s*(1-Math.exp(-2*n*o/a)),r=i>e.fuel,l=r?a/(2*n)*Math.log(s/e.dryMass):o,c=Math.tanh(n*l/Ve),h=Ve/n*Math.sinh(n*l/Ve),d=Ve*Ve/n*(Math.cosh(n*l/Ve)-1),u=Math.max(0,t-2*d),m=r?u/(c*Ve):0,f=m*Math.sqrt(1-c*c);return{shipTime:2*l+f,homeTime:2*h+m,burnTime:l,coastTime:f,topSpeed:c,fuelBurnt:r?e.fuel:i,coasts:r}}const GS=299792458,_S=9.81,as=720,Wa=170,Re={top:12,right:10,bottom:24,left:40};function US(t,e){const n=as-Re.left-Re.right,s=Wa-Re.top-Re.bottom,a=u=>Re.left+u/t.shipTime*n,o=u=>Re.top+s-u/Math.max(t.topSpeed,1e-12)*s,i=e.acceleration*_S,r=24,l=Array.from({length:r+1},(u,m)=>t.burnTime*m/r).map(u=>[u,Math.tanh(i*u/GS)]),h=[...l.map(([u,m])=>[u,m]),...l.reverse().map(([u,m])=>[t.shipTime-u,m])].map(([u,m])=>`${a(u).toFixed(1)},${o(m).toFixed(1)}`).join(" "),d=t.coasts?`<text x="${((a(t.burnTime)+a(t.shipTime-t.burnTime))/2).toFixed(1)}" y="${(o(t.topSpeed)+14).toFixed(1)}" text-anchor="middle">engine off, ${Pt(t.coastTime)}</text>`:"";return`<svg class="trip" viewBox="0 0 ${as} ${Wa}" role="img" aria-label="Speed against the ship's clock"><line class="grid" x1="${Re.left}" x2="${as-Re.right}" y1="${o(0)}" y2="${o(0)}"/><line class="grid" x1="${Re.left}" x2="${as-Re.right}" y1="${o(t.topSpeed)}" y2="${o(t.topSpeed)}"/><text x="${Re.left}" y="${o(t.topSpeed)-3}">${Yl(t.topSpeed)}</text><polyline class="line" points="${h}"/>${d}<text x="${Re.left}" y="${Wa-6}">departure</text><text x="${as-Re.right}" y="${Wa-6}" text-anchor="end">arrival, ${Pt(t.shipTime)} on board</text></svg>`}function YS(t,e){const n=Fn.map(o=>({destination:o,trip:Jl(o.metres,t)})),s=n.map(({destination:o,trip:i})=>{const r=[o.name===e?"chosen":"",i.coasts?"coasts":""].filter(Boolean).join(" "),l=i.coasts?`all ${Lo(t.fuel)}, then coasts`:Lo(i.fuelBurnt);return`<tr${r?` class="${r}"`:""} data-destination="${o.name}"><th scope="row">${o.name}</th><td>${o.said}</td><td>${Pt(i.shipTime)}</td><td>${Pt(i.homeTime)}</td><td>${Yl(i.topSpeed)}</td><td>${l}</td></tr>`}).join(""),a=n.find(({destination:o})=>o.name===e)??n[0];return`<figure class="rocket"><table class="voyages"><thead><tr><th>to</th><th>distance</th><th>on board</th><th>at home</th><th>top speed</th><th>fuel burnt</th></tr></thead><tbody>${s}</tbody></table>`+(a?`<h4>To ${a.destination.name}: speed against the ship's clock</h4>${US(a.trip,t)}`:"")+"</figure>"}function Yp(t){return{dryMass:Ts.dryMass,fuel:Number(t.fuel)*Ts.dryMass,exhaust:Number(t.exhaust)/100,acceleration:Number(t.acceleration)}}const su=365.25*86400,JS=94607e11,KS=new Intl.NumberFormat("en-US",{notation:"compact",maximumSignificantDigits:2}),tl={name:"rocket",summary:"a relativistic rocket: how long a trip takes on board and at home, and what it burns",parameters:[{name:"acceleration",label:"Acceleration",description:"what the crew feels while the engine burns, in g",min:.05,max:3,step:.05,initial:.3,show:t=>`${t.toFixed(2)} g`},{name:"fuel",label:"Fuel",description:"fuel on board, as a multiple of the ship's own mass",min:.1,max:1e13,step:.05,initial:Ts.fuel/Ts.dryMass,scale:"log",show:t=>`${KS.format(t)} × the ship`},{name:"exhaust",label:"Exhaust speed",description:"the speed of what leaves the engine, in percent of the speed of light",min:1,max:100,step:1,initial:Ts.exhaust*100,show:t=>`${Math.round(t)}% of c`},{name:"to",label:"To",description:"where to fly",choices:Fn.map(t=>t.name),initial:"Proxima Centauri"}],run(t){const e=Yp(t),n=String(t.to),s=Fn.find(({name:i})=>i===n)??Fn[0],a=Jl(s.metres,e),o=a.coasts?`all ${Lo(e.fuel)} of fuel, then coasts`:`${Lo(a.fuelBurnt)} of fuel`;return{text:`to ${s.name}, ${s.said}: ${Pt(a.shipTime)} on board, ${Pt(a.homeTime)} at home, top speed ${Yl(a.topSpeed)}, ${o}`,html:YS(e,n),data:{ship:{dryMassTonnes:e.dryMass,fuelTonnes:e.fuel,exhaustFractionOfC:e.exhaust,accelerationG:e.acceleration},trip:{to:s.name,distance:s.said,distanceLightYears:s.metres/JS,onBoardYears:a.shipTime/su,atHomeYears:a.homeTime/su,topSpeedFractionOfC:a.topSpeed,fuelBurntTonnes:a.fuelBurnt,coasts:a.coasts}}}}},Ha=[{name:"Proxima Centauri",ra:14.495,dec:-62.68,lightYears:4.24},{name:"Alpha Centauri",ra:14.66,dec:-60.83,lightYears:4.37},{name:"Barnard's Star",ra:17.963,dec:4.69,lightYears:5.96},{name:"Wolf 359",ra:10.941,dec:7.01,lightYears:7.86},{name:"Lalande 21185",ra:11.056,dec:35.97,lightYears:8.31},{name:"Sirius",ra:6.752,dec:-16.72,lightYears:8.58},{name:"Luyten 726-8",ra:1.65,dec:-17.95,lightYears:8.73},{name:"Ross 154",ra:18.83,dec:-23.84,lightYears:9.69},{name:"Ross 248",ra:23.699,dec:44.18,lightYears:10.3},{name:"Epsilon Eridani",ra:3.549,dec:-9.46,lightYears:10.52},{name:"Lacaille 9352",ra:23.098,dec:-35.85,lightYears:10.72},{name:"Ross 128",ra:11.796,dec:.8,lightYears:11.01},{name:"EZ Aquarii",ra:22.643,dec:-15.3,lightYears:11.1},{name:"61 Cygni",ra:21.115,dec:38.75,lightYears:11.4},{name:"Procyon",ra:7.655,dec:5.22,lightYears:11.46},{name:"Struve 2398",ra:18.713,dec:59.63,lightYears:11.5},{name:"Groombridge 34",ra:.306,dec:44.02,lightYears:11.6},{name:"Epsilon Indi",ra:22.056,dec:-56.78,lightYears:11.87},{name:"Tau Ceti",ra:1.734,dec:-15.94,lightYears:11.91}];function qa(t,e){const n=e.radius/e.reach;return t.map(({name:s,ra:a,dec:o,lightYears:i})=>{const r=a/24*2*Math.PI,l=o/180*Math.PI,c=i*Math.cos(l)*Math.cos(r),h=i*Math.cos(l)*Math.sin(r),d=i*Math.sin(l),u=h*Math.cos(e.yaw)-c*Math.sin(e.yaw),m=c*Math.cos(e.yaw)+h*Math.sin(e.yaw),f=d*Math.cos(e.pitch)-m*Math.sin(e.pitch),p=m*Math.cos(e.pitch)+d*Math.sin(e.pitch);return{name:s,x:u*n,y:-f*n,depth:p}})}const Vt=299792458,VS=9.81;function XS(t,e,n){const s=e.acceleration*VS,a=d=>({distance:Vt*Vt/s*(Math.cosh(s*d/Vt)-1),homeTime:Vt/s*Math.sinh(s*d/Vt),speed:Math.tanh(s*d/Vt)}),o=a(t.burnTime),i=t.homeTime-2*o.homeTime,r=i*t.topSpeed*Vt,l=2*o.distance+r,c=Math.max(0,Math.min(n,t.shipTime));if(c<=t.burnTime){const d=a(c);return{along:d.distance/l,homeTime:d.homeTime,speed:d.speed}}if(c<=t.burnTime+t.coastTime){const d=(c-t.burnTime)/t.coastTime;return{along:(o.distance+d*r)/l,homeTime:o.homeTime+d*i,speed:t.topSpeed}}const h=a(t.shipTime-c);return{along:1-h.distance/l,homeTime:t.homeTime-h.homeTime,speed:h.speed}}const za=12.5,au=9,ou=1.5,ZS=new Set(["Alpha Centauri"]),Se={ground:"#06080f",ring:"rgba(127,166,234,0.22)",stem:"rgba(127,166,234,0.18)",star:"#dfe7f5",dim:"#7d8aa3",sun:"#ffd98a",way:"#ff9d6e",ship:"#ffffff"};function QS(t,e,n){const s=t.getContext("2d");if(!s)return()=>{};const a=s,o=window.matchMedia("(prefers-reduced-motion: reduce)").matches,i=new Set(Fn.map(({name:b})=>b));let r={yaw:.6,pitch:.45,radius:1,reach:za},l=0,c=performance.now(),h=null,d=[];const u=()=>({x:t.clientWidth/2,y:t.clientHeight/2});function m(b){const v=t.clientWidth,k=t.clientHeight,x=window.devicePixelRatio||1;t.width!==Math.round(v*x)&&(t.width=Math.round(v*x),t.height=Math.round(k*x)),a.setTransform(x,0,0,x,0,0),a.fillStyle=Se.ground,a.fillRect(0,0,v,k),!o&&!h&&(r={...r,yaw:r.yaw+.0015}),r={...r,radius:Math.min(v,k)*.47};const T=u(),$=S=>({x:T.x+S.x,y:T.y+S.y});a.font="11px ui-monospace, Menlo, monospace";for(const S of[5,10]){const P=qa(Array.from({length:73},(H,D)=>({name:"",ra:D/72*24,dec:0,lightYears:S})),r);a.beginPath(),P.forEach((H,D)=>D?a.lineTo($(H).x,$(H).y):a.moveTo($(H).x,$(H).y)),a.strokeStyle=Se.ring,a.stroke();const q=$(P[0]??{x:0,y:0});a.fillStyle=Se.dim,a.fillText(`${S} ly`,q.x+4,q.y-3)}const{ship:M,chosen:I}=e(),j=Fn.find(({name:S})=>S===I),N=Ha.find(({name:S})=>S===I),C=j?Jl(j.metres,M):null;d=qa(Ha,r);const B=qa(Ha.map(S=>({...S,lightYears:S.lightYears*Math.cos(S.dec/180*Math.PI),dec:0})),r),G=d.map((S,P)=>P).sort((S,P)=>(d[S]?.depth??0)-(d[P]?.depth??0));for(const S of G){const P=$(d[S]??{x:0,y:0}),q=$(B[S]??{x:0,y:0}),H=d[S]?.name??"",D=((d[S]?.depth??0)+za)/(2*za);a.strokeStyle=Se.stem,a.beginPath(),a.moveTo(P.x,P.y),a.lineTo(q.x,q.y),a.stroke(),a.fillStyle=H===I?Se.way:Se.star,a.globalAlpha=.45+.55*D,a.beginPath(),a.arc(P.x,P.y,1.6+1.8*D,0,2*Math.PI),a.fill(),i.has(H)&&(a.strokeStyle=H===I?Se.way:Se.dim,a.beginPath(),a.arc(P.x,P.y,7,0,2*Math.PI),a.stroke()),a.fillStyle=H===I?Se.way:Se.dim,ZS.has(H)||a.fillText(H,P.x+10,P.y+4),a.globalAlpha=1}if(a.fillStyle=Se.sun,a.beginPath(),a.arc(T.x,T.y,4,0,2*Math.PI),a.fill(),a.fillText("the Sun",T.x+8,T.y-6),C&&j){const S=j.towards?qa([{name:"",...j.towards,lightYears:za*1.15}],r)[0]:null,P=N?d[Ha.indexOf(N)]:S,q=(b-c)/1e3%(au+2*ou),H=o?.5:Math.min(1,Math.max(0,(q-ou)/au)),D=XS(C,M,H*C.shipTime);if(P){const Z=$(P);a.strokeStyle=Se.way,a.setLineDash(N?[]:[4,4]),a.beginPath(),a.moveTo(T.x,T.y),a.lineTo(Z.x,Z.y),a.stroke(),a.setLineDash([]);const ae={x:T.x+(Z.x-T.x)*D.along,y:T.y+(Z.y-T.y)*D.along};a.fillStyle=Se.ship,a.beginPath(),a.arc(ae.x,ae.y,3,0,2*Math.PI),a.fill(),N||a.fillText(`to ${j.name}, ${j.said}: not to scale`,12,k-34)}else a.fillStyle=Se.dim,a.fillText(`${j.name} is inside the dot: the planets are a thousandth of a light-year away`,12,k-34);a.fillStyle=Se.star,a.font="13px ui-monospace, Menlo, monospace",a.fillText(`on board ${Pt(H*C.shipTime)}`,12,22),a.fillText(`at home  ${Pt(D.homeTime)}`,12,40),a.fillStyle=Se.dim,a.fillText(`${(D.speed*100).toFixed(D.speed>.99?4:1)}% of c`,12,58),a.fillText("drag to turn",v-96,k-14)}l=o&&!h?0:requestAnimationFrame(m)}const f=b=>{const v=t.getBoundingClientRect();return{x:b.clientX-v.left,y:b.clientY-v.top}},p=b=>{h=f(b),t.setPointerCapture(b.pointerId),l||(l=requestAnimationFrame(m))},g=b=>{if(!h)return;const v=f(b);r={...r,yaw:r.yaw+(v.x-h.x)*.01,pitch:Math.max(-1.4,Math.min(1.4,r.pitch+(v.y-h.y)*.01))},h=v},w=b=>{const v=f(b),k=u(),x=d.find(T=>i.has(T.name)&&Math.hypot(k.x+T.x-v.x,k.y+T.y-v.y)<12);h=null,x&&(c=performance.now(),n(x.name))};return t.addEventListener("pointerdown",p),t.addEventListener("pointermove",g),t.addEventListener("pointerup",w),l=requestAnimationFrame(m),()=>{cancelAnimationFrame(l),t.removeEventListener("pointerdown",p),t.removeEventListener("pointermove",g),t.removeEventListener("pointerup",w)}}const eT=(t,e)=>{let n=Ul(tl);const s=l=>{n=l.detail};t.addEventListener(el,s);const a=Up(tl)(t,e),o=l=>{const c=l.target?.closest("[data-destination]")?.getAttribute("data-destination");c&&Qr(t,{to:c})};t.addEventListener("click",o);const i=y("canvas",{class:"starmap","aria-label":"The stars within twelve light-years of the Sun, turning, with the ship flying the chosen trip"});t.prepend(i);const r=QS(i,()=>({ship:Yp(n),chosen:String(n.to)}),l=>Qr(t,{to:l}));return()=>{r(),a?.(),t.removeEventListener(el,s),t.removeEventListener("click",o)}},tT={name:"rocket",programs:[tl],apps:{rocket:eT}},nl=["Go to the blog section,","You should see a list of posts,",'The last post title should be "Hello Blog", this post'];function nT(t){let e=0,n="";const s=[],a={},o=c=>{const h=c.exec(t.slice(e));return h&&(e+=h[0].length),h?.[0]},i=c=>{n+=n.length===0?c.toLowerCase():c[0]?.toUpperCase()+c.slice(1).toLowerCase()},r=(c,h,d)=>{const u=a[h]??1;a[h]=u+1;const m=/shouldBe/i.test(n)&&!s.some(f=>f.name==="expected");s.push({value:c,name:m?"expected":`${h}${u}`,type:d})};let l=-1;for(;e<t.length&&l!==e;){l=e,o(/^[^a-z0-9"]+/i);const c=o(/^[a-z]+/i);c&&i(c);const h=o(/^"[^"]+"/);h&&(r(h,"s","String"),i("S"));const d=o(/^[0-9]+/);d&&(r(d,"n","int"),i("N"))}return{name:n,arguments:s,text:t}}const Ga=(t,e,n,s)=>`<div class="${s}"><h4>${A(t)}</h4><pre><code>${We(n,e)}</code></pre></div>`;function iu(t){const e=t.map(s=>`context.${s.name}(${s.arguments.map(a=>a.value).join(", ")});`),n=Math.max(0,...e.map(s=>s.length));return e.map((s,a)=>`  ${s.padEnd(n)}  // ${t[a]?.text.trim()}`).join(`
`)}function ru(t){const e=new Set;return t.filter(n=>!e.has(n.name)&&e.add(n.name))}function Jp(t){const e=t.map(nT).filter(i=>i.name.length>0),n=`@Test
public void post() {
${iu(e)}
}`,s=`test("post", () => {
${iu(e)}
});`,a=ru(e).map(i=>`public void ${i.name}(${i.arguments.map(r=>`${r.type} ${r.name}`).join(", ")}) {
  // to write
}`).join(`

`),o=ru(e).map(i=>`${i.name}(${i.arguments.map(r=>r.name).join(", ")}) {
  // to write
}`).join(`

`);return'<div class="step-code">'+Ga("The test, for the server","java",n,"step-test")+Ga("The test, for the client","js",s,"step-test")+Ga("What is left to write, in Java","java",a,"step-context")+Ga("And in JavaScript","js",o,"step-context")+"</div>"}function sT(t){const e=y("textarea",{class:"step-post",rows:6,spellcheck:!1,"aria-label":"A post, one step a line"});e.value=nl.map(a=>`* ${a}`).join(`
`);const n=y("div"),s=()=>{n.innerHTML=Jp(e.value.split(`
`).map(a=>a.replace(/^\s*[*-]\s*/,"")))};e.addEventListener("input",s),t.replaceChildren(e,n),s()}const aT=()=>`<pre class="step-post">${nl.map(t=>`* ${t}`).join(`
`)}</pre>${Jp(nl)}`,oT={name:"step-names",apps:{"step-names":sT},stills:{"step-names":aT}},iT={name:"steps"},bs='import Game from "./bowling";',Oe=`${bs}

let g;
beforeEach(() => (g = new Game()));`,An=(t,e,n="i++")=>`test("gutter game", () => {
${t?`  const g = new Game();
`:""}  for (let i = 0; i < 20; ${n})
    g.roll(0);
${e?`  expect(g.score()).toBe(0);
`:""}});`,Xt=(t,e="i++")=>`test("all ones", () => {
${t?`  const g = new Game();
`:""}  for (let i = 0; i < 20; ${e})
    g.roll(1);
  expect(g.score()).toBe(20);
});`,ft=`test("gutter game", () => {
  rollMany(20, 0);
  expect(g.score()).toBe(0);
});`,St=`test("all ones", () => {
  rollMany(20, 1);
  expect(g.score()).toBe(20);
});`,Kp=`test("one spare", () => {
  g.roll(5);
  g.roll(5); // spare
  g.roll(3);
  rollMany(17, 0);
  expect(g.score()).toBe(16);
});`,rT=Kp.split(`
`).map(t=>`// ${t}`).join(`
`),os=`test("one spare", () => {
  rollSpare();
  g.roll(3);
  rollMany(17, 0);
  expect(g.score()).toBe(16);
});`,lT=`test("one strike", () => {
  g.roll(10); // strike
  g.roll(3);
  g.roll(4);
  rollMany(16, 0);
  expect(g.score()).toBe(24);
});`,or=`test("one strike", () => {
  rollStrike();
  g.roll(3);
  g.roll(4);
  rollMany(16, 0);
  expect(g.score()).toBe(24);
});`,lu=t=>`test("perfect game", () => {
  rollMany(12, 10);
  expect(g.score()).toBe(${t});
});`,is=`function rollMany(rolls, pins) {
  for (let i = 0; i < rolls; i += 1)
    g.roll(pins);
}`,rs=`function rollMany(rolls, pins) {
  for (let i = 0; i < rolls; i += 1) g.roll(pins);
}`,ls=`function rollSpare() {
  g.roll(5);
  g.roll(5);
}`,ir=`function rollStrike() {
  g.roll(10);
}`,ye=(...t)=>t.join(`

`),X={gutterNoImport:`test('gutter game', () => {
  const g = new Game();
});`,gutterNew:ye(bs,`test("gutter game", () => {
  const g = new Game();
});`),gutterRolls:ye(bs,An(!0,!1)),gutterScore:ye(bs,An(!0,!0)),allOnes:ye(bs,An(!0,!0),Xt(!0)),setUp:ye(Oe,An(!0,!0),Xt(!0)),gutterShared:ye(Oe,An(!1,!0),Xt(!0)),bothShared:ye(Oe,An(!1,!0),Xt(!1)),named:ye(Oe,`test("gutter game", () => {
  const pins = 0;
  const rolls = 20;
  for (let i = 0; i < rolls; i += 1)
    g.roll(pins);
  expect(g.score()).toBe(0);
});`,Xt(!1,"i += 1")),extracted:ye(Oe,`test("gutter game", () => {
  const pins = 0;
  const rolls = 20;
  rollMany(rolls, pins);
  expect(g.score()).toBe(0);
});`,Xt(!1,"i += 1"),is),inlined:ye(Oe,ft,Xt(!1,"i += 1"),is),rollMany:ye(Oe,ft,St,is),spare:ye(Oe,ft,St,Kp,is),spareAside:ye(Oe,ft,St,rT,is),rollSpare:ye(Oe,ft,St,os,rs,ls),strike:ye(Oe,ft,St,os,lT,rs,ls),rollStrike:ye(Oe,ft,St,os,or,rs,ls,ir),perfect:ye(Oe,ft,St,os,or,lu("300"),rs,ls,ir),perfectFails:ye(Oe,ft,St,os,or,lu('"fail"'),rs,ls,ir)},be=(...t)=>`export default class Game {
${t.join(`
`)}
}`,de=(t,...e)=>e.length?`  ${t} {
${e.map(n=>`    ${n}`).join(`
`)}
  }`:`  ${t} {}`,rr=["let score = 0;","for (let i = 0; i < this.#rolls.length; i++) {","  score += this.#rolls[i];","}","return score;"],Zt=(...t)=>["const rolls = this.#rolls;","let score = 0;",...t,"return score;"],Ie="  #rolls = [];",Xe=de("roll(pins)","this.#rolls.push(pins);"),En=`function isSpare(rolls, frameIndex) {
  return rolls[frameIndex] + rolls[frameIndex + 1] == 10;
}`,hT=`function isStrike(rolls, frameIndex) {
  return rolls[frameIndex] === 10;
}`,_a=`function strikeBonus(rolls, frameIndex) {
  return rolls[frameIndex + 1] + rolls[frameIndex + 2];
}`,lr=`function spareBonus(rolls, frameIndex) {
  return rolls[frameIndex + 2];
}`,hu=`function sumOfBallsInFrame(rolls, frameIndex) {
  return rolls[frameIndex] + rolls[frameIndex + 1];
}`,Qt=t=>["let frameIndex = 0;","for (let frame = 0; frame < 10; frame++) {",...t.map(e=>`  ${e}`),"}"],cu=(t,e)=>[`if (${t}) {`,...t.includes("isSpare")?[]:["  // spare"],"  score += 10 + rolls[frameIndex + 2];","  frameIndex += 2;","} else {",`  score += ${e};`,"  frameIndex += 2;","}"],K={none:"",empty:"export default class Game {}",roll:be(de("roll()")),scoreEmpty:be(de("roll()"),de("score()")),scoreZero:be(de("roll()"),de("score()","return 0;")),summing:be("  #score = 0;",de("roll(pins)","this.#score += pins;"),de("score()","return this.#score;")),rollsField:be("  #score = 0;",Ie,de("roll(pins)","this.#score += pins;"),de("score()","return this.#score;")),bothWritten:be("  #score = 0;",Ie,de("roll(pins)","this.#score += pins;","this.#rolls.push(pins);"),de("score()","return this.#score;")),readFromRolls:be("  #score = 0;",Ie,de("roll(pins)","this.#score += pins;","this.#rolls.push(pins);"),de("score()",...rr)),oldUnwritten:be("  #score = 0;",Ie,Xe,de("score()",...rr)),rollsOnly:be(Ie,Xe,de("score()",...rr)),twoAtATime:be(Ie,Xe,de("score()","const rolls = this.#rolls;","let score = 0;","let i = 0;","for (let frame = 0; frame < 10; frame++) {","  score += rolls[i] + rolls[i + 1];","  i += 2;","}","return score;")),spareByI:be(Ie,Xe,de("score()","const rolls = this.#rolls;","let score = 0;","let i = 0;","for (let frame = 0; frame < 10; frame++) {","  if (rolls[i] + rolls[i + 1] == 10) {","    // spare","    score += 10 + rolls[i + 2];","    i += 2;","  } else {","    score += rolls[i] + rolls[i + 1];","    i += 2;","  }","}","return score;")),frameIndex:be(Ie,Xe,de("score()",...Zt(...Qt(cu("rolls[frameIndex] + rolls[frameIndex + 1] == 10","rolls[frameIndex] + rolls[frameIndex + 1]"))))),isSpare:`${be(Ie,Xe,de("score()",...Zt(...Qt(cu("isSpare(rolls, frameIndex)","rolls[frameIndex] + rolls[frameIndex + 1]")))))}

${En}`,strike:`${be(Ie,Xe,de("score()",...Zt(...Qt(["if (rolls[frameIndex] == 10) {","  // strike","  score += 10 +","    rolls[frameIndex + 1] +","    rolls[frameIndex + 2];","  frameIndex += 1;","} else if (isSpare(rolls, frameIndex)) {","  score += 10 + rolls[frameIndex + 2];","  frameIndex += 2;","} else {","  score += rolls[frameIndex] + rolls[frameIndex + 1];","  frameIndex += 2;","}"]))))}

${En}`,strikeBonus:`${be(Ie,Xe,de("score()",...Zt(...Qt(["if (rolls[frameIndex] == 10) {","  // strike","  score += 10 + strikeBonus(rolls, frameIndex);","  frameIndex += 1;","} else if (isSpare(rolls, frameIndex)) {","  score += 10 + rolls[frameIndex + 2];","  frameIndex += 2;","} else {","  score += rolls[frameIndex]+rolls[frameIndex + 1];","  frameIndex += 2;","}"]))))}

${_a}

${En}`,spareBonus:`${be(Ie,Xe,de("score()",...Zt(...Qt(["if (rolls[frameIndex] == 10) {","  // strike","  score += 10 + strikeBonus(rolls, frameIndex);","  frameIndex += 1;","} else if (isSpare(rolls, frameIndex)) {","  score += 10 + spareBonus(rolls, frameIndex);","  frameIndex += 2;","} else {","  score += rolls[frameIndex]+rolls[frameIndex + 1];","  frameIndex += 2;","}"]))))}

${_a}

${lr}

${En}`,sumOfBalls:`${be(Ie,Xe,de("score()",...Zt(...Qt(["if (rolls[frameIndex] == 10) {","  // strike","  score += 10 + strikeBonus(rolls, frameIndex);","  frameIndex += 1;","} else if (isSpare(rolls, frameIndex)) {","  score += 10 + spareBonus(rolls, frameIndex);","  frameIndex += 2;","} else {","  score += sumOfBallsInFrame(rolls, frameIndex);","  frameIndex += 2;","}"]))))}

${_a}

${lr}

${hu}

${En}`,isStrike:`${be(Ie,Xe,de("score()",...Zt(...Qt(["if (isStrike(rolls, frameIndex)) {","  score += 10 + strikeBonus(rolls, frameIndex);","  frameIndex += 1;","} else if (isSpare(rolls, frameIndex)) {","  score += 10 + spareBonus(rolls, frameIndex);","  frameIndex += 2;","} else {","  score += sumOfBallsInFrame(rolls, frameIndex);","  frameIndex += 2;","}"]))))}

${hT}

${_a}

${lr}

${hu}

${En}`},pt=["Roll loop is duplicated","Game creation duplicated"],Ce=["ugly comment in test."],hr=["ugly comment in test.","ugly comment in conditional.","i is a bad name for this variable"],hs=["ugly comment in test.","ugly comment in conditional.","ugly expressions."],V=(t,e,n,s,a=[],o)=>o===void 0?{commit:t,stage:e,test:n,code:s,smells:a}:{commit:t,stage:e,test:n,code:s,smells:a,note:o},an=[V(0,"test","",K.none,[],"Create the BowlingGame project. Create a test file bowling.spec.js. Execute the test and verify that you get the following error."),V(1,"test",X.gutterNoImport,K.none),V(2,"code",X.gutterNew,K.empty),V(3,"test",X.gutterRolls,K.empty),V(4,"code",X.gutterRolls,K.roll),V(5,"test",X.gutterScore,K.roll),V(6,"code",X.gutterScore,K.scoreEmpty),V(7,"code",X.gutterScore,K.scoreZero),V(8,"test",X.allOnes,K.scoreZero,pt),V(9,"code",X.allOnes,K.summing,pt),V(10,"clean",X.setUp,K.summing,pt),V(11,"clean",X.gutterShared,K.summing,pt),V(12,"clean",X.bothShared,K.summing,pt),V(13,"clean",X.named,K.summing,pt),V(14,"clean",X.extracted,K.summing,pt),V(15,"clean",X.inlined,K.summing,pt),V(16,"clean",X.rollMany,K.summing,pt),V(17,"test",X.spare,K.summing,Ce),V(18,"test",X.spareAside,K.summing,Ce,"Tempted to use flag to remember previous roll. So design must be wrong. roll() calculates score, but name does not imply that. score() does not calculate score, but name implies that it does. Design is wrong. Responsibilities are misplaced."),V(19,"clean",X.spareAside,K.rollsField,Ce),V(20,"clean",X.spareAside,K.bothWritten,Ce),V(21,"clean",X.spareAside,K.readFromRolls,Ce),V(22,"clean",X.spareAside,K.oldUnwritten,Ce),V(23,"clean",X.spareAside,K.rollsOnly,Ce),V(24,"test",X.spare,K.rollsOnly,Ce),V(25,"test",X.spareAside,K.rollsOnly,Ce,"This isn’t going to work because i might not refer to the first ball of the frame. Design is still wrong. Need to walk through array two balls (one frame) at a time."),V(26,"clean",X.spareAside,K.twoAtATime,Ce),V(27,"test",X.spare,K.twoAtATime,Ce),V(28,"code",X.spare,K.spareByI,Ce),V(29,"clean",X.spare,K.frameIndex,hr),V(30,"clean",X.spare,K.isSpare,hr),V(31,"clean",X.rollSpare,K.isSpare,hr),V(32,"test",X.strike,K.isSpare,Ce),V(33,"code",X.strike,K.strike,Ce),V(34,"clean",X.strike,K.strikeBonus,hs),V(35,"clean",X.strike,K.spareBonus,hs),V(36,"clean",X.strike,K.sumOfBalls,hs),V(37,"clean",X.strike,K.isStrike,hs),V(38,"clean",X.rollStrike,K.isStrike,hs),V(39,"test",X.perfect,K.isStrike),V(40,"test",X.perfectFails,K.isStrike),V(41,"test",X.perfect,K.isStrike)];function cT(t,e){const n=t===""?[]:t.split(`
`),s=e.split(`
`),a=Array.from({length:n.length+1},()=>new Array(s.length+1).fill(0));for(let l=n.length-1;l>=0;l-=1)for(let c=s.length-1;c>=0;c-=1)a[l][c]=n[l]===s[c]?(a[l+1][c+1]??0)+1:Math.max(a[l+1][c]??0,a[l][c+1]??0);const o=[];let i=0,r=0;for(;i<n.length||r<s.length;)i<n.length&&r<s.length&&n[i]===s[r]?(o.push({kind:"same",line:s[r]}),i+=1,r+=1):i<n.length&&(r>=s.length||(a[i+1][r]??0)>=(a[i][r+1]??0))?(o.push({kind:"removed",line:n[i]}),i+=1):(o.push({kind:"added",line:s[r]}),r+=1);return o}const Ua={id:"fc771d5e39e8",title:"Lessons Learned From The Bowling Game Kata: What To Test?"},cs={id:"90b110a2ad17",title:"Refactor Lessons Learned From The Bowling Game Kata (1/2)"},Tt={id:"1d28b3a78b08",title:"Refactor Lessons Learned From The Bowling Game Kata (2/2)"},du={id:"a37d8d11be9c",title:"Lessons Learned From The Bowling Game Kata: How To Design?"},uu={id:"6813582074f3",title:"Don't Trust Tests"},dT=[{commits:[1,4],title:"Step tests come and go",text:"The test first only creates a game, as a step test would, and then rolls, as another would. Such tests appear and disappear while a business test is written: none is needed.",essay:{...Ua,section:"Chapter Four. Step tests are redundant."}},{commits:[5,7],title:"The simplest rule first",text:"The gutter game scores no point, so it needs no hard thinking, and it lays the foundation of the code. Then comes the simplest rule that remains, and so on.",essay:{...Ua,section:"Chapter Seven. Start with the most simple rule."}},{commits:[8,9],title:"Refactor only after it works",text:"The second test repeats code from the first, and the kata waits: it only marks the duplication. Solving the problem and cleaning the code are two tasks, and the first comes first.",essay:{...cs,section:"Lesson 1: Refactor only after it works."}},{commits:[10,10],title:"Add new code before removing the old",text:"It works again, so the refactor begins, oddly: a game for every test, kept and then ignored. Doing nothing, it breaks nothing — which shows the new code is safe to use.",essay:{...cs,section:"Lesson 2: Add new code before removing old."}},{commits:[11,12],title:"Remove as little as possible",text:"The old creation goes one test at a time: the gutter game first, then, once everything works, all ones. Should they behave differently, a small change makes the cause easy to find.",essay:{...cs,section:"Lesson 3: Remove the minimal amount of old code."}},{commits:[13,13],title:"One aspect at a time",text:"Only with the game's creation clean does the kata turn to the other thing to clean, the repeated loop. Many improvements may come to mind; it takes them one at a time.",essay:{...cs,section:"Lesson 4: Refactor only one aspect at a time."}},{commits:[14,16],title:"Let the IDE do it",text:"With the rolls and the pins in constants, extracting the loop makes them the parameters of rollMany, and nothing is done by hand. Then the constants go, and the second loop calls it too.",essay:{...cs,section:"Lesson 5: Leverage on the IDE."}},{commits:[17,17],title:"Not from scratch",text:"The design so far is the least one the needs so far asked for, and it was necessary. Now it no longer serves, and starting again from scratch is out of the question.",essay:{...Tt,section:"The Final Lesson"}},{commits:[18,18],title:"Step 0 · Name the parts",text:"The failing test is set aside, so everything works again before the refactor. Then the kinds of code: the counter is the internal representation, roll its setter, score its getter.",essay:{...Tt,section:"Step 0. Identifying types of code"}},{commits:[19,19],title:"Step 1 · Add the new beside the old",text:"The new internal representation, the list of rolls, goes in just below the counter. The old one is not removed, so the code still works.",essay:{...Tt,section:"Step 1. Introducing the new internal representation"}},{commits:[20,20],title:"Step 2 · Write to both",text:"The setter, roll, also keeps each roll in the list. It goes on updating the counter as well, so for now it writes to both, and the code still works.",essay:{...Tt,section:"Step 2. Make setters update the new internal representation."}},{commits:[21,21],title:"Step 3 · Read from the new",text:"The getter, score, now adds up the list. Only its own old line goes: that breaks nobody, and an undo would bring it back. The counter and its update stay.",essay:{...Tt,section:"Step 3. Make getters use the new internal representation."}},{commits:[22,22],title:"Step 4 · Stop writing the old",text:"roll stops updating the counter, and everything works: no getter reads it any more. Had something broken, some code would still be using it: undo the removal, and keep refactoring.",essay:{...Tt,section:"The Five Steps"}},{commits:[23,23],title:"Step 5 · Remove the old",text:"Nobody uses the counter, so it goes, and the code works again — the mantra behind each step. So every step could be committed and merged, without stopping delivery.",essay:{...Tt,section:"The five steps mantra"}},{commits:[24,26],title:"No guarantee of success",text:"The refactor is complete, and the spare still fails: a good technique is not a guarantee. It works again first; then most of the code stays, and only the algorithm changes.",essay:{...Tt,section:"Additional steps."}},{commits:[27,27],title:"The test comes back as it was",text:"The spare test returns unchanged; the kata writes no test for its roll-by-roll attempt. It just continues the refactor, and fixes the algorithm.",essay:{...Ua,section:"Chapter Five. Do not test mistakes."}},{commits:[32,32],title:"The tests are the rules",text:"The strike test is one more rule of scoring: tests and rules match one by one. They call the game, roll and score, and what they test is the business rules.",essay:{...Ua,section:"Chapter One. The basics."}},{commits:[37,37],title:"Code that reads as the rules",text:"The score now reads as the instructions for scoring bowling: frame by frame, a strike, a spare or neither, with the bonuses where they are due.",essay:{...du,section:"Comparing typical design with the kata design"}},{commits:[39,39],title:"No code for the tenth frame",text:"The perfect game passes at once. The tenth frame has no code and no test of its own: this game checks it, and the bonuses count its extra rolls.",essay:{...du,section:"Where is the Tenth Frame?"}},{commits:[40,40],title:"Make it fail once",text:"A test that passes without failing first has lost what TDD gives: a mistake could pass unnoticed. So it is made to fail on purpose, and the error shows it checks the right thing.",essay:{...uu,section:""}},{commits:[41,41],title:"Trust a test seen failing",text:"Seen failing as it should, the test is known to check the right thing, and it gets its expectation back. Never trust a test that did not fail before.",essay:{...uu,section:""}}];function Vp(t){return dT.find(({commits:[e,n]})=>t>=e&&t<=n)}function Qo(t){return t instanceof Error?`${t.name}: ${t.message}`:String(t)}const Xp=new WeakSet,vs=t=>typeof t=="string"?JSON.stringify(t):typeof t=="function"?Xp.has(t)?"[MockFunction]":`[Function ${t.name||"anonymous"}]`:String(t),Zp=t=>t.map(vs).join(", "),mu=t=>t.length===0?"called with no arguments":`called with ${Zp(t)}`;class co extends Error{}const fu=t=>t instanceof co?t.message:Qo(t);function uT(){const t=[],e=Object.assign((...n)=>{t.push(n)},{calls:t});return Xp.add(e),e}const mT=(t,e)=>t.length===e.length&&t.every((n,s)=>Object.is(n,e[s]));function fT(t){return{toBe(e){if(!Object.is(t,e))throw new co(`Expected: ${vs(e)}. Received: ${vs(t)}.`)},toContain(e){if(!Array.isArray(t)||!t.includes(e))throw new co(`Expected: something containing ${vs(e)}. Received: ${Array.isArray(t)?`[${Zp(t)}]`:vs(t)}.`)},toHaveBeenCalledWith(...e){const n=t?.calls??[];if(n.some(a=>mT(a,e)))return;const s=n[n.length-1];throw new co(`Expected: ${mu(e)}. Received: ${s?mu(s):"never called"}.`)}}}function Po(t,e={}){const n=[],s=[],a=[],o=(d,u)=>n.push({name:[...a,d].join(" "),body:u}),i=(d,u)=>{a.push(d),u(),a.pop()},r=["test","it","describe","beforeEach","expect","fn",...Object.keys(e)],l=[o,o,i,d=>s.push(d),fT,uT,...Object.values(e)];try{new Function(...r,t)(...l)}catch(d){return{passed:!1,message:fu(d),results:[]}}if(n.length===0)return{passed:!1,message:"Your test suite must contain at least one test.",results:[]};const c=n.map(({name:d,body:u})=>{try{for(const m of s)m();return u(),{name:d,passed:!0}}catch(m){return{name:d,passed:!1,message:fu(m)}}}),h=c.find(d=>!d.passed);return h?{passed:!1,message:h.message,results:c}:{passed:!0,results:c}}const pu=/^\s*import Game from "\.\/bowling";\s*$/m;function Qp(t,e){let n;try{n=e.trim()?new Function(`${e.replace(/export default class Game/,"class Game")}
return Game;`)():void 0}catch(s){return{passed:!1,message:Qo(s),results:[]}}return pu.test(t)?Po(t.replace(pu,""),{Game:n}):Po(t)}const pT={test:"Test: write or change a test",code:"Code: write what the test asks for",clean:"Clean: tidy, and stay green"},gT={same:"line",added:"line added",removed:"line removed"};function gu(t,e,n,s){const a=n===void 0?e.split(`
`).map(i=>({kind:"same",line:i})):cT(n,e);if(!e.trim()&&!a.some(i=>i.kind==="removed"))return`<figure class="kata-file"><figcaption>${t}</figcaption><p class="kata-empty">${s}</p></figure>`;const o=a.map(({kind:i,line:r})=>`<span class="${gT[i]}">${We(r,"js")||" "}</span>`);return`<figure class="kata-file"><figcaption>${t}</figcaption><pre><code>${o.join(`
`)}</code></pre></figure>`}function eg(t,e){const n=Qp(t.test,t.code),s=n.passed?'<p class="kata-bar green">All tests pass.</p>':`<p class="kata-bar red">${A(n.message??"")}</p>`,a=t.smells.length?`<div class="kata-smells"><h4>Still to clean</h4><ul>${t.smells.map(l=>`<li>${A(l)}</li>`).join("")}</ul></div>`:"",o=t.note?`<p class="kata-note">${A(t.note)}</p>`:"",i=Vp(t.commit),r=i?`<aside class="kata-lesson"><h4>${A(i.title)}</h4><p>${A(i.text)} <a href="https://medium.com/p/${i.essay.id}" target="_blank" rel="noopener noreferrer">${A(i.essay.title)}${i.essay.section?` — ${A(i.essay.section)}`:""}</a></p></aside>`:"";return`<div class="kata-step"><p class="kata-move"><strong>commit ${t.commit}</strong> · ${pT[t.stage]}</p>${s}${r}<div class="kata-files">${gu("bowling.spec.js",t.test,e?.test,"An empty file.")}${gu("bowling.js",t.code,e?.code,"Not written yet.")}</div>${o}${a}</div>`}function wT(t,e){return`commit ${t.commit} · ${t.stage} · ${e.passed?"All tests pass.":e.message}`}function tg(t,e){return`<ol class="kata-strip" aria-label="The commits of the kata, red or green">${t.map(a=>{const o=Qp(a.test,a.code),i=o.passed?"green":"red",r=a.commit===e;return`<li class="${i} ${a.stage}${r?" here":""}" data-commit="${a.commit}" title="${A(wT(a,o))}"${r?' aria-current="step"':""}>${a.commit}</li>`}).join("")}</ol><p class="kata-legend"><span class="red">a test fails</span> <span class="green code">all pass</span> <span class="green clean">a clean step: all still pass</span></p>`}const yT=()=>`<div class="kata">${tg(an,0)}${eg(an[0])}</div>`,wu=an.length-1;function bT(t){let e=0;const n=y("div"),s=y("div"),a=y("button",{type:"button"},"← previous"),o=y("button",{type:"button",class:"invite"},"next →"),i=y("span",{class:"kata-hint"},"click any commit, or use ← →"),r=l=>{l!==e&&o.classList.remove("invite"),e=Math.max(0,Math.min(wu,l)),n.innerHTML=tg(an,e),s.innerHTML=eg(an[e],an[e-1]),a.disabled=e===0,o.disabled=e===wu};a.addEventListener("click",()=>r(e-1)),o.addEventListener("click",()=>r(e+1)),n.addEventListener("click",l=>{const c=l.target?.closest("[data-commit]");c&&r(Number(c.dataset.commit))}),t.tabIndex=0,t.addEventListener("keydown",l=>{if(l.key==="ArrowRight")r(e+1);else if(l.key==="ArrowLeft")r(e-1);else return;l.preventDefault()}),t.replaceChildren(y("div",{class:"kata"},n,y("div",{class:"kata-nav"},a,o,i),s)),r(0)}const vT=/^---(?:\s+(.*))?$/;function kT(t){const e=[];let n=[];for(const s of t.split(`
`)){const a=vT.exec(s);if(!a){n.push(s);continue}const o=a[1]?.trim()??"",i=/^(red|green)\s/.exec(o)?.[1],r=n.join(`
`);o?e.push({text:r,status:i?{kind:i,text:o.slice(i.length).trim()}:{kind:"note",text:o}}):e.push({text:r}),n=[]}return n.some(s=>s.trim())&&e.push({text:n.join(`
`)}),e}function ng(t,e){const n=kT(t),s=n.map((a,o)=>{const i=a.status?`<p class="slide-status ${a.status.kind}">${A(a.status.text)}</p>`:"";return`<div class="slide${o===n.length-1?" current":""}"><pre><code>${We(a.text,e)}</code></pre>${i}</div>`});return`<figure class="slides" data-language="${A(e)}"><div class="slides-screen">${s.join("")}</div></figure>`}const $T=[18,19,20,21,22,23];function xT(){return $T.map(t=>`${an[t]?.code??""}
--- green commit ${t} · ${Vp(t)?.title??""} — all tests pass.`).join(`
`)}function sg(){return ng(xT(),"js")}function ST(t){t.querySelector("figure.slides")||(t.innerHTML=sg())}const TT=()=>sg(),MT={name:"bowling-kata",apps:{"bowling-kata":bT,"kata-five-steps":ST},stills:{"bowling-kata":yT,"kata-five-steps":TT}},sl=[{name:"original",label:"Original",said:"The dispatcher the three tests imply: its listeners kept in an array, _queue.",source:`class Dispatcher {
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
}`}],AT=`let dispatcher, cb;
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
});`;function ET(t,e=AT){let n;try{n=new Function(`${t}
return Dispatcher;`)()}catch(s){return{passed:!1,message:Qo(s),results:[]}}return Po(e,{Dispatcher:n})}const yu=["addListener should add a callback to the queue","deliver should invoke queue callbacks with the received argument"];function al(t){const e=ET(t.source),n=a=>{const o=e.results.find(l=>l.name===a),i=o?.passed??!1,r=i?"":`<span class="said">${A(o?.message??e.message??"")}</span>`;return`<li class="${i?"green":"red"}"><code>${A(a)}</code>${r}</li>`},s=e.results.map(a=>a.name).filter(a=>!yu.includes(a));return`<div class="dispatcher-run"><figure class="kata-file"><figcaption>dispatcher.js — ${A(t.label.toLowerCase())}</figcaption><pre><code>${We(t.source,"js")}</code></pre></figure><div class="dispatcher-tests"><p class="said-change">${A(t.said)}</p><h4>Looking inside</h4><ul class="test-results">${yu.map(n).join("")}</ul><h4>Reading like documentation</h4><ul class="test-results">${s.map(n).join("")}</ul></div></div>`}function OT(t){const e=y("div"),n=sl.map((s,a)=>{const o=y("input",{type:"radio",name:"dispatcher",value:s.name,checked:a===0});return o.addEventListener("change",()=>{e.innerHTML=al(s)}),y("label",{},o,` ${s.label}`)});t.replaceChildren(y("div",{class:"dispatcher-choice",role:"radiogroup","aria-label":"The dispatcher"},...n),e),e.innerHTML=al(sl[0])}const IT=()=>sl.map(t=>`<section><h4>${t.label}</h4>${al(t)}</section>`).join(""),CT={name:"tests-as-examples",apps:{"tests-as-examples":OT},stills:{"tests-as-examples":IT}},ag=`Feature: Magic of Disappearing Cucumbers

  Scenario: Eating 5 out of 12 cucumbers
    Given I have 12 cucumbers
    When I eat 5 cucumbers
    Then I should have 7 cucumbers remaining`,og=`class CucumberSteps {
  #count = 0;

  givenIHaveNCucumbers(count) {
    this.#count = count;
  }
}`,bu=(t,e)=>`<p class="kata-bar ${t?"green":"red"}">${A(e)}</p>`;function ig(t){if(t.error)return bu(!1,t.error);if(t.wished){const[s="",...a]=t.wished.split(`
`);return`<pre class="genie-wished">${A(s)}
${We(a.join(`
`),"js")}</pre>`}const e=t.run;if(!e)return"";const n=e.results.map(s=>`<li class="${s.passed?"green":"red"}"><code>${A(s.name)}</code>${s.passed?"":`<span class="said">${A(s.message??"")}</span>`}</li>`);return`${bu(e.passed,e.passed?"Every scenario passes.":e.message??"")}<ul class="test-results">${n.join("")}</ul>`}const NT={n:`
`,r:"\r",t:"	",b:"\b",f:"\f",v:"\v",0:"\0",s:" "},vu=t=>t.charAt(0).toUpperCase()+t.slice(1).toLowerCase();function jT(t,e){return t.endsWith(e)?t.at(-2)!=="\\"||/(^|[^\\])(\\\\)+.$/.test(t):!1}function rg(t){const e=t.split(" "),n=[],s=[];for(let a=0;a<e.length;){const o=e[a]??"",i=o[0];if(i==='"'||i==="'"){let l=e[a++]??"";for(;a<e.length&&!jT(l,i);)l+=` ${e[a++]}`;s.push(l.slice(1,-1).replace(/\\(.)/g,(c,h)=>NT[h]??h)),n.push("S");continue}if(a+=1,o&&!Number.isNaN(Number(o))){s.push(Number(o)),n.push("N");continue}const r=o.normalize("NFD").replace(/([^\w]|\d)/g,"");r?n.push(vu(r)):o&&(n.push("X"),s.push(o))}return{matchName:n.map(vu).join(""),args:s}}const LT=/^(Given|When|Then|And|But) (.*)$/,PT=/^(?:Scenario|Example):\s*(.*)$/,FT=/^("""|```)/;function BT(t){const e=[];let n=null,s=null;const a=t.split(`
`),o=()=>s?.at(-1),i=r=>{s&&(s[s.length-1]=r)};for(let r=0;r<a.length;r+=1){const l=(a[r]??"").trim();if(!l||l.startsWith("#")||l.startsWith("@"))continue;if(l.startsWith("Background:")){n=[],s=n;continue}const c=PT.exec(l);if(c){const m=[...n??[]];e.push({name:c[1]??"",steps:m}),s=m;continue}const h=LT.exec(l);if(h){s?.push({keyword:h[1]??"",text:h[2]??""});continue}const d=o();if(l.startsWith("|")&&d){const m=l.replace(/^\||\|$/g,"").split("|").map(f=>f.trim());i({...d,table:[...d.table??[],m]});continue}const u=FT.exec(l);if(u&&d){const m=(a[r]??"").indexOf(u[1]??""),f=[];for(r+=1;r<a.length&&!(a[r]??"").trim().startsWith(u[1]??"");r+=1){const p=a[r]??"";f.push(p.slice(Math.min(m,p.length-p.trimStart().length)))}i({...d,docString:f.join(`
`)})}}return e}function RT(t,e){const n=new Set(e),s=[];for(const a of t.flatMap(o=>o.steps)){const{matchName:o,args:i}=rg(a.text);if(n.has(o))continue;let r=1,l=1;const c=i.map(h=>typeof h=="number"?`number${r++}`:`string${l++}`);a.docString!==void 0&&c.push("docString"),a.table&&c.push("table"),s.push(`  ${a.keyword.toLowerCase()}${o}(${c.join(", ")}) {
    throw new Error("Unimplemented");
  }`),n.add(o)}return s.length===0?"":["There are missing steps. Please implement them:","","class WishedSteps {",s.join(`

`),"}"].join(`
`)}const ku=/^(given|when|then|and|but)([A-Z])/,ds=t=>JSON.stringify(t);function DT(t){const[e=[],...n]=t;return n.map(s=>Object.fromEntries(e.map((a,o)=>[a,s[o]??""])))}function lg(t,e){const n=e.trim().replace(/;+$/,"");let s;try{s=new Function(`return (${n});`)()}catch(l){return{wished:"",error:Qo(l)}}if(typeof s!="function")return{wished:"",error:"The steps must be a class."};const a=new Map;for(const l of Object.getOwnPropertyNames(s.prototype))ku.test(l)&&a.set(l.replace(ku,"$2"),l);const o=BT(t),i=RT(o,new Set(a.keys()));if(i)return{wished:i};const r=o.map(l=>{const c=l.steps.map(h=>{const{matchName:d,args:u}=rg(h.text),m=[...u.map(ds),...h.docString===void 0?[]:[ds(h.docString)],...h.table?[ds(DT(h.table))]:[]];return`  steps[${ds(a.get(d))}](${m.join(", ")});`});return`test(${ds(l.name)}, () => {
  const steps = new Steps();
${c.join(`
`)}
});`});return{wished:"",run:Po(`const Steps = (${n});
${r.join(`
`)}`)}}function $u(t,e,n,s,a,o){const i=`<code>${We(s,n)}</code>`,r=o?`<div class="genie-editor"><pre class="genie-source genie-colours" aria-hidden="true">${i}</pre><textarea class="genie-source" data-genie="${e}" data-language="${n}" rows="${a}" spellcheck="false" autocapitalize="off" aria-label="${A(t)}">${A(s)}</textarea></div>`:`<pre class="genie-source">${i}</pre>`;return`<figure class="kata-file"><figcaption>${A(t)}</figcaption>${r}</figure>`}function hg(t,e,n){return`<div class="genie"><div class="genie-in">${$u("cucumbers.feature","feature","gherkin",t,7,n)}${$u("steps.js","steps","js",e,10,n)}</div><figure class="kata-file genie-out"><figcaption>npm test</figcaption><div class="genie-output">${ig(lg(t,e))}</div></figure></div>`}function WT(t){t.innerHTML=hg(ag,og,!0);const e=t.querySelector('[data-genie="feature"]'),n=t.querySelector('[data-genie="steps"]'),s=t.querySelector(".genie-output");if(!e||!n||!s)return;for(const o of[e,n]){const i=o.previousElementSibling,r=()=>{i&&(i.innerHTML=`<code>${We(o.value,o.dataset.language??"")}
</code>`)};o.addEventListener("input",r),o.addEventListener("scroll",()=>{i&&(i.scrollTop=o.scrollTop,i.scrollLeft=o.scrollLeft)})}const a=()=>{s.innerHTML=ig(lg(e.value,n.value))};e.addEventListener("input",a),n.addEventListener("input",a)}const HT=()=>hg(ag,og,!1),qT={name:"gherkin-genie",apps:{"gherkin-genie":WT},stills:{"gherkin-genie":HT}};function cg(t,e){if(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)return()=>{};let n=e(),s=!0,a=!1,o=!0,i;const r=y("button",{type:"button",class:"player"}),l=(u,m)=>{r.setAttribute("aria-label",u),r.textContent=m};l("Pause","⏸");const c=()=>{if(i=void 0,!s||!o||a)return;const u=n();if(u===null){a=!0,l("Play again","↻");return}i=setTimeout(c,u)},h=()=>{clearTimeout(i),i=void 0};r.addEventListener("click",()=>{if(a){n=e(),a=!1,s=!0,l("Pause","⏸"),h(),c();return}s=!s,l(s?"Pause":"Play",s?"⏸":"▶"),s?c():h()}),t.append(r);const d=typeof IntersectionObserver=="function"?new IntersectionObserver(u=>{for(const m of u)o=m.isIntersecting;o?i===void 0&&c():h()}):void 0;return d?.observe(t),c(),()=>{h(),d?.disconnect(),r.remove()}}function dg(t,e){const n=[];for(;n.length<e;){n.push("test");const s=Math.floor(t()*4);for(let a=0;a<s&&n.length<e;a+=1)n.push("clean")}return n}function ug(t){return`<ol class="small-steps" role="img" aria-label="Small steps: a test fails and is put right at once; clean steps between; again and again">${t.map(n=>`<li class="${n}"></li>`).join("")}</ol>`}const ol=40,xu=220,zT=950,GT=2200,_T=45;function UT(t,{wipe:e=!0}={}){const n=t.map(()=>"empty"),s=[{marks:[...n],hold:xu}],a=o=>s.push({marks:[...n],hold:o});return t.forEach((o,i)=>{o==="test"?(n[i]="red",a(zT),n[i]="fixed"):n[i]="clean",a(i===t.length-1?GT:xu)}),e&&t.forEach((o,i)=>{n[i]="empty",a(_T)}),s}const Su=3;function YT(t){const e=y("div",{class:"small-steps-row"});return t.replaceChildren(e),cg(t,()=>{e.innerHTML=ug(Array.from({length:ol},()=>"empty"));const s=[...e.querySelectorAll("li")],a=Array.from({length:Su},(i,r)=>UT(dg(Math.random,ol),{wipe:r<Su-1})).flat();let o=0;return()=>{const i=a[o++];return i?(i.marks.forEach((r,l)=>{const c=s[l];c&&c.className!==r&&(c.className=r)}),i.hold):null}})}const JT=()=>ug(dg(zs(2026),ol).map(t=>t==="test"?"green":"clean")),KT={name:"small-steps",apps:{"small-steps":YT},stills:{"small-steps":JT}},cr=-100,dr=100,ur=(t,e,n)=>`${t},${e},${n}`;class VT{#t;#e=[{a:2,b:4,c:8}];#n=null;#s=0;constructor(e){this.#t=e}get rows(){return this.#e.map(({a:e,b:n,c:s})=>({a:e,b:n,c:s,holds:this.#t.holds(e,n,s),last:ur(e,n,s)===this.#n})).sort((e,n)=>Number(n.holds)-Number(e.holds)||e.a-n.a||e.b-n.b||e.c-n.c)}test(e,n,s){return[e,n,s].some(Number.isNaN)?"Ops! Invalid numbers.":(this.#n=ur(e,n,s),this.#e.some(a=>ur(a.a,a.b,a.c)===this.#n)?"Ops! Sequence already present.":(this.#e.push({a:e,b:n,c:s}),""))}guess(e){if(this.#s>=this.#e.length)return"Ops! Add another sequence test before a guess.";const n="Ops! Cannot compile rule, please check your javascript rule or console for more information.";let s;try{s=new Function(`'use strict';return (a,b,c) => ${e}`)()}catch{return n}this.#s+=1;try{for(let a=cr;a<=dr;a+=1)for(let o=cr;o<=dr;o+=1)for(let i=cr;i<=dr;i+=1)if(s(a,o,i)!==this.#t.holds(a,o,i))return"Ops! This is not the rule. Test more sequences and guess again."}catch{return n}return`Good! "${e}" is the rule.`}}function mg(t){return`<table class="guess-table"><thead><tr><th>a,</th><th>b,</th><th>c</th><th></th></tr></thead><tbody>${t.map(({a:n,b:s,c:a,holds:o,last:i})=>`<tr${i?' class="last"':""}><td>${n},</td><td>${s},</td><td>${a}</td><td>${o?"✅":"❌"}</td></tr>`).join("")}</tbody></table>`}const XT=t=>({text:t,holds:new Function("a","b","c",`return ${t};`)}),mr=["a < b && b < c","a + 1 < b && b + 1 < c","a + 1 < b && b + 2 < c","a <= b && b <= c","a <= b && b < c","a < b && b <= c","2 * a === b && 2 * b === c","a > 0 && b > 0 && c > 0","a === 2","b === 4","c === 8","c > 3","a + b + c > 5","a + b + c >= 5","a + b < c","a + b <= c","c - a > b","a * b === c","a * b <= c","a * b >= c","a !== b && b !== c && a !== c","a === 2 && b === 4 && c === 8","a % 2 === 0 && b % 2 === 0 && c % 2 === 0"].map(XT);function ZT(t,e=Math.random){const n=new VT(mr[Math.floor(mr.length*e())]??mr[0]),s=y("div",{class:"guess-rows"}),a=(w,b)=>y("input",{type:"number",value:w,"aria-label":b}),[o,i,r]=[a(2,"a"),a(4,"b"),a(8,"c")],l=y("p",{class:"guess-said","data-said":"test",hidden:!0}),c=y("input",{type:"text",value:"true",spellcheck:!1,autocapitalize:"off","aria-label":"The rule, in JavaScript"}),h=y("p",{class:"guess-said","data-said":"guess",hidden:!0}),d=(w,b)=>{w.textContent=b,w.hidden=!b,w.classList.toggle("good",b.startsWith("Good!"))},u=()=>{s.innerHTML=mg(n.rows)},m=()=>{d(l,n.test(Number(o.value),Number(i.value),Number(r.value))),u()},f=()=>d(h,n.guess(c.value)),p=y("button",{type:"button",class:"test",onclick:m},"Test"),g=y("button",{type:"button",class:"guess",onclick:f},"Guess");for(const w of[o,i,r])w.addEventListener("keydown",b=>b.key==="Enter"&&m());c.addEventListener("keydown",w=>w.key==="Enter"&&f()),t.replaceChildren(y("div",{class:"guess-the-rule"},y("h4",{},"Sequence numbers and their result:"),s,y("h4",{},"Propose a new sequence:"),y("p",{class:"guess-sequence"},"a: ",o,", b: ",i,", c: ",r," ",p),l,y("h4",{},"Propose a rule:"),y("p",{class:"guess-rule"},c," ",g),h,y("p",{class:"guess-note"},"Write any valid javascript expression that evaluates true or false. Use variables a, b and c in the expression."))),u()}const QT=()=>`<div class="guess-the-rule"><h4>Sequence numbers and their result:</h4>${mg([{a:2,b:4,c:8,holds:!0,last:!1}])}<p class="guess-note">The rule is drawn, and the guessing played, when the page runs.</p></div>`,eM={name:"guess-the-rule",apps:{"guess-the-rule":t=>ZT(t)},stills:{"guess-the-rule":QT}};function tM(t,e){return e.on(n=>t.follow(n))}const nM=900,sM=480,Ya={x:1600,y:1e3};function Ja(t,e){return(t%e+e)%e}class aM{x=0;y=0;written="";driving=!1;follow({byRadians:e,tiltedBy:n,seconds:s}){const a=document.documentElement;if(a.dataset.sky!=="stars")return;this.driving||this.takeOver(a);const o=nM/(Math.PI*2),i=(s/sM*Math.PI*2+e)*o;this.x=Ja(this.x+i,Ya.x),this.y=Ja(this.y-n*o,Ya.y);const r=`${(Math.round(this.x*2)/2).toFixed(1)}px ${(Math.round(this.y*2)/2).toFixed(1)}px`;if(r===this.written)return;this.written=r;const[l,c]=r.split(" ");a.style.setProperty("--sky-x",l??"0px"),a.style.setProperty("--sky-y",c??"0px")}release(){const e=document.documentElement;e.classList.remove("sky-driven"),e.style.removeProperty("--sky-x"),e.style.removeProperty("--sky-y"),this.x=0,this.y=0,this.written="",this.driving=!1}takeOver(e){const n=getComputedStyle(document.body,"::before").transform;if(n&&n!=="none")try{const s=new DOMMatrixReadOnly(n);this.x=Ja(s.m41,Ya.x),this.y=Ja(s.m42,Ya.y)}catch{}e.classList.add("sky-driven"),this.driving=!0}}function oM(...t){const e=new aM;return{name:"sky",install:()=>{const n=t.map(s=>tM(e,s));return()=>{for(const s of n)s()}},arrive:()=>e.release()}}const{width:Tu,height:Ka,pad:nt}=Pl;function iM(t,e){const n=Math.max(...t.map(h=>h.values.length),1),s=Math.max(1,...t.flatMap(h=>h.values)),a=Tu-nt.left-nt.right,o=Ka-nt.top-nt.bottom,i=h=>nt.left+h/Math.max(1,n-1)*a,r=h=>nt.top+o-h/s*o,l=t.map(h=>{const d=h.values.map((u,m)=>`${i(m).toFixed(1)},${r(u).toFixed(1)}`).join(" ");return`<polyline class="line ${h.className}" points="${d}"><title>${h.name}</title></polyline>`}).join(""),c=t.map((h,d)=>`<rect class="${h.className}" x="${nt.left+d*90}" y="${Ka-nt.bottom+20}" width="10" height="3"/><text x="${nt.left+d*90+14}" y="${Ka-nt.bottom+24}">${h.name}</text>`).join("");return`<svg viewBox="0 0 ${Tu} ${Ka}" role="img" aria-label="${e.y} by ${e.x}">${Pf(s,e,n,Ho(s))}${l}${c}</svg>`}const fr=20;function rM(t){const{baseTime:e,shortcutFactor:n,interestRate:s,timeHorizon:a}=t,o=[];let i=null;const r=e;let l=e*(1-n),c=0,h=0,d=0,u=0,m=0,f=0;for(let p=0;p<a*fr;){for(;m<=p;)c+=1,d+=1,m+=r;for(;f<=p;)h+=1,u+=1,f+=l,l*=1+s;if(p+=1,p%fr===0){const g=p/fr;o.push({month:g,cleanCumulative:c,debtCumulative:h,cleanMonthly:d,debtMonthly:u,debtFeatureCost:l}),d=0,u=0,i===null&&c>h&&(i=g)}}return{months:o,breakEvenMonth:i}}const Mu=t=>rM({baseTime:Number(t["base-time"]),shortcutFactor:Number(t.shortcuts)/100,interestRate:Number(t.interest)/100,timeHorizon:Number(t.timeline)}),Au=({months:t})=>`<div class="chart"><h4>Cumulative features</h4>${iM([{name:"Clean",className:"clean",values:t.map(e=>e.cleanCumulative)},{name:"Debt-driven",className:"debt",values:t.map(e=>e.debtCumulative)}],{x:"Months",y:"Features"})}</div>`,lM={name:"technical-debt",summary:"what shortcuts cost, compounded: two teams build the same features, one of them cutting corners",parameters:[{name:"base-time",label:"Base time",description:"days a feature takes when it is done properly",min:1,max:30,step:1,initial:20,show:t=>`${t} days`},{name:"shortcuts",label:"Shortcuts",description:"percent of that time a shortcut saves, at first",min:0,max:90,step:5,initial:25,show:t=>`${t}%`},{name:"interest",label:"Interest",description:"percent dearer every shortcut feature makes the next one",min:0,max:100,step:1,initial:10,show:t=>`${t}%`},{name:"timeline",label:"Timeline",description:"months to look ahead",min:6,max:60,step:1,initial:24,show:t=>`${t} months`}],run(t){const e=Number(t.shortcuts),n=Number(t.interest),s=Number(t.timeline),a=Mu(t),{months:o,breakEvenMonth:i}=a,r=o[o.length-1],l=r?.cleanCumulative??0,c=r?.debtCumulative??0,h=l>0?(l-c)/l*100:0,d=Math.abs(h)<.1,u=d?"even":h>0?"loss":"gain",m=d?"≈0%":`${Math.abs(h).toFixed(1)}%`,f=i?`month ${i}`:"never",p=n===0?"With no interest there is no compound slowdown, and the shortcut simply wins. That is the one case that does not happen to real code.":i?`${e}% saved at first, ${n}% interest on every feature: clean development overtakes at month ${i}, and by month ${s} the shortcut road has delivered ${m} less.`:`${e}% saved at first, ${n}% interest on every feature: in ${s} months the clean road has not yet caught up. Give it longer, or raise the interest.`,g=[`<div class="clean"><strong>${l}</strong>clean features</div>`,`<div class="debt"><strong>${c}</strong>debt features</div>`,`<div><strong>${f}</strong>break-even</div>`,`<div><strong>${m}</strong>${u} on the shortcut road</div>`].join(""),w=Ff([{name:"Clean",className:"clean",values:o.slice(1).map(b=>b.cleanMonthly)},{name:"Debt-driven",className:"debt",values:o.slice(1).map(b=>b.debtMonthly)}],{x:"Months",y:"Features a month"});return{text:`clean ${l} features, debt-driven ${c}, break-even ${f}
${p}`,html:`<div class="figures">${g}</div><div class="charts">${Au(a)}<div class="chart"><h4>Monthly delivery rate</h4>${w}</div></div><p>${p}</p>`,data:{cleanFeatures:l,debtFeatures:c,breakEvenMonth:i,months:o}}},glance:t=>Au(Mu(t))},hM={name:"technical-debt",programs:[lM]},cM="theme";function fg(){const t=document.documentElement,e=t.dataset.pageTheme;let n=null;try{n=localStorage.getItem(cM)}catch{n=null}const s=e??(n==="light"||n==="dark"||n==="pink"?n:null);s?t.dataset.theme=s:delete t.dataset.theme}function on(...t){return t.map(e=>e.replace(/^[a-z]+:\/\//,"").replace(/^\/+|\/+$/g,"")).filter(Boolean).join("-")}const dM=1e4,il=[];let us=null;function Eu(){const t=window.goatcounter?.count;if(!t)return!1;for(const e of il.splice(0))t({path:e,title:e,event:!0});return!0}function Nn(t){if(il.push(t),Eu()||us)return;const e=Date.now();us=setInterval(()=>{(Eu()||Date.now()-e>dM)&&(us&&clearInterval(us),us=null,il.splice(0))},250)}const rl="theme";function uM(){return window.matchMedia("(prefers-color-scheme: dark)").matches}function mM(){let t=null;try{t=localStorage.getItem(rl)}catch{t=document.documentElement.dataset.theme??null}return t==="light"||t==="dark"?t:t==="pink"?"light":uM()?"dark":"light"}class fM{apply(e){const n=e==="toggle"?mM()==="dark"?"light":"dark":e;try{n==="system"?localStorage.removeItem(rl):localStorage.setItem(rl,n)}catch{}return fg(),Nn(on("theme","set",n)),n}}function pM(){let t=null;try{t=localStorage.getItem("theme")}catch{}Nn(on("theme","start",t??"system"))}function gM(t){const e=document.querySelector(".theme-toggle");return e?(e.classList.add("ready"),e.removeAttribute("aria-hidden"),e.removeAttribute("tabindex"),e.addEventListener("click",t),()=>e.removeEventListener("click",t)):()=>{}}const ll=["light","dark","system","pink"];function wM(t){return ll.includes(t)}const yM={light:"☀︎",dark:"☾︎",system:"◐︎",pink:"❀︎"};function Ou(t){const e=n=>`${yM[n]} ${n}`;return{text:`theme   ${ll.map(n=>n===t?`[${e(n)}]`:e(n)).join("   ")}`,html:`<pre class="choices">theme   ${ll.map(n=>n===t?`<strong aria-current="true">${e(n)}</strong>`:`<a href="#" data-run="theme ${n}" title="theme ${n}">${e(n)}</a>`).join("   ")}</pre>`}}function bM(t){return{name:"theme",usage:"theme [light|dark|system|pink|auto]",description:"switch the colours, or toggle them",run({site:e,cwd:n},[s]){const a=e.at(n)?.fields.theme;if(a)return{text:`theme: this page keeps its own, ${a}. It works everywhere else.`,error:!0};if(s===void 0)return Ou(t.apply("toggle"));const o=s==="auto"?"system":s;return wM(o)?Ou(t.apply(o)):{text:`theme: ${s}: choose light, dark, system or pink`,error:!0}}}}const vM={name:"theme",commands:[bM(new fM)],install:t=>(pM(),gM(()=>t.run("theme"))),arrive:()=>fg()},Iu=[{machine:"small",algorithm:"pairs",vertices:8,graphs:150,serial:42.43,openmp:14.34,cuda:2.572},{machine:"small",algorithm:"pairs",vertices:16,graphs:150,serial:738.92,openmp:247.95,cuda:33.06},{machine:"small",algorithm:"pairs",vertices:24,graphs:150,serial:4387.13,openmp:1208.97,cuda:109.093},{machine:"large",algorithm:"pairs",vertices:8,graphs:150,serial:7.483,openmp:1.511,cuda:.653},{machine:"large",algorithm:"pairs",vertices:16,graphs:150,serial:135.505,openmp:25.061,cuda:5.24},{machine:"large",algorithm:"pairs",vertices:24,graphs:150,serial:515.757,openmp:126.228,cuda:18.99},{machine:"small",algorithm:"common-labelling",vertices:8,graphs:50,serial:843.21,openmp:214.51,cuda:33.404},{machine:"small",algorithm:"common-labelling",vertices:16,graphs:50,serial:17061.4,openmp:4284.01,cuda:550.153},{machine:"small",algorithm:"common-labelling",vertices:24,graphs:50,serial:71670.13,openmp:20274.32,cuda:2332.076}],kM={small:"Intel Atom 330, 2 cores, 8 W · NVIDIA 9400M, 16 cores, 10 W",large:"Intel i7 950, 4 cores, 130 W · NVIDIA GT 430, 96 cores, 49 W"},$M={pairs:t=>`Matching every pair of ${t} graphs`,"common-labelling":t=>`Finding one labelling common to ${t} graphs`};function pr(t){if(t<10)return`${t.toFixed(1)} s`;if(t<60)return`${Math.round(t)} s`;const e=Math.floor(t/60);return e<60?e<10?`${e} min ${Math.round(t-e*60)} s`:`${Math.round(t/60)} min`:`${Math.floor(e/60)} h ${e%60} min`}const xM=t=>`×${t>=10?Math.round(t):t.toFixed(1)}`;function Cu(t){const e=Math.max(...t.map(a=>a.serial/a.cuda)),n=(a,o)=>`<span class="bar ${o}" style="--p:${(a/e).toFixed(3)}"></span><span class="factor">${xM(a)}</span>`;return`<figure class="runs"><table class="runs"><thead><tr><th>each graph has</th><th>one thread</th><th>OpenMP, every core</th><th>CUDA, the graphics card</th></tr></thead>${[...new Set(t.map(a=>`${a.algorithm}/${a.machine}`))].map(a=>{const o=t.filter(c=>`${c.algorithm}/${c.machine}`===a),{algorithm:i,machine:r}=o[0],l=o.map(c=>`<tr><th scope="row">${c.vertices} vertices</th><td>${pr(c.serial)}</td><td>${pr(c.openmp)}<div class="speedup">${n(c.serial/c.openmp,"openmp")}</div></td><td>${pr(c.cuda)}<div class="speedup">${n(c.serial/c.cuda,"cuda")}</div></td></tr>`).join("");return`<tbody><tr class="group"><th colspan="4">${$M[i](o[0]?.graphs??0)}<span>${kM[r]}</span></th></tr>${l}</tbody>`}).join("")}</table><figcaption>Measured in 2011, on graphs of the GREC dataset. Each bar is how many times faster than one thread of the same machine, and all the bars are on one scale.</figcaption></figure>`}const SM={name:"thesis-results",stills:{"graph-matching-runs":()=>Cu(Iu)},apps:{"graph-matching-runs":t=>{t.firstChild||(t.innerHTML=Cu(Iu))}}},Pe=[{id:"torrid-nights",name:"torrid nights",variable:"tn",atLeast:!0,threshold:25},{id:"tropical-nights",name:"tropical nights",variable:"tn",atLeast:!0,threshold:20},{id:"hot-days",name:"hot days",variable:"tx",atLeast:!0,threshold:30},{id:"torrid-days",name:"torrid days",variable:"tx",atLeast:!0,threshold:35},{id:"frost-days",name:"frost days",variable:"tn",atLeast:!1,threshold:0},{id:"rainy-days",name:"rainy days",variable:"pp",atLeast:!0,threshold:1},{id:"heavy-rain",name:"days of heavy rain",variable:"pp",atLeast:!0,threshold:20},{id:"downpours",name:"days with a downpour",variable:"pi",atLeast:!0,threshold:10}],[gr]=Pe,hl={variable:gr.variable,atLeast:gr.atLeast,threshold:gr.threshold,months:[0,1,2,3,4,5,6,7,8,9,10,11]};function TM(t,e){const n=t.map(({value:f})=>f),s=Math.floor(Math.min(...n,...(e.spans??[]).map(({value:f})=>f))),a=Math.ceil(Math.max(...n,s+1)),o=Ef(t.map(({year:f})=>f),s,a),{x:i,y:r,slot:l}=o,c=f=>i(f)+l/2,h=[];for(const f of t){const p=h[h.length-1];p&&p[p.length-1]?.year===f.year-1?p.push(f):h.push([f])}const d=h.map(f=>`<polyline class="line" points="${f.map(({year:p,value:g})=>`${O(c(p))},${O(r(g))}`).join(" ")}"/>`).join(""),u=t.map(({year:f,value:p,title:g,partial:w})=>`<circle class="dot${w?" partial":""}" cx="${O(c(f))}" cy="${O(r(p))}" r="3.5"><title>${g}</title></circle>`).join(""),m=o.levels(e.spans??[]);return o.wrap(e.label,`${d}${u}${m}`)}function MM(t,{threshold:e,atLeast:n},s){if(!t)return 0;const[a=0,...o]=t;return o.reduce((i,r,l)=>a+l*s>=e-1e-9===n?i+r:i,0)}const Ye={tn:{code:1002,unit:"°C",name:"daily minimum",summary:"mean",bin:.5,range:[-30,35]},tx:{code:1001,unit:"°C",name:"daily maximum",summary:"mean",bin:.5,range:[-25,50]},pp:{code:1300,unit:"mm",name:"daily rain",summary:"sum",bin:.5,range:[0,250]},pi:{code:1303,unit:"mm/h",name:"most rain in one hour",summary:"max",bin:.5,range:[0,100]}},AM=.95,EM=(t,e)=>new Date(Date.UTC(t,e+1,0)).getUTCDate(),Ot=t=>t.reduce((e,n)=>e+n,0);function OM(t,e){return t.length===0?null:e==="sum"?Ot(t.map(({figure:n})=>n)):e==="max"?Math.max(...t.map(({figure:n})=>n)):Ot(t.map(({figure:n,weight:s})=>n*s))/Ot(t.map(({weight:n})=>n))}function Kl(t,e){const n=Ye[e.variable];return Object.entries(t.years).flatMap(([s,a])=>{const o=a[e.variable];if(!o)return[];const i=Number(s),r=o.months.map(g=>({days:MM(g,e,n.bin),measured:Ot(g?.slice(1)??[])})),l=g=>e.months.includes(g),c=Ot(r.filter((g,w)=>l(w)).map(g=>g.measured)),h=Ot(e.months.map(g=>EM(i,g))),d=Ot(r.filter((g,w)=>l(w)).map(g=>g.days)),u=o.summaries.flatMap((g,w)=>l(w)&&g!==null?[{figure:g,weight:r[w]?.measured??0}]:[]),m=OM(u,n.summary),f=t.soFar?.year===i,p=!f&&c/h>=AM;return[{year:i,days:d,elsewhere:Ot(r.map(g=>g.days))-d,measured:c,expected:h,whole:p,summary:m,months:r,...f&&{through:t.soFar.through}}]}).sort((s,a)=>s.year-a.year)}const Nu=["January","February","March","April","May","June","July","August","September","October","November","December"];function cl(t){const{name:e,unit:n}=Ye[t.variable],s=t.variable==="pi"?"":"a ",a=t.atLeast?`of ${t.threshold} ${n} or more`:`below ${t.threshold} ${n}`,o=Nu[t.months[0]??0],i=Nu[t.months[t.months.length-1]??11],r=t.months.length===12?"whole year":`${o} to ${i}`;return`days with ${s}${e} ${a}, ${r}`}function pg(t,e){const n=Object.values(t.years).flatMap(a=>a[e.variable]?[a[e.variable].record]:[]);return n.length===0?null:n.map(([a,o,i,r])=>e.atLeast?{value:a,date:o}:{value:i,date:r}).reduce((a,o)=>(e.atLeast?o.value>a.value:o.value<a.value)?o:a)}const gg=["January","February","March","April","May","June","July","August","September","October","November","December"],IM=.55;function CM(t,e,{days:n,measured:s}){const a=`${gg[e]} ${t}`;if(s===0)return`<td class="none" title="${a}: not measured"></td>`;const o=Math.round(n/s*1e3)/1e3;return`<td${o>=IM?' class="deep"':""} style="--v:${o}" title="${a}: ${n} of ${s} days">${n||""}</td>`}function NM(t,e){const n=`<tr><th></th>${gg.map(a=>`<th scope="col">${a.slice(0,3)}</th>`).join("")}</tr>`,s=[...t].reverse().map(({year:a,months:o})=>`<tr><th scope="row">${a}</th>${o.map((i,r)=>CM(a,r,i)).join("")}</tr>`);return`<table class="heat calendar${e?" warm":""}"><thead>${n}</thead><tbody>${s.join("")}</tbody></table>`}const ju=t=>t.reduce((e,n)=>e+n,0)/t.length;function Lu(t){const e=t.flatMap(({summary:n})=>n===null?[]:[n]);return{from:t[0]?.year??0,to:t[t.length-1]?.year??0,years:t.length,days:ju(t.map(({days:n})=>n)),summary:e.length?ju(e):null}}function wg(t){const e=t.filter(s=>s.whole);if(e.length<4)return null;const n=Math.floor(e.length/2);return[Lu(e.slice(0,n)),Lu(e.slice(n))]}const jM={mean:"The mean",sum:"The total",max:"The highest"},ks=t=>String(Math.round(t*10)/10),LM=t=>`${t>0?"+":t<0?"−":""}${ks(Math.abs(t))}`,PM=t=>`${vt(t)} ${t.slice(0,4)}`;function FM(t,e){const{unit:n,name:s}=Ye[e.variable],{value:a,date:o}=pg(t,e);return`<p class="record">The ${e.atLeast?"highest":"lowest"} ${s} on record here: ${a} ${n} on ${PM(o)}, whatever months are chosen.</p>`}function yg(t,e){const n=Ye[e.variable],s=`<figcaption><strong>${t.name}</strong> · ${t.altitude} m, ${t.setting} · ${cl(e)}</figcaption>`,a=Kl(t,e);if(a.length===0)return`<figure class="weather">${s}<p>This station has no ${n.name} on record.</p></figure>`;const o=wg(a),i=({from:f,to:p})=>`${f}–${p}`,r=o?'<div class="figures">'+o.map(f=>`<div><strong>${ks(f.days)}</strong>days a year, ${i(f)}</div>`).join("")+`<div><strong>${LM(o[1].days-o[0].days)}</strong>days a year, from one half to the other</div></div>`:"",l=a.map(({year:f,days:p,elsewhere:g,measured:w,expected:b,whole:v,through:k})=>{const x=g>0?`, and ${g} more outside the months chosen`:"";if(k)return{year:f,value:p,running:!0,title:`${f} so far, to ${vt(k)}: ${p} days${x}`};const T=v?"":`, with only ${w} of ${b} days measured`;return{year:f,value:p,partial:!v,title:`${f}: ${p} days${T}${x}`}}),c=(o??[]).map(f=>({from:f.from,to:f.to,value:f.days,label:`${ks(f.days)} a year`})),h=a.flatMap(({year:f,summary:p,whole:g})=>p===null||!g?[]:[{year:f,value:p,title:`${f}: ${ks(p)} ${n.unit}`}]),d=(o??[]).flatMap(f=>f.summary===null?[]:[{from:f.from,to:f.to,value:f.summary,label:`${ks(f.summary)} ${n.unit}`}]),u=`${jM[n.summary]} ${n.name} of each year, ${n.unit}`,m=(n.summary==="mean"?TM:Gr)(h,{label:u,spans:d});return`<figure class="weather">${s}${r}<h4>Days a year</h4>${Gr(l,{label:`Days a year: ${cl(e)}`,spans:c})}<h4>When in the year they fell</h4>${NM(a,e.atLeast&&n.unit==="°C")}<h4>${u}, in the months chosen</h4>${m}`+FM(t,e)+"</figure>"}const $s=[{code:"baic0008",name:"Barcelona - Observatori Fabra, since 1950",municipality:"Barcelona",altitude:412,setting:"wooded hill above the city"},{code:"baic0007",name:"Aeroport del Prat, since 1950",municipality:"El Prat de Llobregat",altitude:3,setting:"airport by the sea"},{code:"baic0019",name:"Granollers, since 1950",municipality:"Granollers",altitude:202,setting:"inland town of the Vallès"},{code:"baic0009",name:"Girona, since 1950",municipality:"Girona",altitude:72,setting:"inland city"},{code:"baic0012",name:"Lleida, since 1950",municipality:"Lleida",altitude:192,setting:"city of the inland plain"},{code:"baic0005",name:"Observatori de l'Ebre, since 1950",municipality:"Roquetes",altitude:49,setting:"observatory in the lower Ebre valley"}],at=[{code:"WU",name:"Badalona - Museu",municipality:"Badalona",altitude:42,setting:"urban, by the sea"},{code:"X4",name:"Barcelona - el Raval",municipality:"Barcelona",altitude:33,setting:"dense city, on a roof"},{code:"X8",name:"Barcelona - Zona Universitària",municipality:"Barcelona",altitude:82,setting:"city edge"},{code:"D5",name:"Barcelona - Observatori Fabra",municipality:"Barcelona",altitude:410,setting:"wooded hill above the city"},{code:"UP",name:"Cabrils",municipality:"Cabrils",altitude:81,setting:"coastal slope, half rural"},{code:"XF",name:"Sabadell - Parc Agrari",municipality:"Sabadell",altitude:259,setting:"farmland beside a city"},{code:"XJ",name:"Girona",municipality:"Girona",altitude:72,setting:"market gardens by the city"},{code:"XE",name:"Tarragona - Complex Educatiu",municipality:"Tarragona",altitude:6,setting:"coast"},{code:"VK",name:"Raimat",municipality:"Lleida",altitude:286,setting:"inland plain, vineyards"}],ot=[{label:"Automatic stations",directory:"/data/weather",running:!0,every:{name:"all",label:"every station"},stations:at},{label:"Long series, since 1950",directory:"/data/climate-series",running:!1,every:{name:"all-series",label:"every long series"},stations:$s}];function Vl(t){const e=ot.find(s=>s.every.name===t);if(e)return{group:e,codes:e.stations.map(({code:s})=>s)};const n=ot.find(s=>s.stations.some(({code:a})=>a===t));return n&&{group:n,codes:[t]}}const wr=[["whole year",[0,1,2,3,4,5,6,7,8,9,10,11]],["June to August",[5,6,7]],["May to October",[4,5,6,7,8,9]],["December to February",[0,1,11]]],BM={tn:[-10,30],tx:[0,45],pp:[.5,100],pi:[.5,60]};function RM(t){const e=ot[0],n=new Map,s=new Map,a=new Map,o=T=>{const $=s.get(T)??(T.running?Al(`${T.directory}/running.json`):Promise.resolve(null));return s.set(T,$),$},i=T=>{const $=a.get(T)??El(T===e?t:y("div"),`${T.directory}/index.json`,T.running?`${T.directory}/running.json`:void 0);return a.set(T,$),$};let r=i(e);const l=y("div");l.append(...t.querySelectorAll("figure"));let c=null,h=hl,d=!1;const u=(T,$)=>y("option",{value:T},$),m=y("select",{onchange:()=>{k(m.value)}},...ot.map(T=>y("optgroup",{label:T.label},...T.stations.map(({code:$,name:M})=>u($,M))))),f=y("select",{onchange:()=>{const T=Pe.find(({id:$})=>$===f.value);T&&v({variable:T.variable,atLeast:T.atLeast,threshold:T.threshold})}},...Pe.map(({id:T,name:$})=>u(T,$))),p=y("select",{onchange:()=>v({months:wr[Number(p.value)]?.[1]??hl.months})},...wr.map(([T],$)=>u($,T))),g=y("output"),w=y("input",{type:"range",step:.5,oninput:()=>v({threshold:Number(w.value)})});function b(){const[T,$]=BM[h.variable];w.min=String(T),w.max=String($),w.value=String(h.threshold),g.textContent=`${h.atLeast?"":"below "}${h.threshold} ${Ye[h.variable].unit}${h.atLeast?" or more":""}`,c&&(l.innerHTML=yg(c,h))}function v(T){h={...h,...T},b()}async function k(T){const $=Vl(T)?.group??e,M=n.get(T)??fetch(`${$.directory}/${T}.json`).then(I=>I.json());n.set(T,M);try{const[I,j]=await Promise.all([M,o($)]);if(d||m.value!==T)return;c=kt(I,j,`${T}.json`);const N=i($);N!==r&&r.replaceWith(N),r=N,b()}catch{n.delete(T),l.replaceChildren(y("p",{},"The measurements for this station did not arrive. The rest of the page does not depend on them."))}}t.addEventListener(rn,T=>{const{station:$,kind:M,threshold:I,months:j}=T.detail,N=Pe.find(({id:G})=>G===M);if(!N)return;const C=String(j).split(",").map(Number);f.value=N.id;const B=wr.findIndex(([,G])=>G.join(",")===C.join(","));B>=0&&(p.value=String(B)),h={variable:N.variable,atLeast:N.atLeast,threshold:Number(I),months:C},m.value=String($),k(m.value)});const x=y("div",{class:"dials"},y("label",{},"Station",m),y("label",{},"Counting",f),y("label",{},"Threshold: ",g,w),y("label",{},"Months",p));return t.replaceChildren(x,l,r),k(m.value),()=>{d=!0}}const DM=-99,Pu=t=>(t??"").trim().padStart(2,"0");function WM(t){const e=t.split(/\r?\n/),n=e.findIndex(h=>h.startsWith("ANY	"));if(n<0)throw new Error("the answer is not a series of the Meteocat: it names no columns");const s=(e[n]??"").trim().split("	"),a=h=>s.indexOf(h),[o,i,r]=[a("PPT"),a("TX"),a("TN")];if(o<0||i<0||r<0)throw new Error(`the series has no ${["PPT","TX","TN"].filter(h=>a(h)<0).join(", ")}`);const l=(h,d)=>{const u=Number(h[d]);return Number.isFinite(u)&&u>DM?u:null},c=[];for(const h of e.slice(n+1)){if(h.trim()==="")continue;const d=h.trim().split("	"),u=`${d[0]}-${Pu(d[1])}-${Pu(d[2])}`,m=c.at(-1)?.date??"";if(u===m)throw new Error(`the series has ${u} twice`);if(u<m)throw new Error(`the series is out of order: ${u} comes after ${m}`);c.push({date:u,pp:l(d,o),tx:l(d,i),tn:l(d,r)})}return c}function HM(t,e,[n,s]){if(t.length===0)return null;const a=Math.round((s-n)/e),o=new Map;for(const c of t){const h=Math.min(a-1,Math.max(0,Math.floor((c-n)/e+1e-9)));o.set(h,(o.get(h)??0)+1)}const i=Math.min(...o.keys()),r=Math.max(...o.keys());return[Math.round((n+i*e)*1e3)/1e3,...Array.from({length:r-i+1},(c,h)=>o.get(i+h)??0)]}const qM=(t,e)=>Math.round(t*10**e)/10**e;function zM(t,e){if(t.length===0)return null;if(e==="max")return Math.max(...t);const n=t.reduce((s,a)=>s+a,0);return qM(e==="sum"?n:n/t.length,2)}function bg(t,e){const n=Array.from({length:12},(o,i)=>t.filter(({date:r})=>Number(r.slice(5,7))===i+1).map(({value:r})=>r)),s=t.reduce((o,i)=>i.value>o.value?i:o),a=t.reduce((o,i)=>i.value<o.value?i:o);return{months:n.map(o=>HM(o,e.bin,e.range)),summaries:n.map(o=>zM(o,e.summary)),record:[s.value,s.date,a.value,a.date]}}const GM="https://static-m.meteo.cat/content/climatologia/series-climatiques",_M=["tn","tx","pp"],Fu=t=>(Date.UTC(t+1,0,1)-Date.UTC(t,0,1))/864e5;function UM(t,e,n){const s=e.filter(({date:a})=>a.startsWith(`${n}-`));if(s.length===0)throw new Error(`${t} does not reach ${n} yet`);if(s.length!==Fu(n))throw new Error(`${t} has ${s.length} days of ${n}, not ${Fu(n)}`);return Object.fromEntries(_M.flatMap(a=>{const o=s.flatMap(({date:i,[a]:r})=>r===null?[]:[{date:i,value:r}]);return o.length>0?[[a,bg(o,Ye[a])]]:[]}))}const YM={name:"climate-series",directory:"public/data/climate-series",firstYear:1950,answers:"text",files:$s.map(t=>`${t.code}.json`),about:{measures:"daily minimum and maximum temperature and daily rain, checked and homogenised",network:"CADTEP, the Meteocat's long series since 1950",attribution:"Servei Meteorològic de Catalunya, CADTEP (Prohom and others, 2023).",dataset:"https://www.meteo.cat/wpweb/climatologia/dades-i-productes-climatics/series-climatiques-des-de-1950/",stations:$s},requestsFor(){return $s.map(t=>`${GM}/${t.code}d.txt`)},withYear(t,e,n){return Object.fromEntries($s.map((s,a)=>{const o=`${s.code}.json`,i=WM(String(n[a]));return[o,{...s,years:{...t[o]?.years,[e]:UM(s.name,i,e)}}]}))}},Bu=ot.flatMap(t=>[...t.stations.map(({code:e})=>e),t.every.name]),Ru=t=>`${t.slice(0,-1).join(", ")} or ${t.at(-1)}`,yr=t=>typeof t=="number"?t:typeof t=="string"&&t.trim()!==""?Number(t):Number.NaN;function JM(t){const e=String(t.station??Bu[0]),n=Vl(e);if(!n)return{refused:`station: ${e} is not one of ${Ru(Bu)}`};const s=String(t.kind??Pe[0]?.id),a=Pe.find(({id:h})=>h===s);if(!a)return{refused:`kind: ${s} is not one of ${Ru(Pe.map(({id:h})=>h))}`};const o=t.threshold===void 0?a.threshold:yr(t.threshold);if(!Number.isFinite(o))return{refused:`threshold: ${String(t.threshold)} is not a number`};const i=Array.isArray(t.months)?t.months:t.months===void 0?Array.from({length:12},(h,d)=>d+1):[t.months],r=i.find(h=>!Number.isInteger(h)||h<1||h>12);if(r!==void 0)return{refused:`months: ${String(r)} is not a month from 1 to 12`};const l=t.from===void 0?void 0:yr(t.from);if(l!==void 0&&!Number.isInteger(l))return{refused:`from: ${String(t.from)} is not a year`};const c=t.to===void 0?void 0:yr(t.to);return c!==void 0&&!Number.isInteger(c)?{refused:`to: ${String(t.to)} is not a year`}:{codes:n.codes,group:n.group,kind:s,question:{variable:a.variable,atLeast:a.atLeast,threshold:o,months:[...new Set(i)].sort((h,d)=>h-d).map(h=>h-1)},...l!==void 0&&{from:l},...c!==void 0&&{to:c}}}const Du="weather",Va=t=>Math.round(t*10)/10,KM=t=>t.reduce((e,n)=>e+n,0)/t.length,VM=(t,e)=>e.running?t(`${e.directory}/running.json`).then(n=>Bt(()=>n,""),()=>null):Promise.resolve(null);async function XM(t,e,n,s){return(await Promise.allSettled(t.map(o=>n(`${e.directory}/${o}.json`).then(i=>kt(JSON.parse(i),s,`${o}.json`))))).flatMap(o=>o.status==="fulfilled"?[o.value]:[])}function Wu(t,e,n=-1/0,s=1/0){const a=Kl(t,e),o=wg(a),i=a.filter(l=>l.whole),r=pg(t,e);return{station:{code:t.code,name:t.name,municipality:t.municipality,altitudeMetres:t.altitude,setting:t.setting},years:a.filter(({year:l})=>l>=n&&l<=s).map(({year:l,days:c,whole:h,measured:d,expected:u,through:m})=>({year:l,days:c,whole:h,measuredDays:d,expectedDays:u,...m&&{soFarThrough:m}})),halves:o?.map(l=>({from:l.from,to:l.to,years:l.years,daysPerYear:Va(l.days)}))??null,...o&&{changeDaysPerYear:Va(o[1].days-o[0].days)},daysPerYearRecently:o?Va(o[1].days):i.length?Va(KM(i.map(({days:l})=>l))):null,...r&&{[e.atLeast?"highestOnRecord":"lowestOnRecord"]:{value:r.value,unit:Ye[e.variable].unit,date:r.date}}}}function ZM(t,e,n){const[s,a]=t.halves??[],o=s&&a?`: ${s.daysPerYear} a year ${s.from}–${s.to}, ${a.daysPerYear} a year ${a.from}–${a.to} (${t.changeDaysPerYear>=0?"+":""}${t.changeDaysPerYear})`:": too few whole years to halve the record",i=n&&t.years.find(({year:r})=>r===n.year);return`${t.station.name}, ${e}${o}.${i?` ${n.year} so far, to ${vt(n.through)}: ${i.days}.`:""}`}const QM={name:"hot-nights",description:`Days of a kind counted year by year at ${at.length} automatic weather stations of the Meteocat in Catalonia, from 1988, or in ${ot[1]?.stations.length} of its long series, checked and homogenised by its climatologists, from 1950: torrid nights (the daily minimum at 25 °C or more), tropical nights (20 °C or more), hot and torrid days, frost, rain. For a station or a series: every year's count, whether it was measured whole, the year still running so far where it is kept, the two halves of the record compared, and its most extreme day; for all, or all-series: them side by side.`,inputSchema:{type:"object",properties:{station:{type:"string",enum:ot.flatMap(t=>[...t.stations.map(({code:e})=>e),t.every.name]),default:at[0]?.code,description:ot.map(t=>`${t.stations.map(({code:e,name:n})=>`${e} ${n}`).join("; ")}; or ${t.every.name}, ${t.every.label}`).join(". ")},kind:{type:"string",enum:Pe.map(({id:t})=>t),default:Pe[0]?.id,description:Pe.map(({id:t,name:e,atLeast:n,threshold:s,variable:a})=>`${t}: ${e}, ${Ye[a].name} ${n?"at least":"below"} ${s} ${Ye[a].unit}`).join("; ")},threshold:{type:"number",description:"moves the kind's threshold, in its unit: °C, mm or mm/h"},months:{type:"array",items:{type:"integer",minimum:1,maximum:12},description:"the months to count in, January being 1; every month when left out"},from:{type:"integer",description:"the first year to list; the halves are always of the whole record"},to:{type:"integer",description:"the last year to list"}},required:[],additionalProperties:!1},readOnly:!0,shows:!0,async answer(t,{site:e,read:n}){const s=JM(t);if("refused"in s)return s;const{codes:a,group:o,question:i,kind:r,from:l,to:c}=s,h=JSON.parse(await n(`${o.directory}/index.json`)),d=await VM(n,o),u=await XM(a,o,n,d);if(u.length===0)return{refused:"the measurements did not arrive; ask again"};const m=cl(i),f=Uo(e,Du)?.route,p={source:h.attribution,refreshed:d&&u.some(b=>b.soFar)?d.refreshed:h.refreshed,...f!==void 0&&{route:f}};if(a.length===1){const[b]=u,v=Wu(b,i,l,c);return{summary:ZM(v,m,b.soFar),data:{question:m,...v},...p,show:{app:Du,values:{station:b.code,kind:r,threshold:i.threshold,months:i.months.join(",")}}}}const g=u.map(b=>Wu(b,i,l,c)).sort((b,v)=>(v.daysPerYearRecently??-1)-(b.daysPerYearRecently??-1)),w=g.map(({station:b,daysPerYearRecently:v})=>`${b.name}, ${v??"no whole year"}${v===null?"":" a year"}`).join("; ");return{summary:`Most ${m}, in the second half of each record: ${w}.`,data:{question:m,stations:g.map(({station:b,...v})=>({code:b.code,name:b.name,...v}))},...p}}};function br(t,e=t.threshold){const{name:n,unit:s}=Ye[t.variable];return`the ${n} ${t.atLeast?"at least":"below"} ${e} ${s}`}const vg={kind:"choice",choices:ot.flatMap(t=>[...t.stations.map(e=>({value:e.code,label:e.name})),{value:t.every.name,label:t.every.label,pools:!0}])};function kg(t,e){const n=Vl(e);if(!n)throw new Error(`station: there is no station ${e}`);const{group:s,codes:a}=n,o=`${s.directory}/running.json`,i=s.running?jl(t,o):null,r=i===null?null:Bt(()=>i,o),l=a.map(d=>kt(JSON.parse(t(`${s.directory}/${d}.json`)),r,`${d}.json`)),c=JSON.parse(t(`${s.directory}/index.json`)),h=r&&r.refreshed>c.refreshed?r.refreshed:c.refreshed;return{stations:l,every:s.every.name===e,credit:{said:c.attribution,refreshed:h}}}function eA(t){const e=t.split(/[\s,]+/).filter(Boolean).map(Number),n=e.find(s=>!Number.isInteger(s)||s<1||s>12);if(n!==void 0)throw new Error(`months: ${n} is not a month: January is 1, December 12`);return e.length>0?e.map(s=>s-1):Array.from({length:12},(s,a)=>a)}const tA={name:"weather-days",title:"Days of a kind",role:"source",shelf:"Weather",summary:"How many days of a kind each year at a weather station, or in one of the long series: torrid or tropical nights, hot days, frost, rain — the threshold moved if asked.",words:["temperature","climate","heat","heatwave"],sentence:"Count the {kind} each year at {station}[, the threshold at {threshold}][, in the months {months}]",inputs:[{name:"station",label:"station",type:"text",initial:at[0]?.code??"WU",editor:vg},{name:"kind",label:"kind",type:"text",initial:Pe[0]?.id??"torrid-nights",editor:{kind:"choice",choices:Pe.map(t=>({value:t.id,label:t.name,about:br(t)}))}},{name:"threshold",label:"threshold",type:"number",optional:!0,editor:{kind:"number",min:-20,max:60,step:.5},hint:"moves the kind's own: °C, mm or mm/h"},{name:"months",label:"months",type:"text",optional:!0,hint:"the months to count in, January being 1, as: 6 7 8; every month when left empty"}],outputs:[{name:"table",label:"table",type:"table"}],run:(t,{read:e})=>{const n=Pe.find(u=>u.id===t.kind);if(!n)throw new Error(`kind: there is no kind ${String(t.kind)}: there are ${Pe.map(u=>u.id).join(", ")}`);const s=t.threshold===void 0?n.threshold:Number(t.threshold),a={variable:n.variable,atLeast:n.atLeast,threshold:s,months:eA(String(t.months??""))},o=String(t.station),{stations:i,every:r,credit:l}=kg(e,o),c=i.flatMap(u=>Kl(u,a).map(m=>({...r&&{station:u.code},year:m.year,days:m.days,measured:m.measured,whole:m.whole?"yes":"no"}))),h=Ye[n.variable];return{outputs:{table:{columns:[...r?[{name:"station",kind:"text",key:!0}]:[],{name:"year",kind:"number",key:!0},{name:"days",kind:"number",about:`${n.name}: ${br(n,s)}`},{name:"measured",kind:"number",about:"the days measured in the months asked"},{name:"whole",kind:"text",about:"yes when nearly every day was measured, and the year is over"}],rows:c,credits:[l]}},said:`${n.name}: ${h.name} ${n.atLeast?"≥":"<"} ${s} ${h.unit}`,means:{kind:br(n,s)}}}},nA=.95,sA=(t,e)=>new Date(Date.UTC(t,e+1,0)).getUTCDate(),Hu=t=>(t??[0]).slice(1).reduce((e,n)=>e+n,0),aA={name:"weather-months",title:"Weather by month",role:"source",shelf:"Weather",summary:"A weather station of the Meteocat, or one of its long series, month by month: the mean daily minimum and maximum, the rain, and the most rain in an hour.",words:["temperature","climate"],sentence:"Take the weather at {station}, month by month",inputs:[{name:"station",label:"station",type:"text",initial:at[0]?.code??"WU",editor:vg}],outputs:[{name:"table",label:"table",type:"table"}],run:(t,{read:e})=>{const n=String(t.station),{stations:s,every:a,credit:o}=kg(e,n),i=s.flatMap(l=>Object.entries(l.years).flatMap(([c,h])=>Array.from({length:12},(d,u)=>{const[m,f,p,g]=[h.tn?.summaries[u]??null,h.tx?.summaries[u]??null,h.pp?.summaries[u]??null,h.pi?.summaries[u]??null];if(m===null&&f===null&&p===null)return null;const w=Math.max(Hu(h.tn?.months[u]),Hu(h.tx?.months[u])),b=l.soFar?.year===Number(c);return{...a&&{station:l.code},year:Number(c),month:u+1,season:qs(u+1),tn:m,tx:f,rain:p,downpour:g,days:w,whole:!b&&w>=nA*sA(Number(c),u)?"yes":"no"}}).filter(d=>d!==null)));return{outputs:{table:{columns:[...a?[{name:"station",kind:"text",key:!0}]:[],{name:"year",kind:"number",key:!0},{name:"month",kind:"number",key:!0},{name:"season",kind:"text",key:!0,about:"winter is December to February, as meteorologists count it",order:Hs},{name:"tn",kind:"number",unit:"°C",about:"the mean daily minimum"},{name:"tx",kind:"number",unit:"°C",about:"the mean daily maximum"},{name:"rain",kind:"number",unit:"mm",about:"the month's rain"},{name:"downpour",kind:"number",unit:"mm/h",about:"the most rain in one hour, which the long series do not have"},{name:"days",kind:"number",about:"the days measured"},{name:"whole",kind:"text",about:"yes when nearly every day was measured, and the month is over"}],rows:i,credits:[o]}}}}},oA={name:"weather-stations",title:"Weather stations",role:"source",shelf:"Weather",summary:"The weather stations themselves, and the long series: their code, name, town, height above the sea, what is around them, and which kind of record each is.",sentence:"Take the list of the weather stations and the long series",inputs:[],outputs:[{name:"table",label:"table",type:"table"}],run:()=>({outputs:{table:{columns:[{name:"station",kind:"text",key:!0},{name:"name",kind:"text"},{name:"municipality",kind:"text"},{name:"altitude",kind:"number",unit:"m"},{name:"setting",kind:"text"},{name:"record",kind:"text",about:"an automatic station of the network, or one of the Meteocat's long series, checked and homogenised since 1950"}],rows:ot.flatMap(e=>e.stations.map(n=>({station:n.code,name:n.name,municipality:n.municipality,altitude:n.altitude,setting:n.setting,record:e.label})))}}})},iA=[aA,tA,oA],qu="7bvh-jvq2",$g=5e4,xg=Object.entries(Ye),rA="No representatiu",lA=["Representatiu",""];function zu(t,e){if(!Array.isArray(t))throw new Error("the portal did not answer with rows");if(t.length>=$g)throw new Error("the answer was cut short at the limit");const n=t;if(n.length===0)throw new Error("the portal has no days of it yet");if(e&&!n.some(o=>o.data_lectura?.slice(5,7)==="12"))throw new Error("the year does not reach December yet");const s=new Map,a=new Set;for(const o of n){const i=o.estat??"";if(i===rA)continue;if(!lA.includes(i))throw new Error(`the network marks days as "${i}", which nobody has decided how to read`);const r=o.data_lectura?.slice(0,10)??"",l=`${o.codi_estacio}/${o.codi_variable}`;if(a.has(`${l}/${r}`))throw new Error(`${l} has ${r} twice`);a.add(`${l}/${r}`);const c=Number(o.valor);Number.isFinite(c)&&s.set(l,[...s.get(l)??[],{date:r,value:c}])}return s}function Gu(t,e,n){return Object.fromEntries(at.map(s=>{const a=`${s.code}.json`,o=xg.flatMap(([l,c])=>{const h=n.get(`${s.code}/${c.code}`);return h?[[l,bg(h,c)]]:[]}),i=Object.fromEntries(o),r={...t[a]?.years,...o.length?{[e]:i}:{}};return[a,{...s,years:r}]}))}const hA={name:"weather",directory:"public/data/weather",firstYear:1988,files:at.map(t=>`${t.code}.json`),about:{measures:"daily minimum and maximum temperature, daily rain, most rain in one hour",network:"Xarxa d'Estacions Meteorològiques Automàtiques (XEMA)",attribution:"Servei Meteorològic de Catalunya (XEMA). Dades obertes de la Generalitat de Catalunya.",dataset:`https://analisi.transparenciacatalunya.cat/d/${qu}`,stations:at},requestsFor(t){const e=at.map(s=>`'${s.code}'`).join(","),n=xg.map(([,s])=>s.code).join(",");return[Cf(qu,{select:"codi_estacio,codi_variable,data_lectura,valor,estat",where:`codi_estacio in (${e}) and codi_variable in (${n}) and data_lectura between '${t}-01-01T00:00:00' and '${t}-12-31T23:59:59'`,limit:$g})]},withYear(t,e,n){return Gu(t,e,zu(n[0],!0))},soFar(t,e){const n=zu(e[0],!1),s=[...n.values()].flat().reduce((a,{date:o})=>o>a?o:a,"");return{files:Gu({},t,n),through:s}}},cA=t=>{const e=`${at[0]?.code}.json`,n=Bt(t,"/data/weather/running.json"),s=kt(JSON.parse(t(`/data/weather/${e}`)),n,e),a=JSON.parse(t("/data/weather/index.json"));return yg(s,hl)+Go(a,n)},dA={name:"weather",apps:{weather:RM},stills:{weather:cA},sources:[hA,YM],tools:[QM],nodes:iA},dl=new wf,vr="header-world",uo={saved(){try{const t=localStorage.getItem(vr);if(!t)return null;const e=JSON.parse(t);return[e.seed,e.levels,e.roughness,e.share].every(s=>typeof s=="number"&&Number.isFinite(s))?e:null}catch{return null}},remember(t){try{localStorage.setItem(vr,JSON.stringify(t))}catch{}},forget(){try{localStorage.removeItem(vr)}catch{}}};function Sg(t,e,n){const s=t.mesh.faces[n*3]??0,a=t.mesh.faces[n*3+1]??0,o=t.mesh.faces[n*3+2]??0;return((e[s]??0)+(e[a]??0)+(e[o]??0))/3}function uA(t,e){return Sg(t,t.mesh.radii,e)}const mA=[24,92,168],fA=[62,176,206],pA=[214,196,138],_u=[190,158,84],kr=[70,138,66],gA=[74,104,76],wA=[136,128,116],Uu=[238,243,247];function tn(t,e,n){const s=Math.min(1,Math.max(0,n));return[t[0]+(e[0]-t[0])*s,t[1]+(e[1]-t[1])*s,t[2]+(e[2]-t[2])*s]}function yA(t){return t>.78?_u:t>.62?tn(kr,_u,(t-.62)/.16):t>.3?kr:tn(gA,kr,(t-.12)*5.5)}const Tg=t=>{const e=new Uint8ClampedArray(t.mesh.faceCount*3),n=t.mesh.radii.reduce((a,o)=>Math.max(a,o),-1/0),s=Math.max(1e-6,n-t.seaRadius);for(let a=0;a<t.mesh.faceCount;a+=1){const o=(uA(t,a)-t.seaRadius)/s,i=Sg(t,t.temperature,a);let r;o<=.002?(r=tn(fA,mA,.55),i<.16&&(r=tn(r,Uu,(.16-i)*6))):(r=tn(pA,yA(i),Math.min(1,o*9)),r=tn(r,wA,Math.max(0,o-.55)*2.2),i<.26&&(r=tn(r,Uu,(.26-i)*4))),e[a*3]=r[0],e[a*3+1]=r[1],e[a*3+2]=r[2]}return{...t,faceColour:e}};function Mg(t,e){const n=new Float32Array(t.length*3),s=new Float32Array(t.length),a=new Float32Array(t.length);t.forEach((i,r)=>{n[r*3]=i.direction[0],n[r*3+1]=i.direction[1],n[r*3+2]=i.direction[2],s[r]=i.radius,a[r]=i.surface});const o=new Uint32Array(e.length*3);return e.forEach(([i,r,l],c)=>{o[c*3]=i,o[c*3+1]=r,o[c*3+2]=l}),{directions:n,radii:s,surface:a,faces:o,faceCount:e.length,vertexCount:t.length}}const bA=(t,e)=>(t+e)/2;function vA(t,e,n=bA){const s=Array.from({length:t.vertexCount},(r,l)=>({direction:[t.directions[l*3]??0,t.directions[l*3+1]??0,t.directions[l*3+2]??0],radius:t.radii[l]??1,surface:t.surface[l]??0})),a=new Map,o=(r,l)=>{const c=r<l?`${r}:${l}`:`${l}:${r}`,h=a.get(c);if(h!==void 0)return h;const d=s[r],u=s[l],[m,f,p]=d.direction,[g,w,b]=u.direction,v=Math.hypot(m*d.radius-g*u.radius,f*d.radius-w*u.radius,p*d.radius-b*u.radius),[k,x,T]=[(m+g)/2,(f+w)/2,(p+b)/2],$=Math.hypot(k,x,T)||1,M=n(d.surface,u.surface);s.push({direction:[k/$,x/$,T/$],radius:(d.radius+u.radius)/2+e(v),surface:M});const I=s.length-1;return a.set(c,I),I},i=[];for(let r=0;r<t.faceCount;r+=1){const l=t.faces[r*3],c=t.faces[r*3+1],h=t.faces[r*3+2],d=o(l,c),u=o(c,h),m=o(h,l);i.push([l,d,m],[c,u,d],[h,m,u],[d,u,m])}return Mg(s,i)}function kA(t,e){return{...t,mesh:e,temperature:new Float32Array(e.vertexCount),faceColour:new Uint8ClampedArray(e.faceCount*3)}}const Ag=(t=4,e=.28,n=.2)=>s=>{const a=zs(s.seed);let o=s.mesh;const i=Float32Array.from(o.surface,()=>a());o={...o,surface:i};for(let r=0;r<t;r+=1)o=vA(o,l=>l*e*(a()-.5),(l,c)=>{const h=.5+(a()-.5)*(l-c)*n;return Math.min(1,Math.max(0,l*(1-h)+c*h))});return kA(s,o)},Eg=(t=.55)=>e=>{const n=Float32Array.from(e.mesh.radii).sort(),s=Math.min(n.length-1,Math.floor(n.length*t)),a=n[s]??1,o=Float32Array.from(e.mesh.radii,i=>Math.max(i,a));return{...e,mesh:{...e.mesh,radii:o},seaRadius:a}};function $A(t,e){return Math.abs(t.mesh.directions[e*3+1]??0)}const Og=({equator:t=1,pole:e=.05,peak:n=0}={})=>s=>{const a=new Float32Array(s.mesh.vertexCount),o=s.mesh.radii,i=o.reduce((c,h)=>Math.min(c,h),1/0),l=o.reduce((c,h)=>Math.max(c,h),-1/0)-i||1;for(let c=0;c<s.mesh.vertexCount;c+=1){const h=((o[c]??1)-i)/l,d=$A(s,c)**2.2;a[c]=t+(e-t)*d+(n-t)*h}return{...s,temperature:a}},Ge=(1+Math.sqrt(5))/2,xA=[[-1,Ge,0],[1,Ge,0],[-1,-Ge,0],[1,-Ge,0],[0,-1,Ge],[0,1,Ge],[0,-1,-Ge],[0,1,-Ge],[Ge,0,-1],[Ge,0,1],[-Ge,0,-1],[-Ge,0,1]],SA=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];function TA(){const t=xA.map(([e,n,s])=>{const a=Math.hypot(e,n,s);return{direction:[e/a,n/a,s/a],radius:1,surface:0}});return Mg(t,SA.map(e=>[...e]))}function MA(t){const e=TA();return{seed:t,mesh:e,temperature:new Float32Array(e.vertexCount),faceColour:new Uint8ClampedArray(e.faceCount*3),seaRadius:0}}const AA=[Ag(),Eg(),Og(),Tg];function EA(t,e=AA){return e.reduce((n,s)=>s(n),MA(t))}function Ig(t){return EA(t.seed,[Ag(t.levels,t.roughness),Eg(t.share),Og(),Tg])}const Yu=.3,OA=[-.5,.45,.74],IA=1.02;class Xl{size;pixels;depth;view=new Float32Array(0);screen=new Float32Array(0);constructor(e,n=new Uint8ClampedArray(e*e*4)){if(n.length!==e*e*4)throw new Error(`SphereRaster: ${e}×${e} needs ${e*e*4} bytes, not ${n.length}`);this.size=e,this.pixels=n,this.depth=new Float32Array(e*e)}paint(e,n){const{size:s,pixels:a,depth:o}=this;a.fill(0),o.fill(-1/0);const[i,r,l]=CA(n.light??OA),c=n.tilt??-.38,h=Math.cos(c),d=Math.sin(c),u=Math.cos(n.rotation),m=Math.sin(n.rotation),{directions:f,radii:p,faces:g,faceCount:w,vertexCount:b}=e.mesh;let v=1;for(let $=0;$<b;$+=1){const M=p[$]??1;M>v&&(v=M)}const k=s/(2*v*IA);this.view.length<b*3&&(this.view=new Float32Array(b*3),this.screen=new Float32Array(b*3));const x=this.view,T=this.screen;for(let $=0;$<b;$+=1){const M=p[$]??1,I=(f[$*3]??0)*M,j=(f[$*3+1]??0)*M,N=(f[$*3+2]??0)*M,C=I*u-N*m,B=I*m+N*u,G=j*h+B*d,S=-j*d+B*h;x[$*3]=C,x[$*3+1]=G,x[$*3+2]=S,T[$*3]=s/2+C*k,T[$*3+1]=s/2-G*k,T[$*3+2]=S}for(let $=0;$<w;$+=1){const M=g[$*3]??0,I=g[$*3+1]??0,j=g[$*3+2]??0,N=T[M*3],C=T[M*3+1],B=T[M*3+2],G=T[I*3],S=T[I*3+1],P=T[I*3+2],q=T[j*3],H=T[j*3+1],D=T[j*3+2],Z=(G-N)*(H-C)-(S-C)*(q-N);if(Z>=0)continue;const ae=x[M*3],z=x[M*3+1],W=x[M*3+2],se=x[I*3]-ae,E=x[I*3+1]-z,F=x[I*3+2]-W,U=x[j*3]-ae,he=x[j*3+1]-z,J=x[j*3+2]-W,ne=E*J-F*he,re=F*U-se*J,ce=se*he-E*U,Ae=Math.hypot(ne,re,ce)||1,un=ne/Ae*i+re/Ae*r+ce/Ae*l,Dt=Yu+(1-Yu)*Math.max(0,un),ei=(e.faceColour[$*3]??0)*Dt,ti=(e.faceColour[$*3+1]??0)*Dt,Ks=(e.faceColour[$*3+2]??0)*Dt,Vs=Math.max(0,Math.floor(Math.min(N,G,q))),Xs=Math.min(s-1,Math.ceil(Math.max(N,G,q))),Zs=Math.max(0,Math.floor(Math.min(C,S,H))),Qs=Math.min(s-1,Math.ceil(Math.max(C,S,H)));for(let $t=Zs;$t<=Qs;$t+=1)for(let Wt=Vs;Wt<=Xs;Wt+=1){const mn=Wt+.5,Un=$t+.5,ea=(G-N)*(Un-C)-(S-C)*(mn-N),fn=(q-G)*(Un-S)-(H-S)*(mn-G),pn=(N-q)*(Un-H)-(C-H)*(mn-q);if(ea>0||fn>0||pn>0)continue;const Ht=fn/Z,Yn=pn/Z,R=B*Ht+P*Yn+D*(1-Ht-Yn),Y=$t*s+Wt;R<=o[Y]||(o[Y]=R,a[Y*4]=ei,a[Y*4+1]=ti,a[Y*4+2]=Ks,a[Y*4+3]=255)}}return a}}function CA([t,e,n]){const s=Math.hypot(t,e,n)||1;return[t/s,e/s,n/s]}const NA=.2,jA=.36,LA=[{upTo:20,dark:4,bright:12},{upTo:70,dark:6,bright:14},{upTo:160,dark:2,bright:10},{upTo:198,dark:3,bright:11},{upTo:275,dark:1,bright:9},{upTo:330,dark:5,bright:13},{upTo:360,dark:4,bright:12}];function PA(t,e,n){const s=Math.max(t,e,n),a=Math.min(t,e,n),o=(s+a)/2/255;if((s===0?0:(s-a)/s)<NA)return o<.08?0:o<.5?8:o<.8?7:15;const r=s-a;let l;s===t?l=(e-n)/r*60:s===e?l=(2+(n-t)/r)*60:l=(4+(t-e)/r)*60,l<0&&(l+=360);const c=LA.find(({upTo:h})=>l<h)??{dark:4,bright:12};return o<.08?0:o>=jA?c.bright:c.dark}function FA(t,e){const n=(a,o)=>{const i=(o*e+a)*4;return(t[i+3]??0)===0?-1:PA(t[i]??0,t[i+1]??0,t[i+2]??0)},s=[];for(let a=0;a<e/2;a+=1){const o=[];for(let i=0;i<e;i+=1)o.push({top:n(i,a*2),bottom:n(i,a*2+1)});s.push(o)}return s}const ms=["#000000","#0000aa","#00aa00","#00aaaa","#aa0000","#aa00aa","#aa5500","#aaaaaa","#555555","#5555ff","#55ff55","#55ffff","#ff5555","#ff55ff","#ffff55","#ffffff"];function BA(t){const e=({top:n,bottom:s})=>n<0&&s<0?"<span> </span>":n<0?`<span style="color:${ms[s]}">▄</span>`:s<0?`<span style="color:${ms[n]}">▀</span>`:n===s?`<span style="color:${ms[n]}">█</span>`:`<span style="color:${ms[n]};background:${ms[s]}">▀</span>`;return t.map(n=>n.map(e).join("")).join(`
`)}const ul={levels:4,roughness:.28,share:.55},fs=32;let $r=null,Ju=null,xr=null;function Ku(t,e){const n=document.querySelector('link[rel="icon"]');if(!n)return;$r??=Object.assign(document.createElement("canvas"),{width:fs,height:fs});const s=$r.getContext("2d");s&&(xr??=s.createImageData(fs,fs),Ju??=new Xl(fs,xr.data),Ju.paint(t,{rotation:e}),s.putImageData(xr,0,0),n.type="image/png",n.href=$r.toDataURL("image/png"))}const RA=90,DA=1e3/12,WA=400,Sr=new WeakMap;function HA(t){const e=(t.textContent??"").split(`
`);return{columns:Math.max(...e.map(n=>n.length)),rows:e.length}}function ml(t,e){Sr.get(t)?.();const n=e??{...ul,seed:Math.floor(Math.random()*16777215)},{columns:s,rows:a}=HA(t),o=Math.min(s,a*2),i=Ig(n),r=new Xl(o);t.dataset.seed=String(n.seed),t.title=`World ${n.seed}, ${i.mesh.faceCount.toLocaleString("en")} triangles`;const l=g=>{t.innerHTML=BA(FA(r.paint(i,{rotation:g}),o)),t.classList.add("grown")};if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return l(.6),Ku(i,.6),Sr.set(t,()=>{}),()=>{};let c=0,h=-1/0,d=-1/0;const u=performance.now(),m=Ws(t),f=g=>{const w=(g-u)/1e3/RA*Math.PI*2;m.onScreen()&&g-h>=DA&&(l(w),h=g),g-d>WA&&(Ku(i,w),d=g),c=requestAnimationFrame(f)};c=requestAnimationFrame(f);const p=()=>{cancelAnimationFrame(c),m.stop()};return Sr.set(t,p),p}function qA(){const t=document.querySelector(".planet");return t?ml(t,uo.saved()??void 0):()=>{}}const On=360,zA=60,GA=1.4,Vu=Math.PI*2/zA,Xu=Math.PI*4;function _A(t){const e=y("canvas",{class:"world",width:On,height:On}),n=e.getContext("2d");if(!n)return()=>{};const s={...ul,seed:Math.floor(Math.random()*16777215)},a=n.createImageData(On,On),o=new Xl(On,a.data),i=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let r,l=.6,c=-.38,h=!i,d=null,u=0,m=performance.now();const f=y("p",{class:"hint"}),p=document.querySelector(".planet"),g=(20*4**ul.levels).toLocaleString("en"),w=()=>{r=Ig(s);const C=uo.saved();f.textContent=`World ${s.seed}: ${r.mesh.faceCount.toLocaleString("en")} triangles. `+(C?`The header is keeping world ${C.seed}, ${(20*4**C.levels).toLocaleString("en")} triangles.`:`The header grows a new one every visit, ${g} triangles each.`),v.hidden=!C,k()},b=y("button",{type:"button",onclick:()=>{uo.remember({...s}),p&&ml(p,{...s}),w()}},"Put it in the header"),v=y("button",{type:"button",hidden:!0,onclick:()=>{uo.forget(),p&&ml(p),w()}},"Let the header grow its own"),k=()=>{o.paint(r,{rotation:l,tilt:c}),n.putImageData(a,0,0)};let x=0;const T=Ws(e),$=C=>{const B=Math.min(.1,(C-m)/1e3);if(!d&&T.onScreen()){if(u!==0){u*=Math.exp(-B/GA);const G=h?Vu:0;(Math.abs(u)<=G||Math.abs(u)<.01)&&(u=0)}u!==0?(l-=u*B,k()):h&&(l+=Vu*B,k()),dl.send({byRadians:u*B,tiltedBy:0,seconds:B})}m=C,x=requestAnimationFrame($)};e.addEventListener("pointerdown",C=>{d={x:C.clientX,y:C.clientY,at:C.timeStamp},u=0,e.setPointerCapture(C.pointerId)}),e.addEventListener("pointermove",C=>{if(!d)return;const B=e.clientWidth||On,G=(C.clientX-d.x)/B*Math.PI;l-=G;const S=c;c=Math.max(-1.2,Math.min(1.2,c-(C.clientY-d.y)/B*Math.PI)),dl.send({byRadians:G,tiltedBy:c-S,seconds:0});const P=Math.max(.004,(C.timeStamp-d.at)/1e3);u=Math.max(-Xu,Math.min(Xu,u*.4+G/P*.6)),d={x:C.clientX,y:C.clientY,at:C.timeStamp},k()}),e.addEventListener("pointerup",C=>{d&&C.timeStamp-d.at>120&&(u=0),d=null,m=performance.now()}),e.addEventListener("pointercancel",()=>{d=null,u=0});const M=y("input",{type:"number",min:0,value:s.seed,onchange:()=>{s.seed=Math.max(0,Math.floor(Number(M.value)||0)),w()}}),I=y("button",{type:"button",onclick:()=>{s.seed=Math.floor(Math.random()*16777215),M.value=String(s.seed),w()}},"Another world"),j=y("button",{type:"button",onclick:()=>{h=!h,j.textContent=h?"Hold still":"Turn"}},h?"Hold still":"Turn"),N=(C,B,G,S,P,q)=>{const H=y("output",{},q(s[C])),D=y("input",{type:"range",min:G,max:S,step:P,value:s[C],onchange:()=>{s[C]=Number(D.value),H.textContent=q(s[C]),w()},oninput:()=>{H.textContent=q(Number(D.value))}});return y("label",{},`${B}: `,H,D)};return t.append(e,y("div",{class:"row"},y("span",{},"Seed "),M,I,j,b,v),y("div",{class:"dials"},N("levels","Detail",2,6,1,C=>`${C} splits`),N("roughness","Roughness",.02,1,.01,C=>C.toFixed(2)),N("share","Sea",0,.98,.01,C=>`${Math.round(C*100)}%`)),f),w(),x=requestAnimationFrame($),()=>{cancelAnimationFrame(x),T.stop()}}const UA={name:"world",apps:{worlds:_A},install:()=>qA()},YA=/^- \[(.+)\]\((\S+)\)\s*$/;function JA(t){const e=t.split(`
`);let n="";return e.flatMap((s,a)=>{s.startsWith("## ")&&(n=jt(s));const o=YA.exec(s);if(!o)return[];const[,i="",r=""]=o;return[{title:i,url:r,about:n,said:jt(e[a+1]??"")}]})}const Zu=/\[[^\]]*\]\(([^)\s]+)\)/;function KA(t,e){let n="";return t.split(`
`).flatMap(s=>{s.startsWith("## ")&&(n=jt(s));const a=s.indexOf(" :: ");if(a<0)return[];const o=s.slice(a+4),i=/\*\*(.+?)\*\*/.exec(o)?.[1]??"",r=Zu.exec(i)?.[1]??Zu.exec(o)?.[1];return[{date:s.slice(0,a).trim(),title:jt(i),...r!==void 0&&{url:r.startsWith("/")?`${e}${r}`:r},about:n,said:jt(o).replace(/ -- /g," — ")}]})}const Qu=["essays","talks","both"],em="/essays/",tm="/talks/",nm=(t,e)=>`${t} ${e}${t===1?"":"s"}`,sm=(t,e)=>e.every(n=>new RegExp(`(^|[^\\p{L}\\p{N}])${n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}`,"iu").test(t)),VA=t=>(t.match(/\d{4}/g)??[]).map(Number),XA=t=>/\]\((https?:[^)\s]+)\)/.exec(t.body.split(`
## `)[0]??"")?.[1];function am(t,e){if(e===void 0)return{};const n=typeof e=="number"?e:typeof e=="string"&&/^\s*\d{4}\s*$/.test(e)?Number(e):Number.NaN;return Number.isInteger(n)?{year:n}:{refused:`${t}: ${String(e)} is not a year`}}const ZA={name:"writings",description:"The essays and talks this site lists — each with its title, link, the subject it is grouped under and what the page says of it; talks with their date — and where to find the ones it does not list. Nothing on the reader's screen moves.",inputSchema:{type:"object",properties:{kind:{type:"string",enum:Qu,default:"both",description:"essays, talks, or both"},about:{type:"string",description:"words that must all be in its title, what is said of it, or its subject, e.g. tdd, technical debt, ai"},from:{type:"number",description:"the first year, for talks: the essays are not dated here, so asking for years leaves them out"},to:{type:"number",description:"the last year, for talks"}},required:[],additionalProperties:!1},readOnly:!0,shows:!1,answer(t,{site:e,origin:n}){const s=String(t.kind??"both");if(!Qu.includes(s))return{refused:`kind: ${s} is not one of essays, talks or both`};const a=am("from",t.from);if("refused"in a)return a;const o=am("to",t.to);if("refused"in o)return o;const i=a.year!==void 0||o.year!==void 0;if(i&&s==="essays")return{refused:`${a.year!==void 0?"from":"to"}: the essays are not dated here; years are for talks`};const r=String(t.about??"").toLowerCase().split(/\s+/).filter(Boolean),l=s!=="talks"&&!i?e.at(em):void 0,c=s!=="essays"?e.at(tm):void 0,h=b=>VA(b).some(v=>v>=(a.year??-1/0)&&v<=(o.year??1/0)),d=l?JA(l.body).filter(b=>sm(`${b.title} ${b.said} ${b.about}`,r)):[],u=c?KA(c.body,n).filter(b=>sm(`${b.title} ${b.said} ${b.about}`,r)&&h(b.date)):[],m=l&&XA(l),f={...l&&m&&{essays:{said:l.summary,url:m}},...c&&{talks:{said:c.summary,url:`${n}${c.route}`}}},p=[l&&nm(d.length,"essay"),c&&nm(u.length,"talk")].filter(Boolean).join(" and "),g=f.essays?` ${f.essays.said.replace(/\.$/,"")}: ${f.essays.url}`:f.talks?` The rest are told on ${f.talks.url}`:"",w=l&&!c?em:c&&!l?tm:void 0;return{summary:`${p}${r.length>0?` about "${r.join(" ")}"`:""}.${g}`,data:{essays:d,talks:u,more:f},...w!==void 0&&{route:w}}}},QA={name:"writings",tools:[ZA]},Mt=[UA,vM,oM(dl),hM,A0,Fk,c0,dA,S0,vS,x2,tT,A2,SM,Av,J2,Sk,Wk,f2,sk,Y0,I2,tv,oT,MT,CT,qT,KT,eM,QA,X2,i2,iT,O2,PS],om="flags",im="flags-chosen",rm="flags-drawn";function Tr(t){try{return localStorage.getItem(t)??""}catch{return""}}function Mr(t,e){try{e?localStorage.setItem(t,e):localStorage.removeItem(t)}catch{}}class eE{on;picked;lots;constructor(){this.on=new Set((Tr(om)||document.documentElement.dataset.flags||"").split(" ").filter(Boolean)),this.picked=new Set(Tr(im).split(" ").filter(Boolean));let e={};try{e=JSON.parse(Tr(rm)||"{}")}catch{}this.lots=e}isOn(e){return this.on.has(e)}chosen(e){return this.picked.has(e)}drawn(e){return this.lots[e]}set(e,n){this.picked.add(e),delete this.lots[e],this.keep(e,n)}draw(e,n){this.lots[e]=n,this.keep(e,n)}keep(e,n){n?this.on.add(e):this.on.delete(e);const s=[...this.on].join(" ");Mr(om,s),Mr(im,[...this.picked].join(" ")),Mr(rm,Object.keys(this.lots).length?JSON.stringify(this.lots):""),s?document.documentElement.dataset.flags=s:delete document.documentElement.dataset.flags}}function tE(){return[document,navigator].map(e=>e.modelContext).find(e=>typeof e?.registerTool=="function")}function lm(t,e){const n=[];for(const s of document.querySelectorAll(".app[data-app]")){const a=t[s.dataset.app??""]?.(s,e);a&&n.push(a)}return()=>{for(const s of n)s()}}function nE(t){const e={},n=t.fields.theme;(n==="dark"||n==="light")&&(e["data-page-theme"]=n);const s=t.fields.sky;return s&&(e["data-sky"]=s),e}const sE=["data-page-theme","data-sky"];function aE(t,e){return e==="/"?t==="/":t.startsWith(e)}const Cg=7.8,hm=17,Ng=12,oE=8,Ar=28,cm=44,Ms=8,iE=40,rE=16;function lE(t){const e=new Map;for(const v of t.nodes){const k=v.label.split(`
`),x=Math.max(...k.map(T=>T.length),1);e.set(v.id,{id:v.id,label:v.label,real:!0,rank:-1,along:Math.max(40,x*Cg+Ng*2),across:k.length*hm+oE*2,pos:0,preds:[],succs:[]})}for(const v of t.edges)if(!e.has(v.from)||!e.has(v.to))throw new Error(`flow: edge ${v.from} --> ${v.to} names a node that is not there`);const n=hE(t),s={...t,edges:t.edges.map((v,k)=>n.has(k)?{...v,from:v.to,to:v.from}:v)};for(const v of s.edges){const k=e.get(v.from),x=e.get(v.to);k.succs.push(x),x.preds.push(k)}cE(e);const a=dE(e,s),o=uE(e);mE(o);const i=o.length,r=o.map(v=>Math.max(hm,...v.map(k=>k.real?k.across:0))),l=[];let c=Ms;for(let v=0;v<i;v+=1)l.push(c),c+=(r[v]??0)+cm;const h=v=>(l[v.rank]??0)+((r[v.rank]??0)-(v.real?v.across:0))/2,d=Math.max(...[...e.values()].map(v=>v.pos+v.along))+Ms,u=c-cm+Ms,m=t.direction==="LR",f=(v,k)=>m?[k,v]:[v,k],p=[...e.values()].filter(v=>v.real).map(v=>{const[k,x]=f(v.pos,h(v));return{id:v.id,label:v.label,x:k,y:x,width:m?v.across:v.along,height:m?v.along:v.across}}),g=t.edges.map((v,k)=>{const x=a[k]??[],T=x[0],$=x[x.length-1];if(!T||!$)throw new Error("flow: an edge lost its ends");const M=t.edges.some(B=>B.from===v.to&&B.to===v.from),I=Math.min(iE,T.along/3,$.along/3),j=M?n.has(k)?I:-I:0,N=[f(T.pos+T.along/2+j,h(T)+T.across),...x.slice(1,-1).map(B=>f(B.pos+B.along/2,h(B)+(r[B.rank]??0)/2)),f($.pos+$.along/2+j,h($))],C=n.has(k)?N.reverse():N;return v.label===void 0?{from:v.from,to:v.to,points:C}:{from:v.from,to:v.to,label:v.label,points:C}}),[w,b]=f(d,u);return{direction:t.direction,width:w,height:b,nodes:p,edges:g}}function hE(t){const e=new Set,n=new Map,s=a=>{n.set(a,"walking"),t.edges.forEach((o,i)=>{o.from!==a||e.has(i)||(n.get(o.to)==="walking"?e.add(i):n.has(o.to)||s(o.to))}),n.set(a,"done")};for(const a of t.nodes)n.has(a.id)||s(a.id);return e}function cE(t){const e=new Set,n=s=>{if(s.rank>=0)return s.rank;if(e.has(s))throw new Error(`flow: there is a cycle through ${s.id}, and a flow has a direction`);return e.add(s),s.rank=s.preds.length===0?0:Math.max(...s.preds.map(n))+1,e.delete(s),s.rank};for(const s of t.values())n(s)}function dE(t,e){let n=0;return e.edges.map(s=>{const a=t.get(s.from),o=t.get(s.to);if(!a||!o)return[];const i=[a];let r=a;for(let l=a.rank+1;l<o.rank;l+=1){n+=1;const c={id:`\0${n}`,label:"",real:!1,rank:l,along:Math.max(rE,(s.label?.length??0)*Cg+Ng),across:0,pos:0,preds:[r],succs:[]};t.set(c.id,c),r.succs.push(c),i.push(c),r=c}return r!==a&&(r.succs.push(o),o.preds.push(r),a.succs.splice(a.succs.indexOf(o),1),o.preds.splice(o.preds.indexOf(a),1)),i.push(o),i})}function uE(t){const e=Math.max(...[...t.values()].map(i=>i.rank))+1,n=Array.from({length:e},()=>[]);for(const i of t.values())n[i.rank]?.push(i);const s=new Map,a=i=>i.forEach((r,l)=>s.set(r,l));n.forEach(a);const o=(i,r)=>r.length===0?s.get(i)??0:r.reduce((l,c)=>l+(s.get(c)??0),0)/r.length;for(let i=0;i<4;i+=1){for(let r=1;r<e;r+=1){const l=n[r]??[];l.sort((c,h)=>o(c,c.preds)-o(h,h.preds)),a(l)}for(let r=e-2;r>=0;r-=1){const l=n[r]??[];l.sort((c,h)=>o(c,c.succs)-o(h,h.succs)),a(l)}}return n}function mE(t){const e=i=>i.reduce((r,l)=>r+l.along,0)+Ar*Math.max(0,i.length-1),n=Math.max(...t.map(e));for(const i of t){let r=Ms+(n-e(i))/2;for(const l of i)l.pos=r,r+=l.along+Ar}const s=i=>i.pos+i.along/2,a=(i,r)=>{const l=i.map(d=>{const u=r(d);return u.length===0?s(d):u.reduce((m,f)=>m+s(f),0)/u.length});let c=-1/0;i.forEach((d,u)=>{d.pos=Math.max((l[u]??0)-d.along/2,c),c=d.pos+d.along+Ar});const h=i.reduce((d,u,m)=>d+s(u)-(l[m]??0),0)/Math.max(1,i.length);for(const d of i)d.pos-=h};for(let i=0;i<3;i+=1){for(let r=1;r<t.length;r+=1)a(t[r]??[],l=>l.preds);for(let r=t.length-2;r>=0;r-=1)a(t[r]??[],l=>l.succs)}const o=Math.min(...t.flat().map(i=>i.pos));for(const i of t.flat())i.pos+=Ms-o}const fl=/(\w[\w.-]*)(?:\[([^\]]*)\])?/,fE=new RegExp(`^${fl.source}\\s*-->(?:\\|([^|]*)\\|)?\\s*${fl.source}$`),pE=new RegExp(`^${fl.source}$`),gE=/^(?:flow\s+)?(TD|LR)$/i;function wE(t){const e=new Map,n=[];let s="TD";const a=(r,l)=>{r&&(e.has(r)||e.set(r,r),l!==void 0&&e.set(r,l.replace(/\\n/g,`
`)))},o=t.split(`
`);let i=!0;return o.forEach((r,l)=>{const c=r.trim();if(c===""||c.startsWith("%"))return;if(i){i=!1;const u=gE.exec(c);if(u){s=u[1]?.toUpperCase()==="LR"?"LR":"TD";return}}const h=fE.exec(c);if(h){const[,u,m,f,p,g]=h;a(u,m),a(p,g),n.push(f===void 0?{from:u??"",to:p??""}:{from:u??"",to:p??"",label:f});return}const d=pE.exec(c);if(d){a(d[1],d[2]);return}throw new Error(`flow: cannot read line ${l+1}: "${c}"`)}),{direction:s,nodes:[...e].map(([r,l])=>({id:r,label:l})),edges:n}}const yE=20,dm=17;function bE(t){let e=5381;for(let n=0;n<t.length;n+=1)e=(e*33^t.charCodeAt(n))>>>0;return e.toString(36)}const ve=t=>String(Math.round(t*10)/10);function vE(t,e){const[n,...s]=t.points;if(!n)return"";let a=`M${ve(n[0])},${ve(n[1])}`,o=n;for(const i of s){const[r,l]=o,[c,h]=i,d=e?[(r+c)/2,l]:[r,(l+h)/2],u=e?[(r+c)/2,h]:[c,(l+h)/2];a+=` C${ve(d[0])},${ve(d[1])} ${ve(u[0])},${ve(u[1])} ${ve(c)},${ve(h)}`,o=i}return a}function kE(t){const{points:e}=t,n=e[Math.floor((e.length-1)/2)]??[0,0],s=e[Math.ceil((e.length-1)/2)]??n;return[(n[0]+s[0])/2,(n[1]+s[1])/2]}function $E(t){const e=lE(wE(t)),n=e.direction==="LR",s=`arrow-${bE(t)}`,a=e.edges.map(l=>{const c=`<path class="edge" d="${vE(l,n)}" marker-end="url(#${s})"/>`;if(l.label===void 0)return c;const[h,d]=kE(l);return`${c}<text class="edge-label" x="${ve(h)}" y="${ve(d)}" text-anchor="middle" dominant-baseline="middle">${A(l.label)}</text>`}).join(""),o=e.nodes.map(l=>{const c=l.x+l.width/2,h=l.label.split(`
`),d=l.y+(l.height-h.length*dm)/2,u=h.map((m,f)=>`<tspan x="${ve(c)}" y="${ve(d+yE-8+f*dm)}">${A(m)}</tspan>`).join("");return`<g class="node"><rect x="${ve(l.x)}" y="${ve(l.y)}" width="${ve(l.width)}" height="${ve(l.height)}" rx="4"/><text text-anchor="middle" dominant-baseline="middle">${u}</text></g>`}).join(""),i=ve(e.width),r=ve(e.height);return`<figure class="flow"><svg class="flow" viewBox="0 0 ${i} ${r}" width="${i}" height="${r}" style="max-width: 100%; height: auto" role="img"><defs><marker id="${s}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z"/></marker></defs>${a}${o}</svg></figure>`}const ps={">=":"≥","<=":"≤","!=":"≠","->":"→","...":"…","*":"·",star:"∗","-":"−","'":"′",cdot:"·",inf:"∞",alpha:"α",beta:"β",gamma:"γ",delta:"δ",epsilon:"ε",lambda:"λ",mu:"μ",pi:"π",sigma:"σ",tau:"τ",phi:"φ",omega:"ω",Delta:"Δ",Sigma:"Σ"},um={sum:"∑",prod:"∏",int:"∫"},xE=new Set(["max","min","lim","log","ln","sin","cos","exp","arg"]);function SE(t){const e=[],n=/\s+|\.\.\.|>=|<=|!=|->|\d+(?:\.\d+)?|[A-Za-z]+|[{}]|[_^]|./g;for(const[s]of t.matchAll(n))/^\s+$/.test(s)||(s==="{"||s==="}"?e.push({kind:"brace",text:s}):s==="_"||s==="^"?e.push({kind:"script",text:s}):/^\d/.test(s)?e.push({kind:"number",text:s}):/^[A-Za-z]/.test(s)?e.push({kind:"name",text:s}):e.push({kind:"sign",text:s}));return e}function TE(t){return t.split(`
`).map(e=>e.trim()).filter(Boolean).map(e=>`<math display="block"><mrow>${new ME(SE(e)).expression()}</mrow></math>`).join("")}class ME{constructor(e){this.tokens=e}tokens;at=0;limits=!1;expression(){let e="";for(;this.at<this.tokens.length&&this.peek()?.text!=="}"&&this.peek()?.text!==")";)e+=this.item();return e}item(){let e=this.atom();const n=this.limits;this.limits=!1;let s=null,a=null;for(;this.peek()?.kind==="script";){const i=this.next().text,r=`<mrow>${this.group()}</mrow>`;i==="_"?s=r:a=r}const o=s&&a?n?"munderover":"msubsup":s?n?"munder":"msub":n?"mover":"msup";return!s&&!a?e:`<${o}>${e}${s??""}${a??""}</${o}>`}atom(){const e=this.next();if(e.kind==="brace"&&e.text==="{"){const n=this.expression();return this.expect("}"),`<mrow>${n}</mrow>`}if(e.text==="("){const n=this.expression();return this.peek()?.text===")"&&(this.at+=1),`<mrow><mo>(</mo>${n}<mo>)</mo></mrow>`}return e.kind==="number"?`<mn>${e.text}</mn>`:e.kind==="name"?e.text==="frac"?`<mfrac><mrow>${this.group()}</mrow><mrow>${this.group()}</mrow></mfrac>`:e.text==="sqrt"?`<msqrt>${this.group()}</msqrt>`:e.text==="text"?`<mtext>${A(this.phrase())}</mtext>`:e.text in um?(this.limits=!0,`<mo>${um[e.text]}</mo>`):xE.has(e.text)?`<mo>${e.text}</mo>`:e.text in ps?/^[α-ωΑ-Ω]$/.test(ps[e.text])?`<mi>${ps[e.text]}</mi>`:`<mo>${ps[e.text]}</mo>`:`<mi>${A(e.text)}</mi>`:`<mo>${A(ps[e.text]??e.text)}</mo>`}group(){if(this.peek()?.text==="{"){this.next();const e=this.expression();return this.expect("}"),e}return this.atom()}phrase(){this.expect("{");const e=[];for(;this.at<this.tokens.length&&this.peek()?.text!=="}";)e.push(this.next().text);return this.expect("}"),e.join(" ")}peek(){return this.tokens[this.at]}next(){const e=this.tokens[this.at];if(!e)throw new Error("the formula ends early");return this.at+=1,e}expect(e){if(this.peek()?.text!==e)throw new Error(`expected ${e} in the formula`);this.at+=1}}function AE(t,e){const s=/^https?:/.test(e)?' target="_blank" rel="noopener noreferrer"':"",a=/^\d+$/.test(t)?' class="ref"':"";return`<a href="${A(e)}"${s}${a}>${t}</a>`}const EE=["large","wide","card"];function OE(t,e,n){if(n==="card dark"){const o=e.replace(/(\.[a-z]+)$/,"-dark$1");return`<img src="${A(e)}" alt="${A(t)}" class="card shot-light" loading="lazy"><img src="${A(o)}" alt="${A(t)}" class="card shot-dark" loading="lazy">`}const s=n&&EE.includes(n)?` class="${n}"`:"",a=n==="card"?' loading="lazy"':"";return`<img src="${A(e)}" alt="${A(t)}"${s}${a}>`}const IE=/(`[^`]+`|!\[[^\]]*\]\([^)\s]+(?:\s+"[^"]*")?\)|\[[^[\]]+\]\([^)\s]+\))/g,CE=/^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)$/,NE=/^\[([^[\]]+)\]\(([^)\s]+)\)$/;function jg(t){return t.split(IE).map(e=>{if(e.startsWith("`")&&e.endsWith("`")&&e.length>1)return`<code>${A(e.slice(1,-1))}</code>`;const n=CE.exec(e);if(n)return OE(n[1]??"",n[2]??"",n[3]);const s=NE.exec(e);return s?AE(jg(s[1]??""),s[2]??""):A(e)}).join("")}function jE(t){const e=[];return t.replace(/<code>[\s\S]*?<\/code>/g,s=>`\0${e.push(s)-1}\0`).replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/(^|[^*])\*([^*]+)\*/g,"$1<em>$2</em>").replace(/ {2,}\n/g,"<br>").replace(/\n/g," ").replace(/ -- /g," — ").replace(/\u0000(\d+)\u0000/g,(s,a)=>e[Number(a)]??"")}function rt(t){return jE(jg(t))}function LE(t){const e=t.split(`
`).map(m=>m.trim()).filter(Boolean),n=e.find(m=>!m.includes(" :: ")),s=e.filter(m=>m.includes(" :: ")).map(m=>{const f=m.indexOf(" :: ");return{left:m.slice(0,f).trim(),right:m.slice(f+4).trim()}}),a=s.filter(({left:m})=>m.startsWith("=")).map(({left:m,right:f})=>({value:Number(m.slice(1)),name:f})),o=s.filter(({left:m})=>!m.startsWith("=")).map(({left:m,right:f})=>{const[p="",g]=f.split("|").map(b=>b.trim()),w=Number(p.replace(/!$/,"").trim());return{label:m,value:w,shown:g??String(w),marked:p.endsWith("!")}}),i=Math.max(0,...o.map(({value:m})=>m),...a.map(({value:m})=>m))||1,r=m=>(Math.max(0,m)/i).toFixed(3),l=a[0],c=o.map(({label:m,value:f,shown:p,marked:g})=>`<tr${g?' class="marked"':""}><th scope="row">${rt(m)}</th><td><span class="bar" style="--p:${r(f)}"></span><span class="value">${A(p)}</span></td></tr>`).join(""),h=l?` style="--rule:${r(l.value)}"`:"",d=l?` The line is ${A(l.name)}, at ${l.value}.`:"",u=n||l?`<figcaption>${n?rt(n)+".":""}${d}</figcaption>`:"";return`<figure class="bars"><table${h}${l?' class="ruled"':""}><tbody>${c}</tbody></table>${u}</figure>`}function Lg(t){return t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}const mm=/^(?:[-*]|\d+\.)\s/;function PE(t,e,n){if(!mm.test(t[0]??""))return!1;const s=e.slice(n).find(a=>a.trim()!=="");return s!==void 0&&mm.test(s)}function FE(t){const e=[],n=t.replace(/\r\n?/g,`
`).split(`
`);let s=[],a=!1;return n.forEach((o,i)=>{if(o.startsWith("```")){a=!a,s.push(o),a||(e.push(s),s=[]);return}if(!a&&o.trim()===""){if(PE(s,n,i+1))return;s.length&&e.push(s),s=[];return}s.push(o)}),s.length&&e.push(s),e}function BE(t){const e=/^(#{1,4})\s+(.*)$/.exec(t[0]??"");if(!e||!t.slice(0,-1).every(o=>/ {2,}$/.test(o)))return null;const s=e[1]?.length??1,a=[e[2]??"",...t.slice(1)].join(`
`);return`<h${s} id="${Lg(a)}">${rt(a)}</h${s}>`}const Pg=/^::([a-z0-9-]+)((?:\s+--[a-z0-9-]+)*)$/;function Fg(t,e,n){const s=e.split(/\s+/).filter(Boolean).map(a=>a.slice(2));return`<div class="app" data-app="${t}"${s.length?` data-dials="${s.join(" ")}"`:""}${n===void 0?"":` data-source="${A(n)}"`}></div>`}function RE(t){if(!t[0]?.startsWith("```"))return null;const e=t[0].slice(3).trim(),n=t.slice(1,-1).join(`
`),s=Pg.exec(e);return s?Fg(s[1]??"",s[2]??"",n):e==="flow"?$E(n):e==="bars"?LE(n):e==="math"?TE(n):e==="slides"||e.startsWith("slides ")?ng(n,e.slice(6).trim()):`<pre><code>${We(n,e)}</code></pre>`}function DE(t,e){const n=[];for(const s of t)e.test(s)?n.push(s.replace(e,"")):n.length&&(n[n.length-1]+=`
${s.trim()}`);return n}function WE(t){const e=t[0]??"",n=/^\d+\.\s/.test(e),s=/^[-*]\s/.test(e);if(!n&&!s)return null;const a=n?/^\d+\.\s+/:/^[-*]\s+/;if(!t.every(r=>a.test(r)||/^\s/.test(r)))return null;const o=n?"ol":"ul",i=DE(t,a).map(r=>`<li>${rt(r)}</li>`).join("");return`<${o}>${i}</${o}>`}function HE(t){return t.every(n=>n.includes(" :: "))?`<dl>${t.map(n=>{const s=n.indexOf(" :: ");return[n.slice(0,s),n.slice(s+4)]}).map(([n,s])=>`<dt>${rt(n)}</dt><dd>${rt(s)}</dd>`).join("")}</dl>`:null}function qE(t){const e=s=>s.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(a=>a.trim());if(t.length<2||!t.every(s=>s.trim().startsWith("|"))||!e(t[1]??"").every(s=>/^:?-+:?$/.test(s)))return null;const n=(s,a)=>`<tr>${e(s).map(o=>`<${a}>${rt(o)}</${a}>`).join("")}</tr>`;return`<div class="table"><table><thead>${n(t[0]??"","th")}</thead><tbody>${t.slice(2).map(s=>n(s,"td")).join("")}</tbody></table></div>`}function zE(t){if(!t.every(n=>n.startsWith(">")))return null;const e=t.map(n=>n.replace(/^>\s?/,"")).join(" ");return`<blockquote>${rt(e)}</blockquote>`}function GE(t){const e=Pg.exec(t[0]??"");return e&&t.length===1?Fg(e[1]??"",e[2]??""):null}function _E(t){return t.length===1&&/^-{3,}$/.test(t[0]??"")?"<hr>":null}function UE(t){const e=t.length===1&&/^(\\+)$/.exec(t[0]??"");return e?`<div class="space" style="--n:${e[1]?.length??1}"></div>`:null}function YE(t){return t.length===1&&/^!\[[^\]]*\]\([^)\s]+(?:\s+"[^"]*")?\)$/.test(t[0]??"")?`<figure>${rt(t[0]??"")}</figure>`:null}function JE(t){return`<p>${rt(t.join(`
`))}</p>`}const KE=[_E,UE,BE,RE,qE,zE,GE,YE,HE,WE];function Bg(t){return FE(t).map(e=>{for(const n of KE){const s=n(e);if(s!==null)return s}return JE(e)}).join(`
`)}function Zl(t){return t==="/"?"~":`~${t.replace(/\/$/,"")}`}function Rg(t){return`<ul class="listing">${t.map(n=>`<li><a class="entry" href="${n.route}"><code>${A(n.name)}${n.link?"@":"/"}</code><span class="title">${A(n.title)}</span>`+(n.summary?`<span class="summary">${A(n.summary)}</span>`:"")+"</a></li>").join("")}</ul>`}function Dg(t,e){return`<p class="ran"><span class="ps1">${A(t)} $</span> ${A(e)}</p>`}function VE(t,e){const n=t.childrenOf(e.route);return n.length===0?"":`${Dg(Zl(e.route),"ls")}
${Rg(n)}`}function XE(t,e){const n=t.trailTo(e.route).slice(1).map(s=>s.name).join("/");return Dg("~",n?`cd ${n} && cat README.md`:"cat README.md")}function ZE(t,e){return`${XE(t,e)}
${Bg(e.body)}
${VE(t,e)}`}const Er=t=>t.endsWith("/")?t:`${t}/`;function QE(t,e){const n=document.querySelector("main");if(!n)return()=>!1;let s=Er(window.location.pathname);const a=(o,{push:i=!0,keep:r=!1}={})=>{const l=t.at(o);if(!l)return!1;r||(n.innerHTML=ZE(t,l)),s=o;const c=nE(l);for(const h of sE){const d=c[h];d?document.documentElement.setAttribute(h,d):document.documentElement.removeAttribute(h)}document.title=l.route==="/"?"David Rodenas":`${l.title} — David Rodenas`;for(const h of document.querySelectorAll("nav .navlink"))aE(o,h.getAttribute("href")??"\0")?h.setAttribute("aria-current","page"):h.removeAttribute("aria-current");return i&&(o===window.location.pathname?window.history.replaceState({route:o},"",o):window.history.pushState({route:o},"",o),r||window.scrollTo({top:0})),window.goatcounter?.count?.({path:o,title:document.title}),e(l,r),!0};return document.addEventListener("click",o=>{if(o.defaultPrevented||o.button!==0||o.metaKey||o.ctrlKey||o.shiftKey||o.altKey)return;const i=o.target?.closest("a[href]");if(!i||i.target||i.dataset.run)return;const r=new URL(i.href,window.location.href);if(r.origin!==window.location.origin)return;const l=Er(r.pathname);!t.at(l)||r.hash&&l===s||(o.preventDefault(),l!==window.location.pathname&&a(l))}),window.addEventListener("popstate",()=>{const o=Er(window.location.pathname);o!==s&&a(o,{push:!1})}),a}function fm(t,e,n){for(let s=1;s<=Math.min(t.length,e.length)&&t.at(-s)===e.at(-s);s+=1)if(t.at(-s)===`
`)return[t.slice(0,-s),t.slice(-s)+e.slice(0,-s),e.slice(-s)+n];return[t,e,n]}function eO(t,e){let n=0;for(;n<t.length&&n<e.length&&t[n]===e[n];)n+=1;let s=0;for(;s<t.length-n&&s<e.length-n&&t[t.length-1-s]===e[e.length-1-s];)s+=1;let a=t.slice(0,n),o=t.slice(t.length-s),i=t.slice(n,t.length-s),r=e.slice(n,e.length-s);i?r||([a,i,o]=fm(a,i,o)):[a,r,o]=fm(a,r,o),n=a.length;const l=[];for(let c=i.length-1;c>=0;c-=1)l.push({text:a+i.slice(0,c)+o,caret:n+c});for(let c=1;c<=r.length;c+=1)l.push({text:a+r.slice(0,c)+o,caret:n+c});return l}const tO=32,nO=14,sO=450,aO=1900,oO=900,iO=160;function rO(t){const e=[],n=t[0]?.text??"";let s=n.length>iO?n:"";for(const a of t){for(const o of eO(s,a.text))e.push({...o,hold:o.text.length<s.length?nO:tO}),s=o.text;s=a.text,a.status?e.push({text:s,hold:sO},{text:s,status:a.status,hold:aO}):e.push({text:s,hold:oO})}return e}function lO(t){return[...t.querySelectorAll(".slide:not(.live)")].map(e=>{const n=e.querySelector("code")?.textContent??"",s=e.querySelector(".slide-status"),a=["red","green","note"].find(o=>s?.classList.contains(o));return s&&a?{text:n,status:{kind:a,text:s.textContent??""}}:{text:n}})}function hO(t){const e=t.dataset.language??"",n=lO(t),s=y("code"),a=y("p",{class:"slide-status",hidden:!0}),o=y("div",{class:"slide live"},y("pre",{},s),a),i=c=>{s.innerHTML=c.caret===void 0?We(c.text,e):`${We(c.text.slice(0,c.caret),e)}<span class="caret"></span>${We(c.text.slice(c.caret),e)}`,a.hidden=!c.status,c.status&&(a.className=`slide-status ${c.status.kind}`,a.textContent=c.status.text)},l=cg(t,()=>{o.isConnected||t.querySelector(".slides-screen")?.append(o),t.classList.add("playing");const c=rO(n);let h=0;return()=>{const d=c[h++];return d?(i(d),d.hold):null}});return()=>{l(),o.remove(),t.classList.remove("playing")}}function pm(t){const e=[...t.querySelectorAll("figure.slides")].map(hO);return()=>{for(const n of e)n()}}class cO{typed=[];drafts=[];index=0;get lines(){return this.typed}add(e){this.typed.push(e),this.drafts=[...this.typed,""],this.index=this.typed.length}previous(e){return this.moveTo(this.index-1,e)}next(e){return this.moveTo(this.index+1,e)}moveTo(e,n){return this.drafts.length===0&&(this.drafts=[""]),e<0||e>=this.drafts.length?n:(this.drafts[this.index]=n,this.index=e,this.drafts[e]??n)}}function dO(t,e,n,s){if(t==="k"){const a=e.slice(n);return{line:e.slice(0,n),caret:n,killed:a||s}}if(t==="u"){const a=e.slice(0,n);return{line:e.slice(n),caret:0,killed:a||s}}return t==="y"?{line:e.slice(0,n)+s+e.slice(n),caret:n+s.length,killed:s}:null}function Wg(t){return t.split(/\s*(?:;|&&)\s*/).map(e=>e.trim().split(/\s+/).filter(Boolean)).filter(e=>e.length>0)}function hn(t,e){const s=e.startsWith("~")||e.startsWith("/")?[]:t.split("/").filter(Boolean),a=e.replace(/^~/,"").split("/").filter(Boolean),o=[...s];for(const i of a)i!=="."&&(i===".."?o.pop():o.push(i));return o.length===0?"/":`/${o.join("/")}/`}function uO(t){return t.replace(/(?:^|\/)(?:README\.md|\*)$/,"")||"."}const mO={name:"cat",usage:"cat <file>",description:"print a page, README.md or * for the one here",run({site:t,cwd:e},[n]){if(!n)return{text:"cat: usage: cat <file>",error:!0};const s=hn(e,uO(n)),a=t.at(s);return!a||/\.md$/.test(n)!==/README\.md$/.test(n)?{text:`cat: ${n}: no such file`,error:!0}:{html:Bg(a.body),at:a.route}}},fO={name:"cd",usage:"cd [dir]",description:"go to a directory (the address follows)",run(t,[e="~"]){const n=hn(t.cwd,e),s=t.site.at(n);return s?(t.cwd=s.route,{at:s.route}):{text:`cd: ${e}: no such directory`,error:!0}}},pO={name:"clear",usage:"clear",description:"clear what the shell has printed",run(){return{clear:!0}}},gO={name:"find",usage:"find [path] [word]",description:"every page under a directory; with a word, those it is in the name or title of, then those that say it",run({site:t,cwd:e},n){const[s,a]=n,o=s!==void 0&&(s==="."||s.includes("/")||t.at(hn(e,s))!==void 0),i=o?s??".":".",r=(o?a:s)?.toLowerCase(),l=hn(e,i);if(!t.at(l))return{text:`find: ${i}: no such directory`,error:!0};const c=g=>t.childrenOf(g).filter(w=>!w.link).flatMap(w=>[w,...c(w.route)]),h=[t.at(l),...c(l)],d=h.filter(g=>!r||g.route.toLowerCase().includes(r)||g.title.toLowerCase().includes(r)),u=r?h.filter(g=>!d.includes(g)&&`${g.summary}
${g.body}`.toLowerCase().includes(r)):[],m=[...d.map(g=>({page:g,said:""})),...u.map(g=>({page:g,said:" — in the text"}))];if(m.length===0)return{text:`find: nothing under ${i}${r?` with "${r}" in it`:""}`};const f=Math.max(...m.map(({page:g})=>g.route.length)),p=g=>" ".repeat(f-g.route.length);return{text:m.map(({page:g,said:w})=>`${g.route}${p(g)}  # ${g.title}${w}`).join(`
`),html:`<pre class="listing">${m.map(({page:g,said:w})=>`<span class="line"><a href="${A(g.route)}">${A(g.route)}</a>${p(g)}<span class="hint">  # ${A(g.title)}${w}</span></span>`).join("")}</pre>`}}},Or=40,wO={name:"grep",usage:"grep <word> [path]",description:"the lines of every page under a directory that say a word",run({site:t,cwd:e},[n,s="."]){if(!n)return{text:"grep: usage: grep <word> [path]",error:!0};const a=hn(e,s);if(!t.at(a))return{text:`grep: ${s}: no such directory`,error:!0};const o=n.toLowerCase(),i=t.pages.filter(h=>h.route.startsWith(a)).flatMap(h=>h.body.split(`
`).map((d,u)=>({page:h,number:u+1,line:jt(d)})).filter(({line:d})=>d.toLowerCase().includes(o)));if(i.length===0)return{text:`grep: no page under ${s} says "${n}"`};const r=i.slice(0,Or),l=i.length>Or?[`… and ${i.length-Or} more. Give grep a directory to look in.`]:[],c=h=>A(h).replace(new RegExp(A(n).replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"ig"),d=>`<mark>${d}</mark>`);return{text:[...r.map(({page:h,number:d,line:u})=>`${h.route}:${d}: ${u}`),...l].join(`
`),html:`<pre class="listing wrap">${[...r.map(({page:h,number:d,line:u})=>`<span class="line"><a href="${A(h.route)}">${A(h.route)}</a>:${d}: <span class="hint">${c(u)}</span></span>`),...l.map(h=>`<span class="line">${A(h)}</span>`)].join("")}</pre>`}}},yO={name:"help",usage:"help [command]",description:"this",run({commands:t},[e]){if(e){const i=t.find(r=>r.name===e);return i?{text:`${i.usage}
  ${i.description}`}:{text:`help: ${e}: no such command`,error:!0}}const n=Math.max(...t.map(i=>i.usage.length)),s=t.map(i=>`${i.usage.padEnd(n)}  ${i.description}`),a="Tab completes, ⇧Tab leaves; → takes the grey suggestion. ↑↓ recall. ^K kills to the end of the line, ^U back to the start, ^Y puts it back.",o=t.map(i=>`<dt><a href="#" data-run="help ${i.name}">${A(i.usage)}</a></dt><dd>${A(i.description)}</dd>`).join("");return{text:["Commands:",...s,"",a].join(`
`),html:`<p>Commands:</p><dl class="help">${o}</dl><p>${A(a)}</p>`}}};function bO(t){const e=t.filter(s=>s.startsWith("-")).flatMap(s=>s.slice(1).split("")),n=t.find(s=>!s.startsWith("-"))??".";return{flags:e,path:n}}function vO(t,e,n,s){const a=s==="."?"":`${s.replace(/\/$/,"")}/`;return[...e?[{mode:"dr-x",name:"..",title:e.title,summary:e.summary,href:e.route,run:`cd ${a}..`}]:[],{mode:"--r-",name:"README.md",title:t.title,summary:t.summary,href:t.route,run:`cat ${a}README.md`},...n.map(o=>o.link?{mode:"lr-x",name:`${o.name}@`,title:`-> ${o.route}  ${o.title}`,summary:o.summary,href:o.route}:{mode:"dr-x",name:`${o.name}/`,title:o.title,summary:o.summary,href:o.route})]}function gm(t){const e=t.run?` data-run="${A(t.run)}"`:"";return`<a href="${A(t.href)}"${e}>${A(t.name)}</a>`}function kO(t,e){const n=Math.max(...t.map(r=>r.name.length)),s=r=>" ".repeat(n-r.length),a=r=>e?`${r.mode}  ${r.name}${s(r.name)}  ${r.title}${r.summary?` — ${r.summary}`:""}`:`${r.name}${s(r.name)}  # ${r.title}`,o=r=>e?`<span class="line">${r.mode}  ${gm(r)}${s(r.name)}  ${A(r.title)}${r.summary?`<span class="hint"> — ${A(r.summary)}</span>`:""}</span>`:`<span class="line">${gm(r)}${s(r.name)}<span class="hint">  # ${A(r.title)}</span></span>`,i=e?[`total ${t.length}`]:[];return{text:[...i,...t.map(a)].join(`
`),html:`<pre class="listing">${[...i.map(r=>`<span class="line">${r}</span>`),...t.map(o)].join("")}</pre>`}}const $O={name:"ls",usage:"ls [-lnrt] [path]",description:"what a directory holds, in the site's own order; -l says more, -n sorts by name, -r reverses, -t as the table at the end of a page",run({site:t,cwd:e},n){const{flags:s,path:a}=bO(n),o=s.find(h=>!["l","n","r","t"].includes(h));if(o)return{text:`ls: -${o}: no such option. Try ls -l, -n by name, -r reversed, -t as a table`,error:!0};const i=hn(e,a),r=t.at(i);if(!r)return{text:`ls: ${a}: no such directory`,error:!0};const l=r.parent===null?void 0:t.at(r.parent),c=[...t.childrenOf(i)];if(s.includes("n")&&c.sort((h,d)=>h.name.localeCompare(d.name)),s.includes("r")&&c.reverse(),s.includes("t")){const h=Math.max(0,...c.map(u=>u.name.length+1)),d=u=>`${u.name}${u.link?"@":"/"}`.padEnd(h);return{text:c.map(u=>`${d(u)}  ${u.title}${u.summary?` — ${u.summary}`:""}`).join(`
`),html:Rg(c)}}return kO(vO(r,l,c,a),s.includes("l"))}},xO={name:"pwd",usage:"pwd",description:"print where you are",run({cwd:t}){return{text:Zl(t)}}},Hg=[$O,fO,mO,gO,wO,xO,yO,pO];class SO{context;constructor(e,n,s=Hg){this.context={site:e,cwd:n,commands:s}}get prompt(){return`${Zl(this.context.cwd)} $`}moveTo(e){return this.context.site.at(e)?(this.context.cwd=e,!0):!1}run(e){const n=[];for(const[s="",...a]of Wg(e)){const o=this.context.commands.find(r=>r.name===s),i=o?o.run(this.context,a):{text:`${s}: command not found. Try help`,error:!0};if(n.push(i),i.error)break}return n}complete(e){const n=e.split(/\s+/),s=n.pop()??"",a=n.length===0?"":`${n.join(" ")} `;return(n.length===0?this.commandNames():this.pathNames(s)).filter(i=>i.startsWith(s)).map(i=>a+i)}commandNames(){return this.context.commands.map(e=>e.name).sort()}pathNames(e){const n=e.lastIndexOf("/"),s=n<0?".":e.slice(0,n+1),a=hn(this.context.cwd,s);if(!this.context.site.at(a))return[];const o=n<0?"":s;return["README.md",...this.context.site.childrenOf(a).map(r=>`${r.name}/`)].map(r=>o+r)}}function TO(t,e,n){if(t==="")return"help";const a=[...[...e].reverse(),...n].find(o=>o.startsWith(t)&&o!==t);return a?a.slice(t.length):""}function MO(t){if(t.length===0)return null;const e=[];let n="";for(const s of t)s==="Enter"?(e.push(n),n=""):s==="Backspace"?n=n.slice(0,-1):n+=s;return{finished:e,unfinished:n}}const Ir="shell-pending",wm={carry(t){try{t&&sessionStorage.setItem(Ir,t)}catch{}},take(){try{const t=sessionStorage.getItem(Ir)??"";return sessionStorage.removeItem(Ir),t}catch{return""}}};function AO(){window.__stopTyped?.();const t=window.__typed??[];return window.__typed=[],MO(t)}function EO(t,e,n={}){const s=document.querySelector(".terminal"),a=document.querySelector(".screen"),o=s?.querySelector("form.prompt"),i=o?.querySelector("input"),r=o?.querySelector(".line"),l=o?.querySelector(".suggest"),c=o?.querySelector(".ps1"),h=document.querySelector(".ran.end"),d=h?.querySelector(".ps1"),u=h?.querySelector(".line"),m=h?.querySelector(".typed");if(!s||!a||!o||!i||!r||!l||!c||!h||!d||!u||!m)return null;const f=()=>{c.textContent=p.prompt,d.textContent=p.prompt},p=new SO(t,e,n.commands),g=new cO;let w=null;const b=S=>{a.append(S)},v=()=>{w?.remove(),w=null},k=()=>{const S=i.selectionStart??i.value.length;r.style.setProperty("--caret",String(S)),r.style.setProperty("--typed",String(i.value.length)),m.textContent=i.value,u.style.setProperty("--caret",String(S)),l.textContent=S===i.value.length?TO(i.value,g.lines,p.complete(i.value)):""},x=(S,P=S.length)=>{i.value=S,i.setSelectionRange(P,P),k()},T=S=>{if(S.clear&&(a.replaceChildren(),n.clearPage?.()),S.html){const P=y("div",{class:S.text?"listing-out":"cat"});P.innerHTML=S.html,b(P)}else S.text&&b(y("pre",{class:S.error?"error":""},S.text))},$=S=>{v();const P=[],q=y("p",{class:"echo"},y("span",{class:"ps1"},p.prompt),` ${S}`);b(q);let H=!1;const D=Wg(S).map(Z=>Z.join(" "));for(let Z=0;Z<D.length;Z+=1){n.heard?.((D[Z]??"").split(" ")[0]??"");const[ae]=p.run(D[Z]??"");if(ae){if(P.push(ae),T(ae),ae.html&&!ae.text&&(H=!0),ae.at&&!n.moveTo?.(ae.at))return wm.carry(D.slice(Z+1).join(" && ")),window.location.assign(ae.at),P;if(ae.error)break}}return f(),k(),H?q.scrollIntoView({block:"start"}):window.scrollTo({top:document.documentElement.scrollHeight}),P},M=()=>{if(v(),i.value.trim()===""){x("help");return}const S=p.complete(i.value);S.length===1?x(S[0]??i.value):S.length>1&&(w=y("p",{class:"hint"},S.map(P=>P.split(" ").pop()).join("  ")),o.insertAdjacentElement("afterend",w),window.scrollTo({top:document.documentElement.scrollHeight}))};o.addEventListener("submit",S=>{S.preventDefault();const P=i.value.trim();x(""),P&&(g.add(P),$(P))});let I="",j=!1;i.addEventListener("keydown",S=>{if(j=!1,S.key==="Tab"&&!S.shiftKey)S.preventDefault(),M();else if(S.key==="ArrowUp")S.preventDefault(),x(g.previous(i.value));else if(S.key==="ArrowDown")S.preventDefault(),x(g.next(i.value));else if(S.key==="ArrowRight"&&i.selectionStart===i.value.length&&l.textContent)S.preventDefault(),x(i.value+l.textContent);else if(S.ctrlKey&&!S.metaKey&&!S.altKey){const P=dO(S.key,i.value,i.selectionStart??i.value.length,I);if(!P)return;S.preventDefault(),v(),x(P.line,P.caret),I=P.killed}else v()});for(const S of["input","keyup","click","focus","select"])i.addEventListener(S,k);let N=!0;i.addEventListener("input",()=>{N&&i.value!==""&&!j&&window.scrollTo({top:document.documentElement.scrollHeight}),N=i.value==="",j=!1}),document.addEventListener("selectionchange",()=>{document.activeElement===i&&k()}),a.addEventListener("click",S=>{const P=S.target?.closest("a[data-run]");P?.dataset.run&&(S.preventDefault(),$(P.dataset.run))}),window.addEventListener("keydown",S=>{const P=S.target instanceof Element?S.target:null,q=P?.matches("input, textarea, select, [contenteditable]")??!1,H=S.key.length===1&&S.key!==" "&&!S.ctrlKey&&!S.metaKey&&!S.altKey;q||!H||S.defaultPrevented||P?.closest("[data-bench]")||zp(i,s)||(j=!0,i.focus({preventScroll:!0}))}),o.addEventListener("click",()=>i.focus()),h.addEventListener("click",()=>i.focus()),k();const C=wm.take();C&&$(C);const B=AO();if(B){for(const S of B.finished)S.trim()&&(g.add(S.trim()),$(S.trim()));x(B.unfinished),i.focus({preventScroll:!0})}return{run:$,moveTo:S=>{p.moveTo(S)&&(a.replaceChildren(),f(),k())}}}function mo(t,e,n){if("refused"in t)return{summary:`Refused, nothing was run: ${t.refused}`,refused:!0};const{summary:s,data:a,route:o,source:i,refreshed:r}=t;return{summary:s,...a!==void 0&&{data:a},...o!==void 0&&{url:`${e}${o}`},...i!==void 0&&{source:i},...r!==void 0&&{refreshed:r},...n!==void 0&&{shown:n}}}const OO="Answers as JSON: summary, in words; data, the figures, each with its unit in its name; url, the page it is about; source and refreshed, for figures someone else publishes.",IO={type:"boolean",default:!0,description:"true puts it in front of the reader: the site goes to the page that has it, and what is there moves to what was asked. false answers and leaves the reader's page as it is."};function CO(t){const e=t.shows?" Unless told show: false, the reader is shown it too; the answer's shown says whether they were.":"",n=t.shows?{...t.inputSchema,properties:{...t.inputSchema.properties,show:IO}}:t.inputSchema;return{name:t.name,description:`${t.description} ${OO}${e}`,inputSchema:n,annotations:{readOnlyHint:t.readOnly}}}const NO={amp:"&",lt:"<",gt:">",quot:'"',"#39":"'",nbsp:" "};function jO(t){return t.text?t.text:t.html?t.html.replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/g,"").replace(/<\/(p|h[1-6]|li|tr|div|pre|dt|dd|figcaption|blockquote)>|<br\s*\/?>/g,`
`).replace(/<[^>]+>/g,"").replace(/&(amp|lt|gt|quot|#39|nbsp);/g,(e,n)=>NO[n]??"").split(`
`).map(e=>e.replace(/\s+/g," ").trim()).filter(Boolean).join(`
`):""}function LO(t,e,n){const s=`.app[data-app="${t}"]`,a=document.querySelector(s);return a||(e===void 0||!n(e)?null:document.querySelector(s))}function PO({show:t,route:e},{goTo:n}){if(!t)return!1;const s=LO(t.app,e,n);return s?(Qr(s,t.values),s.scrollIntoView?.({behavior:"smooth",block:"start"}),!0):!1}function FO(t,e){const n=s=>JSON.stringify(s);return{...CO(t),async execute(s){if(!t.shows)return n(mo(await t.answer(s,e),e.origin));const{show:a=!0,...o}=s;if(typeof a!="boolean")return n(mo({refused:`show: ${String(a)} is not true or false`},e.origin));const i=await t.answer(o,e);return n(mo(i,e.origin,!("refused"in i)&&a&&PO(i,e)))}}}function BO({run:t,origin:e}){return{name:"shell",description:"Runs a line at this site's prompt, as if the reader had typed it, and they see it echoed and answered. The site is laid out as directories of pages: ls, cd, cat README.md, find, grep and help work over it, and every program is a command too. Commands chain with &&. To read or search without the reader seeing it, read and search do. Answers as JSON: summary, what the line printed.",inputSchema:{type:"object",properties:{line:{type:"string",description:"the line to run, e.g. `cd projects && ls`"}},required:["line"],additionalProperties:!1},async execute(n){const s=t(String(n.line??"")),a=s.map(jO).filter(Boolean).join(`

`);return JSON.stringify(mo(s.some(o=>o.error)?{refused:a}:{summary:a},e,!0))}}}function RO(t,e){if(!t)return()=>{};const n=new AbortController,s=[...e.tools.map(a=>FO(a,e)),BO(e)];for(const a of s)t.registerTool(a,{signal:n.signal});return()=>{n.abort();for(const a of s)t.unregisterTool?.(a.name)}}function DO(t){return Object.assign({},...t.flatMap(e=>e.programs??[]).map(e=>({[e.name]:Up(e)})),...t.map(e=>e.apps??{}))}function WO(t,e){const n=t.flatMap(s=>Object.entries(s.benches??{})).find(([s])=>e(s));return n&&{flag:n[0],make:n[1]}}const Cr=6,ym=t=>_n(t)===!0;function HO(t){const{rows:e,columns:n}=t,s=n.slice(0,Cr).map(o=>o.name).join(", "),a=n.length>Cr?` +${n.length-Cr}`:"";return`${e.length} ${e.length===1?"row":"rows"} · ${s}${a}`}const qO=[{name:"number",label:"a number",colour:"--bp-number",describe:t=>oe(Number(t)),writable:!0},{name:"text",label:"some words",colour:"--bp-text",describe:t=>`“${String(t)}”`,writable:!0},{name:"flag",label:"yes or no",colour:"--bp-flag",describe:t=>ym(t)?"yes":"no",writable:!0},{name:"table",label:"a table",colour:"--bp-table",describe:HO},{name:"line",label:"a straight line",colour:"--bp-line",describe:t=>Hl(t)},{name:"value",label:"a dial's value",plain:{label:"a setting's value"},colour:"--bp-value",describe:t=>typeof t=="number"?oe(t):typeof t=="boolean"?t?"yes":"no":String(t),becomes:{number:t=>Number(t),text:t=>String(t),flag:ym},writable:!0}];function bm(t,e){const n=new Map;for(const s of t){if(n.has(s.name))throw new Error(`two ${e} are called ${s.name}`);n.set(s.name,s)}return n}function qg(t,e){return{kinds:bm(t,"kinds of node"),types:bm(e,"kinds of wire")}}const zg=t=>t.length<2?t.join(""):`${t.slice(0,-1).join(", ")} or ${t.at(-1)}`;function zO(t,e){if("choices"in t){if(e===void 0)return{value:t.initial};const s=Pn(String(e)),a=t.choices.find(o=>Pn(o)===s);return a===void 0?{error:`${t.name}: ${String(e)} is not one of ${zg(t.choices.map(Pn))}`}:{value:a}}const n=e===void 0?t.initial:typeof e=="number"?e:typeof e=="string"&&e.trim()!==""?Number(e):Number.NaN;return Number.isFinite(n)?n<t.min||n>t.max?{error:`${t.name}: ${n} is outside ${t.min} to ${t.max}`}:{value:n}:{error:`${t.name}: ${String(e)} is not a number`}}function Ql(t,e){const n=t.parameters.map(o=>o.name),s=Object.keys(e).find(o=>!n.includes(o));if(s!==void 0)return{error:`no option ${s}: choose ${zg(n)}`};const a={};for(const o of t.parameters){const i=zO(o,e[o.name]);if("error"in i)return i;a[o.name]=i.value}return{values:a}}const At=t=>t.join("-").replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase().replace(/[^a-z0-9-]+/g,"-"),vm=(t,e)=>e.reduce((n,s)=>n&&typeof n=="object"?n[s]:void 0,t);function GO(t){const e=t[0]??{},n=Object.entries(e).flatMap(([a,o])=>typeof o=="number"?[{name:a,kind:"number"}]:typeof o=="string"?[{name:a,kind:"text"}]:[]),s=t.map(a=>Object.fromEntries(n.map(o=>[o.name,a[o.name]??null])));return{columns:n,rows:s}}function Gg(t,e=[]){return typeof t=="number"?[{pin:{name:At(e),label:At(e).replace(/-/g," "),type:"number"},path:e}]:typeof t=="boolean"?[{pin:{name:At(e),label:At(e).replace(/-/g," "),type:"flag"},path:e}]:typeof t=="string"?[{pin:{name:At(e),label:At(e).replace(/-/g," "),type:"text"},path:e}]:Array.isArray(t)?t.length>0&&typeof t[0]=="object"?[{pin:{name:At(e),label:At(e).replace(/-/g," "),type:"table"},path:e}]:[]:t&&typeof t=="object"?Object.entries(t).flatMap(([n,s])=>Gg(s,[...e,n])):[]}const _O=t=>`${t.charAt(0).toUpperCase()}${t.slice(1).replace(/-/g," ")}`;function UO(t){const e=Gg(t.run(Ul(t)).data);return{name:t.name,title:_O(t.name),role:"paint",shelf:"Programs",summary:`${t.summary.charAt(0).toUpperCase()}${t.summary.slice(1)}: the program of its page, as a node.`,plain:{summary:`${t.summary.charAt(0).toUpperCase()}${t.summary.slice(1)}: the program of its page, as a box.`},inputs:[...t.parameters.map(n=>"choices"in n?{name:n.name,label:n.label.toLowerCase(),type:"text",initial:n.initial,hint:n.description,editor:{kind:"choice",choices:n.choices.map(s=>({value:s,label:s}))}}:{name:n.name,label:n.label.toLowerCase(),type:"number",initial:n.initial,hint:n.description,editor:{kind:"number",min:n.min,max:n.max,step:n.step,...n.show&&{show:n.show}}}),ke.pin],outputs:e.map(n=>n.pin),run:n=>{const{[ke.pin.name]:s,...a}=n,o=Ql(t,a);if("error"in o)throw new Error(o.error);const i=t.run(o.values);return{outputs:Object.fromEntries(e.map(({pin:l,path:c})=>[l.name,l.type==="table"?GO(vm(i.data,c)??[]):vm(i.data,c)??void 0])),painting:ke.under({html:i.html,caption:i.text.split(`
`)[0]??""},s)}}}}function _g(t){const e=t.flatMap(n=>n.programs??[]).map(UO);return qg([...vp,...t.flatMap(n=>n.nodes??[]),...e],[...qO,...t.flatMap(n=>n.pinTypes??[])])}function YO(t,e){return t.flatMap(n=>Object.entries(n.words??{})).find(([n])=>e(n))?.[1]}const JO=/^##\s+(.*)$/,km=/^#(?!#)\s?(.*)$/;function KO(t){const e=[{title:"",lines:[]}];for(const n of t.split(`
`)){const s=JO.exec(n.trim());s?e.push({title:s[1]?.trim()??"",lines:[]}):e.at(-1)?.lines.push(n)}return e.flatMap(({title:n,lines:s})=>{const a=s.findIndex(r=>r.trim()&&!km.test(r.trim()));if(!n&&a===-1)return[];const i=(a===-1?s:s.slice(0,a)).map(r=>km.exec(r.trim())?.[1]?.trim()).filter(Boolean).join(" ");return[{title:n,slug:Lg(n),about:i,text:a===-1?"":s.slice(a).join(`
`).trim()}]})}function VO(t){let e=2166136261;for(let n=0;n<t.length;n+=1)e^=t.charCodeAt(n),e=Math.imul(e,16777619)>>>0;return e.toString(36)}function XO(t){const e=new TextEncoder().encode(t);let n="";for(const s of e)n+=String.fromCharCode(s);return btoa(n).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function ZO(t){return qg([...t.kinds.values()].map(e=>e.plain?{...e,...e.plain}:e),[...t.types.values()].map(e=>e.plain?{...e,...e.plain}:e))}function QO(t){try{const e=atob(t.replace(/-/g,"+").replace(/_/g,"/"));return new TextDecoder("utf-8",{fatal:!0}).decode(Uint8Array.from(e,n=>n.charCodeAt(0)))}catch{return null}}class eI{constructor(e){this.fetchText=e}fetchText;held=new Map;listeners=new Set;read=e=>{const n=this.held.get(e);if(n?.state==="here")return n.text;throw n?.state==="missing"?new Error(`there is no ${e}`):(n||(this.held.set(e,{state:"coming"}),this.fetchText(e).then(s=>this.settle(e,{state:"here",text:s}),()=>this.settle(e,{state:"missing"}))),new _o(e))};listen(e){return this.listeners.add(e),()=>this.listeners.delete(e)}settle(e,n){this.held.set(e,n);for(const s of this.listeners)s()}}const Nr="blueprint:";class tI{constructor(e){this.storage=e}storage;get(e){try{return this.storage()?.getItem(Nr+e)??null}catch{return null}}set(e,n){try{this.storage()?.setItem(Nr+e,n)}catch{}}forget(e){try{this.storage()?.removeItem(Nr+e)}catch{}}}function nI(t,e,n){const s=new Map;let a=t;for(const r of t.nodes.filter(l=>e.includes(l.id))){const l=sn(a,r.kind);s.set(r.id,l);const c={...r,id:l,x:r.x+n,y:r.y+n};a={...a,nodes:[...a.nodes,c]}}const i=t.wires.filter(({from:r,to:l})=>s.has(r.node)&&s.has(l.node)).map(({from:r,to:l})=>({from:{...r,node:s.get(r.node)??r.node},to:{...l,node:s.get(l.node)??l.node}}));return{blueprint:{...a,wires:[...a.wires,...i]},ids:[...s.values()]}}const $m=.8;function xm(t,e,n,s){const a=new Set(e);return{...t,nodes:t.nodes.map(o=>a.has(o.id)?{...o,x:o.x+n,y:o.y+s}:o)}}const sI=60,Et=t=>Math.round(t*10)/10;function jr(t,e){const n=Math.max(sI,Math.abs(e.x-t.x)/2);return`M${Et(t.x)} ${Et(t.y)} C${Et(t.x+n)} ${Et(t.y)} ${Et(e.x-n)} ${Et(e.y)} ${Et(e.x)} ${Et(e.y)}`}const Sm=.25,aI=2,oI=8;function Tm(t,e,n,s){return t<s?s-t:e>n-s?-Math.min(e-(n-s),t-s):0}class iI{constructor(e=0,n=0,s=1){this.x=e,this.y=n,this.zoom=s}x;y;zoom;fitted=!1;toWorld(e,n){return{x:(e-this.x)/this.zoom,y:(n-this.y)/this.zoom}}zoomAt(e,n,s){const a=Math.min(aI,Math.max(Sm,this.zoom*s)),o=this.toWorld(e,n);this.zoom=a,this.moveTo(e-o.x*a,n-o.y*a),this.fitted=!1}panBy(e,n){this.moveTo(this.x+e,this.y+n)}moveTo(e,n){e===this.x&&n===this.y||(this.x=e,this.y=n,this.fitted=!1)}fit({bounds:e,least:n=Sm,chosen:s,aside:a=0},o,i=32){if(e.width<=0||o.width<=0||o.height<=0)return;const r=o.width-i-Math.max(i,a+oI),l=Math.min(r/e.width,(o.height-i*2)/e.height),c=Math.min(1,Math.max(n,l));this.zoom=c,this.fitted=!0,c<=l?(this.x=i+(r-e.width*c)/2-e.x*c,this.y=(o.height-e.height*c)/2-e.y*c):s?(this.x=o.width/2-(s.x+s.width/2)*c,this.y=o.height/2-(s.y+s.height/2)*c):(this.x=i-e.x*c,this.y=e.height*c<=o.height-i*2?(o.height-e.height*c)/2-e.y*c:i-e.y*c)}resized(e,n,s){if(this.fitted&&s)return this.fit(s,n);if(e.width<=0||e.height<=0)return;const a=this.toWorld(e.width/2,e.height/2);this.x=n.width/2-a.x*this.zoom,this.y=n.height/2-a.y*this.zoom}reveal(e,n,s=24){n.width<=0||n.height<=0||this.panBy(Tm(e.x*this.zoom+this.x,(e.x+e.width)*this.zoom+this.x,n.width,s),Tm(e.y*this.zoom+this.y,(e.y+e.height)*this.zoom+this.y,n.height,s))}lookAt(e,n,s){this.zoom<s&&(this.zoom=s,this.fitted=!1),this.centre({x:e.x+e.width/2,y:e.y+e.height/2},n)}centre(e,n){this.moveTo(n.width/2-e.x*this.zoom,n.height/2-e.y*this.zoom)}pinch(e,n){const s=([r,l])=>({x:(r.x+l.x)/2,y:(r.y+l.y)/2}),a=([r,l])=>Math.hypot(r.x-l.x,r.y-l.y),[o,i]=[s(e),s(n)];this.zoomAt(o.x,o.y,a(n)/Math.max(1,a(e))),this.panBy(i.x-o.x,i.y-o.y)}}function rI(t,e,n,s,a){const o=p=>({kind:"refused",why:p}),i=p=>e.kinds.get(t.nodes.find(g=>g.id===p)?.kind??""),r=t.nodes.find(p=>p.id===s),l=i(s);if(!r||!l)return o(a.foot.unknown(r?.kind??s));if(n.node===s)return o(a.refused.itself);if(l.role==="dial")return o(a.refused.dial);const c=i(n.node)?.outputs.find(p=>p.name===n.pin)?.type??"value",h=l.inputs.filter(p=>Lt(e,c,p.type)).map(p=>({from:{node:n.node,pin:n.pin},to:{node:s,pin:p.name}}));if(h.length===0)return o(a.cannotTake(r.title??l.title,e.types.get(c)?.label??c));const d=Ys(t,e,h[0]);if(d!==null)return o(d);const u=p=>t.wires.some(g=>g.to.node===s&&g.to.pin===p.to.pin&&g.from.node===n.node&&g.from.pin===n.pin),m=h.filter(p=>!u(p)),[f]=m;return f?m.length===1?{kind:"wire",wire:f}:{kind:"which",wires:m}:{kind:"there",wire:h[0]}}function Xa(t,e,n=14,s=()=>!0){let a=null,o=n;for(const{id:i,box:r,shape:l}of t.nodes)for(const[c,h]of[["input",l.inputs],["output",l.outputs]])for(const[d,u]of h){const m=Math.hypot(r.x+u.x-e.x,r.y+u.y-e.y),f={node:i,pin:d,side:c};m<=o&&s(f)&&(o=m,a=f)}return a}function Mm(t){if(t.length===0)return null;const e=Math.min(...t.map(o=>o.x)),n=Math.min(...t.map(o=>o.y)),s=Math.max(...t.map(o=>o.x+o.width)),a=Math.max(...t.map(o=>o.y+o.height));return{x:e,y:n,width:s-e,height:a-n}}function zn(t,e){const n=new Map(t.nodes.map(h=>[h.id,h])),s=h=>e.kinds.get(n.get(h)?.kind??""),a=(h,d,u)=>{const m=s(h),f=(u==="input"?m?.inputs:m?.outputs)?.find(g=>g.name===d);if(!f)return null;const p="hint"in f?f.hint:void 0;return{label:f.label||f.name,type:f.type,...p&&{hint:p}}},o=t.nodes.map(h=>{const d=ln(e.kinds.get(h.kind));return{id:h.id,box:{x:h.x,y:h.y,width:d.width,height:d.height},shape:d}}),i=new Map(o.map(h=>[h.id,h])),r=(h,d,u)=>{const m=i.get(h),f=m?.shape[u==="input"?"inputs":"outputs"].get(d);return m&&f?{x:m.box.x+f.x,y:m.box.y+f.y}:null},l=t.wires.flatMap(h=>{const[d,u]=[r(h.from.node,h.from.pin,"output"),r(h.to.node,h.to.pin,"input")];return d&&u?[{wire:h,from:d,to:u,type:a(h.from.node,h.from.pin,"output")?.type??"value"}]:[]}),c=(h,d)=>new Set(t.wires.filter(u=>u[d].node===h).map(u=>u[d].pin));return{nodes:o,wires:l,bounds:Mm(o.map(({box:h})=>h)),pin:r,around:h=>Mm([...h].flatMap(d=>i.get(d)?.box??[])),within:h=>o.filter(({box:d})=>d.x<h.x+h.width&&d.x+d.width>h.x&&d.y<h.y+h.height&&d.y+d.height>h.y).map(({id:d})=>d),wiredInto:h=>c(h,"to"),wiredOutOf:h=>c(h,"from"),title:h=>n.get(h)?.title??s(h)?.title??n.get(h)?.kind??h,declared:a}}const Za=12,lI=xe.row*2;function hI(t,e,n){const s=Math.round(e.x),a=t.nodes.map(({box:i})=>i).filter(i=>s+n.width+Za>i.x&&i.x+i.width+Za>s),o=i=>a.every(r=>i+n.height+Za<=r.y||r.y+r.height+Za<=i);for(let i=0;;i+=1){const r=Math.round(e.y+(i%2===1?1:-1)*Math.ceil(i/2)*lI);if(o(r))return{x:s,y:r}}}const cI=80,Ug=48;function Bs(t,e,n){return hI(t,dI(t,e,n),n)}function dI(t,e,n){if("after"in e)return uI(t,e,n);if("before"in e)return mI(t,e,n);const s="below"in e?t.around([e.below]):null;return s?{x:s.x,y:s.y+s.height+xe.row}:{x:e.at.x,y:e.at.y-xe.header/2}}function uI(t,{after:e,into:n,at:s},a){const o=t.around(e.map(h=>h.node)),i=a.inputs.get(n)?.y??xe.header/2;if(!o)return s?{x:s.x,y:s.y-i}:{x:0,y:0};const r=o.x+o.width;if(s)return{x:Math.max(s.x,r+Ug),y:s.y-i};const[l]=e,c=l?t.pin(l.node,l.pin,"output"):null;return{x:r+cI,y:(c?.y??o.y)-i}}function mI(t,{before:e,out:n,at:s},a){const o=t.around([e.node]),i=a.outputs.get(n)?.y??xe.header/2;if(!o)return s?{x:s.x-a.width,y:s.y-i}:{x:0,y:0};const r=o.x-Ug-a.width;return s?{x:Math.min(s.x-a.width,r),y:s.y-i}:{x:r,y:(t.pin(e.node,e.pin,"input")?.y??o.y)-i}}function fI(t,e,n,s){const a=zn(t,e),o=a.around(n.feeds.map(d=>d.node));if(!o)return t;const i=o.x+o.width,r=Bs(a,{after:n.feeds,into:n.into},s),l=r.x-i,c=n.readers.flatMap(d=>a.around([d])?.x??[]).filter(d=>d>=i),h=c.length>0?r.x+s.width+l-Math.min(...c):0;return h<=0?t:{...t,nodes:t.nodes.map(d=>d.x>=i?{...d,x:d.x+h}:d)}}function pI(t,e,n){const s=t.nodes.find(c=>c.id===n.id);if(!s)return t;const a=ln(e.kinds.get(s.kind)),o={...t,nodes:t.nodes.filter(c=>c.id!==n.id)},i=n.readers.length>0?fI(o,e,n,a):o,r=Bs(zn(i,e),{after:n.feeds,into:n.into},a),l=new Map(i.nodes.map(c=>[c.id,c]));return{...t,nodes:t.nodes.map(c=>c.id===n.id?{...c,x:r.x,y:r.y}:l.get(c.id)??c)}}function gI(t,e,n,s){const a=t.wires.find(r=>r.from.node===e&&n.has(r.to.node));if(a)return{before:a.to,out:a.from.pin};const o={x:s.bounds?.x??0,y:s.bounds?.y??0},i=t.nodes.slice(0,t.nodes.findIndex(r=>r.id===e)).reverse().find(r=>n.has(r.id));return i?{below:i.id,at:o}:{at:o}}function Yg(t,e,n,s=new Set([e])){return t.wires.filter(a=>a.from.node===e&&!s.has(a.to.node)).flatMap(({to:a})=>(s.add(a.node),n.has(a.node)?[a.node]:Yg(t,a.node,n,s)))}function wI(t,e,n,s){const a=zn(t,s).nodes.find(r=>r.id===e)?.shape;if(!a)return t;const o=zn({...t,nodes:t.nodes.filter(r=>r.id!==e)},s),i=Bs(o,gI(t,e,n,o),a);return{...t,nodes:t.nodes.map(r=>r.id===e?{...r,x:i.x,y:i.y}:r)}}function yI(t,e,n,s){let a=t;for(let o=[...n];o.length>0;){const i=new Set(o),r=new Set(a.nodes.map(p=>p.id).filter(p=>!i.has(p))),l=p=>a.wires.filter(g=>g.to.node===p&&r.has(g.from.node)),c=o.find(p=>l(p).length>0)??o[0];o=o.filter(p=>p!==c);const h={...a,nodes:a.nodes.filter(p=>r.has(p.id)||p.id===c)},d=l(c),[u]=d,m=u?s(h,{id:c,feeds:d.map(p=>p.from),into:u.to.pin,readers:Yg(a,c,r)}):wI(h,c,r,e),f=new Map(m.nodes.map(p=>[p.id,p]));a={...a,nodes:a.nodes.map(p=>f.get(p.id)??p)}}return a}const Am=(t,e)=>t!==null&&t.to.node===e.to.node&&t.to.pin===e.to.pin;function bI(t,e,n){return t.filter(({wire:s})=>(s.from.node===e.chosen||Am(e.wire,s)||Am(e.pointed,s))&&n(s.from.node)).map(({wire:s,from:a,to:o})=>({wire:s,at:{x:(a.x+o.x)/2,y:(a.y+o.y)/2}}))}function Em(t,e,n,s){const a=Ys(t,e,n);if(a===null)return null;if(n.from.node===n.to.node)return s.refused.itself;const o=t.nodes.find(i=>i.id===n.to.node);return o&&e.kinds.get(o.kind)?.role==="dial"?s.refused.dial:a}class vI{constructor(e,n=Rt){this.take=e,this.phrases=n}take;phrases;element=y("div",{class:"wb-next",role:"toolbar","aria-label":"What could come next"});shown=null;show(e,n){const s=e?this.phrases.next.nothingAfter(e.title):this.phrases.next.rest,a=JSON.stringify([e,s,n]);a!==this.shown&&(this.shown=a,this.element.replaceChildren(y("span",{class:"wb-next-said"},this.phrases.next.said),...!e||n.length===0?[y("span",{class:"wb-next-rest"},s)]:n.map(({label:o,kind:i})=>{const r=y("button",{type:"button",title:this.phrases.next.take(i)},o);return r.addEventListener("click",()=>this.take(e.id,o)),r})))}}const kI=new Set(["number","text","flag"]);class $I{constructor(e,n,s,a){this.kit=e,this.id=n,this.hands=s,this.phrases=a,this.title=y("span",{class:"wb-title"}),this.kindSaid=y("span",{class:"wb-kind"}),this.foot=y("footer",{class:"wb-foot"}),this.element=y("div",{class:"wb-node","data-node":n}),this.title.addEventListener("dblclick",()=>this.rename())}kit;id;hands;phrases;element;title;kindSaid;foot;rows=new Map;outs=new Map;kind="";show({node:e,result:n,wiredIn:s,wiredOut:a,editors:o,selected:i,foot:r,holder:l,changesNoAnswer:c=!1,changed:h=!1}){const d=this.kit.kinds.get(e.kind);this.kind!==e.kind&&this.build(e);const u=ln(d),m=r!==void 0&&(n===void 0||n.state==="done")?{said:r,trouble:!1}:Rl(n,e.kind,this.phrases,l,c);this.element.className=["wb-node",`wb-role-${d?.role??"unknown"}`,i?"selected":"",m.trouble?"trouble":"",n?.state==="waiting"?"waiting":"",c?"no-answer":"",h?"changed":""].filter(Boolean).join(" "),this.element.style.left=`${e.x}px`,this.element.style.top=`${e.y}px`,this.element.style.width=`${u.width}px`,this.element.style.height=`${u.height}px`,this.title.getAttribute("contenteditable")!=="true"&&(this.title.textContent=e.title??d?.title??e.kind),this.kindSaid.textContent=e.title!==void 0&&d&&e.title!==d.title?d.title:"",this.foot.textContent=m.said,this.foot.title=m.said;for(const[p,g]of this.outs)g.classList.toggle("open",!a.has(p));const f=n?.state==="done"?n.settled:{};for(const p of d?.inputs??[]){const g=this.rows.get(p.name);if(!g)continue;const w=s.has(p.name);g.pin.classList.toggle("open",!w),g.row.classList.toggle("wired",w);const b=o.get(p.name);w||!b?g.input.clear():this.showControl(e,p,g.input,b,f[p.name])}}build(e){const n=this.kit.kinds.get(e.kind);this.kind=e.kind,this.rows.clear(),this.outs.clear();const s=c=>`var(${this.kit.types.get(c)?.colour??"--dim"})`,a=(n?.outputs??[]).map(c=>{const h=y("span",{class:"wb-pin open","data-pin":c.name,"data-side":"output",style:`--pin: ${s(c.type)}`,title:this.phrases.pin({name:c.label||c.name,type:this.kit.types.get(c.type)?.label??c.type,side:"output"})});this.outs.set(c.name,h);const d=y("button",{type:"button",class:"wb-label wb-peek",title:`Look at what it gives: ${this.kit.types.get(c.type)?.label??c.type}`},c.label);return d.addEventListener("click",()=>this.hands.peek(this.id,c.name,d)),y("div",{class:"wb-row wb-out"},d,h)}),o=ln(n),i=(n?.inputs??[]).map(c=>{const h=y("span",{class:"wb-pin open","data-pin":c.name,"data-side":"input",style:`--pin: ${s(c.type)}`,title:this.phrases.pin({name:c.label||c.name,type:this.kit.types.get(c.type)?.label??c.type,side:"input",...c.hint&&{hint:c.hint}})}),d=y("span",{class:"wb-edit"}),u=y("div",{class:"wb-row wb-in",style:`height: calc(var(--bp-row) * ${o.rows.get(c.name)??1})`},h,c.label?y("span",{class:"wb-label"},c.label):null,d);return this.rows.set(c.name,{row:u,pin:h,input:new Dl(d)}),u}),r=y("button",{type:"button",class:"wb-rename",title:"Give it a name of its own (or double-click its title)","aria-label":this.phrases.nodes.rename},"✎");r.addEventListener("click",()=>this.rename());const l=y("header",{class:"wb-head",title:n?.summary??this.phrases.nodes.unknown(e.kind)},y("span",{class:"wb-glyph","aria-hidden":"true"}),this.title,this.kindSaid,r);this.element.replaceChildren(l,...a,...i,this.foot)}showControl(e,n,s,a,o){const i=a.kind==="choice"||a.kind==="flag",r=o??n.initial,l=n.label||n.name,c=this.kit.kinds.get(e.kind)?.role,h=()=>{const d=y("button",{type:"button",class:"wb-promote",title:this.phrases.nodes.promote,"aria-label":this.phrases.nodes.promoteLabel(l)},"◉");return d.addEventListener("click",()=>this.hands.promote(this.id,n.name)),[d]};s.show({editor:a,value:e.values[n.name]??(i?n.initial:void 0),options:{style:"inline",optional:n.optional===!0||!i&&n.initial!==void 0,...r!==void 0&&{settled:String(r)},label:l,changed:(d,u)=>this.hands.write(this.id,n.name,d,u)},...kI.has(n.type)&&c!=="dial"&&n.dial!==!1&&{beside:h}})}rename(){if(this.title.getAttribute("contenteditable")==="true")return;const e=this.title.textContent??"",n=lt(this.title.ownerDocument);this.title.setAttribute("contenteditable","true"),this.title.focus(),this.title.ownerDocument.getSelection()?.selectAllChildren(this.title);const s=i=>{this.title.removeEventListener("blur",a),this.title.removeEventListener("keydown",o),n(this.title),this.title.removeAttribute("contenteditable");const r=(this.title.textContent??"").trim();i&&r!==e?this.hands.rename(this.id,r):this.title.textContent=e},a=()=>s(!0),o=i=>{i.key==="Enter"?(i.preventDefault(),s(!0)):i.key==="Escape"&&s(!1),i.stopPropagation()};this.title.addEventListener("blur",a),this.title.addEventListener("keydown",o)}}function xI(t,e,n,s){const a=y("button",{type:"button",class:"wb-help-close","aria-label":"Close"},"✕"),o=y("div",{class:"wb-peek-body"});o.innerHTML=n;const i=y("div",{class:"wb-peek-panel",role:"dialog","aria-label":e},a,y("p",{class:"wb-peek-title"},e),o),r=t.getBoundingClientRect(),l=s.getBoundingClientRect();i.style.left=`${Math.round(Math.max(4,Math.min(l.right-r.left+10,r.width-400)))}px`,i.style.top=`${Math.round(Math.max(4,Math.min(l.top-r.top-10,r.height-240)))}px`;const c=t.ownerDocument,h=lt(c);let d=!0,u=n;const m=()=>{d&&(d=!1,h(i),i.remove(),c.removeEventListener("pointerdown",f,!0),c.removeEventListener("keydown",p,!0))},f=g=>{i.contains(g.target)||m()},p=g=>{g.key==="Escape"&&(g.stopPropagation(),m())};return a.addEventListener("click",m),i.addEventListener("wheel",g=>g.stopPropagation()),t.append(i),c.addEventListener("pointerdown",f,!0),c.addEventListener("keydown",p,!0),{show:g=>{!d||g===u||(u=g,Yo(o,g))},close:m,get open(){return d}}}function SI(t,e,n,s,a,o){const i=s.map(m=>y("button",{type:"button"},y("strong",{},m.label),...m.said?[y("span",{},m.said)]:[])),r=y("div",{class:"wb-which",role:"dialog","aria-label":n,style:`left: ${Math.round(e.left)}px; top: ${Math.round(e.top)}px`},y("p",{},n),...i),l=t.ownerDocument,c=lt(l),h=new AbortController,d=()=>{h.signal.aborted||(h.abort(),c(r),r.remove(),o())},u=m=>{r.contains(m.target)||d()};return i.forEach((m,f)=>m.addEventListener("click",()=>{d(),a(f)})),r.addEventListener("keydown",m=>{const f=i.indexOf(l.activeElement);if(m.key==="Escape")d();else if(m.key==="ArrowDown")i[f+1]?.focus();else if(m.key==="ArrowUp")i[f-1]?.focus();else return;m.stopPropagation(),m.preventDefault()}),t.append(r),i[0]?.focus({preventScroll:!0}),l.addEventListener("pointerdown",u,{capture:!0,signal:h.signal}),d}function TI(t,e=Rt){const n=t.told||t.chosen||null,s=t.fingers&&!t.focused,a=t.guide??(n&&s?`${e.begin.fingers} ${n}`:n);return{said:a??(t.fingers?s?e.begin.fingers:e.begin.taps:e.begin.hand),resting:a===null,pointed:t.pointed??""}}function Om(t,e,n=!1){t.title===e&&!n||(t.textContent=n&&t.textContent===e?`${e} `:e,t.title=e)}class MI{constructor(e=Rt){this.phrases=e,this.show(this.last)}phrases;said=y("p",{class:"wb-status","aria-live":"polite"});pointed=y("p",{class:"wb-pointed"});element=y("div",{class:"wb-signs"},this.said,this.pointed);last={told:"",guide:null,chosen:null,fingers:!1,focused:!1};pointerSaid=null;tellings=0;show(e,n=this.tellings){const s=n!==this.tellings&&e.told!==""&&e.guide===null;this.tellings=n,this.last=e;const a=TI({...e,pointed:this.pointerSaid},this.phrases);Om(this.said,a.said,s),this.said.classList.toggle("resting",a.resting),Om(this.pointed,a.pointed)}point(e){this.pointerSaid=e,this.show(this.last)}}const Lr="http://www.w3.org/2000/svg",AI=["examples","new","text","help"],EI="Fit as much of the blueprint into view as can be read (F)",Im=".wb-menu, .wb-which, .wb-edit, .wb-promote, .wb-rename, .wb-peek, .wb-peek-panel, .wb-plus, [contenteditable]",Cm=22,Nm={finger:10,hand:4},jm=14,Pr={width:240,head:52,row:46},Fr=1.5,OI=200,II=1200;class CI{constructor(e,n){this.setting=e;const s=Rt.in(n);this.phrases=s,this.work=new Ip(e,()=>this.drawn(),{positions:!0},s,l=>this.pictured(l)),this.next=new vI((l,c)=>this.follow(l,c),s),this.signs=new MI(s),this.wires=document.createElementNS(Lr,"svg"),this.wires.classList.add("wb-wires"),this.nodes=y("div",{class:"wb-nodes"}),this.world=y("div",{class:"wb-world"},this.wires,this.nodes),this.marquee=y("div",{class:"wb-marquee",hidden:!0}),this.canvas=y("div",{class:"wb-canvas",tabindex:0,role:"application","aria-label":s.bench.canvasLabel},this.world,this.pluses,this.marquee,y("p",{class:"wb-blank"},this.touching()?s.blank.fingers:s.blank.hand)),this.about=y("p",{class:"bp-about wb-about"}),this.board=new tp({turn:(l,c,h)=>this.write(l,"value",c,h),find:l=>{this.setting.told?.("traced"),this.find(l)},trace:l=>{this.setting.told?.("traced"),this.trace(l)},point:(l,c)=>this.point(l,c),pointHow:l=>this.pointHow(l),rename:(l,c)=>this.edit(Jr(this.work.now,l,c)),undo:()=>this.step("undo"),redo:()=>this.step("redo")},s,["bars","lines","scatter"].map(l=>e.kit.kinds.get(l)?.title??l));const a=(l,c,h,d="")=>{const u=y("button",{type:"button",title:c,"aria-label":c,class:d},l);return u.addEventListener("click",h),u};this.buttons={examples:a("Examples","Open another blueprint here: one of the page's examples, or one of your own",()=>this.toggleExamples(),"wb-examples-button"),new:a("New","New: begin a blueprint of your own, from where its data comes from",()=>this.toggleNew(),"wb-new-button"),text:a("Text","The blueprint as text, to read, copy or write",()=>this.toggleText()),help:a("?","Help: how to use it",()=>this.toggleHelp(),"wb-help-button"),undo:a("Undo","Undo (Ctrl+Z)",()=>this.step("undo")),redo:a("Redo","Redo (Ctrl+Shift+Z)",()=>this.step("redo")),reset:a("Reset","Reset the blueprint to what the page wrote",()=>this.reset()),fit:a("Fit",EI,()=>this.fit()),full:a("Full screen","Full screen: work on it on the whole window (Esc gives the page back)",()=>this.focus.enter(this.buttons.full),"wb-full-button"),back:a("← Back","Back to the page (Esc)",()=>this.focus.leave(),"wb-back"),browserFull:a("⤢","Hide the browser's own frame too",()=>this.focus.toggleBrowserFull(),"wb-browser-full")},this.buttons.back.append(y("span",{class:"wb-back-more"}," to the page"));for(const l of AI)this.buttons[l].setAttribute("aria-expanded","false");const o=a("Work on it","Work on it on the whole window, with your fingers",()=>this.focus.enter(o),"wb-work-on"),i=y("div",{class:"wb-zoom",role:"group","aria-label":"Zoom"},a("+","Zoom in",()=>this.zoomBy(Fr)),a("−","Zoom out",()=>this.zoomBy(1/Fr)),this.buttons.fit);this.zoomGroup=i;const r=y("div",{class:"wb-bar",role:"toolbar","aria-label":"Blueprint"},this.buttons.back,this.buttons.examples,this.buttons.new,a(s.bench.add,s.bench.addTitle,()=>this.openMenu(null,void 0),"wb-add"),this.buttons.undo,this.buttons.redo,a("Tidy",s.bench.tidyTitle,()=>this.tidy()),this.buttons.text,a("Link","Copy a link to the blueprint as it is now",()=>{this.share()}),y("span",{class:"wb-reset"},this.buttons.reset,this.whose),this.buttons.help,this.buttons.browserFull,this.buttons.full);this.element=y("div",{class:"workbench","data-bench":"workbench"},r,this.about,y("div",{class:"wb-main"},y("div",{class:"wb-stage"},this.canvas,this.signs.element,i,o,this.next.element),this.board.element));for(const[l,c]of Object.entries(xe))this.element.style.setProperty(`--bp-${l}`,`${c}px`);this.focus=new np(this.element,{title:()=>this.work.example.title,dismiss:()=>this.dismiss(),home:()=>this.canvas,wake:()=>this.wake(),changed:()=>this.focusChanged(),entered:()=>this.setting.told?.("full")}),this.focusChanged(),this.roomWatched=typeof ResizeObserver=="function"?new ResizeObserver(()=>this.roomChanged()):void 0,this.roomWatched?.observe(this.canvas),this.listen(),this.work.still&&this.board.showStill(this.work.still),this.tellAbout(),this.render()}setting;element;work;preview=null;selection=new Set;traced=null;chosenWire=null;gesture=null;held=null;wheeling={at:Number.NEGATIVE_INFINITY,onCanvas:!1};camera=new iI;canvas;world;wires;nodes;marquee;pluses=y("div",{class:"wb-pluses"});plusesDrawn="";pointedWire=null;pointedLeft;pressedOn=null;pressedByFinger=!1;next;signs;menuSaid=null;saidBy=null;about;board;views=new Map;buttons;whose=y("span",{class:"wb-whose"});focus;room=null;roomWatched;closeMenu=null;peeked=null;panels=new Cp;zoomGroup;pinches=new Map;seen=null;scened=null;keyDoes={add:()=>this.openMenu(null,void 0),fit:()=>this.fit(),remove:()=>this.remove(),undo:()=>this.step("undo"),redo:()=>this.step("redo"),duplicate:()=>this.duplicate(),all:()=>{this.choose(this.work.now.nodes.map(e=>e.id)),this.render()}};phrases;open(e){e!==this.work.example&&(this.forgetHand(),this.work.open(e),this.tellAbout(),this.focus.relabel(),this.fit())}dismiss(){if(this.closeMenu)return this.closeMenu(),!0;if(this.peeked?.peek.open)return this.peeked.peek.close(),!0;if(this.panels.close())return!0;if(this.gesture)return this.stopGesture(),!0;if(this.held)return this.letGo(),!0;const e=document.activeElement;if(e&&e!==this.canvas&&this.element.contains(e)&&this.keyedOn(e)==="field"){if(this.canvas.contains(e))return this.canvas.focus({preventScroll:!0}),!0;if(!this.focus.open)return!1}return this.selection.size>0||this.chosenWire?(this.choose([]),this.render(),!0):!1}forgetHand(){this.closeMenu?.(),this.peeked?.peek.close(),this.closePanel(),this.dropGesture(),this.letGo(),this.selection.clear(),this.chosenWire=null}closePanel(){return this.element.querySelector(".wb-examples, .wb-text, .wb-help")?.contains(document.activeElement)&&this.canvas.focus({preventScroll:!0}),this.panels.close()}stopGesture(){const{gesture:e}=this;this.dropGesture(),e?.kind==="marquee"&&(this.selection=new Set(e.base)),this.render()}putAway(){this.closeMenu?.(),this.peeked?.peek.close(),this.panels.kind!=="text"&&this.panels.close(),this.gesture&&this.stopGesture(),this.letGo()}dropGesture(){this.gesture?.kind==="wire"&&this.signs.point(null),this.gesture=null,this.preview=null,this.marquee.hidden=!0,this.clearFits()}tellAbout(){const{title:e,about:n}=this.work.example;this.about.hidden=!e,this.about.title=n,this.about.replaceChildren(y("strong",{},e),n?` ${n}`:"")}ask(e){this.forgetHand(),this.work.ask(e),this.fit()}wake(){this.work.wake()}get blueprint(){return this.preview??this.work.now}get scene(){const{blueprint:e}=this;return this.scened?.blueprint!==e&&(this.scened={blueprint:e,scene:zn(e,this.setting.kit)}),this.scened.scene}placed(){this.fit()}stop(){this.work.stop(),clearTimeout(this.pointedLeft),this.forgetHand(),this.focus.stop(),this.roomWatched?.disconnect()}edit(e,n){this.preview=null,this.work.edit(e,n)}drawn(){const{nodes:e,wires:n}=this.work.now,s=new Set(e.map(i=>i.id));this.selection=new Set([...this.selection].filter(i=>s.has(i)));const a=this.chosenWire;a&&!n.some(({from:i,to:r})=>i.node===a.from.node&&i.pin===a.from.pin&&r.node===a.to.node&&r.pin===a.to.pin)&&(this.chosenWire=null);const{held:o}=this;o&&!this.scene.declared(o.from.node,o.from.pin,"output")&&this.letGo(),this.followPeek(),this.render()}followPeek(){const{peeked:e}=this;if(!e?.peek.open)return;const n=this.lookAt(e.id,e.pin);n?e.peek.show(n.html):e.peek.close()}step(e){this.preview=null,e==="undo"?this.work.undo():this.work.redo()}reset(){this.work.reset(),this.fit()}render(){const e=this.element.contains(document.activeElement),n=this.blueprint,{kit:s}=this.setting,a=new Map(this.work.dials().map(h=>[h.node,h])),o=Bl(n,s),{report:i}=this.work,r=this.tracing(),l=new Set;for(const h of n.nodes){l.add(h.id);let d=this.views.get(h.id);d||(d=new $I(s,h.id,{write:(f,p,g,w)=>this.write(f,p,g,w),promote:(f,p)=>this.promote(f,p),rename:(f,p)=>this.edit(Jr(this.work.now,f,p)),peek:(f,p,g)=>this.peek(f,p,g)},this.phrases),this.views.set(h.id,d),this.nodes.append(d.element));const u=a.get(h.id),m=this.work.evaluation.get(h.id);d.show({node:h,result:m,wiredIn:this.scene.wiredInto(h.id),wiredOut:this.scene.wiredOutOf(h.id),editors:u?new Map([["value",u.editor]]):this.work.editorsOf(h),selected:this.selection.has(h.id),...u&&{foot:this.phrases.bench.dialFoot(u.said)},...m?.state==="blocked"&&{holder:this.scene.title(m.by)},changesNoAnswer:o.has(h.id),changed:i?.changed.has(h.id)===!0}),d.element.classList.toggle("lineage",r?.lit.has(h.id)===!0)}for(const[h,d]of this.views)l.has(h)||(d.element.remove(),this.views.delete(h));this.drawWires(r?.lit),this.held&&this.markFits({...this.held.from,side:"output"}),this.gesture||this.offerNext(),(this.work.ran||!this.work.still)&&this.board.show(this.work.dials(),this.work.cards(),r?.picture,i),this.canvas.classList.toggle("blank",n.nodes.length===0),this.canvas.classList.toggle("tracing",r!==null),this.buttons.undo.disabled=!this.work.canUndo,this.buttons.redo.disabled=!this.work.canRedo,this.buttons.reset.disabled=!this.work.canReset,this.buttons.examples.hidden=this.work.examples.length<2,Mo(this.buttons.undo,this.phrases.bench.undo(this.work.undoing)),Mo(this.buttons.redo,this.phrases.bench.redo(this.work.redoing));const c=this.work.whose;this.whose.title!==c.about&&(this.whose.dataset.whose=c.is,this.whose.textContent=c.said,this.whose.title=c.about),this.showSigns(),e&&Xf(this.element,this.canvas)}drawWires(e){const{kit:n}=this.setting,s=[];for(const{wire:o,from:i,to:r,type:l}of this.scene.wires){const c=jr(i,r),h=this.chosenWire?.to.node===o.to.node&&this.chosenWire.to.pin===o.to.pin,d=this.work.evaluation.get(o.from.node)?.state!=="done";s.push(this.path(c,`wb-wire${h?" chosen":""}${d?" idle":""}${e?.has(o.to.node)?" lineage":""}`,n.types.get(l)?.colour));const u=this.path(c,"wb-wire-hit");u.dataset.to=`${o.to.node}\0${o.to.pin}`;const m=this.carried(o);m&&u.append(Object.assign(document.createElementNS(Lr,"title"),{textContent:m})),s.push(u)}const a=this.gesture;if(a?.kind==="wire"){const o=this.scene.pin(a.end.node,a.end.pin,a.end.side);o&&s.push(this.path(a.end.side==="output"?jr(o,a.at):jr(a.at,o),"wb-wire dragging",n.types.get(a.type)?.colour))}this.wires.replaceChildren(...s),this.drawPluses()}drawPluses(){const[e=null]=this.selection.size===1?[...this.selection]:[],a=(!this.gesture&&!this.held&&(this.focus.open||!this.touching())?bI(this.scene.wires,{chosen:e,wire:this.chosenWire,pointed:this.pointedWire},i=>this.work.followable(i)):[]).map(({wire:i,at:r})=>({wire:i,at:r,said:this.plusSaid(i.from)})),o=JSON.stringify(a);o!==this.plusesDrawn&&(this.plusesDrawn=o,this.pluses.replaceChildren(...a.map(({wire:i,at:r,said:l})=>{const c=y("button",{type:"button",class:"wb-plus",title:l,"aria-label":l,"data-to":`${i.to.node}\0${i.to.pin}`},"＋");return c.style.setProperty("--at-x",String(r.x)),c.style.setProperty("--at-y",String(r.y)),c.addEventListener("click",h=>{h.detail>0&&this.pressedOn!==c||this.plusPressed(i,r)}),c})))}plusSaid(e){const n=this.scene.nodes.find(s=>s.id===e.node)?.shape.outputs.size??0;return this.phrases.bench.plus(this.scene.title(e.node),n>1?this.scene.declared(e.node,e.pin,"output")?.label??e.pin:void 0)}plusPressed(e,n){const s=this.scene.declared(e.from.node,e.from.pin,"output")?.type??"value";this.openMenu(n,{type:s,side:"output"},{...e.from,side:"output"},null,e.from)}pointAtWire(e){clearTimeout(this.pointedLeft),this.pointedLeft=void 0,e?(this.pointedWire=e,this.drawPluses()):this.pointedWire&&(this.pointedLeft=setTimeout(()=>{this.pointedWire=null,this.drawPluses()},II))}offerNext(){const[e]=this.selection.size===1?[...this.selection]:[],n=e?this.work.nextFor(e).map(s=>({label:this.offerSaid(e,s),kind:this.setting.kit.kinds.get(s.kind)?.title??s.kind})):[];this.next.show(e?{id:e,title:this.scene.title(e)}:null,n)}follow(e,n){const s=this.work.nextFor(e).find(o=>this.offerSaid(e,o)===n),a=s&&this.work.follow(e,s,this.stood);a&&this.stepPut(a,e,s.also?[s.also.from.node]:[])}stood=(e,n)=>pI(e,this.setting.kit,n);stepPut(e,n,s){this.choose([e.added]),this.reveal([e.added,...e.readers]);const a=o=>this.scene.title(o);this.work.tell(e.readers.length>0?this.phrases.putAfter(a(e.added),a(n),e.readers.map(a)):e.asBefore.length>0?this.phrases.setBeside(a(e.added),a(n),e.asBefore.map(a),s.map(a)):this.phrases.added(a(e.added),[n,...s].map(a)))}offerSaid(e,n){return n.kind==="readout"?this.phrases.next.shown(this.scene.declared(e,n.from,"output")?.label??n.from):n.label}carried(e){const{kit:n}=this.setting,s=this.work.evaluation.get(e.from.node);if(s?.state!=="done"||!(e.from.pin in s.outputs))return null;const a=this.scene.declared(e.from.node,e.from.pin,"output")?.type??"value",o=this.scene.declared(e.to.node,e.to.pin,"input")?.type,i=n.types.get(a);return this.phrases.carries(i?.label??a,i?i.describe(s.outputs[e.from.pin]):"",o&&o!==a?n.types.get(o)?.label??o:void 0)}peek(e,n,s){const a=this.lookAt(e,n);a&&(this.peeked?.peek.close(),this.peeked={id:e,pin:n,peek:xI(this.canvas,a.title,a.html,s)})}lookAt(e,n){const{kit:s}=this.setting,a=this.work.now.nodes.find(c=>c.id===e),o=this.scene.declared(e,n,"output");if(!a||!o)return null;const i=this.work.evaluation.get(e),r=()=>Rl(i,a.kind,this.phrases,i?.state==="blocked"?this.scene.title(i.by):void 0).said,l=i?.state==="done"&&n in i.outputs?jp(i.outputs[n],o.type,s).html:L("p",{},r()||"It has not run yet.").html;return{title:this.phrases.gives(this.scene.title(e),o.label),html:l}}path(e,n,s){const a=document.createElementNS(Lr,"path");return a.setAttribute("d",e),a.setAttribute("class",n),s&&a.style.setProperty("--pin",`var(${s})`),a}applyCamera(){const{x:e,y:n,zoom:s}=this.camera;this.world.style.transform=`translate(${e}px, ${n}px) scale(${s})`,this.canvas.style.setProperty("--wb-x",`${e}px`),this.canvas.style.setProperty("--wb-y",`${n}px`),this.canvas.style.setProperty("--wb-zoom",String(s))}zoomBy(e){const{width:n,height:s}=this.canvas.getBoundingClientRect();this.camera.zoomAt(n/2,s/2,e),this.applyCamera()}fit(){const e=this.canvas.getBoundingClientRect(),n=this.fitting();n&&this.camera.fit(n,e),e.width>0&&e.height>0&&(this.room={width:e.width,height:e.height}),this.applyCamera()}fitting(){const{bounds:e}=zn(this.work.now,this.setting.kit);if(!e)return null;const n=this.zoomGroup.getBoundingClientRect(),s=n.width>0?Math.max(0,this.canvas.getBoundingClientRect().right-n.left):0;return{bounds:e,least:$m,chosen:this.scene.around(this.selection),aside:s}}roomChanged(){const e=this.canvas.getBoundingClientRect();if(e.width<=0||e.height<=0)return;const n=this.room;if(!n)return this.fit();n.width===e.width&&n.height===e.height||(this.room={width:e.width,height:e.height},this.camera.resized(n,this.room,this.fitting()),this.applyCamera())}focusChanged(){const{open:e}=this.focus;e||this.putAway(),this.board.onTheWholeWindow(e),this.drawPluses(),this.buttons.back.hidden=!e,this.buttons.new.hidden=!e,this.buttons.full.hidden=e,this.buttons.browserFull.hidden=!e||!this.focus.browserFullOffered,this.buttons.browserFull.setAttribute("aria-pressed",String(this.focus.browserFull)),this.showSigns()}showSigns(){this.signs.show({told:this.work.notice,guide:this.menuSaid??this.held?.said??null,chosen:this.wireChosenSaid(),fingers:this.touching(),focused:this.focus.open},this.work.tellings)}wireChosenSaid(){return this.chosenWire?this.work.followable(this.chosenWire.from.node)?this.phrases.wireChosen:this.phrases.dialWireChosen:null}pinSaid(e,n,s){return this.phrases.pinOf(this.scene.declared(e,n,s)?.label??n,this.scene.title(e))}write(e,n,s,a){this.preview=null,this.work.write(e,n,s,a)}promote(e,n){const{kit:s}=this.setting,a=this.work.now.nodes.find(l=>l.id===e),i=(a&&s.kinds.get(a.kind))?.inputs.find(l=>l.name===n);if(!a||!i)return;const r=this.work.promote(e,n,Bs(this.scene,{before:{node:e,pin:n},out:"value"},ln(s.kinds.get("dial"))));r!==null&&(this.choose([r]),this.reveal([r,e]),this.work.tell(this.phrases.dialled(i.label||n)))}tidy(){this.edit(oo(this.work.now,this.setting.kit),this.phrases.edit.tidy),this.fit()}remove(){if(this.selection.size>0){this.preview=null;const e=this.scene,n=i=>e.title(i),s=[...this.selection].map(n),{joined:a,dials:o}=this.work.takeOut([...this.selection]);this.work.tell(a.length>0?this.phrases.takenOut(s,a.map(({from:i,readers:r})=>({from:n(i),readers:r.map(n)})),o.map(n)):this.phrases.takenAway(s,o.map(n)))}else if(this.chosenWire){const{to:e}=this.chosenWire;this.chosenWire=null,this.unwire(e)}}unwire(e,n="input"){const s=this.work.now,a=So(s,e,n),o=s.wires.length-a.wires.length;if(o===0)return;const i=this.pinSaid(e.node,e.pin,n);this.edit(a),this.work.tell(n==="input"?this.phrases.unwired(i):this.phrases.unwiredOut(i,o))}duplicate(){if(this.selection.size===0)return;const{blueprint:e,ids:n}=nI(this.work.now,[...this.selection],30);this.choose(n),this.edit(e)}point(e,n){this.lightPointed(e);const s=e?this.work.now.nodes.find(i=>i.id===e):void 0;if(s&&n!==void 0)return this.signs.point(this.phrases.holdsBack(this.scene.title(s.id),this.scene.title(n)));const a=s&&this.setting.kit.kinds.get(s.kind);if(!s||!a)return this.signs.point(null);const o=this.work.now.wires.filter(i=>i.from.node===s.id).map(i=>this.pinSaid(i.to.node,i.to.pin,"input"));this.signs.point(a.role==="dial"?this.phrases.turns(s.title??this.phrases.bench.thisDial,o):this.phrases.comesFrom(s.title??a.title,a.title))}pointHow(e){const n=To(this.work.now,this.setting.kit,e);if(n===null||n===e)return this.point(e);this.lightPointed(n),this.signs.point(this.phrases.worksOut(this.scene.title(e),this.scene.title(n)))}lightPointed(e){for(const[n,s]of this.views)s.element.classList.toggle("pointed",n===e)}bringIn(e){const n=this.scene.around([e]);return n?(this.choose([e]),this.camera.lookAt(n,this.canvas.getBoundingClientRect(),$m),this.applyCamera(),this.canvas.scrollIntoView?.({block:"nearest",behavior:window.matchMedia?.("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}),!0):!1}find(e){this.bringIn(e)&&this.render()}trace(e){const n=To(this.work.now,this.setting.kit,e);if(n===null){this.bringIn(e)&&this.work.tell(this.phrases.nothingWorksOut(this.scene.title(e)));return}this.bringIn(n)&&(this.traced={picture:e,by:n,said:this.phrases.workedOut(this.scene.title(e),n===e?null:this.scene.title(n))},this.work.tell(this.traced.said))}tracing(){const{traced:e}=this,n=e&&this.selection.size===1&&this.selection.has(e.by)&&this.gesture?.kind!=="wire"?Kf(this.blueprint,e.picture):null;return!e||!n||n.size===0?(e&&this.work.stopSaying(e.said),this.traced=null,null):{picture:e.picture,lit:n}}openMenu(e,n,s,a,o){this.closeMenu?.(),this.letGo();const i=this.canvas.getBoundingClientRect(),r=()=>{const f=Eo(this.canvas),p=e??this.camera.toWorld(i.width/2-xe.width/2,f.top+(f.bottom-f.top)/4);return{world:p,where:Vr({left:p.x*this.camera.zoom+this.camera.x,top:p.y*this.camera.zoom+this.camera.y},i.width,f)}};let{world:l,where:c}=r();c.cramped&&i.height>0&&(this.canvas.scrollIntoView?.({block:"nearest",behavior:"instant"}),{world:l,where:c}=r(),c.cramped&&this.closePanel()&&({world:l,where:c}=r()));let h=!1;const[d]=o?[o.node]:!n&&this.selection.size===1?[...this.selection]:[],u=d!==void 0&&(o!==void 0||this.work.followable(d))?d:void 0,m=this.touching()?"fingers":"hand";this.menuSaid=u?this.phrases.choosingAfter[m](this.scene.title(u)):n?this.phrases.choosingNext[m]:this.phrases.choosing[m],this.showSigns(),this.closeMenu=kp(this.canvas,this.offeredKit(),{left:c.left,top:c.top,...i.height>0&&{height:c.height},side:c.side},n,f=>{h=!0;const p=this.add(f,l,{end:s,after:u,output:o?.pin,about:d});((f.kind.role==="note"?this.canvas.querySelector(`.wb-node[data-node="${p}"] textarea`):null)??this.canvas).focus({preventScroll:!0})},f=>{this.closeMenu=null,this.menuSaid=null,!h&&a?(this.unwire(a.to),this.saidBy=f??null):h||(this.preview=null),this.render()},f=>this.seenIn(f.name),this.phrases,()=>this.setting.told?.("search-none"))}offeredKit(){const{kit:e}=this.setting;return{kinds:new Map([...e.kinds].filter(([,n])=>this.work.offers(n))),types:e.types}}seenIn(e){if(!this.seen){this.seen=new Map;for(const n of this.setting.examples)for(const s of new Set(qn(n.text,this.setting.kit).blueprint.nodes.map(a=>a.kind)))this.seen.set(s,[...this.seen.get(s)??[],n.title])}return this.seen.get(e)??[]}add(e,n,{end:s,after:a,output:o,about:i}={}){if(a!==void 0){const p=this.work.putAfter(a,e.kind.name,this.stood,o);if(p)return this.stepPut(p,a,[]),p.added}const r=this.work.now,l=sn(r,e.kind.name),c=e.kind.role==="note"&&!s?i:void 0,h=s&&e.pin?s.side==="output"?{after:[s],into:e.pin,at:n}:{before:s,out:e.pin,at:n}:c!==void 0?{below:c,at:n}:{at:n},d={id:l,kind:e.kind.name,...Bs(this.scene,h,ln(e.kind)),values:{}};let u=Co(r,d,c);s&&e.pin&&(u=yt(u,s.side==="output"?{from:{node:s.node,pin:s.pin},to:{node:l,pin:e.pin}}:{from:{node:l,pin:e.pin},to:{node:s.node,pin:s.pin}}));const m=s&&e.pin?s:void 0,f=this.phrases.added(e.kind.title,m?.side==="output"?[this.scene.title(m.node)]:[],m?.side==="input"?this.pinSaid(m.node,m.pin,"input"):void 0);return this.choose([l]),this.edit(u),this.reveal([l]),this.work.tell(f),l}reveal(e){const n=this.scene.around(e);n&&(this.camera.reveal(n,this.canvas.getBoundingClientRect()),this.applyCamera())}toggleText(){this.togglePanel("text",e=>xp(this.element,{text:this.work.text(),draft:this.work.draft,kit:this.setting.kit,chosen:[...this.selection]},{applied:n=>{this.preview=null;const s=this.work.rewrite(n,(a,o)=>yI(a,this.setting.kit,o,this.stood));s.length===this.work.now.nodes.length?this.fit():this.reveal(s)},kept:n=>this.work.keep(n)},e,this.phrases)),this.panels.kind==="text"&&this.setting.told?.("text")}togglePanel(e,n){const s=this.buttons[e];this.panels.toggle(e,n,a=>s.setAttribute("aria-expanded",String(a)))}async share(){const e=this.work.link();try{await this.setting.copy(e),this.work.tell(this.phrases.linkCopied)}catch{this.work.tell(e)}}toggleExamples(){const{work:e}=this;this.togglePanel("examples",n=>sp(this.element,e.examples,e.example,s=>this.open(s),n,s=>e.mine(s),{isYours:s=>e.isYours(s),rename:(s,a)=>this.rename(s,a),throwAway:s=>this.throwAway(s)}))}toggleNew(){const e=this.work.sources().map(n=>({kind:n.name,title:n.title,summary:n.summary,shelf:n.shelf}));this.togglePanel("new",n=>op(this.element,e,s=>this.begin(s),n))}begin(e){this.forgetHand(),this.work.begin(e),this.tellAbout(),this.focus.relabel(),this.choose(this.work.now.nodes.map(n=>n.id)),this.fit(),this.render()}pictured(e){this.fit(),this.focus.open&&this.board.reveal(e)}rename(e,n){this.work.rename(e,n),this.tellAbout(),this.focus.relabel()}throwAway(e){const n=e===this.work.example;n&&this.forgetHand(),this.work.throwAway(e),this.tellAbout(),n&&(this.focus.relabel(),this.fit())}toggleHelp(){this.togglePanel("help",e=>ap(this.element,{label:"How to use it",lines:this.phrases.help},e))}touching(){return window.matchMedia?.("(pointer: coarse)").matches??!1}listen(){const e=this.canvas;e.addEventListener("pointerdown",n=>{this.pressedOn=n.target,this.pressedByFinger=n.pointerType==="touch",this.pressed(n)}),e.addEventListener("pointermove",n=>this.moved(n)),e.addEventListener("pointerup",n=>this.released(n)),e.addEventListener("pointercancel",n=>{this.pinches.delete(n.pointerId),this.dropGesture(),this.render()}),e.addEventListener("dblclick",n=>{const s=n.target===e,a=s?this.pressedOn??e:n.target,o=a instanceof Element?a:null;if(o?.closest(Im))return;if(o?.closest(".wb-title")&&!this.pressedByFinger){s&&this.views.get(o.closest(".wb-node")?.dataset.node??"")?.rename();return}n.stopPropagation();const i=e.getBoundingClientRect();this.camera.zoomAt(n.clientX-i.left,n.clientY-i.top,Fr),this.applyCamera()},{capture:!0}),this.element.addEventListener("wheel",n=>{n.timeStamp-this.wheeling.at>OI&&(this.wheeling.onCanvas=e.contains(n.target)),this.wheeling.at=n.timeStamp},{capture:!0,passive:!0}),e.addEventListener("wheel",n=>{if(n.target.closest(".wb-menu")||!this.wheeling.onCanvas)return;const s=e.getBoundingClientRect();if(n.ctrlKey||n.metaKey)n.preventDefault(),this.camera.zoomAt(n.clientX-s.left,n.clientY-s.top,Math.exp(-n.deltaY/300));else if(this.focus.open)n.preventDefault(),this.camera.panBy(-n.deltaX,-n.deltaY);else return;this.applyCamera()},{passive:!1}),e.addEventListener("pointerover",n=>{this.gesture||this.hovered(n.target,n.pointerType!=="touch")}),e.addEventListener("pointerleave",()=>{this.pointAtWire(null),this.gesture||this.signs.point(null)}),e.addEventListener("scroll",()=>{this.camera.panBy(-e.scrollLeft,-e.scrollTop),e.scrollLeft=0,e.scrollTop=0,this.applyCamera()}),this.element.addEventListener("keydown",n=>this.keyed(n))}pointOf(e){const n=this.canvas.getBoundingClientRect();return this.camera.toWorld(e.clientX-n.left,e.clientY-n.top)}pressed(e){const n=e.target,s=this.held?n.closest(".wb-node"):null;if(!s&&n.closest(Im)||e.pointerType==="touch"&&!this.focus.open)return;if(e.pointerType==="touch"&&(this.pinches.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.pinches.size===2)){this.gesture=null,this.preview=null;return}if(e.button!==0)return;this.closeMenu?.();const a=this.pointOf(e);if(this.held){const c=s?null:Xa(this.scene,a,this.reachOf(e),h=>this.dotDrawn(h));this.gesture={kind:"aim",x:e.clientX,y:e.clientY,from:{x:this.camera.x,y:this.camera.y},moved:!1,on:s?.dataset.node??c?.node??null},this.canvas.setPointerCapture?.(e.pointerId),this.canvas.focus({preventScroll:!0});return}this.work.notice&&e!==this.saidBy&&this.work.tell("");const o=e.pointerType==="touch"?Xa(this.scene,a,Cm/this.camera.zoom,c=>c.side==="output"):null,i=n.closest(".wb-pin"),r=n.closest(".wb-node"),l=n.closest(".wb-wire-hit");if(this.chosenWire=null,o)this.grabPin(e,o,a);else if(i&&r?.dataset.node)this.grabPin(e,{node:r.dataset.node,pin:i.dataset.pin??"",side:i.dataset.side==="input"?"input":"output"},a);else if(r?.dataset.node){const c=r.dataset.node;e.shiftKey&&this.selection.has(c)?this.selection.delete(c):e.shiftKey?this.selection.add(c):this.selection.has(c)||(this.selection=new Set([c])),this.gesture={kind:"move",ids:[...this.selection],from:a,before:this.work.now,moved:!1}}else if(l?.dataset.to){const[c="",h=""]=l.dataset.to.split("\0");this.chosenWire=this.work.now.wires.find(d=>d.to.node===c&&d.to.pin===h)??null,this.selection.clear()}else e.shiftKey?this.gesture={kind:"marquee",from:a,at:a,base:new Set(this.selection)}:this.gesture={kind:"pan",x:e.clientX,y:e.clientY,from:{x:this.camera.x,y:this.camera.y},moved:!1};this.canvas.setPointerCapture?.(e.pointerId),this.canvas.focus({preventScroll:!0}),this.render()}grabPin(e,n,s){const a=this.work.now,o=l=>this.scene.declared(l.node,l.pin,l.side)?.type??"value";if(e.altKey){this.unwire({node:n.node,pin:n.pin},n.side);return}const i=n.side==="input"?a.wires.find(l=>l.to.node===n.node&&l.to.pin===n.pin):void 0,r={pressed:n,x:e.clientX,y:e.clientY,moved:!1};if(i){const l={node:i.from.node,pin:i.from.pin,side:"output"};this.preview=So(a,i.to,"input"),this.gesture={kind:"wire",end:l,type:o(l),at:s,detached:i,before:a,...r}}else this.gesture={kind:"wire",end:n,type:o(n),at:s,detached:null,before:a,...r};this.markFits(this.gesture.end)}markFits(e){const{kit:n}=this.setting,s=this.blueprint;this.canvas.classList.add("wiring");for(const[a,o]of this.views)for(const i of o.element.querySelectorAll(".wb-pin")){const r=i.dataset.pin??"",l=i.dataset.side,c=e.side==="output"&&l==="input"?{from:{node:e.node,pin:e.pin},to:{node:a,pin:r}}:e.side==="input"&&l==="output"?{from:{node:a,pin:r},to:{node:e.node,pin:e.pin}}:null;i.classList.toggle("fits",c!==null&&Ys(s,n,c)===null),i.classList.toggle("held",a===e.node&&r===e.pin&&l===e.side)}}clearFits(){this.canvas.classList.remove("wiring");for(const e of this.canvas.querySelectorAll(".wb-pin.fits, .wb-pin.held"))e.classList.remove("fits","held")}moved(e){if(this.pinches.has(e.pointerId)){const a=[...this.pinches.values()];this.pinches.set(e.pointerId,{x:e.clientX,y:e.clientY});const o=[...this.pinches.values()],[i,r,l,c]=[a[0],a[1],o[0],o[1]];if(a.length===2&&i&&r&&l&&c){const h=this.canvas.getBoundingClientRect(),d=u=>({x:u.x-h.left,y:u.y-h.top});this.camera.pinch([d(i),d(r)],[d(l),d(c)]),this.applyCamera();return}}const n=this.gesture;if(!n)return;const s=this.pointOf(e);if(n.kind==="pan"||n.kind==="aim")n.moved||=Math.hypot(e.clientX-n.x,e.clientY-n.y)>(n.kind==="aim"?this.stillOf(e):3),this.camera.moveTo(n.from.x+e.clientX-n.x,n.from.y+e.clientY-n.y),this.applyCamera();else if(n.kind==="move"){const[a,o]=[Math.round(s.x-n.from.x),Math.round(s.y-n.from.y)];n.moved||=Math.abs(a)+Math.abs(o)>2,n.moved&&(this.preview=xm(n.before,n.ids,a,o),this.render())}else if(n.kind==="wire"){n.at=s,n.moved||=Math.hypot(e.clientX-n.x,e.clientY-n.y)>this.stillOf(e);const a=Xa(this.scene,s,this.reachOf(e)),o=a&&this.wireBetween(n.end,a),i=o&&Em(this.blueprint,this.setting.kit,o,this.phrases);this.signs.point(o?i?this.phrases.notHere(i):this.phrases.letGoInto(this.pinSaid(o.to.node,o.to.pin,"input")):this.phrases.letGo),this.drawWires()}else{n.at=s;const[a,o]=[Math.min(n.from.x,s.x),Math.min(n.from.y,s.y)],[i,r]=[Math.max(n.from.x,s.x),Math.max(n.from.y,s.y)];this.selection=new Set([...n.base,...this.scene.within({x:a,y:o,width:i-a,height:r-o})]),Object.assign(this.marquee.style,{left:`${a*this.camera.zoom+this.camera.x}px`,top:`${o*this.camera.zoom+this.camera.y}px`,width:`${(i-a)*this.camera.zoom}px`,height:`${(r-o)*this.camera.zoom}px`}),this.marquee.hidden=!1,this.render()}}wireBetween(e,n){if(e.side===n.side)return null;const[s,a]=e.side==="output"?[e,n]:[n,e];return{from:{node:s.node,pin:s.pin},to:{node:a.node,pin:a.pin}}}released(e){this.pinches.delete(e.pointerId);const n=this.gesture;if(this.gesture=null,this.marquee.hidden=!0,this.held||this.clearFits(),!n)return;const s=n.kind!=="pan"&&n.kind!=="move"&&n.kind!=="marquee"&&!n.moved&&Math.hypot(e.clientX-n.x,e.clientY-n.y)<=this.stillOf(e);if(n.kind==="aim")s?n.on===null||n.on===this.held?.from.node?this.letGo():this.land(n.on):this.render();else if(n.kind==="wire"&&s)this.preview=null,n.pressed.side==="output"?this.hold(n.pressed):this.render();else if(n.kind==="pan"&&!n.moved)this.selection.clear(),this.render();else if(n.kind==="move"&&n.moved)this.edit(xm(n.before,n.ids,Math.round(this.pointOf(e).x-n.from.x),Math.round(this.pointOf(e).y-n.from.y)));else if(n.kind==="wire"){this.signs.point(null);const a=this.pointOf(e),o=Xa(this.scene,a,this.reachOf(e)),i=o&&this.wireBetween(n.end,o);if(i){const r=Em(this.blueprint,this.setting.kit,i,this.phrases);r?(this.preview=null,this.work.tell(this.phrases.notWired(r))):(this.edit(yt(this.blueprint,i)),this.work.tell(this.phrases.wired(this.pinSaid(i.from.node,i.from.pin,"output"),this.pinSaid(i.to.node,i.to.pin,"input"))))}else o&&o.node===n.end.node&&o.pin===n.end.pin?(this.preview=null,this.render()):this.openMenu(a,{type:n.type,side:n.end.side},n.end,n.detached)}else this.render()}dotDrawn(e){const n=this.blueprint.nodes.find(s=>s.id===e.node);return e.side==="output"||this.setting.kit.kinds.get(n?.kind??"")?.role!=="dial"}stillOf(e){return e.pointerType==="touch"?Nm.finger:Nm.hand}reachOf(e){return e.pointerType==="touch"?Math.max(jm,Cm/this.camera.zoom):jm}hold(e,n=!1){const s=this.outputSaid(e),a=this.touching()?"fingers":"hand";this.held={from:e,said:n?this.phrases.holdingOn[a](this.scene.title(e.node),s):this.phrases.holding[a](s)},this.canvas.classList.add("holding"),document.addEventListener("pointerdown",this.pressedAway,!0),this.render()}pressedAway=e=>{const n=e.target;!this.canvas.contains(n)&&!this.zoomGroup.contains(n)&&this.letGo()};letGo(){this.held&&(this.held=null,this.canvas.classList.remove("holding"),document.removeEventListener("pointerdown",this.pressedAway,!0),this.closeMenu?.(),this.clearFits(),this.render())}land(e){const{held:n}=this;if(!n)return;const s=rI(this.work.now,this.setting.kit,n.from,e,this.phrases);if(s.kind==="which")return this.askWhich(e,n.from,s.wires);if(this.letGo(),s.kind==="refused")return this.work.tell(this.phrases.notWired(s.why));if(s.kind==="there")return this.work.tell(this.phrases.readsAlready(this.scene.title(e),this.intoSaid(s.wire),this.outputSaid(n.from)));this.reads(s.wire)}askWhich(e,n,s){const a=this.scene.title(e),o=this.scene.around([e]),i=this.canvas.getBoundingClientRect(),r=Eo(this.canvas),l=s.map(u=>{const m=this.work.now.wires.find(f=>f.to.node===u.to.node&&f.to.pin===u.to.pin);return{label:this.intoSaid(u),...m&&{said:this.phrases.which.inPlaceOf(this.outputSaid(m.from))}}}),c=(o?.x??0)*this.camera.zoom+this.camera.x,h=((o?.y??0)+xe.header)*this.camera.zoom+this.camera.y,d={left:Math.max(4,Math.min(c,i.width-Pr.width-4)),top:Math.max(r.top+4,Math.min(h,r.bottom-Pr.head-l.length*Pr.row))};this.menuSaid=this.phrases.which[this.touching()?"fingers":"hand"](a),this.closeMenu=SI(this.canvas,d,this.phrases.which.asked(a,this.outputSaid(n)),l,u=>{const m=s[u];m&&this.reads(m)},()=>{this.closeMenu=null,this.menuSaid=null,this.letGo()}),this.showSigns()}reads(e){const n=this.outputSaid(e.from);this.edit(yt(this.work.now,e)),this.work.tell(this.phrases.readsNow(this.scene.title(e.to.node),this.intoSaid(e),n));const s=this.passedOn(e);s&&this.hold(s,!0)}passedOn(e){const n=this.work.now.nodes.find(i=>i.id===e.to.node),s=n&&this.setting.kit.kinds.get(n.kind),a=s?.inputs.find(i=>i.name===e.to.pin)?.type;if(!s||s.role!=="step"||s.inputs.filter(i=>i.type===a).length!==1)return null;const o=s.outputs.find(i=>i.type===a&&!this.scene.wiredOutOf(e.to.node).has(i.name));return o?{node:e.to.node,pin:o.name}:null}outputSaid(e){return(this.scene.nodes.find(s=>s.id===e.node)?.shape.outputs.size??0)>1?this.pinSaid(e.node,e.pin,"output"):this.scene.title(e.node)}intoSaid(e){return this.scene.declared(e.to.node,e.to.pin,"input")?.label??e.to.pin}keyed(e){const n=Sp(e,this.keyedOn(e.target));if(n!==null){if(n==="let-go"){!e.defaultPrevented&&this.dismiss()&&e.preventDefault();return}this.gesture&&(this.dropGesture(),this.render()),n!=="fit"&&this.letGo(),e.preventDefault(),this.keyDoes[n]()}}keyedOn(e){const n=e instanceof Element?e:null,s=a=>{const o=n?.closest(a);return o!=null&&o!==this.element&&this.element.contains(o)};return s("[role=dialog]")?"panel":s("textarea, select, [contenteditable], input:not([type=checkbox]):not([type=radio]):not([type=range])")?"field":s("button, a[href], input")?"control":"canvas"}choose(e){this.selection=new Set(e),this.chosenWire=null}inputSaid(e,n,s){const a=e?.closest(".wb-row.wb-in")?.querySelector(".wb-pin")?.dataset.pin,o=a?this.work.editorsOf(s).get(a)?.hint:void 0;return a&&o?this.phrases.canBe(this.scene.declared(n,a,"input")?.label??a,o):null}hovered(e,n){const s=e,a=s?.closest(".wb-plus");if(a)return clearTimeout(this.pointedLeft),this.signs.point(a.title);const o=s?.closest(".wb-wire-hit")?.dataset.to;if(o){const[g="",w=""]=o.split("\0"),b=this.work.now.wires.find(v=>v.to.node===g&&v.to.pin===w);return n&&this.pointAtWire(b??null),this.signs.point(b?this.carried(b):null)}this.pointAtWire(null);const i=s?.closest(".wb-pin"),r=s?.closest(".wb-node")?.dataset.node,l=r?this.work.now.nodes.find(g=>g.id===r):void 0,c=l&&this.setting.kit.kinds.get(l.kind);if(!r||!c)return this.signs.point(null);if(!i)return this.signs.point(this.inputSaid(s,r,l)??this.phrases.node(c.title,c.summary));const h=i.dataset.pin??"",d=this.work.evaluation.get(r),u=i.dataset.side==="output"?"output":"input",m=this.scene.declared(r,h,u),f=m&&this.setting.kit.types.get(m.type),p=d?.state==="done"?u==="output"?d.outputs[h]:d.inputs[h]:void 0;this.signs.point(this.phrases.pin({name:m?.label??h,type:f?.label??"a value",side:u,...p!==void 0&&f&&{flowing:f.describe(p)},...m?.hint&&{hint:m.hint}}))}}let NI;function jI(t,e){if(typeof IntersectionObserver!="function")return e(),()=>{};const n=new IntersectionObserver(s=>{s.some(a=>a.isIntersecting)&&(n.disconnect(),e())},{rootMargin:"400px"});return n.observe(t),()=>n.disconnect()}function LI(t){for(let e=t.previousElementSibling;e;e=e.previousElementSibling)if(/^H[1-4]$/.test(e.tagName))return e.textContent;return null}function PI(t){try{const e=JSON.parse(t??"null");return typeof e?.typed=="string"&&typeof e?.over=="string"?{typed:e.typed,over:e.over}:null}catch{return null}}function FI(t){try{const e=JSON.parse(t??"[]"),n=s=>["title","slug","about","text"].every(a=>typeof s?.[a]=="string");return Array.isArray(e)?e.filter(n):[]}catch{return[]}}const BI=t=>fetch(t).then(e=>e.ok?e.text():Promise.reject(new Error(`${t}: ${e.status}`)));function RI(t,e=()=>!1,n=()=>{},s=()=>{},a={}){const o=a.told??(()=>{}),i=r=>{const l=s();return new CI(l?.plainTitles?{...r,kit:ZO(r.kit)}:r,l)};return r=>{const l=n(),c=NI??=new eI(BI),h=[...document.querySelectorAll('.app[data-app="blueprint"]')];r.id||=`blueprint-${h.indexOf(r)+1}`;const d=h.map((W,se)=>KO(W.dataset.source??"").map(E=>E.title?E:{...E,title:LI(W)??`Blueprint ${se+1}`})),u=d[h.indexOf(r)]??[],m=new tI(()=>window.localStorage),f=`yours:${window.location.pathname}#${r.id}`,p=new Map;let g=null;const w=()=>g?[...g]:FI(m.get(f)).map(W=>{const se=p.get(W.slug);return!se||se.text!==W.text||se.about!==W.about?(p.set(W.slug,W),W):(se.title=W.title,se)}),b=W=>u.includes(W)?W.slug:w().includes(W)?`${r.id}-${W.slug}`:"",v=()=>[...u,...w()].find(W=>b(W)!==""&&`#${b(W)}`===decodeURIComponent(window.location.hash)),k=v(),x=new URLSearchParams(window.location.search),T=window.location.hash===`#${r.id}`||k?x.get("blueprint"):null,$=T?QO(T):null,M=$&&!k?x.get("name"):null,I=new Set(d.flat()),j=W=>`${window.location.pathname}#${I.has(W)?VO(W.text):`${r.id}:${W.slug}`}`,N=r.querySelector(".bp-board")?.innerHTML;let C=k??d.flat()[0],B=$&&!M?{example:C,text:$}:null;const G=(W,se)=>({kit:t,files:c,examples:d.flat(),start:W,...N&&{stillBoard:N},own:{get:E=>m.get(j(E)),set:(E,F)=>{B?.example===E&&(B=null),F===null?m.forget(j(E)):m.set(j(E),F)}},yours:{get:w,set:E=>{for(const U of E)p.set(U.slug,U);const F=E.length>0?JSON.stringify(E):null;F!==null?m.set(f,F):m.forget(f),g=m.get(f)===F?null:[...E]}},drafts:{get:E=>PI(m.get(`draft:${j(E)}`)),set:(E,F)=>F===null?m.forget(`draft:${j(E)}`):m.set(`draft:${j(E)}`,JSON.stringify(F))},opened:E=>{C=E;const F=b(E);F&&window.history.replaceState(window.history.state,"",`${window.location.pathname}#${F}`)},linkTo:(E,F)=>`${window.location.origin}${window.location.pathname}?blueprint=${XO(F)}${w().includes(E)?`&name=${encodeURIComponent(E.title)}`:""}#${u.includes(E)&&E.slug||r.id}`,copy:E=>navigator.clipboard.writeText(E),isOn:e,told:o,...se&&{instead:se}});let S=l?.flag,P,q=()=>{};const H=u.filter(W=>W.slug).map(W=>y("span",{id:W.slug,class:"wb-anchor"})),D=W=>{P=W,r.replaceChildren(...H,W.element),W.placed(),q=jI(r,()=>{o(`woke-${S??"canvas"}`),W.wake()})},Z=()=>{if(S===void 0)return;a.choose?.(S,!1),o("canvas"),S=void 0;const W=r.contains(document.activeElement);q(),P.stop(),D(i(G({...C&&{example:C},...B&&B.example===C&&{text:B.text}}))),W&&P.element.querySelector(".wb-canvas")?.focus({preventScroll:!0})};D((l?.make??i)(G({...k&&{example:k},...$&&{text:$},...M&&{name:M}},l&&Z))),(k||M)&&(k&&u.includes(k)?document.getElementById(k.slug):r)?.scrollIntoView?.();const ae=()=>{const W=v();W&&P.open(W)};window.addEventListener("hashchange",ae);const z=W=>{const se=W.detail?.text;typeof se=="string"&&P.ask(se)};return r.addEventListener(rn,z),()=>{r.removeEventListener(rn,z),window.removeEventListener("hashchange",ae),q(),P.stop()}}}function DI(t,e,n={}){return{...DO(t),blueprint:RI(_g(t),e,()=>WO(t,e),()=>YO(t,e),n)}}function Jg(t){const n=t.trim().replace(/^[a-z]+:\/\/[^/]+/i,"").replace(/[?#].*$/,"").replace(/(?:^|\/)(?:README\.md|index\.html)$/,"").split("/").filter(s=>s!==""&&s!==".");return n.length===0?"/":`/${n.join("/")}/`}const WI={name:"read",description:"The words of one page of this site, as the markdown it is written in, and the pages under it. Nothing on the reader's screen moves.",inputSchema:{type:"object",properties:{path:{type:"string",description:"the page's address, e.g. /projects/rocket/ — or its whole URL"}},required:["path"],additionalProperties:!1},readOnly:!0,shows:!1,answer(t,{site:e}){const n=String(t.path??""),s=e.at(Jg(n));if(!s)return{refused:`no page at ${n}: search finds pages by what they say`};const a=e.childrenOf(s.route).map(({route:o,title:i,summary:r})=>({path:o,title:i,summary:r}));return{summary:s.summary?`${s.title}: ${s.summary}`:s.title,data:{title:s.title,summary:s.summary,markdown:s.body,pages:a},route:s.route}}},HI=20,qI=3,Lm=5,Pm=(t,e)=>e.every(n=>t.toLowerCase().includes(n));function zI(t){const e=t.slice(0,Lm).join(", ");return t.length>Lm?`${e}…`:`${e}.`}const GI={name:"search",description:"The pages of this site that say every word of a query, the ones named for it first, each with its title, summary and the lines that say it. Nothing on the reader's screen moves.",inputSchema:{type:"object",properties:{query:{type:"string",description:"the words to look for; case does not matter"},under:{type:"string",description:"only the pages under this address, e.g. /projects/"}},required:["query"],additionalProperties:!1},readOnly:!0,shows:!1,answer(t,{site:e}){const n=String(t.query??"").trim();if(!n)return{refused:"query: say what to look for"};const s=n.toLowerCase().split(/\s+/),a=Jg(String(t.under??"/")),o=e.pages.filter(u=>u.route.startsWith(a)),i=o.filter(u=>Pm(`${u.route} ${u.title}`,s)),r=o.filter(u=>!i.includes(u)&&Pm(`${u.summary}
${u.body}`,s)),l=[...i,...r],c=u=>u.body.split(`
`).map(jt).filter(m=>s.some(f=>m.toLowerCase().includes(f))).slice(0,qI),h=l.slice(0,HI).map(u=>({path:u.route,title:u.title,summary:u.summary,lines:c(u)}));return{summary:l.length===0?`No page says "${n}".`:`${l.length} ${l.length===1?"page says":"pages say"} "${n}": ${zI(l.map(u=>u.title))}`,data:{pages:h}}}},_I=[WI,GI],UI=[{file:"book/index.md",markdown:`---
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
  join with another source standing apart. A click puts it in after the
  node, wired and written, and offers what could come after that. A step
  that changes nothing yet, as keeping some of the years does until you
  choose them, goes into the chain: whatever read the node reads it now, a
  column further on, so that the picture and the figure after it change
  together when you choose; one Undo takes the step out again, with every
  wire it took over. One that would change an answer at once, as the ten
  with the most or the season taken out would, and a picture or a figure
  of it, stand beside the node instead, where they change nothing that was
  there. A node on the way to no picture is drawn dashed, and its foot says
  it changes no answer: nothing done to it changes one until it is wired
  on the way to one.
- **＋ on a wire** puts a node in on it, after what the wire carries. It
  stands halfway along every wire out of the node chosen, along a wire
  chosen, and along one under the pointer, for a moment after it leaves,
  though on none out of a dial, which you wire by hand into what it turns;
  on a phone it stands only once Work on it has given the blueprint the
  whole window, as big as a fingertip. Its menu offers only what takes what
  the wire carries. A step that changes nothing yet, a filter keeping every
  row, goes into the chain, and whatever read what the wire carries reads
  it, the picture and the figure alike, so that they change together when
  you choose; anything else stands beside, wired from the same place, and
  the line along the top says that nothing reads it yet.
- **Press an output's name** to look at what it gives: a table's first rows,
  and what its columns are, as they are now while it is open, a dial played
  or a file come. A wire says what it carries when pointed at.
- **Drag from a pin** to wire it. Let go on another pin to join them, or in
  empty space to choose what comes next, from what fits: it stands where the
  wire was let go, though never to the left of what feeds it nor to the right
  of what it feeds, and on no other node.
- **Press an output's pin, then a node**, or tap them, to wire them without
  dragging: the pin is held while the nodes that can read it are lit, and
  the wire goes into the input of the node pressed that takes it, or, where
  more than one does, the ones that do are offered there by name. A step
  handed what it gives on, with nothing reading it yet, is held next, so a
  Keep rows standing on its own goes between two steps with three presses.
  A press elsewhere, or Escape, lets go, and one beside a pin of a node is
  a press on that node. Under fingers an output's pin is taken by a tap a
  fingertip from it.
- **＋ Node**, or the space bar, adds any node. Type what it is called, or
  what it does in your own words: filter finds Keep rows, chart the
  pictures, average Group. With a node chosen, either puts what you choose
  in after it, as what comes next is, where what it takes first is what
  that node gives: a filter after a table, a figure after a number. After a
  picture, which gives nothing, or a dial, which you wire by hand into what
  it is to turn, what you choose stands on its own.
- **Drag a node by its title** to move it, and the canvas to move about;
  **Ctrl and the wheel** zoom, as **+** and **−** do at the foot of the
  canvas, and a **double-click**, or two taps, comes nearer where it lands.
  **Fit**, under them, looks from no further than titles can be
  read, in the page as on the whole window, at a big blueprint from where
  its data comes in, the rest dragged into view, so that a browser zoomed
  in draws it bigger. Shift and a drag choose several. **Delete**
  takes what is chosen out and joins again the chain it stood in: whatever
  read a filter reads what fed it, so the picture after it is drawn as it
  was before the filter, and the line along the top says which reads what.
  What stood in no chain, a source or a picture, goes with its wires; what
  read a join is left with nothing, rather than one of the two tables it
  joined. A dial that turned nothing else goes with it, rather than stand
  on the board turning nothing. Ctrl+Z brings it all back.
- **Undo**, or Ctrl+Z, takes back the last thing done, never something
  that changed nothing, and says what: pointed at, it names it — *Undo:
  Station set to Barcelona - Observatori Fabra* — and the line along the
  top says what it took back. A year typed into a field is one thing, taken
  back whole, even with the keyboard still in the field; in a box of
  several lines, the table of Your own, each line typed is one, and each
  paste. **Redo**, or Ctrl+Shift+Z, does it again, and is named the same
  way. Under the dials, the board says what the last thing done did, until
  the next: each number it changed, as it is now and as it was before the
  dial began to turn, then the pictures it drew again; **↶ Undo** beside it
  takes it back, and Redo, there in its place, does it again. Until then a
  tag that says changed marks each node and each picture whose answer it
  changed, and a number it changed says under it what it was.
- **◉**, beside a value, puts it on the board as a dial; **▶** on a dial
  with a range plays it to its end, stopping wherever you set the dial
  otherwise meanwhile, and waits while neither the board nor the canvas is
  on screen. **How is this worked out?**, under every picture on the board, chooses the node that
  works it out — the trend, for the change each decade, not the number that
  shows it — brings it into the middle of the canvas, near enough to read,
  and lights what the picture stands on, back to where its data comes in,
  while the rest stands back, for as long as that node is the one chosen.
  A picture
  that cannot be painted anew keeps the last one, greyed, under why:
  fetching its data, while a station's file is on its way, or which step
  before it cannot run, and why, with a button that finds that step.
- **Caption**, the last input of every picture, takes words of your own:
  they are said under the picture on the board, as you wrote them, before
  what the picture says of itself, and kept with everything else you write
  on the blueprint. A **note**, added as any node is — type note, text or
  comment — holds words of several lines, with no wire: they stand on the
  canvas where you put it, and on the board among the pictures, where the
  blueprint has it. With a picture chosen, the space bar and ＋ Node put a
  note under it, and on the board right after it, and what you type goes
  into it at once.
- **The line along the top of the canvas** says what was just done, or why
  it could not be — a node added, a wire refused, a filter set to keep
  every row when it is given another column, or a test its value keeps no
  row under, and what it asked before — until you do the next thing, and,
  on its right, what is under the pointer, down to where a filter's numbers
  run. It stays at the top of the window while any of the canvas is on
  screen.
- **Examples** opens any of the twenty below; **Text** shows the blueprint
  as text, every node named, to read, to copy, or to write by hand, opened
  at the line of the node chosen. Each closes as it opened, or with Escape;
  what you typed into the text is kept in this browser, not applied, and
  shown there again, even after another page, until **Apply** writes it or
  **Throw away** lets it go. Apply writes nothing while a line cannot be
  read, and says which; it leaves every node where it stood, called what it
  was, and puts one you wrote anew beside what feeds it; one you wrote into
  a chain, between a node and what read it, gets a column of its own, what
  follows it moved a column further on.
- **Full screen** gives the editor the whole window, and the tab its name:
  the canvas as wide as the window and as tall as it leaves room for, and
  the board under it. On a phone,
  where a finger on a canvas in the page scrolls the page, **Work on it**
  does, over the canvas. There, **New** begins a blueprint of your own: it
  asks where its data comes from, and opens with a picture of it; this
  browser keeps it, and **Examples** lists it among yours, to rename or to
  throw away. **← Back to the page**, Escape or
  the browser's Back gives the page back, where you were: Escape lets go of
  one thing at a time first — a menu or a panel, a drag or a pin held, what
  is chosen.
  Where the browser can, **⤢** hides its own frame too, and Escape gives
  that back before the whole window, or first of all in a browser that
  keeps Escape to itself.

Everything runs here, in your browser, on the files this site serves, and
your changes to each example are kept in this browser until you reset them:
beside **Reset** it says whose the one open is, *the page's own*, *yours*,
or *from a link*, as a link carried it until you change it, and in
**Examples** ● marks each you changed. Open another and come back,
and Undo still takes them back one by one, for as long as you stay on the
page.
**Link** copies a link that opens a blueprint as you left it; one to a
blueprint of your own carries its name, and whoever opens it finds it
among theirs, under that name.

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
A trend gives the straight line it fits as well as how much it changes:
wired into the fitted line of bars or lines of the same two columns, as in
the first example, it is drawn over them where it was fitted, with the
change it makes each decade beside it — over bars, while they stand in
order of the years, none missing between them, since over any others it
would not be straight; and a number handed one of its
figures says it with its sign, what it is for and which way it goes: more
each decade, or less. A dial of the board says under it what the value
chosen is, where its name does not: what a kind of day counts, at the
threshold its node counts by; and offers
every station at once only where what it turns is not drawn as bars or a
single line, which would stand every station's years on one another. Under
a picture, the board names the few rows a step before it left out of what
it shows, and which step: the years not measured whole, under the change
each decade of the first example.

\`\`\`::blueprint
## Nights that do not cool
# The simplest: one source, one picture, one statistic. The days of a kind at a weather station, year by year, a bar a year — faint where the year was not measured whole, or is still running — and the straight line fitted through the whole years, drawn over the bars, with the change it makes each decade. Turn the station and the kind on the board.
station = dial "Station" value: WU
kind = dial "Kind of day" value: torrid-nights
days = weather-days station: station kind: kind
bars "Days a year" table: days x: year y: days faded: whole line: trend.line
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
lines "The season's mean night, year by year" table: years x: year y: tn line: trend.line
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
lines "Barcelona's mean temperature, year by year" table: kept x: year y: mean line: trend.line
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
lines "The season's mean, year by year" table: years x: year y: mean line: trend.line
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
lines "Barcelona's rain, year by year" table: kept x: year y: rain line: trend.line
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
lines "The sea's mean, year by year" table: whole x: year y: sst line: trend.line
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
`}],Fm="---";function YI(t){return(/^"(.*)"$/.exec(t)??/^'(.*)'$/.exec(t))?.[1]??t}function JI(t){const e=t.replace(/\r\n?/g,`
`).split(`
`);if(e[0]?.trim()!==Fm)return{fields:{},body:t.trim()};const n=e.indexOf(Fm,1);if(n<0)return{fields:{},body:t.trim()};const s={};for(const a of e.slice(1,n)){const o=a.indexOf(":");o<=0||(s[a.slice(0,o).trim()]=YI(a.slice(o+1).trim()))}return{fields:s,body:e.slice(n+1).join(`
`).trim()}}function KI(t){const n=t.replace(/\.md$/,"").replace(/(^|\/)index$/,"");return n===""?"/":`/${n}/`}function Bm(t){if(t==="/")return"/";const e=t.slice(0,-1);return e.slice(e.lastIndexOf("/")+1)}function VI(t){if(t==="/")return null;const e=t.slice(0,-1);return e.slice(0,e.lastIndexOf("/")+1)}function XI(t){const{fields:e,body:n}=JI(t.markdown),s=KI(t.file);return{file:t.file,route:s,parent:VI(s),name:Bm(s),title:e.title??Bm(s),summary:e.summary??"",order:Number(e.order??"100"),body:n,fields:e}}function ZI(t){return t.endsWith("/")?t:`${t}/`}function Rm(t,e){return t.order-e.order||t.name.localeCompare(e.name)}class QI{byRoute;linked;constructor(e){const n=e.map(XI),s=n.filter(a=>!a.fields.link).sort(Rm);this.byRoute=new Map(s.map(a=>[a.route,a])),this.linked=new Map(n.flatMap(a=>{const o=this.byRoute.get(ZI(a.fields.link??""));return!a.fields.link||!o?[]:[[a.route,{...o,parent:a.parent,name:a.name,order:a.order,link:a.route}]]}))}get links(){return[...this.linked.values()].map(e=>({from:e.link,to:e.route}))}get pages(){return[...this.byRoute.values()]}at(e){const n=this.linked.get(e);return this.byRoute.get(n?n.route:e)}childrenOf(e){return[...this.pages,...this.linked.values()].filter(n=>n.parent===e).sort(Rm)}trailTo(e){const n=this.at(e);return n?n.parent===null?[n]:[...this.trailTo(n.parent),n]:[]}}const en=new QI(UI),Rs="off",As=t=>[...t.choices??["on"],Rs];function pl(t,e){return t.choices?t.choices.find(n=>e.isOn(`${t.name}=${n}`))??Rs:e.isOn(t.name)?"on":Rs}function eC(t,e,n){if(!t.choices)return e.set(t.name,n==="on");for(const s of t.choices)e.set(`${t.name}=${s}`,s===n)}const tC=t=>`${t.slice(0,-1).join(", ")} or ${t.at(-1)}`;function Dm(t,e){if(t.length===0)return{text:"No flags to try just now."};const n=Math.max(...t.map(r=>r.name.length)),s=t.map(r=>As(r).map(l=>l===pl(r,e)?`[${l}]`:` ${l} `).join("")),a=Math.max(...s.map(r=>r.length)),o=t.map((r,l)=>`${r.name.padEnd(n)}  ${s[l].padEnd(a)}  ${r.description}`),i=t.map(r=>{const l=As(r).map(c=>c===pl(r,e)?`<strong aria-current="true">${A(c)}</strong>`:`<a href="#" data-run="flags ${r.name} ${c}" title="flags ${r.name} ${c}">${A(c)}</a>`).join(" ");return`<dt>${A(r.name)} <span class="switch">${l}</span></dt><dd>${A(r.description)}</dd>`});return{text:o.map(r=>r.trimEnd()).join(`
`),html:`<dl class="help flags">${i.join("")}</dl>`}}function nC(t,e){return{name:"flags",usage:"flags [name [on|off|a choice]]",description:"list the trials this site can be switched into, or switch one",run(n,[s,a]){if(s===void 0)return Dm(t,e);const o=t.find(i=>i.name===s);return o?a!==void 0&&!As(o).includes(a)?{text:`flags: ${s}: choose ${tC(As(o))}`,error:!0}:(eC(o,e,a??(pl(o,e)===Rs?As(o)[0]:Rs)),Dm(t,e)):{text:`flags: ${s}: no such flag. Try flags`,error:!0}}}}function sC(t,e,n){return t.flatMap(s=>{if(s.trial===void 0||s.choices||e.chosen(s.name))return[];let a=e.drawn(s.name);return a===void 0&&(a=n()<s.trial,e.draw(s.name,a)),[{name:s.name,on:a}]})}function aC(t,e){const n=new URLSearchParams(e),s={};for(const{name:a,choices:o}of t){const i=n.get(a);if(i!==null){if(!o)(i==="on"||i==="off")&&(s[a]=i==="on");else if(i==="off"||o.includes(i))for(const r of o)s[`${a}=${r}`]=r===i}}return s}const oC=["dial","traced","choice","step-added","step-feeds-answer","answer-moved","step-removed","trouble","search-none","undo","reset","own","example","full","text","canvas"];function iC(t,e){const n=new Set(t.flatMap(o=>Object.keys(o.benches??{}))),s=new Set([...oC,"woke-canvas",...[...n].map(o=>`woke-${o}`)]),a=e.filter(o=>n.has(o.name)).map(o=>`${o.name}-${o.on?"on":"off"}`);return o=>s.has(o)?[on("blueprint",o),...a.map(i=>on(i,"blueprint",o))]:[]}function rC(t){if(t.includes("--help"))return{help:!0};const e={};for(let n=0;n<t.length;n+=1){const s=t[n]??"";if(!s.startsWith("--"))return{error:`${s}: options are written --name value`};const a=s.indexOf("=");if(a>0){e[s.slice(2,a)]=s.slice(a+1);continue}const o=t[n+1];if(o===void 0)return{error:`${s} needs a value`};e[s.slice(2)]=o,n+=1}return{given:e}}const lC=t=>"choices"in t?t.choices.map(Pn).join("|"):"n",hC=t=>"choices"in t?Pn(t.initial):`${t.min} to ${t.max}, ${t.initial}`;function cC(t){const e=[t.name,...t.parameters.map(a=>`[--${a.name} ${lC(a)}]`)].join(" "),n=Math.max(...t.parameters.map(a=>a.name.length+2)),s=t.parameters.map(a=>`  ${`--${a.name}`.padEnd(n)}  ${a.description} (${hC(a)})`);return[e,`  ${t.summary}`,"",...s].join(`
`)}function dC(t){return{name:t.name,usage:`${t.name} [--help] [--option n]...`,description:t.summary,run(e,n){const s=rC(n);if("help"in s)return{text:cC(t)};const a="error"in s?s:Ql(t,s.given);if("error"in a)return{text:`${t.name}: ${a.error}`,error:!0};const o=t.run(a.values);return{text:o.text,html:`<div class="app program-out">${o.html}</div>`}}}}function uC(t){return[...t.flatMap(e=>e.commands??[]),...t.flatMap(e=>e.programs??[]).map(dC)]}const mC=40,fC=8;function pC(t){const e=new Map;for(const n of t.kinds.values())e.set(n.shelf,[...e.get(n.shelf)??[],`${n.name}(${n.inputs.map(s=>s.name).join(", ")})`]);return[...e].map(([n,s])=>`${n}: ${s.join(", ")}`).join(". ")}const Wm=t=>typeof t=="number"&&Number.isFinite(t)?Number(t.toPrecision(5)):t;async function gC(t,e,n){const{blueprint:s}=qn(t,e),a=new Map,o=r=>{if(!a.has(r))throw new _o(r);const l=a.get(r);if(l==null)throw new Error(`there is no ${r}`);return l};let i=Io(s,e,{read:o});for(let r=0;r<fC;r+=1){const l=[...new Set([...i.values()].flatMap(c=>c.state==="waiting"?[c.path]:[]))];if(l.length===0)break;await Promise.all(l.map(c=>n(c).then(h=>{a.set(c,h)},()=>{a.set(c,null)}))),i=Io(s,e,{read:o},i)}return{blueprint:s,evaluation:i}}function wC(t){return{name:"blueprint",description:`Runs a blueprint: a small dataflow program over this site's data — the Meteocat's weather stations, the Generalitat's NO2 measuring points, this site's own source code as a graph and its history, and its simulations — written as text, one node a line: \`name = kind "Title" input: value input: value\`. A value that names another node, or \`node.output\`, is a wire from it; other values are written as they are, quoted if they have spaces. Tables flow along most wires, so the steps, statistics and pictures work on every source alike. For example: \`heat = weather-months station: WU\` / \`air = no2-months station: 08015021\` / \`both = join left: heat right: air\` / \`season = season table: both by: month\` / \`correlation table: season x: tx y: no2\`. Words of your own go on it as on the page: under a picture, as its last input, \`caption: "Faint: not measured whole."\`; and anywhere among the pictures, where the blueprint has it, in a note, \`note text: "Turn the station: the bars move."\`. Answers with what each node said, the numbers it gave, the tables it drew and the words said under its picture, and can show it to the reader on the blueprints page. The kinds: ${pC(t)}.`,inputSchema:{type:"object",properties:{text:{type:"string",description:"the blueprint, one node a line, as in the examples on /projects/blueprints/"}},required:["text"],additionalProperties:!1},readOnly:!0,shows:!0,async answer(e,{site:n,read:s}){const a=String(e.text??""),{problems:o}=qn(a,t);if(o.length>0)return{refused:o.map(u=>`line ${u.line}: ${u.message}`).join("; ")};const{blueprint:i,evaluation:r}=await gC(a,t,s);if(i.nodes.length===0)return{refused:"the blueprint has no nodes: write one a line, as `heat = weather-months station: WU`"};const l=(u,m)=>{const f=r.get(u),p=f?.state==="blocked"?i.nodes.find(g=>g.id===f.by):void 0;return Wn(f,m,p&&(p.title??t.kinds.get(p.kind)?.title??p.kind))},c=i.nodes.map(u=>{const m=t.kinds.get(u.kind),f=r.get(u.id),p=l(u.id,u.kind),g=f?.state==="done"?Object.fromEntries(Object.entries(f.outputs).filter(([,v])=>typeof v=="number").map(([v,k])=>[v,Wm(k)])):{},w=m?.role==="paint"&&f?.state==="done"?f.inputs.table:void 0,b=f?.state==="done"?f.painting?.words:void 0;return{id:u.id,kind:u.kind,...u.title&&{title:u.title},[p.trouble?"problem":"said"]:p.said,...Object.keys(g).length>0&&{numbers:g},...b&&{words:b},...w?.columns&&{table:{columns:w.columns.map(v=>v.unit?`${v.name} (${v.unit})`:v.name),rows:w.rows.slice(0,mC).map(v=>w.columns.map(k=>Wm(v[k.name]??null))),totalRows:w.rows.length}}}}),h=i.nodes.flatMap(u=>{const m=t.kinds.get(u.kind)?.role,f=l(u.id,u.kind);return m==="paint"||m==="statistic"||f.trouble?[`${u.title??u.id}: ${f.said}`]:[]}),d=Uo(n,"blueprint")?.route;return{summary:h.join("; ")||"The blueprint ran; nothing in it paints or sums up.",data:{nodes:c},...d!==void 0&&{route:d},show:{app:"blueprint",values:{text:a}}}}}}function yC(t){const e=`${t.label}: ${t.description}`;return"choices"in t?{type:"string",enum:t.choices,default:t.initial,description:e}:{type:"number",minimum:t.min,maximum:t.max,default:t.initial,description:e}}function bC(t){return{type:"object",properties:Object.fromEntries(t.parameters.map(n=>[n.name,yC(n)])),required:[],additionalProperties:!1}}function vC(t){return{name:t.name,description:`${t.summary}.`,inputSchema:bC(t),readOnly:!0,shows:!0,answer(e,{site:n}){const s=Ql(t,e);if("error"in s)return{refused:s.error};const{text:a,data:o}=t.run(s.values),i=Uo(n,t.name)?.route;return{summary:a,data:o,...i!==void 0&&{route:i},show:{app:t.name,values:s.values}}}}}function kC(t){return[...t.flatMap(e=>e.programs??[]).map(vC),...t.flatMap(e=>e.tools??[]),wC(_g(t))]}function Hm(){const t=Mt.flatMap(k=>k.flags??[]),e=new eE;for(const[k,x]of Object.entries(aC(t,window.location.search)))e.set(k,x);const n=sC(t,e,Math.random),s=k=>`${k.name}-${k.on?"on":"off"}`;for(const k of n)Nn(on("trial",s(k)));document.addEventListener("click",k=>{const x=k.target?.closest("main a[href]");if(!x||window.location.pathname!=="/"||n.length===0)return;const T=x.host===window.location.host?x.pathname:x.href;for(const $ of n)Nn(on(s($),"open",T))},{capture:!0});const a=[...Hg,...uC(Mt),nC(t,e)],o=iC(Mt,n),r=DI(Mt,k=>e.isOn(k),{told:k=>{for(const x of o(k))Nn(x)},choose:(k,x)=>e.set(k,x)}),c=(k=>k.endsWith("/")?k:`${k}/`)(window.location.pathname),h=en.at(c);let d=lm(r,{site:en}),u=pm(document),m=null;const f=QE(en,(k,x)=>{d(),d=lm(r,{site:en}),u(),u=pm(document);for(const T of Mt)T.arrive?.(k);x||m?.moveTo(k.route)});if(m=EO(en,h?c:"/",{moveTo:k=>f(k,{keep:!0}),clearPage:()=>{d(),d=()=>{},u(),u=()=>{},document.querySelector("main")?.replaceChildren()},commands:a,heard:k=>Nn(on("command",a.some(x=>x.name===k)?k:"unknown"))}),h)for(const k of Mt)k.arrive?.(h);const w={run:k=>{m?.run(k)}};for(const k of Mt)k.install?.(w,{site:en});const b=[..._I,...kC(Mt)],v=k=>fetch(k).then(x=>x.ok?x.text():Promise.reject(new Error(`${k}: ${x.status}`)));RO(tE(),{tools:b,site:en,origin:window.location.origin,read:v,goTo:k=>f(k),run:k=>m?.run(k)??[]})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Hm):Hm();
