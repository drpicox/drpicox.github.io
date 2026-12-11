function vw(t){const e=new Map,n=new Map;return t.changes.map(s=>{for(const o of s.removed)e.delete(o);for(const[o,a,i,r,l]of s.added)e.set(o,l?{id:o,path:a,lines:i,test:r,typesOnly:l}:{id:o,path:a,lines:i,test:r});for(const[o,a]of s.moved){const i=e.get(o);i&&e.set(o,{...i,path:a})}for(const[o,a]of s.resized){const i=e.get(o);i&&e.set(o,{...i,lines:a})}for(const[o,a]of s.retyped){const i=e.get(o);if(!i)continue;const{typesOnly:r,...l}=i;e.set(o,a?{...l,typesOnly:a}:l)}for(const[o,a]of s.unlinked)n.delete(`${o}>${a}`);for(const[o,a,i]of s.linked)n.set(`${o}>${a}`,i);return{modules:[...e.values()].sort((o,a)=>o.id-a.id),dependencies:[...n].map(([o,a])=>{const[i=0,r=0]=o.split(">").map(Number);return{from:i,to:r,typeOnly:a}}).sort((o,a)=>o.from-a.from||o.to-a.to)}})}function pf(t){const e=new Map,n=(s,o)=>{const a=e.get(s);a&&Object.assign(a,o)};return t.changes.forEach((s,o)=>{for(const[a,i,r,l,h=!1]of s.added)e.set(a,{id:a,path:i,lines:r,test:l,typesOnly:h,born:o,changed:[]});for(const[a,i]of s.moved)n(a,{path:i});for(const[a,i]of s.resized)n(a,{lines:i});for(const[a,i]of s.retyped)n(a,{typesOnly:i});for(const a of s.changed)e.get(a)?.changed.push(o);for(const a of s.removed)n(a,{went:o})}),[...e.values()].sort((s,o)=>s.id-o.id)}let ui;function Bs(t){if(ui?.text===t)return ui.read;const e=JSON.parse(t),n={history:e,snapshots:vw(e),lives:pf(e)};return ui={text:t,read:n},n}const kw={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"};function A(t){return t.replace(/[&<>"]/g,e=>kw[e]??e)}function yt(t){return t.includes("/")?t.split("/")[0]??t:"src"}function he(t){const e=t.split("/");return e.length<=2?t:`${e[0]}/${e[1]}`}const $h=t=>[...t].map(([e,n])=>({box:e,files:n.size})).sort((e,n)=>n.files-e.files||e.box.localeCompare(n.box));function za(t,e){const n=new Map(t.modules.filter(h=>!h.test).map(h=>[h.id,he(h.path)])),s=[...n].filter(([,h])=>h===e).map(([h])=>h),o=new Map,a=new Map,i=new Set;for(const{from:h,to:c}of t.dependencies){const[u,d]=[n.get(h),n.get(c)];u===void 0||d===void 0||u===d||(d===e&&o.set(u,(o.get(u)??new Set).add(h)),u===e&&(i.add(h),a.set(d,(a.get(d)??new Set).add(h))))}const r=new Set([...o.values()].flatMap(h=>[...h])).size,l=i.size;return{box:e,files:s,neededBy:$h(o),needing:[...i].sort((h,c)=>h-c),needs:$h(a),ca:r,ce:l,instability:r+l>0?l/(r+l):null}}const $w=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function Ze(t){const[,e=1,n=1]=t.date.slice(0,10).split("-").map(Number);return`${n} ${$w[e-1]??""}`}function Ga(t,e=1/0){const n=new Map;for(const{at:s,distance:o,changed:a}of t){if(s>e)continue;const i=n.get(o)??{seen:0,changed:0};n.set(o,{seen:i.seen+1,changed:i.changed+(a?1:0)})}return[...n].map(([s,o])=>({distance:s,...o})).sort((s,o)=>(s.distance??1/0)-(o.distance??1/0))}const xw=3,xh=t=>t===null?null:Math.min(t,xw);function El(t,e,n=1/0){const s=new Map;for(const{distance:i,seen:r,changed:l}of e){const h=xh(i),c=s.get(h)??{seen:0,changed:0};s.set(h,{seen:c.seen+r,changed:c.changed+l})}const o=new Map([...s].map(([i,{seen:r,changed:l}])=>[i,r>0?l/r:0])),a=new Map;for(const{at:i,id:r,distance:l,changed:h}of t){if(i>n)continue;const c=a.get(r)??{expected:0,actual:0};c.expected+=o.get(xh(l))??0,c.actual+=h?1:0,a.set(r,c)}return a}function Il(t,e,n=6,s=new Set){return new Map(t.map(o=>[o.id,o.changed.filter(a=>a<=e&&!s.has(a)).reduce((a,i)=>a+.5**((e-i)/n),0)]))}let lo;function mn(t,e){if(lo?.read===t&&lo.at===e)return lo.then;const n=Math.max(0,Math.min(e,t.history.commits.length-1))+1,s={commits:t.history.commits.slice(0,n),changes:t.history.changes.slice(0,n)},o=n===t.history.commits.length?t:{history:s,snapshots:t.snapshots.slice(0,n),lives:pf(s)};return lo={read:t,at:e,then:o},o}function Sw(t){const e=t.modules.filter(u=>!u.test).map(u=>u.id),n=new Map(e.map((u,d)=>[u,d])),s=e.length,o=Array.from({length:s},()=>new Set);for(const{from:u,to:d}of t.dependencies){const[m,f]=[n.get(u),n.get(d)];m===void 0||f===void 0||m===f||(o[m]?.add(f),o[f]?.add(m))}const a=o.map(u=>[...u]),i=new Float64Array(s),r=new Float64Array(s),l=new Int32Array(s),h=new Float64Array(s),c=new Int32Array(s);for(let u=0;u<s;u+=1){r.fill(0),l.fill(-1),h.fill(0),r[u]=1,l[u]=0;let[d,m]=[0,0];for(c[m++]=u;d<m;){const f=c[d++]??0;for(const p of a[f]??[])l[p]===-1&&(l[p]=(l[f]??0)+1,c[m++]=p),l[p]===(l[f]??0)+1&&(r[p]=(r[p]??0)+(r[f]??0))}for(let f=m-1;f>0;f-=1){const p=c[f]??0;for(const g of a[p]??[])l[g]===(l[p]??0)-1&&(h[g]=(h[g]??0)+(r[g]??0)/(r[p]??1)*(1+(h[p]??0)));i[p]=(i[p]??0)+(h[p]??0)}}return new Map(e.map((u,d)=>[u,(i[d]??0)/2]))}function Dt(t){const e=t.modules.filter(s=>!s.test).map(s=>s.id),n=new Map(e.map(s=>[s,new Map]));for(const{from:s,to:o}of t.dependencies){const[a,i]=[n.get(s),n.get(o)];!a||!i||s===o||(a.set(o,(a.get(o)??0)+1),i.set(s,(i.get(s)??0)+1))}return{ids:e,weights:n}}function Tw(t){const{ids:e,weights:n}=Dt(t),s=new Map;let[o,a]=[0,0];for(const r of e){const l=[...n.get(r)?.keys()??[]],h=l.length*(l.length-1)/2;let c=0;l.forEach((u,d)=>{for(const m of l.slice(d+1))n.get(u)?.has(m)&&(c+=1)}),s.set(r,h>0?c/h:0),[o,a]=[o+c,a+h]}const i=[...s.values()];return{local:s,average:i.length>0?i.reduce((r,l)=>r+l,0)/i.length:0,transitivity:a>0?o/a:0}}function Sh(t){const e=t.links.length,n=t.links.map((r,l)=>2*(t.inside[l]??0)+[...r.values()].reduce((h,c)=>h+c,0)),s=n.reduce((r,l)=>r+l,0),o=Array.from({length:e},(r,l)=>l),a=[...n];let i=!1;for(let r=!0;r&&s>0;){r=!1;for(let l=0;l<e;l+=1){const h=o[l]??l,c=new Map;for(const[p,g]of t.links[l]??[]){const w=o[p]??p;c.set(w,(c.get(w)??0)+g)}const u=n[l]??0;a[h]=(a[h]??0)-u;const d=p=>(c.get(p)??0)-(a[p]??0)*u/s;let m=h,f=d(h);for(const p of[...c.keys()].sort((g,w)=>g-w)){const g=d(p);g>f+1e-12&&([m,f]=[p,g])}a[m]=(a[m]??0)+u,o[l]=m,m!==h&&(r=i=!0)}}return i?o:null}function Mw(t,e){const n=new Map,s=e.map(i=>(n.has(i)||n.set(i,n.size),n.get(i)??0)),o=Array.from({length:n.size},()=>new Map),a=Array.from({length:n.size},()=>0);return t.links.forEach((i,r)=>{const l=s[r]??0;a[l]=(a[l]??0)+(t.inside[r]??0);for(const[h,c]of i){const u=s[h]??0;l===u?a[l]=(a[l]??0)+c/2:o[l]?.set(u,(o[l]?.get(u)??0)+c)}}),{level:{links:o,inside:a},renamed:s}}function Aw(t){const{ids:e,weights:n}=Dt(t),s=new Map(e.map((r,l)=>[r,l]));let o={links:e.map(r=>new Map([...n.get(r)??[]].map(([l,h])=>[s.get(l)??0,h]))),inside:e.map(()=>0)},a=e.map((r,l)=>l);for(let r=Sh(o);r;r=Sh(o)){const l=Mw(o,r);a=a.map(h=>l.renamed[h]??h),o=l.level}const i=new Map;return new Map(e.map((r,l)=>{const h=a[l]??l;return i.has(h)||i.set(h,i.size),[r,i.get(h)??0]}))}function Ow(t){const{ids:e,weights:n}=Dt(t),s=new Map(e.map(i=>[i,n.get(i)?.size??0])),o=new Map,a=new Set(e);for(let i=0;a.size>0;){const r=Math.min(...[...a].map(h=>s.get(h)??0));i=Math.max(i,r);const l=[...a].filter(h=>(s.get(h)??0)<=i);for(const h of l){a.delete(h),o.set(h,i);for(const c of n.get(h)?.keys()??[])a.has(c)&&s.set(c,(s.get(c)??0)-1)}}return new Map(e.map(i=>[i,o.get(i)??0]))}function Cl(t,e){let n=0;const s=new Map,o=new Map,a=[],i=new Set,r=[],l=h=>{s.set(h,n),o.set(h,n),n+=1,a.push(h),i.add(h);for(const u of e(h))s.has(u)?i.has(u)&&o.set(h,Math.min(o.get(h)??0,s.get(u)??0)):(l(u),o.set(h,Math.min(o.get(h)??0,o.get(u)??0)));if(o.get(h)!==s.get(h))return;const c=[];for(let u=a.pop();u!==void 0&&(i.delete(u),c.push(u),u!==h);u=a.pop());r.push(c)};for(const h of t)s.has(h)||l(h);return r}function Ew(t){const e=t.modules.filter(i=>!i.test).map(i=>i.id),n=new Set(e),s=new Map(e.map(i=>[i,[]]));for(const{from:i,to:r}of t.dependencies)n.has(i)&&n.has(r)&&i!==r&&s.get(i)?.push(r);const o=new Map,a=[];return Cl(e,i=>s.get(i)??[]).forEach((i,r)=>{for(const h of i)o.set(h,r);const l=i.flatMap(h=>(s.get(h)??[]).map(c=>o.get(c))).filter(h=>h!==void 0&&h!==r);a[r]=l.length>0?1+Math.max(...l.map(h=>a[h]??0)):0}),new Map(e.map(i=>[i,a[o.get(i)??0]??0]))}function Iw(t,e=.85){const n=t.modules.filter(r=>!r.test).map(r=>r.id),s=new Map(n.map((r,l)=>[r,l])),o=n.length,a=Array.from({length:o},()=>new Set);for(const{from:r,to:l}of t.dependencies){const[h,c]=[s.get(r),s.get(l)];h!==void 0&&c!==void 0&&h!==c&&a[h]?.add(c)}let i=new Float64Array(o).fill(o>0?1/o:0);for(let r=0;r<100;r+=1){const l=new Float64Array(o).fill((1-e)/Math.max(1,o));let h=0;a.forEach((u,d)=>{const m=i[d]??0;if(u.size===0)h+=m;else for(const f of u)l[f]=(l[f]??0)+e*m/u.size});for(let u=0;u<o;u+=1)l[u]=(l[u]??0)+e*h/o;const c=l.reduce((u,d,m)=>u+Math.abs(d-(i[m]??0)),0);if(i=l,c<1e-12)break}return new Map(n.map((r,l)=>[r,i[l]??0]))}function Cw(t){const{ids:e,weights:n}=Dt(t),s=new Map(e.map((d,m)=>[d,m])),o=e.map(d=>[...n.get(d)?.keys()??[]].map(m=>s.get(m)??0)),a=new Int32Array(e.length),i=new Int32Array(e.length),r=new Map,l=[];for(const[d,m]of e.entries()){a.fill(-1),a[d]=0,i[0]=d;let[f,p,g]=[1,0,0];for(let w=0;w<f;w+=1){const b=i[w]??0,v=(a[b]??0)+1;for(const k of o[b]??[])(a[k]??0)>=0||(a[k]=v,i[f]=k,f+=1,p+=v,g=v)}l.push({reached:f,total:p,farthest:g}),r.set(m,p>0?(f-1)/p:0)}const h=Math.max(0,...l.map(({reached:d})=>d)),c=l.filter(({reached:d})=>d===h),u=c.length*(h-1);return{diameter:Math.max(0,...c.map(({farthest:d})=>d)),mean:u>0?c.reduce((d,{total:m})=>d+m,0)/u:0,closeness:r}}function Nl(t){const e=new Set(t.modules.filter(o=>!o.test).map(o=>o.id)),n=new Map;for(const{from:o,to:a}of t.dependencies)e.has(o)&&e.has(a)&&n.set(a,[...n.get(a)??[],o]);const s=new Map;for(const o of e){const a=new Set([o]),i=[o];for(let r=i.pop();r!==void 0;r=i.pop())for(const l of n.get(r)??[])a.has(l)||(a.add(l),i.push(l));s.set(o,a.size-1)}return s}const fn=30;function Nw(t,e,n){const s=new Set([t]);let o=[t];for(let a=1;o.length>0;a+=1){const i=[];for(const r of o)for(const l of e.get(r)??[])if(!s.has(l)){if(n.has(l))return a;s.add(l),i.push(l)}o=i}return null}function gf(t,e,n=fn){const s=[];return t.changes.forEach((o,a)=>{const i=e[a-1];if(!i||o.changed.length===0||o.changed.length>n)return;const r=new Set(i.modules.filter(u=>!u.test).map(u=>u.id)),l=new Set(o.removed),h=new Set(o.changed.filter(u=>r.has(u))),c=new Map;for(const{from:u,to:d}of i.dependencies)r.has(u)&&r.has(d)&&c.set(u,[...c.get(u)??[],d]);for(const u of r)l.has(u)||s.push({at:a,id:u,distance:Nw(u,c,h),changed:h.has(u)})}),s}function ht(t){const e=new WeakMap;return n=>{if(e.has(n))return e.get(n);const s=t(n);return e.set(n,s),s}}const te={standings:ht(t=>gf(t.history,t.snapshots)),bridges:ht(t=>Sw(t)),reach:ht(t=>Nl(t)),groups:ht(t=>Aw(t)),pageRank:ht(t=>Iw(t)),cores:ht(t=>Ow(t)),heights:ht(t=>Ew(t)),paths:ht(t=>Cw(t)),clustering:ht(t=>Tw(t))};function vt(t,e=fn){return new Set(t.changes.flatMap((n,s)=>n.changed.length>e?[s]:[]))}function wf(t,e=fn,n=2){const s=new Map;for(const{changed:o}of t.changes){if(o.length>e)continue;const a=[...o].sort((i,r)=>i-r);a.forEach((i,r)=>{for(const l of a.slice(r+1).map(h=>`${i}:${h}`))s.set(l,(s.get(l)??0)+1)})}return[...s].filter(([,o])=>o>=n).map(([o,a])=>{const[i=0,r=0]=o.split(":").map(Number);return{a:i,b:r,together:a}}).sort((o,a)=>a.together-o.together||o.a-a.a||o.b-a.b)}function Fs(t,e,n,s){const o=new Map;for(const[r,l]of t){const[h,c]=s==="needs"?[r,l]:[l,r];o.set(h,[...o.get(h)??[],c])}const a=new Map;let i=[e];for(let r=1;r<=n&&i.length>0;r+=1){const l=[];for(const h of i)for(const c of o.get(h)??[])c!==e&&!a.has(c)&&(a.set(c,r),l.push(c));i=l}return a}function yf(t,e,n){const s=Math.min(Fs(t,e,1/0,"needs").get(n)??1/0,Fs(t,n,1/0,"needs").get(e)??1/0);return s===1?"arrow":Number.isFinite(s)?"through":"none"}function bf(t,e,n=2){const s=new Set(e.modules.filter(a=>!a.test).map(a=>a.id)),o=e.dependencies.map(({from:a,to:i})=>[a,i]);return wf(t,void 0,n).filter(({a,b:i})=>s.has(a)&&s.has(i)).map(({a,b:i,together:r})=>({a,b:i,together:r,joined:yf(o,a,i)}))}const jw=5;function Lw(t,e,n){const s=mn(t,e),o=s.lives.find(u=>u.id===n),a=t.history.commits,i=vt(s.history),r=o?.born??0,l=te.standings(t),h=t.snapshots[e]??{modules:[],dependencies:[]},c=new Map(h.modules.map(u=>[u.id,u.path]));return{born:{at:r,commit:a[r]??{sha:"",date:"",subject:""}},changes:(o?.changed??[]).map(u=>({at:u,commit:a[u]??{sha:"",date:"",subject:""},sweep:i.has(u)})),heat:Math.min(1,Il(s.lives,e,void 0,i).get(n)??0),ground:El(l,Ga(l,e),e).get(n)??null,partners:bf(s.history,h).flatMap(({a:u,b:d,together:m,joined:f})=>u===n||d===n?[{id:u===n?d:u,together:m,joined:f}]:[]).sort((u,d)=>d.together-u.together||u.id-d.id).slice(0,jw).map(u=>({...u,path:c.get(u.id)??""}))}}function Pw(t){const{ids:e,weights:n}=Dt(t),s=new Map(e.map(c=>[c,n.get(c)?.size??0]));let[o,a,i,r]=[0,0,0,0];for(const c of e)for(const u of n.get(c)?.keys()??[]){if(u<c)continue;const[d,m]=[s.get(c)??0,s.get(u)??0];o+=1,a+=d*m,i+=(d+m)/2,r+=(d*d+m*m)/2}if(o===0)return 0;const l=i/o,h=r/o-l*l;return h>0?(a/o-l*l)/h:0}function Bw(t){const{ids:e,weights:n}=Dt(t),s=new Set,o=[];for(const a of e){if(s.has(a))continue;const i=[a];s.add(a);for(let r=0;r<i.length;r+=1)for(const l of n.get(i[r]??a)?.keys()??[])s.has(l)||(s.add(l),i.push(l));o.push(i.sort((r,l)=>r-l))}return o.sort((a,i)=>i.length-a.length||(a[0]??0)-(i[0]??0))}function jl(t){const e=t.modules.filter(w=>!w.test).map(w=>w.id),n=new Set(e),s=new Map(e.map(w=>[w,new Set])),o=new Map(e.map(w=>[w,new Set]));for(const{from:w,to:b}of t.dependencies)!n.has(w)||!n.has(b)||w===b||(s.get(w)?.add(b),o.get(b)?.add(w));const a=e.length,i=[...s.values()].reduce((w,b)=>w+b.size,0),{weights:r}=Dt(t),l=[...r.values()].reduce((w,b)=>w+b.size,0)/2,h=a>0?2*l/a:0,c=Bw(t),u=Cl(e,w=>s.get(w)??[]).filter(w=>w.length>1),d=te.paths(t),m=te.clustering(t),f=a>1?h/(a-1):0,p=h>1?Math.log(a)/Math.log(h):0,g=f>0&&p>0&&d.mean>0?m.average/f/(d.mean/p):0;return{files:a,arrows:i,links:l,density:a>1?i/(a*(a-1)):0,meanDegree:h,parts:c.length,largestPart:c[0]?.length??0,circles:u.length,inCircles:u.reduce((w,b)=>w+b.length,0),diameter:d.diameter,meanPath:d.mean,clustering:m.average,transitivity:m.transitivity,assortativity:Pw(t),deepestCore:Math.max(0,...te.cores(t).values()),tallest:Math.max(0,...te.heights(t).values()),sources:e.filter(w=>(o.get(w)?.size??0)===0).length,sinks:e.filter(w=>(s.get(w)?.size??0)===0).length,randomClustering:f,randomPath:p,smallWorld:g,neededBy:e.map(w=>o.get(w)?.size??0),needs:e.map(w=>s.get(w)?.size??0)}}function ye(t,e){if(e===0)return"–";const n=t/e*100;return`${n>=10?Math.round(n):Math.round(n*10)/10}%`}function U(t,e,n=`${e}s`){return`${t} ${t===1?e:n}`}function Fw(t,e){const n=new Map(t.modules.filter(f=>!f.test).map(f=>[f.id,f.path])),s=new Set(t.modules.filter(f=>f.test).map(f=>f.id)),o=t.dependencies.filter(({from:f,to:p})=>n.has(f)&&n.has(p)).map(({from:f,to:p})=>[f,p]),a=(f,p)=>Fs(o,e,p,f).size,i=n.size-1,r=i*(i-1)/2,l=[...te.pageRank(t).values()],h=te.pageRank(t).get(e)??0,c=f=>Math.abs(f-h)<=1e-9*Math.max(f,h),u=te.groups(t),d=u.get(e),m=new Map;for(const[f,p]of u){if(p!==d)continue;const g=he(n.get(f)??"");m.set(g,(m.get(g)??0)+1)}return{needs:a("needs",1),neededBy:a("neededBy",1),reaches:a("neededBy",1/0),dependsOn:a("needs",1/0),bridge:r>0?(te.bridges(t).get(e)??0)/r:0,rank:{place:1+l.filter(f=>f>h&&!c(f)).length,of:l.length,share:h,tied:l.filter(c).length-1},links:new Set(o.flatMap(([f,p])=>f===p?[]:f===e?[p]:p===e?[f]:[])).size,closeness:te.paths(t).closeness.get(e)??0,core:te.cores(t).get(e)??0,height:te.heights(t).get(e)??0,clustering:te.clustering(t).local.get(e)??0,tests:new Set(t.dependencies.filter(({from:f,to:p})=>p===e&&s.has(f)).map(({from:f})=>f)).size,group:{files:[...m.values()].reduce((f,p)=>f+p,0),boxes:[...m].sort((f,p)=>p[1]-f[1]||f[0].localeCompare(p[0]))}}}const O=t=>t.toFixed(1),Th=300,Qn=12,Mh=3;function vf(t,e,n=e){const s=i=>O(Mh+i/Math.max(1,n-1)*(Th-Mh*2)),o=t.went??e-1,a=t.changed.map(i=>`<line class="change" x1="${s(i)}" x2="${s(i)}" y1="1.5" y2="${Qn-1.5}"/>`).join("");return`<svg class="life" viewBox="0 0 ${Th} ${Qn}" role="img" aria-label="written at commit ${t.born+1}, changed at ${t.changed.length} commits after"><line class="lived" x1="${s(t.born)}" x2="${s(o)}" y1="${Qn/2}" y2="${Qn/2}"/>${a}<circle class="written" cx="${s(t.born)}" cy="${Qn/2}" r="2.4"/></svg>`}const Rw="https://github.com/drpicox/david-rodenas.com";function kf(t,e,n="file"){const s=n==="box"&&!/\.[a-z]+$/.test(e);return`${Rw}/${s?"tree":"blob"}/${t}/src/${e}`}function _a(t,e,n=new Set){const s=t.modules.filter(h=>!h.test),o=new Map(s.map(h=>[h.id,he(h.path)])),a=new Map(e.map(h=>[h.id,h.changed.filter(c=>!n.has(c)).length])),i=new Map,r=new Map;for(const{from:h,to:c}of t.dependencies){const[u,d]=[o.get(h),o.get(c)];u===void 0||d===void 0||u===d||(r.set(u,(r.get(u)??new Set).add(h)),i.set(d,(i.get(d)??new Set).add(h)))}return[...new Set(o.values())].sort((h,c)=>h.localeCompare(c)).map(h=>{const c=s.filter(m=>o.get(m.id)===h),[u,d]=[i.get(h)?.size??0,r.get(h)?.size??0];return{box:h,files:c.length,neededBy:u,needs:d,instability:u+d>0?d/(u+d):null,abstractness:c.filter(m=>m.typesOnly).length/c.length,changes:c.reduce((m,f)=>m+(a.get(f.id)??0),0)}})}const Ll={modules:[],dependencies:[]},Rs=3,st=t=>t.toFixed(2).replace("-","−"),$f=t=>t.split("/").pop()??t,Dw=t=>`${t}${t%100>=11&&t%100<=13?"th":["th","st","nd","rd"][t%10]??"th"}`,ee=(t,e)=>`<dt>${t}</dt><dd>${e}</dd>`,Sa=t=>`<span class="details-by">${t}</span>`,xf=(t,e,n,s=`${n}s`)=>`${t.join(", ")}${e>0?` and ${e} more ${e===1?n:s}`:""}`,Sf=(t,e)=>`<a href="${A(t)}" target="_blank" rel="noopener noreferrer">${e}</a>`,Pl=t=>`<button type="button" data-file="${A(t)}">${A($f(t))}</button>`,Ta=(t,e=t)=>`<button type="button" data-box="${A(t)}">${A(e)}</button>`,Ma='<button type="button" class="details-back" data-back>← the whole network</button>',Ah=t=>xf(t.slice(0,Rs).map(({box:e,files:n})=>`${Ta(e)} ${n}`),t.length-Rs,"box","boxes");function Ww(t){const e=jl(t),n=new Map(t.modules.filter(c=>!c.test).map(c=>[c.id,c.path])),s=c=>[...c].filter(([u,d])=>n.has(u)&&d>0).sort((u,d)=>d[1]-u[1]||u[0]-d[0]).slice(0,Rs).map(([u])=>Pl(n.get(u)??"")).join(", ")||"none",o=Math.abs(e.assortativity),a=o<.05?"files with many links lean neither way":`files with many links lean to files with ${e.assortativity<0?"few":"many"}${o<.2?", a little":""}`,i=[...te.cores(t).values()].filter(c=>c===e.deepestCore).length,r=e.randomPath>0&&e.meanPath>0,[l,h]=[e.clustering/(e.randomClustering||1),e.meanPath/(e.randomPath||1)];return'<h3>The network</h3><p class="details-hint">Click a file or a box for its details, and a way to its code.</p><dl>'+ee("files",`${e.files}, joined by ${U(e.arrows,"arrow")}: ${ye(e.density,1)} of those there could be`)+ee("links",`${st(e.meanDegree)} a file, on average, the arrows read either way`)+ee("parts",e.parts===1?"one: every file is joined to every other, some way":`${e.parts}; the largest holds ${U(e.largestPart,"file")}`)+ee("circles",e.circles===0?"none: no files need each other round in a circle":`${e.circles}, holding ${U(e.inCircles,"file")}`)+ee("apart",e.meanPath>0?`${st(e.meanPath)} arrows between two files${e.parts>1?" of the largest part":""}, on average, and ${e.diameter} at most${r?`; ${st(e.randomPath)} in a random network as big`:""}`:"no two files joined yet")+ee("clustering",`${st(e.clustering)}: of the pairs of files joined to a file, the share joined to each other too, on average over the files${r?`; ${e.randomClustering.toPrecision(2)} in a random network as big`:""}`)+ee("small-world-ness",r?`${e.smallWorld.toFixed(1)}: ${Math.round(l)} times as clustered as chance, with ways ${h.toFixed(1)} times as long${e.smallWorld>1?": a small world":""}`:"none yet: too few links to set against chance")+ee("assortativity",`${st(e.assortativity)}: ${a}`)+ee("deepest core",`${e.deepestCore}, ${U(i,"file")}: what is left when every file with fewer links than that is taken away, again and again`)+ee("tallest stack",`${U(e.tallest,"arrow")}: the longest chain of what needs what`)+ee("needed by none",U(e.sources,"file"))+ee("needing none",U(e.sinks,"file"))+"</dl><h4>The files it hinges on</h4><dl>"+ee("most needed",`${s(te.pageRank(t))} ${Sa("by PageRank")}`)+ee("most between",s(te.bridges(t)))+ee("reaching furthest",s(te.reach(t)))+"</dl>"}function Hw(t,e,n){const s=Fw(t,e),o=za(t,he(n)),a=Math.max(0,...te.cores(t).values()),{boxes:i,files:r}=s.group;return"<h4>In the network</h4><dl>"+ee("needs",`${s.needs} directly, ${s.dependsOn} near or far`)+ee("needed by",`${s.neededBy} directly; a change to it could reach ${U(s.reaches,"file")}`)+ee("between",s.bridge===0?"on none of the shortest ways between two others":`on ${s.bridge<.001?"under 0.1%":ye(s.bridge,1)} of the shortest ways between two others`)+ee("PageRank",`${s.rank.tied>0?"joint ":""}${Dw(s.rank.place)} of ${s.rank.of}${s.rank.tied>0?`, with ${U(s.rank.tied,"other")}`:""}`)+ee("apart",s.closeness>0?`${st(1/s.closeness)} arrows from the rest of its part, on average`:"joined to nothing")+ee("core",s.core===a?`${s.core}, the deepest there is`:`${s.core}; the deepest is ${a}`)+ee("stack under it",U(s.height,"arrow"))+ee("clustering",s.links<2?"none: fewer than two files joined to it":`${st(s.clustering)}: of the pairs of files joined to it, the share joined to each other too`)+ee("its group",`${U(r,"file")}: ${xf(i.slice(0,Rs).map(([l,h])=>`${Ta(l,$f(l))} ${h}`),i.length-Rs,"box","boxes")}`)+ee("its box",`${Ta(o.box)}: Ca ${o.ca}, Ce ${o.ce}, I ${o.instability===null?"none":st(o.instability)}`)+ee("tests",s.tests===0?"no test imports it":`${U(s.tests,"test")} ${s.tests===1?"imports":"import"} it`)+"</dl>"}function qw(t,e,n,s){const o=t.snapshots[e]??Ll,a=o.modules.find(g=>g.path===n),i=t.history.commits[e];if(!a||!i)return`${Ma}<p class="details-hint"><code>${A(n)}</code> is not there at this commit.</p>`;const r=Lw(t,e,a.id),l=mn(t,e),h=l.lives.find(g=>g.id===a.id),c=s?.sha===i.sha?s.lines[n]:void 0,u=r.changes.filter(g=>g.sweep).length,d=r.changes.at(-1),m=r.partners.map(({path:g,together:w,joined:b})=>`${Pl(g)} ${w}×${b==="none"?` ${Sa("no arrow")}`:""}`),f=[...r.changes].reverse().map(({commit:g,sweep:w})=>`<li>${Ze(g)} · ${A(g.subject)}${w?` ${Sa("a sweep")}`:""}</li>`).join(""),p=o.dependencies.filter(({from:g})=>g===a.id).length;return`${Ma}<h3 class="details-name"><code>${A(n)}</code></h3><p class="details-where">${a.test?"a test":Ta(he(n))} · ${U(a.lines,"line")}${c===void 0?"":` · tests run ${Math.round(c)}% of it`} · ${Sf(kf(i.sha,n),"its code")}</p>`+(a.test?`<p class="details-hint">A test, which imports ${U(p,"file")}: the network is what ships, and a test stands outside it.</p>`:Hw(o,a.id,n))+"<h4>In the history</h4><dl>"+ee("written",`${Ze(r.born.commit)}, commit ${r.born.at+1}: ${A(r.born.commit.subject)}`)+ee("changed",`${r.changes.length===0?"not since":U(r.changes.length,"time")}${u>0?`, ${u} of them in a sweep`:""}${h?vf(h,l.history.commits.length,t.history.commits.length):""}`)+(d?ee("last changed",`${Ze(d.commit)}, ${d.at===e?"at the commit shown":`${U(e-d.at,"commit")} back`}`):"")+(r.ground?ee("its ground",`would lead one to expect ${r.ground.expected.toFixed(1)} changes; it had ${r.ground.actual}${u>0?", the sweeps left out":""}`):"")+(a.test?"":ee("changed with",m.length>0?m.join(", "):"no file twice"))+"</dl>"+(f?`<details class="details-commits"><summary>the ${U(r.changes.length,"commit")} that changed it</summary><ol reversed>${f}</ol></details>`:"")}function zw(t,e,n){const s=t.snapshots[e]??Ll,o=t.history.commits[e],a=za(s,n);if(!o||a.files.length===0)return`${Ma}<p class="details-hint"><code>${A(n)}</code> is not there at this commit.</p>`;const i=mn(t,e),r=vt(i.history),l=_a(s,i.lives,r).find(v=>v.box===n),{ca:h,ce:c,instability:u}=a,d=l?.abstractness??0,m=new Map(s.modules.map(v=>[v.id,v.path])),f=new Map(i.lives.map(v=>[v.id,v.changed.filter(k=>!r.has(k)).length])),p=[...a.files].sort((v,k)=>(f.get(k)??0)-(f.get(v)??0)||(m.get(v)??"").localeCompare(m.get(k)??"")),g=yt(n)==="platform"?"a box of the frame":yt(n)==="features"?"a feature":"the top of the source",w=/\.[a-z]+$/.test(n),b=u===null?null:Math.abs(d+u-1);return`${Ma}<h3 class="details-name"><code>${A(n)}</code></h3><p class="details-where">${g} · ${U(a.files.length,"file")} · ${Sf(kf(o.sha,n,"box"),w?"its code":"its folder")}</p><h4>As Robert C. Martin measures it</h4><dl>`+ee("Ca",`${h}: files elsewhere that need it${a.neededBy.length>0?`, in ${Ah(a.neededBy)}`:""}`)+ee("Ce",`${c}: its files that need elsewhere${a.needs.length>0?`, needing ${Ah(a.needs)}`:""}`)+ee("instability",u===null?"none: it neither needs nor is needed":`I = Ce / (Ca + Ce) = ${c} / (${h} + ${c}) = ${Math.round(u*100)/100}`)+ee("abstractness",`A = ${st(d)}, the share of its files of nothing but types`)+(b===null?"":ee("distance",`D = |A + I − 1| = ${st(b)}${d+(u??0)<.5?": in the zone of pain":""}`))+"</dl><h4>In the history</h4><dl>"+ee("changes",`${l?.changes??0} to its files, ${((l?.changes??0)/a.files.length).toFixed(1)} a file, the sweeps left out`)+'</dl><h4>Its files, the most changed first</h4><ol class="details-files">'+p.map(v=>`<li>${Pl(m.get(v)??"")} ${Sa(U(f.get(v)??0,"change"))}</li>`).join("")+"</ol>"}function Tf(t,e,n,s){return n&&"file"in n?qw(t,e,n.file,s):n&&"box"in n?zw(t,e,n.box):Ww(t.snapshots[e]??Ll)}function Mf(t){const e=new Map;for(const{from:n,to:s}of t.dependencies){const[o,a]=[he(n),he(s)];o!==a&&(e.has(o)||e.set(o,new Set),e.has(a)||e.set(a,new Set),e.get(o)?.add(a))}return Cl([...e.keys()],n=>e.get(n)??[]).filter(n=>n.length>1).map(n=>n.sort()).sort((n,s)=>(n[0]??"").localeCompare(s[0]??""))}function Ys(t,e=!1){const n=new Map(t.modules.filter(o=>e||!o.test).map(o=>[o.id,he(o.path)])),s=new Map;for(const{from:o,to:a,typeOnly:i}of t.dependencies){const[r,l]=[n.get(o),n.get(a)];if(r===void 0||l===void 0||r===l)continue;const h=s.get(`${r}>${l}`)??{from:r,to:l,count:0,typeOnly:!0};s.set(`${r}>${l}`,{...h,count:h.count+1,typeOnly:h.typeOnly&&i})}return[...s.values()].sort((o,a)=>o.from.localeCompare(a.from)||o.to.localeCompare(a.to))}const bn=12,mi=6,Af=14,Aa=14,fi=12,Gw=14,Oh=40,es=10,_w=16,Uw=t=>Math.min(6,2.2+Math.sqrt(t)/4),Of=t=>t.split("/").pop()?.replace(/\.ts$/,"")??t;function Eh(t,e){const n=new Map,s=o=>{const a=n.get(o);if(a!==void 0)return a;n.set(o,0);const i=Math.max(-1,...[...e.get(o)??[]].map(s))+1;return n.set(o,i),i};for(const o of t)s(o);return n}function Yw(t,e,n){const s=new Map(t.map(d=>[d,d]));for(const d of n)for(const m of d)s.set(m,d[0]??m);const o=d=>s.get(d)??d,a=new Map,i=new Map;for(const{from:d,to:m}of e){const[f,p]=[yt(d),yt(m)];f!==p?a.set(f,(a.get(f)??new Set).add(p)):o(d)!==o(m)&&i.set(o(d),(i.get(o(d))??new Set).add(o(m)))}const r=[...new Set(t.map(yt))],l=Eh(r,a);r.sort((d,m)=>(l.get(m)??0)-(l.get(d)??0)||d.localeCompare(m));const h=Eh([...new Set(t.map(o))],i),c=r.flatMap(d=>{const m=t.filter(p=>yt(p)===d);return[...new Set(m.map(p=>h.get(o(p))??0))].sort((p,g)=>g-p).map(p=>({band:d,boxes:m.filter(g=>(h.get(o(g))??0)===p).sort()}))}),u=new Map;for(const d of c){const m=f=>{const p=e.filter(g=>g.to===f&&u.has(g.from)).map(g=>u.get(g.from)??.5);return p.length?p.reduce((g,w)=>g+w,0)/p.length:.5};d.boxes.sort((f,p)=>m(f)-m(p)||f.localeCompare(p)),d.boxes.forEach((f,p)=>u.set(f,p/Math.max(1,d.boxes.length-1)))}return c}function pi(t,e){const n=Math.max(1,Math.ceil(Math.sqrt(e*2.2))),s=n*Aa;return{columns:n,inner:s,width:Math.max(s+mi*2,Of(t).length*6+mi*2),height:Af+Math.ceil(e/n)*Aa+mi}}function Jw(t,e){const n=o=>{const a=e.get(o);return a?a.x+a.width/2:0},s=(o,a,i)=>o?o.x+o.width*(a+1)/(i+1):0;return t.map(o=>{const[a,i]=[e.get(o.from),e.get(o.to)],r=t.filter(h=>h.from===o.from).sort((h,c)=>n(h.to)-n(c.to)),l=t.filter(h=>h.to===o.to).sort((h,c)=>n(h.from)-n(c.from));return{...o,x1:s(a,r.indexOf(o),r.length),y1:a?a.y+a.height:0,x2:s(i,l.indexOf(o),l.length),y2:i?i.y:0}})}function Ua(t,{tests:e=!1,width:n=1100}={}){const s=t.modules.filter(f=>e||!f.test),o=new Map(s.map(f=>[f.id,f])),a=new Map;for(const f of[...s].sort((p,g)=>p.path.localeCompare(g.path))){const p=he(f.path);a.set(p,[...a.get(p)??[],f])}const i=Ys(t,e),r=Mf({dependencies:t.dependencies.flatMap(({from:f,to:p,typeOnly:g})=>{const[w,b]=[o.get(f),o.get(p)];return w&&b?[{from:w.path,to:b.path,typeOnly:g}]:[]})}),l=new Set(r.flat()),h=Yw([...a.keys()],i,r),c=[],u=new Map,d=[];let m=bn;return h.forEach((f,p)=>{const g=p===0||h[p-1]?.band!==f.band,w=h[p+1]?.band!==f.band;g&&(c.push({name:f.band,x:bn,y:m,width:n-bn*2,height:0}),m+=_w+es);const b=n-(bn+es)*2,v=[[]];let k=0;for(const S of f.boxes){const $=pi(S,a.get(S)?.length??0).width;k>0&&k+$>b&&(v.push([]),k=0),v[v.length-1]?.push(S),k+=$+fi}let x=0;if(v.forEach((S,$)=>{$>0&&(m+=x+Gw);const M=S.map(N=>pi(N,a.get(N)?.length??0)),I=M.reduce((N,j)=>N+j.width,0)+fi*(S.length-1);let C=bn+es+(b-I)/2;x=0,S.forEach((N,j)=>{const F=M[j]??pi(N,0);u.set(N,{name:N,label:Of(N),x:C,y:m,width:F.width,height:F.height,rank:h.length-p,cyclic:l.has(N)});const G=C+(F.width-F.inner)/2;(a.get(N)??[]).forEach((T,B)=>{const[q,H]=[B%F.columns,Math.floor(B/F.columns)];d.push({id:T.id,path:T.path,box:N,x:G+(q+.5)*Aa,y:m+Af+(H+.5)*Aa,radius:Uw(T.lines),test:T.test,typesOnly:T.typesOnly??!1})}),C+=F.width+fi,x=Math.max(x,F.height)})}),m+=x,w){const S=c[c.length-1];S&&(c[c.length-1]={...S,height:m+es-S.y}),m+=es}m+=Oh}),{width:n,height:m-Oh+bn,bands:c,boxes:[...u.values()],balls:d,links:Jw(i,u)}}function Kw(t,e=!1){const n=t.modules.filter(o=>!e||!o.test),s=new Map(n.map(o=>[o.id,o.path]));return{modules:n.map(({path:o,lines:a,test:i,typesOnly:r=!1})=>({path:o,lines:a,test:i,typesOnly:r})),dependencies:t.dependencies.flatMap(({from:o,to:a,typeOnly:i})=>{const[r,l]=[s.get(o),s.get(a)];return r!==void 0&&l!==void 0?[{from:r,to:l,typeOnly:i}]:[]})}}function Bl(t){const e=new Set(t.modules.filter(n=>n.test).map(n=>n.id));return new Set(t.dependencies.filter(n=>e.has(n.from)&&!e.has(n.to)).map(n=>n.to))}function Ds(t){const e=Kw(t,!0),n=new Set(t.modules.filter(o=>!o.test&&!o.typesOnly).map(o=>o.id)),s=e.dependencies.filter(o=>he(o.from)!==he(o.to));return{files:e.modules.length,tests:t.modules.length-e.modules.length,lines:e.modules.reduce((o,a)=>o+a.lines,0),boxes:new Set(e.modules.map(o=>he(o.path))).size,arrows:e.dependencies.length,crossing:s.length,typeOnly:e.dependencies.filter(o=>o.typeOnly).length,inCycles:Mf(e).flat().length,testable:n.size,tested:[...Bl(t)].filter(o=>n.has(o)).length}}const Vw=new Intl.DateTimeFormat("en-GB",{day:"numeric",month:"long",year:"numeric",timeZone:"Europe/Madrid"});function Ef(t,e){const n=[`${U(e.files,"file")} in ${U(e.boxes,"box","boxes")}, ${U(e.tests,"test")}`,`${U(e.crossing,"arrow")} between boxes, ${e.typeOnly} of all ${e.arrows} onto a type`,`a test reaches ${e.tested} of the ${e.testable} files with something to test`,e.inCycles?`${U(e.inCycles,"box","boxes")} in a circle`:"no boxes in a circle"].join(" · "),s=A(t.sha);return`<a href="https://github.com/drpicox/david-rodenas.com/commit/${s}" target="_blank" rel="noopener noreferrer"><code>${s}</code></a> ${Vw.format(new Date(t.date))} — ${A(t.subject)}<br><span class="measured">${n}</span>`}const ue=t=>Math.round(t*10)/10;function Xw({x1:t,y1:e,x2:n,y2:s}){const o=Math.max(18,(s-e)/2);return`M${ue(t)} ${ue(e)} C${ue(t)} ${ue(e+o)} ${ue(n)} ${ue(s-o)} ${ue(n)} ${ue(s)}`}function If(t,e={}){const n=t.bands.map(r=>`<g class="band" data-band="${A(r.name)}"><rect x="${ue(r.x)}" y="${ue(r.y)}" width="${ue(r.width)}" height="${ue(r.height)}" rx="6"/><text x="${ue(r.x+8)}" y="${ue(r.y+12)}">${A(r.name)}</text></g>`).join(""),s=t.links.map(r=>{const l=ue(Math.min(4,.8+Math.log2(r.count)*.7));return`<path class="link${r.typeOnly?" type-only":""}" stroke-width="${l}" d="${Xw(r)}" marker-end="url(#arrowhead)"><title>${A(`${r.from} → ${r.to}: ${r.count}`)}</title></path>`}).join(""),o=t.boxes.map(r=>`<g class="box${r.cyclic?" cyclic":""}" data-box="${A(r.name)}"><rect x="${ue(r.x)}" y="${ue(r.y)}" width="${ue(r.width)}" height="${ue(r.height)}" rx="4"/><text x="${ue(r.x+6)}" y="${ue(r.y+10)}">${A(r.label)}</text></g>`).join(""),a=t.balls.map(r=>{const l=e.classes?.get(r.id),h=e.fills?.get(r.id);return`<circle class="ball${r.test?" test":""}${l?` ${A(l)}`:""}" cx="${ue(r.x)}" cy="${ue(r.y)}" r="${ue(e.radii?.get(r.id)??r.radius)}"${h?` style="fill: ${A(h)}"`:""}><title>${A(r.path)}</title></circle>`}).join(""),i=`${t.boxes.length} boxes, ${t.balls.length} files, ${t.links.length} arrows between boxes`;return`<svg class="architecture" viewBox="0 0 ${t.width} ${ue(t.height)}" role="img" aria-label="${i}"><defs><marker id="arrowhead" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z"/></marker></defs><g class="bands">${n}</g><g class="links">${s}</g><g class="boxes">${o}</g><g class="balls">${a}</g></svg>`}const gi=600,ts=60,Gt=4;function Cf(t,e){const n=r=>Gt+r/Math.max(1,t.length-1)*(gi-Gt*2),s=(r,l)=>{const h=Math.max(1,...t.map(r)),c=t.map((u,d)=>`${n(d).toFixed(1)},${(ts-Gt-r(u)/h*(ts-Gt*2)).toFixed(1)}`).join(" ");return`<polyline class="${l}" points="${c}"/>`},o=(gi-Gt*2)/Math.max(1,t.length-1),a=t.map((r,l)=>r.inCycles?`<rect class="cycle" x="${(n(l)-o/2).toFixed(1)}" y="0" width="${o.toFixed(1)}" height="${ts}"/>`:"").join(""),i=n(e).toFixed(1);return`<svg class="sparks" viewBox="0 0 ${gi} ${ts}" role="img" aria-label="Files and arrows between boxes, commit by commit">${a}${s(r=>r.files,"files")}${s(r=>r.crossing,"crossing")}<line class="now" x1="${i}" x2="${i}" y1="0" y2="${ts}"/><text x="${Gt}" y="11" class="files">files</text><text x="${Gt+34}" y="11" class="crossing">arrows between boxes</text></svg>`}function Zw(t,e){const[n,s]=[t.snapshots[e],t.history.commits[e]];return!n||!s?"":`<figure class="architecture-figure"><div class="architecture-stage"><div class="architecture-view">${If(Ua(n))}</div><aside class="architecture-details" aria-label="Details">${Tf(t,e,null,null)}</aside></div><figcaption>${Ef(s,Ds(n))}</figcaption>${Cf(t.snapshots.map(Ds),e)}</figure>`}const Nf=t=>{const e=Bs(t("/data/architecture.json"));return Zw(e,e.history.commits.length-1)};function Fl(t,e){const n=new Map(e.map(s=>[s.box,s.instability]));return t.flatMap(({from:s,to:o,count:a})=>{const[i,r]=[n.get(s),n.get(o)];return i!=null&&r!==void 0&&r!==null&&r>i?[{from:s,to:o,count:a,rise:r-i}]:[]}).sort((s,o)=>o.rise-s.rise||o.count-s.count||s.from.localeCompare(o.from))}function Qw(t,e,n=fn){return Ga(gf(t,e,n))}function jf(t){const e=[...Nl(t).values()];return e.length>0?e.reduce((n,s)=>n+s+1,0)/e.length**2:0}function ey(t){const e=new Map(t.ratchets??[]);let n=null;return t.changes.map((s,o)=>(n=e.get(o)??n,n))}function Ws(t){return A(t).replaceAll("/","/<wbr>")}const ty=8;function ny(t,e){const n=t.modules.filter(m=>!m.test),s=new Map(n.map(m=>[m.id,m.path])),o=m=>f=>new Set(t.dependencies.filter(p=>p[m]===f&&s.has(m==="from"?p.to:p.from)).map(p=>m==="from"?p.to:p.from)).size,[a,i]=[o("from"),o("to")],r=n.length-1,l=r*(r-1)/2,h=[...e].filter(([m,f])=>f>0&&s.has(m)).sort((m,f)=>f[1]-m[1]).slice(0,ty),c=h.map(([m,f])=>`<tr><td><code>${Ws(s.get(m)??"")}</code></td><td>${ye(f,l)}</td><td>${a(m)}</td><td>${i(m)}</td></tr>`).join(""),[u]=h,d=u?`${s.get(u[0])} stands on ${ye(u[1],l)} of the shortest ways between two other files that ship, the arrows read either way; where several ways are as short, each counts for its share.`:"No file stands between two others: nothing needs anything.";return`<figure class="changes-figure"><table class="bridges"><thead><tr><th>file</th><th>of the ways between two others</th><th>needs</th><th>needed by</th></tr></thead><tbody>${c}</tbody></table><figcaption>${A(d)}</figcaption></figure>`}const Ih=640,ho=180,Ch=26,wi=14,sy=150,oy=4,Nh=t=>t.reduce((e,n)=>({seen:e.seen+n.seen,changed:e.changed+n.changed}),{seen:0,changed:0});function ay(t,e){const n=f=>Nh(t.filter(p=>p.distance===f)),s=[["a file it needs changed",n(1)],["two arrows down",n(2)],["three",n(3)],["four or more",Nh(t.filter(f=>f.distance!==null&&f.distance>=oy))],["nothing it needs changed",n(null)]],o=({seen:f,changed:p})=>f>0?p/f:0,a=Math.max(1e-4,...s.map(([,f])=>o(f))),i=Ih-ho-sy,r=s.map(([f,p],g)=>{const w=8+g*Ch,b=Math.max(1,o(p)/a*i);return`<text class="label" x="${ho-8}" y="${O(w+wi-3)}" text-anchor="end">${f}</text><rect class="bar${g===s.length-1?" none":""}" x="${ho}" y="${O(w)}" width="${O(b)}" height="${wi}" rx="2"/><text class="value" x="${O(ho+b+6)}" y="${O(w+wi-3)}">${ye(p.changed,p.seen)} · ${p.changed} of ${p.seen}</text>`}).join(""),l=8+s.length*Ch,h=`<svg class="cascade" viewBox="0 0 ${Ih} ${l}" role="img" aria-label="The share of files that changed with a change below them, by how far below it was">${r}</svg>`,[c,u,,,d]=s.map(([,f])=>ye(f.changed,f.seen)),m=`In theory, a change to one file can reach ${ye(e,1)} of the source, on average: itself, what needs it, and what needs that, as far as the arrows go. In the history, of the times something a file needs changed, the file changed too in ${c}; when the nearest change was two arrows down, in ${u}; when nothing it needs changed, in ${d}.`;return`<figure class="changes-figure">${h}<figcaption>${m}</figcaption></figure>`}function Lf(t){return t.went===void 0?he(t.path):null}function iy(t,e){const n=new Map,s=(a,i,r,l)=>{const[,h,c]=a.cells.get(i)??[i,0,0];a.cells.set(i,[i,h+r,c+l])};for(const a of t){if(a.test)continue;const i=Lf(a),r=n.get(i)??{born:a.born,cells:new Map};r.born=Math.min(r.born,a.born),n.set(i,r),s(r,a.born,0,1);for(const l of a.changed)s(r,l,1,0)}const o=a=>a===null?1/0:e.includes(a)?e.indexOf(a):e.length;return[...n].map(([a,{born:i,cells:r}])=>({box:a,band:a===null?null:yt(a),born:i,cells:[...r.values()].sort((l,h)=>l[0]-h[0])})).sort((a,i)=>o(a.band)-o(i.band)||a.born-i.born||(a.box??"").localeCompare(i.box??"")).map(({box:a,band:i,cells:r})=>({box:a,band:i,cells:r}))}const jh=1100,da=150,ry=6,$s=11,ly=16,hy=8,cy=20,dy=t=>Math.min(1,.25+.25*Math.log2(t)),uy=t=>t.box===null?"gone":t.box.slice(t.box.indexOf("/")+1);function my(t,e,n){const s=[];let o=0,a;for(const i of t){i.band!==a&&(o+=a===void 0?0:hy,i.band!==null&&(s.push(`<text class="band" x="0" y="${O(o+11)}">${A(i.band)}</text>`),o+=ly),a=i.band);const r=i.cells.reduce((c,[,u])=>c+u,0),l=i.cells.reduce((c,[,,u])=>c+u,0),h=`${i.box??"the files that are gone"}: ${U(r,"change")}, ${U(l,"file")} written`;s.push(`<text class="row" data-box="${A(i.box??"")}" data-top="${O(o)}" x="${da-6}" y="${O(o+$s-2.5)}" text-anchor="end">${A(uy(i))}<title>${A(h)}</title></text>`);for(const[c,u,d]of i.cells)u>0&&s.push(`<rect class="changed" x="${O(e(c)+.5)}" y="${O(o+.5)}" width="${O(Math.max(1,n-1))}" height="${$s-2}" rx="1" style="--v:${dy(u).toFixed(2)}"/>`),d>0&&s.push(`<circle class="written" cx="${O(e(c)+n/2)}" cy="${O(o+$s/2-.5)}" r="1.7"/>`);o+=$s}return{markup:s.join(""),bottom:o}}function fy(t,e,n){const s=[];let o=-1/0;return t.forEach((a,i)=>{const r=Ze(a);i>0&&Ze(t[i-1]??a)===r||e(i)-o<36||(o=e(i),s.push(`<line class="day" x1="${O(e(i))}" x2="${O(e(i))}" y1="${O(n+2)}" y2="${O(n+6)}"/><text class="day" x="${O(e(i))}" y="${O(n+16)}">${r}</text>`))}),s.join("")}function py(t,e,n,s=e.length-1){const o=(jh-da-ry)/Math.max(1,e.length),a=c=>da+c*o,{markup:i,bottom:r}=my(t,a,o),l=s<e.length-1?`<rect class="future" x="${O(a(s+1))}" y="0" width="${O(a(e.length)-a(s+1))}" height="${O(r)}"/><line class="now" x1="${O(a(s)+o/2)}" x2="${O(a(s)+o/2)}" y1="0" y2="${O(r+4)}"/>`:"",h=[...n].map(c=>{const u=e[c];return u?`<rect class="sweep" x="${O(a(c))}" y="0" width="${O(o)}" height="${O(r)}"><title>${A(`${Ze(u)}, a sweep: ${u.subject}`)}</title></rect>`:""}).join("");return`<svg class="change-matrix" data-left="${da}" data-step="${Number(o.toFixed(3))}" data-row="${$s}" viewBox="0 0 ${jh} ${O(r+cy)}" role="img" aria-label="${t.length} boxes over ${e.length} commits: where each commit changed files, and where it wrote new ones">${h}${i}${l}${fy(e,a,r)}</svg>`}const Lh=["January","February","March","April","May","June","July","August","September","October","November","December"];function gy(t,e){const[n,s=1,o]=t.date.slice(0,10).split("-").map(Number),[a,i=1,r]=e.date.slice(0,10).split("-").map(Number),[l,h]=[Lh[s-1],Lh[i-1]];return n!==a?`from ${o} ${l} ${n} to ${r} ${h} ${a}`:s!==i?`from ${o} ${l} to ${r} ${h} ${a}`:o===r?`on ${o} ${l} ${n}`:`from ${o} to ${r} ${h} ${a}`}function wy(t,e=t.history.commits.length-1){const{history:n,snapshots:s,lives:o}=t,a=s.at(-1)??{modules:[],dependencies:[]},i=Ua(a).bands.map(w=>w.name),r=vt(n),l=mn(t,e),h=l.lives.filter(w=>!w.test),c=h.reduce((w,b)=>w+b.changed.length,0),[u,d]=[n.commits[0],l.history.commits.at(-1)],m=l.history.commits.length===n.commits.length?U(n.commits.length,"commit"):`${l.history.commits.length} of ${U(n.commits.length,"commit")}`,f=u&&d?`${m}, ${gy(u,d)}`:"no commits",p=(w,b)=>`<span class="key ${w}"></span>${b}`,g=(w,b)=>`<span class="key shade" style="--v:${w}"></span>${b}`;return`<figure class="changes-figure">${py(iy(o,i),n.commits,r,l.history.commits.length-1)}<p class="changes-pointed" aria-live="polite"></p><p class="changes-legend">${g(.25,"one file changed")}${g(.5,"two")}${g(.75,"four")}${g(1,"eight or more")}${p("written","a file written")}${p("sweep",`a sweep, over ${fn} files at once`)}</p><figcaption>${f}: ${U(c,"change")} to files that ship, and ${U(h.length,"file")} written.</figcaption></figure>`}const co=720,vn=220,ct={x:300,width:120},kn=34,uo=22,mo=13,Ph=8;function yy(t){const e=[...new Set(t.modules.filter(o=>!o.test).map(o=>he(o.path)))].map(o=>za(t,o)),n=e.filter(({ca:o,ce:a})=>o>=3&&a>=2);return[...n.length>0?n:e].sort((o,a)=>Math.abs((o.instability??1)-.5)-Math.abs((a.instability??1)-.5)||a.files.length-o.files.length||o.box.localeCompare(a.box))[0]?.box??""}function Bh(t){const e=t.slice(0,Ph).map(({box:s,files:o})=>`${s} · ${U(o,"file")}`),n=t.slice(Ph);return n.length>0&&e.push(`and ${U(n.length,"box","boxes")} more · ${U(n.reduce((s,o)=>s+o.files,0),"file")}`),e}const by=t=>t===null?"Neither needed nor needing, it has no instability to speak of.":t<.3?"Stable: much stands on it, and it stands on little — hard to change, and seldom made to.":t>.7?"Unstable: it stands on much, and little stands on it — often made to change, and free to.":"Between the two: it is needed, and it needs.";function vy(t){const[e,n]=[Bh(t.neededBy),Bh(t.needs)],s=Math.max(1,Math.min(8,Math.ceil(Math.sqrt(t.files.length*1.6)))),o=Math.max(uo*2,24+Math.ceil(t.files.length/s)*mo+8),a=kn+Math.max(e.length*uo,n.length*uo,o)+12,i=new Set(t.needing),r=(p,g)=>kn+o*(g+1)/(p+1),l=p=>kn+12+p*uo,h=(p,g,w,b)=>`M${O(p)} ${O(g)} C${O((p+w)/2)} ${O(g)} ${O((p+w)/2)} ${O(b)} ${O(w)} ${O(b)}`,c=e.map((p,g)=>{const w=l(g);return`<text class="coupled in" x="${vn-8}" y="${O(w+4)}" text-anchor="end">${A(p)}</text><path class="arrow in" d="${h(vn,w,ct.x-3,r(e.length,g))}" marker-end="url(#coupled-in)"/>`}).join(""),u=n.map((p,g)=>{const w=l(g);return`<path class="arrow out" d="${h(ct.x+ct.width,r(n.length,g),co-vn-3,w)}" marker-end="url(#coupled-out)"/><text class="coupled out" x="${co-vn+8}" y="${O(w+4)}">${A(p)}</text>`}).join(""),d=ct.x+(ct.width-s*mo)/2,m=t.files.map((p,g)=>`<circle class="file${i.has(p)?" needing":""}" cx="${O(d+(g%s+.5)*mo)}" cy="${O(kn+22+Math.floor(g/s)*mo)}" r="4"/>`).join(""),f=p=>`<marker id="coupled-${p}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="head ${p}" d="M0 0 L10 5 L0 10 z"/></marker>`;return`<svg class="coupling" data-box="${A(t.box)}" viewBox="0 0 ${co} ${O(a)}" role="img" aria-label="${A(`${t.box}: ${t.ca} files elsewhere need it, ${t.ce} of its files need elsewhere`)}"><defs>${f("in")}${f("out")}</defs><text class="side in" x="${vn-8}" y="14" text-anchor="end">Ca = ${t.ca}: files elsewhere that need it</text><text class="side out" x="${co-vn+8}" y="14">Ce = ${t.ce}: its files that need elsewhere</text><rect class="box" x="${ct.x}" y="${kn}" width="${ct.width}" height="${O(o)}" rx="5"/><text class="box-name" x="${ct.x+ct.width/2}" y="${kn+11}" text-anchor="middle">${A(t.box.split("/").pop()??t.box)}</text>${m}${c}${u}</svg>`}function Pf(t,e=yy(t)){const n=za(t,e),{ca:s,ce:o,instability:a}=n,i=a===null?"I has nothing to divide":`I = Ce / (Ca + Ce) = ${o} / (${s} + ${o}) = ${Math.round(a*100)/100}`;return`<figure class="changes-figure coupling-figure">${vy(n)}<figcaption><strong>${A(e)}</strong>: Ca = ${s}, the files elsewhere that need something in it; Ce = ${o}, its own files that need something elsewhere. ${i}. ${by(a)}</figcaption></figure>`}function ky(t,e,n,s=12){const o=new Map(e.map(p=>[p.id,p])),a=new Set(n.modules.map(p=>p.id)),i=p=>a.has(p)&&o.get(p)?.test===!1,r=n.dependencies.map(({from:p,to:g})=>[p,g]),l={arrow:"an arrow",through:"arrows through others",none:"no arrow at all"},h=(p,g)=>l[yf(r,p,g)],u=t.filter(({a:p,b:g})=>i(p)&&i(g)).slice(0,s).map(({a:p,b:g,together:w})=>({together:w,a:o.get(p)?.path??"",b:o.get(g)?.path??"",joined:h(p,g)})),d=u.filter(p=>p.joined==="no arrow at all").length,m=u.map(p=>`<tr${p.joined==="no arrow at all"?' class="hidden"':""}><td>${p.together}</td><td><code>${Ws(p.a)}</code></td><td><code>${Ws(p.b)}</code></td><td>${p.joined}</td></tr>`).join(""),f=`The ${u.length} pairs of files that changed together most, the tests and the sweeps left out, and what joins them in the source now. ${d} of them ${d===1?"has":"have"} no arrow between them, near or far.`;return`<figure class="changes-figure"><table class="together"><thead><tr><th>commits</th><th>one file</th><th>and the other</th><th>between them</th></tr></thead><tbody>${m}</tbody></table><figcaption>${f}</figcaption></figure>`}const Fh=560,fo=400,Be={left:44,right:16,top:12,bottom:44},$y=[0,1,2,5,10,20,50,100],yi=3,po=t=>`${Math.round(t*10)/10}`,bi=t=>t.length>1?`${t.slice(0,-1).join(", ")} and ${t.at(-1)}`:t[0]??"";function xy(t,e){const n=new Map(e.filter(k=>!k.test&&k.went===void 0).map(k=>[k.id,k.path])),s=[...t].flatMap(([k,x])=>{const S=n.get(k);return S===void 0?[]:[{path:S,...x}]}),o=Math.max(1,...s.map(({expected:k,actual:x})=>Math.max(k,x))),[a,i]=[Fh-Be.left-Be.right,fo-Be.top-Be.bottom],r=k=>Be.left+Math.sqrt(k/o)*a,l=k=>Be.top+i-Math.sqrt(k/o)*i,h=s.filter(({expected:k,actual:x})=>x>=2*k&&x-k>=2).sort((k,x)=>x.actual-x.expected-(k.actual-k.expected)),c=s.filter(({expected:k,actual:x})=>x<=k/2&&k-x>=1).sort((k,x)=>x.expected-x.actual-(k.expected-k.actual)),u=[...s].sort((k,x)=>x.expected-k.expected).slice(0,yi),d=$y.filter(k=>k<=o).map(k=>`<text x="${O(r(k))}" y="${O(fo-Be.bottom+14)}" text-anchor="middle">${k}</text><text x="${O(Be.left-6)}" y="${O(l(k)+3)}" text-anchor="end">${k}</text>`).join(""),m=s.map(k=>`<circle class="file${h.includes(k)?" above":c.includes(k)?" below":""}" cx="${O(r(k.expected))}" cy="${O(l(k.actual))}" r="3.2"><title>${A(`${k.path}: ${k.actual} changes, ${po(k.expected)} from its ground`)}</title></circle>`).join(""),f=(k,x,S)=>{const $=l(k.actual)+(x==="above"?-4:12)+S*11,M=$>Be.top+i-3?l(k.actual)-6-S*11:$;return`<text class="name ${x}" x="${O(r(k.expected)+6)}" y="${O(M)}">${A(k.path.split("/").pop()??k.path)}</text>`},p=[...h.slice(0,2).map((k,x)=>f(k,"above",x)),...c.slice(0,2).map((k,x)=>f(k,"below",x))].join(""),g=`<svg class="ground" viewBox="0 0 ${Fh} ${fo}" role="img" aria-label="Every file by the changes its ground would lead one to expect and the changes it had"><rect class="frame" x="${Be.left}" y="${Be.top}" width="${a}" height="${i}"/><line class="even" x1="${O(r(0))}" y1="${O(l(0))}" x2="${O(r(o))}" y2="${O(l(o))}"/><text class="even-name" x="${O(r(o*.62))}" y="${O(l(o*.62)+14)}">as its ground would lead one to expect</text>${m}${p}${d}<text class="axis" x="${O(Be.left+a/2)}" y="${fo-8}" text-anchor="middle">what its ground would lead one to expect, in changes</text><text class="axis" transform="translate(12 ${O(Be.top+i/2)}) rotate(-90)" text-anchor="middle">the changes it had</text></svg>`,w=[`The files whose ground would lead one to expect the most changes: ${bi(u.map(k=>`${k.path} (${po(k.expected)})`))}.`,h.length>0?`The ones that changed far more than theirs would: ${bi(h.slice(0,yi).map(k=>`${k.path} (${k.actual} against ${po(k.expected)})`))}.`:"",c.length>0?`The ones that changed far less: ${bi(c.slice(0,yi).map(k=>`${k.path} (${k.actual} against ${po(k.expected)})`))}.`:""].filter(Boolean).join(" "),b=(k,x)=>`<span class="key dot ${k}"></span>${x}`,v=`<p class="changes-legend">${b("above","changed far more than its ground would lead one to expect")}${b("below","far less")}${b("even","about as much")}</p>`;return`<figure class="changes-figure">${g}${v}<figcaption>${A(w)}</figcaption></figure>`}function Vr(t,e){const{ids:n,weights:s}=Dt(t),o=l=>[...s.get(l)?.values()??[]].reduce((h,c)=>h+c,0),a=n.reduce((l,h)=>l+o(h),0);if(a===0)return 0;const i=new Map,r=new Map;for(const l of n){const h=e.get(l)??-1-l;r.set(h,(r.get(h)??0)+o(l));for(const[c,u]of s.get(l)??[])(e.get(c)??-1-c)===h&&i.set(h,(i.get(h)??0)+u)}return[...r].reduce((l,[h,c])=>l+(i.get(h)??0)/a-(c/a)**2,0)}const Sy=720,Rh=240,Dh=20,Wh=12,Hh=3,vi=3,Ty={platform:"frame",features:"feature"};function My(t,e){const n=new Map(t.modules.map(v=>[v.id,v.path])),s=new Map;for(const[v,k]of e){const x=he(n.get(v)??""),S=s.get(k)??new Map;S.set(x,(S.get(x)??0)+1),s.set(k,S)}const o=[...s.values()].map(v=>({boxes:[...v].sort((k,x)=>x[1]-k[1]||k[0].localeCompare(x[0])),files:[...v.values()].reduce((k,x)=>k+x,0)})).sort((v,k)=>k.files-v.files||(v.boxes[0]?.[0]??"").localeCompare(k.boxes[0]?.[0]??"")),a=o.filter(v=>v.files>=Hh),i=Math.max(1,...a.map(v=>v.files)),r=a.map((v,k)=>{const x=6+k*Dh;let S=0;const $=v.boxes.map(([C,N])=>{const j=N/i*Rh,F=`<rect class="part ${Ty[yt(C)]??"root"}" x="${O(S)}" y="${O(x)}" width="${O(Math.max(1,j-2))}" height="${Wh}" rx="2"><title>${A(`${C}: ${N}`)}</title></rect>`;return S+=j,F}).join(""),M=v.boxes.slice(0,vi).map(([C,N])=>`${C.split("/").pop()} ${N}`).join(", "),I=v.boxes.length>vi?` and ${v.boxes.length-vi} more`:"";return`${$}<text class="group" x="${Rh+12}" y="${O(x+Wh-2)}">${A(`${U(v.files,"file")}: ${M}${I}`)}</text>`}).join(""),l=6+a.length*Dh+4,h=`<svg class="groups" viewBox="0 0 ${Sy} ${l}" role="img" aria-label="The groups the arrows make of the files, each as the boxes its files are in">${r}</svg>`,c=new Map(t.modules.filter(v=>!v.test).map(v=>[v.id,he(v.path)])),u=[...new Set(c.values())],d=new Map([...c].map(([v,k])=>[v,u.indexOf(k)])),m=new Map;for(const v of c.values())m.set(v,(m.get(v)??0)+1);const f=[...m.keys()].filter(v=>yt(v)==="features"&&v.includes("/")&&!v.endsWith(".ts")),p=f.filter(v=>o.some(k=>k.boxes.length===1&&k.boxes[0]?.[0]===v&&k.files===m.get(v))),g=o.length-a.length,w=`The arrows alone, with no box said, gather the ${U(e.size,"file")} that ship into ${U(o.length,"group")}${g>0?`, ${U(g,"group")} of fewer than ${Hh} files among them, not drawn`:""}. ${p.length} of the ${U(f.length,"feature")} ${p.length===1?"is a group to itself":"are a group to themselves"}: all of ${p.length===1?"its":"their"} files, and nothing else. Drawn as the boxes say, the source has a modularity of ${Vr(t,d).toFixed(2)}; drawn as the arrows would, ${Vr(t,e).toFixed(2)}.`,b=(v,k)=>`<span class="key ${v}"></span>${k}`;return`<figure class="changes-figure">${h}<p class="changes-legend">${b("frame","a box of the frame")}${b("feature","a feature")}${b("root","the top of the source")}</p><figcaption>${A(w)}</figcaption></figure>`}function Ay(t,e,n,s=12,o=e){const a=t.filter(c=>!c.test&&c.went===void 0).sort((c,u)=>u.changed.length-c.changed.length||u.lines-c.lines||c.path.localeCompare(u.path)).slice(0,s),i=c=>n?.lines[c.path],r=a.map(c=>{const u=i(c);return`<tr><td><code>${Ws(c.path)}</code></td><td>${c.changed.length}</td><td>${c.lines}</td><td>${u===void 0?"–":`${Math.round(u)}%`}</td><td>${vf(c,e,o)}</td></tr>`}).join(""),l=a.filter(c=>i(c)===0).length,h=[`The ${a.length} files changed most, each one's life on the same line of commits, from the first to the last: a dot where it was written, and a mark for every commit that changed it.`,n?`${l} of them ${l===1?"has":"have"} no line a test runs.`:""].join(" ");return`<figure class="changes-figure"><table class="hotspots"><thead><tr><th>file</th><th>changes</th><th>lines</th><th>tests run</th><th>its life, commit by commit</th></tr></thead><tbody>${r}</tbody></table><figcaption>${h.trim()}</figcaption></figure>`}const ki={width:440,height:290},ge={left:52,right:428,top:14,bottom:238},Xr={width:250,height:214,bar:130},Oy=[1,2,5,10,20,50,100,200,500],Ey=[1,.1,.01,.001],qh=t=>t>=10?`${Math.round(t)}`:t.toFixed(1),Oa=t=>t.split("/").pop()??t;function zh(t){const e=new Map;for(const s of t)s>0&&e.set(s,(e.get(s)??0)+1);let n=[...e.values()].reduce((s,o)=>s+o,0);return[...e].sort((s,o)=>s[0]-o[0]).map(([s,o])=>{const a={degree:s,files:n};return n-=o,a})}function Ea(t,e){const n=Math.max(0,...t);return{degree:n,path:e[t.indexOf(n)]?.path??""}}function Gh(t,e,n,s,o){const a=Math.max(n,s)||1,i=(r,l,h,c)=>{const u=Math.max(1.5,r/a*Xr.bar);return`<rect class="bar ${l}" x="4" y="${h}" width="${O(u)}" height="11" rx="2"/><text class="value" x="${O(4+u+6)}" y="${h+9}">${o(r)} ${c}</text>`};return`<text class="pair" x="4" y="${t}">${e}</text>${i(n,"mine",t+7,"here")}${i(s,"chance",t+22,"at random")}`}function Iy(t,e){const n=Math.max(2,...t.neededBy,...t.needs),s=Math.max(2,t.files),o=u=>ge.left+Math.log(u)/Math.log(n)*(ge.right-ge.left),a=u=>ge.top+-Math.log(u)/Math.log(s)*(ge.bottom-ge.top),i=(u,d,m)=>{const f=u.map(({degree:w,files:b})=>`${O(o(w))},${O(a(b/t.files))}`),p=f.length>1?`<polyline class="tail ${d}" points="${f.join(" ")}"/>`:"",g=u.map(({degree:w,files:b})=>`<circle class="dot ${d}" cx="${O(o(w))}" cy="${O(a(b/t.files))}" r="3"><title>${m} ${w} or more: ${U(b,"file")}, ${ye(b,t.files)}</title></circle>`).join("");return p+g},[r,l]=[Ea(t.neededBy,e),Ea(t.needs,e)],h=[{end:r,kind:"in",words:`${Oa(r.path)}, needed by ${r.degree}`},{end:l,kind:"out",words:`${Oa(l.path)}, needing ${l.degree}`}].filter(({end:u})=>u.degree>0).map(({kind:u,words:d},m)=>`<circle class="dot ${u}" cx="${ge.right-9}" cy="${ge.top+13+m*15}" r="3"/><text class="end" x="${ge.right-17}" y="${ge.top+16.5+m*15}" text-anchor="end">${A(d)}</text>`).join(""),c=Oy.filter(u=>u<=n).map(u=>`<text class="tick" x="${O(o(u))}" y="${ge.bottom+14}" text-anchor="middle">${u}</text>`).join("")+Ey.filter(u=>u>=1/s).map(u=>`<text class="tick" x="${ge.left-6}" y="${O(a(u)+3)}" text-anchor="end">${u*100}%</text>`).join("");return`<svg class="network tails" viewBox="0 0 ${ki.width} ${ki.height}" role="img" aria-label="The share of files needed by so many others or more, and the share needing so many or more, on log scales"><rect class="frame" x="${ge.left}" y="${ge.top}" width="${ge.right-ge.left}" height="${ge.bottom-ge.top}"/>${c}${i(zh(t.needs),"out","needing")}${i(zh(t.neededBy),"in","needed by")}${h}<text class="axis" x="${(ge.left+ge.right)/2}" y="${ki.height-22}" text-anchor="middle">how many others: needed by, or needing (a log scale)</text><text class="axis" transform="translate(12 ${(ge.top+ge.bottom)/2}) rotate(-90)" text-anchor="middle">the share of files (a log scale)</text></svg>`}function Cy(t){return`<svg class="network chance" viewBox="0 0 ${Xr.width} ${Xr.height}" role="img" aria-label="The network's clustering and paths against a random network as big"><text class="side-title" x="4" y="22">against a random network as big</text>`+Gh(52,"clustering",t.clustering,t.randomClustering,e=>e.toPrecision(2))+Gh(112,"mean way between two files, in arrows",t.meanPath,t.randomPath,e=>e.toFixed(2))+`<text class="pair" x="4" y="176">small-world-ness</text><text class="hero" x="4" y="206">${t.smallWorld.toFixed(1)}</text></svg>`}function Ny(t){const e=jl(t),n=t.modules.filter(h=>!h.test),s=e.randomPath>0&&e.meanPath>0,[o,a]=[Ea(e.neededBy,n),Ea(e.needs,n)],i=e.neededBy.filter(h=>h<=2).length,r=e.arrows===0?`The ${U(e.files,"file")} that ship need nothing of each other yet.`:`Of the ${U(e.files,"file")} that ship, ${ye(i,e.files)} are needed by two others or fewer, and ${Oa(o.path)} is needed by ${o.degree}, the most; ${Oa(a.path)} needs ${a.degree}, the most. `+(s?`The network is ${qh(e.clustering/e.randomClustering)} times as clustered as a random network of as many files and links, and the ways between its files are ${qh(e.meanPath/e.randomPath)} times as long: a small-world-ness of ${e.smallWorld.toFixed(1)}.`:"It has too few links yet to set against a random network."),l=(h,c)=>`<span class="key ${h}"></span>${c}`;return`<figure class="changes-figure"><div class="network-drawings">${Iy(e,n)}${s?Cy(e):""}</div><p class="changes-legend">${l("needed-by","needed by so many or more")}${l("needing","needing so many or more")}</p><figcaption>${A(r)}</figcaption></figure>`}const _h=240,go=36,wo=4,jy=new Intl.DateTimeFormat("en-GB",{day:"numeric",month:"long",year:"numeric",timeZone:"Europe/Madrid"}),Wn=[{key:"againstStability",name:"arrows against stability",counts:"box arrows from a box to one less stable than itself, by Robert C. Martin's measure; the composition's aside, which has to point at every feature",said:t=>`${t} box ${t===1?"arrow":"arrows"} against stability`},{key:"deepestCore",name:"deepest core",counts:"how deep the knot of files goes: what is left when every file with fewer links than that is taken away, again and again",said:t=>`a core ${t} deep`},{key:"tallestStack",name:"tallest stack",counts:"the longest chain of what needs what, in arrows",said:t=>`a stack ${t} ${t===1?"arrow":"arrows"} tall`},{key:"untested",name:"untested files",counts:"files that ship with something in them to run that no test imports",said:t=>`${t} ${t===1?"file":"files"} with something to run that no test imports`}],Ya=t=>t.length>1?`${t.slice(0,-1).join(", ")} and ${t.at(-1)}`:t[0]??"",Zr=t=>Ya(Wn.map(({key:e,said:n})=>n(t[e]??0))),Qr=t=>jy.format(new Date(t??""));function Ly(t,e,n,s,o){const a=Math.max(1,...t,...e.filter(c=>c!==null)),i=c=>wo+c/Math.max(1,t.length-1)*(_h-wo*2),r=c=>go-wo-c/a*(go-wo*2),l=(c,u)=>t.slice(c,u+1).map((d,m)=>`${O(i(c+m))},${O(r(d))}`).join(" ");let h="";if(s!==null){h=`M${O(i(s))} ${O(r(e[s]??0))}`;for(let c=s+1;c<e.length;c+=1)h+=` H${O(i(c))} V${O(r(e[c]??0))}`;h+=" h0.1"}return`<svg class="ratchet-line" viewBox="0 0 ${_h} ${go}" role="img" aria-label="${o}: measured at every commit, and held by the ratchet from where it began">`+(s===null?"":`<line class="began" x1="${O(i(s))}" x2="${O(i(s))}" y1="0" y2="${go}"/><path class="held-band" d="${h}"/>`)+`<polyline class="after" points="${l(n,t.length-1)}"/><polyline class="measured" points="${l(0,n)}"/><circle class="now" cx="${O(i(n))}" cy="${O(r(t[n]??0))}" r="2.5"/></svg>`}function Py(t,e,n,s){if(!e)return n===null?"":`The ratchet began on ${Qr(s[n])}, after this commit.`;const o=Wn.filter(({key:i})=>t[i]!==(e[i]??t[i]));if(o.length===0)return`At this commit, the ratchet holds ${Zr(e)}, and the source measures the same.`;const a=o.map(({key:i,said:r})=>`${r(t[i])}, ${t[i]>(e[i]??0)?"above":"below"} what it holds`);return`At this commit, the ratchet holds ${Zr(e)}; the source measures ${Ya(a)}.`}function By(t,e,n,s){const o=t.slice(s,n+1).flatMap((i,r)=>{const l=e[s+r],h=Wn.filter(({key:c})=>l&&i[c]>(l[c]??i[c]));return h.length>0?[h]:[]});if(o.length===0)return"At no commit since it began has the source measured more than the ratchet held.";const a=Wn.filter(i=>o.some(r=>r.includes(i))).map(({name:i})=>`the ${i}`);return`At ${U(o.length,"commit")} since it began, the source measured more than the ratchet held: ${Ya(a)}.`}function Fy(t,e,n){const s=[];return t.slice(0,e+1).forEach((o,a)=>{const i=t[a-1]??null;if(!o||JSON.stringify(o)===JSON.stringify(i))return;if(!i){s.push(`${Qr(n[a])}: began, holding ${Zr(o)}`);return}const r=Wn.filter(({key:c})=>o[c]!==i[c]),l=r.filter(({key:c})=>(o[c]??0)<(i[c]??0)).length,h=l===r.length?"tightened":l===0?"loosened":"changed";s.push(`${Qr(n[a])}: ${h}, ${Ya(r.map(({key:c,name:u})=>`the ${u} from ${i[c]} to ${o[c]}`))}`)}),s.length>0?`<p class="ratchet-log-title">How the ratchet went</p><ol class="ratchet-log">${s.map(o=>`<li>${o}</li>`).join("")}</ol>`:""}function Ry(t,e,n,s){const o=t[e]??t.at(-1);if(!o)return"";const a=n.findIndex(c=>c!==null),i=a<0?null:a,r=Wn.map(({key:c,name:u,counts:d})=>{const m=n.map(f=>f?f[c]??null:null);return`<tr><td><strong>${u}</strong><br><span class="ratchet-counts">${d}</span></td><td>${Ly(t.map(f=>f[c]),m,e,i,u)}</td><td class="held">${m[e]??"–"}</td><td class="now">${o[c]}</td></tr>`}).join(""),l=[Py(o,n[e]??null,i,s),i!==null&&e>=i?By(t,n,e,i):""].filter(Boolean).join(" "),h=(c,u)=>`<span class="key ${c}"></span>${u}`;return`<figure class="changes-figure"><table class="ratchet"><thead><tr><th>what the ratchet holds</th><th>over the history</th><th>held</th><th>measured</th></tr></thead><tbody>${r}</tbody></table><p class="changes-legend">${h("ratchet-measured","measured at every commit")}${h("ratchet-held","held by the ratchet")}</p>${Fy(n,e,s)}${l?`<figcaption>${l}</figcaption>`:""}</figure>`}function Ja(t){if(t<=0)return[0];const e=10**Math.floor(Math.log10(t)),n=t/e>=5?e:t/e>=2?e/2:e/5,s=[];for(let o=0;o<=t;o+=n)s.push(Math.round(o*100)/100);return s}const $i=600,yo=150,dt={top:12,right:12,bottom:22,left:40},Dy=3,Uh=new WeakMap,Wy=t=>{const e=Uh.get(t);if(e!==void 0)return e;const n=jf(t);return Uh.set(t,n),n};function Hy(t,e){const n=t.slice(0,e+1),s=n.map(Wy),o=Math.max(.01,...s),a=p=>dt.left+p/Math.max(1,t.length-1)*($i-dt.left-dt.right),i=p=>dt.top+(1-p/o)*(yo-dt.top-dt.bottom),r=s.map((p,g)=>`${O(a(g))},${O(i(p))}`).join(" "),l=Ja(Math.round(o*1e3)/10).map(p=>p/100).map(p=>`<line class="grid" x1="${dt.left}" x2="${$i-dt.right}" y1="${O(i(p))}" y2="${O(i(p))}"/><text x="${dt.left-6}" y="${O(i(p)+3)}" text-anchor="end">${ye(p,1)}</text>`).join(""),h=`<svg class="reach" viewBox="0 0 ${$i} ${yo}" role="img" aria-label="The share of the source a change to one file could reach, commit by commit">${l}<polyline class="reach" points="${r}"/><text x="${O(a(0))}" y="${yo-6}">the first commit</text><text x="${O(a(t.length-1))}" y="${yo-6}" text-anchor="end">the last</text></svg>`,c=n.at(-1)??{modules:[],dependencies:[]},u=new Map(c.modules.map(p=>[p.id,p.path])),m=[...Nl(c)].sort((p,g)=>g[1]-p[1]||(u.get(p[0])??"").localeCompare(u.get(g[0])??"")).slice(0,Dy).map(([p,g])=>`${u.get(p)}, whose change could reach ${U(g,"file")}`),f=`In theory a change to one file could reach ${ye(s.at(-1)??0,1)} of the source, on average; at the first commit, ${ye(s[0]??0,1)}. The farthest reaching: ${m.length>1?`${m.slice(0,-1).join("; ")}; and ${m.at(-1)}`:m[0]??"none"}.`;return`<figure class="changes-figure">${h}<figcaption>${A(f)}</figcaption></figure>`}function Yh(t,e){const[n,s]=[ye(t.carried,t.changes),ye(e.carried,e.changes)],[o,a]=[t.carried/Math.max(1,t.changes),e.carried/Math.max(1,e.changes)];return{how:n===s?"as often":o<a?"less often":"more often",shares:`${n} against ${s}`}}function qy(t){const{most:e}=t;if(!e||e.changes*2<=t.changes)return"";const n={changes:t.changes-e.changes,carried:t.carried-e.carried};return` But ${e.changes} of those ${t.changes} were changes to one file, ${A(e.path)}, and carried ${ye(e.carried,e.changes)}; the rest carried ${ye(n.carried,n.changes)}.`}function zy(t){const e=(i,r)=>t.find(l=>l.across===i&&l.typeOnly===r)??{across:i,typeOnly:r,changes:0,carried:0,most:null},n=i=>`<td>${ye(i.carried,i.changes)} · ${i.carried} of ${i.changes}</td>`,s=(i,r)=>`<tr><th scope="row">${r}</th>${n(e(i,!1))}${n(e(i,!0))}</tr>`,o=Yh(e(!0,!0),e(!0,!1)),a=Yh(e(!1,!0),e(!1,!1));return`<figure class="changes-figure"><table class="ripples"><thead><tr><th></th><th>onto a value</th><th>onto only a type</th></tr></thead><tbody>${s(!1,"inside a box")}${s(!0,"across two boxes")}</tbody></table><figcaption>Across boxes, an arrow onto a type carried a change ${o.how} ${o.how==="as often"?"as":"than"} one onto a value: ${o.shares}.${qy(e(!0,!0))} Inside a box, ${a.how}: ${a.shares}.</figcaption></figure>`}function Gy(t,e){const n=a=>(a.went??e)-1-a.born,s=Math.max(0,...t.map(n)),o=[];for(let a=1,i=1;a<=s;a=i+1,i*=2){const r=Math.min(i,s),l=t.reduce((c,u)=>c+Math.max(0,Math.min(r,n(u))-a+1),0),h=t.reduce((c,u)=>c+u.changed.filter(d=>d-u.born>=a&&d-u.born<=r).length,0);o.push({from:a,to:r,lived:l,changed:h})}return o}const bo=600,xi=190,_t={top:18,right:8,bottom:36,left:8},_y=34,Uy=({from:t,to:e})=>t===e?`${t}`:`${t}–${e}`,Jh=t=>t.reduce((e,n)=>({lived:e.lived+n.lived,changed:e.changed+n.changed}),{lived:0,changed:0});function Yy(t,e){const n=t.filter(w=>!w.test),s=Gy(n,e),o=w=>w.lived>0?w.changed/w.lived:0,a=Math.max(1e-4,...s.map(o)),i=(bo-_t.left-_t.right)/Math.max(1,s.length),r=Math.min(_y,i*.6),l=xi-_t.bottom,h=s.map((w,b)=>{const v=o(w)/a*(l-_t.top),[k,x]=[_t.left+i*b+(i-r)/2,l-v];return`<rect class="bar" x="${O(k)}" y="${O(x)}" width="${O(r)}" height="${O(v)}" rx="2"><title>${w.changed} of ${w.lived}</title></rect><text class="value" x="${O(k+r/2)}" y="${O(x-4)}" text-anchor="middle">${ye(w.changed,w.lived)}</text><text class="age" x="${O(k+r/2)}" y="${O(l+13)}" text-anchor="middle">${Uy(w)}</text>`}).join(""),c=`<svg class="settling" viewBox="0 0 ${bo} ${xi}" role="img" aria-label="The share of commits that changed a file, by how many commits old it was"><line class="base" x1="${_t.left}" x2="${bo-_t.right}" y1="${O(l)}" y2="${O(l)}"/>${h}<text class="axis" x="${bo/2}" y="${xi-6}" text-anchor="middle">its age: the commits since the one that wrote it</text></svg>`,u=n.filter(w=>w.went===void 0),d=u.filter(w=>w.changed.length===0).length,m=Jh(s.filter(w=>w.to<=2)),f=Jh(s.filter(w=>w.from>8)),p=[`${d} of the ${U(u.length,"file")} that ship have not changed since the commit that wrote them.`];if(m.lived>0){const w=f.lived>0?`, and in ${ye(f.changed,f.lived)} of those after its eighth`:"";p.push(`A file changed in ${ye(m.changed,m.lived)} of the first two commits it lived through${w}.`)}const g=p.join(" ");return`<figure class="changes-figure">${c}<figcaption>${g}</figcaption></figure>`}const Kh=560,vo=420,Qe={left:46,right:14,top:14,bottom:44},Jy=2.5,Pt=t=>t.changes/Math.max(1,t.files),Bf=t=>`${Math.round(t*10)/10}`,Ky=t=>Math.abs(t.abstractness+(t.instability??0)-1),Ff=t=>t.instability!==null&&t.abstractness+t.instability<.5,Rf=t=>t.filter(e=>Ff(e)&&e.changes>0).sort((e,n)=>Pt(n)-Pt(e)||n.changes-e.changes);function Vy(t){const[e,n]=[Kh-Qe.left-Qe.right,vo-Qe.top-Qe.bottom],s=d=>Qe.left+d*e,o=d=>Qe.top+(1-d)*n,a=(d,m)=>`<polygon class="zone ${d}" points="${m.map(([f,p])=>`${O(s(f))},${O(o(p))}`).join(" ")}"/>`,r=t.filter(d=>d.instability!==null).sort((d,m)=>Pt(d)-Pt(m)||m.files-d.files).map(d=>{const m=`${d.box}: needed by ${U(d.neededBy,"file")} elsewhere, needs ${d.needs}; ${U(d.changes,"change")} to its ${U(d.files,"file")}`;return`<circle class="box" data-box="${A(d.box)}" cx="${O(s(d.instability??0))}" cy="${O(o(d.abstractness))}" r="${O(2.5+Math.sqrt(d.files)*.9)}" style="--v:${Math.min(1,Pt(d)/Jy).toFixed(2)}"><title>${A(m)}</title></circle>`}).join(""),l=Rf(t).slice(0,4).sort((d,m)=>m.abstractness-d.abstractness||(d.instability??0)-(m.instability??0)).map((d,m)=>({box:d,x:s(.17),y:o(.44)+m*14})),h=l.map(({box:d,x:m,y:f})=>`<line class="leader" x1="${O(m-3)}" y1="${O(f-3)}" x2="${O(s(d.instability??0))}" y2="${O(o(d.abstractness))}"/>`).join(""),c=l.map(({box:d,x:m,y:f})=>`<text class="name" x="${O(m)}" y="${O(f)}">${A(d.box)}</text>`).join(""),u=[0,.5,1].map(d=>`<text x="${O(s(d))}" y="${O(vo-Qe.bottom+14)}" text-anchor="middle">${d}</text>${d===0?"":`<text x="${O(Qe.left-6)}" y="${O(o(d)+3)}" text-anchor="end">${d}</text>`}`).join("");return`<svg class="stability" viewBox="0 0 ${Kh} ${vo}" role="img" aria-label="Every box by how unstable and how abstract it is, and how often it changed">`+a("pain",[[0,0],[.5,0],[0,.5]])+a("useless",[[1,1],[.5,1],[1,.5]])+`<rect class="frame" x="${Qe.left}" y="${Qe.top}" width="${e}" height="${n}"/><line class="sequence" x1="${O(s(0))}" y1="${O(o(1))}" x2="${O(s(1))}" y2="${O(o(0))}"/><text class="zone-name" x="${O(s(.01))}" y="${O(o(.5)-5)}">zone of pain</text><text class="zone-name" x="${O(s(.99))}" y="${O(o(.5)+13)}" text-anchor="end">zone of uselessness</text><text class="zone-name" transform="translate(${O(s(.62))} ${O(o(.38)-6)}) rotate(${O(Math.atan2(n,e)*180/Math.PI)})" text-anchor="middle">the main sequence</text>${h}${r}${c}${u}<text class="axis" x="${O(s(.5))}" y="${vo-8}" text-anchor="middle">instability: how little needs it, so how free it is to change</text><text class="axis" transform="translate(12 ${O(o(.5))}) rotate(-90)" text-anchor="middle">abstractness: its files of nothing but types</text></svg>`}function Xy(t){const[e]=t;if(!e)return" No arrow between boxes goes against his rule of stable dependencies.";const n=new Map;for(const{from:i}of t)n.set(i,(n.get(i)??0)+1);const[s,o=0]=[...n].sort((i,r)=>r[1]-i[1])[0]??[],a=s&&o*2>t.length?` ${o} of them leave ${s}.`:"";return` ${U(t.length,"arrow")} between boxes ${t.length===1?"goes":"go"} from a box to a less stable one, against his rule of stable dependencies; the steepest, from ${e.from} to ${e.to}.${a}`}function Zy(t){const e=t.filter(Ff).length,n=Rf(t).map((o,a)=>`${o.box} (${Bf(Pt(o))}${a===0?` ${Pt(o)===1?"change":"changes"} a file`:""})`),s=n.length>1?`${n.slice(0,-1).join(", ")} and ${n.at(-1)}`:n[0]??"none of them";return`${U(e,"box","boxes")} ${e===1?"stands":"stand"} in the zone of pain. The ones there that have changed, the most first: ${s}.`}function Qy(t){return`<details class="numbers"><summary>every box's figures</summary><table><thead><tr><th>box</th><th>files</th><th>needed by</th><th>needs</th><th>I</th><th>A</th><th>D</th><th>changes a file</th></tr></thead><tbody>${[...t].sort((n,s)=>n.box.localeCompare(s.box)).map(n=>`<tr><td><code>${Ws(n.box)}</code></td><td>${n.files}</td><td>${n.neededBy}</td><td>${n.needs}</td><td>${n.instability===null?"–":n.instability.toFixed(2)}</td><td>${n.abstractness.toFixed(2)}</td><td>${n.instability===null?"–":Ky(n).toFixed(2)}</td><td>${Bf(Pt(n))}</td></tr>`).join("")}</tbody></table></details>`}function eb(t,e=[]){return`<figure class="changes-figure">${Vy(t)}<figcaption>${Zy(t)}${Xy(e)}</figcaption>${Qy(t)}</figure>`}function tb({tested:t,withTest:e,untested:n}){return`<figure class="changes-figure tested"><p class="figure-number"><strong>${ye(e,t)}</strong> of the changes to a file a test imports came with its test</p><figcaption>${e} of the ${t} changes to a file a test imports came with a change to that test, or a new one, in the same commit. Another ${n} changes went to files with something to run that no test imports.</figcaption></figure>`}function nb(t,e,n=fn){const s=[!1,!0].flatMap(o=>[!1,!0].map(a=>({across:o,typeOnly:a,changes:0,carried:0,heads:new Map})));return t.changes.forEach((o,a)=>{const i=e[a-1];if(!i||o.changed.length===0||o.changed.length>n)return;const r=new Map(i.modules.filter(c=>!c.test).map(c=>[c.id,c.path])),l=new Set(o.changed),h=new Set(o.removed);for(const{from:c,to:u,typeOnly:d}of i.dependencies){const[m,f]=[r.get(c),r.get(u)];if(m===void 0||f===void 0||h.has(c)||!l.has(u))continue;const p=he(m)!==he(f),g=s.find(v=>v.across===p&&v.typeOnly===d);if(!g)continue;const w=l.has(c)?1:0,b=g.heads.get(u)??{changes:0,carried:0};g.heads.set(u,{path:f,changes:b.changes+1,carried:b.carried+w}),g.changes+=1,g.carried+=w}}),s.map(({heads:o,...a})=>({...a,most:[...o.values()].sort((i,r)=>r.changes-i.changes||i.path.localeCompare(r.path))[0]??null}))}const sb=["main.ts","features/allFeatures.ts"];function ob(t){const e=new Set(sb.map(he));return Fl(Ys(t),_a(t,[])).filter(({from:n})=>!e.has(n))}function ab(t){const e=Bl(t);return t.modules.filter(n=>!n.test&&!n.typesOnly&&!e.has(n.id))}function ib(t){return{againstStability:ob(t).length,deepestCore:Math.max(0,...te.cores(t).values()),tallestStack:Math.max(0,...te.heights(t).values()),untested:ab(t).length}}const Vh=new WeakMap;function rb(t){const e=Vh.get(t);if(e)return e;const n=t.snapshots.map(ib);return Vh.set(t,n),n}function lb(t,e,n=fn){const s={tested:0,withTest:0,untested:0};return t.changes.forEach((o,a)=>{const i=e[a];if(!i||o.changed.length>n)return;const r=new Map(i.modules.map(c=>[c.id,c])),l=new Map;for(const{from:c,to:u}of i.dependencies)r.get(c)?.test&&!r.get(u)?.test&&l.set(u,[...l.get(u)??[],c]);const h=new Set([...o.changed,...o.added.map(([c])=>c)]);for(const c of o.changed){const u=r.get(c);if(!u||u.test||u.typesOnly)continue;const d=l.get(c)??[];d.length===0?s.untested+=1:(s.tested+=1,d.some(m=>h.has(m))&&(s.withTest+=1))}}),s}const hb={modules:[],dependencies:[]},He=(t,e)=>{const n=mn(t,e);return{...n,source:n.snapshots.at(-1)??hb}},Df={"change-matrix":(t,e)=>wy(t,e),"change-settling":(t,e)=>{const{history:n,lives:s}=He(t,e);return Yy(s,n.commits.length)},"change-hotspots":(t,e,n)=>{const{history:s,lives:o}=He(t,e),a=n?.sha===s.commits.at(-1)?.sha?n:null;return Ay(o,s.commits.length,a,12,t.history.commits.length)},"change-stability":(t,e)=>{const{history:n,source:s,lives:o}=He(t,e),a=_a(s,o,vt(n));return eb(a,Fl(Ys(s),a))},"change-cascade":(t,e)=>{const{history:n,snapshots:s,source:o}=He(t,e);return ay(Qw(n,s),jf(o))},"change-ripples":(t,e)=>{const{history:n,snapshots:s}=He(t,e);return zy(nb(n,s))},"change-together":(t,e)=>{const{history:n,lives:s,source:o}=He(t,e);return ky(wf(n),s,o)},"change-tests":(t,e)=>{const{history:n,snapshots:s}=He(t,e);return tb(lb(n,s))},"change-ground":(t,e)=>{const n=te.standings(t);return xy(El(n,Ga(n,e),e),He(t,e).lives)},"change-coupling":(t,e)=>Pf(He(t,e).source),"tangle-network":(t,e)=>Ny(He(t,e).source),"tangle-groups":(t,e)=>{const{source:n}=He(t,e);return My(n,te.groups(n))},"tangle-bridges":(t,e)=>{const{source:n}=He(t,e);return ny(n,te.bridges(n))},"tangle-reach":(t,e)=>Hy(t.snapshots,e),ratchet:(t,e)=>Ry(rb(t),e,ey(t.history),t.history.commits.map(n=>n.date))};function y(t,e={},...n){const s=document.createElement(t);for(const[o,a]of Object.entries(e))a===void 0||a===!1||(typeof a=="function"?s.addEventListener(o.slice(2).toLowerCase(),a):a===!0?s.setAttribute(o,""):s.setAttribute(o,String(a)));for(const o of n)o==null||o===!1||s.append(o);return s}function Js(t){let e=!0;if(typeof IntersectionObserver!="function")return{onScreen:()=>e,stop:()=>{}};const n=new IntersectionObserver(s=>{for(const o of s)e=o.isIntersecting},{rootMargin:"100px"});return n.observe(t),{onScreen:()=>e,stop:()=>n.disconnect()}}function Wf(t,e,n=new Set){return new Map(t.map(s=>[s.id,s.changed.filter(o=>o<=e&&!n.has(o)).length]))}const cb=6,Xh=2.2;function db(t,e){const n=new Map;for(const{from:s,to:o}of t.dependencies){const[a,i]=e==="neededBy"?[o,s]:[s,o];n.set(a,(n.get(a)??new Set).add(i))}return new Map([...n].map(([s,o])=>[s,o.size]))}function ub(t,e,n){if(e==="lines")return null;const s=e==="neededBy"||e==="needs"?db(t,e):n?.counts??new Map,o=Math.max(1,n?.most??0,...s.values());return new Map(t.modules.map(a=>[a.id,Xh+(cb-Xh)*Math.sqrt((s.get(a.id)??0)/o)]))}const mb={modules:[],dependencies:[]},fb={neededBy:"a ball as big as the files that need it",needs:"a ball as big as the files it needs",reachedBy:"a ball as big as all the files a change to it could reach",bridges:"a ball as big as it stands between the others",changes:"a ball as big as the commits that changed it so far",lines:"a ball as big as its lines"},pb={plain:"",heat:"warm as it changed lately, cooling by half every six commits",exposure:"warm as often as files that stood where it stood changed",stability:"as deep as its box is stable, by Robert C. Martin's measure, with the box arrows that go against it in red"},gb={1:"point at a file for what it needs and what needs it, keyed on the line over the picture",2:"point at a file for what it needs and what needs it, two arrows out",3:"point at a file for what it needs and what needs it, three arrows out",all:"point at a file for everything it needs and everything that needs it",group:"point at a file for its group: the files the arrows gather with it, whatever their box",together:"point at a file for what changed with it"};function wb(t){const e=Math.max(0,...t.values());return new Map([...t].map(([n,s])=>[n,e>0?s/e:0]))}function yb(t,e,n,s){const o={tones:null,ramp:null,against:new Set};if(n==="plain")return o;if(n==="heat")return{...o,ramp:"warm",tones:new Map([...Il(t.lives,e,void 0,vt(t.history))].map(([c,u])=>[c,Math.min(1,u)]))};if(n==="exposure"){const c=te.standings(t),u=El(c,Ga(c,e),e),d=new Set(s.modules.map(m=>m.id));return{...o,ramp:"warm",tones:wb(new Map([...u].filter(([m])=>d.has(m)).map(([m,{expected:f}])=>[m,f])))}}const a=mn(t,e),i=_a(s,a.lives,vt(a.history)),r=new Map(i.map(c=>[c.box,c.instability])),l=new Map(s.modules.flatMap(c=>{const u=r.get(he(c.path));return u==null?[]:[[c.id,1-u]]})),h=new Set(Fl(Ys(s),i).map(({from:c,to:u})=>`${c}>${u}`));return{tones:l,ramp:"cool",against:h}}function bb(t,e,n){const s=t.snapshots[e]??mb,o={changes:()=>{const l=vt(t.history);return{counts:Wf(t.lives,e,l),most:Math.max(0,...t.lives.map(h=>h.changed.filter(c=>!l.has(c)).length))}},reachedBy:()=>({counts:te.reach(s)}),bridges:()=>({counts:te.bridges(s)})},a=ub(s,n.sizing,o[n.sizing]?.()),i=n.together?bf(mn(t,e).history,s):[],r=[fb[n.sizing],pb[n.colour],n.together?"a warm thread for two files that changed together twice or more, dashed where no arrow joins them":"",gb[n.pointing]];return{sizes:a,...yb(t,e,n.colour,s),threads:i,groups:n.pointing==="group"?te.groups(s):null,said:r.filter(Boolean).join(" · ")}}const Ia=3,vb={1:1,2:2,3:3,all:1/0},Zh=t=>t.split("/").pop()??t,Qh=t=>t>Ia?` and ${t-Ia} more`:"";function kb(t,e,n,s,o){const a=o===void 0?"":` · tests run ${Math.round(o)}% of it`,i=`<code>${A(t)}</code> · `;if(e==="group"){const h=new Map;for(const d of n.tied){const m=he(s.get(d)??"");h.set(m,(h.get(m)??0)+1)}const c=[...h].sort((d,m)=>m[1]-d[1]||d[0].localeCompare(m[0])),u=c.slice(0,Ia).map(([d,m])=>`${Zh(d)} ${m}`).join(", ");return`${i}<span class="key group"></span>${A(`its group: ${n.tied.size} files in ${c.length} ${c.length===1?"box":"boxes"}: ${u}${Qh(c.length)}`)}${a}`}if(e==="together"){const h=n.partners.slice(0,Ia).map(([c,u])=>`${Zh(s.get(c)??"")} ${u}×`).join(", ");return`${i}<span class="key together"></span>${A(n.partners.length>0?`changed with ${h}${Qh(n.partners.length)}`:"changed with no file twice")}${a}`}const r=vb[e]??1,l=h=>{const c=[...h.values()].filter(u=>u===1).length;return r>1&&h.size>c?`${c} (${h.size} within ${Number.isFinite(r)?r:"any"})`:`${c}`};return`${i}<span class="key needs"></span>needs ${l(n.needs)} · <span class="key needed-by"></span>needed by ${l(n.neededBy)}${a}`}function $b(t,e,n,s){const o=(a,i)=>i===e?0:a.get(i);return t.flatMap(([a,i])=>{const[r,l]=[o(n,a),o(s,i)];return[...r!==void 0&&n.get(i)===r+1?[{from:a,to:i,kind:"needs",distance:r+1}]:[],...l!==void 0&&s.get(a)===l+1?[{from:a,to:i,kind:"neededBy",distance:l+1}]:[]]})}const xb={1:1,2:2,3:3,all:1/0};function Sb(t,e,n,s,o){const a={needs:new Map,neededBy:new Map,partners:[]};if(e==="group"){const h=s?.get(t);return{...a,tied:new Set([t,...[...s??[]].filter(([,c])=>c===h).map(([c])=>c)])}}if(e==="together"){const h=o.flatMap(({a:c,b:u,together:d})=>c===t?[[u,d]]:u===t?[[c,d]]:[]).sort((c,u)=>u[1]-c[1]||c[0]-u[0]);return{...a,partners:h,tied:new Set([t,...h.map(([c])=>c)])}}const i=xb[e]??1,r=Fs(n,t,i,"needs"),l=Fs(n,t,i,"neededBy");return{...a,needs:r,neededBy:l,tied:new Set([t,...r.keys(),...l.keys()])}}function ec(t){const e=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(t.trim())?.[1];if(!e)return null;const n=e.length===3?[...e].map(s=>s+s).join(""):e;return[0,2,4].map(s=>parseInt(n.slice(s,s+2),16))}function Tb(t,e){const n=Math.min(1,Math.max(0,e))*Math.max(0,t.length-1),s=Math.min(t.length-2,Math.floor(n)),[o,a]=[t[Math.max(0,s)]??"#000000",t[Math.max(0,s)+1]??t[0]??"#000000"],i=t.length>1?n-Math.max(0,s):0,[r,l]=[ec(o),ec(a)];return!r||!l?i<.5?o:a:`#${r.map((h,c)=>Math.round(h+((l[c]??h)-h)*i).toString(16).padStart(2,"0")).join("")}`}const tc=90,nc=15;function sc(t,e,n,s){const o=Math.min(s,.03333333333333333);t.vx+=((e-t.x)*tc-t.vx*nc)*o,t.vy+=((n-t.y)*tc-t.vy*nc)*o,t.x+=t.vx*o,t.y+=t.vy*o}const Mb=900,Ab=34,Ob=.02,oc=.004,ac=.82,Eb=100,Ib=12;function Hf(t,e,{width:n,height:s,heat:o=1}){const a=new Float64Array(t.length),i=new Float64Array(t.length);for(let l=0;l<t.length;l+=1){const h=t[l];for(let c=l+1;c<t.length;c+=1){const u=t[c];let d=h.x-u.x,m=h.y-u.y;d===0&&m===0&&([d,m]=[l%7-3||1,c%5-2||1]);const f=Math.max(Eb,d*d+m*m),p=Mb/f,g=Math.sqrt(f);a[l]=(a[l]??0)+d/g*p,i[l]=(i[l]??0)+m/g*p,a[c]=(a[c]??0)-d/g*p,i[c]=(i[c]??0)-m/g*p}}for(const[l,h]of e){const[c,u]=[t[l],t[h]];if(!c||!u)continue;const d=u.x-c.x,m=u.y-c.y,f=Math.hypot(d,m)||1,p=(f-Ab)*Ob;a[l]=(a[l]??0)+d/f*p,i[l]=(i[l]??0)+m/f*p,a[h]=(a[h]??0)-d/f*p,i[h]=(i[h]??0)-m/f*p}const r=Ib*o;t.forEach((l,h)=>{l.vx=(l.vx+(a[h]??0)+(n/2-l.x)*oc)*ac,l.vy=(l.vy+(i[h]??0)+(s/2-l.y)*oc)*ac;const c=Math.hypot(l.vx,l.vy);c>r&&([l.vx,l.vy]=[l.vx/c*r,l.vy/c*r]);const[u,d]=[l.x+l.vx,l.y+l.vy];l.x=Math.min(n,Math.max(0,u)),l.y=Math.min(s,Math.max(0,d)),l.x!==u&&(l.vx=0),l.y!==d&&(l.vy=0)})}const Si=760,ic=260,Cb=10,jt=(t,e,n,s=8)=>t+(e-t)*(1-Math.exp(-s*n)),Nb=(t,e,n)=>{t.x=jt(t.x,e.x,n),t.y=jt(t.y,e.y,n),t.width=jt(t.width,e.width,n),t.height=jt(t.height,e.height,n)};class jb{constructor(e,n){this.width=e,this.still=n}width;still;balls=new Map;boxes=new Map;bands=new Map;layout=null;mode="boxes";time=0;boxAlpha=1;fileLinks=[];hovered={};selected={};pointing="1";seen={tones:null,ramp:null,threads:[],against:new Set,groups:null};height=Si;get wanted(){const e=this.layout?.height??Si;return this.mode==="tangle"?Math.max(e,Si):e}reached=null;coverage=null;show(e,n,{untangling:s=!1,reached:o=null,coverage:a=null,sizes:i=null,changed:r=null,seen:l=null}={}){l&&(this.seen=l),this.reached=o,this.coverage=a,this.layout=n,this.mode==="tangle"&&(this.tangleClock=Math.min(this.tangleClock,1.2)),(this.still||this.balls.size===0)&&(this.height=this.wanted);const h=Math.max(0,...n.boxes.map(f=>f.rank)),c=new Map(n.boxes.map(f=>[f.name,f.rank])),u=new Set;for(const f of n.balls){u.add(f.id);const p=this.balls.get(f.id),g=s?(h-(c.get(f.box)??0))*.07+Math.random()*.12:0,w=i?.get(f.id)??f.radius;if(p)Object.assign(p,{leaving:!1,box:f.box,path:f.path,test:f.test,typesOnly:f.typesOnly,radius:w,wait:g}),r?.has(f.id)&&(p.touchedAt=this.time);else{const[b,v]=this.mode==="tangle"?[this.width/2+(Math.random()-.5)*80,this.height/2+(Math.random()-.5)*80]:[f.x,f.y];this.balls.set(f.id,{id:f.id,body:{x:b,y:v,vx:0,vy:0},size:{x:this.still?w:0,y:0,vx:0,vy:0},radius:w,alpha:this.still?1:0,leaving:!1,box:f.box,path:f.path,test:f.test,typesOnly:f.typesOnly,wait:g,trail:[],bornAt:this.time,touchedAt:-1/0})}}for(const[f,p]of this.balls)u.has(f)||(p.leaving=!0);const d=(f,p)=>{const g=new Set(p.map(w=>w.name));for(const w of p){const b={x:w.x,y:w.y,width:w.width,height:w.height},v=f.get(w.name);v?Object.assign(v,{target:b,leaving:!1,cyclic:w.cyclic??!1,label:w.label??w.name}):f.set(w.name,{...b,target:b,label:w.label??w.name,alpha:this.still?1:0,leaving:!1,cyclic:w.cyclic??!1})}for(const[w,b]of f)g.has(w)||(b.leaving=!0)};d(this.boxes,n.boxes),d(this.bands,n.bands);const m=new Map(n.balls.map((f,p)=>[f.id,p]));this.fileLinks=e.dependencies.flatMap(({from:f,to:p})=>m.has(f)&&m.has(p)?[[f,p]]:[])}setMode(e){e==="tangle"&&this.mode!=="tangle"&&(this.tangleClock=0),this.mode=e}tangleClock=0;get heat(){return Math.exp(-this.tangleClock/1.8)}step(e){this.time+=e,this.height=this.still?this.wanted:jt(this.height,this.wanted,e,6);const n=new Map(this.layout?.balls.map(s=>[s.id,s])??[]);if(this.boxAlpha=jt(this.boxAlpha,this.mode==="boxes"?1:0,e,5),this.mode==="tangle"){this.tangleClock+=e;const s=[...this.balls.entries()].filter(([,r])=>!r.leaving),o=new Map(s.map(([r],l)=>[r,l])),i=[...this.fileLinks,...this.seen.threads.map(({a:r,b:l})=>[r,l])].flatMap(([r,l])=>{const[h,c]=[o.get(r),o.get(l)];return h!==void 0&&c!==void 0?[[h,c]]:[]});Hf(s.map(([,r])=>r.body),i,{width:this.width,height:this.height,heat:this.heat})}for(const[s,o]of this.balls){const a=n.get(s);this.mode==="boxes"&&a&&(o.wait>0?o.wait-=e:this.still?Object.assign(o.body,{x:a.x,y:a.y,vx:0,vy:0}):sc(o.body,a.x,a.y,e)),sc(o.size,o.leaving?0:o.radius,0,e),o.alpha=jt(o.alpha,o.leaving?0:1,e,6);const i=Math.hypot(o.body.vx,o.body.vy);i>ic&&this.mode==="boxes"&&o.trail.push({x:o.body.x,y:o.body.y}),(o.trail.length>Cb||i<ic&&o.trail.length)&&o.trail.shift(),o.leaving&&o.alpha<.02&&this.balls.delete(s)}for(const s of[this.boxes,this.bands])for(const[o,a]of s)this.still?Object.assign(a,a.target):Nb(a,a.target,e),a.alpha=jt(a.alpha,a.leaving?0:1,e,6),a.leaving&&a.alpha<.02&&s.delete(o)}hit(e,n){for(const s of this.balls.values())if(Math.hypot(s.body.x-e,s.body.y-n)<=Math.max(5,s.size.x+2))return{path:s.path,box:s.box};if(this.mode==="boxes"){for(const[s,o]of this.boxes)if(e>=o.x&&e<=o.x+o.width&&n>=o.y&&n<=o.y+o.height)return{box:s}}return{}}draw(e,n){e.clearRect(0,0,this.width,this.height),e.lineCap="round";const s=.5+.5*Math.sin(this.time*4);e.font="bold 10px ui-monospace, Menlo, monospace";for(const c of this.bands.values())e.globalAlpha=c.alpha*this.boxAlpha*.9,e.setLineDash([2,4]),e.strokeStyle=n.rule,e.lineWidth=1,e.beginPath(),e.roundRect(c.x,c.y,c.width,c.height,6),e.stroke(),e.setLineDash([]),e.fillStyle=n.dim,e.fillText(c.label,c.x+8,c.y+12);e.font="9px ui-monospace, Menlo, monospace";const o=this.pointer;for(const[c,u]of this.boxes){const d=o.box===c||this.selected.box===c;e.globalAlpha=u.alpha*this.boxAlpha,e.fillStyle=n.sunken,e.strokeStyle=u.cyclic?n.warn:d?n.accent:n.rule,e.lineWidth=u.cyclic?1.5+s*1.5:d?1.5:1,u.cyclic&&(e.shadowColor=n.warn,e.shadowBlur=6+s*10),e.beginPath(),e.roundRect(u.x,u.y,u.width,u.height,4),e.fill(),e.stroke(),e.shadowBlur=0,e.fillStyle=d?n.accent:n.dim,e.fillText(u.label,u.x+6,u.y+10)}const{focus:a,pointed:i}=this.focusOf(o.path),r=i?.tied??new Set;this.drawLinks(e,n,a!==void 0,o.box),this.drawThreads(e,n,a?.id,i),a&&i&&this.drawFileArrows(e,n,a,i.needs,i.neededBy);const l=this.seen.ramp==="warm"?[n.dim,n.heat,n.heatTop]:[n.rule,n.soft,n.accent],h=c=>this.seen.tones&&!c.test?Tb(l,this.seen.tones.get(c.id)??0):n.accent;for(const c of this.balls.values()){const u=Math.max(0,c.size.x);if(c.trail.length>1){e.strokeStyle=n.accent;for(let b=1;b<c.trail.length;b+=1)e.globalAlpha=b/c.trail.length*.35*c.alpha,e.lineWidth=u*(b/c.trail.length)*1.4,e.beginPath(),e.moveTo(c.trail[b-1].x,c.trail[b-1].y),e.lineTo(c.trail[b].x,c.trail[b].y),e.stroke()}const d=this.time-c.bornAt;d<.8&&!this.still&&(e.globalAlpha=(1-d/.8)*.6,e.strokeStyle=n.accent,e.lineWidth=1.2,e.beginPath(),e.arc(c.body.x,c.body.y,u+d*22,0,Math.PI*2),e.stroke());const m=this.time-c.touchedAt;m<.9&&!this.still&&(e.globalAlpha=(1-m/.9)*.8,e.strokeStyle=n.heat,e.lineWidth=1.8,e.beginPath(),e.arc(c.body.x,c.body.y,u+1.5+m*14,0,Math.PI*2),e.stroke());const f=this.hovered.path===c.path,p=a!==void 0&&!r.has(c.id),g=this.reached!==null&&!c.test&&!c.typesOnly&&!this.reached.has(c.id),w=!c.test&&!c.typesOnly?this.coverage?.get(c.path):void 0;if(e.globalAlpha=c.alpha*(p?.22:1),e.beginPath(),e.arc(c.body.x,c.body.y,f?u+2:Math.max(0,g||w!==void 0?u-.6:u),0,Math.PI*2),w!==void 0)e.strokeStyle=w>=99.5?n.accent:n.warn,e.lineWidth=1.2,e.stroke(),e.fillStyle=h(c),e.beginPath(),e.moveTo(c.body.x,c.body.y),e.arc(c.body.x,c.body.y,Math.max(0,u-.6),-Math.PI/2,-Math.PI/2+Math.PI*2*w/100),e.closePath(),e.fill();else if(c.test){const b=Math.max(0,(f?u+2:u)*1.6);e.beginPath(),e.rect(c.body.x-b/2,c.body.y-b/2,b,b),e.fillStyle=n.test,e.fill()}else g?(e.strokeStyle=n.warn,e.lineWidth=1.2,e.stroke()):(e.fillStyle=h(c),e.fill());f&&(e.strokeStyle=n.ink,e.lineWidth=1.5,e.stroke()),this.selected.path===c.path&&(e.globalAlpha=c.alpha,e.strokeStyle=n.ink,e.lineWidth=1.5,e.beginPath(),e.arc(c.body.x,c.body.y,u+4.5,0,Math.PI*2),e.stroke())}e.globalAlpha=1}get pointer(){return this.hovered.path||this.hovered.box?this.hovered:this.selected}focusOf(e){const n=e?[...this.balls.values()].find(s=>s.path===e):void 0;return{focus:n,pointed:n?Sb(n.id,this.pointing,this.fileLinks,this.seen.groups,this.seen.threads):null}}focused(){const{focus:e,pointed:n}=this.focusOf(this.pointer.path);return e&&n?{path:e.path,test:e.test,typesOnly:e.typesOnly,pointed:n}:null}drawThreads(e,n,s,o){if(this.seen.threads.length===0)return;const a=this.pointing==="together"&&o!==null;e.strokeStyle=n.heat;for(const{a:i,b:r,together:l,joined:h}of this.seen.threads){const[c,u]=[this.balls.get(i),this.balls.get(r)];if(!c||!u)continue;const d=a&&(i===s||r===s);e.globalAlpha=Math.min(c.alpha,u.alpha)*(s===void 0?h==="none"?.75:.45:d?.95:.06),e.lineWidth=.8+Math.log2(l)*.9,e.setLineDash(h==="none"?[4,3]:[]),e.beginPath(),e.moveTo(c.body.x,c.body.y),e.lineTo(u.body.x,u.body.y),e.stroke()}e.setLineDash([])}drawFileArrows(e,n,s,o,a){const i=(l,h,c,u)=>{const[d,m]=[h.body.x-l.body.x,h.body.y-l.body.y],f=Math.hypot(d,m)||1,[p,g]=[d/f,m/f],w={x:h.body.x-p*(h.size.x+2),y:h.body.y-g*(h.size.x+2)},b={x:(l.body.x+w.x)/2-g*f*.12,y:(l.body.y+w.y)/2+p*f*.12};e.globalAlpha=u,e.strokeStyle=c,e.fillStyle=c,e.lineWidth=1.4,e.beginPath(),e.moveTo(l.body.x,l.body.y),e.quadraticCurveTo(b.x,b.y,w.x,w.y),e.stroke();const[v,k]=[w.x-b.x,w.y-b.y],x=Math.atan2(k,v);e.beginPath(),e.moveTo(w.x,w.y),e.lineTo(w.x-7*Math.cos(x-.4),w.y-7*Math.sin(x-.4)),e.lineTo(w.x-7*Math.cos(x+.4),w.y-7*Math.sin(x+.4)),e.closePath(),e.fill()},r=l=>Math.max(.25,.95-(l-1)*.25);for(const{from:l,to:h,kind:c,distance:u}of $b(this.fileLinks,s.id,o,a)){const[d,m]=[this.balls.get(l),this.balls.get(h)];d&&m&&i(d,m,c==="needs"?n.accent:n.arrowIn,r(u))}}drawLinks(e,n,s,o){if(this.boxAlpha<.98){e.globalAlpha=(1-this.boxAlpha)*.22,e.strokeStyle=n.accent,e.lineWidth=.7,e.beginPath();for(const[a,i]of this.fileLinks){const[r,l]=[this.balls.get(a),this.balls.get(i)];!r||!l||(e.moveTo(r.body.x,r.body.y),e.lineTo(l.body.x,l.body.y))}e.stroke()}if(!(!this.layout||this.boxAlpha<.02))for(const a of this.layout.links){const[i,r]=[this.boxes.get(a.from),this.boxes.get(a.to)],[l,h]=[this.layout.boxes.find(v=>v.name===a.to),this.layout.boxes.find(v=>v.name===a.from)];if(!i||!r||!l||!h)continue;const c=i.x+(a.x1-h.x)/h.width*i.width,u=i.y+i.height,d=r.x+(a.x2-l.x)/l.width*r.width,m=r.y,f=o!==void 0&&(a.from===o||a.to===o),p=o!==void 0&&!f,g=this.seen.ramp==="cool"&&this.seen.against.has(`${a.from}>${a.to}`),w=this.seen.threads.length>0?.2:.4;e.globalAlpha=this.boxAlpha*Math.min(i.alpha,r.alpha)*(s?.06:f?.95:p?.08:g?.85:w),e.strokeStyle=g?n.warn:f?n.accent:n.soft,e.lineWidth=Math.min(4,.8+Math.log2(a.count)*.7)*(f||g?1.4:1),e.setLineDash(a.typeOnly?[4,3]:[]);const b=Math.max(18,(m-u)/2);e.beginPath(),e.moveTo(c,u),e.bezierCurveTo(c,u+b,d,m-b,d,m-4),e.stroke(),e.setLineDash([]),e.fillStyle=e.strokeStyle,e.beginPath(),e.moveTo(d,m),e.lineTo(d-3.5,m-7),e.lineTo(d+3.5,m-7),e.closePath(),e.fill()}}}let Ti;function Ka(){return Ti??=Promise.all([fetch("/data/architecture.json").then(t=>{if(!t.ok)throw new Error(`the history: ${t.status}`);return t.text()}),fetch("/data/coverage.json").then(t=>t.ok?t.json():null).catch(()=>null)]).then(([t,e])=>({read:Bs(t),coverage:e})).catch(t=>{throw Ti=void 0,t}),Ti}const Lb=60;function Pb(t,e,n){const s=y("aside",{class:"architecture-details","aria-label":"Details"});let o="",a=0;s.addEventListener("click",r=>{const l=r.target instanceof Element?r.target.closest("button"):null;if(!l)return;const{file:h,box:c}=l.dataset;l.hasAttribute("data-back")?n(null):h?n({file:h}):c&&n({box:c})});const i=(r,l)=>{const h=`${r}|${JSON.stringify(l)}`;if(h===o)return;const c=s.querySelector("details")?.open??!1;s.innerHTML=Tf(t,r,l,e);const u=s.querySelector("details");u&&c&&o.endsWith(`|${JSON.stringify(l)}`)&&(u.open=!0),o=h};return{element:s,tell(r,l,h=!1){window.clearTimeout(a),h?i(r,l):a=window.setTimeout(()=>i(r,l),Lb)},stop:()=>window.clearTimeout(a)}}const Ut=1100,Bb=.45,rc="Point at a file for what it brings out; click a file or a box for its details.",Fb={sizing:"neededBy",colour:"plain",together:!1,pointing:"1"};function lc(t){const e=getComputedStyle(t),n=(s,o)=>e.getPropertyValue(s).trim()||o;return{ink:n("--ink","#16181c"),dim:n("--dim","#6b7280"),rule:n("--rule","#d8dbe1"),sunken:n("--sunken","#f2f4f8"),accent:n("--accent","#1a4b9c"),soft:n("--accent-soft","#6b83b8"),warn:n("--warn","#b4443c"),test:n("--hl-string","#2f6f4e"),arrowIn:n("--arrow-in","#c96a24"),heat:n("--heat-warm","#e08a5b"),heatTop:n("--heat-warm-top","#5c1609")}}function qf(t={}){return e=>{let n=!1,s=()=>{n=!0};return t.lead?.set(null),Ka().then(({read:o,coverage:a})=>{n||(s=Rb(e,o,a,t))}).catch(()=>{}),()=>s()}}function Rb(t,e,n,s){const{history:o,snapshots:a}=e,i=n&&o.commits.findIndex(R=>R.sha===n.sha),r=n?new Map(Object.entries(n.lines)):null,l=a.map(Ds),h=new Map,c=(R,Y)=>{const me=`${R}:${Y}`;let pe=h.get(me);return pe||(pe=Ua(a[R]??{modules:[],dependencies:[]},{tests:Y,width:Ut}),h.set(me,pe)),pe},u=a.length-1,d=window.matchMedia("(prefers-reduced-motion: reduce)").matches,m=new jb(Ut,d),{follow:f}=s;let p=f?.get()??u,g=!1,w={...Fb,...s.lenses},b="boxes",v=!1,k=0,x=null,S=-1;m.pointing=w.pointing;const $=y("canvas",{class:"architecture-canvas","aria-label":"The source of this site: its files as balls, its folders as boxes, and arrows for what needs what"}),M=y("figcaption"),I=y("div",{class:"sparks-host"}),C=y("input",{type:"range",min:0,max:u,step:1,value:p,"aria-label":"Commit",hidden:f!==void 0}),N=y("button",{type:"button",hidden:f!==void 0},"▶ play the history"),j=y("button",{type:"button"},"tangle it"),F=y("input",{type:"checkbox"}),G=y("input",{type:"checkbox",checked:w.together}),T=(R,Y)=>y("option",{value:R,selected:!1},Y),B=(R,Y,me)=>{const pe=y("select",{"aria-label":R},...me.map(([Je,di])=>T(Je,di)));return pe.value=Y,pe},q=B("What a ball's size says",w.sizing,[["neededBy","needed by"],["needs","needs"],["reachedBy","reach"],["bridges","bridges"],["changes","changes"],["lines","lines"]]),H=B("What a ball's colour says",w.colour,[["plain","plain"],["heat","heat"],["exposure","exposure"],["stability","stability"]]),D=B("What pointing at a file shows",w.pointing,[["1","its arrows"],["2","arrows, 2 out"],["3","arrows, 3 out"],["all","all its arrows"],["group","its group"],["together","what changed with it"]]),Z=y("div",{class:"architecture-controls"},N,j,y("label",{},F," the tests"),y("label",{},G," what changed together"),C),ae=y("div",{class:"architecture-controls lenses"},y("label",{},"size: ",q),y("label",{},"colour: ",H),y("label",{},"pointing shows: ",D)),z=y("p",{class:"architecture-legend lenses-said"}),W=y("p",{class:"architecture-status"},rc),se=Pb(e,n,R=>re(R)),E=y("p",{class:"architecture-legend",hidden:!0},y("span",{class:"key file"}),"a file, as full as the tests run it",y("span",{class:"key untested"}),"a file no test reaches",y("span",{class:"key test"}),"a test"),P=(R,Y=!1)=>{p=Math.max(0,Math.min(u,R)),C.value=String(p);const me=a[p],pe=o.commits[p];if(!me||!pe)return;const Je=bb(e,p,w);m.show(me,c(p,g),{untangling:Y,reached:g?Bl(me):null,coverage:g&&p===i?r:null,sizes:Je.sizes,changed:p===S?null:new Set(o.changes[p]?.changed??[]),seen:Je}),S=p,s.lead?.set(p>=u?null:p),se.tell(p,x),J(),z.textContent=Je.said,M.innerHTML=Ef(pe,l[p]??Ds(me)),I.innerHTML=Cf(l,p)},_=()=>new Map((a[p]?.modules??[]).map(R=>[R.id,R.path])),le=R=>"file"in R?R.file:R.box,J=()=>{const R=m.focused(),Y=m.hovered.path?void 0:m.hovered.box,me=R&&!R.test&&!R.typesOnly&&p===i?r?.get(R.path):void 0,pe=x?' · <span class="architecture-chosen">chosen: click it again, or press Esc, to let it go</span>':"";R&&(m.hovered.path||x&&"file"in x)?W.innerHTML=kb(R.path,w.pointing,R.pointed,_(),me)+(m.hovered.path?"":pe):Y?W.innerHTML=`<code>${A(Y)}</code> · click for its details`:x?W.innerHTML=`<code>${A(le(x))}</code>${pe}`:W.textContent=rc},ne=()=>getComputedStyle(ao).gridTemplateColumns.trim().split(/\s+/).length>1,re=(R,Y=!1)=>{x=R,m.selected=R===null?{}:"file"in R?{path:R.file}:{box:R.box},se.tell(p,x,!0),J(),Y&&R&&!ne()&&se.element.scrollIntoView({block:"start",behavior:d?"auto":"smooth"})},ce=R=>{w={...w,...R},m.pointing=w.pointing,P(p)},Oe=R=>f?f.set(R>=u?null:R):P(R),pn=R=>{v=R,N.textContent=v?"❚❚ pause":"▶ play the history",v&&p===u&&P(0),k=0};N.addEventListener("click",()=>pn(!v)),j.addEventListener("click",()=>{b=b==="boxes"?"tangle":"boxes",m.setMode(b),j.textContent=b==="boxes"?"tangle it":"untangle it",b==="boxes"&&P(p,!0)}),F.addEventListener("change",()=>{g=F.checked,E.hidden=!g,P(p)}),G.addEventListener("change",()=>ce({together:G.checked})),q.addEventListener("change",()=>ce({sizing:q.value})),H.addEventListener("change",()=>ce({colour:H.value})),D.addEventListener("change",()=>ce({pointing:D.value})),C.addEventListener("input",()=>{pn(!1),P(Number(C.value))});let Ht=p;const hi=f?.on(R=>{Ht=R??u})??(()=>{}),ci=R=>{const Y=I.querySelector("svg"),me=Y?.getScreenCTM();if(!Y||!me)return null;const pe=new DOMPoint(R.clientX,R.clientY).matrixTransform(me.inverse()).x,{x:Je,width:di}=Y.viewBox.baseVal,kh=4;return Math.round((pe-Je-kh)/(di-kh*2)*u)},no=R=>{const Y=ci(R);Y!==null&&(pn(!1),Math.max(0,Math.min(u,Y))!==p&&Oe(Math.max(0,Math.min(u,Y))))};I.addEventListener("pointerdown",R=>{I.setPointerCapture(R.pointerId),no(R)}),I.addEventListener("pointermove",R=>{I.hasPointerCapture(R.pointerId)&&no(R)});const so=R=>{const Y=$.getBoundingClientRect();return[(R.clientX-Y.left)/Y.width*Ut,(R.clientY-Y.top)/Y.height*m.height]};$.addEventListener("mousemove",R=>{const[Y,me]=so(R),pe=$.dataset.hovered;m.hovered=m.hit(Y,me),$.style.cursor=m.hovered.path||m.hovered.box?"pointer":"",$.dataset.hovered=m.hovered.path??m.hovered.box??"",$.dataset.hovered!==pe&&J()}),$.addEventListener("mouseleave",()=>{m.hovered={},$.dataset.hovered="",J()}),$.addEventListener("click",R=>{const[Y,me]=so(R),pe=m.hit(Y,me),Je=pe.path?{file:pe.path}:pe.box?{box:pe.box}:null;re(Je&&x&&le(Je)===le(x)?null:Je,!0)});const oo=R=>{R.key==="Escape"&&x&&re(null)};document.addEventListener("keydown",oo);const ao=y("div",{class:"architecture-stage"},y("div",{class:"architecture-view"},W,$,z,E),se.element);t.replaceChildren(y("figure",{class:"architecture-figure"},Z,ae,ao,M,I)),P(p),se.tell(p,x,!0);const io=()=>{hi(),se.stop(),document.removeEventListener("keydown",oo)},Tt=$.getContext("2d");if(!Tt)return io;const qt=Js($);let gn=lc(t),Xn=0,ro=performance.now(),wn=0,yn={width:0,height:0};const zt=()=>{const R=window.devicePixelRatio||1,Y=$.clientWidth||Ut,me=Math.round(Y*m.height/Ut);Y===yn.width&&Math.abs(me-yn.height)<1||(yn={width:Y,height:me},$.width=Math.round(Y*R),$.height=Math.round(me*R),$.style.height=`${me}px`)};zt(),window.addEventListener("resize",zt);const Zn=R=>{wn=requestAnimationFrame(Zn);const Y=Math.min(.05,(R-ro)/1e3);ro=R,qt.onScreen()&&(Xn++%30===0&&(gn=lc(t)),f&&Ht!==p&&P(Ht),v&&(k+=Y,k>=Bb&&(k=0,p>=u?pn(!1):P(p+1))),m.step(Y),zt(),Tt.setTransform($.width/Ut,0,0,$.width/Ut,0,0),m.draw(Tt,gn))};return wn=requestAnimationFrame(Zn),()=>{cancelAnimationFrame(wn),qt.stop(),io(),window.removeEventListener("resize",zt)}}class zf{listeners=new Set;send(e){for(const n of[...this.listeners])n(e)}on(e){return this.listeners.add(e),()=>{this.listeners.delete(e)}}}class Db{at=null;moved=new zf;get(){return this.at}set(e){e!==this.at&&(this.at=e,this.moved.send(e))}on(e){return this.moved.on(e)}}const Te=new Db;function Wb(t,e){return n=>{let s=null,o=null,a=!0,i=!1,r=()=>{};const l=(u=!1)=>{if(!s||i||!a&&!u)return;const d=Te.get()??s.read.history.commits.length-1;d!==o&&(n.innerHTML=t(s.read,d,s.coverage),o=d)},h=typeof IntersectionObserver=="function"?new IntersectionObserver(u=>{for(const d of u)a=d.isIntersecting;l()},{rootMargin:"200px"}):null;h?.observe(n);const c=Te.on(()=>l());return Ka().then(u=>{i||(s=u,n.querySelector("figure")&&Te.get()===null&&(o=u.read.history.commits.length-1),l(!0),e&&(r=e(n,u.read)))}).catch(()=>{}),()=>{i=!0,c(),h?.disconnect(),r()}}}const Hb=new Intl.DateTimeFormat("en-GB",{day:"numeric",month:"long",year:"numeric",timeZone:"Europe/Madrid"});function Gf(t,e){const n=t[e];if(!n)return"";const s=e===t.length-1?`the last of ${t.length} commits`:`commit ${e+1} of ${t.length}`,o=A(n.sha);return`${s}: <a href="https://github.com/drpicox/david-rodenas.com/commit/${o}" target="_blank" rel="noopener noreferrer"><code>${o}</code></a> ${Hb.format(new Date(n.date))} — ${A(n.subject)}`}const qb=450;function zb(t){Te.set(null);let e=[],n,s=!1;const o=y("p",{class:"shown-commit"});o.innerHTML=t.querySelector(".shown-commit")?.innerHTML??"";const a=y("button",{type:"button"},"▶ play the history"),i=y("input",{type:"range",min:0,max:0,step:1,value:0,"aria-label":"The commit every figure below shows"});t.replaceChildren(y("div",{class:"change-player"},a,i,o));const r=()=>e.length-1,l=d=>{const m=d??r();i.value=String(m),o.innerHTML=Gf(e,m)},h=d=>{if(clearTimeout(n),s=d,a.textContent=d?"❚❚ pause":"▶ play the history",!d)return;(Te.get()??r())>=r()&&Te.set(0);const m=()=>{n=setTimeout(()=>{const f=(Te.get()??r())+1;Te.set(f>=r()?null:f),f>=r()?h(!1):m()},qb)};m()},c=Te.on(l);a.addEventListener("click",()=>h(!s)),i.addEventListener("input",()=>{h(!1);const d=Number(i.value);Te.set(d>=r()?null:d)});let u=!1;return Ka().then(({read:d})=>{u||(e=d.history.commits,i.max=String(r()),l(Te.get()))}).catch(()=>{a.disabled=!0,i.disabled=!0}),()=>{u=!0,clearTimeout(n),c()}}function Gb(t){let e=!1,n=null,s=null,o="";const a=y("select",{"aria-label":"The box whose couplings are drawn"}),i=y("div",{class:"coupling-picture"}),r=()=>{if(!n||e)return;const h=n.snapshots[Te.get()??n.snapshots.length-1];if(!h)return;const c=[...new Set(h.modules.filter(u=>!u.test).map(u=>he(u.path)))].sort((u,d)=>u.localeCompare(d));c.join()!==o&&(a.replaceChildren(...c.map(u=>y("option",{value:u},u))),o=c.join()),i.innerHTML=Pf(h,s&&c.includes(s)?s:void 0),a.value=i.querySelector("svg.coupling")?.dataset.box??""};a.addEventListener("change",()=>{s=a.value,r()});const l=Te.on(r);return Ka().then(h=>{e||(n=h.read,t.replaceChildren(y("label",{class:"coupling-choice"},"the box: ",a),i),r())}).catch(()=>{}),()=>{e=!0,l()}}const Mi=3;function hc(t){const e=t.map(n=>n.split("/").pop()??n);return e.length>Mi?`${e.slice(0,Mi).join(", ")} and ${e.length-Mi} more`:e.length>1?`${e.slice(0,-1).join(", ")} and ${e.at(-1)}`:e[0]??""}function _b(t,e,{changed:n,written:s}){const o=[n.length>0?`changed ${hc(n)}`:"",s.length>0?`wrote ${hc(s)}`:""].filter(Boolean).join("; ");return`${t??"the files now gone"}, ${Ze(e)}: ${o||"nothing"} — ${e.subject}`}function Ub(t){const e=new Map,n=(o,a)=>{const i=`${o??""}@${a}`,r=e.get(i)??{changed:[],written:[]};return e.set(i,r),r};for(const o of t){if(o.test)continue;const a=Lf(o);n(a,o.born).written.push(o.path);for(const i of o.changed)n(a,i).changed.push(o.path)}const s=({changed:o,written:a})=>({changed:[...o].sort(),written:[...a].sort()});return{get:(o,a)=>s(e.get(`${o??""}@${a}`)??{changed:[],written:[]})}}const Yb="http://www.w3.org/2000/svg";function Jb(t,e){const n=Ub(e.lives),s=e.history.commits,o=c=>{const u=t.querySelector("svg.change-matrix"),d=u?.getScreenCTM();if(!u||!d)return null;const m=new DOMPoint(c.clientX,c.clientY).matrixTransform(d.inverse()),[f,p,g]=[Number(u.dataset.left),Number(u.dataset.step),Number(u.dataset.row)],w=Math.floor((m.x-f)/p);if(!(w>=0&&w<s.length))return null;const b=[...u.querySelectorAll("text.row")].find(v=>m.y>=Number(v.dataset.top)&&m.y<Number(v.dataset.top)+g);return{svg:u,at:w,x:f+w*p,row:b?{box:b.dataset.box||null}:null}},a=c=>{const u=t.querySelector(".changes-pointed");u&&(u.textContent=c)},i=(c,u,d)=>{if(t.querySelector("rect.pointed")?.remove(),!c)return;const m=document.createElementNS(Yb,"rect");m.setAttribute("class","pointed"),m.setAttribute("x",String(u)),m.setAttribute("y","0"),m.setAttribute("width",String(d)),m.setAttribute("height",String(c.viewBox.baseVal.height-20)),c.prepend(m)},r=c=>{const u=o(c),d=u&&s[u.at];if(!u||!d)return i(null,0,0),a("");i(u.svg,u.x,Number(u.svg.dataset.step)),a(u.row?_b(u.row.box,d,n.get(u.row.box,u.at)):`${Ze(d)} — ${d.subject}`)},l=()=>{i(null,0,0),a("")},h=c=>{const u=o(c);u&&Te.set(u.at>=s.length-1?null:u.at)};return t.addEventListener("pointermove",r),t.addEventListener("pointerleave",l),t.addEventListener("pointerdown",h),()=>{t.removeEventListener("pointermove",r),t.removeEventListener("pointerleave",l),t.removeEventListener("pointerdown",h)}}const Kb={"change-matrix":Jb},Vb={"change-player":zb,"change-graph":qf({follow:Te,lenses:{sizing:"changes",colour:"heat",together:!0,pointing:"together"}}),...Object.fromEntries(Object.entries(Df).map(([t,e])=>[t,Wb(e,Kb[t])])),"change-coupling":Gb},cc="/data/architecture.json",Xb="/data/coverage.json";function Zb(t){try{return JSON.parse(t(Xb))}catch{return null}}const Qb={"change-graph":Nf,"change-player":t=>{const{history:e}=Bs(t(cc));return`<p class="shown-commit">${Gf(e.commits,e.commits.length-1)}</p>`},...Object.fromEntries(Object.entries(Df).map(([t,e])=>[t,n=>{const s=Bs(n(cc));return e(s,s.history.commits.length-1,Zb(n))}]))};function Va(t,e){return{...t,snapshot:{modules:t.snapshot.modules.filter(n=>e.has(n.id)),dependencies:t.snapshot.dependencies.filter(({from:n,to:s})=>e.has(n)&&e.has(s))},...t.members&&{members:new Map([...t.members].filter(([n])=>e.has(n)))}}}const e0={name:"around",title:"Around a file",role:"step",shelf:"This site",summary:"One file and the files around it, as many arrows out as asked: what it needs, what needs it, or both.",sentence:"Keep {file} and the files around it, up to {steps} arrows away, along {way}",inputs:[{name:"graph",label:"graph",type:"graph"},{name:"file",label:"file",type:"text",initial:"Feature.ts",hint:"words its path contains: the first file that does"},{name:"steps",label:"arrows out",type:"number",initial:1,editor:{kind:"number",min:1,max:12,step:1}},{name:"way",label:"along",type:"text",initial:"both",editor:{kind:"choice",choices:[{value:"needs",label:"what it needs"},{value:"needed",label:"what needs it"},{value:"both",label:"both"}]}}],outputs:[{name:"graph",label:"graph",type:"graph"}],run:t=>{const e=t.graph,n=String(t.file??""),s=e.snapshot.modules.find(l=>l.path.endsWith(`/${n}`)||l.path===n)??e.snapshot.modules.find(l=>l.path.includes(n));if(!s||n==="")throw new Error(`file: no ${e.of==="boxes"?"box":"file"}'s path has ${n||"nothing"} in it`);const o=String(t.way),a=new Map;for(const{from:l,to:h}of e.snapshot.dependencies)o!=="needed"&&a.set(l,[...a.get(l)??[],h]),o!=="needs"&&a.set(h,[...a.get(h)??[],l]);const i=new Set([s.id]);let r=[s.id];for(let l=0;l<Math.round(Number(t.steps))&&r.length>0;l+=1){r=r.flatMap(h=>(a.get(h)??[]).filter(c=>!i.has(c)));for(const h of r)i.add(h)}return{outputs:{graph:Va(e,i)},said:`${s.path} and ${i.size-1} around it`,settled:{file:s.path}}}},t0={name:"arrows",title:"Its arrows",role:"step",shelf:"This site",summary:"A graph as the table of its arrows: what needs what, between which boxes, and whether all it needs is a type.",sentence:"Turn the graph into a table, a row an arrow",inputs:[{name:"graph",label:"graph",type:"graph"}],outputs:[{name:"table",label:"table",type:"table"}],run:t=>{const e=t.graph,n=new Map(e.snapshot.modules.map(i=>[i.id,i.path])),s=i=>e.of==="boxes"?i:he(i),o=e.snapshot.dependencies.map(({from:i,to:r,typeOnly:l})=>{const[h,c]=[n.get(i)??"",n.get(r)??""];return{from:h,to:c,"from box":s(h),"to box":s(c),crossing:s(h)===s(c)?"no":"yes","types only":l?"yes":"no"}});return{outputs:{table:{columns:[{name:"from",kind:"text",key:!0},{name:"to",kind:"text",key:!0},{name:"from box",kind:"text"},{name:"to box",kind:"text"},{name:"crossing",kind:"text",about:"yes when it goes from one box into another"},{name:"types only",kind:"text",about:"yes when all it needs is a type: an interface, not what implements it"}],rows:o}}}}},n0={name:"boxes",title:"Into boxes",role:"step",shelf:"This site",summary:"Every file gathered into its box — a folder of the frame, or a feature — and the arrows between boxes, its files' measures added up.",sentence:"Gather every file into its box: a folder of the frame, or a feature",inputs:[{name:"graph",label:"graph",type:"graph"}],outputs:[{name:"graph",label:"graph",type:"graph"}],run:t=>{const e=t.graph;if(e.of==="boxes")return{outputs:{graph:e}};const n=[...new Set(e.snapshot.modules.map(h=>he(h.path)))].sort((h,c)=>h.localeCompare(c)),s=new Map(n.map((h,c)=>[h,c])),o=new Map(n.map((h,c)=>[c,[]]));for(const h of e.snapshot.modules)o.get(s.get(he(h.path))??0)?.push(h.id);const a=new Map(e.snapshot.modules.map(h=>[h.id,h.lines])),i=n.map((h,c)=>({id:c,path:h,lines:(o.get(c)??[]).reduce((u,d)=>u+(a.get(d)??0),0),test:!1})),r=Ys(e.snapshot,!0).map(h=>({from:s.get(h.from)??0,to:s.get(h.to)??0,typeOnly:h.typeOnly})),l=e.measured.filter(h=>h.column.kind==="number").map(h=>({column:{...h.column,about:`its files' ${h.column.name}, added up`},values:new Map([...o].map(([c,u])=>[c,u.reduce((d,m)=>d+Number(h.values.get(m)??0),0)]))}));return{outputs:{graph:{snapshot:{modules:i,dependencies:r},of:"boxes",members:o,measured:l,read:e.read,at:e.at}}}}};function el(t){return Bs(t("/data/architecture.json"))}const s0=t=>{const e=t.split(new RegExp("(?<=\\.)\\s"))[0]??t;return e.length>90?`${e.slice(0,89)}…`:e},o0={name:"commits",title:"Commits",role:"source",shelf:"This site",summary:"This site's history, a row a commit: when, what it said, how many files it changed, and the files, tests, lines and arrows after it.",sentence:"Take this site's history, a row a commit",inputs:[],outputs:[{name:"table",label:"table",type:"table"}],run:(t,{read:e})=>{const{history:n,snapshots:s}=el(e),o=n.commits.map((i,r)=>{const l=Ds(s[r]??{modules:[],dependencies:[]});return{commit:r,date:i.date.slice(0,10),changed:n.changes[r]?.changed.length??0,files:l.files,tests:l.tests,lines:l.lines,arrows:l.arrows,crossing:l.crossing,tested:l.tested,subject:s0(i.subject)}});return{outputs:{table:{columns:[{name:"commit",kind:"number",key:!0,about:"its place in the history, from 0"},{name:"date",kind:"text"},{name:"changed",kind:"number",about:"the files it changed"},{name:"files",kind:"number",about:"the files that ship, after it"},{name:"tests",kind:"number"},{name:"lines",kind:"number"},{name:"arrows",kind:"number",about:"the arrows between files that ship"},{name:"crossing",kind:"number",about:"the arrows from one box into another"},{name:"tested",kind:"number",about:"the files a test imports directly"},{name:"subject",kind:"text"}],rows:o,credits:[{said:"This site's own history, read by the TypeScript compiler at every commit."}]}}}}};function a0(t){const e=new Map,n=new Map;for(const{from:o,to:a}of t.dependencies)o!==a&&(e.set(a,(e.get(a)??new Set).add(o)),n.set(o,(n.get(o)??new Set).add(a)));const s=o=>new Map(t.modules.map(a=>[a.id,o.get(a.id)?.size??0]));return{neededBy:s(e),needs:s(n)}}function Hs(t){const{snapshot:e}=t,{neededBy:n,needs:s}=a0(e),o=t.of==="boxes",a=[o?{name:"box",kind:"text",key:!0}:{name:"file",kind:"text",key:!0},...o?[{name:"files",kind:"number"}]:[{name:"box",kind:"text"}],{name:"lines",kind:"number"},...o?[]:[{name:"test",kind:"text"}],{name:"needed",kind:"number",about:`the ${t.of} that need it`},{name:"needs",kind:"number",about:`the ${t.of} it needs`},...t.measured.map(l=>l.column)],i=e.modules.map(l=>({...o?{box:l.path,files:t.members?.get(l.id)?.length??0}:{file:l.path,box:he(l.path)},lines:l.lines,...!o&&{test:l.test?"yes":"no"},needed:n.get(l.id)??0,needs:s.get(l.id)??0,...Object.fromEntries(t.measured.map(h=>[h.column.name,h.values.get(l.id)??null]))})),r=t.read.history.commits[t.at];return{columns:a,rows:i,credits:r?[{said:`This site's source at commit ${r.sha.slice(0,7)}, of ${Ze(r)} ${r.date.slice(0,4)}.`}]:[]}}const i0={name:"files",title:"As a table",role:"step",shelf:"This site",summary:"A graph as the table of its files, or boxes: path, box, lines, how many need it and it needs, and every column measured on the way.",sentence:"Turn the graph into a table, a row a file",inputs:[{name:"graph",label:"graph",type:"graph"}],outputs:[{name:"table",label:"table",type:"table"}],run:t=>({outputs:{table:Hs(t.graph)}})},$n=(t,e)=>typeof t=="number"?t-Number(e):t.localeCompare(e),Ke=t=>t!=null&&t!=="",dc=t=>t.split(/[\s,]+/).filter(Boolean),Ai=(t,e)=>typeof t=="number"?t===Number(e):t===e,Hn={equals:{label:"equals",asks:"one",test:(t,e)=>Ke(t)&&Ai(t,e.trim())},differs:{label:"differs from",asks:"one",test:(t,e)=>Ke(t)&&!Ai(t,e.trim())},below:{label:"is below",asks:"end",test:(t,e)=>Ke(t)&&$n(t,e)<0},"at-most":{label:"is at most",asks:"end",test:(t,e)=>Ke(t)&&$n(t,e)<=0},above:{label:"is above",asks:"end",test:(t,e)=>Ke(t)&&$n(t,e)>0},"at-least":{label:"is at least",asks:"end",test:(t,e)=>Ke(t)&&$n(t,e)>=0},between:{label:"is between",asks:"two",test:(t,e)=>{if(!Ke(t))return!1;const[n="",s=""]=dc(e),o=i=>i===""||$n(t,i)>=0,a=i=>i===""||$n(t,i)<=0;return o(n)&&a(s)||s!==""&&o(s)&&a(n)}},"one-of":{label:"is one of",asks:"several",test:(t,e)=>Ke(t)&&dc(e).some(n=>Ai(t,n))},contains:{label:"contains",asks:"words",test:(t,e)=>Ke(t)&&String(t).toLowerCase().includes(e.toLowerCase())},"has-a-value":{label:"has a value",asks:"nothing",test:t=>Ke(t)},"is-empty":{label:"is empty",asks:"nothing",test:t=>!Ke(t)}};function Jn(t){const e=String(t);return Object.hasOwn(Hn,e)?Hn[e]:void 0}function Rl(t,e,n,s){const o=Jn(n);if(!o)throw new Error(`is: there is no test ${String(n)}: there are ${Object.keys(Hn).join(", ")}`);const a=String(s??"");return o.asks!=="nothing"&&a.trim()===""?{rows:t,asked:!1}:{rows:t.filter(i=>o.test(i[e],a)),asked:!0}}function _f(t,e){let n;for(const s of t.rows){const o=s[e];typeof o=="number"&&(n===void 0||o<n)&&(n=o)}return n}function tl(t,e){try{return e(t===void 0||t===""?void 0:String(t))}catch{return}}function Uf(t,e,n,s,o){if(e==="column")return r0(t,n.column,s,o);if(e==="is")return l0(t,n,s,o)}function r0(t,e,n,s){const o=Jn(n.is),a=String(n.value??"").trim();if(!o||o.asks==="nothing"||a==="")return;const i=tl(n.column,s),r=tl(e,s);if(!r||r.name===i?.name)return;const l=nl(i?.name??String(n.column??""),String(n.is),a),h=t.rows.every(d=>Hn["has-a-value"].test(d[r.name]))?"keeping every row":`keeping every row with a value of ${r.name}`,c=r.kind==="number"?_f(t,r.name):void 0,u=c===void 0?{is:"has-a-value"}:{is:"at-least",value:String(c)};return{values:{is:u.is,value:u.value},was:l,now:`${nl(r.name,u.is,u.value)}, ${h}`}}function l0(t,e,n,s){const o=Jn(e.is),a=String(e.value??"").trim();if(!o||o.asks==="nothing"||a===""||t.rows.length===0)return;const i=tl(e.column,s);if(!(!i||Rl(t.rows,i.name,e.is,a).rows.length>0))return{values:{value:void 0},was:nl(i.name,String(n.is),String(n.value??"").trim()),now:`keeping every row until a value is chosen, as no row's ${i.name} ${o.label} ${a}`}}function nl(t,e,n=""){const s=Jn(e),o=s?.asks==="two"?n.split(/[\s,]+/).filter(Boolean):[];return o.length===1?`${t} is from ${o[0]} on`:[t,s?.label??e,o.length>1?o.slice(0,2).join(" and "):n].filter(a=>a!=="").join(" ")}function Q(t,e,n,s={}){if(e!==void 0&&e!==""){const i=t.columns.find(r=>r.name===e);if(!i)throw new Error(`${n}: the table has no column ${e} — it has ${t.columns.map(r=>r.name).join(", ")}`);if(s.numeric&&i.kind!=="number")throw new Error(`${n}: ${e} holds words, and this needs numbers`);return i}const o=t.columns.filter(i=>(!s.numeric||i.kind==="number")&&!s.besides?.includes(i.name)),a=(s.measured?o.find(i=>!i.key):void 0)??o[0];if(!a)throw new Error(`${n}: the table has no column ${s.numeric?"of numbers":"left"}`);return a}const h0={name:"keep-files",title:"Keep files",role:"step",shelf:"This site",summary:"Only the files whose column is as asked — changed ten times or more, of one group, needed by many — kept as a graph, to measure and draw.",words:["filter","where","select"],sentence:"Keep the files where {column} {is}[ {value}]",inputs:[{name:"graph",label:"graph",type:"graph"},{name:"column",label:"column",type:"text",optional:!0,editor:{kind:"column",of:"graph"}},{name:"is",label:"is",type:"text",initial:"at-least",editor:{kind:"choice",choices:Object.entries(Hn).map(([t,e])=>({value:t,label:e.label}))}},{name:"value",label:"value",type:"text",initial:"",editor:{kind:"values",of:"graph",column:"column",test:"is"},hint:"a number or a word; two, for between; several, for one of"}],outputs:[{name:"graph",label:"graph",type:"graph"}],run:t=>{const e=t.graph,n=Hs(e),s=Q(n,t.column,"column",{measured:!0}),{rows:o,asked:a}=Rl(n.rows,s.name,t.is,t.value),i=n.columns[0]?.name??"file",r=new Map(e.snapshot.modules.map(h=>[h.path,h.id])),l=new Set(o.flatMap(h=>r.get(String(h[i]))??[]));return{outputs:{graph:Va(e,l)},said:`${l.size} of ${e.snapshot.modules.length} ${e.of}${a?"":" · choose a value"}`,settled:{column:s.name}}},refit:(t,e,n)=>{const s=n.graph;if(!s)return;const o=Hs(s);return Uf(o,t,e,n,a=>Q(o,a,"column",{measured:!0}))}},c0={name:"knot",title:"The knot",role:"step",shelf:"This site",summary:"Only the files of a core at least as deep as asked — the deepest, left to it: the files that hold each other up (Seidman, 1983).",sentence:"Keep only the files of the knot[, at least {depth} deep]",inputs:[{name:"graph",label:"graph",type:"graph"},{name:"depth",label:"at least",type:"number",optional:!0,editor:{kind:"number",min:1,max:20,step:1}}],outputs:[{name:"graph",label:"graph",type:"graph"}],run:t=>{const e=t.graph,n=te.cores(e.snapshot),s=Math.max(0,...n.values()),o=t.depth===void 0?s:Math.round(Number(t.depth)),a=new Set([...n].filter(([,i])=>i>=o).map(([i])=>i));return{outputs:{graph:Va(e,a)},said:`core ${o} or deeper: ${a.size} ${e.of}; the deepest is ${s}`,settled:{depth:o}}}},Yt=t=>e=>t(e.snapshot),uc=t=>e=>{const n=t(e);return e.of==="files"||!e.members?n:new Map([...e.members].map(([s,o])=>[s,o.reduce((a,i)=>a+(n.get(i)??0),0)]))},ko={pagerank:{label:"PageRank",about:"how much it is needed by what is itself needed (Brin and Page, 1998)",of:Yt(te.pageRank)},bridges:{label:"bridges",about:"the share of the shortest ways between two others that pass through it (Freeman, 1978)",of:Yt(te.bridges)},reach:{label:"reach",about:"how many others a change to it could reach, as far as the arrows go",of:Yt(te.reach)},core:{label:"core",about:"how deep in the knot it sits: its core number (Seidman, 1983)",of:Yt(te.cores)},stack:{label:"stack",about:"the arrows of the longest chain of what it needs",of:Yt(te.heights)},closeness:{label:"closeness",about:"how near it is to the rest, the arrows read either way (Freeman, 1978)",of:Yt(t=>te.paths(t).closeness)},clustering:{label:"clustering",about:"the share of its neighbours that are neighbours of each other",of:Yt(t=>te.clustering(t).local)},group:{label:"group",about:"the group the arrows gather it into, found by the Louvain method (Blondel and others, 2008)",kind:"text",of:t=>new Map([...te.groups(t.snapshot)].map(([e,n])=>[e,`group ${n+1}`]))},changes:{label:"changes",about:"the commits that changed it so far, sweeps left out",of:uc(t=>Wf(t.read.lives,t.at,vt(t.read.history)))},heat:{label:"heat",about:"how lately it changed: a change counts one, halving every six commits",of:uc(t=>Il(t.read.lives,t.at,6,vt(t.read.history)))}},d0={name:"measure",title:"Measure",role:"statistic",shelf:"This site",summary:"One more column for every file: PageRank, bridges, reach, core, stack, closeness, clustering, group — or how often and how lately it changed.",sentence:"Measure each file by {what}",inputs:[{name:"graph",label:"graph",type:"graph"},{name:"what",label:"what",type:"text",initial:"pagerank",editor:{kind:"choice",choices:Object.entries(ko).map(([t,e])=>({value:t,label:e.label}))}}],outputs:[{name:"graph",label:"graph",type:"graph"}],run:t=>{const e=t.graph,n=String(t.what),s=Object.hasOwn(ko,n)?ko[n]:void 0;if(!s)throw new Error(`what: there is no measure ${n}: there are ${Object.keys(ko).join(", ")}`);const o={name:n,kind:s.kind??"number",about:s.about},a=new Map(e.snapshot.modules.map(i=>[i.id,s.of(e).get(i.id)??null]));return{outputs:{graph:{...e,measured:[...e.measured.filter(i=>i.column.name!==n),{column:o,values:a}]}},said:`+ ${s.label}`}}};function oe(t,{signed:e=!1}={}){if(!Number.isFinite(t))return"—";const n=Math.abs(t),s=Number.isInteger(t)?0:n>=100?1:n>=1?2:Math.max(0,2-Math.floor(Math.log10(n))),o=String(Number(n.toFixed(s)));return o==="0"?o:t<0?`−${o}`:e?`+${o}`:o}const mc=[["files","files","the files that ship"],["arrows","arrows","files that need another, each pair once"],["density","density","the arrows there are over the arrows there could be"],["clustering","clustering","how much a file's neighbours are neighbours of each other, on average"],["path","mean path","the mean of the shortest ways between two files"],["small-world","small world","the clustering over a random network's, over the paths over a random network's (Humphries and Gurney, 2008)"],["core","deepest core","how deep the knot is"],["stack","tallest stack","the longest chain of what needs what, in arrows"],["modularity","modularity","how much the groups the arrows make keep their arrows inside (Newman and Girvan, 2004)"]],u0={name:"network",title:"Network figures",role:"statistic",shelf:"This site",summary:"The graph in the figures network science reads any network by: files, arrows, density, clustering, mean path, small-world-ness, core, stack, modularity.",sentence:"Measure the whole graph in the figures network science reads any network by",inputs:[{name:"graph",label:"graph",type:"graph"}],outputs:[...mc.map(([t,e])=>({name:t,label:e,type:"number"})),{name:"table",label:"as a table",type:"table"}],run:t=>{const{snapshot:e}=t.graph,n=jl(e),s={files:n.files,arrows:n.arrows,density:n.density,clustering:n.clustering,path:n.meanPath,"small-world":n.smallWorld,core:n.deepestCore,stack:n.tallest,modularity:Vr(e,te.groups(e))},o={columns:[{name:"figure",kind:"text",key:!0},{name:"value",kind:"number"},{name:"what",kind:"text"}],rows:mc.map(([a,i,r])=>({figure:i,value:s[a],what:r}))};return{outputs:{...s,table:o},said:`${n.files} files · small world ${oe(n.smallWorld)}`}}};function m0(t,e){return e.includes("*")?new RegExp(`^${e.split("*").map(s=>s.replace(/[.+?^${}()|[\]\\]/g,"\\$&")).join(".*")}$`).test(t):t.includes(e)}const f0={name:"only-files",title:"Only some files",role:"step",shelf:"This site",summary:"Only the files whose path is as asked — words it contains, or a pattern with stars, as platform/* — or every file but those.",words:["filter","path","folder","exclude"],sentence:"Keep {keep} files whose path matches {path}",inputs:[{name:"graph",label:"graph",type:"graph"},{name:"path",label:"path",type:"text",initial:"platform/",hint:"words the path contains, or a pattern with stars: features/*/browser/*"},{name:"keep",label:"keep",type:"text",initial:"matching",editor:{kind:"choice",choices:[{value:"matching",label:"those"},{value:"others",label:"all but those"}]}}],outputs:[{name:"graph",label:"graph",type:"graph"}],run:t=>{const e=t.graph,n=String(t.path??""),s=t.keep!=="others",o=new Set(e.snapshot.modules.filter(a=>m0(a.path,n)===s).map(a=>a.id));return{outputs:{graph:Va(e,o)},said:`${o.size} of ${e.snapshot.modules.length} ${e.of}`}}};function Yf(t){return t.replace(/\s*[\r\n]\s*/g," ")}const $e={pin:{name:"caption",label:"caption",type:"text",optional:!0,editor:{kind:"text"},hint:"words of your own, said under the picture",dial:!1},under(t,e){const n=e==null?"":Yf(String(e)).trim();return n===""?t:{...t,words:n}}};function Kn(t){return(t.credits??[]).map(e=>e.refreshed?`${e.said} Brought up to date ${e.refreshed}.`:e.said)}const Jf=t=>t==null||t===!1?"":Array.isArray(t)?t.map(Jf).join(""):typeof t=="object"?t.html:A(String(t));function L(t,e={},...n){const s=Object.entries(e).flatMap(([a,i])=>i==null||i===!1?[]:i===!0?[` ${a}`]:[` ${a}="${A(String(i))}"`]).join(""),o=n.map(Jf).join("");return{html:`<${t}${s}>${o}</${t}>`}}const Jt=t=>Math.round(t*10)/10;function p0(t,e,n,s,o){const a=t.dependencies.flatMap(({from:r,to:l})=>{const[h,c]=[e.get(r),e.get(l)];return h&&c?[`M${Jt(h.x)} ${Jt(h.y)}L${Jt(c.x)} ${Jt(c.y)}`]:[]}).join(""),i=t.modules.map(r=>{const l=e.get(r.id)??{x:0,y:0},h=n.fills?.get(r.id);return L("circle",{class:["ball",r.test?"test":"",n.classes?.get(r.id)??""].filter(Boolean).join(" "),cx:Jt(l.x),cy:Jt(l.y),r:Jt(n.radii?.get(r.id)??3),style:h?`fill: ${h}`:void 0},L("title",{},r.path))});return L("svg",{class:"architecture tangle",viewBox:`0 0 ${s} ${o}`,role:"img","aria-label":`${t.modules.length} nodes tangled by ${t.dependencies.length} arrows`},L("path",{class:"thread",d:a}),L("g",{class:"balls"},i)).html}const g0=5,w0=6e7,fc=2,pc=16;function y0(t,e,n){const[s,o]=[e*fc,n*fc],a=t.modules.length,i=new Map([...t.modules].sort((b,v)=>b.path.localeCompare(v.path)).map((b,v)=>[b.id,v])),r=t.modules.map(b=>{const v=((i.get(b.id)??0)+.5)/Math.max(1,a),[k,x]=[v*g0*Math.PI*2,(.12+.88*v)*Math.min(e,n)*.45];return{x:s/2+Math.cos(k)*x,y:o/2+Math.sin(k)*x,vx:0,vy:0}}),l=new Map(t.modules.map((b,v)=>[b.id,v])),h=t.dependencies.flatMap(({from:b,to:v})=>{const[k,x]=[l.get(b),l.get(v)];return k!==void 0&&x!==void 0&&k!==x?[[k,x]]:[]}),c=Math.max(60,Math.min(400,Math.round(w0/Math.max(1,a*a))));for(let b=0;b<c;b+=1)Hf(r,h,{width:s,height:o,heat:Math.exp(-b/c*2.5)});const u=r.map(b=>b.x),d=r.map(b=>b.y),[m,f]=[Math.min(...u),Math.min(...d)],p=Math.min((e-pc*2)/Math.max(1,Math.max(...u)-m),(n-pc*2)/Math.max(1,Math.max(...d)-f),1),[g,w]=[(e-(Math.max(...u)-m)*p)/2,(n-(Math.max(...d)-f)*p)/2];return new Map(t.modules.map((b,v)=>[b.id,{x:g+((r[v]?.x??0)-m)*p,y:w+((r[v]?.y??0)-f)*p}]))}const Oi=1100,gc=760,b0={boxes:[2.2,6],tangle:[2.4,10]},v0=900,k0={name:"picture",title:"Picture of the source",role:"paint",shelf:"This site",summary:"The graph drawn in its boxes, or tangled, each ball as big as one column and coloured by another.",sentence:"Draw the files {layout}[, each as big as {size}][, coloured by {colour}][, captioned {caption}]",inputs:[{name:"graph",label:"graph",type:"graph"},{name:"size",label:"as big as",type:"text",optional:!0,editor:{kind:"column",of:"graph",numeric:!0}},{name:"colour",label:"coloured by",type:"text",optional:!0,editor:{kind:"column",of:"graph"}},{name:"layout",label:"drawn",type:"text",initial:"boxes",editor:{kind:"choice",choices:[{value:"boxes",label:"in boxes"},{value:"tangle",label:"tangled"}]}},$e.pin],outputs:[],run:t=>{const e=t.graph,n=Hs(e),s=n.columns[0]?.name??"file",o=new Map(e.snapshot.modules.map(I=>[I.path,I.id])),a=I=>new Map(n.rows.map(C=>[o.get(String(C[s]))??-1,C[I]??null])),i=t.layout==="tangle",[r,l]=b0[i?"tangle":"boxes"],h=t.size?Q(n,t.size,"as big as",{numeric:!0}):void 0,c=h?a(h.name):void 0,u=c?Math.max(1e-9,...[...c.values()].map(I=>typeof I=="number"?I:0)):1,d=c&&new Map([...c].map(([I,C])=>[I,r+(l-r)*Math.sqrt(Math.max(0,Number(C??0))/u)])),m=t.colour?Q(n,t.colour,"coloured by"):void 0,f=m?a(m.name):void 0,p=f?[...f.values()].filter(I=>typeof I=="number"):[],[g,w]=[Math.min(...p),Math.max(...p)],b=m?.kind==="text"&&f?[...new Set([...f.values()].map(String))].sort((I,C)=>I.localeCompare(C,void 0,{numeric:!0})):[],v=I=>Math.round(30+70*Math.sqrt((I-g)/Math.max(1e-9,w-g))),k=m?.kind==="number"&&f?new Map([...f].flatMap(([I,C])=>typeof C=="number"?[[I,`color-mix(in srgb, var(--bp-heat) ${v(C)}%, var(--paper))`]]:[])):void 0,x=b.length>0&&f?new Map([...f].map(([I,C])=>[I,`bp-s${b.indexOf(String(C))%8}`])):void 0,S={...d&&{radii:d},...k&&{fills:k},...x&&{classes:x}};if(i&&e.snapshot.modules.length>v0)throw new Error(`${e.snapshot.modules.length} ${e.of} are too many to tangle here: keep some first`);const $=i?p0(e.snapshot,y0(e.snapshot,Oi,gc),S,Oi,gc):If(Ua(e.snapshot,{tests:!0,width:Oi}),S),M=[`${e.snapshot.modules.length} ${e.of}`,h&&`as big as ${h.name}`,m&&`coloured by ${m.name}`].filter(Boolean).join(", ");return{painting:$e.under({html:`<div class="bp-picture">${$}</div>`,caption:M,credits:Kn(n)},t.caption)}}},$0={modules:[],dependencies:[]},x0={name:"source",title:"The source",role:"source",shelf:"This site",summary:"This site's own source as a graph, at any commit of its history: a node a file, an arrow a file that needs another.",plain:{summary:"This site's own source as a graph, at any commit of its history: a ball a file, an arrow a file that needs another."},sentence:"Take this site's source as a graph[, at {commit}][, {tests}]",inputs:[{name:"commit",label:"commit",type:"number",optional:!0,editor:t=>{const{history:e}=el(t),n=e.commits.length-1;return{kind:"number",min:0,max:n,step:1,show:s=>e.commits[s]?`${Ze(e.commits[s])}, ${s===n?"the last":`commit ${s+1} of ${n+1}`}`:""}},hint:"which commit of the history, counted from 0; the last when left empty"},{name:"tests",label:"with the tests",type:"flag",initial:!1,editor:{kind:"flag"}}],outputs:[{name:"graph",label:"graph",type:"graph"}],run:(t,{read:e})=>{const n=el(e),s=n.snapshots.length-1,o=t.commit===void 0?s:Math.round(Number(t.commit));if(o<0||o>s)throw new Error(`commit: the history runs from 0 to ${s}`);const a=n.snapshots[o]??$0,i=new Set(a.modules.filter(c=>t.tests===!0||!c.test).map(c=>c.id)),r={modules:a.modules.filter(c=>i.has(c.id)),dependencies:a.dependencies.filter(({from:c,to:u})=>i.has(c)&&i.has(u))},l={snapshot:r,of:"files",measured:[],read:n,at:o},h=n.history.commits[o];return{outputs:{graph:l},settled:{commit:o},said:`${r.modules.length} files · ${r.dependencies.length} arrows${h?` · ${Ze(h)}`:""}`}}},S0=[x0,o0,d0,f0,h0,e0,c0,n0,i0,t0,u0,k0],T0={name:"graph",label:"a graph",colour:"--bp-graph",describe:t=>{const{snapshot:e,of:n}=t;return`${e.modules.length} ${n} · ${e.dependencies.length} arrows`},becomes:{table:t=>Hs(t)}},M0={name:"architecture",apps:{architecture:qf({lead:Te}),...Vb},stills:{architecture:Nf,...Qb},nodes:S0,pinTypes:[T0]},A0=[{name:"llave de laton",kind:"key",value:111},{name:"cristal magico",kind:"key",value:1112},{name:"llave de casa",kind:"key",value:1314},{name:"llave de la verja",kind:"key",value:2636},{name:"llave del puente",kind:"key",value:3444},{name:"llave del gnomo",kind:"key",value:4636},{name:"barca",kind:"key",value:3233},{name:"llave de la despensa",kind:"key",value:2010},{name:"diario",kind:"weapon",value:1},{name:"matamoscas",kind:"weapon",value:2},{name:"espada de madera",kind:"weapon",value:4},{name:"espada",kind:"weapon",value:8},{name:"espada venenosa",kind:"weapon",value:12},{name:"Thurmei",kind:"weapon",value:16},{name:"camisa",kind:"shield",value:2},{name:"escudo de madera",kind:"shield",value:4},{name:"escudo de escamas",kind:"shield",value:8},{name:"escudo",kind:"shield",value:12},{name:"Rharmei",kind:"shield",value:16},{name:"caramelo",kind:"food",value:2},{name:"judia",kind:"food",value:4},{name:"manzana",kind:"food",value:8},{name:"naranja",kind:"food",value:12},{name:"pocima",kind:"food",value:16}],O0=[{name:"mosca acida",attack:4,defence:0,drops:"cristal magico"},{name:"mosca",attack:0,defence:0,drops:"caramelo"},{name:"mosquito",attack:2,defence:0,drops:"matamoscas"},{name:"polilla",attack:1,defence:1,drops:"camisa"},{name:"cucaracha",attack:1,defence:1,drops:"llave de casa"},{name:"raton",attack:2,defence:2,drops:"judia"},{name:"rana venenosa",attack:2,defence:1,drops:"espada de madera"},{name:"planta carnivora",attack:1,defence:3,drops:"escudo de madera"},{name:"raton salvaje",attack:3,defence:3,drops:"llave de la verja"},{name:"escorpion dorado",attack:12,defence:2,drops:"espada venenosa"},{name:"trucha",attack:3,defence:3,drops:"manzana"},{name:"trucha asesina",attack:4,defence:7,drops:"escudo de escamas"},{name:"minimonstruo aquatico",attack:8,defence:4,drops:"llave del puente"},{name:"lobo",attack:8,defence:6,drops:"manzana"},{name:"lobo asesino",attack:12,defence:7,drops:"escudo"},{name:"ogro",attack:6,defence:10,drops:"naranja"},{name:"gnomo de puente",attack:11,defence:11,drops:"llave del gnomo"},{name:"murcielago",attack:8,defence:8,drops:"judia"},{name:"aranya",attack:14,defence:4,drops:"Thurmei"},{name:"vampiro",attack:12,defence:13,drops:"Rharmei"},{name:"aranya gigante",attack:14,defence:14,drops:"barca"},{name:"monstruo aquatico enorme",attack:32,defence:15,drops:"llave de la despensa"}],E0={"0,0":{name:"Bienvenida",exits:[-1,-1,0,-1],holds:"diario",text:`Bienvenido a este juego de aventura. 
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
sus otros habitantes.`}},I0={items:A0,monsters:O0,rooms:E0},{items:C0,monsters:N0,rooms:j0}=I0,Dl={"llave de laton":"brass key","cristal magico":"magic crystal","llave de casa":"house key","llave de la verja":"gate key","llave del puente":"bridge key","llave del gnomo":"gnome's key",barca:"boat","llave de la despensa":"pantry key",diario:"newspaper",matamoscas:"fly swatter","espada de madera":"wooden sword",espada:"sword","espada venenosa":"poisoned sword",Thurmei:"Thurmei",camisa:"shirt","escudo de madera":"wooden shield","escudo de escamas":"scale shield",escudo:"shield",Rharmei:"Rharmei",caramelo:"sweet",judia:"bean",manzana:"apple",naranja:"orange",pocima:"potion"},Kf={"mosca acida":"acid fly",mosca:"fly",mosquito:"mosquito",polilla:"moth",cucaracha:"cockroach",raton:"mouse","rana venenosa":"poison frog","planta carnivora":"carnivorous plant","raton salvaje":"wild mouse","escorpion dorado":"golden scorpion",trucha:"trout","trucha asesina":"killer trout","minimonstruo aquatico":"small water monster",lobo:"wolf","lobo asesino":"killer wolf",ogro:"ogre","gnomo de puente":"bridge gnome",murcielago:"bat",aranya:"spider",vampiro:"vampire","aranya gigante":"giant spider","monstruo aquatico enorme":"enormous water monster"},L0={Bienvenida:"Welcome","Usa las llaves":"Use the keys","Comedor sur":"Dining room, south",Salita:"Sitting room","Huerto de pepinos":"Cucumber patch","Huerto de tomates":"Tomato patch",Caminito:"Little path",Despensa:"Pantry","Aprende a atacar":"Learn to attack",Comedor:"Dining room",Recibidor:"Hall",Patio:"Yard","Huerto de Judias":"Bean patch",Manzanos:"Apple trees",Ciruelos:"Plum trees",Banyo:"Bathroom",Habitacion:"Bedroom","Comedor norte":"Dining room, north",Cocina:"Kitchen","Huerto de calabazas":"Pumpkin patch",Naranjos:"Orange trees",Entrada:"Gate",Nogal:"Walnut trees",Cueva:"Cave","Lago interno":"Underground lake","Centro del lago":"Middle of the lake","Rio salvaje":"Wild river",Rio:"River","Bosque oscuro":"Dark forest","Rio oscuro":"Dark river","Bosque tenebroso":"Gloomy forest","Bosque sombrio":"Shadowy forest","Bosque humedo":"Damp forest",Bosque:"Forest","Claro del Bosque":"Forest clearing","Puente del bosque":"Forest bridge"},et=`The tunnel of the dark, gloomy cave goes on. The walls are damp and
water can be heard running somewhere far off. Walk carefully, or you
will slip or trip.`,ns=`The forest stretches out, dark and mysterious. The light blurs
through the leaves. You can hear the animals and the forest's other
inhabitants.`,Ei=`Though it is day, barely a glimmer of light gets in. Bushes, trees
and brambles make the going hard. Something moves in the dark.`,wc=`Little light comes through the leaves of the trees. Brambles and
bushes give way to a small stream. Something moves in the dark.`,P0={"0,0":`Welcome to this adventure game.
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
but something stirs beneath the surface.`,"4,0":et,"4,1":et,"4,2":et,"4,3":Ei,"4,4":`The north bank of the river is dismal. Strange noises can be heard,
and you sense a curse. Here is the bridge that crosses to the south
bank; the air feels hostile and urges you across.`,"4,5":`The river flows under the rocks and the roots of the forest's trees.
The sounds of the forest grow louder and you feel watched.`,"4,6":`A gap between brambles and bushes lets you into the gloomy forest.
Light is scarce and the shadows are threatening.`,"4,7":Ei,"5,0":`The tunnel of the dark, gloomy cave goes on. A great cobweb blocks
the way south. One careless move could make you its prey.`,"5,1":et,"5,2":`The tunnel of the dark, gloomy cave goes on. The walls are damp, and
the sound of water grows louder. Walk carefully, or you will slip or
trip.`,"5,3":`The forest is dark, and beside you you have found a great wall of
solid rock to the west: the mountain, probably.`,"5,4":wc,"5,5":ns,"5,6":`The forest stretches out, dark and mysterious. You are in a small
clearing where the sky can be seen. You notice the forest is
restless.`,"5,7":ns,"6,0":et,"6,1":et,"6,2":`You are inside the cave; it is dark and gloomy. The walls are damp and
water can be heard running somewhere far off. You try to look ahead,
but it seems to have no end.`,"6,3":`The forest is dark, and beside you you have found a great wall of
solid rock to the west: the mountain, probably. You notice the rock
is damp; there is very likely a cave.`,"6,4":`Little light comes through the leaves of the trees. Brambles and
bushes give way to a small stream. A bridge crosses the stream to the
eastern part of the forest; there, under a tree, is the house of a
troll you will have to get past if you want to go east.`,"6,5":Ei,"6,6":`The forest stretches out, dark, mysterious and restless. You are in a
small clearing where the sky can be seen.`,"6,7":`In this part of the forest the light begins to fail. Tangles of
bushes and brambles slow your steps. You notice something moving
among the shadows.`,"7,0":et,"7,1":et,"7,2":`You are a few steps inside the cave. Cold, damp air reaches you from
within. You try to see where it ends, but you cannot. You hear
murmurs from deep inside.`,"7,3":`Little light comes through the leaves of the trees. A tangle of
climbing plants stirs to the west: it is the mouth of a cave. You
feel a presence watching you.`,"7,4":wc,"7,5":ns,"7,6":ns,"7,7":ns},Bn=(t,e)=>t[e]??e,B0=C0.map(t=>({...t,name:Bn(Dl,t.name)})),F0=N0.map(t=>({...t,name:Bn(Kf,t.name),drops:Bn(Dl,t.drops)})),R0=Object.fromEntries(Object.entries(j0).map(([t,e])=>[t,{...e,name:Bn(L0,e.name),holds:Bn(Dl,Bn(Kf,e.holds)),text:P0[t]??e.text}])),D0={items:B0,monsters:F0,rooms:R0},Ca=16,{items:sl,monsters:W0,rooms:H0}=D0,yc=["norte","sur","este","oeste"],q0={norte:[1,0],sur:[-1,0],este:[0,1],oeste:[0,-1]},bc=[0,0],vc=[1,0],Na=(t,e)=>t.find(n=>n.name===e);function kc(t){const e=Na(sl,t);if(e)return{item:e};const n=Na(W0,t);return n?{monster:n}:null}class qn{places=new Map;at=[bc[0],bc[1]];life=Ca;weapon=null;shield=null;key=null;visited=new Set;constructor(){for(const[e,n]of Object.entries(H0))this.places.set(e,{room:n,exits:[...n.exits],holds:kc(n.holds)});this.visited.add(this.here())}here(){return`${this.at[0]},${this.at[1]}`}place(){const e=this.places.get(this.here());if(!e)throw new Error(`no room at ${this.here()}`);return e}get won(){return this.at[0]===vc[0]&&this.at[1]===vc[1]}get spent(){return this.life<=0}save(){return JSON.stringify({at:this.at,life:this.life,held:[this.weapon?.name??null,this.shield?.name??null,this.key?.name??null],visited:[...this.visited],places:[...this.places].map(([e,n])=>[e,n.exits,n.holds?"item"in n.holds?n.holds.item.name:n.holds.monster.name:null])})}static load(e){const n=JSON.parse(e),s=new qn;s.at=n.at,s.life=n.life,[s.weapon,s.shield,s.key]=n.held.map(o=>o?Na(sl,o)??null:null),s.visited.clear();for(const o of n.visited)s.visited.add(o);for(const[o,a,i]of n.places){const r=s.places.get(o);r&&Object.assign(r,{exits:a,holds:i?kc(i):null})}return s}charted(){return[...this.visited].sort().flatMap(e=>{const n=this.places.get(e);if(!n)return[];const{holds:s}=n;return[{where:e,name:n.room.name,exits:[n.exits[0],n.exits[1],n.exits[2],n.exits[3]],holds:s?"item"in s?{kind:s.item.kind,name:s.item.name}:{kind:"monster",name:s.monster.name}:null}]})}look(){const{room:e,exits:n,holds:s}=this.place();return{name:e.name,text:e.text,...s&&"monster"in s?{monster:s.monster.name}:{},...s&&"item"in s?{item:s.item.name,itemKind:s.item.kind}:{},exits:yc.flatMap((o,a)=>(n[a]??-1)>=0?[{direction:o,locked:(n[a]??0)>0}]:[]),at:[this.at[0],this.at[1]],life:this.life,...this.weapon?{weapon:this.weapon.name}:{},...this.shield?{shield:this.shield.name}:{},...this.key?{key:this.key.name}:{}}}go(e){const n=this.place(),s=yc.indexOf(e),o=n.exits[s]??-1;if(o<0)return"There is no way out that way.";if(o>0){if(!this.key||this.key.value!==o)return"The way is locked and you are not carrying the key.";n.exits[s]=0,this.key=null}const[a,i]=q0[e];return this.at=[this.at[0]+a,this.at[1]+i],this.visited.add(this.here()),""}take(){const e=this.place();if(!e.holds||!("item"in e.holds))return"There is nothing here to take!";const{item:n}=e.holds;if(n.kind==="food")return this.life=Math.min(Ca,this.life+n.value),e.holds=null,"Yum yum!";const s=n.kind,o=this[s];return this[s]=n,e.holds=o?{item:o}:null,{weapon:"You have taken a weapon.",shield:"You have taken a shield.",key:"You have taken a key."}[s]}attack(){const e=this.place();if(!e.holds||!("monster"in e.holds))return"There is no monster to attack!";if(!this.weapon)return"You have no weapon to attack with!";const{monster:n}=e.holds,s=[];if(this.weapon.value-n.defence>0){const a=Na(sl,n.drops);e.holds=a?{item:a}:null,s.push("The monster has been defeated!")}const o=n.attack-(this.shield?.value??0);return o>0&&(this.life-=o,s.push("OUCH!")),s.join(" ")||"Neither of you gets anywhere."}run(e){const n=e.trim().toLowerCase(),s={norte:"norte",north:"norte",n:"norte",sur:"sur",south:"sur",s:"sur",este:"este",east:"este",e:"este",oeste:"oeste",west:"oeste",w:"oeste"}[n];return s?this.go(s):n==="coger"||n==="take"||n==="get"?this.take():n==="atacar"||n==="attack"||n==="hit"?this.attack():n==="mirar"||n==="look"||n==="l"||n===""?"":"I do not understand you."}}function xn(t,e){const n=Math.max(...t.map(o=>o.length)),s=[];return t.forEach((o,a)=>{for(let i=0;i<o.length;){const r=o[i]??".";let l=i+1;for(;o[l]===r;)l+=1;const h=e[r];r!=="."&&h&&s.push(`<rect x="${i}" y="${a}" width="${l-i}" height="1" fill="${h}"/>`),i=l}}),`<svg class="pixel" viewBox="0 0 ${n} ${t.length}" shape-rendering="crispEdges" aria-hidden="true">${s.join("")}</svg>`}const Sn={k:"var(--ink)",a:"var(--accent)",m:"#aeb8c4",g:"#d4a017",b:"#8a5a2b",r:"#c0392b",w:"#f1f1ee",l:"#3f9b4b"},qs={weapon:xn(["......mm",".....mmm","....mmm.","g..mmm..",".gmmm...","..bg....",".b..g...","b......."],Sn),shield:xn([".kkkkkk.","kmmrrmmk","kmmrrmmk","krrrrrrk","kmmrrmmk",".kmrrmk.","..kmmk..","...kk..."],Sn),food:xn(["....b...","...b.ll.",".rrbrr..","rrrrrrr.","rwrrrrr.","rrrrrrr.",".rrrrr..","..r.r..."],Sn),key:xn(["........",".ggg....","g...g...","g...gggg","g...g.g.",".ggg..gg","........","........"],Sn),monster:xn(["........","...rr...","..rrrr..",".rwrrwr.",".rkrrkr.","rrrrrrrr","rrkkkkrr","r.r..r.r"],Sn),player:xn(["...kk...","..kkkk..","...kk...",".aaaaaa.","a.aaaa.a","..aaaa..","..a..a..",".kk..kk."],Sn)},$o=8,z0=["n","s","e","w"];function G0(t,e){const n=new Map(t.map(o=>[o.where,o])),s=[];for(let o=$o-1;o>=0;o-=1)for(let a=0;a<$o;a+=1){const i=`${o},${a}`,r=n.get(i),l=e[0]===o&&e[1]===a;if(!r){s.push(`<span class="cell" data-where="${i}"><span></span></span>`);continue}const h=z0.flatMap((m,f)=>{const p=r.exits[f]??-1;return p<0?[`wall-${m}`]:p>0?[`door-${m}`]:[]}),c=["cell","seen",l?"here":"",...h].filter(Boolean).join(" "),u=r.holds?`<span class="thing${r.holds.kind==="monster"?" monster":""}" title="${A(r.holds.name)}">${qs[r.holds.kind]}</span>`:"",d=l?`<span class="player">${qs.player}</span>`:"";s.push(`<span class="${c}" data-where="${i}" title="${A(r.name)}"><span class="room">${A(r.name)}</span>${u}${d}</span>`)}return`<div class="map" role="img" aria-label="The map: ${t.length} of ${$o*$o} rooms seen">${s.join("")}</div>`}const _0={norte:"north",sur:"south",este:"east",oeste:"west"};function U0(t){const e=["weapon","shield","key"].flatMap(s=>t[s]?[`<span class="held">${qs[s]}${A(t[s]??"")}</span>`]:[]),n=Array.from({length:Ca},(s,o)=>`<span class="heart${o<t.life?" full":""}"></span>`).join("");return`<p class="gear"><span class="hearts" title="${t.life} of ${Ca} life">${n}</span>${e.join("")}</p>`}function Y0(t){const e=t.exits.map(({direction:s,locked:o})=>`${_0[s]}${o?" (locked)":""}`),n=[t.weapon&&`weapon:${t.weapon}`,t.shield&&`shield:${t.shield}`,t.key&&`key:${t.key}`].filter(Boolean).join(" ");return`<div class="seen"><h4>===== ${A(t.name)} =====</h4><p>${A(t.text).replace(/\n/g,"<br>")}</p>`+(t.monster?`<p class="monster">${qs.monster}There is a monster here: ${A(t.monster)}</p>`:"")+(t.item?`<p class="item">${qs[t.itemKind??"weapon"]}There is: ${A(t.item)}</p>`:"")+`<p class="exits">Exits: ${e.length?e.join(", "):"none"}.</p>`+U0(t)+`<p class="status">(${t.at[1]},${t.at[0]})| ${A(n)} ${t.life}&gt;</p></div>`}function Vf(t){return`<div class="adventure">${G0(t.charted(),t.look().at)}${Y0(t.look())}</div>`}const J0=()=>Vf(new qn),Xf="adventure",K0=["north","south","east","west","take","attack"];function V0(t){let e=X0()??new qn;const n=y("div"),s=y("p",{class:"said"}),o=y("input",{type:"text",autocomplete:"off",spellcheck:!1,placeholder:"north, south, east, west, take, attack"});function a(c=""){n.innerHTML=Vf(e),s.textContent=e.spent&&!c?"Game over; better luck next time.":c,e.won&&(s.textContent="CONGRATULATIONS! You have reached the pantry."),r()}function i(c){const u=e.run(c);a(u),o.value="",o.focus()}function r(){try{localStorage.setItem(Xf,e.save())}catch{}}const l=y("form",{onsubmit:c=>(c.preventDefault(),i(o.value))},y("span",{class:"ps1"},"> "),o),h=y("div",{class:"row"},...K0.map(c=>y("button",{type:"button",onclick:()=>i(c)},c)),y("button",{type:"button",class:"quiet",onclick:()=>(e=new qn,a(""))},"start again"));return t.replaceChildren(n,s,l,h),a(""),()=>r()}function X0(){try{const t=localStorage.getItem(Xf);return t?qn.load(t):null}catch{return null}}const Z0={name:"adventure",apps:{adventure:V0},stills:{adventure:J0}},ln="program-asked";function Wt(t,e){try{const n=JSON.parse(t(e));return typeof n?.year=="number"&&typeof n.through=="string"?n:null}catch{return null}}async function Wl(t){try{const e=await fetch(t),n=e.ok?await e.text():"";return Wt(()=>n,t)}catch{return null}}const Q0=["January","February","March","April","May","June","July","August","September","October","November","December"];function kt(t){return`${Number(t.slice(8,10))} ${Q0[Number(t.slice(5,7))-1]}`}function Xa(t,e=null){const n=e&&!t.years.includes(e.year)?e:null,s=n&&n.refreshed>t.refreshed?n.refreshed:t.refreshed,o=`${kt(s)} ${s.slice(0,4)}`,a=`${Math.min(...t.years)} to ${Math.max(...t.years)}`,i=n?`, and ${n.year} so far, to ${kt(n.through)}`:"";return`<p class="source">Source: ${A(t.attribution)} <a href="${A(t.dataset)}">The dataset, at its source.</a> This site keeps sums of the finished years ${a}${i}, last added to on ${o}.</p>`}function Hl(t,e,n){const s=t.querySelector("p.source");if(s)return s;const o=document.createElement("div");return Promise.all([fetch(e).then(a=>a.json()),n?Wl(n):null]).then(([a,i])=>{o.innerHTML=Xa(a,i)}).catch(()=>{}),o}function St(t,e,n){const s=e?.files[n]?.years[e.year];return!e||s===void 0||String(e.year)in t.years?t:{...t,years:{...t.years,[e.year]:s},soFar:{year:e.year,through:e.through}}}const xe=[{code:"08019004",name:"Barcelona (Poblenou)",kind:"background",area:"urban"},{code:"08019043",name:"Barcelona (Eixample)",kind:"traffic",area:"urban"},{code:"08019044",name:"Barcelona (Gràcia - Sant Gervasi)",kind:"traffic",area:"urban"},{code:"08019057",name:"Barcelona (Palau Reial)",kind:"background",area:"urban"},{code:"08019058",name:"Barcelona (Observatori Fabra)",kind:"background",area:"suburban"},{code:"08015021",name:"Badalona",kind:"background",area:"urban"},{code:"08187012",name:"Sabadell",kind:"traffic",area:"urban"},{code:"17079003",name:"Girona (Escola de Música)",kind:"traffic",area:"urban"},{code:"25120001",name:"Lleida",kind:"traffic",area:"urban"},{code:"43148028",name:"Tarragona (Parc de la Ciutat)",kind:"background",area:"urban"},{code:"08137001",name:"Montseny (La Castanya)",kind:"background",area:"rural"}];function zs(t,e){return e==="workdays"?[t.workdays]:e==="weekends"?[t.weekends]:[t.workdays,t.weekends]}const ev=t=>(t%4===0&&t%100!==0||t%400===0?366:365)*24,Ii=t=>t.reduce((e,n)=>e+n.reduce((s,o)=>s+o,0),0);function ql(t,e){return Object.entries(t.years).map(([n,s])=>{const o=zs(s,e),a=o.reduce((l,h)=>l+Ii(h.counts),0),i=o.reduce((l,h)=>l+Ii(h.sums),0),r=zs(s,"all").reduce((l,h)=>l+Ii(h.counts),0);return{year:Number(n),mean:a>0?i/a:Number.NaN,measured:r/ev(Number(n))}}).filter(({mean:n})=>!Number.isNaN(n)).sort((n,s)=>n.year-s.year)}function zl(t,e){const n=Object.entries(t.years).filter(([s])=>Number(s)>=e.from&&Number(s)<=e.to).flatMap(([,s])=>zs(s,e.days));return Array.from({length:24},(s,o)=>Array.from({length:12},(a,i)=>{const r=n.reduce((h,c)=>h+(c.sums[i]?.[o]??0),0),l=n.reduce((h,c)=>h+(c.counts[i]?.[o]??0),0);return{mean:l>0?r/l:null,count:l}}))}const Tn=[[0,[0,255,0]],[20,[225,225,0]],[40,[255,0,0]],[60,[225,0,225]],[80,[64,0,64]],[230,[16,0,8]]],tv=([t,e,n])=>(.299*t+.587*e+.114*n)/255;function Gl(t){const e=Math.max(0,Math.min(t,230)),n=Math.max(1,Tn.findIndex(([h])=>h>=e)),[s,o]=Tn[n-1]??Tn[0],[a,i]=Tn[n]??Tn[Tn.length-1],r=(e-s)/(a-s),l=o.map((h,c)=>Math.round(h+((i[c]??0)-h)*r));return{background:`rgb(${l.join(",")})`,light:tv(l)<.45}}const ua=80,Zf=["January","February","March","April","May","June","July","August","September","October","November","December"],Qf=t=>String(t+1).padStart(2,"0");function nv(t,e,n){if(t.mean===null)return'<td class="none"></td>';const{background:s,light:o}=Gl(t.mean),a=o?' class="deep"':"",i=`${Zf[n]}, hour ${Qf(e)}: ${t.mean.toFixed(1)} µg/m³, the mean of ${t.count} measurements`;return`<td${a} style="background:${s}" title="${i}">${Math.round(t.mean)}</td>`}function sv(t){const e=`<tr><th></th>${Zf.map(s=>`<th scope="col">${s.slice(0,3)}</th>`).join("")}</tr>`,n=t.map((s,o)=>`<tr><th scope="row">${Qf(o)}</th>${s.map((a,i)=>nv(a,o,i)).join("")}</tr>`);return`<table class="heat graded"><thead>${e}</thead><tbody>${n.join("")}</tbody></table>`}const xo=720,Ci=190,qe={top:14,right:8,bottom:22,left:34};function ep(t,e,n){const s=Math.min(...t),o=Math.max(...t),a=xo-qe.left-qe.right,i=Ci-qe.top-qe.bottom,r=a/Math.max(1,o-s+1),l=f=>qe.left+(f-s)*r,h=f=>qe.top+i-(f-e)/Math.max(1e-9,n-e)*i,u=Ja(n-e).map(f=>Math.round((f+e)*100)/100).map(f=>`<line class="grid" x1="${qe.left}" x2="${xo-qe.right}" y1="${O(h(f))}" y2="${O(h(f))}"/><text x="${qe.left-4}" y="${O(h(f)+3)}" text-anchor="end">${f}</text>`).join(""),d=o-s>12?5:1,m=Array.from({length:o-s+1},(f,p)=>s+p).filter(f=>f%d===0).map(f=>`<text x="${O(l(f)+r/2)}" y="${Ci-6}" text-anchor="middle">${f}</text>`).join("");return{slot:r,x:l,y:h,left:qe.left,right:xo-qe.right,top:qe.top,height:i,levels:f=>f.map(({from:p,to:g,value:w,label:b})=>`<line class="span" x1="${O(l(p))}" x2="${O(l(g)+r)}" y1="${O(h(w))}" y2="${O(h(w))}"/><text class="span" x="${O((l(p)+l(g)+r)/2)}" y="${O(h(w)-5)}" text-anchor="middle">${b}</text>`).join(""),wrap:(f,p)=>`<svg class="years" viewBox="0 0 ${xo} ${Ci}" role="img" aria-label="${f}">${u}${m}${p}</svg>`}}function ol(t,e){const n=Math.max(e.top??0,...t.map(({value:c})=>c),1),s=ep(t.map(({year:c})=>c),0,n),{x:o,y:a,slot:i}=s,r=t.map(({year:c,value:u,title:d,chosen:m,partial:f,running:p,colour:g})=>`<rect class="${["bar",m?"chosen":"",p?"running":f?"partial":""].filter(Boolean).join(" ")}" data-year="${c}"${g?` style="--bar:${g}"`:""} x="${O(o(c)+i*.15)}" y="${O(a(u))}" width="${O(i*.7)}" height="${O(a(0)-a(u))}"/><rect class="hit" data-year="${c}" x="${O(o(c))}" y="${s.top}" width="${O(i)}" height="${s.height}"><title>${d}</title></rect>`).join(""),l=(e.references??[]).map(({value:c,label:u})=>`<line class="reference" x1="${s.left}" x2="${s.right}" y1="${O(a(c))}" y2="${O(a(c))}"/><text class="reference" x="${s.right-2}" y="${O(a(c)-3)}" text-anchor="end">${u}</text>`).join(""),h=s.levels(e.spans??[]);return s.wrap(e.label,`${r}${l}${h}`)}const ov=.75,av=[{value:40,label:"EU limit, 40"},{value:10,label:"WHO guideline, 10"}];function iv(t,e,n){const s=t.map(({year:o,mean:a,measured:i})=>{const r=o>=e.from&&o<=e.to;if(o===n?.year)return{year:o,value:a,running:!0,chosen:r,title:`${o} so far, to ${kt(n.through)}: ${a.toFixed(1)} µg/m³`};const l=i<ov,h=l?`, from only ${Math.round(i*100)}% of the year's hours`:"";return{year:o,value:a,partial:l,colour:Gl(a).background,chosen:r,title:`${o}: ${a.toFixed(1)} µg/m³${h}`}});return ol(s,{label:"Mean NO2 of each year, µg/m³",top:ua,references:av})}const $c={all:"every day of the week",workdays:"Monday to Friday",weekends:"Saturdays and Sundays"};function rv(){const t=Array.from({length:ua/5+1},(n,s)=>Gl(s*5).background),e=[0,20,40,60,ua].map(n=>`<span>${n===ua?`${n}+`:n}</span>`).join("");return`<div class="scale" aria-hidden="true"><div class="ramp" style="background:linear-gradient(to right,${t.join(",")})"></div><div class="ticks">${e}</div><div class="ticks words"><span>clean</span><span>EU limit</span><span>twice it</span></div></div>`}function tp(t,e){const n=Object.keys(t.years).map(Number),s=Math.max(e.from,Math.min(...n)),o=Math.min(e.to,Math.max(...n)),{soFar:a}=t,i=a&&a.year>=s&&a.year<=o?`, ${a.year} to ${kt(a.through)}`:"",r=`${s===o?String(s):`${s}–${o}`}${i}`;return`<figure class="no2"><figcaption><strong>${t.name}</strong> · ${t.kind}, ${t.area} · mean NO2 in µg/m³ by hour of the day and month of the year · ${$c[e.days]}, ${r}</figcaption>`+sv(zl(t,e))+rv()+`<h4>The mean of each year, ${$c[e.days]}</h4>`+iv(ql(t,e.days),{from:s,to:o},a)+"</figure>"}function xs(t){const e=Object.keys(t.years).map(Number);return{from:Math.min(...e),to:Math.max(...e),days:"all"}}const lv=[["all","every day"],["workdays","Monday to Friday"],["weekends","Saturday and Sunday"]];function hv(t){const e=new Map,n=Wl("/data/no2/running.json"),s=Hl(t,"/data/no2/index.json","/data/no2/running.json"),o=y("div");o.append(...t.querySelectorAll("figure"));let a=null,i={from:0,to:9999,days:"all"},r=null,l=!1;const h=(v,k=String(v))=>y("option",{value:v},k),c=y("select",{onchange:()=>{w(c.value)}},...xe.map(({code:v,name:k})=>h(v,k))),u=y("select",{onchange:()=>g({days:u.value})},...lv.map(([v,k])=>h(v,k))),d=y("select",{onchange:()=>g({from:Number(d.value),to:Math.max(Number(d.value),i.to)})}),m=y("select",{onchange:()=>g({to:Number(m.value),from:Math.min(Number(m.value),i.from)})}),f=y("button",{type:"button",onclick:()=>a&&g(xs(a))},"every year");function p(){a&&(o.innerHTML=tp(a,i),d.value=String(i.from),m.value=String(i.to),u.value=i.days)}function g(v){i={...i,...v},p()}async function w(v){const k=e.get(v)??fetch(`/data/no2/${v}.json`).then(x=>x.json());e.set(v,k);try{const[x,S]=await Promise.all([k,n]);if(l||c.value!==v)return;const $=St(x,S,`${v}.json`),M=xs($),I=r!==null||a!==null&&(i.from!==xs(a).from||i.to!==xs(a).to);r&&(i=r),r=null;const C=Object.keys($.years).map(Number).filter(F=>F>=i.from&&F<=i.to),N=I&&C.length>0?{from:Math.min(...C),to:Math.max(...C)}:M;a=$,i={...N,days:i.days};const j=Object.keys($.years);d.replaceChildren(...j.map(F=>h(F))),m.replaceChildren(...j.map(F=>h(F))),p()}catch{e.delete(v),o.replaceChildren(y("p",{},"The measurements for this station did not arrive. The rest of the page does not depend on them."))}}t.addEventListener(ln,v=>{const{station:k,from:x,to:S,days:$}=v.detail;r={from:Number(x),to:Number(S),days:$},c.value=String(k),u.value=r.days,w(c.value)}),o.addEventListener("click",v=>{const k=v.target?.closest("[data-year]")?.getAttribute("data-year");k&&g({from:Number(k),to:Number(k)})});const b=y("div",{class:"row"},y("label",{},"Station ",c),y("label",{},"Days ",u),y("label",{},"Years ",d," to ",m),f);return t.replaceChildren(b,o,s),w(c.value),()=>{l=!0}}const Ks=["winter","spring","summer","autumn"],cv=["winter","winter","spring","spring","spring","summer","summer","summer","autumn","autumn","autumn","winter"];function Vs(t){return cv[((Math.round(t)-1)%12+12)%12]??"winter"}const _l={kind:"choice",choices:[{value:"all",label:"every day"},{value:"workdays",label:"Monday to Friday"},{value:"weekends",label:"Saturday and Sunday"}]};class Za extends Error{constructor(e){super(`waiting for ${e}`),this.path=e}path}function Ul(t,e){try{return t(e)}catch(n){if(n instanceof Za)throw n;return null}}const xc="/data/no2/running.json";function Yl(t,e){const n=e==="all"?xe.map(l=>l.code):[e];if(!xe.some(l=>l.code===n[0]))throw new Error(`station: there is no measuring point ${e}`);const s=Ul(t,xc),o=s===null?null:Wt(()=>s,xc),a=n.map(l=>St(JSON.parse(t(`/data/no2/${l}.json`)),o,`${l}.json`)),i=JSON.parse(t("/data/no2/index.json")),r=o&&o.refreshed>i.refreshed?o.refreshed:i.refreshed;return{stations:a,credit:{said:i.attribution,refreshed:r}}}const dv={kind:"choice",choices:xe.map(t=>({value:t.code,label:t.name}))},uv={name:"no2-hours",title:"NO2 by hour",role:"source",shelf:"Air",summary:"A measuring point's mean NO2 at each hour of the day, in each month, over the years asked for — together, or each year apart: the shape of a working day.",words:["pollution","air","nitrogen","dioxide"],sentence:"Take the NO2 of {days} at {station}, hour by hour in each month[, from {from}][, until {to}], the years {years}",inputs:[{name:"station",label:"measuring point",type:"text",initial:xe[0]?.code??"08019004",editor:dv},{name:"from",label:"from",type:"number",optional:!0,editor:{kind:"number",min:1991,max:2100,step:1}},{name:"to",label:"to",type:"number",optional:!0,editor:{kind:"number",min:1991,max:2100,step:1}},{name:"days",label:"days",type:"text",initial:"all",editor:_l},{name:"years",label:"the years",type:"text",initial:"together",editor:{kind:"choice",choices:[{value:"together",label:"all together"},{value:"each",label:"each apart"}]}}],outputs:[{name:"table",label:"table",type:"table"}],run:(t,{read:e})=>{const n=String(t.station);if(n==="all")throw new Error("measuring point: the hours are of one measuring point at a time");const{stations:s,credit:o}=Yl(e,n),a=s[0];if(!a)throw new Error(`station: there is no measuring point ${n}`);const i=Object.keys(a.years).map(Number),r=t.from===void 0?Math.min(...i):Number(t.from),l=t.to===void 0?Math.max(...i):Number(t.to),h=String(t.days),c=t.years==="each",d=(c?i.filter(p=>p>=r&&p<=l).sort((p,g)=>p-g).map(p=>[p,p]):[[r,l]]).flatMap(([p,g])=>zl(a,{from:p,to:g,days:h}).flatMap((w,b)=>w.map((v,k)=>({cell:v,month:k,hour:b}))).filter(({cell:w})=>w.mean!==null).sort((w,b)=>w.month-b.month||w.hour-b.hour).map(({cell:w,month:b,hour:v})=>({...c&&{year:p},month:b+1,season:Vs(b+1),hour:v+1,no2:w.mean,hours:w.count})));return{outputs:{table:{columns:[...c?[{name:"year",kind:"number",key:!0}]:[],{name:"month",kind:"number",key:!0},{name:"season",kind:"text",key:!0,about:"winter is December to February, as meteorologists count it",order:Ks},{name:"hour",kind:"number",key:!0,about:"the network's hour, 1 to 24; it does not say by which clock"},{name:"no2",kind:"number",unit:"µg/m³",about:c?"the mean of that hour, that month, that year":`the mean, ${r} to ${l}`},{name:"hours",kind:"number",about:"the hours the mean is of"}],rows:d,credits:[o]}},said:`${a.name}, ${r}–${l}`,settled:{from:r,to:l}}}},np={kind:"choice",choices:[...xe.map(t=>({value:t.code,label:t.name})),{value:"all",label:"every measuring point",pools:!0}]},mv=(t,e)=>new Date(Date.UTC(t,e+1,0)).getUTCDate()*24,Ni=t=>(t??[]).reduce((e,n)=>e+n,0),fv={name:"no2-months",title:"NO2 by month",role:"source",shelf:"Air",summary:"A measuring point of the Generalitat month by month: the mean NO2 of the month's hours, and how much of the month was measured.",words:["pollution","air","nitrogen","dioxide"],sentence:"Take the NO2 of {days} at {station}, month by month",inputs:[{name:"station",label:"measuring point",type:"text",initial:xe[0]?.code??"08019004",editor:np},{name:"days",label:"days",type:"text",initial:"all",editor:_l}],outputs:[{name:"table",label:"table",type:"table"}],run:(t,{read:e})=>{const n=String(t.station),s=String(t.days),{stations:o,credit:a}=Yl(e,n),i=o.flatMap(l=>Object.entries(l.years).flatMap(([h,c])=>Array.from({length:12},(u,d)=>{const m=zs(c,s),f=m.reduce((w,b)=>w+Ni(b.counts[d]),0);if(f===0)return null;const p=m.reduce((w,b)=>w+Ni(b.sums[d]),0),g=zs(c,"all").reduce((w,b)=>w+Ni(b.counts[d]),0);return{...n==="all"&&{station:l.code},year:Number(h),month:d+1,season:Vs(d+1),no2:p/f,hours:f,measured:g/mv(Number(h),d)}}).filter(u=>u!==null)));return{outputs:{table:{columns:[...n==="all"?[{name:"station",kind:"text",key:!0}]:[],{name:"year",kind:"number",key:!0},{name:"month",kind:"number",key:!0},{name:"season",kind:"text",key:!0,about:"winter is December to February, as meteorologists count it",order:Ks},{name:"no2",kind:"number",unit:"µg/m³",about:"the mean of the month's hours"},{name:"hours",kind:"number",about:"the hours the mean is of"},{name:"measured",kind:"number",about:"the share of the month's hours measured, 0 to 1"}],rows:i,credits:[a]}}}}},pv={name:"no2-stations",title:"Measuring points",role:"source",shelf:"Air",summary:"The NO2 measuring points themselves: their code, name, and what the network says each measures — traffic, or the background — and where.",words:["pollution","air","stations"],sentence:"Take the list of the measuring points",inputs:[],outputs:[{name:"table",label:"table",type:"table"}],run:()=>({outputs:{table:{columns:[{name:"station",kind:"text",key:!0},{name:"name",kind:"text"},{name:"kind",kind:"text",about:"traffic, or the background away from it"},{name:"area",kind:"text"}],rows:xe.map(e=>({station:e.code,name:e.name,kind:e.kind,area:e.area}))}}})},gv={name:"no2-years",title:"NO2 by year",role:"source",shelf:"Air",summary:"A measuring point year by year: the mean NO2 of every hour measured, and the share of the year that was.",words:["pollution","air","nitrogen","dioxide"],sentence:"Take the NO2 of {days} at {station}, year by year",inputs:[{name:"station",label:"measuring point",type:"text",initial:xe[0]?.code??"08019004",editor:np},{name:"days",label:"days",type:"text",initial:"all",editor:_l}],outputs:[{name:"table",label:"table",type:"table"}],run:(t,{read:e})=>{const n=String(t.station),{stations:s,credit:o}=Yl(e,n),a=s.flatMap(r=>ql(r,String(t.days)).map(({year:l,mean:h,measured:c})=>({...n==="all"&&{station:r.code},year:l,no2:h,measured:c,whole:r.soFar?.year===l?"no":"yes"})));return{outputs:{table:{columns:[...n==="all"?[{name:"station",kind:"text",key:!0}]:[],{name:"year",kind:"number",key:!0},{name:"no2",kind:"number",unit:"µg/m³",about:"the mean of every hour measured"},{name:"measured",kind:"number",about:"the share of the year's hours measured, 0 to 1"},{name:"whole",kind:"text",about:"no for the year still running"}],rows:a,credits:[o]}}}}},wv=[fv,gv,uv,pv],yv="https://analisi.transparenciacatalunya.cat/resource";function sp(t,e){const n=new URL(`${yv}/${t}.json`);for(const[s,o]of Object.entries(e))o!==void 0&&n.searchParams.set(`$${s}`,String(o));return n.toString()}const Sc="tasf-thgu",op=Array.from({length:24},(t,e)=>String(e+1).padStart(2,"0")),bv=0,vv=6,So=()=>Array.from({length:12},()=>new Array(24).fill(0)),kv=()=>({workdays:{sums:So(),counts:So()},weekends:{sums:So(),counts:So()}});function Tc(t){if(!Array.isArray(t))throw new Error("the portal did not answer with rows");if(t.length===0)throw new Error("the portal answered with no rows");return t}function $v(t,e){const n=Number(e.month)-1;op.forEach((s,o)=>{const a=t.sums[n],i=t.counts[n];if(!a||!i)throw new Error(`month ${e.month} is not a month`);a[o]=(a[o]??0)+Number(e[`s${s}`]??0),i[o]=(i[o]??0)+Number(e[`n${s}`]??0)})}function Mc(t,e,n){if(n.some(o=>Number(o.days)>5))throw new Error("some days are in the portal twice");const s=new Map;for(const o of n){const a=o.codi_eoi??"",i=s.get(a)??kv();s.set(a,i);const r=Number(o.dow);$v(r===bv||r===vv?i.weekends:i.workdays,o)}return Object.fromEntries(xe.map(o=>{const a=`${o.code}.json`,i=s.get(o.code),r={...t[a]?.years,...i?{[e]:i}:{}};return[a,{...o,years:r}]}))}const xv={name:"no2",directory:"public/data/no2",firstYear:1991,files:xe.map(t=>`${t.code}.json`),about:{measures:"NO2, hourly, µg/m³",network:"Xarxa de Vigilància i Previsió de la Contaminació Atmosfèrica",attribution:"Generalitat de Catalunya, Xarxa de Vigilància i Previsió de la Contaminació Atmosfèrica. Dades obertes.",dataset:`https://analisi.transparenciacatalunya.cat/d/${Sc}`,stations:xe},requestsFor(t){const e=xe.map(s=>`'${s.code}'`).join(","),n=op.map(s=>`sum(h${s}) as s${s}, count(h${s}) as n${s}`).join(", ");return[sp(Sc,{select:`codi_eoi, date_extract_m(data) as month, date_extract_dow(data) as dow, count(*) as days, max(data) as last, ${n}`,where:`contaminant='NO2' and codi_eoi in (${e}) and data between '${t}-01-01T00:00:00' and '${t}-12-31T23:59:59'`,group:"codi_eoi,month,dow",limit:5e3})]},withYear(t,e,n){const s=Tc(n[0]);if(!s.some(o=>o.month==="12"))throw new Error("the year does not reach December yet");return Mc(t,e,s)},soFar(t,e){const n=Tc(e[0]),s=n.reduce((o,a)=>(a.last??"")>o?a.last??"":o,"").slice(0,10);return{files:Mc({},t,n),through:s}}};function Qa(t,e){const n=new RegExp(`^(\`\`\`)?::${e}(\\s+--[a-z0-9-]+)*$`);return t.pages.find(s=>s.body.split(`
`).some(o=>n.test(o.trim())))}const ji="all",Ac=["all","workdays","weekends"],Oc=t=>`${t.slice(0,-1).join(", ")} or ${t.at(-1)}`,Sv=t=>typeof t=="number"?t:typeof t=="string"&&t.trim()!==""?Number(t):Number.NaN;function To(t,e,n,s=-1/0,o=1/0){if(e===void 0)return{};const a=Sv(e);return Number.isInteger(a)&&a>=s&&a<=o?{value:a}:{refused:`${t}: ${String(e)} is not ${n}`}}function Tv(t){const e=xe.map(({code:r})=>r),n=String(t.station??e[0]);if(n!==ji&&!e.includes(n))return{refused:`station: ${n} is not one of ${Oc([...e,ji])}`};const s=String(t.days??"all");if(!Ac.includes(s))return{refused:`days: ${s} is not one of ${Oc(Ac)}`};const o={from:To("from",t.from,"a year"),to:To("to",t.to,"a year"),month:To("month",t.month,"a month from 1 to 12",1,12),hour:To("hour",t.hour,"an hour from 1 to 24",1,24)},a=Object.values(o).find(r=>"refused"in r);if(a)return a;const i=Object.fromEntries(Object.entries(o).flatMap(([r,l])=>"value"in l&&l.value!==void 0?[[r,l.value]]:[]));return{codes:n===ji?e:[n],days:s,...i}}const Ec="no2",Mv=["January","February","March","April","May","June","July","August","September","October","November","December"],al={all:"every day of the week",workdays:"Monday to Friday",weekends:"Saturdays and Sundays"},jn=t=>Math.round(t*10)/10,Av=t=>String(t).padStart(2,"0"),Li=({month:t,hour:e,meanMicrogramsPerM3:n})=>`hour ${Av(e)} of ${Mv[t-1]}: ${n} µg/m³`,Ov=t=>t("/data/no2/running.json").then(e=>Wt(()=>e,""),()=>null);async function Ev(t,e,n){return(await Promise.allSettled(t.map(o=>e(`/data/no2/${o}.json`).then(a=>St(JSON.parse(a),n,`${o}.json`))))).flatMap(o=>o.status==="fulfilled"?[o.value]:[])}function ap(t,e){return ql(t,e).map(({year:n,mean:s,measured:o})=>({year:n,meanMicrogramsPerM3:jn(s),measuredShare:Math.round(o*100)/100,...n===t.soFar?.year&&{soFarThrough:t.soFar.through}}))}function Iv(t){return t.flatMap((e,n)=>e.flatMap((s,o)=>s.mean===null?[]:[{month:o+1,hour:n+1,meanMicrogramsPerM3:jn(s.mean),measurements:s.count}]))}function Cv(t,e){const n=Object.keys(t.years).map(Number),s=Math.max(e.from??-1/0,Math.min(...n)),o=Math.min(e.to??1/0,Math.max(...n)),a=zl(t,{from:s,to:o,days:e.days}),i=Iv(a),r=i.reduce((m,f)=>m+f.measurements,0),l=r?jn(a.flat().reduce((m,f)=>m+(f.mean??0)*f.count,0)/r):null,h=[...i].sort((m,f)=>f.meanMicrogramsPerM3-m.meanMicrogramsPerM3),{month:c,hour:u}=e,d=c!==void 0&&u!==void 0?{cell:i.find(m=>m.month===c&&m.hour===u)??null}:c!==void 0?{byHour:a.map(m=>m[c-1]?.mean===null?null:jn(m[c-1].mean))}:u!==void 0?{byMonth:(a[u-1]??[]).map(m=>m.mean===null?null:jn(m.mean))}:{byHourAndMonth:a.map(m=>m.map(f=>f.mean===null?null:jn(f.mean)))};return{station:{code:t.code,name:t.name,kind:t.kind,area:t.area},days:al[e.days],from:s,to:o,meanMicrogramsPerM3:l,...h[0]&&{highest:h[0],lowest:h.at(-1)},...d,annualMeans:ap(t,e.days).filter(({year:m})=>m>=s&&m<=o)}}function Nv(t,e){const{station:n,days:s,from:o,to:a,meanMicrogramsPerM3:i,highest:r,lowest:l,annualMeans:h}=t,c=`${o===a?o:`${o}–${a}`}${e&&e.year>=o&&e.year<=a?`, ${e.year} to ${kt(e.through)}`:""}`,u="cell"in t&&t.cell?` In ${Li(t.cell)}.`:"",d=r&&l?`; highest in ${Li(r)}, lowest in ${Li(l)}`:"",m=h.filter(({soFarThrough:g})=>!g).at(-1),f=h.find(({soFarThrough:g})=>g),p=`${m?` ${m.year}: ${m.meanMicrogramsPerM3} µg/m³.`:""}${f?` ${f.year} so far, to ${kt(f.soFarThrough)}: ${f.meanMicrogramsPerM3} µg/m³.`:""}`;return`${n.name}, ${s}, ${c}: ${i??"nothing measured"}${i===null?"":" µg/m³ on average"}${d}.${u}${p}`}const jv={name:"no2",description:"Hourly NO2 at eleven measuring points of the Generalitat de Catalunya, from 1991, added up by hour of the day and month of the year: for a station, the mean of the years and days asked for, hour by month, where it is highest and lowest, and the mean of every year, the year still running so far; for all, the stations side by side. The EU's annual limit is 40 µg/m³; the WHO's guideline, since 2021, is 10.",inputSchema:{type:"object",properties:{station:{type:"string",enum:[...xe.map(({code:t})=>t),"all"],default:xe[0]?.code,description:`${xe.map(({code:t,name:e,kind:n})=>`${t} ${e}, ${n}`).join("; ")}; or all of them`},days:{type:"string",enum:["all","workdays","weekends"],default:"all",description:"every day, Monday to Friday, or Saturdays and Sundays"},from:{type:"integer",description:"the first year; the station's first when left out"},to:{type:"integer",description:"the last year; the station's last, the year still running among them, when left out"},month:{type:"integer",minimum:1,maximum:12,description:"one month of the table, January being 1"},hour:{type:"integer",minimum:1,maximum:24,description:"one hour of the table, numbered 1 to 24 as the network numbers them, without saying by which clock"}},required:[],additionalProperties:!1},readOnly:!0,shows:!0,async answer(t,{site:e,read:n}){const s=Tv(t);if("refused"in s)return s;const o=JSON.parse(await n("/data/no2/index.json")),a=await Ov(n),i=await Ev(s.codes,n,a);if(i.length===0)return{refused:"the measurements did not arrive; ask again"};const r=Qa(e,Ec)?.route,l={source:o.attribution,refreshed:a&&i.some(m=>m.soFar)?a.refreshed:o.refreshed,...r!==void 0&&{route:r}};if(s.codes.length===1){const[m]=i,f=Cv(m,s);return{summary:Nv(f,m.soFar),data:f,...l,show:{app:Ec,values:{station:m.code,from:f.from,to:f.to,days:s.days}}}}const h=i.map(m=>{const f=ap(m,s.days);return{station:m,means:f,finished:f.filter(({soFarThrough:p})=>!p)}}),c=Math.max(...h.flatMap(({finished:m})=>m.map(({year:f})=>f))),u=h.map(({station:m,means:f,finished:p})=>({code:m.code,name:m.name,kind:m.kind,area:m.area,year:c,meanMicrogramsPerM3:p.find(g=>g.year===c)?.meanMicrogramsPerM3??null,soFar:f.find(({soFarThrough:g})=>g)??null})).sort((m,f)=>(f.meanMicrogramsPerM3??-1)-(m.meanMicrogramsPerM3??-1)),d=u.map(({name:m,meanMicrogramsPerM3:f})=>`${m} ${f===null?"not measured":`${f} µg/m³`}`).join("; ");return{summary:`The mean of ${c}, ${al[s.days]}: ${d}.`,data:{days:al[s.days],stations:u},...l}}},Lv=t=>{const e=`${xe[0]?.code}.json`,n=Wt(t,"/data/no2/running.json"),s=St(JSON.parse(t(`/data/no2/${e}`)),n,e),o=JSON.parse(t("/data/no2/index.json"));return tp(s,xs(s))+Xa(o,n)},Pv={name:"air-quality",apps:{no2:hv},stills:{no2:Lv},sources:[xv],tools:[jv],nodes:wv},Bv={TM:/href="(https:\/\/[^"]+\/Barcelona_TM_m_[^"/]+\.txt)"/,PPT:/href="(https:\/\/[^"]+\/Barcelona_PPT_m_[^"/]+\.txt)"/},Fv={TM:"temperatures",PPT:"rain"};function Rv(t,e){const n=Bv[e].exec(t)?.[1];if(!n)throw new Error(`the Meteocat's page no longer links to the series of ${Fv[e]}`);return n}const Dv=-99;function Wv(t){const e=t.split(/\r?\n/),n=e.findIndex(o=>o.startsWith("ANY	"));if(n<0)throw new Error("the answer is not the series: it names no columns");const s=new Map;for(const o of e.slice(n+1)){if(o.trim()==="")continue;const[a,...i]=o.trim().split("	"),r=Number(a);if(!Number.isInteger(r))throw new Error(`the series has a row that is not a year: ${a}`);if(i.length!==12)throw new Error(`${r} has ${i.length} months, not 12`);if(s.has(r))throw new Error(`the series has ${r} twice`);s.set(r,i.map(l=>{const h=Number(l);return Number.isFinite(h)&&h>Dv?h:null}))}return s}const Ic="https://www.meteo.cat/wpweb/climatologia/dades-i-productes-climatics/serie-climatica-de-barcelona-des-de-1780/";function ip({name:t,file:e,kept:n,firstYear:s,measures:o,attribution:a}){return{name:t,directory:`public/data/${t}`,firstYear:s,answers:"text",files:[n],about:{measures:o,series:"Barcelona, placed by the Meteocat at the Observatori Fabra: 41.41864 N, 2.12379 E, 411 m",attribution:a,dataset:Ic},requestsFor:()=>[Ic],follow:i=>Rv(i,e),withYear(i,r,l){const h=Wv(String(l[0])).get(r);if(!h)throw new Error(`the series does not reach ${r} yet`);return{[n]:{years:{...i[n]?.years,[r]:h}}}}}}const Hv=ip({name:"barcelona-rain",file:"PPT",kept:"rain.json",firstYear:1786,measures:"the rain of every month, since 1786",attribution:"Servei Meteorològic de Catalunya: the series of rain of Barcelona since 1786 (Prohom, Barriendos and Sanchez-Lorenzo, 2015)."}),qv=ip({name:"barcelona-series",file:"TM",kept:"temperature.json",firstYear:1780,measures:"the mean temperature of every month, since 1780",attribution:"Servei Meteorològic de Catalunya: the climate series of Barcelona since 1780 (Prohom, Barriendos, Aguilar and Ripoll, 2012)."}),Cc={temperature:"/data/barcelona-series/temperature.json",rain:"/data/barcelona-rain/rain.json"};function ja(t,e){const n=JSON.parse(t(Cc[e])),s=JSON.parse(t(Cc[e].replace(/[^/]+$/,"index.json")));return{series:n,credit:{said:s.attribution,refreshed:s.refreshed}}}const zv={name:"barcelona-months",title:"Barcelona since 1780, by month",role:"source",shelf:"Barcelona",summary:"Barcelona month by month, from the Meteocat's long series: the mean temperature since 1780 and the rain since 1786, each month in its season.",sentence:"Take Barcelona's mean temperature since 1780 and its rain since 1786, month by month",inputs:[],outputs:[{name:"table",label:"table",type:"table"}],run:(t,{read:e})=>{const n=ja(e,"temperature"),s=ja(e,"rain"),a=[...new Set([...Object.keys(n.series.years),...Object.keys(s.series.years)])].map(Number).sort((r,l)=>r-l).flatMap(r=>Array.from({length:12},(l,h)=>{const c=n.series.years[r]?.[h]??null,u=s.series.years[r]?.[h]??null;return c===null&&u===null?[]:[{year:r,month:h+1,season:Vs(h+1),mean:c,rain:u}]}).flat());return{outputs:{table:{columns:[{name:"year",kind:"number",key:!0},{name:"month",kind:"number",key:!0},{name:"season",kind:"text",key:!0,about:"winter is December to February, as meteorologists count it",order:Ks},{name:"mean",kind:"number",unit:"°C",about:"the month's mean temperature, since 1780"},{name:"rain",kind:"number",unit:"mm",about:"the month's rain, since 1786"}],rows:a,credits:[n.credit,s.credit]}}}}},Gv=t=>Math.round(t*10)/10,_v={name:"barcelona-rain",title:"Barcelona's rain since 1786",role:"source",shelf:"Barcelona",summary:"Barcelona's rain year by year since 1786, from the Meteocat's long series: the total of each year's twelve months.",sentence:"Take Barcelona's rain, year by year since 1786",inputs:[],outputs:[{name:"table",label:"table",type:"table"}],run:(t,{read:e})=>{const{series:n,credit:s}=ja(e,"rain"),o=Object.entries(n.years).map(([i,r])=>{const l=r.filter(c=>c!==null),h=l.length===12;return{year:Number(i),rain:h?Gv(l.reduce((c,u)=>c+u,0)):null,whole:h?"yes":"no"}});return{outputs:{table:{columns:[{name:"year",kind:"number",key:!0},{name:"rain",kind:"number",unit:"mm",about:"the rain of the year's twelve months; none for a year that misses a month"},{name:"whole",kind:"text",about:"yes when every month of the year has its rain"}],rows:o,credits:[s]}}}}},Uv=t=>Math.round(t*100)/100,Yv={name:"barcelona-years",title:"Barcelona since 1780",role:"source",shelf:"Barcelona",summary:"Barcelona's mean temperature year by year since 1780, from the Meteocat's long series: the mean of each year's twelve months.",sentence:"Take Barcelona's mean temperature, year by year since 1780",inputs:[],outputs:[{name:"table",label:"table",type:"table"}],run:(t,{read:e})=>{const{series:n,credit:s}=ja(e,"temperature"),o=Object.entries(n.years).map(([i,r])=>{const l=r.filter(c=>c!==null),h=l.length===12;return{year:Number(i),mean:h?Uv(l.reduce((c,u)=>c+u,0)/12):null,whole:h?"yes":"no"}});return{outputs:{table:{columns:[{name:"year",kind:"number",key:!0},{name:"mean",kind:"number",unit:"°C",about:"the mean of the year's twelve monthly means; none for a year that misses a month"},{name:"whole",kind:"text",about:"yes when every month of the year has its mean"}],rows:o,credits:[s]}}}}},Jv=[Yv,_v,zv],Kv={name:"barcelona-series",sources:[qv,Hv],nodes:Jv},Vv=9,Nc=8,je={days:5,hoursADay:Nc,dayNames:["Mon","Tue","Wed","Thu","Fri"],hourNames:Array.from({length:Nc},(t,e)=>`${Vv+e}:00`)},ss=t=>Math.max(0,Math.min(100,t));function jc(t){const{focus:e,fatigue:n,featureSize:s,weeks:o,calendar:a,meetingTypes:i}=t,r=[];let l=0,h=0;for(let c=0;c<o;c+=1)for(let u=0;u<je.days;u+=1){let d=0,m=0;for(let f=0;f<je.hoursADay;f+=1){const p=i[a[`${u}-${f}`]??""];if(p){d=ss(d+p.focus),m=ss(m+p.fatigue),r.push({week:c,day:u,hour:f,inMeeting:!0,hourFocus:d,hourFatigue:m,hourProductivity:0,accumulatedProductivity:l,completedFeatures:h,featureCompleted:!1});continue}d=ss(d+e),m=ss(m+n);const g=ss(d-m),w=s-l,b=g>w,v=b?w:g;b?(h+=1,l=0):l+=v,r.push({week:c,day:u,hour:f,inMeeting:!1,hourFocus:d,hourFatigue:m,hourProductivity:v,accumulatedProductivity:l,completedFeatures:h,featureCompleted:b}),b&&(d=0)}}return r}function Mo(){return Array.from({length:je.hoursADay},()=>new Array(je.days).fill(0))}function Ao(t,{hour:e,day:n},s){const o=t[e];o&&(o[n]=(o[n]??0)+s)}function Lc(t,{featureSize:e,weeks:n}){const s=t[t.length-1],o=s?.completedFeatures??0,a=s?.accumulatedProductivity??0,i=o+Math.round(10*a/e)/10,r=o*e+a,l=Array.from({length:je.days},()=>({productivity:0,features:0,meetings:0})),h={focus:Mo(),fatigue:Mo(),productivity:Mo(),features:Mo()};for(const u of t){const d=l[u.day];d.productivity+=u.hourProductivity,u.featureCompleted&&(d.features+=1),u.inMeeting&&(d.meetings+=1),Ao(h.focus,u,u.hourFocus),Ao(h.fatigue,u,u.hourFatigue),Ao(h.productivity,u,u.hourProductivity),u.featureCompleted&&Ao(h.features,u,1)}const c=u=>u.map(d=>d.map(m=>n>0?m/n:0));return{totalFeatures:i,totalProductivity:r,averageFeaturesPerWeek:n>0?i/n:0,averageProductivityPerWeek:n>0?r/n:0,days:l,hours:{focus:c(h.focus),fatigue:c(h.fatigue),productivity:c(h.productivity),features:h.features}}}const Jl={width:480,height:240,pad:{top:10,right:10,bottom:34,left:36}},{width:Pc,height:Pi,pad:ze}=Jl;function rp(t,e,n,s){const o=Pc-ze.left-ze.right,a=Pi-ze.top-ze.bottom,i=h=>ze.top+a-(t>0?h/t*a:0),r=s.map(h=>`<line class="grid" x1="${ze.left}" x2="${Pc-ze.right}" y1="${i(h)}" y2="${i(h)}"/><text x="${ze.left-4}" y="${i(h)+3}" text-anchor="end">${h}</text>`).join(""),l=(n>1?[1,Math.ceil(n/2),n]:[]).filter((h,c,u)=>u.indexOf(h)===c).map(h=>`<text x="${ze.left+(h-1)/Math.max(1,n-1)*o}" y="${Pi-ze.bottom+14}" text-anchor="middle">${h}</text>`).join("");return`${r}${l}<text x="${ze.left+o/2}" y="${Pi-6}" text-anchor="middle">${e.x}</text><text transform="translate(9 ${ze.top+a/2}) rotate(-90)" text-anchor="middle">${e.y}</text>`}const{width:Bc,height:os,pad:Fe}=Jl;function lp(t,e,n){const s=Math.max(...t.map(f=>f.values.length),1),o=Math.max(1,...t.flatMap(f=>f.values)),a=Bc-Fe.left-Fe.right,i=os-Fe.top-Fe.bottom,r=a/s,l=r*.7/t.length,h=f=>Fe.top+i-f/o*i,c=t.map((f,p)=>f.values.map((g,w)=>{const b=Fe.left+w*r+r*.15+p*l;return`<rect class="${f.className}" x="${b.toFixed(1)}" y="${h(g).toFixed(1)}" width="${l.toFixed(1)}" height="${(Fe.top+i-h(g)).toFixed(1)}"><title>${f.name}: ${Math.round(g*10)/10}</title></rect>`}).join("")).join(""),u=(n??[]).map((f,p)=>`<text x="${Fe.left+p*r+r/2}" y="${os-Fe.bottom+14}" text-anchor="middle">${f}</text>`).join(""),d=t.map((f,p)=>`<rect class="${f.className}" x="${Fe.left+p*90}" y="${os-Fe.bottom+20}" width="10" height="3"/><text x="${Fe.left+p*90+14}" y="${os-Fe.bottom+24}">${f.name}</text>`).join(""),m=rp(o,e,n?0:s,Ja(o));return`<svg viewBox="0 0 ${Bc} ${os}" role="img" aria-label="${e.y} by ${e.x}">${m}${c}${u}${d}</svg>`}const Fc={sizeAt(t){return t<=500?t:t<=750?500+(t-500)*2:t<1e3?1e3+(t-750)*35:1e4},positionOf(t){return t<=500?t:t<=1e3?500+(t-500)/2:t<1e4?750+(t-1e3)/35:1e3}};function Oo(t,e){const n=e.flat(),s=Math.min(...n),o=Math.max(...n),a=y("div",{class:"week"},y("span"),...je.dayNames.map(i=>y("span",{class:"head"},i)));return e.forEach((i,r)=>{a.append(y("span",{class:"hour"},je.hourNames[r]??""));for(const l of i){const h=o>s?(l-s)/(o-s):0;a.append(y("span",{class:"cell",style:`--heat:${(.1+h*.9).toFixed(2)}`},String(Math.round(l))))}}),y("div",{},y("h4",{},t),a)}function Xv(t){const e={focus:25,fatigue:15,featureSize:300,weeks:8},n={"🍽️ Lunch":{focus:-100,fatigue:-100},"🏃 Sprint plan":{focus:-100,fatigue:50},"😴 Boring":{focus:-50,fatigue:-25}},s={};for(let N=0;N<je.days;N+=1)s[`${N}-3`]="🍽️ Lunch";let o="🏃 Sprint plan",a=null;const i=y("div",{class:"figures"}),r=y("div",{class:"chart"}),l=y("div",{class:"maps"}),h=y("div",{class:"week"}),c=y("select"),u=y("input",{type:"number",min:-100,max:100}),d=y("input",{type:"number",min:-100,max:100}),m=y("input",{type:"text",placeholder:"New meeting name",size:16}),f=(N,j,F,G,T=q=>q,B=q=>q)=>{const q=y("output",{},String(e[N])),H=y("input",{type:"range",min:F,max:G,value:B(e[N]),oninput:()=>{e[N]=T(Number(H.value)),q.textContent=String(e[N]),C()}});return y("label",{},`${j}: `,q,H)},p=y("div",{class:"dials"},f("focus","Focus an hour",0,100),f("fatigue","Fatigue an hour",0,100),f("featureSize","Feature size",0,1e3,Fc.sizeAt,Fc.positionOf),f("weeks","Weeks",1,16));function g(){c.replaceChildren(...Object.keys(n).map(j=>y("option",{value:j,selected:j===o},j)));const N=n[o];u.value=String(N?.focus??0),d.value=String(N?.fatigue??0)}c.addEventListener("change",()=>{o=c.value,g()});const w=()=>{n[o]={focus:Number(u.value)||0,fatigue:Number(d.value)||0},C()};u.addEventListener("change",w),d.addEventListener("change",w);const b=()=>{const N=m.value.trim();!N||n[N]||(n[N]={focus:0,fatigue:0},o=N,m.value="",g())},v=y("div",{class:"row"},y("span",{},"Paint: "),c,y("span",{},"focus "),u,y("span",{},"fatigue "),d,m,y("button",{type:"button",onclick:b},"Add"));let k=null;const x=N=>{if(k==="add"&&!s[N])s[N]=o;else if(k==="remove"&&s[N])delete s[N];else return;C()};function S(){h.replaceChildren(y("span"),...je.dayNames.map(N=>y("span",{class:"head"},N))),je.hourNames.forEach((N,j)=>{h.append(y("span",{class:"hour"},N));for(let F=0;F<je.days;F+=1){const G=`${F}-${j}`,T=s[G];h.append(y("span",{class:T?"slot meeting":"slot",title:T??"free",onpointerdown:B=>{B.preventDefault(),k=s[G]?"remove":"add",x(G)},onpointerenter:()=>{k&&x(G)}},T?T.slice(0,2):""))}})}window.addEventListener("pointerup",()=>{k=null});const $=y("div",{class:"row"}),M=()=>{a={summary:Lc(jc({...e,calendar:s,meetingTypes:n}),e),weeks:e.weeks},C()},I=()=>{a=null,C()};function C(){S();const N=jc({...e,calendar:s,meetingTypes:n}),j=Lc(N,e),F=e.weeks*je.days*je.hoursADay;i.replaceChildren(y("div",{class:"clean"},y("strong",{},j.totalFeatures.toFixed(1)),"features finished"),y("div",{},y("strong",{},j.averageFeaturesPerWeek.toFixed(2)),"features a week"),y("div",{},y("strong",{},Math.round(j.totalProductivity/F).toString()),"productivity an hour"),y("div",{},y("strong",{},String(F)),"hours simulated")),$.replaceChildren(a?y("span",{},`Baseline: ${a.summary.averageFeaturesPerWeek.toFixed(2)} features a week over ${a.weeks} weeks; now ${j.averageFeaturesPerWeek.toFixed(2)}. `):y("span",{},"Keep this run to compare against: "),y("button",{type:"button",onclick:M},a?"Save again":"Save as baseline")),a&&$.append(y("button",{type:"button",onclick:I},"Clear")),r.innerHTML=lp([{name:"Productivity",className:"clean",values:j.days.map(G=>G.productivity/e.weeks)},{name:"Features ×100",className:"debt",values:j.days.map(G=>G.features/e.weeks*100)}],{x:"",y:"A day, on average"},je.dayNames),r.prepend(y("h4",{},"The shape of a week")),l.replaceChildren(Oo("Focus",j.hours.focus),Oo("Fatigue",j.hours.fatigue),Oo("Productivity",j.hours.productivity),Oo("Features finished",j.hours.features))}g(),t.append(p,v,y("div",{class:"charts"},h,r),i,$,l),C()}const Zv={name:"developer-meetings",apps:{"developer-meetings":Xv}},as={exams:[.01,.01,.02,.01,.05,.2,.05,.1,.2,.3,.5,.4,.3,.2,.1,.05,.1,.3,.8,1,.4],labs:[.01,.02,.03,.04,.06,.09,.12,.17,.23,.32,.44,.48,.58,.78,.87,.89,.78,.75,.62,.45,.2]},Bi={x:{frames:1,pace:1},normal:{frames:2,pace:1},normal1:{frames:2,pace:1},normal2:{frames:2,pace:1},est:{frames:7,pace:5},zz:{frames:2,pace:5},bt:{frames:6,pace:1},http:{frames:8,pace:2},pract:{frames:5,pace:1},no:{frames:4,pace:3},bar0:{frames:6,pace:1},amig:{frames:4,pace:3},suplica:{frames:2,pace:3}};class hp{static everyImage=Object.entries(Bi).flatMap(([e,{frames:n}])=>Array.from({length:n},(s,o)=>`${e}${o}`));series="x";frame=0;wait=0;after=null;shaking=-1;get image(){return`${this.series}${this.frame}`}play(e){if(this.shaking>=0){this.after=e;return}e!==this.series&&(this.wait=0),this.show(e)}flash(e,n){this.shaking<0&&(this.after=this.series),this.shaking=n,this.show(e)}stop(){this.shaking=-1,this.after=null,this.series="x",this.frame=0}beat(){if(this.shaking===0&&this.after&&this.show(this.after),this.shaking>=0&&(this.shaking-=1),this.wait>0&&(this.wait-=1),this.wait>0)return;const{frames:e,pace:n}=Bi[this.series];this.frame=(this.frame+1)%e,this.wait=n}show(e){this.series=e,this.frame%=Bi[e].frames}}const De=3,Kt=16,Qv=25,Mt=20,Rc=22,Fi=200,Ri=100,Di=100,Dc=30,Wc=-10,ek=.05,tk=.3,Hc=10/De,qc={superior:40,tecnica:25},nk={step:0,hour:0,day:0,term:1,doing:"idle",boredom:0,stress:0,labHabit:10,studyHabit:10,chatHabit:10,barHabit:10,friends:10,sleep:0,terminal:0,exams:Array(10).fill(0),labs:Array(10).fill(0),enrolled:4,passed:0,left:9,selection:!0,alfas:Array(6).fill(1),asks:null,suggested:0,ended:null,said:[]},sk=`Sorry, but you no longer belong to this faculty. :(



Normal.`,ok=`Hey, what are you playing at????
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
attention, doesn't it?)`,ak=`Don't you know that stress is really bad
for your health? Your Fibergochi has had to
leave the faculty, be more careful next time!
See if you can take its mind off things a little,
make new and interesting friends... or not so much...`;class il{constructor(e,n={}){this.random=e;const s={...nk,...n};this.s={...s,exams:[...s.exams],labs:[...s.labs],alfas:[...s.alfas],said:[...s.said]},this.s.ended===null&&this.show(this.s.doing)}random;s;sprite=new hp;beats=0;get state(){return{...this.s,exams:[...this.s.exams],labs:[...this.s.labs],alfas:[...this.s.alfas],said:[...this.s.said]}}get picture(){return this.sprite.image}get clock(){const e=this.s.step+this.s.hour*De,n=e*30%60;return`${this.s.day+1}, ${Math.floor(e/(De*Kt)*24)}:${n<10?"0":""}${n}h (${this.s.term})`}get examsPending(){return this.studyLeft>0}get labsPending(){return this.labLeft>0}get studyLeft(){return this.taken(this.s.exams).reduce((e,n)=>e+Math.max(n,0),0)}get labLeft(){return this.taken(this.s.labs).reduce((e,n)=>e+Math.max(n,0),0)}get hasTerminal(){return this.s.terminal>0}get lampsLit(){return this.s.day<Mt||this.beats%3===1}get enrolment(){return{most:Math.min(10,this.s.left),suggested:this.s.suggested}}get alive(){return this.s.ended===null}get waiting(){return this.s.said.length>0||this.s.asks!==null}step(){!this.alive||this.waiting||(this.keepHabits(),this.studyOrWork(),this.holdTerminal(),this.browseOn(),this.getBored(),this.calmDown(),this.alive&&(this.searchTerminal(),this.followHabits(),this.stayAtBar(),this.s.step+=1,this.s.step>=De&&(this.s.step=0,this.nextHour())))}animate(){!this.alive||this.waiting||(this.beats+=1,this.sprite.beat())}studyOrSleep(){this.alive&&(this.s.day<=Mt?this.set(this.random()<.5?"studying":"asleep"):this.sprite.flash("no",24))}browse(){this.alive&&(this.s.terminal?this.set("browsing"):this.sprite.flash("no",14))}goToBar(){this.alive&&this.set("bar")}makeFriends(){this.alive&&this.set("friends")}lookForTerminal(){this.alive&&(this.s.terminal<=0?this.set("looking"):this.sprite.flash("no",10))}beg(){if(!this.alive)return;const{exams:e,labs:n}=this.s,s=i=>e[i]+n[i],o=this.taken(e).map((i,r)=>r).filter(i=>s(i)>0);if(this.s.day<Mt||o.length===0)return this.sprite.flash("no",10);const a=o.reduce((i,r)=>s(r)<s(i)?r:i);this.sprite.flash("suplica",20),this.random()<tk&&(e[a]-=this.random()*Hc),this.s.stress+=Hc*this.random()}alfa(){if(!this.alive)return;const{term:e,left:n,selection:s,alfas:o,enrolled:a,exams:i,labs:r,day:l,passed:h}=this.s;let c=`Score: this is term ${e} you have been at the FIB.

`;if(s)c+=`You are doing the Selection Phase.
You have ${n} credits left to finish it.

`;else{c+=`You are in the middle of the degree, and have ${n} credits left to finish.

`;const u=o.filter(m=>m<1).length,d=o.filter(m=>m<=.5).length;u>0?(c+=`Of your last six alfa parameters at most, you have:
 - ${u} notable.
`,d>0&&(c+=` - of these, ${d} dangerous.
`),c+=`
`,o.forEach((m,f)=>{m<1&&(c+=`The alfa of ${o.length-f} terms ago:	${Math.round(m*100)/100}.
`)}),c+=`
`):c+=`You have an impeccable record. (swot)

`}if(l<=Rc){const u=[0,0,0,0,0];for(let m=0;m<a;m+=1){const f=i[m]+r[m];u[f<=0?0:f<=2*De?1:f<=5*De?2:f<=8*De?3:4]+=1}const d=["subjects going well","that will go well with a little effort","subjects you should get down to","subjects you find hard","subjects you had better pray for"];u.forEach((m,f)=>{m>0&&(c+=`You have ${m} ${d[f]}.
`)}),c+=`You are enrolled in ${a} subjects in all.`}else c+=`Of ${a}, ${h} are passed.`;this.s.said.push(c)}dismiss(){this.s.said.shift()}enrol(e){return this.s.asks!=="enrol"||!Number.isInteger(e)||e<1||e>this.enrolment.most?!1:(this.s.enrolled=e,this.s.asks=null,!0)}choose(e){this.s.asks==="degree"&&(this.s.left=qc[e],this.askEnrolment())}keepHabits(){const{doing:e}=this.s;e==="lab"?this.s.labHabit+=1:e==="studying"?this.s.studyHabit+=1:e==="browsing"?this.s.chatHabit+=1:e==="friends"?this.s.friends+=1:e==="bar"&&(this.s.barHabit+=1,this.s.friends+=.4),this.s.friends=Math.min(this.s.friends,Di)}studyOrWork(){if(this.s.doing==="lab"){if(!this.labsPending)return this.set("idle");const e=this.easiest(this.s.labs);100-this.s.exams[e]>this.random()*100&&(this.s.labs[e]-=1)}else if(this.s.doing==="studying"){if(!this.examsPending)return this.set("idle");this.s.exams[this.easiest(this.s.exams)]-=1}}easiest(e){const{exams:n,labs:s}=this.s;let o=this.taken(e).findIndex(i=>i>0),a=n[o]+s[o]+o;for(let i=o+1;i<this.s.enrolled;i+=1){const r=n[i]+s[i];a>r&&e[i]>0&&(o=i,a=r+i)}return o}holdTerminal(){if(this.s.day>Mt||this.s.terminal<=0){this.s.terminal=0;return}this.s.doing==="idle"&&this.labsPending&&this.set("lab"),this.s.doing==="lab"?this.s.terminal=Math.round(this.s.terminal+this.random()):(this.s.doing!=="browsing"||this.random()<=as.labs[this.s.day])&&(this.s.terminal-=1),this.s.terminal=Math.max(this.s.terminal,0)}browseOn(){this.s.doing==="browsing"&&(this.s.boredom+=Math.round(.5*this.random()),this.s.terminal<=0&&this.set("idle"))}getBored(){const{doing:e}=this.s;if(e==="idle"?(this.s.boredom+=1,this.s.boredom%10===0&&this.set("idle")):e==="studying"?this.s.boredom+=.1:e==="lab"?this.s.boredom+=this.random()/2:e==="asleep"?this.s.boredom-=1:e==="bar"&&(this.s.boredom-=this.random()),this.s.boredom>Fi)return this.end("bad",ok);this.s.boredom=Math.max(this.s.boredom,-Fi/2)}calmDown(){this.s.doing==="bar"&&(this.s.stress-=1),this.s.stress=Math.max(this.s.stress,0),this.s.stress>Ri&&this.end("bad",ak)}searchTerminal(){const{doing:e,day:n}=this.s;if(e==="looking"&&n<=Mt&&this.s.terminal<=0){this.s.stress+=1;const s=(.5+as.exams[n])*(1-as.labs[n]),o=this.random();if(o<=s){const a=(o<=s/2?4:2)*(De+1);this.s.terminal=Math.round(a*this.random()),this.set("idle")}}else e==="looking"&&this.set("idle");n>Mt&&(this.s.terminal=0)}followHabits(){const{doing:e,hour:n}=this.s,s=this.s.labHabit/this.s.chatHabit/2,o=this.s.chatHabit/this.s.labHabit/2,a=this.s.studyHabit/this.s.barHabit/2,i=this.labsPending,r=l=>this.random()<l;if(this.s.terminal>0)if(e==="lab")s<=.5?r(.5-s)&&this.set("browsing"):i||this.set(this.random()>(.5-o)*2?"browsing":"idle");else if(e==="browsing")if(i){const[l,h]=this.s.terminal<De?[2,1]:[1,2];(o<=.5?r((.5-o)*l):this.random()>(.5-s)*h)&&this.set("lab")}else o<.5&&this.random()*.4>o&&this.set("idle");else(e==="idle"||e==="studying")&&(this.s.friends>Di/2&&r(.5-a)&&this.set("bar"),o<=.5&&r(.5-o)&&this.set("browsing"),s<=.5&&r(.5-s)&&i&&this.set("lab"));else if(e==="studying"&&a<=.5){const l=n<Kt/4?De:n>3*Kt/4?De/2:1;this.random()*l<.5-a&&this.set("bar")}}stayAtBar(){this.s.doing==="bar"&&this.s.friends/Di<this.random()/2&&this.set("idle")}nextHour(){if(this.getSleepy(),this.s.doing==="lab"&&(this.s.boredom+=Math.round(4*this.random())),this.classInTheRoom(),this.s.hour<Kt-1){this.s.hour+=1;return}this.s.hour=0,this.nextDay()}getSleepy(){const e=this.s.hour<Kt*3/4;this.s.doing!=="asleep"?(e?this.s.sleep+=1:this.s.doing==="idle"&&this.s.sleep>5?this.set("asleep"):this.s.sleep+=2+(this.s.terminal>0?1:0),this.s.sleep>(this.s.terminal>0?Dc*1.25:Dc)&&this.set("asleep")):e&&this.s.sleep<Wc/4?this.set("idle"):(this.s.sleep-=2,this.s.sleep<Wc&&this.set("idle"))}classInTheRoom(){const{hour:e}=this.s;e>=Kt/3&&e<=2*Kt/3&&this.random()<ek&&(this.s.terminal=0)}nextDay(){const{day:e}=this.s;if(this.fadeHabits(),e<Mt?this.bringWork():e===Rc&&this.mark(),e<Qv-1){this.s.day+=1;return}this.s.day=0,this.nextTerm()}fadeHabits(){const e=n=>Math.max(1,Math.round(n*.9));this.s.labHabit=e(this.s.labHabit),this.s.studyHabit=e(this.s.studyHabit),this.s.barHabit=e(this.s.barHabit),this.s.chatHabit=e(this.s.chatHabit),this.s.friends=e(this.s.friends)}bringWork(){const e=this.s.day+5;if(this.s.day===0)for(let n=e;n>=0;n-=1)this.bringWorkFor(n);else e<Mt&&this.bringWorkFor(e)}bringWorkFor(e){for(let n=0;n<this.s.enrolled;n+=1){const s=De*((n+1)/2)+1;this.random()<=as.labs[e]&&(this.s.labs[n]+=Math.round(s*this.random())),this.random()<=as.exams[e]&&(this.s.exams[n]+=Math.round(s*this.random()))}}mark(){for(let e=0;e<this.s.enrolled;e+=1)this.s.exams[e]+this.s.labs[e]<De&&(this.s.passed+=1);this.s.alfas=[...this.s.alfas.slice(1),this.s.alfas[5]],this.s.exams.fill(0),this.s.labs.fill(0)}nextTerm(){const{enrolled:e,passed:n,selection:s,term:o}=this.s;if(this.s.alfas[5]=s?1:e?n/e:0,this.s.alfas.filter(a=>a<.5).length>3)return this.end("bad","You have 4 Alfa parameters below 0.5, bye, bye.");if(this.s.left-=n,this.s.passed=0,this.s.term+=1,this.s.left<=0){if(!s)return this.end("good",`Very Good!
You did it!!!!!!!
Your Fibergochi has finished the degree!!!!!
`,`ERROR 315: in module KERNEL386.EXE,
page 0137:0A285F43.
An UNFORESEEN situation has occurred,
we are very sorry, but we thought that
nobody would ever get here, where no
other man has gone before!.`);this.s.selection=!1,this.s.said.push("You have SUCCESSFULLY finished the SELECTION PHASE!!!!!"),this.s.asks="degree";return}if(s&&o===2&&this.s.left>8)return this.end("bad","BACARRA!!!!");if(s&&o>3){if(this.s.left>2)return this.end("bad","You have not got through the Selection Phase.");this.s.said.push(`You have not passed everything, but it is not serious.
YOU HAVE GOT THROUGH THE SELECTION PHASE, but... They will not throw you out, but you have to go to
the Técnica (or rather, they make you).`),this.s.left=qc.tecnica,this.s.selection=!1}this.askEnrolment()}askEnrolment(){this.s.asks="enrol",this.s.suggested=Math.min(Math.round(this.random()*4)+3,this.s.left)}taken(e){return e.slice(0,this.s.enrolled)}set(e){this.s.doing=e,this.show(e)}show(e){if(e==="lab")this.sprite.play("pract");else if(e==="studying")this.sprite.play("est");else if(e==="asleep")this.sprite.play("zz");else if(e==="looking")this.sprite.play("bt");else if(e==="friends")this.sprite.play("amig");else if(e==="browsing")this.sprite.play("http");else if(e==="bar")this.sprite.play("bar0");else{const n=this.s.boredom+this.s.stress,s=Fi+Ri;n<s/3?this.sprite.play("normal"):n<s/1.5?this.sprite.play("normal1"):this.sprite.play("normal2"),this.s.stress>Ri*2/3&&this.sprite.play("normal2")}}end(e,...n){this.s.said.push(...n),e==="bad"&&this.s.said.push(sk),this.s.ended=e,this.s.asks=null,this.sprite.stop()}}const ik=["step","hour","day","term","boredom","stress","labHabit","studyHabit","chatHabit","barHabit","friends","sleep","terminal","enrolled","passed","left","suggested"],rk=["idle","asleep","studying","browsing","looking","lab","bar","friends"],Wi=(t,e)=>Array.isArray(t)&&t.length===e&&t.every(n=>Number.isFinite(n));function lk(t){let e;try{e=JSON.parse(t??"null")}catch{return null}return typeof e!="object"||e===null||Array.isArray(e)?null:ik.every(s=>Number.isFinite(e[s]))&&rk.includes(e.doing)&&Wi(e.exams,10)&&Wi(e.labs,10)&&Wi(e.alfas,6)&&typeof e.selection=="boolean"&&[null,"enrol","degree"].includes(e.asks)&&[null,"good","bad"].includes(e.ended)&&Array.isArray(e.said)&&e.said.every(s=>typeof s=="string")?e:null}const hk={x:"A cross: there is no Fibergochi.",normal:"The Fibergochi, standing about.",normal1:"The Fibergochi, standing about, getting bored.",normal2:"The Fibergochi, bored stiff.",est:"The Fibergochi at a desk, studying.",zz:"The Fibergochi, asleep.",bt:"A room full of terminals, all taken, and the Fibergochi looking for a free one.",http:"A terminal, and the Fibergochi browsing: http.",pract:"The Fibergochi at a terminal, doing a lab.",no:"The Fibergochi, shaking its head.",bar0:"The Fibergochi at the bar with its friends, drinks on the table.",amig:"The Fibergochi with a group of friends.",suplica:"The Fibergochi on the floor, begging."},ck=[[["study","estudio","Study/Sleep","to study or to sleep."]],[["http","http","http","to have a good time at a terminal (if you have one)."],["alfa","alfa","alfa","see the score."],["bar","bar","Bar","go to the bar, have a drink or play mus."]],"screen",[["friends","amigos","Friends","to make new friends."],["terminal","bt","Find terminal","look for a terminal to do labs, or not."],["beg","suplica","Beg","to try to get more passes."]]],dk={slow:"slow",normal:"normal",fast:"fast"};function zc(t,[e,n,s,o]){if(t<=0)return e;if(t<3)return`${n}, under an hour`;const a=Math.round(t/3);return`${t<15?s:o}, about ${a} ${a===1?"hour":"hours"}`}const wt=(t,e,{title:n="",disabled:s=!1}={})=>`<button type="button" data-do="${t}"${n?` title="${A(n)}"`:""}${s?" disabled":""}>${e}</button>`;function cp(t,{running:e,confirmingNew:n,pace:s,picked:o=null}){const a=!t.alive||t.waiting||n,i=f=>f&&t.lampsLit?"on":"off",r=[["exam",i(t.examsPending),zc(t.studyLeft,["nothing to study","a little to study","something to study","a lot to study"])],["lab",i(t.labsPending),zc(t.labLeft,["no lab to do","a little lab work","some lab work","a lot of lab work"])],["terminal",t.hasTerminal?"on":"off",t.hasTerminal?"a terminal":t.labsPending?"no terminal, and labs need one":"no terminal"]],l=r.map(([f,p,g])=>`<li><button type="button" class="lamp ${p}" data-do="lamp-${f}" data-lamp="${f}" title="${f}: ${g}">${f}</button></li>`).join(""),h=r.map(([f,p,g])=>`<li class="${p}${f===o?" picked":""}" data-lamp="${f}"><b>${f}</b> ${g}</li>`).join(""),c=t.picture,u=hk[c.replace(/\d$/,"")]??"",d=`<div class="screen"><ul class="lamps" data-show="lamps">${l}</ul><img data-show="picture" src="/fibergochi/${c}.gif" alt="${u}" width="200" height="160"></div>`;return`<div class="fibergochi"><div class="egg"><p class="by"><span>by</span> Night</p>${ck.map(f=>f==="screen"?d:`<div class="keys">${f.map(([p,g,w,b])=>{const[v,k]=g==="alfa"?[15,11]:[22,21];return wt(p,`<img src="/fibergochi/keys/${g}.gif" alt="${w}" width="${v*2}" height="${k*2}">`,{title:`${w}: ${b}`,disabled:a})}).join("")}</div>`).join("")}</div><div class="panel"><p class="time"><output data-show="clock">${t.clock}</output> ${wt("pause",e?"pause":"go on")} ${wt("speed",`speed: ${dk[s]}`,{title:"Change the speed of time."})} ${wt("new","new")}</p><ul class="legend" data-show="legend">${h}</ul>${uk(t,n)}</div></div>`}function uk(t,e){const{said:n,asks:s}=t.state,o=(a,...i)=>`<div class="dialog" role="alertdialog"><p>${A(a).replaceAll(`
`,"<br>")}</p><p>${i.join(" ")}</p></div>`;if(e)return o("Are you sure you want a new Fibergochi?",wt("new-yes","OK"),wt("new-no","Cancel"));if(n.length>0)return o(n[0],wt("ok","OK"));if(s==="degree")return o("Do you want to do the Superior?",wt("superior","OK"),wt("tecnica","Cancel"));if(s==="enrol"){const{most:a,suggested:i}=t.enrolment;return`<form class="dialog" data-do="enrol"><label>How many credits do you want to enrol in? [1..${a}] <input type="number" name="credits" min="1" max="${a}" value="${i}"></label> <button type="submit">OK</button></form>`}return""}const Gc="fibergochi:1999-03-02",Hi={slow:1e3,normal:400,fast:10},mk={slow:"normal",normal:"fast",fast:"slow"},fk=100,pk=10;function gk(t){let e=new il(Math.random,m()??{}),n=!0,s=!1,o=null,a="slow",i=0;const r=Js(t),l=document.createElement("div"),h=y("div",{hidden:!0},...hp.everyImage.map($=>y("img",{src:`/fibergochi/${$}.gif`,alt:"",width:50,height:40}))),c=()=>cp(e,{running:n,confirmingNew:s,pace:a,picked:o});function u(){const $=document.activeElement instanceof HTMLElement&&l.contains(document.activeElement)?document.activeElement.dataset.do:void 0;l.innerHTML=c(),$&&l.querySelector(`[data-do="${$}"]`)?.focus()}function d(){const $=document.createElement("div");$.innerHTML=c();for(const M of l.querySelectorAll("[data-show]")){const I=$.querySelector(`[data-show="${M.dataset.show}"]`);I&&(M instanceof HTMLImageElement?M.getAttribute("src")!==I.getAttribute("src")&&(M.src=I.getAttribute("src")??"",M.alt=I.getAttribute("alt")??""):M.innerHTML!==I.innerHTML&&(M.innerHTML=I.innerHTML))}}function m(){try{return lk(localStorage.getItem(Gc))}catch{return null}}function f(){try{localStorage.setItem(Gc,JSON.stringify(e.state))}catch{}}const p=()=>n&&r.onScreen()&&e.alive&&!e.waiting;let g=setTimeout(w,Hi[a]);function w(){if(g=setTimeout(w,Hi[a]),!!p()){if(e.step(),i+=1,e.waiting||!e.alive){f(),u();return}i%pk===0&&f(),d()}}const b=setInterval(()=>{p()&&(e.animate(),d())},fk),v={study:()=>e.studyOrSleep(),http:()=>e.browse(),alfa:()=>e.alfa(),bar:()=>e.goToBar(),friends:()=>e.makeFriends(),terminal:()=>e.lookForTerminal(),beg:()=>e.beg()},k={pause:()=>n=!n,speed:()=>{a=mk[a],clearTimeout(g),g=setTimeout(w,Hi[a])},new:()=>s=!0,"new-no":()=>s=!1,"new-yes":()=>{e=new il(Math.random),s=!1,n=!0},ok:()=>e.dismiss(),superior:()=>e.choose("superior"),tecnica:()=>e.choose("tecnica")};function x($){const M=$.target.closest("button[data-do]")?.dataset.do??"";M.startsWith("lamp-")?(o=M.slice(5),d()):v[M]?(v[M](),e.waiting?u():d()):k[M]&&(k[M](),f(),u())}function S($){$.preventDefault();const M=$.target.querySelector("input[name=credits]");M&&e.enrol(Number(M.value))&&(f(),u())}return t.addEventListener("click",x),t.addEventListener("submit",S),window.addEventListener("pagehide",f),t.replaceChildren(l,h),u(),()=>{clearTimeout(g),clearInterval(b),r.stop(),f(),t.removeEventListener("click",x),t.removeEventListener("submit",S),window.removeEventListener("pagehide",f)}}const wk=()=>cp(new il(Math.random),{running:!0,confirmingNew:!1,pace:"slow"}),yk={name:"fibergochi",apps:{fibergochi:gk},stills:{fibergochi:wk}},ut=t=>[...t.replace(/\s/g,"")].map(e=>e==="#"?1:0),zn={A:ut(".###. #...# ##### #...# #...#"),B:ut("####. #...# ####. #...# ####."),C:ut(".#### #.... #.... #.... .####"),D:ut("####. #...# #...# #...# ####."),E:ut("##### #.... ####. #.... #####"),H:ut("#...# #...# ##### #...# #...#"),O:ut(".###. #...# #...# #...# .###."),T:ut("##### ..#.. ..#.. ..#.. ..#.."),X:ut("#...# .#.#. ..#.. .#.#. #...#")};function Xs(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const bk=t=>1/(1+Math.exp(-t));class vk{weights;constructor(e,n){const s=Xs(n);this.weights=e.slice(1).map((o,a)=>Array.from({length:o},()=>Array.from({length:e[a]+1},()=>s()-.5)))}forward(e){const n=[[...e]];for(const s of this.weights){const o=[...n[n.length-1],1];n.push(s.map(a=>bk(a.reduce((i,r,l)=>i+r*o[l],0))))}return n}answer(e){return this.forward(e).pop()}learn(e,n,s){const o=this.forward(e),a=o[o.length-1];let i=a.map((l,h)=>(l-n[h])*l*(1-l));for(let l=this.weights.length-1;l>=0;l-=1){const h=[...o[l],1],c=this.weights[l],u=o[l].map((d,m)=>{let f=0;for(let p=0;p<c.length;p+=1)f+=c[p][m]*i[p];return f*d*(1-d)});for(let d=0;d<c.length;d+=1)for(let m=0;m<h.length;m+=1)c[d][m]-=s*i[d]*h[m];i=u}let r=0;for(let l=0;l<a.length;l+=1)r+=(a[l]-n[l])**2;return r/2}}const kk=10,_c=.5;class dp{constructor(e,n){this.shapes=e,this.network=new vk([25,kk,e.length],n),this.noise=Xs(n+1)}shapes;network;noise;rounds=0;error=0;train(e){for(let n=0;n<e;n+=1){let s=0;this.shapes.forEach(({pixels:o},a)=>{const i=this.shapes.map((l,h)=>h===a?1:0),r=Math.floor(this.noise()*o.length);s+=this.network.learn(o,i,_c),s+=this.network.learn(o.map((l,h)=>h===r?1-l:l),i,_c)}),this.error=s,this.rounds+=1}}read(e){const n=this.network.answer(e);return this.shapes.map(({name:s},o)=>({letter:s,score:n[o]}))}}const $k=[{name:"A",pixels:zn.A},{name:"B",pixels:zn.B}];function rl(t=$k){const e=new dp(t,1);return e.train(200),e}const xk=3;function up(t,e,n){const s=t.trim();return s===""?"Give it a name first.":[...s].length>xk?"A name of three characters at most.":n.includes(s)?`“${s}” is already a letter it knows.`:e.some(Boolean)?null:"There is no ink on the grid to remember."}const Sk=t=>Array.isArray(t)&&t.length===25&&t.every(e=>e===0||e===1);function Tk(t,e=[]){let n;try{n=JSON.parse(t??"[]")}catch{return[]}if(!Array.isArray(n))return[];const s=[];for(const o of n){const{name:a,pixels:i}=o??{};typeof a!="string"||!Sk(i)||up(a,i,[...e,...s.map(r=>r.name)])||s.push({name:a.trim(),pixels:i})}return s}function mp(t,e){const n=e.map((r,l)=>`<button type="button" class="cell" data-at="${l}" aria-pressed="${r?"true":"false"}" aria-label="cell ${l+1}"></button>`).join(""),s=t.read(e),o=s.reduce((r,l)=>l.score>r.score?l:r),a=s.map(({letter:r,score:l})=>`<tr${r===o.letter?' class="best"':""}><th scope="row">${A(r)}</th><td class="sure"><span class="bar" style="--p:${l.toFixed(3)}"></span>${Math.round(l*100)}%</td></tr>`).join(""),i=t.rounds===0?"It has not been taught anything yet: every answer is a guess.":`It reads <b>${A(o.letter)}</b>, after ${t.rounds} rounds of lessons.`;return`<div class="letters"><div class="grid" role="group" aria-label="the drawing, five cells by five">${n}</div><div class="reading"><p>${i}</p><table class="answers"><tbody>${a}</tbody></table></div></div>`}const Uc="first-network:own",Yc=Object.entries(zn).map(([t,e])=>({name:t,pixels:e}));function Mk(t){let e=p();const n=new Set(["A","B",...e.map(({name:$})=>$)]),s=()=>[...Yc,...e];let o=rl(m()),a=[...zn.A];const i=y("div",{onclick:$=>{const M=$.target.closest("[data-at]")?.dataset.at;M!==void 0&&(a[Number(M)]=1-a[Number(M)],u())}}),r=y("div",{class:"row"}),l=y("div",{class:"row taught"}),h=y("input",{type:"text",maxlength:3,size:4,"aria-label":"a name for the drawing"}),c=y("p",{class:"error",hidden:!0});function u(){i.innerHTML=mp(o,a)}function d($){a=$,u()}function m(){return s().filter($=>n.has($.name))}function f(){o=rl(m()),u()}function p(){try{return Tk(localStorage.getItem(Uc),Object.keys(zn))}catch{return[]}}function g(){try{localStorage.setItem(Uc,JSON.stringify(e))}catch{}}function w(){const $=up(h.value,a,s().map(I=>I.name));if(c.textContent=$??"",c.hidden=$===null,$)return;const M={name:h.value.trim(),pixels:[...a]};e=[...e,M],n.add(M.name),h.value="",g(),k(),f()}function b($){e=e.filter(M=>M.name!==$),n.delete($);for(const M of Yc)n.size<2&&n.add(M.name);g(),k(),f()}const v=($,M)=>y("button",{type:"button",onclick:M},$);function k(){r.replaceChildren("Draw ",...s().map($=>v($.name,()=>d([...$.pixels]))),v("one cell wrong",()=>{const $=Math.floor(Math.random()*a.length);d(a.map((M,I)=>I===$?1-M:M))}),v("clear",()=>d(a.map(()=>0)))),l.replaceChildren("Taught: ",...s().map($=>{const M=y("input",{type:"checkbox",value:$.name,checked:n.has($.name),onchange:()=>{M.checked?n.add($.name):n.size>2?n.delete($.name):M.checked=!0,f()}}),I=e.includes($)&&y("button",{type:"button",class:"forget","aria-label":`forget ${$.name}`,onclick:()=>b($.name)},"×");return y("label",{},M,` ${$.name}`,I)}))}const x=y("div",{class:"row"},v("teach 100 more rounds",()=>{o.train(100),u()}),v("forget everything",()=>{o=new dp(o.shapes,1),u()})),S=y("div",{class:"row own"},"Your own: draw it, name it ",h,v("remember this drawing",()=>w()),c);k(),t.replaceChildren(r,i,l,x,S),u()}const Ak=()=>mp(rl(),zn.A),Ok={name:"first-network",apps:{letters:Mk},stills:{letters:Ak}},Ek=1.5,Ik=.02,Ck=.25;class Nk{constructor(e,n,s,o){this.credit=s,this.random=o,this.remaining=[...e],this.buyers=n.map(a=>({bidder:a,credit:s,won:[],error:null}))}credit;random;buyers;remaining;sold=[];turns=[];get over(){return this.remaining.length===0}get next(){return this.remaining[0]}get market(){return{lots:this.remaining,credits:Object.fromEntries(this.buyers.map(e=>[e.bidder.name,e.credit])),sales:this.sold}}demands(){const e=this.next;return Object.fromEntries(this.buyers.map(n=>[n.bidder.name,e?this.demandOf(n,e):null]))}sell(){const e=this.remaining.shift();if(!e)throw new Error("the floor is empty");const n=this.buyers.map(a=>this.demandOf(a,e)),s=Object.fromEntries(this.buyers.map((a,i)=>[a.bidder.name,n[i]===null?null:e.value/(1+n[i])])),o=this.buyers.filter(a=>(s[a.bidder.name]??0)>a.credit).map(a=>a.bidder.name);for(let a=e.value*Ek;a>=e.value*Ck;a-=e.value*Ik){const i=(e.value-a)/a,r=this.buyers.filter((h,c)=>h.credit>=a&&i>=(n[c]??1/0));if(r.length===0)continue;const l=r[Math.min(r.length-1,Math.floor(this.random()*r.length))];return l.credit-=a,l.won.push(e),this.record({lot:e,buyer:l.bidder.name,price:a},s,o)}return this.record({lot:e,buyer:null,price:null},s,o)}standings(){return this.buyers.map(({bidder:e,credit:n,won:s,error:o})=>{const a=s.reduce((r,l)=>r+l.value,0),i=this.credit-n;return{name:e.name,credit0:this.credit,credit:n,spent:i,lots:s.length,value:a,profit:a-i,error:o}})}record(e,n,s){return this.sold.push(e),this.turns.push({sale:e,bids:n,short:s}),e}demandOf(e,n){try{const s=e.bidder.demands(n,this.market,e.bidder.name);if(typeof s!="number"||Number.isNaN(s))throw new Error(`demanded ${String(s)}, not a margin`);return e.error=null,s}catch(s){return e.error=s instanceof Error?s.message:String(s),null}}}const Jc=[["sardines",30],["anchovies",40],["squid",90],["hake",120],["sole",180],["prawns",250],["monkfish",300],["tuna",400]];function jk(t,e){return Array.from({length:t},(n,s)=>{const[o,a]=Jc[Math.floor(e()*Jc.length)];return{id:s+1,kind:o,value:Math.round(a*(.7+.6*e()))}})}const Lk=60;function fp(t,e,n){const s=Xs(t),o=jk(Lk,s),a=o.reduce((i,r)=>i+r.value,0);return new Nk(o,e,n*a/Math.max(1,e.length),s)}function Kc(t,e="You"){const n=new Function("lot","market","me",t);return{name:e,demands:n}}const Vc=`// Return the margin you demand: (value - price) / price.
// You are told the lots still to sell, everyone's credit, and every sale so far.
// This is Vicente. Change the 0.9 first.
const fish = market.lots.reduce((sum, lot) => sum + lot.value, 0);
const money = 0.9 * Object.values(market.credits).reduce((sum, c) => sum + c, 0);
if (money <= 0) return 0.001;
return Math.max(0.001, (fish - money) / money);
`,Pk=12,tt=t=>Math.round(t).toString(),Xc=t=>t===null?"—":t===1/0?"∞":`${Math.round(t*100)}%`;function pp(t){const e=t.next,n=t.demands(),s=[...t.standings()].sort((c,u)=>u.profit-c.profit),o=Math.max(1,...s.map(c=>Math.abs(c.profit))),a=e?`<p class="lot">Next on the floor: <b>a box of ${A(e.kind)}</b>, which resells for ${tt(e.value)}. The price starts at ${tt(e.value*1.5)} and falls.</p>`:'<p class="lot">The floor is empty.</p>',r=`<table class="board"><thead><tr><th>buyer</th><th>asks</th><th>holds</th><th>spent</th><th>worth</th><th>credit</th><th>profit</th></tr></thead><tbody>${s.map(({name:c,lots:u,spent:d,value:m,profit:f,credit:p,error:g})=>{const w=g?`<td class="asks error" colspan="5">${A(g)}</td>`:`<td class="asks">${Xc(n[c]??null)}</td>`;return`<tr${f<0?' class="loss"':""}><th scope="row">${A(c)}</th>${w}`+(g?"":`<td>${u} lot${u===1?"":"s"}</td><td>${tt(d)}</td><td>${tt(m)}</td><td>${tt(p)}</td>`)+`<td class="profit"><span class="bar" style="--p:${(Math.abs(f)/o).toFixed(3)}"></span>${tt(f)}</td></tr>`}).join("")}</tbody></table>`,l=t.turns,h=l.length?`<ol class="sales" reversed start="${l.length}">${[...l].reverse().slice(0,Pk).map(({sale:{lot:c,buyer:u,price:d},bids:m,short:f})=>{const p=d===null||u===null?"<i>withdrawn</i>":`sold at <b>${tt(d)}</b>, a margin of ${Xc((c.value-d)/d)}`,g=Object.entries(m).map(([w,b])=>{if(b===null)return`${A(w)} —`;const v=w===u?`<b>${A(w)}</b>`:A(w);return f.includes(w)?`<s title="more than it had">${v} at ${tt(b)}</s>`:`${v} at ${tt(b)}`}).join(", ");return`<li><span class="went">${A(c.kind)}, ${tt(c.value)}: ${p}.</span> <span class="ready">Ready to shout: ${g}.</span></li>`}).join("")}</ol>`:"";return`<div class="fish-market">${a}${r}${h}</div>`}function Zc(t,e){return{name:t,demands:()=>e}}const Qc=.001;function Kl(t,e){const n=t.lots.reduce((o,a)=>o+a.value,0),s=e*Object.values(t.credits).reduce((o,a)=>o+a,0);return s<=0?Qc:Math.max(Qc,(n-s)/s)}const Bk=.9,Fk=3,Eo=10;function Rk(t="Planner"){return{name:t,demands(e,n,s){const o=Kl(n,Bk),a=o*(Fk-1)/Eo,i=m=>o+m*a,r=m=>Math.max(0,Math.min(Eo-1,Math.floor((m-o)/a))),l=new Array(Eo).fill(0);for(const m of n.sales){if(m.price===null)continue;const f=r((m.lot.value-m.price)/m.price);l[f]=l[f]+m.lot.value}const h=l.reduce((m,f)=>m+f,0);if(h===0)return o;const c=n.lots.reduce((m,f)=>m+f.value,0),u=n.credits[s]??0;let d=0;for(let m=Eo-1;m>=0;m-=1)if(d+=c*l[m]/h/(1+i(m)),d>=u)return i(m);return o}}}function Dk(t=.9,e="Vicente"){return{name:e,demands:(n,s)=>Kl(s,t)}}const Wk=.98,Hk=1.05,qk=.95,zk=t=>(t.lot.value-t.price)/t.price;function ed(t,e){const n=e.filter(o=>o.buyer===t),s=n.reduce((o,a)=>o+a.price,0);return s>0?(n.reduce((o,a)=>o+a.lot.value,0)-s)/s:0}function Gk(t="Wanda"){return{name:t,demands(e,n,s){const o=Kl(n,Wk),a=ed(s,n.sales);let i=1;for(const r of n.sales)r.buyer!==null&&(r.buyer===s?i*=Hk:ed(r.buyer,n.sales)>=a&&zk(r)>=o&&(i*=qk));return o*i}}}function gp(t=.9){return[Zc("Patient",1),Zc("Hasty",.05),Dk(t),Gk(),Rk()]}const _k=250,Uk=1,td="fish-market:own",Io="fish-market:seated";function Yk(t){let e=Uk,n=null,s,o=null;const a=y("div"),i=y("p",{class:"error",hidden:!0}),r=y("output",{},"90%"),l=y("input",{type:"range",min:.5,max:1,step:.02,value:.9,oninput:()=>f()}),h=y("output",{},"50%"),c=y("input",{type:"range",min:.3,max:1.2,step:.05,value:.5,oninput:()=>f()}),u=y("textarea",{class:"agent",spellcheck:!1,rows:9,oninput:()=>b()}),d=y("button",{type:"button",onclick:()=>o?w():g()},"run");function m(){a.innerHTML=pp(s)}function f(){w(),r.textContent=`${Math.round(Number(l.value)*100)}%`,h.textContent=`${Math.round(Number(c.value)*100)}%`,s=fp(e,[...gp(Number(l.value)),...n?[n]:[]],Number(c.value)),m()}function p(){return s.over?!1:(s.sell(),m(),!0)}function g(){d.textContent="stop",o=setInterval(()=>{p()||w()},_k)}function w(){o&&clearInterval(o),o=null,d.textContent="run"}function b(){try{localStorage.setItem(td,u.value)}catch{}}function v(){try{n=Kc(u.value),i.hidden=!0,localStorage.setItem(Io,"yes")}catch(I){n=null,i.textContent=I instanceof Error?I.message:String(I),i.hidden=!1,localStorage.removeItem(Io)}f()}function k(){n=null,localStorage.removeItem(Io),f()}const x=y("div",{class:"dials"},y("label",{},"Vicente believes the others will spend: ",r,l),y("label",{},"Money in the room, as a share of the fish: ",h,c)),S=y("div",{class:"row"},y("button",{type:"button",onclick:()=>{p()}},"next lot"),d,y("button",{type:"button",onclick:()=>{for(w();p(););}},"whole morning"),y("button",{type:"button",onclick:()=>{e=Math.floor(Math.random()*1e9),f()}},"new morning")),$=y("div",{class:"row"},y("button",{type:"button",onclick:()=>v()},"seat it"),y("button",{type:"button",onclick:()=>k()},"stand it down")),M=y("details",{class:"own"},y("summary",{},"Seat your own agent"),u,$,i);try{u.value=localStorage.getItem(td)??Vc,localStorage.getItem(Io)&&(n=Kc(u.value))}catch{u.value=Vc}return t.replaceChildren(x,S,a,M),f(),w}const Jk=()=>pp(fp(1,gp(),.5)),Kk={name:"fish-market",apps:{"fish-market":Yk},stills:{"fish-market":Jk}};function Vk(t,e){const n=[];for(let s=t.length-1;s>=0;s-=1)n.push(t.slice(0,s));for(let s=1;s<=e.length;s+=1)n.push(e.slice(0,s));return n}const Xk=3800,Zk=6500,Qk=26,e$=46,t$=420;function n$(t){return[...t.childNodes].map(e=>e.nodeName==="BR"?`
`:e.textContent??"").join("")}function s$(t){const e=document.querySelector("main h1");if(!e||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return()=>{};const n={text:n$(e)};e.setAttribute("aria-label",n.text),e.classList.add("typing");const s=document.createElement("span");s.className="caret idle",s.setAttribute("aria-hidden","true");const o=(c,u)=>{const d=c.split(`
`).flatMap((m,f)=>f===0?[m]:[document.createElement("br"),m]);if(u){const m=document.createElement("a");m.href=u,m.append(...d,s),e.replaceChildren(m)}else e.replaceChildren(...d,s)};o(n.text);let a=n,i=[],r=performance.now()+Xk,l=0;const h=c=>{if(l=requestAnimationFrame(h),c<r)return;if(i.length===0){const d=t(a,n);i=Vk(a.text,d.text),a=d,s.classList.remove("idle")}const u=i.shift()??a.text;o(u,i.length===0?a.href:void 0),i.length===0?(s.classList.add("idle"),r=c+Zk):u===""?r=c+t$:r=c+(u.length<(i[0]?.length??0)?e$:Qk)};return l=requestAnimationFrame(h),()=>{cancelAnimationFrame(l),o(n.text),s.remove(),e.classList.remove("typing"),e.removeAttribute("aria-label")}}function o$(t,e){const n=[...t];for(let s=n.length-1;s>0;s-=1){const o=Math.min(s,Math.floor(e()*(s+1)));[n[s],n[o]]=[n[o],n[s]]}return n}function a$(t,e){let n=[];return s=>(n.length===0&&(n=o$(t,e),n.length>1&&n[0]===s&&n.push(n.shift())),n.shift()??s)}const i$=[{text:`More than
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
as this page opened.`,href:"/projects/worlds/"}];let qi=null;const r$={name:"headline",arrive:t=>{if(qi?.(),qi=null,t.route!=="/")return;let e=null;qi=s$((n,s)=>(e??=a$([s,...i$],Math.random),e(n)))}};function nd(t,e="You"){const n=new Function("fish","weeks","bots","me","rounds",t);return{name:e,orders:n}}const sd=`// Return your orders for the round: one number a week, 0 to rest.
// You know the fish at the start, the weeks, who is on the lagoon (bots),
// your name (me), and every round before (rounds), but not what the others
// will do this time.
// This one rests, lets the lagoon grow, and takes one share the last week.
let grown = fish;
for (let week = 1; week < weeks; week++) grown += Math.floor(grown / 2);
const orders = new Array(weeks).fill(0);
orders[weeks - 1] = Math.floor(grown / bots.length);
return orders;
`;function wp(t){const e=t.rounds[t.rounds.length-1],n=t.scores(),s=Math.max(1,...Object.values(n)),o=[...t.names].sort((d,m)=>n[m]-n[d]).map(d=>{const m=t.errors[d];return`<tr><th scope="row">${A(d)}</th>`+(m?`<td class="error" colspan="2">${A(m)}</td>`:`<td>${e?.totals[d]??0}</td><td class="profit"><span class="bar" style="--p:${(n[d]/s).toFixed(3)}"></span>${n[d]}</td>`)+"</tr>"}).join(""),a=t.rounds.length,i=`<table class="board"><caption>${a===0?"The season has not started":`After ${a} round${a===1?"":"s"}`}</caption><thead><tr><th>bot</th><th>last round</th><th>season</th></tr></thead><tbody>${o}</tbody></table>`;if(!e)return`<div class="lagoon"><p class="lot">The lagoon has <b>${t.fish} fish</b>, and ${t.weeks} weeks ahead. Nobody has been out yet.</p>${i}</div>`;const r=e.weeks.map((d,m)=>`<th>${m+1}</th>`).join(""),l=Math.max(1,...e.weeks.map(d=>d.fish)),h=e.weeks.map(d=>`<td><span class="fish" style="--p:${(d.fish/l).toFixed(3)}"></span>${d.fish}</td>`).join(""),c=t.names.map(d=>{const m=e.weeks.map((f,p)=>{const g=e.orders[d]?.[p]??0,w=f.caught[d]??0;return`<td${g>w?' class="short"':""} title="asked for ${g}">${w}</td>`}).join("");return`<tr><th scope="row">${A(d)}</th>${m}<td class="total">${e.totals[d]}</td></tr>`}).join("");return`<div class="lagoon">${`<table class="weeks"><caption>Round ${a}, week by week: what each bot caught, and what was left in the lagoon</caption><thead><tr><th>week</th>${r}<th>total</th></tr></thead><tbody>${c}<tr class="water"><th scope="row">in the lagoon</th>${h}<td></td></tr></tbody></table>`}${i}</div>`}function yp(t,e,n){const s=[];let o=t;for(let a=0;a<e;a+=1){const i=Math.max(0,Math.min(o,Math.floor(n(o,a))));s.push(i),o-=i,o+=Math.floor(o/2)}return s}const Co={rest:{name:"Rest",orders:(t,e)=>new Array(e).fill(0)},one:{name:"One",orders:(t,e)=>new Array(e).fill(1)},power:{name:"Power",orders:(t,e)=>Array.from({length:e},(n,s)=>s*s)},percent:t=>({name:`${Math.round(t*100)}%`,orders:(e,n)=>yp(e,n,s=>s*t)})},od=(t,e)=>Math.ceil(t/e);function ad(t="Tit for tat"){const e=new Set;return{name:t,orders(n,s,o,a,i){for(const l of i)for(const h of Object.keys(l.orders))h!==a&&(l.orders[h]?.[0]??0)>=od(l.start,o.length)&&e.add(h);if(o.some(l=>l!==a&&e.has(l)))return yp(n,s,l=>od(l,o.length));let r=n;for(let l=1;l<s;l+=1)r+=Math.floor(r/2);return[...new Array(s-1).fill(0),Math.floor(r/o.length)]}}}function bp(){return[{fisher:Co.one,seated:!0},{fisher:Co.power,seated:!0},{fisher:Co.percent(.1),seated:!0},{fisher:Co.percent(.4),seated:!1},{fisher:ad("Tit for tat"),seated:!0},{fisher:ad("Tat for tit"),seated:!0}]}function l$(t,e,n){const s=Object.keys(n),o=[],a=Object.fromEntries(s.map(r=>[r,0]));let i=t;for(let r=0;r<e;r+=1){const l=Object.fromEntries(s.map(c=>[c,0])),h=s.map(c=>({name:c,order:Math.max(0,Math.floor(n[c]?.[r]??0))})).filter(({order:c})=>c>0);for(const c of[...new Set(h.map(({order:u})=>u))].sort((u,d)=>u-d)){const u=h.filter(m=>m.order===c),d=Math.min(Math.floor(i/u.length),c);for(const{name:m}of u)l[m]=d,a[m]=a[m]+d;i-=d*u.length}i+=Math.floor(i/2),o.push({fish:i,caught:l})}return{start:t,orders:n,weeks:o,totals:a}}class vp{constructor(e,n,s){this.fish=e,this.weeks=n,this.fishers=s}fish;weeks;fishers;rounds=[];errors={};get names(){return this.fishers.map(e=>e.name)}play(){const e=Object.fromEntries(this.fishers.map(s=>[s.name,this.ordersOf(s)])),n=l$(this.fish,this.weeks,e);return this.rounds.push(n),n}scores(){return Object.fromEntries(this.names.map(e=>[e,this.rounds.reduce((n,s)=>n+(s.totals[e]??0),0)]))}ordersOf(e){try{const n=e.orders(this.fish,this.weeks,this.names,e.name,this.rounds);if(!Array.isArray(n)||n.some(s=>typeof s!="number"||Number.isNaN(s)))throw new Error("orders must be an array of numbers, one a week");return delete this.errors[e.name],Array.from({length:this.weeks},(s,o)=>n[o]??0)}catch(n){return this.errors[e.name]=n instanceof Error?n.message:String(n),new Array(this.weeks).fill(0)}}}const id="lagoon:own",No="lagoon:seated";function h$(t){let e=null,n;const s=y("div"),o=y("p",{class:"error",hidden:!0}),a=y("output",{},"100"),i=y("input",{type:"range",min:5,max:200,step:1,value:100,oninput:()=>d()}),r=y("output",{},"10"),l=y("input",{type:"range",min:4,max:14,step:1,value:10,oninput:()=>d()}),h=y("textarea",{class:"agent",spellcheck:!1,rows:11,oninput:()=>f()}),c=bp().map(({fisher:S,seated:$})=>({fisher:S,box:y("input",{type:"checkbox",checked:$,onchange:()=>d()})}));function u(){s.innerHTML=wp(n)}function d(){a.textContent=i.value,r.textContent=l.value;const S=c.filter(({box:$})=>$.checked).map(({fisher:$})=>$);n=new vp(Number(i.value),Number(l.value),[...S,...e?[e]:[]]),u()}function m(S){for(let $=0;$<S;$+=1)n.play();u()}function f(){try{localStorage.setItem(id,h.value)}catch{}}function p(){try{e=nd(h.value),o.hidden=!0,localStorage.setItem(No,"yes")}catch(S){e=null,o.textContent=S instanceof Error?S.message:String(S),o.hidden=!1,localStorage.removeItem(No)}d()}function g(){e=null,localStorage.removeItem(No),d()}const w=y("div",{class:"dials"},y("label",{},"Fish in the lagoon at the start: ",a,i),y("label",{},"Weeks in a round: ",r,l)),b=y("div",{class:"row bench"},"On the lagoon: ",...c.map(({fisher:S,box:$})=>y("label",{},$,` ${S.name}`))),v=y("div",{class:"row"},y("button",{type:"button",onclick:()=>m(1)},"play a round"),y("button",{type:"button",onclick:()=>m(5)},"play five"),y("button",{type:"button",onclick:()=>d()},"new season")),k=y("div",{class:"row"},y("button",{type:"button",onclick:()=>p()},"seat it"),y("button",{type:"button",onclick:()=>g()},"stand it down")),x=y("details",{class:"own"},y("summary",{},"Seat your own bot"),h,k,o);try{h.value=localStorage.getItem(id)??sd,localStorage.getItem(No)&&(e=nd(h.value))}catch{h.value=sd}t.replaceChildren(w,b,v,s,x),d()}const c$=()=>wp(new vp(100,10,bp().filter(({seated:t})=>t).map(({fisher:t})=>t))),d$={name:"lagoon",apps:{lagoon:h$},stills:{lagoon:c$}};function Vl(t,e){if(!t.nodes.some(o=>o.id===e))return new Set;const n=new Set([e]),s=[e];for(let o=s.pop();o!==void 0;o=s.pop())for(const a of t.wires)a.to.node===o&&!n.has(a.from.node)&&(n.add(a.from.node),s.push(a.from.node));return n}function u$(t,e,n){const s=i=>e.kinds.get(t.nodes.find(r=>r.id===i)?.kind??"")?.role==="paint",o=new Set([n]),a=[n];for(let i=a.pop();i!==void 0;i=a.pop()){if(s(i))return!0;for(const r of t.wires)r.from.node===i&&!o.has(r.to.node)&&(o.add(r.to.node),a.push(r.to.node))}return!1}function ei(t,e){const n=s=>e.kinds.get(s)?.role;return t.nodes.some(s=>n(s.kind)==="paint")?new Set(t.nodes.filter(s=>n(s.kind)!=="note"&&!u$(t,e,s.id)).map(s=>s.id)):new Set}function La(t,e,n){const s=o=>n==="input"?o.to:o.from;return{...t,wires:t.wires.filter(o=>s(o).node!==e.node||s(o).pin!==e.pin)}}function Pa(t,e,n){return{...t,nodes:t.nodes.map(s=>{if(s.id!==e)return s;const{title:o,...a}=s;return n?.trim()?{...a,title:n.trim()}:a})}}function bt(t,e){const n=({to:o})=>o.node===e.to.node&&o.pin===e.to.pin,s=t.wires.some(n);return{...t,wires:s?t.wires.map(o=>n(o)?e:o):[...t.wires,e]}}function hn(t,e,n){const s=t.nodes.find(l=>l.id===n),o=e.kinds.get(s?.kind??""),a=o?.inputs.find(l=>l.name===o.shows);if(!s||!a)return n;const i=t.wires.find(l=>l.to.node===n&&l.to.pin===a.name);return i?i.from.node:s.values[a.name]!==void 0&&e.types.get(a.type)?.writable===!0||a.initial!==void 0?n:null}function Xl(t,e){const n=t.ownerDocument.activeElement;n instanceof HTMLElement&&t.contains(n)&&n.closest("[hidden]")===null&&!n.matches(":disabled")||e.focus({preventScroll:!0})}function Ba(t,e){t.title===e&&t.getAttribute("aria-label")===e||(t.title=e,t.setAttribute("aria-label",e))}function rt(t){const e=t.activeElement;return n=>{!n.contains(t.activeElement)||!(e instanceof HTMLElement)||e===t.body||!e.isConnected||e.focus({preventScroll:!0})}}const m$=t=>t.length>1?`${t.slice(0,-1).join(", ")} and ${t.at(-1)}`:t[0]??"";function $t(t,e,n,s=!1){const o=f$(t,e,n);return s&&!o.trouble?{said:["changes no answer",o.said].filter(Boolean).join(" · "),trouble:!1}:o}function f$(t,e,n){return t?t.state==="done"?{said:t.said,trouble:!1}:t.state==="failed"?{said:t.message,trouble:!0}:t.state==="waiting"?{said:"fetching its data…",trouble:!1}:t.state==="blocked"?{said:`${t.fetching===void 0?"held back by":"waits for"} ${n??t.by}`,trouble:!1}:t.state==="missing"?{said:`choose where it reads its ${m$(t.pins)} from`,trouble:!0}:{said:`there is no kind of node called ${e}`,trouble:!0}:{said:"",trouble:!1}}function Zl(t,e,n,s,o=!1){return t?.state==="unknown"?{said:n.foot.unknown(e),trouble:!0}:$t(t,e,s,o)}const Me=t=>t.length>1?`${t.slice(0,-1).join(", ")} and ${t.at(-1)}`:t[0]??"",rd=t=>`${t.charAt(0).toUpperCase()}${t.slice(1)}.`,mt=t=>`${t.charAt(0).toUpperCase()}${t.slice(1)}`,ld=t=>t.endsWith("s")?`${t}'`:`${t}'s`,p$={node:{a:"a node",one:"node",many:"nodes"},input:{a:"an input",one:"input",many:"inputs"},output:{a:"an output",one:"output",many:"outputs"},pin:{a:"a pin",one:"pin",many:"pins"},wire:{a:"a wire",one:"wire",many:"wires",verb:"wire",done:"wired",from:"from",into:"into",outOf:"out of"},dial:{a:"a dial",one:"dial",many:"dials",verb:"turn",does:"turns",done:"turned"},canvas:{one:"canvas",the:"the canvas",on:"on the canvas"},board:{one:"board",the:"the board",on:"on the board"}};function kp(t){const{node:e,input:n,output:s,pin:o,wire:a,dial:i,canvas:r,board:l}=t,h=`＋ ${mt(e.one)}`,c=[[`${mt(i.verb)} ${i.a} ${l.on}`,`and the pictures are drawn again with the value chosen. Under the ${i.many} is what the last thing done did, until the next: each figure it changed, as it is now and as it was, then the pictures drawn again. A tag that says changed marks each ${e.one} ${r.on} and each picture whose answer it changed, and a figure it changed says under it what it was. ↶ Undo there takes it back, and Redo, there in its place, does it again.`],["How is this worked out?",`under a picture ${l.on}, as a press on its figure does, chooses the ${e.one} that works it out — the trend, for the change each decade, not the number that shows it — brings it into the middle of ${r.the}, near enough to read, and lights what the picture stands on, back to where its data comes in, while the rest stands back, for as long as that ${e.one} is the one chosen.`],[`Choose ${e.a}`,`and what could come next is offered under ${r.the}, some of its rows kept first: a click puts it in after it. A step that changes nothing yet, keeping every row until a value is chosen on it, goes into the chain: whatever read the ${e.one} reads it, a column further on, and the answers after it move together when the value is chosen; one Undo takes it out again, with every ${a.one} it took over. One that would change an answer at once, or makes something else of what it is given, a picture, a statistic, stands beside it. Either way it is ${a.done} and written.`],["Undo","takes back the last thing done, which it names, pointed at, and the line says once it has, but never something that changed nothing. All that was typed into a field at once is one thing, taken back whole, even with the keyboard still in the field; in a box of several lines, each line typed is one, and each paste. Redo does it again, and is named the same way."],["New",`on the whole window, begins a blueprint of your own: choose where its data comes from, and it opens with a picture of it ${l.on}. This browser keeps it, and Examples lists it among yours, to rename or throw away.`],["Reset","goes back to the blueprint as the page wrote it. Beside it is whose the one open is: the page's own; from a link, as a link carried it, until you change it; or yours, which this browser keeps and ● marks among the Examples."],[mt(a.a),`goes from ${s.a}, on the right of ${e.a}, ${a.into} ${n.a} on the left of another, of the same colour: a table ${a.into} a table, a number ${a.into} a number. While one is dragged, the ${o.many} it fits are lit; pointed at, it says what it carries.`],[`＋ on ${a.a}`,`puts ${e.a} in after what the ${a.one} carries, offering only what takes that. It stands halfway along every ${a.one} out of the ${e.one} chosen, along the ${a.one} chosen and along ${a.a} pointed at, but on none ${a.outOf} ${i.a}, which is ${a.done} by hand ${a.into} what it ${i.does}; on a phone, only once Work on it has given the blueprint the whole window. A step that changes nothing yet, a filter keeping every row, goes into the chain, and whatever read what the ${a.one} carries reads it; anything else stands beside it, ${a.done} ${a.from} the same place, and the line along the top says that nothing reads it yet.`],[`Press ${s.a}'s name`,`to look at what it gives: a table's first rows, and what its columns are, as they are now while it is open, ${i.a} played or a file come.`],[`Drag from ${o.a}`,`to ${a.verb} it: let go on another ${o.one}, or in empty space to choose what comes next, which stands where the ${a.one} was let go, though never to the left of what feeds it nor to the right of what it feeds, and on no other ${e.one}.`],[`Press ${s.a}'s ${o.one}`,`and then ${e.a}, or tap them, to ${a.verb} them without dragging: the ${a.one} goes ${a.into} the ${n.one} of it that takes what the ${o.one} gives, and where more than one does, you choose which. A step handed what it gives on, which nothing reads yet, is held next, so that a third press puts it in the chain. A press elsewhere lets go, and one beside a ${o.one} of ${e.a} is a press on that ${e.one}; under fingers, ${s.a}'s ${o.one} is taken by a tap a fingertip from it.`],[h,`to add any ${e.one}, which it puts in after the one chosen, as what comes next is, unless that is a picture or ${i.asNode??i.a}: type what it is called, or what it does in your own words — filter, chart, average.`],[`Drag ${e.a} by its title`,`to move it, and ${r.the} to move about; + and − at the foot of ${r.the} come nearer and go further, and a double-click, or two taps, comes nearer where it lands; Fit, under them, fits as much of it as can be read, from where its data comes in, or around what is chosen, in the page as on the whole window, so that a browser zoomed in draws it bigger.`],["Double-click a title",`to rename the ${e.one}, as ✎ beside it does, and Rename under ${r.the}.`],["Rename and Take out",`under ${r.the}, while one ${e.one} is chosen, rename it where its title stands, and take it out, joining again the chain it stood in: whatever read it reads what fed it. Undo brings it back.`],["◉ beside a value",`puts it ${l.on} as ${i.a}; ▶ on ${i.a} plays it to its end, unless it is set otherwise meanwhile, and waits while neither ${l.the} nor ${r.the} is on screen.`],["Words of your own",`go under a picture in its caption, the last of its ${n.many}, and in a note ${r.on}, added as any ${e.one} is: type note. Both are said ${l.on} as you write them, a note among the pictures, where the blueprint has it: right after the picture chosen as you add it, if one is, and the keyboard in its box.`],[`${mt(e.a)} drawn dashed`,`changes no answer: what it gives goes to no picture ${l.on}, so nothing done to it changes one until it is ${a.done} on the way to one.`],["A picture greyed","is the last one drawn, kept while it cannot be drawn anew, under why: its data on its way, or a step before it that cannot run, and why, with a button that finds that step."],["Examples","opens another of the page's blueprints here, or one of yours; ● marks those you changed. It goes, as this help does, at its button pressed again, at its ✕, or at a press anywhere else."],["Text",`shows the blueprint as text, opened at the line of the ${e.one} chosen, to read, to copy or to write by hand: what is typed there is kept, not applied, when it is put away, until Apply writes it or Throw away lets it go; a press elsewhere leaves it open. Apply writes nothing while a line cannot be read, and says which; it leaves every ${e.one} where it stood, and stands one written anew beside what feeds it; one written into a chain gets a column of its own, what follows it moved a column further on.`],["Link","copies a link that opens the blueprint as you left it; one to a blueprint of your own carries its name, and whoever opens it finds it among theirs, under that name."],["The line along the top",`says what was just done, or why it could not be, until the next thing is; and, on its right, what is under the pointer, down to where a filter's numbers run. It stays at the top of the window while any of ${r.the} is on screen.`],["Full screen","gives it the whole window to work in, as Work on it does under fingers; ← Back to the page, or the browser's Back, gives the page back, where you were. ⤢ there hides the browser's own frame too, where it can."]],u=[["The space bar, or A,",`adds ${e.a}, as ${h} does.`],["F","fits as much of the blueprint as can be read, as Fit does."],["Shift and drag",`chooses several ${e.many}.`],["Ctrl and the wheel","zoom, as + and − do."],["Delete, or Backspace,",`takes what is chosen out, and joins again the chain it stood in: whatever read it reads what fed it, and ${i.a} that ${i.done} nothing else goes with it. What stood in no chain, a source or a picture, goes with its ${a.many}.`],["Ctrl+Z","undoes, as Undo does, in a field too: all that was typed into the field at once, or, in a box of several lines, the line being typed, or a paste. Ctrl+Shift+Z, or Ctrl+Y, redoes; on a Mac, ⌘ does what Ctrl does."],["Ctrl+D","copies what is chosen."],["Ctrl+A",`chooses every ${e.one}.`],[`Alt and a click on ${o.a}`,`lets go of its ${a.many}; so does dragging ${a.a} off its ${n.one} into empty space.`],["Escape",`lets go of one thing at a time: a menu or a panel, then a drag or ${o.a} held, then the keyboard in ${e.a}'s field, then what is chosen, then the browser's full screen ⤢ took, and last the whole window. A browser that keeps Escape to itself gives its full screen back first.`]];return{begin:{hand:`Drag ${o.a} to ${a.verb} it; drop ${a.a} in empty space to add what comes next. ${h}, or the space bar, adds ${e.a}.`,fingers:"Tap Work on it to work on it with your fingers.",taps:`Tap ${o.a}, then ${e.a}, to ${a.verb} them, or drag it for what comes next. Tap ${h} to add one.`},blank:{hand:`An empty blueprint. Press ${h}, or the space bar, to add ${e.a}.`,fingers:`An empty blueprint. Tap ${h} to add ${e.a}.`},kept:"As you left it: your changes are kept in this browser. Reset goes back to the page's own.",draftKept:"What you typed into the text is kept, not applied: Text shows it again, to apply it or throw it away.",draft:d=>d?"What you typed before, not applied yet. The blueprint has changed since: Apply writes this over it, and Throw away shows it as it is now.":"What you typed before, not applied yet: Apply writes it, and Throw away shows the blueprint as it is.",notApplied:d=>`Not applied: line ${d} cannot be read. Mend it, or take it out, then Apply.`,resumed:d=>`As you left it: Undo still takes back what you did to it${d?", and Reset goes back to the page's own":""}.`,fromALink:"Opened as a link carried it. Reset goes back to the page's own.",opened:d=>`Opened here: ${d}`,byAnAgent:"Written by an agent. Undo, or Reset, goes back.",byAnAgentTheSame:"Written by an agent as it already was: nothing changed.",backToThePage:"Back to the blueprint as the page wrote it.",undone:d=>d?`Undone: ${d}. Redo does it again.`:"Undone: Redo does it again.",redone:d=>d?`Done again: ${d}. Undo takes it back.`:"Done again: Undo takes it back.",edit:{set:(d,m)=>`${d} set to ${m}`,cleared:d=>d?`${d} cleared`:"cleared",written:(d,m)=>`${d}: ${m.join(", ")}`,value:(d,m)=>d?`${d} ${m}`:m,lines:(d,m)=>d?`${d} of ${m} lines`:`${m} lines`,added:d=>d.length>3?`${d.length} ${e.many} added`:`${Me(d)} added`,addedFrom:(d,m)=>`${d} added, ${a.done} ${a.from} ${m}`,addedInto:(d,m)=>`${d} added, ${a.done} ${a.into} ${m}`,putAfter:(d,m)=>`${d} put after ${m}`,dialled:(d,m)=>m===void 0?`${d} put ${l.on}`:`${d} of ${m} put ${l.on}`,takenOut:d=>d.length>3?`${d.length} ${e.many} taken out`:`${Me(d)} taken out`,wired:(d,m)=>`${d} ${a.done} ${a.into} ${m}`,unwired:d=>d.length===1?`${a.one} ${a.into} ${d[0]} taken away`:`${d.length} ${a.many} taken away`,rewired:d=>`${d} ${a.many} changed`,renamed:(d,m)=>`${d} renamed ${m}`,moved:d=>d.length>3?`${d.length} ${e.many} moved`:`${Me(d)} moved`,reordered:d=>d.length>3?`${d.length} ${e.many} put in another order`:`${Me(d)} put in another order`,reset:"Reset",tidy:"Tidy",byAnAgent:"written by an agent"},whose:{page:{said:"the page's own",about:"As the page wrote it."},yours:{said:"yours",about:"Yours: changed here, and kept in this browser. Reset goes back to the page's own."},link:{said:"from a link",about:"As a link carried it: kept in this browser once you change it. Reset goes back to the page's own."},begun:{said:"yours",about:"Yours: kept in this browser, with nothing of the page's for Reset to go back to. Examples renames it, or throws it away."}},yours:{about:d=>`Yours, begun from ${d}.`,linked:"Yours, from a link.",begun:d=>`${d}: a blueprint of your own, kept in this browser. Examples lists it among yours, to rename or throw away.`,takenIn:d=>`${d}: as a link carried it, a blueprint of your own now, kept in this browser. Examples lists it among yours, to rename or throw away.`,thrownAway:d=>`${d} thrown away: this browser keeps nothing of it.`},added:(d,m,f)=>m.length>0?`${d} added, ${a.done} ${a.from} ${Me(m)}.`:f?`${d} added, ${a.done} ${a.into} ${f}.`:`${d} added.`,putAfter:(d,m,f)=>`${d} put after ${m}: ${Me(f)} now ${f.length===1?"reads":"read"} it.`,setBeside:(d,m,f,p=[])=>`${d} added beside ${m}, ${a.done} ${a.from} ${Me(["it",...p])}: nothing reads it yet, and ${Me(f)} ${f.length===1?"reads":"read"} ${m} as before.`,workedOut:(d,m)=>`${d} is ${m===null?`drawn by its own ${e.one}`:`worked out by ${m}`}, lit with what it stands on.`,nothingWorksOut:d=>`Nothing works out ${d} yet: ${a.verb} something ${a.into} its ${e.one}, chosen ${r.on}.`,dialled:d=>`${d} is ${l.on} now, as ${i.a} — and ${r.on}, beside the ${e.one} it ${i.does}.`,wired:(d,m)=>`${mt(a.done)}: ${d} ${a.into} ${m}.`,notWired:d=>`Not ${a.done}: ${d}.`,readsNow:(d,m,f)=>`${ld(d)} “${m}” now reads ${f}.`,readsAlready:(d,m,f)=>`${ld(d)} “${m}” reads ${f} already.`,cannotTake:(d,m)=>`${d} cannot take ${m}`,takenAway:(d,m=[])=>{const f=m.length>0?`, and ${Me(m)}, which ${i.done} nothing else`:"";return d.length===1?`${d[0]} taken away, with its ${a.many}${f}. Undo brings ${m.length>0?"them":"it"} back.`:`${d.length} ${e.many} taken away, with their ${a.many}${f}. Undo brings them back.`},takenOut:(d,m,f=[])=>{const p=d.length===1,g=f.length>0?`; ${Me(f)}, which ${i.done} nothing else, went with ${p?"it":"them"}`:"";return`${p?d[0]:`${d.length} ${e.many}`} taken out: ${m.map(({from:w,readers:b})=>`${Me(b)} now ${b.length===1?"reads":"read"} ${w}`).join("; ")}${g}. Undo brings ${p&&f.length===0?"it":"them"} back.`},unwired:d=>`The ${a.one} ${a.into} ${d} taken away. Undo brings it back.`,refit:(d,m,f=[])=>`Before: ${d}. Now: ${m}${f.length>0?`; ${Me(f)}`:""}. Undo brings it back.`,dialSet:(d,m)=>m===""?`${d} cleared`:`${d} set to ${m}`,leftAsking:(d,m,f)=>f?`${d} still asks for what ${m} gives, which ${i.does} other ${n.many} too: ${i.verb} it, or Undo.`:`${d} still asks for what ${m} gives: Undo brings it back.`,unwiredOut:(d,m)=>m===1?`The ${a.one} ${a.outOf} ${d} taken away. Undo brings it back.`:`${m} ${a.many} ${a.outOf} ${d} taken away. Undo brings them back.`,linkCopied:"A link to this blueprint, as it is now, is copied: whoever opens it sees it so.",choosing:{hand:`Choose ${e.a}, typing to narrow it; Escape closes the menu.`,fingers:`Choose ${e.a}, tapping the search to narrow it; a tap elsewhere closes the menu.`},choosingAfter:{hand:d=>`Choose what comes after ${d}, typing to narrow it; Escape closes the menu.`,fingers:d=>`Choose what comes after ${d}, tapping the search to narrow it; a tap elsewhere closes the menu.`},holding:{hand:d=>`Now press the ${e.one} that should read ${d}; a press elsewhere, or Escape, lets it go.`,fingers:d=>`Now tap the ${e.one} that should read ${d}; a tap elsewhere lets it go.`},holdingOn:{hand:(d,m)=>`${d} reads it now. Now press the ${e.one} that should read ${m}.`,fingers:(d,m)=>`${d} reads it now. Now tap the ${e.one} that should read ${m}.`},which:{asked:(d,m)=>`Which ${n.one} of ${d} should read ${m}?`,inPlaceOf:d=>`in place of ${d}`,hand:d=>`Choose the ${n.one} of ${d} that should read it; Escape lets it go.`,fingers:d=>`Tap the ${n.one} of ${d} that should read it; a tap elsewhere lets it go.`},choosingNext:{hand:`Choose what comes next, typing to narrow it; Escape lets the ${a.one} go.`,fingers:`Choose what comes next, tapping the search to narrow it; a tap elsewhere lets the ${a.one} go.`},wireChosen:`${mt(a.a)} chosen: ＋ on it puts ${e.a} in after what it carries; Delete takes it away; or drag its end off the ${n.one} it goes into.`,dialWireChosen:`${mt(a.a)} chosen: Delete takes it away; or drag its end off the ${n.one} it goes into.`,pinOf:(d,m)=>`${d} of ${m}`,gives:(d,m)=>`${d} gives ${m}`,node:(d,m)=>`${d}: ${m}`,canBe:(d,m)=>`${d}: ${m}.`,pin:({name:d,type:m,flowing:f,side:p,hint:g})=>`${d}, ${m}${f?`: ${f}`:""}. ${p==="output"?`Drag it to ${n.a}, or into empty space for what comes next; or press it, then ${e.a}.`:`Drag ${a.a} into it, or out of it for what could feed it.`}${g?` ${rd(g)}`:""}`,carries:(d,m,f)=>`${d}: ${m}${f?`, read here as ${f}`:""}`,letGoInto:d=>`Let go to ${a.verb} it ${a.into} ${d}.`,letGo:`Let go on ${o.a} to ${a.verb} it, or in empty space to choose what comes next.`,notHere:d=>`Not here: ${d}.`,turns:(d,m)=>`${d} ${i.does} ${m.length>0?Me(m):`nothing yet: ${a.verb} it ${a.into} ${n.a}`}. It is lit ${r.on}.`,comesFrom:(d,m)=>`${d} comes from the ${m} ${e.one} lit ${r.on}.`,holdsBack:(d,m)=>`${d} holds ${m} back: it is the ${e.one} lit ${r.on}.`,worksOut:(d,m)=>`${d} is worked out by ${m}, the ${e.one} lit ${r.on}.`,refused:{itself:`${e.a} cannot feed itself`,dial:`${i.asNode??i.a} is ${i.done} by hand, and takes no ${a.one}`},foot:{unknown:d=>`there is no kind of ${e.one} called ${d}`},next:{said:"Next:",rest:`choose ${e.a}, and what could come after it is offered here.`,nothingAfter:d=>`nothing is offered after ${d}.`,take:d=>`Add it, ${a.done} ${a.from} what is chosen: ${d}`,shown:d=>`${mt(l.on)}: ${d}`},bench:{add:h,addTitle:`Add ${e.a} (space bar)`,tidyTitle:`Tidy the ${e.many}, laid out again as the data flows`,canvasLabel:`The blueprint's ${r.one}: its ${e.many} and ${a.many}`,dialFoot:d=>`${l.on}: ${d}`,thisDial:`This ${i.one}`,undo:d=>d?`Undo: ${d} (Ctrl+Z)`:"Undo (Ctrl+Z)",redo:d=>d?`Redo: ${d} (Ctrl+Shift+Z)`:"Redo (Ctrl+Shift+Z)",plus:(d,m)=>m===void 0?`Put ${e.a} in after ${d}`:`Put ${e.a} in after ${d}, from its ${s.one} ${m}`},nodes:{rename:`Rename the ${e.one}`,promote:`Put it ${l.on}, as ${i.a}`,promoteLabel:d=>`Put ${d} ${l.on} as ${i.a}`,renameIt:"Rename",renameItLabel:d=>`Rename ${d}`,renameItTitle:"Give it a name of its own, written where its title stands",takeOut:"Take out",takeOutLabel:d=>`Take out ${d}`,takeOutTitle:"Take it out, as Delete does, joining again the chain it stood in; Undo brings it back",unknown:d=>`There is no kind of ${e.one} called ${d}.`},board:{label:`${mt(l.the)}: ${i.many} and pictures`,empty:d=>`The pictures a blueprint paints come here. Add ${e.a} from the shelf called Paint — ${d.join(", ")} — and ${a.verb} a table ${a.into} it.`,fetching:"Fetching its data…",heldBack:(d,m)=>m===""?`Held back: ${d} cannot run`:`Held back: ${d} cannot run — ${m}`,noRows:(d,m,f)=>{const[p=0,g=0]=m;if(m.length===0)return f?`Nothing to draw: ${d} has no rows yet — write or paste some into it`:`Nothing to draw: ${d} gives no rows — change what it asks for`;const w=m.length>1?`matches none of the rows it is handed, ${p} on one side and ${g} on the other`:p===1?"does not keep the one row it is handed":`keeps none of the ${p} rows it is handed`;return`Nothing to draw: ${d} ${w} — change what it asks for`},find:d=>`Find ${d}`,how:"How is this worked out?",howOf:d=>`${d}: how is this worked out?`,renameDial:`Give the ${i.one} a name of its own`},report:{done:d=>d?rd(d):"",undone:d=>d?`Undone: ${d}.`:"Undone.",redone:d=>d?`Done again: ${d}.`:"Done again.",figure:(d,m,f)=>f===void 0?`${d}: ${m}.`:`${d}: ${m}, was ${f}.`,redrawn:d=>d.length>3?`${d.length} pictures redrawn.`:`${Me(d)} redrawn.`,stopped:d=>d.length>3?`${d.length} pictures cannot be worked out now.`:`${Me(d)} cannot be worked out now.`,nothing:`No picture ${l.on} changed.`,was:d=>`was ${d}`,undo:"↶ Undo",redo:"↷ Redo"},menu:{label:`Add ${e.a}`,search:`Search for ${e.a}…`,searchLabel:`Search for a kind of ${e.one}`,listLabel:`Kinds of ${e.one}`,paints:`paints ${l.on}`,turned:`${i.done} by hand`},text:{before:`One ${e.one} a line: `,line:`name = kind "Title" ${n.one}: value`,after:`. A value that names another ${e.one}, or name.${s.one}, is ${a.a} from it; @ x y says where it stands.`},help:c,keys:u,words:t}}const hd=kp(p$),lt={...hd,in:t=>t?kp(t):hd},g$=/^(yes|true|on|1)$/,w$=/^(no|false|off|0)$/;function Vn(t){if(t===!0||t===1||typeof t=="string"&&g$.test(t))return!0;if(t===!1||t===0||typeof t=="string"&&w$.test(t))return!1}function cn(t,e){if(t.kind==="choice")return t.choices.find(n=>n.value===String(e))?.label??String(e);if(t.kind==="span"){const[n,s]=String(e).split(/[\s,]+/).filter(Boolean);return s===void 0?n===void 0?"":`from ${n}`:`${n} to ${s}`}return t.kind==="number"?t.show?t.show(Number(e)):oe(Number(e)):t.kind==="flag"?Vn(e)===!0?"yes":"no":(t.lines??1)>1||t.pasted===!0?String(e):Yf(String(e))}function y$(t,e,n){const s=k$(t,e,n);return t.hint&&(s.element.title=t.hint),s}function b$(t,e,{changed:n,label:s}){const o=t.choices.map(c=>c.value),a=c=>y("select",{"aria-label":`${s}, ${c}`},...t.choices.map(u=>y("option",{value:u.value},u.label))),[i,r]=[a("from"),a("to")],l=c=>{const[u,d]=String(c??"").split(/[\s,]+/).filter(Boolean);i.value=u??o[0]??"",r.value=d??o.at(-1)??""},h=()=>{const c=[i.value,r.value].sort((u,d)=>o.indexOf(u)-o.indexOf(d));l(c.join(" ")),n(c.join(" "),!0)};return i.addEventListener("change",h),r.addEventListener("change",h),l(e),{element:y("span",{class:"wb-span"},i,y("span",{class:"wb-span-to"},"to"),r),show:l}}function cd(t){return(t.inputType??"").startsWith("insertFrom")}function $p(t,e,n){let s=!1;const o=i=>{s=!i,n(i)},a=i=>["insertLineBreak","insertParagraph"].includes(i.inputType)||cd(i);e&&t.addEventListener("beforeinput",i=>s&&cd(i)&&o(!0)),t.addEventListener("input",i=>o(e&&a(i))),t.addEventListener("change",()=>o(!0))}function v$(t,e,{changed:n,label:s,settled:o}){const a=y("textarea",{rows:t,wrap:"off",spellcheck:"false","aria-label":s}),i=y("button",{type:"button",class:"wb-clear",title:"Empty it, to paste your own in its place","aria-label":`Clear ${s}`},"Clear"),r=()=>a.setSelectionRange(0,a.value.length);let l,h=!1;const c=()=>a.value!==l;a.addEventListener("mousedown",()=>{h=!c()&&a.ownerDocument.activeElement!==a}),a.addEventListener("focus",()=>{c()||r()}),a.addEventListener("mouseup",m=>{const f=h;h=!1;const p=a.selectionStart!==a.selectionEnd&&a.selectionEnd-a.selectionStart<a.value.length;!f||p||(m.preventDefault(),r())});const u=m=>{i.disabled=a.value==="",n(a.value,m)};$p(a,!0,u),i.addEventListener("click",()=>{a.value="",a.focus(),u(!0)});const d=m=>{const f=m===void 0?o??"":String(m);a.value!==f&&(a.value=f,l=f),i.disabled=a.value===""};return d(e),{element:y("span",{class:"wb-pasted"},a,i),show:d}}function k$(t,e,n){const{changed:s,label:o}=n;if(t.kind==="span")return b$(t,e,n);if(t.kind==="choice"){const l=n.optional?[y("option",{value:""},n.nothing??(n.settled?`auto: ${n.settled}`:"auto"))]:[],h=y("select",{"aria-label":o},...l,...t.choices.map(u=>y("option",{value:u.value},u.label)));h.addEventListener("change",()=>s(h.value===""?void 0:h.value,!0));const c=u=>{h.value=u===void 0?"":String(u)};return c(e),{element:h,show:c}}if(t.kind==="flag"){const l=y("input",{type:"checkbox","aria-label":o});l.addEventListener("change",()=>s(l.checked,!0));const h=c=>{l.checked=Vn(c)===!0};return h(e),{element:l,show:h}}if(t.kind==="number"&&n.style==="dial"&&t.min!==void 0&&t.max!==void 0){const[l,h]=[t.min,t.max],c=y("input",{type:"range",min:l,max:h,step:t.step??"any","aria-label":o}),u=y("output"),d=y("button",{type:"button",class:"wb-play",title:`Play ${o} from where it is to its end`,"aria-label":`Play ${o}`},"▶"),m=v=>{u.textContent=t.show?t.show(v):String(v)};let f;const p=(v,k)=>{c.value=String(v),m(v),f=v,s(v,k)};let g=null;const w=()=>{g!==null&&(clearInterval(g.timer),g.watched.stop()),g=null,d.textContent="▶",d.setAttribute("aria-label",`Play ${o}`)};d.addEventListener("click",()=>{if(g!==null)return w(),s(Number(c.value),!0);const v=t.step??(h-l)/100,k=Math.max(1,Math.round((h-l)/v));Number(c.value)>=h&&p(l,!1),d.textContent="❚❚",d.setAttribute("aria-label",`Pause ${o}`);const x=Js(c.closest("[data-bench]")??c);g={timer:setInterval(()=>{if(c.isConnected&&!x.onScreen())return;const $=Math.min(h,Number(c.value)+v);if(!c.isConnected||$>=h){w(),c.isConnected&&p(h,!0);return}p($,!1)},Math.min(600,Math.max(80,1e4/k))),watched:x}}),c.addEventListener("input",()=>{w(),p(Number(c.value),!1)}),c.addEventListener("change",()=>s(Number(c.value),!0));const b=v=>{if(g!==null){if(Number(v)===f)return;w()}v!==void 0&&(f=Number(v),c.value=String(v),m(Number(v)))};return b(e),{element:y("span",{class:"wb-slider"},d,c,u),show:b}}if(t.kind==="number"){const l=t.min!==void 0&&t.max!==void 0?`${oe(t.min)} to ${oe(t.max)}`:"",h=y("input",{type:"number",step:t.step??"any",min:t.min,max:t.max,placeholder:n.settled||l,"aria-label":o});h.addEventListener("input",()=>{(h.value===""||Number.isFinite(h.valueAsNumber))&&s(h.value===""?void 0:h.valueAsNumber,!1)}),h.addEventListener("change",()=>s(h.value===""?void 0:h.valueAsNumber,!0));const c=u=>{const d=h.value===""?void 0:h.valueAsNumber;h.ownerDocument.activeElement===h&&d===(u===void 0?void 0:Number(u))||(h.value=u===void 0?"":String(u))};return c(e),{element:h,show:c}}if(t.kind==="text"&&t.pasted)return v$(t.lines??5,e,n);const a=t.kind==="text"?t.lines??1:1,i=a>1?y("textarea",{rows:a,spellcheck:!1,"aria-label":o}):y("input",{type:"text",spellcheck:!1,placeholder:n.settled??"","aria-label":o});$p(i,a>1,l=>s(i.value===""&&n.optional?void 0:i.value,l));const r=l=>{const h=l===void 0?"":cn(t,l);i.value!==h&&(i.value=h)};return r(e),{element:i,show:r}}const $$="select, input, textarea, button";class ti{constructor(e){this.element=e}element;control=null;editor=null;signature="";show({editor:e,value:n,options:s,beside:o}){const a=JSON.stringify([e,s.settled??null,s.nothing??null,s.label]),i=this.element.ownerDocument,r=i.activeElement instanceof HTMLElement&&this.element.contains(i.activeElement)?i.activeElement:null,l=r!==null&&(r.matches("textarea")||r.matches('input:not([type]), input[type="text"], input[type="number"]'));if(this.control&&(a===this.signature||l&&e.kind===this.editor?.kind))return this.control.show(n);const h=y$(e,n,{...s,changed:(u,d)=>this.control===h&&s.changed(u,d)});if(this.element.replaceChildren(h.element,...o?.()??[]),[this.control,this.editor,this.signature]=[h,e,a],!r)return;const c=[...this.element.querySelectorAll($$)];(c.find(u=>u.getAttribute("aria-label")===r.getAttribute("aria-label"))??c[0])?.focus({preventScroll:!0})}clear(){this.element.replaceChildren(),[this.control,this.editor,this.signature]=[null,null,""]}}const dd=(t,e)=>t.nodeType===e.nodeType&&t.nodeName===e.nodeName&&(t.nodeType!==Node.ELEMENT_NODE||t.getAttribute("data-key")===e.getAttribute("data-key"));function x$(t,e){for(const{name:n}of[...t.attributes])e.hasAttribute(n)||t.removeAttribute(n);for(const{name:n,value:s}of[...e.attributes])t.getAttribute(n)!==s&&t.setAttribute(n,s);xp(t,e)}function S$(t,e,n){if(!n||!e.contains(e.ownerDocument?.activeElement??null))return void t.insertBefore(e,n??null);const s=[];for(let o=n;o&&o!==e;o=o.nextSibling)s.push(o);e.after(...s)}function xp(t,e){const n=new Map;for(const o of[...t.childNodes])o instanceof Element&&o.hasAttribute("data-key")&&n.set(o.getAttribute("data-key")??"",o);const s=[...e.childNodes];for(s.forEach((o,a)=>{const i=o instanceof Element?o.getAttribute("data-key"):null,r=t.childNodes[a],l=i!==null?n.get(i):r&&dd(r,o)?r:void 0;l&&dd(l,o)?(l!==r&&S$(t,l,r),l instanceof Element?x$(l,o):l.textContent!==o.textContent&&(l.textContent=o.textContent)):t.insertBefore(o.cloneNode(!0),r??null)});t.childNodes.length>s.length;)t.lastChild?.remove()}function ni(t,e){const n=t.ownerDocument.createElement("template");n.innerHTML=e,xp(t,n.content)}let ud=0;function md(t){return(t instanceof Element?t.closest(".bp-readout"):null)?.closest("[data-key^='card:']")?.dataset.key?.slice(5)}function T$(t){const e=t.target instanceof Element?t.target.closest(".bp-readout"):null,n=e?.ownerDocument.getSelection();return t.detail>1||e!==null&&!!n&&!n.isCollapsed&&n.rangeCount>0&&n.getRangeAt(0).intersectsNode(e)}class Ql{constructor(e,n=lt,s=["Bars","Lines","Scatter"]){this.hands=e,this.phrases=n,this.empty=y("p",{class:"wb-empty"},n.board.empty(s)),this.back=y("button",{type:"button",class:"wb-report-back",hidden:!0},n.report.undo),this.back.addEventListener("click",()=>{this.backing==="undo"?this.hands.undo():this.hands.redo(),this.letGo()}),this.report=y("div",{class:"wb-report"},y("p",{},this.done,this.between,this.answers),this.back),this.element=y("aside",{class:"wb-board","aria-label":n.board.label},this.dials,this.report,this.cards,this.empty),this.cards.addEventListener("click",o=>{const a=o.target?.closest("button[data-trace], button[data-node]"),i=T$(o)?void 0:md(o.target);a?.dataset.trace?this.hands.trace(a.dataset.trace):a?.dataset.node?this.hands.find(a.dataset.node):i&&this.hands.trace(i)}),this.element.addEventListener("pointerover",o=>{const a=o.target?.closest(".wb-how[data-trace]")?.dataset.trace??md(o.target);if(a)return this.hands.pointHow(a);const i=o.target?.closest(".wb-dial[data-node], .bp-problem [data-node], [data-key^='card:']"),r=i?.closest("[data-key^='card:']")?.dataset.key?.slice(5),l=i?.dataset.node??r??null;this.hands.point(l,l!==r?r:void 0)}),this.element.addEventListener("pointerleave",()=>this.hands.point(null))}hands;phrases;element;dials=y("div",{class:"wb-dials"});cards=y("div",{class:"wb-cards"});empty;report;done=y("span",{class:"wb-report-done"});between=document.createTextNode("");answers=y("span",{class:"wb-report-answers","aria-live":"polite"});back;backing="undo";whole=!1;ours=null;controls=new Map;showStill(e){this.cards.innerHTML=e,this.empty.hidden=!0}show(e,n,s=null,o=null){this.showDials(e);const a=this.showReport(o);ni(this.cards,n.map(i=>this.cardOf(i,i.node===s,o).html).join("")),this.empty.hidden=n.length>0||e.length>0,a&&this.bring()}onTheWholeWindow(e){this.whole=e}letGo(){this.ours=this.done.textContent,this.bring()}bring(){this.whole&&this.ours!==null&&this.report.scrollIntoView?.({block:"nearest"})}showReport(e){const n=e?.done??"",s=e?.answers??"",o=this.done.textContent!==n||this.answers.textContent!==s;return n!==this.ours&&(this.ours=null),this.done.textContent=n,this.between.textContent=this.done.textContent&&s?" ":"",this.answers.textContent!==s&&(this.answers.textContent=s),this.report.classList.toggle("told",e!==null),this.back.hidden=e===null,e&&(this.backing=e.back,this.back.textContent=e.back==="undo"?this.phrases.report.undo:this.phrases.report.redo,this.back.title=e.back==="undo"?this.phrases.bench.undo(e.edit):this.phrases.bench.redo(e.edit)),o}reveal(e){[...this.cards.children].find(n=>n instanceof HTMLElement&&n.dataset.key===`card:${e}`)?.scrollIntoView?.({block:"nearest"})}cardOf(e,n,s){const o=e.painting??e.was,a=e.painting?"":e.waiting?" waiting":" unpainted",i=e.note?" note":"",r=s?.was.get(e.node);return L("figure",{class:`bp-card${i}${a}${e.painting===void 0&&e.was?" stale":""}${n?" traced":""}${s?.changed.has(e.node)?" changed":""}`,"data-key":`card:${e.node}`},e.note&&!e.title?null:L("figcaption",{},e.title),L("p",{class:"bp-problem"},this.whyOf(e)),o&&!e.note?L("div",{class:"bp-painting"},{html:o.html}):null,r===void 0?null:L("p",{class:"bp-was"},this.phrases.report.was(r)),o?.words?L("p",{class:"bp-words"},o.words):null,o?.caption?L("p",{class:"bp-caption"},o.caption):null,e.leftOut?L("p",{class:"bp-left-out"},e.leftOut):null,(o?.credits??[]).length>0?L("p",{class:"bp-credits"},`Source: ${(o?.credits??[]).join(" ")}`):null,e.note?null:L("button",{type:"button",class:"wb-how","data-key":"how","data-trace":e.node,"aria-label":this.phrases.board.howOf(e.title)},this.phrases.board.how))}whyOf(e){if(e.painting&&e.emptied){const{node:i,title:r,handed:l,written:h}=e.emptied;return[this.phrases.board.noRows(r,l,h)," ",L("button",{type:"button",class:"wb-held","data-node":i},this.phrases.board.find(r))]}if(e.painting)return[];if(e.problem!==void 0)return[e.problem];if(e.waiting)return[this.phrases.board.fetching];if(!e.held)return[];const{node:n,title:s,kind:o,result:a}=e.held;return[this.phrases.board.heldBack(s,Zl(a,o,this.phrases).said)," ",L("button",{type:"button",class:"wb-held","data-node":n},this.phrases.board.find(s))]}renaming(e,n){const s=n.textContent??"",o=rt(n.ownerDocument);n.setAttribute("contenteditable","true"),n.focus(),n.ownerDocument.getSelection()?.selectAllChildren(n);const a=l=>{n.removeEventListener("blur",i),n.removeEventListener("keydown",r),o(n),n.removeAttribute("contenteditable");const h=(n.textContent??"").trim();l&&h!==""&&h!==s?this.hands.rename(e,h):n.textContent=s},i=()=>a(!0),r=l=>{l.stopPropagation(),l.key==="Enter"?(l.preventDefault(),a(!0)):l.key==="Escape"&&a(!1)};n.addEventListener("blur",i),n.addEventListener("keydown",r)}showDials(e){const n=new Set(e.map(s=>s.node));for(const[s,o]of this.controls)n.has(s)||(o.element.remove(),this.controls.delete(s));e.forEach((s,o)=>{let a=this.controls.get(s.node);if(!a){const r=y("span",{class:"wb-dial-name"}),l=y("button",{type:"button",class:"wb-rename",title:this.phrases.board.renameDial},"✎");l.addEventListener("click",u=>{u.preventDefault(),this.renaming(s.node,r)});const h=new ti(y("span",{class:"wb-dial-control"}));ud+=1;const c=y("p",{class:"wb-dial-about",id:`wb-dial-about-${ud}`});a={element:y("div",{class:"wb-dial","data-node":s.node},y("span",{class:"wb-dial-head"},r,l),h.element,c),name:r,rename:l,input:h,about:c},this.controls.set(s.node,a)}a.about.textContent=s.about??"",a.about.hidden=s.about===void 0,a.name.getAttribute("contenteditable")!=="true"&&(a.name.textContent=s.label),a.rename.setAttribute("aria-label",`Rename ${s.label}`);const i=(r,l)=>{r!==void 0&&(this.hands.turn(s.node,r,l),l&&this.letGo())};a.input.show({editor:s.editor,value:s.value,options:{style:"dial",label:s.label,changed:i}});for(const r of a.input.element.querySelectorAll("select, input, textarea"))s.about===void 0?r.removeAttribute("aria-describedby"):r.setAttribute("aria-describedby",a.about.id);this.dials.children[o]!==a.element&&this.dials.insertBefore(a.element,this.dials.children[o]??null)})}}const M$=Math.random().toString(36).slice(2,10);let A$=0;class Sp{constructor(e,n){this.bench=e,this.hands=n,window.addEventListener("popstate",this.travelled),document.addEventListener("fullscreenchange",this.browserFullChanged)}bench;hands;id=`focus-${M$}-${A$+=1}`;on=!1;leaving=!1;from=null;stood=null;locked=!1;outOfReach=[];place=null;pageTitle="";titled="";address="";get open(){return this.on}get browserFull(){return this.on&&document.fullscreenElement===this.bench}get browserFullOffered(){return document.fullscreenEnabled===!0&&typeof this.bench.requestFullscreen=="function"}enter(e=null){this.on||(window.history.pushState({...window.history.state,focus:this.id},""),this.show(e),this.hands.entered?.())}leave(){!this.on||this.leaving||(this.leaving=!0,window.history.back())}relabel(){if(!this.on)return;const e=this.hands.title();this.bench.setAttribute("aria-label",e||"Blueprint"),this.titled=`Editing: ${e||"a blueprint"}`,document.title=this.titled,this.address=window.location.href}toggleBrowserFull(){if(this.on){if(this.browserFull){document.exitFullscreen().catch(()=>{});return}this.browserFullOffered&&this.bench.requestFullscreen({navigationUI:"hide"}).then(()=>(this.locked=!0,navigator.keyboard?.lock?.(["Escape"]))).catch(()=>{})}}stop(){window.removeEventListener("popstate",this.travelled),document.removeEventListener("fullscreenchange",this.browserFullChanged),this.on&&this.hide(!1)}show(e){const{bench:n}=this;this.on=!0,this.leaving=!1,this.from=e;const s=e??n;this.stood={element:s,top:s.getBoundingClientRect().top,room:window.innerHeight};const o=n.parentElement;o&&o!==document.body&&(this.place={element:o,minHeight:o.style.minHeight},o.style.minHeight=`${o.getBoundingClientRect().height}px`);for(let a=n;a.parentElement&&a!==document.body;a=a.parentElement)for(const i of a.parentElement.children)i!==a&&!i.hasAttribute("inert")&&(i.setAttribute("inert",""),this.outOfReach.push(i));n.classList.add("full"),n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.tabIndex=-1,document.body.classList.add("focus-mode"),this.pageTitle=document.title,this.relabel(),document.addEventListener("keydown",this.escaped),this.hands.wake(),this.hands.changed(),this.hands.home().focus({preventScroll:!0})}hide(e){const{bench:n}=this;this.on=!1,this.leaving=!1,document.removeEventListener("keydown",this.escaped),document.fullscreenElement===n&&document.exitFullscreen().catch(()=>{});for(const i of this.outOfReach.splice(0))i.removeAttribute("inert");n.classList.remove("full");for(const i of["role","aria-modal","aria-label","tabindex"])n.removeAttribute(i);if(document.body.classList.remove("focus-mode"),document.title===this.titled&&(document.title=this.pageTitle),this.place&&(this.place.element.style.minHeight=this.place.minHeight),this.place=null,this.hands.changed(),!e)return;this.readdress();const s=this.from,o=s?.isConnected&&s.closest("[hidden]")===null?s:this.hands.home();o.focus({preventScroll:!0}),this.settle();const a=()=>{this.settle(),(document.activeElement===null||document.activeElement===document.body)&&o.focus({preventScroll:!0})};setTimeout(a,0),window.requestAnimationFrame?.(a)}readdress(){const{address:e}=this;!e||e===window.location.href||new URL(e).pathname!==window.location.pathname||window.history.replaceState(window.history.state,"",e)}settle(){const{stood:e}=this;if(!e?.element.isConnected)return;const n=e.element.getBoundingClientRect(),s=window.innerHeight,o=s===e.room||e.room<=0?e.top:Math.round(e.top*s/e.room),a=n.top-Math.max(0,Math.min(o,s-n.height));Math.abs(a)>=1&&window.scrollBy(0,a)}travelled=e=>{if(!this.bench.isConnected)return;const n=e.state?.focus===this.id;this.on&&(!n||this.leaving)?this.hide(!0):!this.on&&n&&this.show(this.from)};escaped=e=>{e.key!=="Escape"||e.defaultPrevented||e.isComposing||(e.preventDefault(),!(this.hands.dismiss()||e.repeat)&&(this.browserFull?this.toggleBrowserFull():this.leave()))};browserFullChanged=()=>{this.locked&&document.fullscreenElement!==this.bench&&(this.locked=!1,navigator.keyboard?.unlock?.()),this.on&&this.hands.changed()}}function si(t,e,n=!0){const s=t.ownerDocument,o=r=>{if(!t.isConnected)return i();const l=r.target instanceof Node?r.target:null;if(l===null||t.contains(l))return;const h=t.parentElement?.closest("[data-bench]")??t.parentElement,c=l instanceof Element?l.closest('button[aria-expanded="true"]'):null;c&&h?.contains(c)||e()},a=r=>{if(!t.isConnected)return i();r.key!=="Escape"||r.defaultPrevented||r.isComposing||(r.preventDefault(),e())},i=()=>{s.removeEventListener("pointerdown",o,!0),s.removeEventListener("keydown",a)};return n&&s.addEventListener("pointerdown",o,!0),s.addEventListener("keydown",a),i}function eh(t,e,n,s,o=()=>{},a=()=>!1,i){const r=y("ul",{}),l=y("ul",{class:"wb-yours"}),h=y("p",{class:"wb-yours-head"},"Yours, kept in this browser:"),c=y("button",{type:"button",class:"wb-help-close","aria-label":"Close"},"✕"),u=y("p",{},"Open one of the page's blueprints here. Your changes to each are kept apart, and ● marks those you changed; Reset goes back to the one open."),d=y("div",{class:"wb-examples",role:"dialog","aria-label":"Blueprints to open here"},c,u,r),m=rt(t.ownerDocument);let f=!0;const p=()=>{f&&(f=!1,g(),m(d),d.remove(),o())},g=si(d,p);c.addEventListener("click",p);const w=[];let b=!1;const v=["pointerup","pointercancel"],k=()=>{b=!1;for(const M of v)t.ownerDocument.removeEventListener(M,k);for(const M of w.splice(0))setTimeout(M)};d.addEventListener("pointerdown",()=>{b=!0;for(const M of v)t.ownerDocument.addEventListener(M,k)});const x=M=>b?w.push(M):setTimeout(M);d.addEventListener("keydown",M=>{M.key==="Escape"&&(M.stopPropagation(),M.preventDefault(),p())});const S=(M,I)=>{const C=y("button",{type:"button",class:M===n?"current":void 0,"data-n":String(e.indexOf(M)+1).padStart(2,"0")},y("strong",{},M.title),I&&y("em",{class:"wb-mine",role:"img","aria-label":"yours",title:"Yours: you changed it, and this browser keeps it so. Reset, with it open, goes back to the page's own."},"●"),M.about?y("span",{},M.about):"");return C.addEventListener("click",()=>{p(),s(M)}),C};for(const M of e)i?.isYours(M)?l.append($(M,i)):r.append(y("li",{},S(M,a(M))));l.childElementCount>0&&u.before(h,l);function $(M,I){const C=y("button",{type:"button",class:"wb-yours-rename",title:"Give it another name"},"✎"),N=y("button",{type:"button",class:"wb-throw",title:"Throw it away for good, once asked again"},"Throw away");C.addEventListener("click",q),N.addEventListener("click",H);const j=()=>{C.setAttribute("aria-label",`Rename ${M.title}`),N.setAttribute("aria-label",`Throw away ${M.title}`)},F=y("span",{class:"wb-yours-tools"}),G=()=>(j(),F.replaceChildren(C,N),N),T=y("li",{},S(M,!1),F);G();let B=null;function q(){B?.();const D=y("input",{type:"text",class:"wb-name",value:M.title,"aria-label":`A new name for ${M.title}`});let Z=!1;const ae=(z,W=!1)=>{if(Z)return;Z=!0,B=null,z&&I.rename(M,D.value);const se=S(M,!1);D.replaceWith(se),j(),W&&se.focus()};B=()=>ae(!0),D.addEventListener("keydown",z=>{z.key!=="Enter"&&z.key!=="Escape"||(z.preventDefault(),z.stopPropagation(),ae(z.key==="Enter",!0))}),D.addEventListener("blur",()=>x(()=>ae(!0))),T.firstElementChild?.replaceWith(D),D.focus(),D.select()}function H(){B?.();const D=y("button",{type:"button",class:"wb-throw-yes"},"Throw it away"),Z=y("button",{type:"button",class:"wb-keep"},"Keep it");D.addEventListener("click",()=>{I.throwAway(M),T.remove(),l.childElementCount===0&&(h.remove(),l.remove()),d.querySelector("li > button:not(.current)")?.focus()}),Z.addEventListener("click",()=>{T.classList.remove("asking"),G().focus()}),T.classList.add("asking"),F.replaceChildren(y("span",{class:"wb-ask"},`Throw ${M.title} away for good?`),D,Z),Z.focus()}return T}return t.append(d),d.querySelector("li > button:not(.current)")?.focus(),p}function th(t,e,n=()=>{}){const s=(u,d)=>y("li",{},y("strong",{},u),` ${d}`),o=y("button",{type:"button",class:"wb-help-close","aria-label":"Close"},"✕"),a=e.keys?[y("h3",{class:"wb-help-keys"},"Keys"),y("ul",{},...e.keys.map(([u,d])=>s(u,d)))]:[],i=y("div",{class:e.className??"wb-help",role:"dialog","aria-label":e.label},o,y("ul",{},...e.lines.map(([u,d])=>s(u,d))),...a),r=rt(t.ownerDocument);let l=!0;const h=()=>{l&&(l=!1,c(),r(i),i.remove(),n())},c=si(i,h);return o.addEventListener("click",h),i.addEventListener("keydown",u=>{u.key==="Escape"&&(u.stopPropagation(),u.preventDefault(),h())}),t.append(i),h}function Tp(t,e,n,s=()=>{}){const o=y("button",{type:"button",class:"wb-help-close","aria-label":"Close"},"✕"),a=[...new Set(e.map(d=>d.shelf))].flatMap(d=>[y("p",{class:"wb-shelf"},d),y("ul",{},...e.filter(m=>m.shelf===d).map(m=>y("li",{},u(m))))]),i=y("div",{class:"wb-examples wb-new",role:"dialog","aria-label":"Where does the data come from?"},o,y("p",{},"Where does the data come from? A blueprint of your own begins with it, and a picture of it: this browser keeps it, and Examples lists it among yours."),...a),r=rt(t.ownerDocument);let l=!0;const h=()=>{l&&(l=!1,c(),r(i),i.remove(),s())},c=si(i,h);o.addEventListener("click",h),i.addEventListener("keydown",d=>{d.key==="Escape"&&(d.stopPropagation(),d.preventDefault(),h())});function u(d){const m=y("button",{type:"button"},y("strong",{},d.title),y("span",{},d.summary));return m.addEventListener("click",()=>{h(),n(d.kind)}),m}return t.append(i),i.querySelector("li button")?.focus(),h}const[fd,pd,gd,wd,yd]=[300,14,46,6,10],Le={width:560,height:fd,pad:{top:pd,right:18,bottom:gd,left:58},said:{away:wd,line:yd,letter:9,room:(wd+yd)/(fd-pd-gd)}},jo=t=>Math.round(t*10)/10,{away:O$,line:E$,letter:I$}=Le.said,[ma,bd]=[Le.pad.top,Le.height-Le.pad.bottom],vd=([t,e],[n,s],o)=>[t+(n-t)*(o-e)/(s-e),o];function C$(t){const e=s=>s[1]>=ma&&s[1]<=bd,n=s=>s[1]<ma?ma:bd;return t.flatMap((s,o)=>{const a=t[o-1],i=t[o+1];return e(s)?[s]:[...a&&e(a)?[vd(a,s,n(s))]:[],...i&&e(i)?[vd(s,i,n(s))]:[]]})}function Mp(t,e,n=[]){const s=C$(t),[o,a]=[s[0],s.slice(1).at(-1)];if(o===void 0||a===void 0)return null;const i=s.map(([d,m],f)=>`${f===0?"M":"L"}${jo(d)} ${jo(m)}`).join(" "),r=a[0]-e.length*I$,l=Math.max(o[0],r),h=o[1]+(a[1]-o[1])*(l-o[0])/(a[0]-o[0]),c=n.filter(d=>d.right>=r&&d.left<=a[0]).map(d=>d.top),u=Math.max(ma+E$,Math.min(h,a[1],...c)-O$);return L("g",{class:"fitted"},L("path",{class:"fit","data-key":"fit",d:i}),L("text",{class:"fit-said","data-key":"fit-said",x:jo(a[0]),y:jo(u),"text-anchor":"end"},e))}const N$=12;function nh(t,e){const{width:n,height:s,pad:o}=Le,[a,i,r,l]=[o.left,n-o.right,o.top,s-o.bottom],h=e.scale,c=b=>h?l-h.at(b)*(l-r):l,u=t.bands,d=u?{width:(i-a)/Math.max(1,u.length),at:b=>a+(b+.5)*(i-a)/Math.max(1,u.length)}:void 0,m=b=>d?d.at(b):t.scale?a+t.scale.at(b)*(i-a):a,f=(h?.ticks??[]).map(b=>[L("line",{class:"grid",x1:a,x2:i,y1:c(b),y2:c(b)}),L("text",{class:"tick y",x:a-6,y:c(b)+3.5,"text-anchor":"end"},oe(b))]),p=u?Math.max(1,Math.ceil(u.length/N$)):1,g=u?u.flatMap((b,v)=>v%p===0?[L("text",{class:"tick x",x:m(v),y:l+15,"text-anchor":"middle"},b)]:[]):(t.scale?.ticks??[]).map(b=>[L("line",{class:"grid",x1:m(b),x2:m(b),y1:r,y2:l}),L("text",{class:"tick x",x:m(b),y:l+15,"text-anchor":"middle"},oe(b))]);return{grid:L("g",{class:"frame"},f,g,L("line",{class:"axis",x1:a,x2:i,y1:l,y2:l}),L("text",{class:"axis-name x",x:(a+i)/2,y:s-8,"text-anchor":"middle"},t.label),L("text",{class:"axis-name y",transform:`translate(14 ${(r+l)/2}) rotate(-90)`,"text-anchor":"middle"},e.label)),x:m,y:c,...d&&{band:d}}}function oi(t,e,...n){return L("svg",{class:"bp-plot",viewBox:`0 0 ${Le.width} ${Le.height+e}`,role:"img","aria-label":t},n)}function j$(t,e){const n=t/Math.max(1,e),s=10**Math.floor(Math.log10(n));return([1,2,2.5,5,10].find(a=>a*s>=n)??10)*s}const zi=t=>Number(t.toPrecision(12));function Gn(t,{zero:e=!1,count:n=5,room:s=0}={}){const o=t.filter(Number.isFinite);let[a,i]=o.length>0?[Math.min(...o),Math.max(...o)]:[0,1];e&&([a,i]=[Math.min(0,a),Math.max(0,i)]),a===i&&([a,i]=a===0?[0,1]:[a-Math.abs(a)/2,i+Math.abs(i)/2]);const r=j$(i-a,n),l=zi(Math.floor(a/r)*r),h=zi(Math.ceil((i-s*l)/(1-s)/r)*r),c=[];for(let u=l;u<=h+r/2;u+=r)c.push(zi(u));return{low:l,high:h,ticks:c,at:u=>h>l?(u-l)/(h-l):.5}}const L$=.78;function P$({categories:t,values:e,faded:n=[],x:s,y:o,unit:a,line:i}){const r=e.filter(g=>g!==null),l=Math.min(0,...r),h=(i?.at??[]).filter(g=>g!==null&&g>l),c=nh({label:s,bands:t},{label:a?`${o} (${a})`:o,scale:Gn([...r,...h],{zero:!0,room:i?Le.said.room:0})}),u=(c.band?.width??0)*L$,d=e.flatMap((g,w)=>{if(g===null)return[];const[b,v]=[c.y(Math.max(0,g)),c.y(Math.min(0,g))],k=t[w]??"";return[L("rect",{class:n[w]?"bar faded":"bar","data-key":`bar:${k}`,x:Lo(c.x(w)-u/2),y:Lo(b),width:Lo(u),height:Lo(Math.max(.5,v-b))},L("title",{},`${k}: ${oe(g)}${a?` ${a}`:""}`))]}),m=(i?.at??[]).flatMap((g,w)=>g===null?[]:[[c.x(w),c.y(g)]]),f=e.flatMap((g,w)=>g===null?[]:[{left:c.x(w)-u/2,right:c.x(w)+u/2,top:c.y(Math.max(0,g))}]),p=i?Mp(m,i.said,f):null;return oi(`${o} by ${s}${i?", with a straight line":""}`,0,c.grid,L("g",{class:"marks"},d),...p?[p]:[])}const Lo=t=>Math.round(t*10)/10;function Ae(t){return t==null?"—":typeof t=="number"?String(Math.round(t*1e3)/1e3):t}function Ap(t,e,n){const s=new Set;if(!n.some(i=>{const r=Ae(i[e.name]);return s.has(r)||!s.add(r)}))return;const a=t.columns.find(i=>i.key&&i.name!==e.name&&new Set(n.map(r=>Ae(r[i.name]))).size>1);return a?{apart:a}:{}}function Op(t,e,n){const[s,o]=[oe(e),oe(n)];if(t==="year")return{"per-ten":{per:"a decade",over:"each decade"},slope:{per:"a year",over:"each year"},change:{per:`from ${s} to ${o}`,over:`in ${o} than in ${s}`}};const a=`as ${t} rises`;return{"per-ten":{per:`for each ten of ${t}`,over:a},slope:{per:`for each one of ${t}`,over:a},change:{per:`from ${s} to ${o} of ${t}`,over:a}}}function sh(t,e=t.unit??t.y){return`${oe(t.slope*10,{signed:!0})} ${e} ${Op(t.x,t.from,t.to)["per-ten"].per}`}function Ep(t,e,n,s){if(t===void 0)return;const o=t;if(o.x!==e.name)throw new Error(`fitted line: it runs along ${o.x}, and the ${s} along ${e.name}`);if(o.y!==n.name)throw new Error(`fitted line: it is of ${o.y}, and the ${s} of ${n.name}`);const a=sh(o,n.unit??n.name),i=`the straight line fitted from ${oe(o.from)} to ${oe(o.to)}`;return{line:o,said:a,fitted:i,caption:`, and ${i}, ${a}`}}const B$=240,F$=t=>t===0||t===!1||t==="no"||t===null;function R$(t){const e=t.flatMap((s,o)=>s===null?[]:[{x:s,index:o}]),n=(e[1]?.x??0)-(e[0]?.x??0);return e.every((s,o)=>{const a=e[o-1];return a===void 0||s.index===a.index+1&&Math.abs(s.x-a.x-n)<=Math.abs(n)*1e-9})}const D$={name:"bars",title:"Bars",role:"paint",shelf:"Paint",summary:"A bar a row, as tall as a column: the nights of each year, the files of each box.",words:["chart","graph","picture","plot"],plain:{title:"Bar chart"},sentence:"Draw a bar for each {x}, as tall as {y}[, faint unless {faded}][, with the fitted line from {line} where they stand one {x} after another][, captioned {caption}]",oneSeries:{},inputs:[{name:"table",label:"table",type:"table"},{name:"x",label:"x",type:"text",optional:!0,editor:{kind:"column",of:"table"}},{name:"y",label:"height",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0}},{name:"faded",label:"faint unless",type:"text",optional:!0,editor:{kind:"column",of:"table"},hint:"a column that says no, or 0, for the rows to draw faint: a year not measured whole"},{name:"line",label:"fitted line",type:"line",optional:!0,hint:"what a trend fits through the same columns, drawn over the bars, with how much it changes beside it"},$e.pin],outputs:[],run:t=>{const e=t.table,n=Q(e,t.x,"x"),s=Q(e,t.y,"height",{numeric:!0,measured:!0,besides:[n.name]}),o=Ap(e,n,e.rows);if(o)throw new Error(`each ${n.name} comes more than once: ${o.apart?`choose one ${o.apart.name}`:`group the rows by ${n.name} first`}`);if(e.rows.length>B$)throw new Error(`${e.rows.length} rows would be ${e.rows.length} bars: group them, or keep the top ones, first`);const a=t.faded?Q(e,t.faded,"faint unless"):void 0,i=Ep(t.line,n,s,"bars"),r=e.rows.map(d=>{const m=d[n.name];return i&&typeof m=="number"&&m>=i.line.from&&m<=i.line.to?m:null}),l=r.filter(d=>d!==null).length<2,h=i&&!l&&R$(r)?i:void 0,c=P$({categories:e.rows.map(d=>Ae(d[n.name])),values:e.rows.map(d=>typeof d[s.name]=="number"?d[s.name]:null),faded:e.rows.map(d=>a?F$(d[a.name]):!1),x:n.name,y:s.name,...s.unit&&{unit:s.unit},...h&&{line:{at:r.map(d=>d===null?null:h.line.intercept+h.line.slope*d),said:h.said}}}).html,u=h?h.caption:i?l?`; ${i.fitted} stands over too few of them to be drawn`:`; ${i.fitted} is drawn only over bars in order of ${n.name}, none missing between them`:"";return{painting:$e.under({html:c,caption:`${s.name} by ${n.name}, ${e.rows.length} bars${u}`,credits:Kn(e)},t.caption),settled:{x:n.name,y:s.name}}}};function Gs(t,e){const n=Math.min(t.length,e.length);if(n<2)return{n,r:Number.NaN,slope:Number.NaN,intercept:Number.NaN};const s=c=>c.slice(0,n).reduce((u,d)=>u+d,0)/n,[o,a]=[s(t),s(e)];let[i,r,l]=[0,0,0];for(let c=0;c<n;c+=1){const[u,d]=[(t[c]??0)-o,(e[c]??0)-a];i+=u*u,r+=d*d,l+=u*d}const h=i>0?l/i:Number.NaN;return{n,r:i>0&&r>0?l/Math.sqrt(i*r):Number.NaN,slope:h,intercept:a-h*o}}function kd(t){const e=t.map((s,o)=>({value:s,at:o})).sort((s,o)=>s.value-o.value),n=new Array(t.length).fill(0);for(let s=0;s<e.length;){let o=s;for(;o+1<e.length&&e[o+1]?.value===e[s]?.value;)o+=1;for(let a=s;a<=o;a+=1)n[e[a]?.at??0]=(s+o)/2+1;s=o+1}return n}function _n(t,e,n){const s=t.rows.filter(o=>typeof o[e]=="number"&&typeof o[n]=="number");return{xs:s.map(o=>o[e]),ys:s.map(o=>o[n]),rows:s}}const Ip={name:"correlation",title:"Correlation",role:"statistic",shelf:"Statistics",summary:"How nearly two columns rise and fall together, from −1 to 1, over the rows that have both: Pearson's r, or Spearman's, of the ranks.",words:["relationship","association"],sentence:"Measure how nearly {x} and {y} go up and down together, by {of}",inputs:[{name:"table",label:"table",type:"table"},{name:"x",label:"x",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0}},{name:"y",label:"y",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0}},{name:"of",label:"of",type:"text",initial:"values",editor:{kind:"choice",choices:[{value:"values",label:"the values (Pearson)"},{value:"ranks",label:"the ranks (Spearman)"}]}}],outputs:[{name:"r",label:"r",type:"number"},{name:"n",label:"rows",type:"number"},{name:"slope",label:"slope",type:"number"},{name:"intercept",label:"intercept",type:"number"}],run:t=>{const e=t.table,n=Q(e,t.x,"x",{numeric:!0,measured:!0}),s=Q(e,t.y,"y",{numeric:!0,measured:!0,besides:[n.name]}),{xs:o,ys:a}=_n(e,n.name,s.name);if(o.length<3)throw new Error(`only ${o.length} rows have both ${n.name} and ${s.name}`);const i=Gs(o,a),r=t.of==="ranks"?Gs(kd(o),kd(a)).r:i.r;if(!Number.isFinite(r))throw new Error(`${Number.isFinite(i.slope)?s.name:n.name} never changes, so nothing can go with it`);return{outputs:{r,n:i.n,slope:i.slope,intercept:i.intercept},said:`r = ${oe(r)} over ${i.n} rows`,settled:{x:n.name,y:s.name}}}},W$={name:"dial",title:"Dial",role:"dial",shelf:"Dials",summary:"A value to turn by hand, on the board above the pictures: wire it into any input that takes a number, some words, or yes and no.",words:["control","slider","choice","setting","knob","parameter"],plain:{title:"Setting",shelf:"Settings",summary:"A value to set by hand, among the answers above the pictures: connect it to any setting that takes a number, some words, or yes and no."},inputs:[{name:"value",label:"value",type:"value",initial:0}],outputs:[{name:"value",label:"value",type:"value"}],run:({value:t})=>({outputs:{value:t}})},Gi={abs:Math.abs,sqrt:Math.sqrt,log:Math.log,log10:Math.log10,exp:Math.exp,round:Math.round,floor:Math.floor,ceil:Math.ceil,min:Math.min,max:Math.max},_i=/\s*(\d+\.?\d*(?:e[-+]?\d+)?|\.\d+|[A-Za-z_]\w*|[-+*/^(),×÷]|\S)/gy;class $d extends Error{}const H$=/^(?:[\d.]|[A-Za-z_]|[-+*/^(),×÷]$)/;function q$(t){const e=[];_i.lastIndex=0;for(let n=_i.exec(t);n;n=_i.exec(t)){const s=n[1]??"";if(!H$.test(s))throw new Error(`the formula has a ${s}, which it cannot read`);e.push(s)}return e}function z$(t){const e=q$(t),n=[];let s=0;const o=()=>e[s],a=()=>e[s++],i=()=>{let f=r();for(let p=o();p==="+"||p==="-";p=o()){a();const[g,w]=[f,r()];f=p==="+"?b=>g(b)+w(b):b=>g(b)-w(b)}return f},r=()=>{let f=l();for(let p=o();p==="*"||p==="/"||p==="×"||p==="÷";p=o()){a();const[g,w]=[f,l()];f=p==="*"||p==="×"?b=>g(b)*w(b):b=>g(b)/w(b)}return f},l=()=>{if(o()==="-"||o()==="+"){const f=a(),p=l();return f==="-"?g=>-p(g):p}return h()},h=()=>{const f=c();if(o()!=="^")return f;a();const p=l();return g=>f(g)**p(g)},c=()=>{const f=a();if(f===void 0)throw new Error("the formula ends where a value was expected");if(/^[\d.]/.test(f)){const p=Number(f);return()=>p}if(f==="("){const p=i();if(a()!==")")throw new Error("a bracket in the formula is not closed");return p}if(/^[A-Za-z_]/.test(f))return o()==="("?u(f):d(f);throw new Error(`the formula has a ${f} where a value was expected`)},u=f=>{const p=Object.hasOwn(Gi,f)?Gi[f]:void 0;if(!p)throw new Error(`there is no function ${f}: there are ${Object.keys(Gi).join(", ")}`);a();const g=[];if(o()!==")")for(g.push(i());o()===",";)a(),g.push(i());if(a()!==")")throw new Error(`${f}( is not closed`);return w=>p(...g.map(b=>b(w)))},d=f=>(n.includes(f)||n.push(f),p=>{const g=p[f];if(typeof g!="number")throw new $d;return g}),m=i();if(s<e.length)throw new Error(`the formula goes on after it should end, at ${e[s]}`);return{names:n,at:f=>{try{const p=m(f);return Number.isFinite(p)?p:null}catch(p){if(p instanceof $d)return null;throw p}}}}const G$={name:"formula",title:"Formula",role:"step",shelf:"Tables",summary:"A new column worked out of the others, row by row, with + − × ÷ ^, brackets and a few functions: tx - tn, log(lines).",words:["calculate","compute","difference","ratio","expression"],sentence:"Add a column called {name}[, worked out as {formula}][, in {unit}]",inputs:[{name:"table",label:"table",type:"table"},{name:"name",label:"new column",type:"text",initial:"result",editor:{kind:"text"}},{name:"formula",label:"is",type:"text",initial:"",editor:{kind:"text"},hint:"the names of columns, numbers, + - * / ^, brackets, and abs sqrt log log10 exp round min max"},{name:"unit",label:"unit",type:"text",optional:!0,editor:{kind:"text"}}],outputs:[{name:"table",label:"table",type:"table"}],run:t=>{const e=t.table,n=String(t.formula??"").trim();if(n==="")throw new Error("is: write a formula, as: tx - tn");const s=z$(n),o=s.names.find(l=>!e.columns.some(h=>h.name===l));if(o)throw new Error(`formula: the table has no column ${o} — it has ${e.columns.map(l=>l.name).join(", ")}`);const a=String(t.name??"result").trim()||"result",i=t.unit?String(t.unit):void 0,r=[...e.columns.filter(l=>l.name!==a),{name:a,kind:"number",...i&&{unit:i},about:n}];return{outputs:{table:{...e,columns:r,rows:e.rows.map(l=>({...l,[a]:s.at(l)}))}}}}},Cp=(t,e)=>typeof t=="number"&&typeof e=="number"?t-e:String(t??"").localeCompare(String(e??""));function ai(t,e){const n=new Map;for(const s of t){const o=e(s),a=n.get(o);a===void 0?n.set(o,[s]):a.push(s)}return n}function sn(t){const e=t.length,n=[...t].sort((r,l)=>r-l),s=e>0?t.reduce((r,l)=>r+l,0)/e:Number.NaN,o=Math.floor(e/2),a=e===0?Number.NaN:e%2===1?n[o]??Number.NaN:((n[o-1]??0)+(n[o]??0))/2,i=e>1?Math.sqrt(t.reduce((r,l)=>r+(l-s)**2,0)/(e-1)):Number.NaN;return{count:e,mean:s,median:a,deviation:i,lowest:n[0]??Number.NaN,highest:n[e-1]??Number.NaN}}const Po={mean:t=>sn(t).mean,sum:t=>t.reduce((e,n)=>e+n,0),median:t=>sn(t).median,lowest:t=>sn(t).lowest,highest:t=>sn(t).highest},_$={name:"group",title:"Group",role:"step",shelf:"Tables",summary:"One row a group of rows that share a column, with another column summed up: the mean of each year, the total of each month.",words:["pivot","sum","total","average","mean","median","count","per","aggregate"],plain:{title:"Group rows"},sentence:"Group the rows by {by}[ and {and}], with the {how}[ of {value}][, called {name}]",inputs:[{name:"table",label:"table",type:"table"},{name:"by",label:"by",type:"text",optional:!0,editor:{kind:"column",of:"table"}},{name:"and",label:"and by",type:"text",optional:!0,editor:{kind:"column",of:"table"}},{name:"value",label:"summing up",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0}},{name:"how",label:"as its",type:"text",initial:"mean",editor:{kind:"choice",choices:[...Object.keys(Po),"count"].map(t=>({value:t,label:t}))}},{name:"name",label:"call it",type:"text",optional:!0,editor:{kind:"text"},hint:"what to call the column summed up; its own name when left empty"}],outputs:[{name:"table",label:"table",type:"table"}],run:t=>{const e=t.table,n=Q(e,t.by,"by"),s=t.and?Q(e,t.and,"and by"):void 0,o=String(t.how),a=o==="count",i=a?void 0:Q(e,t.value,"summing up",{numeric:!0,measured:!0,besides:[n.name,s?.name??""]}),r=Object.hasOwn(Po,o)?Po[o]:void 0;if(!a&&!r)throw new Error(`as its: there is no ${o}: there are ${[...Object.keys(Po),"count"].join(", ")}`);const l=[n,...s?[s]:[]],h=String(t.name??"").trim()||void 0,u=[...ai(e.rows,m=>JSON.stringify(l.map(f=>m[f.name]??null))).values()].map(m=>{const f=m[0]??{},p=i?m.map(w=>w[i.name]).filter(w=>typeof w=="number"):[],g=i&&r?{[h??i.name]:p.length>0?r(p):null}:{};return{...Object.fromEntries(l.map(w=>[w.name,f[w.name]??null])),...g,rows:m.length}}).sort((m,f)=>l.reduce((p,g)=>p||Cp(m[g.name],f[g.name]),0)),d=[...l.map(m=>({...m,key:!0})),...i?[{...i,name:h??i.name,key:!1,about:`the ${o} of ${i.name}`}]:[],{name:"rows",kind:"number",key:!1}];return{outputs:{table:{...e,columns:d.map(({key:m,...f})=>m?{...f,key:m}:f),rows:u}},settled:{by:n.name,...i&&{value:i.name}}}}};function ii(t,e,n){const s=new Map;for(const o of t){const a=n(o);if(typeof a!="number")continue;const i=e(o);let r=s.get(i);r===void 0&&s.set(i,r={sum:0,count:0}),r.sum+=a,r.count+=1}return new Map([...s].map(([o,{sum:a,count:i}])=>[o,a/i]))}const U$=12,Bo=150,ft=t=>Math.round(t*10)/10;function xd(t,e,n){if(e<0&&n>0){const o=Math.round(Math.abs(t)/Math.max(-e,n)*92)+4;return`color-mix(in srgb, var(${t<0?"--bp-cold":"--bp-warm"}) ${o}%, var(--paper))`}return`color-mix(in srgb, var(--bp-heat) ${Math.round((t-e)/Math.max(1e-9,n-e)*88)+8}%, var(--paper))`}function Y$({xs:t,ys:e,values:n,x:s,y:o,unit:a}){const{width:i,height:r,pad:l}=Le,[h,c,u,d]=[l.left,l.top,i-l.right,r-l.bottom],[m,f]=[(u-h)/Math.max(1,t.length),(d-c)/Math.max(1,e.length)],p=[...n.values()],[g,w]=p.length>0?[Math.min(...p),Math.max(...p)]:[0,1],b=[...n].map(([C,N])=>{const[j,F]=C.split(":").map(Number);return L("rect",{class:"cell","data-key":`cell:${t[j]}:${e[F]}`,x:ft(h+j*m),y:ft(c+F*f),width:ft(m+.4),height:ft(f+.4),style:`fill: ${xd(N,g,w)}`},L("title",{},`${s} ${t[j]}, ${o} ${e[F]}: ${oe(N)}${a?` ${a}`:""}`))}),v=C=>Math.max(1,Math.ceil(C/U$)),k=t.flatMap((C,N)=>N%v(t.length)===0?[L("text",{class:"tick x",x:ft(h+(N+.5)*m),y:d+14,"text-anchor":"middle"},C)]:[]),x=e.flatMap((C,N)=>N%v(e.length)===0?[L("text",{class:"tick y",x:h-6,y:ft(c+(N+.5)*f+3.5),"text-anchor":"end"},C)]:[]),S=`${oe(w)}${a?` ${a}`:""}`,$=u-S.length*6.2-6,M=L("g",{class:"heat-key"},L("text",{class:"tick",x:ft($-Bo-6),y:r-8,"text-anchor":"end"},oe(g)),[0,1,2,3,4,5,6,7].map(C=>L("rect",{x:ft($-Bo+C*Bo/8),y:r-18,width:ft(Bo/8+.4),height:10,style:`fill: ${xd(g+(w-g)*(C+.5)/8,g,w)}`})),L("text",{class:"tick",x:u,y:r-8,"text-anchor":"end"},S)),I=L("g",{},L("text",{class:"axis-name x",x:h,y:r-8},s),L("text",{class:"axis-name y",transform:`translate(14 ${(c+d)/2}) rotate(-90)`,"text-anchor":"middle"},o));return oi(`${a?`${a} `:""}by ${s} and ${o}`,0,L("g",{class:"marks"},b),L("g",{class:"frame"},k,x,I),M)}function Sd(t,e){const n=[...new Set(t.rows.map(s=>s[e]??null))];return n.every(s=>typeof s=="number")?n.sort((s,o)=>s-o):n}const J$={name:"heatmap",title:"Heat map",role:"paint",shelf:"Paint",summary:"A grid, a column of cells for each value of x and a row for each of y, each as deep as a third column: the hour of the day against the month.",words:["chart","graph","picture","plot","grid"],sentence:"Draw a grid of cells, {x} across and {y} down, each as deep as {value}[, captioned {caption}]",inputs:[{name:"table",label:"table",type:"table"},{name:"x",label:"across",type:"text",optional:!0,editor:{kind:"column",of:"table"}},{name:"y",label:"down",type:"text",optional:!0,editor:{kind:"column",of:"table"}},{name:"value",label:"as deep as",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0}},$e.pin],outputs:[],run:t=>{const e=t.table,n=Q(e,t.x,"across"),s=Q(e,t.y,"down",{besides:[n.name]}),o=Q(e,t.value,"as deep as",{numeric:!0,measured:!0,besides:[n.name,s.name]}),[a,i]=[Sd(e,n.name),Sd(e,s.name)];if(a.length*i.length>6e3)throw new Error(`${a.length} by ${i.length} cells are too many to see: group the rows first`);const r=ii(e.rows,h=>`${a.indexOf(h[n.name]??null)}:${i.indexOf(h[s.name]??null)}`,h=>h[o.name]),l=Y$({xs:a.map(Ae),ys:i.map(Ae),values:r,x:n.name,y:s.name,...o.unit&&{unit:o.unit}}).html;return{painting:$e.under({html:l,caption:`${o.name} by ${n.name} and ${s.name}`,credits:Kn(e)},t.caption),settled:{x:n.name,y:s.name,value:o.name}}}},K$={name:"histogram",title:"Histogram",role:"statistic",shelf:"Statistics",summary:"How a column's values are spread: its range cut into bins with round edges, and how many values fall in each.",words:["distribution","frequency","spread"],sentence:"Count how many values of {column} fall in each of about {bins} bins",inputs:[{name:"table",label:"table",type:"table"},{name:"column",label:"column",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0}},{name:"bins",label:"about how many bins",type:"number",initial:12,editor:{kind:"number",min:2,max:60,step:1}}],outputs:[{name:"table",label:"table",type:"table"}],run:t=>{const e=t.table,n=Q(e,t.column,"column",{numeric:!0,measured:!0}),s=e.rows.map(r=>r[n.name]).filter(r=>typeof r=="number");if(s.length===0)throw new Error(`${n.name} holds no numbers to spread`);const{ticks:o}=Gn(s,{count:Math.max(2,Math.round(Number(t.bins)))}),a=o.length>1?o:[o[0]??0,(o[0]??0)+1],i=a.slice(0,-1).map((r,l)=>{const h=a[l+1]??r,c=l===a.length-2;return{from:r,to:h,count:s.filter(u=>u>=r&&(u<h||c&&u<=h)).length}});return{outputs:{table:{columns:[{name:"from",kind:"number",key:!0,...n.unit&&{unit:n.unit}},{name:"to",kind:"number",key:!0},{name:"count",kind:"number"}],rows:i,...e.credits&&{credits:e.credits}}},said:`${i.length} bins of ${s.length} values`,settled:{column:n.name}}}};function Zs(t,e,n="-"){let s=t;for(let o=2;e.has(s);o+=1)s=`${t}${n}${o}`;return s}function Np(...t){const e=new Map;for(const n of t.flatMap(s=>s.credits??[]))e.has(n.said)||e.set(n.said,n);return[...e.values()]}function V$(t,e){const n=new Map(e.columns.map(a=>[a.name,a])),s=t.columns.filter(a=>n.has(a.name)),o=s.filter(a=>a.key&&n.get(a.name)?.key);return(o.length>0?o:s).map(a=>a.name)}const jp={name:"join",title:"Join",role:"step",shelf:"Tables",summary:"Two tables side by side, a row for each pair of rows that agree on the columns joined on: the same year and month in both.",words:["combine","merge","match","lookup"],plain:{title:"Combine two tables"},sentence:"Set the rows of {left} beside those of {right} that agree with them[ on {on}]",inputs:[{name:"left",label:"left",type:"table"},{name:"right",label:"right",type:"table"},{name:"on",label:"on",type:"text",optional:!0,editor:{kind:"text"},hint:"the names of the columns to match, as: year month; the keys both have when left empty"}],outputs:[{name:"table",label:"table",type:"table"}],run:t=>{const[e,n]=[t.left,t.right],s=String(t.on??"").split(/[\s,]+/).filter(Boolean),o=s.length>0?s:V$(e,n);if(o.length===0)throw new Error("on: the two tables have no column in common to join on");for(const[u,d]of[[e,"left"],[n,"right"]]){const m=o.find(f=>!u.columns.some(p=>p.name===f));if(m)throw new Error(`on: the ${d} table has no column ${m}`)}const a=new Set(e.columns.map(u=>u.name)),i=new Map,r=[];for(const u of n.columns.filter(d=>!o.includes(d.name))){const d=Zs(u.name,a,"");a.add(d),i.set(u.name,d),r.push({...u,name:d,joined:!0})}const l=u=>JSON.stringify(o.map(d=>u[d]??null)),h=ai(n.rows,l),c=e.rows.flatMap(u=>(h.get(l(u))??[]).map(d=>({...u,...Object.fromEntries([...i].map(([m,f])=>[f,d[m]??null]))})));return{outputs:{table:{columns:[...e.columns,...r],rows:c,credits:Np(e,n)}},said:`${c.length} rows matched, of ${e.rows.length} and ${n.rows.length}`,settled:{on:o.join(" ")}}}},Lp={name:"keep",title:"Keep rows",role:"step",shelf:"Tables",summary:"Only the rows whose column is as asked: equal to a value, above or below it, between two, one of several, containing some words, holding something or nothing.",words:["filter","where","only","select","exclude","remove"],plain:{title:"Keep some rows"},sentence:"Keep the rows where {column} {is}[ {value}]",inputs:[{name:"table",label:"table",type:"table"},{name:"column",label:"column",type:"text",optional:!0,editor:{kind:"column",of:"table"}},{name:"is",label:"is",type:"text",initial:"equals",editor:{kind:"choice",choices:Object.entries(Hn).map(([t,e])=>({value:t,label:e.label}))}},{name:"value",label:"value",type:"text",initial:"",editor:{kind:"values",of:"table",column:"column",test:"is"},hint:"a number or a word; two, for between, as 2000 2020; several, for one of, as 6 7 8"}],outputs:[{name:"table",label:"table",type:"table"}],run:t=>{const e=t.table,n=Q(e,t.column,"column"),{rows:s,asked:o}=Rl(e.rows,n.name,t.is,t.value);return{outputs:{table:{...e,rows:s}},said:`${s.length} of ${e.rows.length} rows${o?"":" · choose a value"}`,settled:{column:n.name}}},refit:(t,e,n)=>{const s=n.table;return s?Uf(s,t,e,n,o=>Q(s,o,"column")):void 0}},Fo=8,Td=16,Md=6.2;function Pp(t){if(t.length<2)return{markup:L("g",{class:"legend"}),height:0};const[e,n]=[Le.pad.left,Le.width-Le.pad.right];let[s,o]=[e,0];const a=l=>{s+l>n&&s>e&&([s,o]=[e,o+1]);const h={x:s,y:Le.height+4+o*Td};return s+=l+14,h},i=t.slice(0,Fo).map((l,h)=>{const c=l.length>24?`${l.slice(0,23)}…`:l,u=a(14+c.length*Md);return L("g",{class:`entry bp-s${h%Fo}`},L("rect",{x:u.x,y:u.y,width:10,height:10,rx:2}),L("text",{x:u.x+14,y:u.y+9},c))}),r=t.length>Fo?[`+${t.length-Fo} more`].map(l=>L("text",{class:"more",...(h=>({x:h.x,y:h.y+9}))(a(l.length*Md))},l)):[];return{markup:L("g",{class:"legend"},i,r),height:(o+1)*Td+6}}const X$=60,Ro=t=>Math.round(t*10)/10;function Z$({series:t,x:e,y:n,unit:s,line:o}){const a=[...t.flatMap(u=>u.points),...o?[o.from,o.to]:[]],i=nh({label:e,scale:Gn(a.map(([u])=>u))},{label:s?`${n} (${s})`:n,scale:Gn(a.map(([,u])=>u),{room:o?Le.said.room:0})}),r=t.map((u,d)=>{const m=u.points.slice(1).map(([w],b)=>w-(u.points[b]?.[0]??w)),f=m.length>0?[...m].sort((w,b)=>w-b)[Math.floor(m.length/2)]??0:0,p=u.points.map(([w,b],v)=>`${v>0&&w-(u.points[v-1]?.[0]??w)>f*1.5||v===0?"M":"L"}${Ro(i.x(w))} ${Ro(i.y(b))}`).join(" "),g=u.points.length<=X$?u.points.map(([w,b])=>L("circle",{class:"dot",cx:Ro(i.x(w)),cy:Ro(i.y(b)),r:2.4},L("title",{},`${u.name?`${u.name}, `:""}${oe(w)}: ${oe(b)}${s?` ${s}`:""}`))):[];return L("g",{class:`series bp-s${d%8}`,"data-key":`line:${u.name}`},L("path",{class:"line",d:p}),g)}),l=Pp(t.map(u=>u.name)),h=t.flatMap(u=>u.points.map(([d,m])=>({left:i.x(d),right:i.x(d),top:i.y(m)}))),c=o?Mp([o.from,o.to].map(([u,d])=>[i.x(u),i.y(d)]),o.said,h):null;return oi(`${n} by ${e}${t.length>1?`, ${t.length} lines`:""}${o?", with a straight line":""}`,l.height,i.grid,L("g",{class:"marks"},r),...c?[c]:[],l.markup)}function Bp(t,e){const n=[...new Set(e)],{order:s}=t;if(!s)return n;const o=a=>s.includes(a)?s.indexOf(a):s.length;return n.map((a,i)=>({name:a,first:i})).sort((a,i)=>o(a.name)-o(i.name)||a.first-i.first).map(({name:a})=>a)}const Q$={name:"lines",title:"Lines",role:"paint",shelf:"Paint",summary:"A line of one column along another — and of a second, given one — or a line for each value of a third: NO2 by year, a line a station.",words:["chart","graph","picture","plot"],plain:{title:"Line chart"},sentence:"Draw a line of {y} along {x}[, and another of {and}][, one for each {split}][, with the fitted line from {line}][, captioned {caption}]",oneSeries:{unless:"split"},inputs:[{name:"table",label:"table",type:"table"},{name:"x",label:"along",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0}},{name:"y",label:"of",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0}},{name:"and",label:"and of",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0}},{name:"split",label:"a line for each",type:"text",optional:!0,editor:{kind:"column",of:"table"}},{name:"line",label:"fitted line",type:"line",optional:!0,hint:"what a trend fits through the same columns, drawn over the lines, with how much it changes beside it"},$e.pin],outputs:[],run:t=>{const e=t.table,n=Q(e,t.x,"along",{numeric:!0}),s=Q(e,t.y,"of",{numeric:!0,measured:!0,besides:[n.name]}),o=t.split?Q(e,t.split,"a line for each"):void 0,a=t.and&&!o?Q(e,t.and,"and of",{numeric:!0}):void 0,i=o?void 0:Ap(e,n,_n(e,n.name,s.name).rows);if(i)throw new Error(`each ${n.name} comes more than once: ${i.apart?`choose one ${i.apart.name}, or a line for each ${i.apart.name}`:`group the rows by ${n.name} first`}`);const r=(m,f,p)=>{const{xs:g,ys:w}=_n({...e,rows:f},n.name,p);return{name:m,points:g.map((b,v)=>[b,w[v]??0]).sort((b,v)=>b[0]-v[0])}},l=o?Bp(o,e.rows.map(m=>Ae(m[o.name]))).map(m=>r(m,e.rows.filter(f=>Ae(f[o.name])===m),s.name)):[r(s.name,e.rows,s.name),...a?[r(a.name,e.rows,a.name)]:[]],h=Ep(t.line,n,s,"lines"),c=h&&{from:[h.line.from,h.line.intercept+h.line.slope*h.line.from],to:[h.line.to,h.line.intercept+h.line.slope*h.line.to],said:h.said},u=Z$({series:l,x:n.name,y:a?s.unit??"":s.name,...s.unit&&!a&&{unit:s.unit},...c&&{line:c}}).html,d=`${s.name}${a?` and ${a.name}`:""} along ${n.name}${o?`, a line for each ${o.name}`:""}${h?.caption??""}`;return{painting:$e.under({html:u,caption:d,credits:Kn(e)},t.caption),settled:{x:n.name,y:s.name}}}},e1={name:"note",title:"Note",role:"note",shelf:"Notes",summary:"Words on the canvas, and on the board among the pictures, for whoever reads the blueprint next; a picture's own go in its caption, the last of its inputs.",words:["comment","annotation","label","text","explain"],plain:{summary:"Words in the drawing, and among the answers, for whoever reads the blueprint next; a picture's own go in its caption, the last of its settings."},inputs:[{name:"text",label:"",type:"text",initial:"",editor:{kind:"text",lines:4},dial:!1}],outputs:[],run:t=>{const e=String(t.text??"").trim();return e===""?{said:""}:{said:"",painting:{html:"",words:e}}}};function t1({figure:t,unit:e,way:n,about:s}){return L("div",{class:"bp-readout"},L("span",{class:"value"},t),e?L("span",{class:"unit"},` ${e}`):null,n?L("p",{class:"way"},n):null,s?L("p",{class:"about"},s):null)}function n1(t,e){return`${t>0?"more":t<0?"less":"the same"} ${e.over}`}const s1={name:"readout",title:"Number",role:"paint",shelf:"Paint",summary:"One number on the board, large: a correlation, a trend, a count.",words:["figure","answer","result"],plain:{summary:"One number among the answers, large: a correlation, a trend, a count."},sentence:"Show {value}[ {unit}][, {about}][, captioned {caption}]",shows:"value",inputs:[{name:"value",label:"value",type:"number"},{name:"unit",label:"unit",type:"text",optional:!0,editor:{kind:"text"}},{name:"about",label:"what it is",type:"text",optional:!0,editor:{kind:"text"},hint:"what the number is, said small under it, as part of it; words of your own about it go in its caption"},$e.pin],outputs:[],run:(t,{changeOf:e})=>{const n=Number(t.value),s=e?.("value"),o=oe(n,{signed:s!==void 0}),a=[t.unit?String(t.unit):"",s?.per??""].filter(Boolean).join(" ")||void 0,i=s&&n1(n,s),r=t.about?String(t.about):void 0;return{painting:$e.under({html:t1({figure:o,unit:a,way:i,about:r}).html,figure:{said:o,...a&&{unit:a}}},t.caption),said:[a?`${o} ${a}`:o,i].filter(Boolean).join(", ")}}},Mn=t=>Math.round(t*10)/10;function Fp({points:t,groups:e=[],x:n,y:s,fit:o}){const a=nh({label:n,scale:Gn(t.map(c=>c.x))},{label:s,scale:Gn(t.map(c=>c.y))}),i=t.map(c=>L("circle",{class:`dot bp-s${(c.group??0)%8}`,"data-key":`dot:${c.key}`,cx:Mn(a.x(c.x)),cy:Mn(a.y(c.y)),r:3.2},L("title",{},`${c.label??c.key}: ${oe(c.x)}, ${oe(c.y)}`))),r=t.map(c=>c.x),l=o&&Number.isFinite(o.slope)&&t.length>1?L("line",{class:"fit","data-key":"fit",x1:Mn(a.x(Math.min(...r))),y1:Mn(a.y(o.intercept+o.slope*Math.min(...r))),x2:Mn(a.x(Math.max(...r))),y2:Mn(a.y(o.intercept+o.slope*Math.max(...r)))}):null,h=Pp(e);return oi(`${s} against ${n}, ${t.length} points`,h.height,a.grid,L("g",{class:"marks"},i),l??L("g",{}),h.markup)}const o1=5e3,Rp={name:"scatter",title:"Scatter",role:"paint",shelf:"Paint",summary:"Two columns against each other, a dot a row, with the line fitted through them: what goes with what.",words:["chart","graph","picture","plot","dots"],plain:{title:"Scatter chart"},sentence:"Draw a dot for each row, {y} against {x}[, coloured by {colour}][, named by {label}][, with the {fit}][, captioned {caption}]",inputs:[{name:"table",label:"table",type:"table"},{name:"x",label:"x",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0}},{name:"y",label:"y",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0}},{name:"colour",label:"coloured by",type:"text",optional:!0,editor:{kind:"column",of:"table"}},{name:"label",label:"named by",type:"text",optional:!0,editor:{kind:"column",of:"table"}},{name:"fit",label:"fitted line",type:"flag",initial:!0,editor:{kind:"flag"}},$e.pin],outputs:[],run:t=>{const e=t.table,n=Q(e,t.x,"x",{numeric:!0,measured:!0}),s=Q(e,t.y,"y",{numeric:!0,measured:!0,besides:[n.name]}),o=t.colour?Q(e,t.colour,"coloured by"):void 0,a=t.label?Q(e,t.label,"named by"):void 0,{xs:i,ys:r,rows:l}=_n(e,n.name,s.name);if(l.length>o1)throw new Error(`${l.length} dots are too many to see: keep some rows first`);const h=o?Bp(o,l.map(p=>Ae(p[o.name]))):[],c=l.map((p,g)=>({x:i[g]??0,y:r[g]??0,key:a?Ae(p[a.name]):String(g),...a&&{label:Ae(p[a.name])},...o&&{group:h.indexOf(Ae(p[o.name]))}})),u=Gs(i,r),d=t.fit===!0&&Number.isFinite(u.slope),m=Fp({points:c,groups:h,x:`${n.name}${n.unit?` (${n.unit})`:""}`,y:`${s.name}${s.unit?` (${s.unit})`:""}`,...d&&{fit:u}}).html,f=`${s.name} against ${n.name}, ${c.length} rows${Number.isFinite(u.r)?`, r = ${oe(u.r)}`:""}`;return{painting:$e.under({html:m,caption:f,credits:Kn(e)},t.caption),settled:{x:n.name,y:s.name}}}},ll={name:"season",title:"Take the season out",role:"step",shelf:"Tables",summary:"Each value less the mean of its month, so what is left is how unusual it was for the time of year.",words:["usual","seasonal","anomaly","normal"],sentence:"Take from each value[ of {column}] the mean of its {by}",inputs:[{name:"table",label:"table",type:"table"},{name:"column",label:"column",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0},hint:"left empty, every column of what was measured"},{name:"by",label:"by",type:"text",initial:"month",editor:{kind:"column",of:"table"}}],outputs:[{name:"table",label:"table",type:"table"}],run:t=>{const e=t.table,n=Q(e,t.by,"by"),s=t.column?[Q(e,t.column,"column",{numeric:!0})]:e.columns.filter(l=>l.kind==="number"&&!l.key&&l.name!==n.name),o=new Set(s.map(l=>l.name)),a=new Map(s.map(l=>[l.name,ii(e.rows,h=>h[n.name],h=>h[l.name])])),i=e.rows.map(l=>({...l,...Object.fromEntries([...o].map(h=>{const c=l[h],u=a.get(h)?.get(l[n.name]);return[h,typeof c=="number"&&u!==void 0?Math.round((c-u)*1e9)/1e9:null]}))})),r=e.columns.map(l=>o.has(l.name)?{...l,about:`${l.name} less its ${n.name}'s mean`}:l);return{outputs:{table:{...e,columns:r,rows:i}},settled:{by:n.name}}}};function Dp(t,e){const n=t.rows.slice(0,Math.max(0,e)),s=L("tr",{},t.columns.map(i=>L("th",{class:i.kind==="number"?"number":void 0},i.name,i.unit?L("span",{class:"unit"},` ${i.unit}`):null))),o=n.map(i=>L("tr",{},t.columns.map(r=>{const l=i[r.name];return L("td",{class:r.kind==="number"?"number":void 0},l==null?"":typeof l=="number"?oe(l):l)}))),a=t.rows.length-n.length;return L("div",{class:"bp-table"},L("table",{},L("thead",{},s),L("tbody",{},o)),a>0?L("p",{class:"more"},`and ${a} ${a===1?"row":"rows"} more`):null)}const a1={name:"show-table",title:"Table",role:"paint",shelf:"Paint",summary:"A table on the board, as a table: its first rows, every column.",words:["view","list"],plain:{summary:"A table among the answers, as a table: its first rows, every column."},sentence:"Show the first {rows} rows of the table[, captioned {caption}]",shows:"table",inputs:[{name:"table",label:"table",type:"table"},{name:"rows",label:"rows shown",type:"number",initial:12,editor:{kind:"number",min:1,max:200,step:1}},$e.pin],outputs:[],run:t=>{const e=t.table,n=Math.max(1,Math.round(Number(t.rows)));return{painting:$e.under({html:Dp(e,n).html,caption:`${e.rows.length} rows of ${e.columns.map(s=>s.name).join(", ")}`,credits:Kn(e)},t.caption)}}};function Ad(t,e){return t==null?e==null?0:1:e==null?-1:typeof t=="number"&&typeof e=="number"?t-e:String(t).localeCompare(String(e))}const i1={name:"sort",title:"Sort",role:"step",shelf:"Tables",summary:"The rows in the order of a column, rising or falling.",words:["order","arrange","ascending","descending"],sentence:"Sort the rows by {by}, {order}",inputs:[{name:"table",label:"table",type:"table"},{name:"by",label:"by",type:"text",optional:!0,editor:{kind:"column",of:"table"}},{name:"order",label:"order",type:"text",initial:"rising",editor:{kind:"choice",choices:[{value:"rising",label:"rising"},{value:"falling",label:"falling"}]}}],outputs:[{name:"table",label:"table",type:"table"}],run:t=>{const e=t.table,n=Q(e,t.by,"by"),s=t.order==="falling"?-1:1,o=[...e.rows].sort((a,i)=>{const[r,l]=[a[n.name],i[n.name]];return r==null||l===null||l===void 0?Ad(r,l):s*Ad(r,l)});return{outputs:{table:{...e,rows:o}},settled:{by:n.name}}}},r1={name:"stack",title:"Stack",role:"step",shelf:"Tables",summary:"The rows of one table under the other's, with a column, from, that says which each came from.",words:["append","union","concatenate"],sentence:"Put the rows of {b} under those of {a}, with a column, from, that says {a-name} or {b-name}",inputs:[{name:"a",label:"first",type:"table"},{name:"b",label:"second",type:"table"},{name:"a-name",label:"first is",type:"text",initial:"first"},{name:"b-name",label:"second is",type:"text",initial:"second"}],outputs:[{name:"table",label:"table",type:"table"}],run:t=>{const[e,n]=[t.a,t.b],s=[{name:"from",kind:"text",key:!0}];for(const a of[...e.columns,...n.columns])s.some(i=>i.name===a.name)||s.push(a);const o=(a,i)=>a.rows.map(r=>Object.fromEntries(s.map(l=>[l.name,l.name==="from"?i:r[l.name]??null])));return{outputs:{table:{columns:s,rows:[...o(e,String(t["a-name"])),...o(n,String(t["b-name"]))],credits:Np(e,n)}}}}},Od=[["mean","mean"],["median","median"],["lowest","lowest"],["highest","highest"],["deviation","deviation"],["count","count"]],l1={name:"summary",title:"Sum up",role:"statistic",shelf:"Statistics",summary:"A column in a few figures: the mean, the median, the lowest and highest, the standard deviation, and how many.",words:["average","mean","median","minimum","maximum","statistics"],sentence:"Sum up {column} in a few figures: its mean, median, lowest and highest, how far it spreads, and how many",inputs:[{name:"table",label:"table",type:"table"},{name:"column",label:"column",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0}}],outputs:[...Od.map(([t,e])=>({name:t,label:e,type:"number"})),{name:"table",label:"as a table",type:"table"}],run:t=>{const e=t.table,n=Q(e,t.column,"column",{numeric:!0,measured:!0}),s=sn(e.rows.map(a=>a[n.name]).filter(a=>typeof a=="number")),o={columns:[{name:"figure",kind:"text",key:!0},{name:n.name,kind:"number",...n.unit&&{unit:n.unit}}],rows:Od.map(([a])=>({figure:a,[n.name]:Number.isFinite(s[a])?s[a]:null})),...e.credits&&{credits:e.credits}};return{outputs:{...s,table:o},said:`mean ${oe(s.mean)}${n.unit?` ${n.unit}`:""} of ${s.count}`,settled:{column:n.name}}}},h1={name:"top",title:"Top rows",role:"step",shelf:"Tables",summary:"The rows with the most of a column, or the least, as many as asked: of the whole table, or of each group of rows that share a column.",words:["most","largest","highest","biggest","best","rank","least","lowest","smallest"],sentence:"Keep the rows with the {end} {by}, {count} of them[ in each {per}]",inputs:[{name:"table",label:"table",type:"table"},{name:"by",label:"by",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0}},{name:"count",label:"how many",type:"number",initial:10,editor:{kind:"number",min:1,max:100,step:1}},{name:"end",label:"with the",type:"text",initial:"highest",editor:{kind:"choice",choices:[{value:"highest",label:"most"},{value:"lowest",label:"least"}]}},{name:"per",label:"in each",type:"text",optional:!0,editor:{kind:"column",of:"table"},hint:"as many from each group of rows that share this column, a group after another; from the whole table when left empty"}],outputs:[{name:"table",label:"table",type:"table"}],run:t=>{const e=t.table,n=Q(e,t.by,"by",{numeric:!0,measured:!0}),s=t.per?Q(e,t.per,"in each"):void 0,o=t.end==="lowest"?1:-1,a=Math.max(0,Math.round(Number(t.count))),r=[...ai(e.rows.filter(l=>typeof l[n.name]=="number"),l=>s&&l[s.name]).entries()].sort(([l],[h])=>Cp(l,h)).flatMap(([,l])=>[...l].sort((h,c)=>o*(Number(h[n.name])-Number(c[n.name]))).slice(0,a));return{outputs:{table:{...e,rows:r}},settled:{by:n.name}}}},c1={name:"trend",title:"Trend",role:"statistic",shelf:"Statistics",summary:"Which way a column goes along another, most often the years: the slope of the line fitted through it, a step and ten steps of x.",words:["slope","change","rise","regression","decade"],plain:{title:"Straight-line trend"},sentence:"Fit a straight line through {y} along {x}",inputs:[{name:"table",label:"table",type:"table"},{name:"x",label:"along",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0}},{name:"y",label:"of",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0}}],outputs:[{name:"per-ten",label:"for each ten",type:"number"},{name:"slope",label:"for each one",type:"number"},{name:"change",label:"over it all",type:"number"},{name:"line",label:"fitted line",type:"line",hint:"the line itself, to be drawn over bars or lines of the same columns"}],run:t=>{const e=t.table,n=Q(e,t.x??(e.columns.some(c=>c.name==="year")?"year":void 0),"along",{numeric:!0}),s=Q(e,t.y,"of",{numeric:!0,measured:!0,besides:[n.name]}),{xs:o,ys:a}=_n(e,n.name,s.name),i=Gs(o,a);if(!Number.isFinite(i.slope)){const[c]=new Set(o);throw new Error(`a trend needs ${s.name} for at least two different ${n.name}s, and has ${c===void 0?"none":`only ${oe(c)}`}`)}const[r,l]=[Math.min(...o),Math.max(...o)],h={x:n.name,y:s.name,...s.unit&&{unit:s.unit},slope:i.slope,intercept:i.intercept,from:r,to:l};return{outputs:{"per-ten":i.slope*10,slope:i.slope,change:i.slope*(l-r),line:h},said:sh(h),changes:Op(n.name,r,l),settled:{x:n.name,y:s.name}}}},d1=t=>t.includes("	")?"	":t.includes(";")?";":",",Ed=(t,e)=>t.split(e).flatMap(n=>n.split("	")).map(n=>n.trim()),Id=(t,e)=>`${t} ${e}${t===1?"":"s"}`;function Qs(t){let e=t.length;for(;e>0&&t[e-1]==="";)e-=1;return t.slice(0,e)}function u1(t){const e=t.replace(/\s+/g," ").trim();return e.length>40?`${e.slice(0,40).trimEnd()}…`:e}const Cd=t=>Qs(t).map(e=>e.toLowerCase().replace(/\s+/g," ")).join("	");function m1(t,e){return t.slice(0,Math.max(Qs(t).length,Math.min(t.length,e))).map((n,s)=>n||`column${s+1}`)}const Wp=(t,e)=>t.length>=e.length&&Qs(t).length<=e.length;function f1(t,e,n){const s=t.filter(({values:o})=>Wp(o,e)&&n(o[0]??""));return e.map((o,a)=>{const i=s.map(({values:r})=>r[a]??"").filter(r=>r!=="");return i.length>0&&i.every(n)})}function p1(t,e,n,s){const o=f1(t,n,s),a=r=>r!==""&&!s(r),i=r=>{if(!Wp(r,n))return`${Id(Qs(r).length,"value")}, where the first line has ${Id(n.length,"name")}`;if(Cd(r)===Cd(e))return"the first line's names again";const l=r.filter((h,c)=>c>0&&o[c]);if(!s(r[0]??"")&&l.length>0&&l.every(a))return"a line of names, among rows of numbers"};for(const{line:r,number:l,values:h}of t){const c=i(h);if(c)throw new Error(`line ${l} does not read: ${u1(r)} (${c})`)}return t.map(({values:r})=>r)}const g1=t=>typeof t=="number"&&Number.isInteger(t)&&t>=1e3&&t<=2999,w1=new Set(["year","years","yr","any","anys","año","años","ano","anos","année","années","annee","annees","jahr","jahre","anno","anni"]);function y1(t,e){const n=o=>e.length>0&&e.every(a=>g1(a[o]??null)),s=t.findIndex(o=>w1.has(o.toLowerCase())&&n(o));return s>=0?s:t[0]!==void 0&&n(t[0])?0:-1}const b1={name:"your-data",title:"Your numbers",role:"source",shelf:"Tables",summary:"A table you paste as text, a first line of names, then a line a row: your own numbers, beside the site's.",words:["paste","import","csv","spreadsheet","data"],sentence:"Take your own table, pasted as text: {text}",inputs:[{name:"text",label:"",type:"text",initial:`year, value
2024, 1
2025, 2`,editor:{kind:"text",lines:5,pasted:!0}}],outputs:[{name:"table",label:"table",type:"table"}],run:t=>{const[e,...n]=String(t.text??"").split(/\r?\n/).map((p,g)=>({line:p,number:g+1})).filter(({line:p})=>p.trim()!==""),s=d1(e?.line??""),o=s!==",",a=p=>Number(o?p.replace(",","."):p),i=p=>p!==""&&Number.isFinite(a(p)),r=n.map(({line:p,number:g})=>({line:p,number:g,values:Ed(p,s)})),l=Ed(e?.line??"",s),h=m1(l,r.reduce((p,g)=>Math.max(p,Qs(g.values).length),0));if(h.length===0)throw new Error("paste a table: a first line of names, then a line a row");const c=p1(r,l,h,i),u=h.map((p,g)=>c.every(w=>(w[g]??"")===""||i(w[g]??""))),d=c.map(p=>Object.fromEntries(h.map((g,w)=>[g,(p[w]??"")===""?null:u[w]?a(p[w]??""):p[w]??""]))),m=y1(h,d);return{outputs:{table:{columns:h.map((p,g)=>({name:p,kind:u[g]?"number":"text",...g===m&&{key:!0}})),rows:d,credits:[{said:"Your own numbers."}]}}}}},Hp=[b1,Lp,i1,h1,_$,jp,r1,G$,ll,l1,Ip,c1,K$,D$,Q$,Rp,J$,a1,s1,W$,e1];function Ft(t,e,n){return e===n||t.types.get(e)?.becomes?.[n]!==void 0}const fa=t=>t.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);function v1(t){return t.length<=3||!t.endsWith("s")?[t]:[t,t.slice(0,-1),...t.endsWith("es")?[t.slice(0,-2)]:[],...t.endsWith("ies")?[`${t.slice(0,-3)}y`]:[]]}function k1(t){const e=[...fa(t.title),...fa(t.name),...t.words??[]],n=`${e.join(" ")} ${t.shelf} ${t.summary}`.toLowerCase();return{names:e,line:n,said:fa(n)}}function $1({names:t,line:e,said:n},s){const o=v1(s);if(o.some(a=>t.includes(a)))return 2;if(t.some(a=>a.startsWith(s)))return 1;if(e.includes(s)||o.some(a=>n.includes(a)))return 0}function x1(t,e,n){if(!n)return{kind:e};if(n.side==="output"&&e.role==="dial")return;const s=n.side==="output"?e.inputs.find(o=>Ft(t,n.type,o.type)):e.outputs.find(o=>Ft(t,o.type,n.type));return s&&{kind:e,pin:s.name}}function S1(t,e,n){const s=fa(e);return[...t.kinds.values()].flatMap(o=>{const a=k1(o),i=s.map(l=>$1(a,l)),r=i.every(l=>l!==void 0)?x1(t,o,n):void 0;return r?[{offer:r,weight:i.reduce((l,h)=>l+(h??0),0)}]:[]}).sort((o,a)=>a.weight-o.weight).map(({offer:o})=>o)}const Nd=4;function T1(t,e){const n=new Set(Hp.map(o=>e.kinds.get(o.name)?.shelf??o.shelf)),s=[...new Set(t.map(o=>o.kind.shelf))];return[...s.filter(o=>!n.has(o)),...s.filter(o=>n.has(o))]}function M1(t,e,n){const{kind:s}=t,o=(l,h)=>y("span",{class:"wb-menu-pin"},y("span",{class:"wb-dot",style:`--pin: var(${e.types.get(h)?.colour??"--dim"})`,"aria-hidden":"true"}),l),a=l=>l.flatMap((h,c)=>[...c>0?[", "]:[],o(h.label||h.name,h.type)]),i=s.outputs.length>0?["gives ",...a(s.outputs)]:s.role==="paint"?[n.menu.paints]:[],r=s.role==="dial"?[n.menu.turned]:s.inputs.length>0?["takes ",...a(s.inputs)]:["takes nothing"];return y("p",{class:"wb-menu-pins"},...r,...i.length>0?[" · ",...i]:[])}function A1(t,e){const n=s=>s.hint??(s.optional&&typeof s.editor=="object"&&s.editor.kind==="column"?"chosen for you when left empty":void 0);return y("ul",{class:"wb-menu-inputs"},...t.kind.inputs.map(s=>y("li",{},y("span",{class:"wb-dot",style:`--pin: var(${e.types.get(s.type)?.colour??"--dim"})`,"aria-hidden":"true"}),s.label||s.name,n(s)?` — ${n(s)}`:"")))}function qp(t,e,n,s,o,a,i=()=>[],r=lt,l=()=>{}){const h=y("input",{type:"search",placeholder:s?`What could ${e.types.get(s.type)?.label??s.type} ${s.side==="output"?"go into":"come from"}?`:r.menu.search,"aria-label":r.menu.searchLabel,spellcheck:"false"}),c=y("ul",{role:"listbox","aria-label":r.menu.listLabel}),u=y("div",{class:"wb-menu-about"}),d=n.height===void 0?"":` max-height: ${Math.round(n.height)}px;`,m=y("div",{class:n.side?"wb-menu side":"wb-menu",role:"dialog","aria-label":r.menu.label,tabindex:-1,style:`left: ${Math.round(n.left)}px; top: ${Math.round(n.top)}px;${d}`},h,c,u);let f=[],p=0,g=!1;const w=rt(t.ownerDocument),b=M=>{p=Math.max(0,Math.min(f.length-1,M));for(const j of c.querySelectorAll("[role=option]"))j.setAttribute("aria-selected",String(Number(j.dataset.at)===p));const I=f[p],C=I?i(I.kind):[],N=I&&n.side?[A1(I,e),...C.length>0?[y("p",{class:"wb-menu-seen"},`In the examples: ${C.join(", ")}.`)]:[]]:[];u.replaceChildren(...I?[y("p",{},I.kind.summary),M1(I,e,r),...N]:[y("p",{},"Nothing fits. Try other words.")]),c.querySelector(`[data-at="${p}"]`)?.scrollIntoView?.({block:"nearest"})},v=()=>{const M=S1(e,h.value,s),I=h.value.trim();f=I?M:T1(M,e).flatMap(j=>M.filter(F=>F.kind.shelf===j));const C=[];let N="";f.forEach((j,F)=>{!I&&j.kind.shelf!==N&&(N=j.kind.shelf,C.push(y("li",{class:"wb-shelf",role:"presentation"},N))),C.push(y("li",{role:"option","data-at":F,"data-kind":j.kind.name,class:`wb-role-${j.kind.role}`},y("span",{class:"wb-glyph","aria-hidden":"true"}),y("span",{class:"wb-offer"},j.kind.title)))}),c.replaceChildren(...C),b(0),I&&f.length===0&&!g&&l(),g=I!==""&&f.length===0},k=M=>{w(m),m.remove(),t.ownerDocument.removeEventListener("pointerdown",S,!0),a(M)},x=M=>{const I=f[M];I&&(k(),o(I))},S=M=>{m.contains(M.target)||k(M)};h.addEventListener("input",v),m.addEventListener("keydown",M=>{if(M.stopPropagation(),M.key==="ArrowDown")b(p+1);else if(M.key==="ArrowUp")b(p-1);else if(M.key==="Enter")x(p);else if(M.key==="Escape")k();else return M.key==="Tab"?k():M.target!==h&&M.key.length===1&&!M.ctrlKey&&!M.metaKey&&!M.altKey?h.focus():void 0;M.preventDefault()},!0),m.addEventListener("mousedown",M=>{M.target!==h&&M.preventDefault()}),c.addEventListener("pointermove",M=>{const I=M.target.closest("[role=option]");I&&Number(I.dataset.at)!==p&&b(Number(I.dataset.at))}),m.addEventListener("wheel",M=>M.stopPropagation()),c.addEventListener("click",M=>{const I=M.target.closest("[role=option]");I&&x(Number(I.dataset.at))}),t.append(m);const $=Math.round(n.left)+m.offsetWidth-(t.clientWidth-Nd);return t.clientWidth>0&&$>0&&(m.style.left=`${Math.max(Nd,Math.round(n.left)-$)}px`),v(),t.ownerDocument.defaultView?.matchMedia?.("(pointer: coarse)").matches?m.focus():h.focus(),t.ownerDocument.addEventListener("pointerdown",S,!0),()=>k()}function zp(t){return typeof t.editor=="object"&&(t.editor.kind==="column"||t.editor.kind==="text")}function oh(t){const e=new Set(t.flatMap(n=>n.id===void 0?[]:[n.id]));return t.map(n=>{if(n.id!==void 0)return n.id;const s=Zs(n.kind,e);return e.add(s),s})}const O1=/^[A-Za-z_][\w-]*$/,E1=/^[a-z][a-z0-9-]*$/,I1=/^([a-z][a-z0-9-]*):(.*)$/,C1=/^([A-Za-z_][\w-]*?)(?:\.([a-z][a-z0-9-]*))?$/,N1={n:`
`,'"':'"',"\\":"\\"},j1="a line names a kind of node, as in: heat = weather-months station: D5";function L1(t){const e=[];let n=0;for(;n<t.length;){const s=t[n]??"";if(/\s/.test(s))n+=1;else{if(s==="#")break;if(s==='"'){let o="";for(n+=1;t[n]!=='"';n+=1){if(n>=t.length)return"a quote is not closed";t[n]==="\\"?(n+=1,o+=N1[t[n]??""]??t[n]??""):o+=t[n]}n+=1,e.push({text:o,quoted:!0})}else{const o=n;for(;n<t.length&&!/\s/.test(t[n]??"")&&t[n]!=='"';)n+=1;e.push({text:t.slice(o,n),quoted:!1})}}}return e}function P1({text:t,quoted:e}){const n=e?null:C1.exec(t);return n?.[1]?{text:t,names:{node:n[1],...n[2]!==void 0&&{output:n[2]}}}:{text:t}}function B1(t,e){const n=t[1]?.text==="="&&!t[1].quoted,s=n?t[0]:void 0;if(s&&(s.quoted||!O1.test(s.text)))return`${s.text} cannot name a node: a name is letters, digits and dashes`;const o=t[n?2:0];if(!o||o.quoted||!E1.test(o.text))return j1;let a=n?3:1;const i=t[a]?.quoted?t[a]?.text:void 0;i!==void 0&&(a+=1);const r=[];let l;for(;a<t.length;){const h=t[a];if(!h.quoted&&h.text==="@"){const[m,f]=[Number(t[a+1]?.text),Number(t[a+2]?.text)];if(!Number.isFinite(m)||!Number.isFinite(f)||a+3!==t.length)return"@ ends a line with where the node stands: @ 40 120";l={x:m,y:f};break}const c=h.quoted?null:I1.exec(h.text);if(!c)return`${h.text} is not an input and its value, as in: station: D5`;const u=c[2]??"",d=u!==""?{text:u,quoted:!1}:t[a+1];if(!d)return`${c[1]}: has no value`;r.push({name:c[1]??"",value:P1(d)}),a+=u!==""?1:2}return{line:e,...s&&{id:s.text},kind:o.text,...i!==void 0&&{title:i},args:r,...l&&{at:l}}}function F1(t){const e=[],n=[],s=new Map,o=[];t.split(/\r?\n/).forEach((i,r)=>{const l=r+1,h=L1(i);if(Array.isArray(h)&&h.length===0)return;const c=typeof h=="string"?h:B1(h,l);typeof c=="string"?n.push({line:l,message:c}):c.id!==void 0&&s.has(c.id)?o.push({line:l,id:c.id,kind:c.kind}):(c.id!==void 0&&s.set(c.id,l),e.push(c))});const a=new Set(oh(e));for(const{line:i,id:r,kind:l}of o)n.push({line:i,message:`${r} is the name of line ${s.get(r)} already: give this one another name, as in: ${Zs(r,a)} = ${l}`});return{statements:e,problems:n}}function R1({names:t},e,n,s,o){if(t===void 0||t.node===e.node||!s.has(t.node)||n!==void 0&&zp(n)&&t.output===void 0)return;const a=s.get(t.node),i=t.output??a?.outputs[0]?.name??"value",r=a?.outputs.find(l=>l.name===i)?.type;return n===void 0||r===void 0||Ft(o,r,n.type)?{from:{node:t.node,pin:i},to:e}:void 0}function D1(t,e,n){return t.type==="number"?Number.isFinite(Number(e))&&e.trim()!==""?Number(e):{problem:`${t.name} takes a number, not ${e}`}:t.type==="flag"?Vn(e)??{problem:`${t.name} takes yes or no, not ${e}`}:t.type==="text"?e:{problem:`${t.name} takes ${n}, wired from a node: ${e} names none`}}function W1(t,e){if(t==="text")return e;if(t==="flag")return Vn(e)===!0;const n=Number(e);return t==="number"||Number.isFinite(n)&&e.trim()!==""?n:e}function Un(t,e){const n=F1(t),{statements:s}=n,o=[...n.problems],a=oh(s),i=new Map(s.map((d,m)=>[a[m],e.kinds.get(d.kind)])),r=[],l=[],h=s.map((d,m)=>{const f=a[m],p=i.get(f),g={};for(const{name:w,value:b}of d.args){const v=p?.inputs.find(x=>x.name===w);if(p&&!v){o.push({line:d.line,message:`${d.kind} takes no ${w}`});continue}const k=R1(b,{node:f,pin:w},v,i,e);if(k)r.push(k);else if(!v)g[w]=b.text;else if(v.type==="value")l.push({node:f,values:g,pin:w,text:b.text});else{const x=D1(v,b.text,e.types.get(v.type)?.label??v.type);typeof x=="object"?o.push({line:d.line,message:x.problem}):g[w]=x}}return{id:f,kind:d.kind,x:d.at?.x??0,y:d.at?.y??0,...d.title!==void 0&&{title:d.title},values:g}});for(const{node:d,values:m,pin:f,text:p}of l){const g=r.find(b=>b.from.node===d),w=g&&i.get(g.to.node)?.inputs.find(b=>b.name===g.to.pin)?.type;m[f]=W1(w,p)}o.sort((d,m)=>d.line-m.line);const c=new Set(s.flatMap((d,m)=>d.at===void 0?[]:[a[m]])),u=new Map(s.map((d,m)=>[a[m],d.line]));return{blueprint:{nodes:h,wires:r},problems:o,placed:c.size===s.length,standing:c,lines:u}}const H1=(t,e)=>t.split(`
`).slice(0,e-1).reduce((n,s)=>n+s.length+1,0);function ah(t,e,n,s=()=>{},o=lt){const a=y("textarea",{class:"wb-text-area",spellcheck:!1,"aria-label":"The blueprint as text",rows:14});a.value=e.draft?.typed??e.text;let i=e.draft?.over??e.text;const r=y("p",{class:"wb-text-help wb-text-draft","aria-live":"polite"},e.draft?o.draft(e.draft.over!==e.text):"");r.hidden=!e.draft;const l=y("ul",{class:"wb-problems","aria-live":"polite"}),h=y("button",{type:"button",class:"wb-apply"},"Apply"),c=y("button",{type:"button",title:"Throw away what was typed, and show the blueprint's text again"},"Throw away"),u=y("button",{type:"button"},"Close"),d=y("button",{type:"button"},"Copy"),m=y("div",{class:"wb-text",role:"dialog","aria-label":"The blueprint as text"},y("p",{class:"wb-text-help"},o.text.before,y("code",{},o.text.line),o.text.after),r,a,l,y("div",{class:"wb-text-buttons"},h,d,c,u)),f=()=>a.value!==e.text,p=S=>{const $=Un(a.value,e.kit),M=$.problems.map(I=>y("li",{},`line ${I.line}: ${I.message}`));return l.replaceChildren(...S===void 0?[]:[y("li",{},o.notApplied(S))],...M),c.disabled=!f(),$},g=({lines:S})=>{const $=Math.min(...(e.chosen??[]).flatMap(M=>S.get(M)??[]));return Number.isFinite($)?H1(a.value,$):0},w=S=>{a.setSelectionRange(S,S),a.focus()},b=rt(t.ownerDocument);let v=!0;const k=(S=!0)=>{v&&(v=!1,x(),b(m),m.remove(),n.kept(S&&f()?{typed:a.value,over:i}:null),s())},x=si(m,()=>k(),!1);return a.addEventListener("input",()=>p()),a.addEventListener("keydown",S=>{S.stopPropagation(),S.key==="Escape"&&k()}),m.addEventListener("keydown",S=>{S.key==="Escape"&&(S.stopPropagation(),S.preventDefault(),k())}),h.addEventListener("click",()=>{const S=p().problems.map(M=>M.line);if(S.length===0)return k(!1),n.applied(a.value);const $=Math.min(...S);p($),w(a.value.split(`
`).slice(0,$).join(`
`).length)}),c.addEventListener("click",()=>{a.value=e.text,i=e.text,r.hidden=!0,n.kept(null),w(g(p()))}),u.addEventListener("click",()=>k()),d.addEventListener("click",()=>{navigator.clipboard?.writeText(a.value).then(()=>{d.textContent="Copied"})}),t.append(m),w(g(p())),()=>k()}function jd(t,e){if(t===null||e.contains(t)||t.contains(e))return null;let n=t;for(;n.parentElement&&!n.parentElement.contains(e);)n=n.parentElement;return n}function q1(t,e,n){const s=t.ownerDocument.defaultView;for(let o=t.parentElement;o&&s;o=o.parentElement){const a=s.getComputedStyle(o);if(a.overflowY!=="visible"){const i=o.getBoundingClientRect();e=Math.max(e,i.top),n=Math.min(n,i.bottom)}if(a.position==="fixed")break}return{top:e,bottom:n}}function Es(t){const e=t.ownerDocument,n=t.getBoundingClientRect();let{top:s,bottom:o}=q1(t,Math.max(n.top,0),Math.min(n.bottom,e.defaultView?.innerHeight??n.bottom));if(o>s&&typeof e.elementFromPoint=="function"){const a=n.left+8,i=jd(e.elementFromPoint(a,o-1),t);i&&(o=Math.min(o,i.getBoundingClientRect().top));const r=jd(e.elementFromPoint(a,s+1),t);r&&(s=Math.max(s,r.getBoundingClientRect().bottom))}return{top:s-n.top,bottom:Math.max(s,o)-n.top}}const z1=new Map([["z","undo"],["y","redo"],["d","duplicate"],["a","all"]]),G1=new Map([[" ","add"],["a","add"],["f","fit"]]);function ih(t,e){const n=t.key.toLowerCase();if(t.isComposing||n==="tab")return null;if(n==="escape")return"let-go";if(e==="panel")return null;if(e!=="field"&&(n==="delete"||n==="backspace"))return"remove";if(t.altKey)return null;if(t.ctrlKey||t.metaKey){const s=n==="z"&&t.shiftKey?"redo":z1.get(n)??null;return e!=="field"||s==="undo"||s==="redo"?s:null}return e==="field"||e==="control"&&n===" "?null:G1.get(n)??null}const Ui={narrow:280,side:580},Ld=280;function hl(t,e,n){const s=e>=Ui.side+16,o=Math.max(4,Math.min(t.left,e-(s?Ui.side:Ui.narrow))),a=Math.max(n.top+6,Math.min(t.top,n.bottom-Ld));return{left:o,top:a,height:Math.min(420,n.bottom-a-8),side:s,cramped:n.bottom-n.top<Ld}}const _1=(t,e)=>t===e||JSON.stringify(t)===JSON.stringify(e),U1=(t,e)=>t===e||[...new Set([...Object.keys(t),...Object.keys(e)])].every(n=>_1(t[n],e[n])),Y1=(t,e)=>t.said===e.said&&t.refreshed===e.refreshed;function rh(t,e){if(t===e)return!0;const[n,s]=[t.credits??[],e.credits??[]];if(t.rows.length!==e.rows.length||t.columns.length!==e.columns.length||n.length!==s.length||!t.columns.every((a,i)=>U1(a,e.columns[i]))||!n.every((a,i)=>Y1(a,s[i])))return!1;const o=t.columns.map(a=>a.name);return t.rows.every((a,i)=>{const r=e.rows[i];return a===r||o.every(l=>Object.is(a[l],r[l]))})}const Pd=t=>typeof t=="object"&&t!==null&&Array.isArray(t.rows)&&Array.isArray(t.columns),Yi=t=>{try{return JSON.stringify(t)}catch{return}},pa=(t,e)=>Object.is(t,e)||(Pd(t)&&Pd(e)?rh(t,e):Yi(t)!==void 0&&Yi(t)===Yi(e));function J1(t,e){const n=new Set([...Object.keys(t.outputs),...Object.keys(e.outputs)]);return t.said===e.said&&pa(t.painting,e.painting)&&[...n].every(s=>pa(t.outputs[s],e.outputs[s]))&&pa([t.settled,t.changes,t.means],[e.settled,e.changes,e.means])}function K1(t,e){if(t===e)return!0;if(t.state==="done"&&e.state==="done")return J1(t,e);if(t.state==="done"||e.state==="done")return!1;const{was:n,...s}=t,{was:o,...a}=e;return pa(s,a)}const V1=t=>t.state==="waiting"||t.state==="blocked"&&t.fetching!==void 0;function X1(t,e){const n=new Set;for(const[s,o]of e){const a=t.get(s);V1(o)||a===void 0&&t.size===0||(a===void 0||!K1(a,o))&&n.add(s)}return n}function Z1(t,e,n){const s=new Map(t.nodes.map(r=>[r.id,r])),o=r=>{const l=s.get(r),h=l&&e.kinds.get(l.kind)?.oneSeries;if(!l||!h)return!1;const{unless:c}=h;return c===void 0||l.values[c]===void 0&&!t.wires.some(u=>u.to.node===r&&u.to.pin===c)},a=new Set(n),i=[...n];for(let r=i.pop();r!==void 0;r=i.pop()){if(o(r))return!0;for(const l of t.wires)l.from.node===r&&!a.has(l.to.node)&&(a.add(l.to.node),i.push(l.to.node))}return!1}const Q1=40,ex=t=>t!=null&&t!=="",tx=t=>typeof t=="object"&&t!==null&&Array.isArray(t.columns)&&Array.isArray(t.rows);function Gp(t,e,n,s){const o=s?.get(t.id);if(o?.state!=="done"&&o?.state!=="failed")return;const a=n.kinds.get(t.kind)?.inputs.find(l=>l.name===e),i=o.inputs[e];if(!a||i===void 0)return;const r=a.type==="table"?i:n.types.get(a.type)?.becomes?.table?.(i);return tx(r)?r:void 0}function nx(t,e,n){return`from ${oe(e)} to ${oe(n)}${t.unit?` ${t.unit}`:""}, the values of ${t.name} here`}function sx(t){if(t.length===0)return;let[e,n]=[Number.POSITIVE_INFINITY,Number.NEGATIVE_INFINITY];for(const s of t)[e,n]=[Math.min(e,s),Math.max(n,s)];return{low:e,high:n}}function ox(t,e,n,s,o,a){const i=o?.get(t.id);if(i?.state!=="done"&&i?.state!=="failed")return{kind:"text"};const r=Gp(t,n.of,s,o),l=i.state==="done"?i.settled[n.column]:i.inputs[n.column],h=r?.columns.find($=>$.name===l);if(!r||!h)return{kind:"text"};const c=r.rows.map($=>$[h.name]).filter(ex),u=h.kind==="number"?c:void 0,d=u&&sx(u),m=u?.some($=>!Number.isInteger($))===!0,f=()=>d===void 0?{kind:"number"}:{kind:"number",min:Math.floor(d.low),max:Math.ceil(d.high),step:m&&Number(((d.high-d.low)/100).toPrecision(1))||1},p=[...new Set(c.map(String))],g=Jn(i.inputs[n.test])?.asks,w=g==="end"&&u!==void 0,b=p.length>0&&p.length<=Q1,v=$=>ax($,u!==void 0);if(a==="board")return w?f():(g==="one"||g==="end")&&b?{kind:"choice",choices:v(p)}:{kind:"text"};const k=d===void 0?{}:{hint:nx(h,d.low,d.high)},x=String(t.values[e]??"").trim();if(w&&m)return{...f(),...k};if((g==="one"||g==="end")&&b)return{kind:"choice",choices:v(x===""?p:[...p,x]),...k};const S=!m&&p.every($=>!/[\s,]/.test($));return g==="two"&&b&&S?{kind:"span",choices:v([...p,...x.split(/[\s,]+/).filter(Boolean)]),...k}:w?{...f(),...k}:{kind:"text",...k}}function ax(t,e){const n=o=>e&&Number.isFinite(Number(o))?Number(o):void 0,s=(o,a)=>{const[i,r]=[n(o),n(a)];return i!==void 0&&r!==void 0?i-r:i!==void 0?-1:r!==void 0?1:o.localeCompare(a)};return[...new Set(t)].sort(s).map(o=>{const a=n(o);return{value:o,label:a===void 0?o:oe(a)}})}function dn(t,e,n,s,o,a="node"){let i;try{i=typeof e.editor=="function"?e.editor(s):e.editor}catch{i=void 0}if(i?.kind==="values")return ox(t,e.name,i,n,o,a);if(i?.kind==="column"){const l=(Gp(t,i.of,n,o)?.columns??[]).filter(u=>!i.numeric||u.kind==="number"),h=t.values[e.name],c=l.map(u=>({value:u.name,label:u.name}));return typeof h=="string"&&!c.some(u=>u.value===h)&&c.push({value:h,label:h}),{kind:"choice",choices:c}}return i||(e.type==="number"?{kind:"number"}:e.type==="flag"?{kind:"flag"}:{kind:"text"})}function ix(t,e,n){const s=e&&t?.get(e.node),o=s===void 0||s.state==="unknown"?void 0:s.state==="done"?s:s.was;return e&&o&&String(o.inputs[e.pin])===String(n)?o.means?.[e.pin]:void 0}function Bd(t,e,n,s){const o=new Map(t.nodes.map(a=>[a.id,a]));return t.nodes.filter(a=>e.kinds.get(a.kind)?.role==="dial").map(a=>{const i=t.wires.filter(p=>p.from.node===a.id).map(p=>p.to),r=i[0],l=r&&o.get(r.node),h=l&&e.kinds.get(l.kind)?.inputs.find(p=>p.name===r.pin),c=l&&h?dn(l,h,e,n,s,"board"):{kind:"text"},u=a.values.value??0,m=c.kind==="choice"&&c.choices.some(p=>p.pools)&&Z1(t,e,i.map(p=>p.node))&&c.kind==="choice"?{...c,choices:c.choices.filter(p=>!p.pools||p.value===String(u))}:c,f=ix(s,r,u)??(m.kind==="choice"?m.choices.find(p=>p.value===String(u))?.about:void 0);return{node:a.id,label:a.title??h?.label??e.kinds.get(a.kind)?.title.toLowerCase()??"dial",value:u,editor:m,said:cn(m,u),...f&&{about:f},targets:i}})}function Fd(t,e){return t==="number"?Number(e):t==="flag"?Vn(e)===!0:t==="text"?String(e):e}function rx(t){const e=new Map(t.nodes.map(r=>[r.id,0])),n=new Map;for(const{from:r,to:l}of t.wires)!e.has(r.node)||!e.has(l.node)||(e.set(l.node,(e.get(l.node)??0)+1),n.set(r.node,[...n.get(r.node)??[],l.node]));const s=new Map(t.nodes.map(r=>[r.id,r])),o=t.nodes.filter(r=>e.get(r.id)===0).map(r=>r.id),a=[];for(let r=o.shift();r!==void 0;r=o.shift()){const l=s.get(r);l&&a.push(l);for(const h of n.get(r)??[]){const c=(e.get(h)??0)-1;e.set(h,c),c===0&&o.push(h)}}const i=new Set(a);return{order:a,circled:t.nodes.filter(r=>!i.has(r))}}const _p=(t,e)=>`${t}\0${e}`;function lx(t,e,{into:n,kindOf:s},o,a){const i={},r={},l=[];for(const h of e.inputs){const c=n.get(_p(t.id,h.name));if(c){const u=a.get(c.from.node);if(u?.state!=="done")return{result:hx(c.from.node,u)};const d=s.get(c.from.node)?.outputs.find(p=>p.name===c.from.pin);if(!d)return{result:{state:"failed",inputs:i,message:`${c.from.node} gives no ${c.from.pin}`,key:[]}};const m=dx(u.outputs[c.from.pin],d.type,h,o);if("refused"in m)return{result:{state:"failed",inputs:i,message:m.refused,key:[]}};i[h.name]=m.value;const f=u.changes?.[c.from.pin];f&&d.type===h.type&&(r[h.name]=f)}else t.values[h.name]!==void 0&&o.types.get(h.type)?.writable===!0?i[h.name]=Fd(h.type,t.values[h.name]):h.initial!==void 0?i[h.name]=Fd(h.type,h.initial):h.optional||l.push(h.label)}return l.length>0?{result:{state:"missing",pins:l}}:{inputs:i,changes:r}}function hx(t,e){return e?.state==="blocked"?{state:"blocked",by:e.by,...e.fetching!==void 0&&{fetching:e.fetching}}:{state:"blocked",by:t,...e?.state==="waiting"&&{fetching:e.path}}}function cx(t,e){if(t===void 0||t.state==="unknown")return;const n=t.state==="done"?t:t.was;return n?.key[0]===e?n:void 0}function Ji(t,e){return e===void 0||t.state==="done"||t.state==="unknown"?t:{...t,was:e}}function dx(t,e,n,s){if(e===n.type)return{value:t};const o=s.types.get(e)?.becomes?.[n.type];if(o)return{value:o(t)};const a=i=>s.types.get(i)?.label??i;return{refused:`${a(e)} cannot go into ${n.label}, which takes ${a(n.type)}`}}const ux=(t,e)=>t.length===e.length&&t.every((n,s)=>Object.is(n,e[s]));function mx(t,e,n){if(e.said!==void 0)return e.said;const s=t.outputs[0];return s&&e.outputs&&s.name in e.outputs?n.types.get(s.type)?.describe(e.outputs[s.name])??"":e.painting?.caption??""}function Fa(t,e,n,s){const o=new Map,a={into:new Map(t.wires.map(h=>[_p(h.to.node,h.to.pin),h])),kindOf:new Map(t.nodes.map(h=>[h.id,e.kinds.get(h.kind)]))},{order:i,circled:r}=rx(t),l=h=>cx(s?.get(h),a.kindOf.get(h));for(const h of r)o.set(h.id,Ji({state:"failed",inputs:{},message:"it waits on itself, round a circle of wires",key:[]},l(h.id)));for(const h of i){const c=e.kinds.get(h.kind);if(!c){o.set(h.id,{state:"unknown"});continue}const u=lx(h,c,a,e,o);if("result"in u){o.set(h.id,Ji(u.result,l(h.id)));continue}const{inputs:d,changes:m}=u,f=[c,...c.inputs.map(g=>d[g.name]),...c.inputs.map(g=>m[g.name])],p=s?.get(h.id);if((p?.state==="done"||p?.state==="failed")&&ux(p.key,f)){o.set(h.id,p);continue}try{const g=c.run(d,{read:w=>n.read(w),changeOf:w=>m[w]});o.set(h.id,{state:"done",inputs:d,outputs:g.outputs??{},painting:g.painting,settled:g.settled??{},said:mx(c,g,e),...g.changes&&{changes:g.changes},...g.means&&{means:g.means},key:f})}catch(g){const w=g instanceof Za?{state:"waiting",path:g.path}:{state:"failed",inputs:d,message:g instanceof Error?g.message:String(g),key:f};o.set(h.id,Ji(w,l(h.id)))}}return o}function on(t,e){return Zs(e,new Set(t.nodes.map(n=>n.id)))}const fx=/^[^\s"#@=:]+$/,px=/^-?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i,Rd=t=>`"${t.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\n/g,"\\n")}"`;function gx(t,e){if(e==="all")return new Set(t.nodes.map(s=>s.id));const n=new Set(t.wires.map(s=>s.from.node));if(e==="wired")return n;for(;;){const s=oh(t.nodes.map(a=>n.has(a.id)?a:{kind:a.kind})),o=t.nodes.find((a,i)=>s[i]!==a.id);if(!o)return n;n.add(o.id)}}function Do(t,e,{positions:n=!0,names:s="wired"}={}){const o=new Set(t.nodes.map(h=>h.id)),a=gx(t,s),i=new Map(t.nodes.map(h=>[h.id,e.kinds.get(h.kind)])),r=({node:h,pin:c},u)=>i.get(h)?.outputs[0]?.name===c&&!u?h:`${h}.${c}`,l=(h,c)=>typeof h=="boolean"?h?"yes":"no":typeof h=="number"?String(h):!fx.test(h)||o.has(h)||o.has(h.split(".")[0]??"")||c!=="text"&&px.test(h)?Rd(h):h;return t.nodes.map(h=>{const c=e.kinds.get(h.kind),u=new Map(t.wires.filter(g=>g.to.node===h.id).map(g=>[g.to.pin,g.from])),d=c?c.inputs.map(g=>g.name):[...new Set([...Object.keys(h.values),...u.keys()])],m=new Map(c?.inputs.map(g=>[g.name,g.type])),f=new Set(c?.inputs.filter(zp).map(g=>g.name)),p=d.flatMap(g=>{const w=u.get(g);if(w)return[`${g}: ${r(w,f.has(g))}`];const b=h.values[g];return b===void 0?[]:[`${g}: ${l(b,m.get(g))}`]});return[a.has(h.id)?`${h.id} =`:"",h.kind,h.title!==void 0?Rd(h.title):"",...p,n?`@ ${Math.round(h.x)} ${Math.round(h.y)}`:""].filter(Boolean).join(" ")}).join(`
`)}const wx=(t,e)=>{const n=Object.keys(t.values);return t.id===e.id&&t.kind===e.kind&&t.x===e.x&&t.y===e.y&&t.title===e.title&&n.length===Object.keys(e.values).length&&n.every(s=>s in e.values&&t.values[s]===e.values[s])},Dd=({from:t,to:e})=>`${t.node}\0${t.pin}\0${e.node}\0${e.pin}`;function yx(t,e){if(t===e)return!0;if(t.nodes.length!==e.nodes.length||t.wires.length!==e.wires.length||!t.nodes.every((o,a)=>wx(o,e.nodes[a])))return!1;const[n,s]=[new Set(t.wires.map(Dd)),new Set(e.wires.map(Dd))];return n.size===s.size&&[...n].every(o=>s.has(o))}const bx=new Map([["year","years"],["month","months"],["season","seasons"],["hour","hours"],["day","days"],["station","stations"],["point","points"],["file","files"],["box","boxes"],["commit","commits"]]);function Up(t){return bx.get(t.toLowerCase())}const vx=8,kx=new Set(["text","flag","value"]);function $x(t,e){const n=new Set([e]);for(let s=!0;s;){s=!1;for(const o of t.wires)n.has(o.from.node)!==n.has(o.to.node)&&(n.add(o.from.node),n.add(o.to.node),s=!0)}return n}const xx=2;function Sx(t,e,n,s,o,a){const i=new Set(t.columns.filter(l=>l.key).map(l=>l.name)),r=$x(n,s);return n.nodes.flatMap(l=>{const h=a.get(l.id),c=o.kinds.get(l.kind),u=c?.outputs.find(f=>f.type==="table");if(r.has(l.id)||!c||!u||h?.state!=="done")return[];const d=new Set((h.outputs[u.name]?.columns??[]).filter(f=>f.key).map(f=>f.name)),m=[...d].filter(f=>i.has(f)).length;return m===0||m<d.size&&m<i.size?[]:[{shared:m,suggestion:{label:`Join with ${l.title??c.title}`,kind:"join",from:e,into:"left",values:{},also:{from:{node:l.id,pin:u.name},into:"right"}}}]}).sort((l,h)=>h.shared-l.shared).slice(0,xx).map(({suggestion:l})=>l)}const Tx=new Set(["from","to"]),Mx=t=>Up(t)??`rows by ${t}`;function Ax(t,e){const n=t.rows[0]?.[e];return t.rows.some(s=>s[e]!==n)}function Ox(t,e){const n=e.kind==="number"?_f(t,e.name):void 0;return n===void 0?{column:e.name,is:"equals"}:{column:e.name,is:"at-least",value:String(n)}}function Ex(t,e,n,s,o,a){const i=(z,W,se)=>o.kinds.has(W)?[{label:z,kind:W,from:e,into:"table",values:se}]:[],r=z=>t.columns.find(W=>W.name===z),l=z=>r(z)?.key===!0,h=t.columns.filter(z=>z.key),c=h.filter(z=>z.kind==="number").map(z=>z.name),u=h.filter(z=>z.kind!=="number").map(z=>z.name),d=t.columns.filter(z=>!z.key&&z.kind==="number"),m=d[0]?.name,f=(t.credits?.length??0)>=2,p=d.filter(z=>z.name!==m&&z.unit&&z.unit!==d[0]?.unit),g=(f?d.find(z=>z.joined&&z.name!==m)??p.at(-1):p[0])?.name,w=r("whole")!==void 0,b=w&&t.rows.some(z=>z.whole==="no")?i("Only what was measured whole","keep",{column:"whole",is:"equals",value:"yes"}):[],v=a.get(s.id),k=s.kind==="keep"&&v?.state==="done"?v.settled.column:void 0,x=o.kinds.get(s.kind)?.role==="statistic"?[]:h.filter(z=>z.name!==k&&!Tx.has(z.name)&&Ax(t,z.name)),$=x.filter(z=>z.name!=="month"||!x.some(W=>W.name==="season")).flatMap(z=>i(`Keep some ${Mx(z.name)}…`,"keep",Ox(t,z))),[M,I]=c,C=u[0],N=c.includes("month")?"month":M,j=m?c.length===1&&M==="year"&&u.length===0?i(`Bars of ${m}, year by year`,"bars",{x:"year",y:m,...w&&{faded:"whole"}}):c.length===1&&M&&u.length<=1?i(`Lines of ${m} along ${M}${C?`, a line a ${C}`:""}`,"lines",{x:M,y:m,...C&&{split:C}}):c.length===2&&N&&M&&I?i(`Heat map of ${m}: ${N} by ${N===M?I:M}`,"heatmap",{x:N,y:N===M?I:M,value:m}):[]:[],F=m&&r("year")?i(`Trend of ${m}`,"trend",{x:"year",y:m}):[],G=z=>h.some(W=>!z.includes(W.name)),T=l("season")?"season":void 0,B=m?[...l("year")&&G(["year"])?i(`Mean of ${m} by year`,"group",{by:"year",value:m,how:"mean"}):[],...l("hour")&&G(["hour",...T?[T]:[]])?i(`Mean of ${m} by hour${T?` and ${T}`:""}`,"group",{by:"hour",...T&&{and:T},value:m,how:"mean"}):[],...l("month")&&l("year")?i(`Mean of ${m} by month`,"group",{by:"month",value:m,how:"mean"}):[]]:[],q=s.kind==="season"?String(s.values.by??"month"):void 0,H=!m||!l("month")||!l("year")?[]:q==="month"?i("Take the years out too","season",{by:"year"}):q?[]:i("Take the season out","season",{by:"month"}),D=m&&g?[...i(`Correlation of ${m} and ${g}`,"correlation",{x:g,y:m}),...i(`Scatter: ${m} against ${g}`,"scatter",{x:g,y:m})]:[],Z=Sx(t,e,n,s.id,o,a),ae=[...m?i(`Summary of ${m}`,"summary",{column:m}):[],...m?i(`The ten with the most ${m}`,"top",{by:m,count:10}):[],...m&&t.rows.length>=30?i(`Histogram of ${m}`,"histogram",{column:m}):[],...i("Show the table","show-table",{})];return{keeps:[...b,...$],rest:f?[...D,...H,...Z,...j,...F,...B,...ae]:[...Z,...j,...F,...B,...H,...D,...ae]}}const Ki=["paint","statistic","step"];function Ix(t,e){if(kx.has(t.type))return[];const n=s=>Ki.includes(s)?Ki.indexOf(s):Ki.length;return[...e.kinds.values()].filter(s=>s.inputs[0]?.type===t.type&&s.role!=="dial").sort((s,o)=>n(s.role)-n(o.role)).map(s=>({label:s.title,kind:s.name,from:t.name,into:s.inputs[0]?.name??"",values:{}}))}function Cx(t,e,n,s,o,a){return t.type==="table"?Ex(e,t.name,n,s,o,a):t.type==="number"?{keeps:[],rest:[{label:`On the board: ${t.label}`,kind:"readout",from:t.name,into:"value",values:{}}]}:{keeps:[],rest:Ix(t,o)}}function Nx(t,e,n,s){const o=t.nodes.find(h=>h.id===e),a=o&&n.kinds.get(o.kind),i=s.get(e);if(!a||i?.state!=="done")return[];const r=[];let l=vx;for(const h of a.outputs){if(!(h.name in i.outputs))continue;const{keeps:c,rest:u}=Cx(h,i.outputs[h.name],t,o,n,s),d=u.slice(0,l);r.push(...c,...d),l-=d.length}return r}function Yp(t){const e=new Map,n=new Map;for(const{from:a,to:i}of t.wires)e.set(i.node,[...e.get(i.node)??[],a.node]),n.set(a.node,[...n.get(a.node)??[],i.node]);const s=new Map,o=(a,i)=>{const r=s.get(a);if(r!==void 0)return r;const l=(e.get(a)??[]).filter(c=>!i.has(c)),h=l.length===0?0:1+Math.max(...l.map(c=>o(c,new Set([...i,a]))));return s.set(a,h),h};for(const a of t.nodes)o(a.id,new Set);for(const a of t.nodes){const i=n.get(a.id)??[];(e.get(a.id)??[]).length===0&&i.length>0&&s.set(a.id,Math.max(0,Math.min(...i.map(r=>s.get(r)??0))-1))}return s}const we={width:236,dial:176,header:30,row:26,foot:22},Wd=t=>typeof t.editor=="object"&&t.editor.kind==="text"?t.editor.lines??1:1;function xt(t){const e=new Map,n=new Map,s=new Map,o=t?.role==="dial"?we.dial:we.width;let a=we.header;for(const i of t?.outputs??[])e.set(i.name,{x:o,y:a+we.row/2}),a+=we.row;for(const i of t?.inputs??[])n.set(i.name,{x:0,y:a+we.row/2}),s.set(i.name,Wd(i)),a+=we.row*Wd(i);return{width:o,height:a+we.foot,inputs:n,outputs:e,rows:s}}const Hd=40,jx=80,Lx=20,Px=2;function Is(t,e){const n=new Map(t.nodes.map(d=>[d.id,xt(e.kinds.get(d.kind))])),s=Yp(t),o=new Map(t.nodes.map((d,m)=>[d.id,m])),a=[...new Set(s.values())].sort((d,m)=>d-m),i=d=>t.nodes.filter(m=>s.get(m.id)===d).map(m=>m.id),r=new Map,l=(d,m)=>{const f=t.wires.flatMap(({from:p,to:g})=>{const[w,b]=m==="upstream"?[g,p]:[p,g];if(w.node!==d||!r.has(b.node))return[];const v=n.get(b.node)?.[m==="upstream"?"outputs":"inputs"].get(b.pin)?.y??0,k=n.get(d)?.[m==="upstream"?"inputs":"outputs"].get(w.pin)?.y??0;return[(r.get(b.node)??0)+v-k]});return f.length>0?f.reduce((p,g)=>p+g,0)/f.length:void 0},h=(d,m)=>{const f=d.map(g=>({id:g,wish:l(g,m)??r.get(g)}));f.sort((g,w)=>(g.wish??1/0)-(w.wish??1/0)||(o.get(g.id)??0)-(o.get(w.id)??0));let p=-1/0;for(const{id:g,wish:w}of f){const b=Math.max(w??p,p);r.set(g,Number.isFinite(b)?b:0),p=(r.get(g)??0)+(n.get(g)?.height??0)+Lx}};for(const d of a)h(i(d),"upstream");for(let d=0;d<Px;d+=1){for(const m of[...a].reverse())h(i(m),"downstream");for(const m of a)h(i(m),"upstream")}const c=Math.min(...r.values()),u=d=>({...d,x:Hd+(s.get(d.id)??0)*(we.width+jx),y:Math.round((r.get(d.id)??0)-c+Hd)});return{...t,nodes:t.nodes.map(u)}}function Ra(t,e,n){const s=t.nodes.findIndex(o=>o.id===n);return{...t,nodes:s<0?[...t.nodes,e]:[...t.nodes.slice(0,s+1),e,...t.nodes.slice(s+1)]}}function ga(t,e,n,s){return{...t,nodes:t.nodes.map(o=>{if(o.id!==e)return o;const{[n]:a,...i}=o.values;return{...o,values:s===void 0?i:{...i,[n]:s}}})}}function Bx(t,e,n,s,o,a){const i=t.nodes.find(c=>c.id===n),r=i&&e.kinds.get(i.kind)?.inputs.find(c=>c.name===s);if(!i||!r)return null;const l=i.values[s]??o??r.initial??(r.type==="number"?0:r.type==="flag"?!1:""),h={id:on(t,s.replace(/[^\w-]/g,"")||"dial"),kind:"dial",x:a.x,y:a.y,title:r.label||s,values:{value:l}};return{blueprint:bt(ga(Ra(t,h),n,s,void 0),{from:{node:h.id,pin:"value"},to:{node:n,pin:s}}),dial:h.id}}function Fx(t,e){const n=new Set(e);return{nodes:t.nodes.filter(s=>!n.has(s.id)),wires:t.wires.filter(({from:s,to:o})=>!n.has(s.node)&&!n.has(o.node))}}function Rx(t,e,n){const s=r=>e.kinds.get(t.nodes.find(l=>l.id===r)?.kind??""),o=r=>s(r.from.node)?.outputs.find(l=>l.name===r.from.pin)?.type,a=t.wires.filter(r=>r.to.node===n&&s(r.from.node)?.role!=="dial"),i=t.wires.flatMap(r=>{if(r.to.node===n)return[];if(r.from.node!==n)return[r];const l=s(r.to.node)?.inputs.find(u=>u.name===r.to.pin),h=l?a.filter(u=>{const d=o(u);return d!==void 0&&Ft(e,d,l.type)}):[],[c]=h;return c&&h.length===1?[{from:c.from,to:r.to}]:[]});return{nodes:t.nodes.filter(r=>r.id!==n),wires:i}}function Dx(t,e,n,s,o){const a=f=>e.kinds.get(t.nodes.find(p=>p.id===f)?.kind??""),i=a(n.node),r=i?.outputs.find(f=>f.name===n.pin)?.type,l=e.kinds.get(s.kind);if(r===void 0||i?.role==="dial"||!l||l.role==="dial"||l.role==="note")return null;const[h]=l.inputs,c=o===void 0?h&&Ft(e,r,h.type)?h:void 0:l.inputs.find(f=>f.name===o);if(!c)return null;const u=l.role==="step"?l.outputs.find(f=>f.type===r):void 0,d=f=>{if(!u||f.from.node!==n.node||f.from.pin!==n.pin)return!1;const p=a(f.to.node)?.inputs.find(g=>g.name===f.to.pin);return p!==void 0&&Ft(e,u.type,p.type)},m=t.wires.map(f=>u&&d(f)?{from:{node:s.id,pin:u.name},to:f.to}:f);return{blueprint:{nodes:[...t.nodes,s],wires:[...m,{from:n,to:{node:s.id,pin:c.name}}]},readers:[...new Set(t.wires.filter(d).map(f=>f.to.node))]}}const Vi=t=>Array.isArray(t?.rows);function Wx(t,e,n,s){const o=new Map(t.nodes.map(m=>[m.id,m])),a=new Set,i=(m,f)=>t.wires.filter(p=>p.to.node===m&&f.includes(p.to.pin)),r=m=>{if(a.has(m.node))return;a.add(m.node);const f=o.get(m.node),p=f&&e.kinds.get(f.kind),g=n.get(m.node);if(p===void 0||g?.state!=="done")return;const w=g.outputs[m.pin];if(!Vi(w)||w.rows.length>0)return;const b=p.inputs.filter(S=>S.type==="table").map(S=>S.name),v=new Map(b.flatMap(S=>{const $=g.inputs[S];return Vi($)?[[S,$.rows.length]]:[]}));for(const S of i(m.node,b.filter($=>v.get($)===0))){const $=r(S.from);if($)return $}const k=Math.max(0,...v.values()),x=b.length===0&&p.inputs.some(({editor:S})=>typeof S=="object"&&S.kind==="text"&&S.pasted===!0);return k>0||b.length===0?{node:m.node,handed:[...v.values()],written:x}:void 0},l=o.get(s),h=l&&e.kinds.get(l.kind),c=n.get(s);if(h===void 0||c?.state!=="done")return;const u=h.shows!==void 0?[h.shows]:h.inputs.filter(m=>m.type==="table").map(m=>m.name),d=u.map(m=>c.inputs[m]).filter(Vi);if(!(d.length===0||d.some(m=>m.rows.length>0)))for(const m of i(s,u)){const f=r(m.from);if(f)return f}}const Hx=["hour","day","month","season","year"];function Jp(t){const e=n=>Hx.indexOf(n.name.toLowerCase());return t.filter(n=>e(n)>=0).sort((n,s)=>e(n)-e(s))}const qx=3,zx=["January","February","March","April","May","June","July","August","September","October","November","December"],Gx=["hour","day"],Cs=t=>t.name.toLowerCase();function qd(t,e){const n=t[e.name];return typeof n!="number"||Cs(e)==="year"?Ae(n):Cs(e)==="month"?zx[n-1]??Ae(n):`${e.name} ${Ae(n)}`}function _x(t,e){const n=Jp(e),s=e.filter(i=>!n.includes(i)),o=n.filter(i=>Cs(i)!=="season"||!n.some(r=>Cs(r)==="month")),a=o.map((i,r)=>`${qd(t,i)}${Gx.includes(Cs(i))&&r<o.length-1?" of":""}`);return[...s.map(i=>qd(t,i)),...a].join(" ")}function Kp(t,e){const n=new Set(t.rows);if(!e.rows.every(r=>n.has(r)))return;const s=new Set(e.rows),o=t.rows.filter(r=>!s.has(r));if(o.length===0||o.length>qx)return{count:o.length};const a=t.columns.filter(r=>r.key),i=a.length>0?a:t.columns.slice(0,1);return{count:o.length,named:o.map(r=>_x(r,i))}}const Ux=t=>t.length>1?`${t.slice(0,-1).join(", ")} and ${t.at(-1)}`:t[0]??"";function Yx(t,e,n,s){const o=new Map(t.nodes.map(u=>[u.id,u])),a=o.get(s),i=a&&e.kinds.get(a.kind);if(i===void 0)return;const r=i.shows!==void 0?[i.shows]:i.inputs.filter(u=>u.type==="table").map(u=>u.name),l=t.wires.filter(u=>u.to.node===s&&r.includes(u.to.pin)).map(u=>u.from.node),h=new Set,c=[];for(let u=l.pop();u!==void 0;u=l.pop()){if(h.has(u))continue;h.add(u);const d=o.get(u),m=d&&e.kinds.get(d.kind);if(m===void 0)continue;const f=n.get(u);if(f?.state!=="done")continue;const p=m.inputs.filter(g=>g.type==="table");for(const g of p){const w=f.inputs[g.name];if(w!==void 0)for(const b of m.outputs.filter(v=>v.type==="table")){const v=f.outputs[b.name],k=v&&Kp(w,v);if(!(k===void 0||k.count===0)){if(k.named===void 0)return;c.push(`${Ux(k.named)} left out by ${d?.title??m.title}`)}}}for(const g of t.wires)g.to.node===u&&p.some(w=>w.name===g.to.pin)&&l.push(g.from.node)}return c.length>0?c.join("; "):void 0}function is(t,e,n){const s=new Map(t.nodes.map(i=>[i.id,i])),o=i=>i.title??e.kinds.get(i.kind)?.title??i.kind,a=i=>e.kinds.get(i.kind)?.role;return t.nodes.filter(i=>a(i)==="paint"||a(i)==="note").map(i=>{const r=n.get(i.id),l=a(i)==="note"?{node:i.id,title:i.title??"",note:!0}:{node:i.id,title:o(i)};if(r===void 0||r.state==="unknown")return l;if(r.state==="done"){if(!r.painting)return l;const u=Yx(t,e,n,i.id),d=Wx(t,e,n,i.id),m=d&&s.get(d.node);return{...l,painting:r.painting,...u&&{leftOut:u},...d&&{emptied:{...d,title:m?o(m):d.node}}}}const h=r.was?.painting?{...l,was:r.was.painting}:l;if(r.state==="failed"||r.state==="missing")return{...h,problem:$t(r,i.kind).said};if(r.state==="waiting"||r.fetching!==void 0)return{...h,waiting:!0};const c=s.get(r.by);return{...h,held:{node:r.by,title:c?o(c):r.by,kind:c?.kind??"",result:n.get(r.by)}}}).filter(i=>!i.note||i.painting!==void 0||i.was!==void 0)}class Jx{constructor(e,n=Object.is,s=()=>""){this.same=n,this.said=s,this.present={state:e,said:""}}same;said;past=[];future=[];present;open=null;get now(){return this.present.state}get canUndo(){return this.past.length>0}get canRedo(){return this.future.length>0}get undoing(){return this.canUndo?this.present.said:""}get redoing(){return this.future.at(-1)?.said??""}push(e,n,s){if(this.joins(n)){const o=this.past[this.past.length-1];if(this.same(e,o.state)){this.present=o,this.past.pop(),this.open=null;return}this.present={state:e,said:s??this.said(o.state,e)};return}this.same(e,this.present.state)||(this.past.push(this.present),this.present={state:e,said:s??this.said(this.present.state,e)},this.future=[],this.open=n??null)}joins(e){return e!==void 0&&this.open===e}close(){this.open=null}undo(){const e=this.past.pop();return e!==void 0&&(this.future.push(this.present),this.present=e),this.open=null,this.present.state}redo(){const e=this.future.pop();return e!==void 0&&(this.past.push(this.present),this.present=e),this.open=null,this.present.state}}const Xi=40,Wo=t=>[t.from.node,t.from.pin,t.to.node,t.to.pin].join("\0"),Ns=(t,e,n)=>{const s=t.nodes.find(o=>o.id===e);return s?n.title(s):e};function Kx(t,e,n,s){const o=new Map(t.nodes.map(m=>[m.id,m])),a=t.nodes.filter(m=>!e.nodes.some(f=>f.id===m.id)),i=e.nodes.filter(m=>!o.has(m.id));if(a.length>0||i.length>0)return[a.length>0?s.takenOut(a.map(m=>n.title(m))):"",i.length>0?Qx(t,e,i,n,s):""].filter(m=>m!=="").join("; ");const r=e.nodes.map(m=>[o.get(m.id),m]),l=r.filter(([m,f])=>Vp(m,f).length>0).map(([m,f])=>Xx(e,m,f,n,s));if(l.length>0)return l.join("; ");const h=t2(t,e,n,s);if(h!=="")return h;const c=r.filter(([m,f])=>n.title(m)!==n.title(f));if(c.length>0)return c.map(([m,f])=>s.renamed(n.title(m),n.title(f))).join("; ");const u=r.filter(([m,f])=>m.x!==f.x||m.y!==f.y);if(u.length>0)return s.moved(u.map(([,m])=>n.title(m)));const d=Vx(t,e);return d.length>0?s.reordered(d.map(m=>n.title(m))):""}function Vx(t,e){const n=t.nodes.map(r=>r.id),s=e.nodes.map(r=>r.id),o=[],a=(r,l)=>o[r]?.[l]??0;for(let r=1;r<=n.length;r+=1){const l=[];o[r]=l;for(let h=1;h<=s.length;h+=1)l[h]=n[r-1]===s[h-1]?a(r-1,h-1)+1:Math.max(a(r-1,h),a(r,h-1))}const i=new Set;for(let r=n.length,l=s.length;r>0&&l>0;)n[r-1]===s[l-1]?(i.add(s[l-1]??""),r-=1,l-=1):a(r-1,l)>=a(r,l-1)?r-=1:l-=1;return e.nodes.filter(r=>!i.has(r.id))}function Vp(t,e){return[...new Set([...Object.keys(e.values),...Object.keys(t.values)])].filter(s=>t.values[s]!==e.values[s])}function Xx(t,e,n,s,o){if(s.dial(n)){const{label:a,editor:i}=s.input(t,n,"value"),r=n.values.value;return r===void 0?o.cleared(a):o.set(a,cn(i,r))}return o.written(s.title(n),Vp(e,n).map(a=>Zx(s.input(t,n,a),n.values[a],o)))}function Zx({label:t,editor:e,listed:n},s,o){const a=s===void 0?"":cn(e,s);if(a==="")return o.cleared(t);const i=a.split(`
`).filter(h=>h.trim()!=="").length;if(i>1)return o.lines(t,i);const r=a.lastIndexOf(" ",Xi),l=a.length>Xi?`${a.slice(0,r>0?r:Xi)}…`:a;return n?l:o.value(t,l)}function Qx(t,e,n,s,o){const[a]=n;if(n.length>1||!a)return o.added(n.map(l=>s.title(l)));if(s.dial(a))return e2(e,a,s,o);const i=e.wires.find(l=>l.to.node===a.id);if(i){const l=new Set(t.wires.filter(u=>u.from.node===i.from.node&&u.from.pin===i.from.pin).map(u=>`${u.to.node}\0${u.to.pin}`)),h=e.wires.some(u=>u.from.node===a.id&&l.has(`${u.to.node}\0${u.to.pin}`)),c=Ns(e,i.from.node,s);return h?o.putAfter(s.title(a),c):o.addedFrom(s.title(a),c)}const r=e.wires.find(l=>l.from.node===a.id);return r?o.addedInto(s.title(a),Ns(e,r.to.node,s)):o.added([s.title(a)])}function e2(t,e,n,s){const{label:o}=n.input(t,e,"value"),[a,...i]=t.wires.filter(h=>h.from.node===e.id),r=a&&i.length===0?t.nodes.find(h=>h.id===a.to.node):void 0;return r!==void 0&&a!==void 0&&n.input(t,r,a.to.pin).label===o?s.dialled(o,n.title(r)):s.dialled(o)}function t2(t,e,n,s){const o=new Set(t.wires.map(Wo)),a=new Set(e.wires.map(Wo)),i=e.wires.filter(h=>!o.has(Wo(h))),r=t.wires.filter(h=>!a.has(Wo(h))),[l]=i;return l&&i.length===1&&r.length<=1?s.wired(Ns(e,l.from.node,n),Ns(e,l.to.node,n)):i.length===0&&r.length>0?s.unwired(r.map(h=>Ns(e,h.to.node,n))):i.length+r.length>0?s.rewired(i.length+r.length):""}const n2=(t,e)=>Object.is(t,e)||Array.isArray(t?.rows)&&Array.isArray(e?.rows)&&rh(t,e);function zd(t,e,n){const s=new Set([e]);for(const o of s)for(const{from:a,to:i}of t.wires)(n==="on"?a:i).node===o&&s.add((n==="on"?i:a).node);return s}function s2(t,e,n){const s=e.nodes.find(i=>i.id===n),o=t.nodes.find(i=>i.id===n),a=i=>JSON.stringify(i.wires.filter(r=>r.to.node===n).map(({from:r,to:l})=>[r.node,r.pin,l.pin]).sort());return!o||o.kind!==s?.kind||JSON.stringify(o.values)!==JSON.stringify(s.values)||a(t)!==a(e)}function o2(t,e,n,s,o){const a=o.get(t);if(a?.state!=="done")return!1;const i=Object.values(a.inputs);if(!Object.values(a.outputs).some(h=>!i.some(c=>n2(c,h))))return!1;const r=zd(s,t,"on");if(!r.has(e))return!1;const l=zd(s,e,"back");return[...r].some(h=>l.has(h)&&s2(n,s,h))}const a2=({said:t,unit:e})=>e?`${t} ${e}`:t,i2=t=>t!==void 0&&(t.painting!==void 0||t.was!==void 0||t.problem!==void 0||t.held!==void 0||t.waiting===!0);function r2(t,e,n,s,o,a){const{report:i}=a,r=t.how==="undone"?i.undone(t.said):t.how==="redone"?i.redone(t.said):i.done(t.said),l=t.how==="undone"?"redo":"undo",h=new Map(e.map(v=>[v.node,v])),c=n.filter(v=>s.has(v.node)&&!v.note&&i2(h.get(v.node))),u=new Map,d=c.flatMap(v=>{const k=v.painting?.figure;if(!k)return[];const x=h.get(v.node),S=(x?.painting??x?.was)?.figure;return S&&S.said!==k.said&&u.set(v.node,S.said),[i.figure(v.title,a2(k),u.get(v.node))]}),m=c.filter(v=>v.painting&&!v.painting.figure).map(v=>v.title),f=c.filter(v=>!v.painting).map(v=>v.title),p=n.some(v=>v.waiting),g=[...d,m.length>0?i.redrawn(m):"",f.length>0?i.stopped(f):"",p?a.board.fetching:""].filter(Boolean),w=n.some(v=>s.has(v.node)),b=g.length>0?g.join(" "):o&&!w?i.nothing:"";return{edit:t.said,done:r,answers:b,back:l,changed:s,was:u}}const Gd=t=>t?.problem!==void 0||t?.held!==void 0,_d=t=>t?.painting??t?.was;function l2(t,e){const n=new Map(t.map(o=>[o.node,o])),s=o=>_d(o)!==void 0;return{moved:new Set(e.filter(o=>!o.note&&o.painting!==void 0&&s(n.get(o.node))&&JSON.stringify(o.painting)!==JSON.stringify(_d(n.get(o.node)))).map(o=>o.node)),trouble:e.some(o=>Gd(o)&&s(n.get(o.node))&&!Gd(n.get(o.node)))}}const Ud={title:"",slug:"",about:"",text:""};function h2(){const t=new Map;return{get:e=>t.get(e)??null,set:(e,n)=>n?t.set(e,n):t.delete(e)}}const Zi=t=>t,c2=t=>t,Yd="yours-",rs="\0handed",Jd=t=>[t.from.node,t.from.pin,t.to.node,t.to.pin].join("\0");class lh{constructor(e,n,s={positions:!0},o=lt,a=()=>{}){this.setting=e,this.drawn=n,this.kept=s,this.phrases=o,this.pictured=a,this.yours=[...e.yours?.get()??[]],this.drafts=e.drafts??h2();const{text:i,name:r}=e.start??{},l=i!==void 0&&r?.trim()?this.takenIn(r.trim(),i):void 0,h=l?void 0:i;this.example=l??e.start?.example??e.examples[0]??Ud,this.visiting=this.visit(this.example,h??e.own.get(this.example),!!h),this.begun=this.unpictured(this.example),this.said=e.start?.said??(l?o.yours.takenIn(l.title):h?o.fromALink:this.draft?o.draftKept:this.canReset?o.kept:""),this.still=this.example===e.examples[0]&&!this.own?e.stillBoard:void 0,this.stopListening=e.files.listen(()=>this.schedule()),l&&e.opened?.(l)}setting;drawn;kept;phrases;pictured;example;evaluation=new Map;runs=new Map;still;ran=!1;said;times=0;last=null;reported=null;visiting;visits=new Map;drafts;yours;begun=null;feeding=new Set;scheduled=!1;stopped=!1;awake=!1;stopListening;get original(){return this.visiting.original}get history(){return this.visiting.history}get now(){return this.history.now}get own(){return this.isYours(this.example)||this.whoseIn(this.visiting)!=="page"}get canReset(){return this.own&&!this.isYours(this.example)}get examples(){return[...this.setting.examples,...this.yours]}isYours(e){return this.yours.includes(e)}sources(){return[...this.setting.kit.kinds.values()].filter(e=>e.role==="source"&&this.offers(e))}get notice(){return this.said}get tellings(){return this.times}get canUndo(){return this.history.canUndo}get canRedo(){return this.history.canRedo}get undoing(){return this.history.undoing}get redoing(){return this.history.redoing}get whose(){if(this.isYours(this.example))return{is:"yours",...this.phrases.whose.begun};const e=this.whoseIn(this.visiting);return{is:e,...this.phrases.whose[e]}}mine(e){if(this.isYours(e))return!0;const n=this.visits.get(e);if(n)return this.whoseIn(n)==="yours";const s=this.setting.own.get(e);return s!==null&&this.seenOf(this.laidOut(s))!==this.seenOf(this.laidOut(e.text))}open(e){const n=this.opening(e);return n&&this.told("example"),n}opening(e){if(e===this.example)return!1;this.history.close(),this.example=e;const n=this.visits.get(e);return this.visiting=n??this.visit(e,this.setting.own.get(e)),this.begun=this.unpictured(e),this.still=void 0,this.evaluation=new Map,this.runs.clear(),this.last=null,this.feeding.clear(),this.say(this.draft?this.phrases.draftKept:n&&this.canUndo?this.phrases.resumed(this.canReset):this.canReset?this.phrases.kept:this.phrases.opened(e.title)),this.drawn(),this.setting.opened?.(e),this.wake(),!0}get draft(){return this.drafts.get(this.example)}keep(e){if(!e){const n=this.draft!==null;this.drafts.set(this.example,null),n&&this.said===this.phrases.draftKept&&this.tell("");return}this.drafts.set(this.example,e),this.tell(this.phrases.draftKept)}ask(e){const n=this.history.now;this.history.push(this.laidOut(e),void 0,this.phrases.edit.byAnAgent),this.history.now===n?this.tell(this.phrases.byAnAgentTheSame):(this.last={said:this.history.undoing,how:"done",before:this.evaluation},this.say(this.phrases.byAnAgent),this.changed()),this.wake()}tell(e){this.say(e),this.drawn()}stopSaying(e){this.said===e&&(this.said="")}say(e){this.said=e,e&&(this.times+=1)}wake(){this.awake=!0,this.schedule()}stop(){this.stopped=!0,this.stopListening()}begin(e){const{kit:n}=this.setting,s=n.kinds.get(e)?.title??e,o={id:e,kind:e,x:0,y:0,values:{}},a=this.added(s,this.phrases.yours.about(s),Do({nodes:[o],wires:[]},n,{positions:!1}));return this.opening(a),this.tell(this.phrases.yours.begun(a.title)),a}takenIn(e,n){const s=this.seenOf(this.laidOut(n)),o=r=>r===e||r.startsWith(`${e} `)&&/^\d+$/.test(r.slice(e.length+1)),a=this.yours.find(r=>o(r.title)&&this.seenOf(this.laidOut(this.setting.own.get(r)??r.text))===s);if(a)return a;const i=this.added(e,this.phrases.yours.linked,n);return this.setting.own.set(i,n),i}added(e,n,s){this.refreshed();const o=Zs(e,new Set(this.examples.map(r=>r.title))," ");let a=1;for(;this.yours.some(r=>r.slug===`${Yd}${a}`);)a+=1;const i={title:o,slug:`${Yd}${a}`,about:n,text:s};return this.setting.own.set(i,null),this.drafts.set(i,null),this.yours.push(i),this.keepYours(),i}refreshed(){const e=this.setting.yours?.get();e&&this.yours.splice(0,this.yours.length,...e)}rename(e,n){this.refreshed();const s=n.trim(),o=this.yours.find(a=>a===e);!o||!s||s===o.title||(o.title=s,this.keepYours(),this.drawn())}throwAway(e){this.refreshed(),this.isYours(e)&&(e===this.example&&this.opening(this.setting.examples[0]??Ud),this.yours.splice(this.yours.indexOf(e),1),this.visits.delete(e),this.setting.own.set(e,null),this.drafts.set(e,null),this.keepYours(),this.tell(this.phrases.yours.thrownAway(e.title)),this.drawn())}keepYours(){this.setting.yours?.set([...this.yours])}unpictured(e){const{nodes:n}=this.history.now;if(n.length!==1||!this.isYours(e)||this.setting.own.get(e)!==null)return null;const s=n[0];return this.setting.kit.kinds.get(s.kind)?.role==="source"?{example:e,source:s.id}:null}picture(){const e=this.begun,n=e&&this.evaluation.get(e.source);if(!e||e.picture===void 0&&n?.state==="waiting"||(this.begun=null,e.example!==this.example))return null;if(e.picture!==void 0)return e.picture;const s=!this.history.canUndo&&n?.state==="done"?this.painting(e.source):null;if(!s)return null;const o=Is(s.blueprint,this.setting.kit);return this.visiting={original:o,history:this.historyOf(o)},this.visits.set(this.example,this.visiting),this.begun={...e,picture:s.put.added},this.changed(),null}painting(e){const{kit:n}=this.setting;for(const s of this.nextFor(e).filter(o=>n.kinds.get(o.kind)?.role==="paint")){const o={id:on(this.history.now,s.kind),kind:s.kind,x:0,y:0,values:s.values},a=[{from:{node:e,pin:s.from},into:s.into},...s.also?[s.also]:[]],i=a.map(l=>this.lastGiven(l.from));if(this.ranAlone(o,a,i)?.state!=="done")continue;const r=this.putting(o,a[0].from,s.into,Zi,s.also);if(r)return r}return null}laidOut(e){const{blueprint:n,placed:s}=Un(e,this.setting.kit);return s?n:Is(n,this.setting.kit)}edit(e,n){this.step(e,void 0,n)}step(e,n,s,o=!1){const a=this.history.now,i=this.history.joins(n);if(this.history.push(e,n,s),this.history.now===a)return this.drawn();const r=i&&!this.history.joins(n),l=i?this.last:null;this.last=r?null:{said:this.history.undoing,how:"done",before:l?.before??this.evaluation,judged:l?.judged??{moved:o,troubled:!1,from:a}},this.say(""),this.changed(),this.stepsTold(a,this.history.now)}stepsTold(e,n){const{kit:s}=this.setting,o=r=>new Set(r.nodes.filter(l=>!["dial","note"].includes(s.kinds.get(l.kind)?.role??"")).map(l=>l.id)),a=o(e),i=o(n);for(const r of i)a.has(r)||(this.feeding.add(r),this.told("step-added"));for(const r of a)i.has(r)||this.told("step-removed")}told(e){this.setting.told?.(e)}undo(){if(!this.history.canUndo)return;const e=this.history.undoing;this.history.undo(),this.last={said:e,how:"undone",before:this.evaluation},this.say(this.phrases.undone(e)),this.changed(),this.told("undo")}redo(){if(!this.history.canRedo)return;const e=this.history.redoing;this.history.redo(),this.last={said:e,how:"redone",before:this.evaluation},this.say(this.phrases.redone(e)),this.changed()}reset(){if(this.isYours(this.example))return;const e=this.history.now;this.history.push(this.original,void 0,this.phrases.edit.reset);const n=this.history.now!==e;n&&(this.last={said:this.history.undoing,how:"done",before:this.evaluation}),this.say(this.phrases.backToThePage),this.changed(),n&&this.told("reset")}write(e,n,s,o){const a=this.history.now,i=`${e}\0${n}`,r=this.writtenAs(e,n);if(a.nodes.find(l=>l.id===e)?.values[n]!==s){const l=ga(a,e,n,s),h=this.refitted(l,e,n);this.step(h?.blueprint??l,i,void 0,r==="dial"),h&&this.tell(h.said)}o&&(this.history.joins(i)&&this.told(r),this.history.close())}writtenAs(e,n){const s=this.setting.kit.kinds.get(this.history.now.nodes.find(a=>a.id===e)?.kind??"");if(s?.role==="dial")return"dial";const o=s?.inputs.find(a=>a.name===n)?.editor;return typeof o=="object"&&o.kind==="text"&&o.pasted===!0?"own":"choice"}add(e,n,s,o){const a={id:on(this.history.now,e),kind:e,x:n.x,y:n.y,values:{}},i=Ra(this.history.now,a,o);return this.edit(s?bt(i,{from:s.from,to:{node:a.id,pin:s.pin}}):i),a.id}follow(e,n,s=Zi){const o={id:on(this.history.now,n.kind),kind:n.kind,x:0,y:0,values:n.values};return this.put(o,{node:e,pin:n.from},n.into,s,n.also)}putAfter(e,n,s=Zi,o){const a=this.history.now,i={id:on(a,n),kind:n,x:0,y:0,values:{}},r=this.setting.kit.kinds.get(a.nodes.find(l=>l.id===e)?.kind??"")?.outputs??[];for(const{name:l}of r.filter(h=>o===void 0||h.name===o)){const h=this.put(i,{node:e,pin:l},void 0,s);if(h)return h}return null}takeOut(e){const n=this.history.now,{kit:s}=this.setting,o=new Set(e),a=u=>{const d=n.wires.filter(m=>m.from.node===u);return d.length>0&&d.every(m=>o.has(m.to.node))},i=n.nodes.filter(u=>!o.has(u.id)&&s.kinds.get(u.kind)?.role==="dial"&&a(u.id)).map(u=>u.id),r=Fx(e.reduce((u,d)=>Rx(u,s,d),n),i),l=new Set(n.wires.map(Jd)),h=r.wires.filter(u=>!l.has(Jd(u)));return this.edit(r),{joined:[...new Set(h.map(u=>u.from.node))].map(u=>({from:u,readers:[...new Set(h.filter(d=>d.from.node===u).map(d=>d.to.node))]})),dials:i}}followable(e){const n=this.setting.kit.kinds.get(this.history.now.nodes.find(s=>s.id===e)?.kind??"");return n!==void 0&&n.role!=="dial"&&n.outputs.length>0}promote(e,n,s){const o=this.evaluation.get(e),a=Bx(this.history.now,this.setting.kit,e,n,o?.state==="done"?o.settled[n]:void 0,s);return a&&this.edit(a.blueprint),a?.dial??null}text(){return Do(this.history.now,this.setting.kit,{positions:!1,names:"all"})}rewrite(e,n=c2){const s=Un(e,this.setting.kit),o=new Map(this.history.now.nodes.map(h=>[h.id,h])),a=s.blueprint.nodes.map(h=>{const c=o.get(h.id);return!c||s.standing.has(h.id)?h:{...h,x:c.x,y:c.y}}),i=a.filter(h=>!o.has(h.id)).map(h=>h.id),r=i.filter(h=>!s.standing.has(h)),l={...s.blueprint,nodes:a};return r.length===0?this.edit(l):this.edit(r.length===a.length?Is(l,this.setting.kit):n(l,r)),i}link(){return this.setting.linkTo(this.example,this.keptOf(this.history.now))}dials(){return Bd(this.history.now,this.setting.kit,this.setting.files.read,this.evaluation)}get report(){const{last:e,evaluation:n}=this;if(!e)return null;if(this.reported?.last===e&&this.reported.evaluation===n)return this.reported.report;const{kit:s}=this.setting,o=this.history.now,a=[...n].some(([r,l])=>l!==e.before.get(r)),i=r2(e,is(o,s,e.before),is(o,s,n),X1(e.before,n),a,this.phrases);return this.reported={last:e,evaluation:n,report:i},i}cards(){return is(this.history.now,this.setting.kit,this.evaluation)}editorsOf(e){const{kit:n,files:s}=this.setting,o=(n.kinds.get(e.kind)?.inputs??[]).filter(a=>n.types.get(a.type)?.writable===!0);return new Map(o.map(a=>[a.name,dn(e,a,n,s.read,this.evaluation)]))}nextFor(e){const{kit:n}=this.setting;return Nx(this.history.now,e,n,this.evaluation).filter(s=>this.offers(n.kinds.get(s.kind)))}offers(e){return e!==void 0&&(e.flag===void 0||this.setting.isOn?.(e.flag)===!0)}put(e,n,s,o,a){const i=this.putting(e,n,s,o,a);return i&&this.edit(i.blueprint),i?.put??null}putting(e,n,s,o,a){const i=this.history.now,r=Dx(i,this.setting.kit,n,e,s),l=r?.blueprint.wires.find(p=>p.to.node===e.id)?.to.pin;if(!r||l===void 0)return null;const h=[{from:n,into:l},...a?[{from:a.from,into:a.into}]:[]],c=r.blueprint.wires.find(p=>p.from.node===e.id)?.from.pin,u=r.readers.length>0&&c!==void 0&&this.changesNothing(e,h,c),d=u?r.readers:[],m=u?r.blueprint:bt(Ra(i,e),{from:n,to:{node:e.id,pin:l}}),f=a?bt(m,{from:a.from,to:{node:e.id,pin:a.into}}):m;return{blueprint:o(f,{id:e.id,feeds:h.map(p=>p.from),into:l,readers:d}),put:{added:e.id,readers:d,asBefore:u?[]:r.readers}}}changesNothing(e,n,s){const o=n.map(r=>this.lastGiven(r.from)),a=o.includes(void 0)?void 0:this.ranAlone(e,n,o),i=this.asTable(n[0].from);return a?.state==="done"&&i!==void 0&&rh(i(o[0]),i(a.outputs[s]))}asTable(e){const n=this.typeOf(e),s=n==="table"?o=>o:this.setting.kit.types.get(n??"")?.becomes?.table;return s&&(o=>s(o))}lastGiven(e){const n=this.evaluation.get(e.node);return(n?.state==="done"?n:n?.state==="unknown"?void 0:n?.was)?.outputs[e.pin]}typeOf(e){const{kit:n}=this.setting;return n.kinds.get(this.history.now.nodes.find(s=>s.id===e.node)?.kind??"")?.outputs.find(s=>s.name===e.pin)?.type}ranAlone(e,n,s){const{kit:o,files:a}=this.setting,i=n.map((h,c)=>({name:String(c),label:"",type:this.typeOf(h.from)??""})),r={name:rs,title:"",role:"source",shelf:"",summary:"",inputs:[],outputs:i,run:()=>({outputs:Object.fromEntries(s.map((h,c)=>[String(c),h]))})},l={nodes:[{id:rs,kind:rs,x:0,y:0,values:{}},e],wires:n.map((h,c)=>({from:{node:rs,pin:String(c)},to:{node:e.id,pin:h.into}}))};return Fa(l,{kinds:new Map(o.kinds).set(rs,r),types:o.types},{read:a.read}).get(e.id)}refitted(e,n,s){const{kit:o}=this.setting,a=e.nodes.find(f=>f.id===n),i=a&&o.kinds.get(a.kind);if(!a||!i?.refit)return null;const r=e.wires.filter(f=>f.to.node===n),l=Object.fromEntries(Object.entries(a.values).filter(([f])=>!r.some(p=>p.to.pin===f))),h=this.evaluation.get(n),c=i.refit(s,l,h?.state==="done"||h?.state==="failed"?h.inputs:{});if(!c)return null;const u=f=>f.title??o.kinds.get(f.kind)?.title??f.kind;let d=e;const m=[];for(const[f,p]of Object.entries(c.values)){const g=r.find(x=>x.to.pin===f);if(!g){d=ga(d,n,f,p);continue}const w=e.nodes.find(x=>x.id===g.from.node),b=w!==void 0&&o.kinds.get(w.kind)?.role==="dial",v=e.wires.every(x=>x.from.node!==g.from.node||x.to.node===n&&x.to.pin===f);if(!w||!b||!v)return{blueprint:e,said:this.phrases.leftAsking(u(a),w?u(w):g.from.node,b)};const k=p??i.inputs.find(x=>x.name===f)?.initial;d=ga(d,w.id,"value",k),m.push(this.phrases.dialSet(u(w),k===void 0?"":String(k)))}return{blueprint:d,said:this.phrases.refit(c.was,c.now,m)}}visit(e,n,s=!1){const o=this.laidOut(e.text),a=n?this.laidOut(n):o,i={original:o,history:this.historyOf(a),...s&&n&&{linked:a}};return this.visits.set(e,i),i}historyOf(e){return new Jx(e,(n,s)=>this.same(n,s),(n,s)=>Kx(n,s,this.naming,this.phrases.edit))}whoseIn({original:e,history:n,linked:s}){const o=this.seenOf(n.now);return o===this.seenOf(e)?"page":s&&o===this.seenOf(s)?"link":"yours"}keptOf(e){return Do(e,this.setting.kit,{positions:this.kept.positions,names:"kept"})}seenOf(e){return Do(e,this.setting.kit,{positions:this.kept.positions})}naming={title:e=>e.title??this.setting.kit.kinds.get(e.kind)?.title??e.kind,dial:e=>this.setting.kit.kinds.get(e.kind)?.role==="dial",input:(e,n,s)=>{const{kit:o,files:a}=this.setting;if(this.naming.dial(n)){const h=Bd(e,o,a.read,this.evaluation).find(c=>c.node===n.id);return{label:h?.label??this.naming.title(n),editor:h?.editor??{kind:"text"}}}const i=o.kinds.get(n.kind)?.inputs.find(h=>h.name===s);if(!i)return{label:s,editor:{kind:"text"}};const r=typeof i.editor=="function"?void 0:i.editor?.kind,l=dn(n,i,o,a.read,this.evaluation);return{label:i.label,editor:l,listed:l.kind==="choice"&&r!=="column"&&r!=="values"}}};same(e,n){return yx(e,n)&&this.kept.beside?.(e)===this.kept.beside?.(n)}changed(){this.setting.own.set(this.example,this.own?this.keptOf(this.history.now):null),this.drawn(),this.schedule()}heard(){if(!this.setting.told)return;const{last:e}=this;if(!e?.judged)return;const{judged:n}=e,{kit:s}=this.setting,o=this.history.now,{moved:a,trouble:i}=l2(is(o,s,e.before),is(o,s,this.evaluation));a.size>0&&!n.moved&&(n.moved=!0,this.told("answer-moved")),i&&!n.troubled&&(n.troubled=!0,this.told("trouble"));for(const r of this.feeding)[...a].some(l=>o2(r,l,n.from,o,this.evaluation))&&(this.feeding.delete(r),this.told("step-feeds-answer"))}schedule(){this.scheduled||this.stopped||!this.awake||(this.scheduled=!0,setTimeout(()=>{if(this.scheduled=!1,this.stopped)return;const e=this.evaluation;this.evaluation=Fa(this.history.now,this.setting.kit,{read:this.setting.files.read},e);for(const[s,o]of this.evaluation)o.state==="done"&&o!==e.get(s)&&this.runs.set(s,(this.runs.get(s)??0)+1);this.ran||=[...this.evaluation.values()].every(s=>s.state!=="waiting"),this.heard();const n=this.picture();this.drawn(),n!==null&&this.pictured(n)},0))}}class hh{open=null;get kind(){return this.open?.kind??null}toggle(e,n,s=()=>{}){const o=this.open;if(o?.close(),o?.kind===e)return;let a=!0;const i={kind:e,close:()=>{}};i.close=n(()=>{a&&(a=!1,s(!1),this.open=null)}),this.open=i,s(!0)}close(){return this.open?(this.open.close(),this.open=null,!0):!1}}function d2(t,e,n){const s=new Set,o=[e];for(let a=o.pop();a!==void 0;a=o.pop()){if(a===n)return!0;if(!s.has(a)){s.add(a);for(const i of t.wires)i.to.node===a&&o.push(i.from.node)}}return!1}function eo(t,e,n){if(n.from.node===n.to.node)return"a node cannot feed itself";const s=h=>t.nodes.find(c=>c.id===h),o=h=>e.kinds.get(s(h)?.kind??""),a=h=>s(h)?.title??o(h)?.title??h;if(o(n.to.node)?.role==="dial")return"a dial is turned by hand, and takes no wire";const i=o(n.from.node)?.outputs.find(h=>h.name===n.from.pin),r=o(n.to.node)?.inputs.find(h=>h.name===n.to.pin);if(!i||!r)return"there is no such pin";const l=h=>e.types.get(h)?.label??h;return Ft(e,i.type,r.type)?d2(t,n.from.node,n.to.node)?`that would make a circle: ${a(n.from.node)} needs ${a(n.to.node)} already`:null:`${l(i.type)} cannot go into ${r.label||r.name}, which takes ${l(r.type)}`}function Qi(t,e,n,s){const o=g=>t.nodes.find(w=>w.id===g),a=g=>e.kinds.get(o(g)?.kind??""),i=g=>({wires:[],plain:null,refused:g});for(const g of[n,s])if(!a(g.node))return i(`there is no kind of node called ${o(g.node)?.kind??g.node}`);const r=n.pin===void 0?(a(n.node)?.outputs??[]).map(g=>g.name):[n.pin],l=s.pin===void 0?(a(s.node)?.inputs??[]).map(g=>g.name):[s.pin];if(r.length===0)return i(`${a(n.node)?.title} gives nothing to run a conduit from`);if(l.length===0)return i(`${a(s.node)?.title} takes nothing`);const h=r.flatMap(g=>l.map(w=>({from:{node:n.node,pin:g},to:{node:s.node,pin:w}}))),c=h.map(g=>eo(t,e,g)),u=g=>t.wires.find(w=>w.to.node===g.to.node&&w.to.pin===g.to.pin),d=g=>u(g)?.from.node===g.from.node&&u(g)?.from.pin===g.from.pin,m=h.filter((g,w)=>c[w]===null),f=m.filter(g=>!d(g));if(f.length===0)return i(m.length>0?"it feeds it there already":c[0]??"nothing fits");const p=f.filter(g=>!u(g));return{wires:f,plain:f.length===1?f[0]??null:p.length===1?p[0]??null:null,refused:null}}function u2(t,e,n){const[s]=n;if(!s)return{asked:"",choices:[]};const o=m=>t.nodes.find(f=>f.id===m),a=m=>e.kinds.get(o(m)?.kind??""),i=m=>o(m)?.title??a(m)?.title??o(m)?.kind??m,r=m=>a(m.from.node)?.outputs.find(f=>f.name===m.from.pin),l=m=>r(m)?.label||m.from.pin,h=m=>a(m.to.node)?.inputs.find(f=>f.name===m.to.pin)?.label||m.to.pin,c={outs:new Set(n.map(m=>m.from.pin)).size>1,ins:new Set(n.map(m=>m.to.pin)).size>1},[u,d]=[i(s.from.node),i(s.to.node)];return{asked:c.outs?`What of ${u} feeds ${c.ins?"which input":h(s)} of ${d}?`:`Which input of ${d} does ${u} feed?`,choices:n.map(m=>{const f=t.wires.find(g=>g.to.node===m.to.node&&g.to.pin===m.to.pin),p=e.types.get(r(m)?.type??"")?.colour;return{label:c.outs&&c.ins?`${l(m)} → ${h(m)}`:c.outs?l(m):h(m),said:f?`in place of ${i(f.from.node)}`:"nothing feeds it yet",...p!==void 0&&{colour:p}}})}}const ie={name:100,tab:50,out:44,seam:3,pad:32,port:17,line:12,said:15,between:16,channel:38,lane:10,curve:7};function m2(t,e){const[n]=t;if(!n)return 0;if(e<n.top-ie.between/2)return-1;const s=t.findIndex(o=>e<o.top+o.height+ie.between/2);return s<0?t.length:s}const Ln=t=>Math.round(t*10)/10,Ho=({x:t,y:e})=>`${Ln(t)} ${Ln(e)}`,Kd=(t,e)=>Ln(t.x)===Ln(e.x)&&Ln(t.y)===Ln(e.y),cl=(t,e)=>Math.hypot(e.x-t.x,e.y-t.y),Vd=(t,e,n)=>{const s=cl(t,e)||1;return{x:t.x+(e.x-t.x)*n/s,y:t.y+(e.y-t.y)*n/s}},f2=(t,e,n)=>Math.abs((e.x-t.x)*(n.y-e.y)-(e.y-t.y)*(n.x-e.x))>1e-6;function Xd(t,e){const n=t.filter((h,c)=>c===0||!Kd(h,t[c-1])),s=n.filter((h,c)=>c===0||c===n.length-1||f2(n[c-1],h,n[c+1])),[o,...a]=s;if(!o||a.length===0)return"";const i=[`M${Ho(o)}`];let r=o;const l=h=>{Kd(r,h)||i.push(`L${Ho(h)}`),r=h};return a.forEach((h,c)=>{const u=s[c],d=a[c+1];if(!d)return l(h);const m=Math.min(e,cl(u,h)/2,cl(h,d)/2);l(Vd(h,u,m)),r=Vd(h,d,m),i.push(`Q${Ho(h)} ${Ho(r)}`)}),i.join(" ")}function Xp(t,e){return t.split(`
`).flatMap(n=>n.split(" ").reduce((s,o)=>{const a=s.at(-1);return a!==void 0&&`${a} ${o}`.length<=e?s[s.length-1]=`${a} ${o}`:s.push(o),s},[]))}const Zd={source:"SRC",step:"STEP",statistic:"STAT",paint:"VIEW",dial:"DIAL",note:"NOTE"},p2=5,g2=/[−-]?\d+(?:\.\d+)?/;function w2(t,e,n){const s=e.kinds.get(t.kind);if(n?.state==="unknown"||!s)return"???";if(n?.state==="failed")return"ERR";if(n?.state==="missing")return"---";if(n?.state!=="done")return"···";if(s.role==="dial"){const a=t.values.value,i=typeof a=="boolean"?a?"yes":"no":String(a??"");return i!==""&&i.length<=p2?i:Zd.dial}const o=s.outputs.flatMap(a=>a.name in n.outputs?[e.types.get(a.type)?.describe(n.outputs[a.name])??""]:[]);for(const a of[...o,n.said]){const i=g2.exec(a)?.[0];if(i)return i}return Zd[s.role]}const qo={room:16,lines:4},y2=t=>{const e=Xp(t.trim(),qo.room).filter(n=>n!=="");return e.length>qo.lines?[...e.slice(0,qo.lines-1),`${e[qo.lines-1]}…`]:e};function b2(t,e,n,s,o){const a=n.kinds.get(t.kind),i=s.get(t.id),r=b=>n.types.get(b??"")?.colour??"--dim",l=b=>{const v=e.nodes.find(k=>k.id===b?.from.node);return r(n.kinds.get(v?.kind??"")?.outputs.find(k=>k.name===b?.from.pin)?.type)},h=new Map(e.wires.filter(b=>b.to.node===t.id).map(b=>[b.to.pin,b])),c=[...new Set(e.wires.filter(b=>b.from.node===t.id).map(b=>b.from.pin))],u=w2(t,n,i);if(!a)return{ins:[...h].map(([b,v])=>({pin:b,said:b,colour:l(v)})),outs:c.map(b=>({pin:b,said:u,colour:"--dim",figure:!0})),rows:[]};const d=a.inputs.filter(b=>h.has(b.name)).map(b=>({pin:b.name,said:b.label||b.name,colour:l(h.get(b.name))})),[m]=a.outputs,f=a.outputs.filter(b=>c.includes(b.name)).map(b=>({pin:b.name,said:b.label||b.name,colour:r(b.type)})),p=m?a.outputs.length>1&&f.length>0?f:[{pin:m.name,said:u,colour:r(m.type),figure:!0}]:[],g=i?.state==="done"?i.settled:{},w=(a.role==="dial"?[]:a.inputs).flatMap(b=>{if(h.has(b.name))return[];const[v,k,x]=[{pin:b.name,label:b.label||b.name},t.values[b.name],g[b.name]];return a.role==="note"?y2(String(k??"")).map(S=>({pin:b.name,label:"",value:S,how:"written"})):k!==void 0?[{...v,value:cn(dn(t,b,n,o,s),k),how:"written"}]:x!==void 0?[{...v,value:String(x),how:"settled"}]:b.initial===void 0&&!b.optional?[{...v,value:"—",how:"missing"}]:[]});return{ins:d,outs:p,rows:w}}const v2=({points:t})=>t.reduce((e,n,s)=>e+(s>0?Math.abs(n.x-(t[s-1]?.x??0))+Math.abs(n.y-(t[s-1]?.y??0)):0),0);function k2(t){const e=new Map(t.modules.map(o=>[o.id,o])),n=new Map,s=(o,a)=>{const i=n.get(o);if(i!==void 0)return i;const r=e.get(o),l=t.conduits.filter(({wire:u})=>u.to.node===o&&!a.has(u.from.node)),h=l.length>0?Math.max(...l.map(u=>s(u.wire.from.node,new Set([...a,o]))+v2(u))):r?.x??0,c=Math.round(h+(r?.width??0));return n.set(o,c),c};return new Map(t.conduits.map(({wire:o})=>[o,s(o.from.node,new Set)]))}const $2=2,zo=12,Qd=t=>t.length>0?t.reduce((e,n)=>e+n,0)/t.length:void 0,eu=t=>`${t.from.node}\0${t.from.pin}`;function Zp(t,e=new Map,n=new Map){const s=Yp(t),o=new Map(t.nodes.map((E,P)=>[E.id,P])),a=t.wires.filter(E=>o.has(E.from.node)&&o.has(E.to.node)),i=E=>s.get(E)??0,r=E=>i(E.to.node)>i(E.from.node),l=new Map,h=new Map,c=new Map,u=(E,P)=>{h.get(P)?.includes(E)||(h.set(P,[...h.get(P)??[],E]),c.set(E,[...c.get(E)??[],P]))};for(const E of a){const P=eu(E),_=l.get(P)??{key:P,node:E.from.node,wires:[],passes:new Map};if(l.set(P,_),_.wires.push(E),!r(E))continue;let le=E.from.node;for(let J=i(E.from.node)+1;J<i(E.to.node);J+=1){const ne=_.passes.get(J)??`\0${P}\0${J}`;_.passes.has(J)||(_.passes.set(J,ne),s.set(ne,J),o.set(ne,o.size)),u(le,ne),le=ne}u(le,E.to.node)}const d=[...new Set([...o.keys()].map(i))].sort((E,P)=>E-P),m=E=>[...o.keys()].filter(P=>i(P)===E),f=new Map,p=(E,P)=>{const _=new Set;for(const ne of m(E)){let re=n.get(ne);if(re!==void 0){for(;_.has(re);)re+=1;f.set(ne,re),_.add(re)}}const le=m(E).filter(ne=>!n.has(ne)).map(ne=>({id:ne,wish:Qd((P.get(ne)??[]).flatMap(re=>f.has(re)?[f.get(re)]:[]))??f.get(ne)}));le.sort((ne,re)=>(ne.wish??1/0)-(re.wish??1/0)||(o.get(ne.id)??0)-(o.get(re.id)??0));let J=0;for(const{id:ne,wish:re}of le){let ce=Math.max(re===void 0?J:Math.ceil(re-.5),J);for(;_.has(ce);)ce+=1;f.set(ne,ce),J=ce+1}};for(const E of d)p(E,h);for(let E=0;E<$2;E+=1){for(const P of[...d].reverse())p(P,c);for(const P of d)p(P,h)}const g=[...new Set(f.values())].sort((E,P)=>E-P),w=E=>g.indexOf(f.get(E)??0),b=E=>e.get(E)??{ins:[...new Set(a.filter(P=>P.to.node===E).map(P=>P.to.pin))],outs:[...new Set(a.filter(P=>P.from.node===E).map(P=>P.from.pin))],rows:0},v=(E,P)=>E.length<=1?ie.pad/2:(ie.pad-ie.port)/2+Math.max(0,E.indexOf(P))*ie.port,k=({ins:E,outs:P,rows:_})=>{const le=Math.max(E.length,P.length);return Math.max(ie.pad+_*ie.line+ie.said,le>2?ie.pad-ie.port+(le-1)*ie.port:0)},x=g.map((E,P)=>Math.max(ie.pad,...t.nodes.filter(_=>w(_.id)===P).map(_=>k(b(_.id))))+ie.between),S=x.map((E,P)=>x.slice(0,P).reduce((_,le)=>_+le,0)),$=E=>S[w(E)]??0,M=E=>$(E)+ie.pad/2,I=new Map;for(const E of l.values())I.set(E.key,$(E.node)+v(b(E.node).outs,E.wires[0]?.from.pin??""));const C=(E,P)=>P-1===i(E.node)?I.get(E.key)??0:M(E.passes.get(P-1)??E.node),N=new Map;for(const E of a)N.set(E,$(E.to.node)+v(b(E.to.node).ins,E.to.pin));const j=(E,P)=>[...E.wires.filter(_=>r(_)&&i(_.to.node)===P+1).map(_=>N.get(_)??0),...E.passes.has(P+1)?[M(E.passes.get(P+1))]:[]],F=new Map;for(const E of d){const P=[...l.values()].flatMap(J=>{const[ne,re]=[C(J,E+1),j(J,E)];return(E===i(J.node)||J.passes.has(E))&&re.some(Oe=>Oe!==ne)?[{key:J.key,from:ne,rises:(Qd(re)??ne)<ne}]:[]}),[_,le]=[P.filter(J=>J.rises).sort((J,ne)=>J.from-ne.from),P.filter(J=>!J.rises).sort((J,ne)=>ne.from-J.from)];F.set(E,[..._,...le].map(J=>J.key))}const G=({ins:E,outs:P})=>ie.name+(E.length>0?ie.tab+ie.seam:0)+(P.length>0?ie.seam+ie.out:0),T=new Map(d.map(E=>[E,Math.max(0,...t.nodes.filter(P=>i(P.id)===E).map(P=>G(b(P.id))))])),B=E=>T.get(E)??0,q=new Map;let H=0;for(const E of d)q.set(E,H),H+=B(E)+Math.max(ie.channel,((F.get(E)?.length??0)+1)*ie.lane);const D=E=>q.get(E)??0,Z=E=>D(E+1)-D(E)-B(E),ae=(E,P)=>{const _=F.get(P)??[];return D(P)+B(P)+(_.indexOf(E.key)+1)*Z(P)/(_.length+1)},z=a.map(E=>{const P=l.get(eu(E)),[_,le]=[i(E.from.node),i(E.to.node)],J={x:D(_)+B(_),y:I.get(P.key)??M(E.from.node)};if(!r(E)){const[ce,Oe]=[{x:D(le),y:N.get(E)??M(E.to.node)},$(E.to.node)-ie.between/2];return{wire:E,points:[J,{x:J.x+zo,y:J.y},{x:J.x+zo,y:Oe},{x:ce.x-zo,y:Oe},{x:ce.x-zo,y:ce.y},ce]}}const ne=[J];let re=J.y;for(let ce=_;ce<le;ce+=1){const Oe=ce+1===le?N.get(E)??re:M(P.passes.get(ce+1));Oe!==re&&ne.push({x:ae(P,ce),y:re},{x:ae(P,ce),y:Oe}),re=Oe}return{wire:E,points:[...ne,{x:D(le),y:re}]}}),W=(E,P)=>Object.fromEntries(P.map(_=>[_,$(E)+v(P,_)])),se=t.nodes.map(E=>{const[P,_]=[i(E.id),b(E.id)];return{id:E.id,column:d.indexOf(P),row:w(E.id),x:D(P),y:$(E.id),width:B(P),ins:W(E.id,_.ins),outs:W(E.id,_.outs)}});return{width:se.length>0?Math.max(...se.map(E=>E.x+E.width)):0,height:Math.max(0,x.reduce((E,P)=>E+P,0)-ie.between),rows:x.map((E,P)=>({top:S[P]??0,height:E-ie.between})),modules:se,conduits:z}}function x2({blueprint:t,kit:e,evaluation:n,chosen:s=null,pointed:o=null,lineage:a=null,runs:i=new Map,changed:r=new Set,set:l=new Map,read:h=()=>"",joining:c,put:u,moving:d}){const m=new Map(t.nodes.map(T=>[T.id,b2(T,t,e,n,h)])),f=Zp(t,new Map([...m].map(([T,B])=>[T,{ins:B.ins.map(q=>q.pin),outs:B.outs.map(q=>q.pin),rows:B.rows.length}])),u),p=new Map(f.modules.map(T=>[T.id,T])),g=new Map(t.nodes.map(T=>[T.id,T])),w=new Set(f.conduits.map(({wire:T})=>T.from.node)),b=k2(f),v=T=>i.get(T)?`${i.get(T)%2}`:null,k=f.conduits.map(({wire:T,points:B})=>{const q=g.get(T.from.node),H=e.kinds.get(q?.kind??"")?.outputs.find(ae=>ae.name===T.from.pin)?.type??"value",D=Xd(B,ie.curve),Z=["lc-conduit",n.get(T.from.node)?.state==="done"?"":"idle",v(T.from.node)?`flow-${v(T.from.node)}`:"",(a?a.has(T.to.node):s!==null&&(T.from.node===s||T.to.node===s))?"near":"",c?.lifted?.node===T.to.node&&c.lifted.pin===T.to.pin?"lifted":""];return L("g",{class:Z.filter(Boolean).join(" "),"data-key":`wire:${T.to.node}.${T.to.pin}:${T.from.node}.${T.from.pin}`,style:`--pin: var(${e.types.get(H)?.colour??"--dim"}); --lc-step: ${p.get(T.from.node)?.column??0}; --lc-from: ${b.get(T)??0}`},L("path",{class:"lc-line",d:D}),L("path",{class:"lc-stream",d:D}),L("path",{class:"lc-pulse",d:D,pathLength:100}))}),x=(T,B)=>[c?.into.get(T)?.includes(B)?"fits":"",c?.over?.node===T&&c.over.pin===B?"over":""],S=(T,B,q)=>B.length>0?L("span",{class:T},B.map(H=>L("i",{class:["lc-tab",H.figure?"lc-figure":"",...T==="lc-ins"?x(q,H.pin):[]].filter(Boolean).join(" "),"data-pin":H.pin,style:`--pin: var(${H.colour})`},H.said))):null,$=ei(t,e),M=t.nodes.map(T=>{const B=e.kinds.get(T.kind),q=n.get(T.id),H=$t(q,T.kind,void 0,$.has(T.id)),D=p.get(T.id),Z=m.get(T.id),z=[T.title!==void 0&&B!==void 0&&T.title!==B.title||B?.role==="dial"?B?.title:"",l.get(T.id)??H.said].filter(Boolean).join(" · "),W=["lc-module",`lc-role-${B?.role??"unknown"}`,Z?.ins.length?"":"begins",w.has(T.id)?"":"ends",T.id===s?"chosen":"",T.id===o?"pointed":"",a&&!a.has(T.id)?"aside":"",H.trouble?"trouble":"",$.has(T.id)?"no-answer":"",q?.state==="waiting"?"waiting":"",q?.state==="done"||H.trouble?"":"idle",v(T.id)?`ran-${v(T.id)}`:"",r.has(T.id)?"changed":"",c?.from.node===T.id?"feeds":"",c?.into.has(T.id)?"takes":"",c?.over?.node===T.id?"over":"",d?.node===T.id?"moving":""],se=d?.node===T.id&&D?`; transform: translateY(${d.top-D.y}px)`:"";return L("button",{type:"button",class:W.filter(Boolean).join(" "),"data-key":`node:${T.id}`,"data-node":T.id,"data-column":D?.column??0,"data-row":D?.row??0,"aria-pressed":T.id===s?"true":"false",title:B?.summary??`There is no kind of node called ${T.kind}.`,style:`left: ${D?.x??0}px; top: ${D?.y??0}px; width: ${D?.width??0}px; --lc-step: ${D?.column??0}${se}`},L("span",{class:"lc-pad"},S("lc-ins",Z?.ins??[],T.id),L("span",{class:"lc-name"},L("b",{},T.title??B?.title??T.kind)),S("lc-outs",Z?.outs??[],T.id)),Z?.rows.length?L("span",{class:"lc-told"},Z.rows.map(E=>L("span",{class:["lc-row",E.how,...x(T.id,E.pin)].filter(Boolean).join(" "),"data-pin":E.pin},L("i",{},E.label),L("b",{},E.value)))):null,L("span",{class:"lc-said"},z))}),I=c?p.get(c.from.node):void 0,C=e.kinds.get(g.get(c?.from.node??"")?.kind??"")?.outputs.find(T=>T.name===c?.from.port),N=(()=>{if(!c?.at||!I)return null;const T={x:I.x+I.width,y:I.outs[c.from.port??""]??I.y+ie.pad/2},B=T.x+ie.channel/2;return L("path",{class:"lc-rubber",d:Xd([T,{x:B,y:T.y},{x:B,y:c.at.y},c.at],ie.curve)})})(),j=d?p.get(d.node):void 0,[F,G]=[f.width,f.height];return L("div",{class:["lc-world",s!==null?"tracing":"",c?"joining":""].filter(Boolean).join(" "),style:`width: ${F}px; height: ${G}px${c?`; --join: var(${e.types.get(C?.type??"")?.colour??"--dim"})`:""}`,"data-rows":f.rows.map(T=>`${T.top}:${T.height}`).join(" ")},L("svg",{class:"lc-conduits",width:F,height:G,viewBox:`0 0 ${F} ${G}`,"aria-hidden":"true"},k,N),j?L("i",{class:"lc-slot",style:`left: ${j.x}px; top: ${j.y}px; width: ${j.width}px`}):null,M).html}function tu(t,e,n){return t.nodes.flatMap(s=>{const o=e.kinds.get(s.kind),a=s.title??o?.title??s.kind,i=o?.outputs??[];return i.filter(r=>eo(t,e,{from:{node:s.id,pin:r.name},to:n})===null).map(r=>({node:s.id,pin:r.name,said:i.length>1?`${a} · ${r.label||r.name}`:a}))})}function er(t,e){return JSON.stringify(Zp(t,new Map,e))}function nu(t,e,n){const s=new Map(t.map(i=>[i.id,i.row])),o=t.find(i=>i.id===e);if(!o)return s;const a=t.find(i=>i.id!==e&&i.column===o.column&&i.row===n);return a&&s.set(a.id,o.row),s.set(e,n),s}function S2(t,e,n,s,o,a){const i=s.map(d=>y("button",{type:"button",...d.colour&&{style:`--pin: var(${d.colour})`}},y("strong",{},d.label),...d.said?[y("span",{},d.said)]:[])),r=y("div",{class:"lc-choice",role:"dialog","aria-label":n,style:`left: ${Math.round(e.left)}px; top: ${Math.round(e.top)}px`},y("p",{},n),y("ul",{},...i.map(d=>y("li",{},d))));let l=!0;const h=rt(t.ownerDocument),c=()=>{l&&(l=!1,h(r),r.remove(),t.ownerDocument.removeEventListener("pointerdown",u,!0),a())},u=d=>{r.contains(d.target)||c()};return i.forEach((d,m)=>d.addEventListener("click",()=>{c(),o(m)})),r.addEventListener("keydown",d=>{d.stopPropagation();const m=i.indexOf(t.ownerDocument.activeElement);if(d.key==="Escape")c();else if(d.key==="ArrowDown")i[Math.min(i.length-1,m+1)]?.focus();else if(d.key==="ArrowUp")i[Math.max(0,m-1)]?.focus();else return;d.preventDefault()}),t.append(r),i[0]?.focus(),t.ownerDocument.addEventListener("pointerdown",u,!0),c}const T2=8;function M2(t){const e=t.columns.filter(n=>n.about);return e.length>0?L("ul",{class:"bp-peek-columns"},e.map(n=>L("li",{},L("strong",{},n.name),` ${n.about}`))):null}function Qp(t,e,n){const s=n.types.get(e),o=L("p",{class:"bp-peek-said"},`${s?.label??e}: ${s?s.describe(t):String(t)}`),a=e==="table"?void 0:s?.becomes?.table,i=e==="table"?t:a?a(t):void 0;return L("div",{class:"bp-peek"},o,a?L("p",{},`Wherever ${n.types.get("table")?.label??"a table"} is taken, it is this one:`):null,i?Dp(i,T2):null,i?M2(i):null)}const A2=new Set(["number","text","flag"]);class O2{constructor(e,n){this.kit=e,this.hands=n;const s=y("button",{type:"button",class:"lc-remove",title:"Take this module out of the blueprint (Delete)"},"Remove");s.addEventListener("click",()=>this.shown&&this.hands.remove(this.shown.id)),this.element=y("section",{class:"lc-deck lc-query","aria-label":"The module chosen",hidden:!0},y("p",{class:"lc-deck-head"},y("span",{class:"lc-deck-name"},"Query"),this.title,this.kindSaid,s),y("div",{class:"lc-query-body"},y("div",{class:"lc-query-what"},this.summary,this.said),this.takes,this.gives),this.next),this.gives.addEventListener("click",o=>{const a=o.target.closest(".lc-feed")?.dataset.feed;a!==void 0&&this.shown&&this.hands.feed(this.shown.id,a)})}kit;hands;element;title=y("span",{class:"lc-query-name"});kindSaid=y("span",{class:"lc-query-kind"});summary=y("p",{class:"lc-query-summary"});said=y("p",{class:"lc-query-said"});takes=y("dl",{class:"lc-takes"});gives=y("dl",{class:"lc-gives"});next=y("div",{class:"lc-next",role:"toolbar","aria-label":"What could come next"});rows=new Map;shown=null;offered="";show(e){if(this.element.hidden=e===null,!e){this.shown=null;return}const{node:n,result:s}=e,o=this.kit.kinds.get(n.kind);(this.shown?.id!==n.id||this.shown.kind!==n.kind)&&this.build(n);const a=$t(s,n.kind,e.holder,e.noAnswer);this.title.textContent=n.title??o?.title??n.kind,this.kindSaid.textContent=n.title!==void 0&&o&&n.title!==o.title?o.title:"",this.summary.textContent=o?.summary??`There is no kind of node called ${n.kind}.`,this.said.textContent=e.said??a.said,this.said.classList.toggle("trouble",a.trouble);const i=s?.state==="done"?s.settled:{};for(const r of o?.inputs??[]){const l=this.rows.get(r.name);if(!l)continue;const h=e.from.get(r.name),c=e.editors.get(r.name);l.row.classList.toggle("wired",h!==void 0),c?h?this.showFrom(n,r,l,h):this.showControl(n,r,l,c,i[r.name]):this.showSources(n,r,l,e.sources(r.name),h)}this.showGives(e),this.showNext(e)}build(e){const n=this.kit.kinds.get(e.kind);this.shown={id:e.id,kind:e.kind},this.rows.clear(),this.offered="",this.takes.replaceChildren(...(n?.inputs??[]).map(s=>{const o=y("dd",{}),a=y("i",{class:"lc-port",style:`--pin: var(${this.kit.types.get(s.type)?.colour??"--dim"})`,"aria-hidden":"true"}),i=y("div",{class:"lc-take","data-pin":s.name,title:`${this.kit.types.get(s.type)?.label??s.type}${s.hint?` — ${s.hint}`:""}`},y("dt",{},a,s.label||s.name),o);return this.rows.set(s.name,{row:i,input:new ti(o),said:""}),i})),this.next.replaceChildren()}stand(e,n,...s){const o=e.input.element,a=o.contains(o.ownerDocument.activeElement);e.input.clear(),o.append(...s),e.said=n,a&&o.querySelector("select, button")?.focus()}showFrom(e,n,s,o){const a=`from\0${o.node}\0${o.said}`;if(s.said===a)return;const i=y("button",{type:"button",class:"lc-from",title:"Go to the module it comes from"},o.said);i.addEventListener("click",()=>this.hands.go(o.node)),this.stand(s,a,i,this.cutPad(e,n))}cutPad(e,n){const s=this.kit.types.get(n.type)?.writable===!0?"the input is written by hand again":"it asks again where it reads from",o=y("button",{type:"button",class:"lc-cut",title:`Take this conduit out: ${s}`,"aria-label":`Take out the conduit into ${n.label||n.name}`},"Cut");return o.addEventListener("click",()=>this.hands.cut(e.id,n.name)),o}showSources(e,n,s,o,a){const i=m=>a!==void 0&&m.node===a.node&&m.pin===a.pin,r=a===void 0||o.some(i)?o:[...o,a],l=`sources\0${r.map(m=>`${m.node}\0${m.pin}\0${m.said}`).join("\0")}`;if(r.length===0)return this.stand(s,l,y("span",{class:"lc-reads-none"},`No module here gives ${this.kit.types.get(n.type)?.label??n.type} yet: Add one.`));s.said!==l&&this.stand(s,l,this.listOf(e,n,r));const h=s.input.element,c=h.querySelector(".lc-reads");if(!c)return;c.selectedIndex=r.findIndex(i)+1;const u=h.querySelector(".lc-cut");if(a&&!u&&h.append(this.cutPad(e,n)),a||!u)return;const d=u.contains(h.ownerDocument.activeElement);u.remove(),d&&c.focus()}listOf(e,n,s){const o=y("select",{class:"lc-reads","aria-label":`Where ${n.label||n.name} reads from`},y("option",{disabled:!0},"Choose…"),...s.map(a=>y("option",{},a.said)));return o.addEventListener("change",()=>{const a=s[o.selectedIndex-1];a&&this.hands.readFrom(e.id,n.name,{node:a.node,pin:a.pin})}),o}showControl(e,n,s,o,a){s.said="";const i=o.kind==="choice"||o.kind==="flag",r=a??n.initial,l=n.label||n.name,h=this.kit.kinds.get(e.kind)?.role,c=()=>{const u=y("button",{type:"button",class:"lc-promote",title:"Put it on the board, as a dial","aria-label":`Put ${l} on the board as a dial`},"Dial");return u.addEventListener("click",()=>this.hands.promote(e.id,n.name)),[u]};s.input.show({editor:o,value:e.values[n.name]??(i?n.initial:void 0),options:{style:"inline",optional:n.optional===!0||!i&&n.initial!==void 0,...r!==void 0&&{settled:String(r)},label:l,changed:(u,d)=>this.hands.write(e.id,n.name,u,d)},...A2.has(n.type)&&h!=="dial"&&n.dial!==!1&&{beside:c}})}showGives({node:e,result:n,feeding:s,holder:o}){const i=(this.kit.kinds.get(e.kind)?.outputs??[]).map(r=>{const l=n?.state==="done"&&r.name in n.outputs?Qp(n.outputs[r.name],r.type,this.kit):L("p",{class:"bp-peek-said"},$t(n,e.kind,o).said||"It has not run yet."),h=L("i",{class:"lc-port",style:`--pin: var(${this.kit.types.get(r.type)?.colour??"--dim"})`,"aria-hidden":"true"}),c=L("button",{type:"button",class:"lc-feed","data-feed":r.name,"aria-pressed":String(s===r.name),title:"Run a conduit from it: the module pressed next is what it feeds"},"Feed");return L("div",{class:"lc-give","data-key":`give:${r.name}`,"data-pin":r.name},L("dt",{},h,r.label||r.name,c),L("dd",{class:"lc-peek"},l)).html});ni(this.gives,i.join("")),this.gives.hidden=i.length===0}showNext({node:e,next:n}){const s=n.map(o=>o.label).join("\0");this.next.hidden=n.length===0,s!==this.offered&&(this.offered=s,this.next.replaceChildren(y("span",{class:"lc-next-said"},"Next"),...n.map(o=>{const a=y("button",{type:"button",title:`Add it, wired from this module: ${this.kit.kinds.get(o.kind)?.title??o.kind}`},o.label);return a.addEventListener("click",()=>this.hands.follow(e.id,o.label)),a})))}}const E2="Press a module to ask what it takes and gives. Drag the port at its end onto another module to feed it.",I2="Press the module it should feed: those that can take it are lit. Escape, or Feed again, lets it go.",su="Moved: everything else stays where it stood. Tidy hands the layout back to the display.",Go={below:"Already alone on the last row: there is no row below it to put it on.",above:"Already alone on the first row: there is no row above it to put it on."},ou=4,au=28,iu=14,_o=t=>String(t).padStart(2,"0"),An=t=>t.length>1?`${t.slice(0,-1).join(", ")} and ${t.at(-1)}`:t[0]??"",Vt=new Map,C2=["examples","new","text","help"],N2=[["Press a module","to ask what it does, what it takes and what it gives: its inputs are written there, and a table is chosen from a list of what could feed it, which says what does."],["The line at the top","says what was just done, or what to do next. Pressed where it is cut short, it shows the whole of it."],["Drag the port at a module's end","onto the module it should feed: the display finds the input that takes it, and asks where several could. Let go where nothing stands, it offers what could take it."],["Drag the port a conduit arrives at","to lift it: onto another module, or off into nothing, which takes it out."],["How is this worked out?","under a picture of the board chooses the module that works it out, and lights the conduits the picture stands on, while the rest stand back, for as long as that module is the one chosen."],["Drag a module","up or down its column to stand it on another row; with Alt, the arrows do it for the one chosen. Its column is the flow's to say. Tidy hands the layout back to the display."],["Feed","beside an output does the same pad by pad: the module pressed next is fed. Cut, beside an input, takes its conduit out."],["Next","offers what could come after the module chosen: a press puts it in after it, wired and written. A step that changes nothing yet, keeping every row until a value is chosen on it, goes into the flow: whatever read the module reads it, and the answers after it move together when the value is chosen. One that would change an answer at once, or makes something else of what it is given, a picture, a statistic, is fed beside it."],["Dial","beside a value puts it on the board; a dial is turned there, or where it is chosen."],["Words of your own","go under a picture in its caption, written where its module is asked, and in a note, added by Add: type note. Both are said on the board as you write them, a note among the pictures, where the blueprint has it: right after the picture chosen as you add it, if one is, and the keyboard in its box; its module shows the first of its words."],["A module ringed in dashes","changes no answer: what it gives goes to no picture on the board, so nothing done to it changes one until a conduit takes it on the way to one."],["Add","adds a module of any kind, put in after the one chosen as Next puts it, where it takes what that one gives, unless that is a picture or a dial; Remove, or Delete, takes the one chosen out, and joins again the flow it stood in: whatever read it reads what fed it, and a dial that turned nothing else goes with it; Undo, or Ctrl+Z, brings it back."],["Undo, or Ctrl+Z,","takes back the last thing done, which it names, pointed at, and the line says once it has; Ctrl+Z in a field too: all that was typed into the field at once, or, in a box of several lines, the line being typed, or a paste. Redo, or Ctrl+Shift+Z, does it again."],["Under the dials","is what the last thing done did, until the next: each figure it changed, as it is now and as it was, then the pictures drawn again. A light marks each module and each picture whose answer it changed, and a figure it changed says under it what it was. ↶ Undo there takes it back, and Redo, there in its place, does it again."],["Reset","goes back to the blueprint as the page wrote it. Beside it is whose the one open is: the page's own; from a link, as a link carried it, until you change it; or yours, which this browser keeps and ● marks among the Examples."],["New","on the whole window, begins a blueprint of your own: choose where its data comes from, and it opens with a picture of it on the board. This browser keeps it, and Examples lists it among yours, to rename or throw away."],["What moves along a conduit","is what flows; the brighter pulse is what ran again, which is only what follows the dial that was turned. Flow puts the stream to rest."],["Full display","gives it the whole window; ← Back to the page, Escape or the browser's Back gives the page back, where you were. ⤢ there hides the browser's own frame too, where it can."],["Escape","lets go of one thing at a time: a menu, a question or a panel, then a conduit being run or a module carried, then the keyboard in a field of the module asked, then the module chosen, then the browser's full screen ⤢ took, and last the whole window. A browser that keeps Escape to itself gives its full screen back first."],["Text","is the blueprint as it is written, for whatever the pads do not reach, opened at the line of the module chosen: what is typed there is kept, not applied, when it is put away, until Apply writes it or Throw away lets it go. Apply writes nothing while a line cannot be read, and says which; it leaves every module on the row it stood on, and finds a place for what is new. The workbench is a flag away: flags lcars off."]];class j2{constructor(e){this.setting=e,this.work=new lh(e,()=>this.render(),{positions:!1,beside:i=>er(i,this.layoutOf(i))},void 0,i=>this.pictured(i)),this.query=new O2(e.kit,{write:(i,r,l,h)=>this.work.write(i,r,l,h),promote:(i,r)=>this.promote(i,r),go:i=>this.choose(i),follow:(i,r)=>this.follow(i,r),remove:i=>this.remove(i),feed:(i,r)=>this.feed(i,r),cut:(i,r)=>this.cut(i,r),readFrom:(i,r,l)=>this.readFrom({from:l,to:{node:i,pin:r}})}),this.board=new Ql({turn:(i,r,l)=>this.work.write(i,"value",r,l),find:i=>{this.setting.told?.("traced"),this.choose(i)},trace:i=>{this.setting.told?.("traced"),this.trace(i)},point:i=>this.point(i),pointHow:i=>this.point(hn(this.work.now,this.setting.kit,i)??i),rename:(i,r)=>this.work.edit(Pa(this.work.now,i,r)),undo:()=>this.work.undo(),redo:()=>this.work.redo()});const n=(i,r,l,h)=>{const c=y("button",{type:"button",class:`lc-key lc-key-${i}`,title:l,"aria-label":l},y("span",{class:"lc-key-code","aria-hidden":"true"}),r);return c.addEventListener("click",h),c};this.keys={examples:n("examples","Examples","Open another blueprint here: one of the page's examples, or one of your own",()=>this.toggleExamples()),new:n("new","New","New: begin a blueprint of your own, from where its data comes from",()=>this.toggleNew()),text:n("text","Text","The blueprint as text, to read, copy or write",()=>this.toggleText()),help:n("help","Help","Help: how this display is worked",()=>this.toggleHelp()),undo:n("undo","Undo","Undo (Ctrl+Z)",()=>this.work.undo()),redo:n("redo","Redo","Redo (Ctrl+Shift+Z)",()=>this.work.redo()),reset:n("reset","Reset","Reset the blueprint to what the page wrote",()=>this.work.reset()),tidy:n("tidy","Tidy","Tidy: hand the layout back to the display, every module where it would stand of itself",()=>this.arrange(Vt,"Tidied: the layout is the display's again.",void 0,"Tidy")),flow:n("flow","Flow","The flow along the conduits, seen flowing: pressed, it rests",()=>this.toggleFlow()),full:n("full","Full display","Full display: give the display the whole window (Esc gives the page back)",()=>this.focus.enter(this.keys.full)),back:n("back","← Back to the page","Back to the page (Esc)",()=>this.focus.leave()),browserFull:n("browser-full","⤢ Whole screen","Whole screen: hide the browser's own frame too",()=>this.focus.toggleBrowserFull())};for(const i of C2)this.keys[i].setAttribute("aria-expanded","false");const s=(i,r,l,h)=>{const c=y("button",{type:"button",class:`lc-flip lc-flip-${i}`,title:l,"aria-label":l},r);return c.addEventListener("click",()=>this.flip(h)),c};this.flips=[s("back","◀","The blueprint before this one",-1),s("on","▶","The next blueprint",1)];const o=(...i)=>y("span",{class:"lc-rail","aria-hidden":"true"},...i.map(r=>y("i",{class:r}))),a=y("div",{class:"lc-side",role:"toolbar","aria-label":"Blueprint"},this.keys.back,this.keys.examples,this.keys.new,n("add","Add","Add a module: a source, a step, a picture, a note",()=>this.add()),this.keys.undo,this.keys.redo,this.keys.reset,this.whose,this.keys.tidy,this.keys.text,n("link","Link","Copy a link to the blueprint as it is now",()=>{this.share()}),this.keys.help,this.keys.flow,this.keys.browserFull,this.keys.full,this.fill);this.body=y("div",{class:"lc-body"},y("div",{class:"lc-work"},this.status,y("section",{class:"lc-deck lc-flow","aria-label":"The blueprint, as a schematic"},y("p",{class:"lc-deck-head"},y("span",{class:"lc-deck-name"},"Schematic"),this.counted),this.schematic),this.query.element),y("section",{class:"lc-deck lc-readings","aria-label":"The board: dials and pictures"},y("p",{class:"lc-deck-head"},y("span",{class:"lc-deck-name"},"Board")),this.board.element)),this.element=y("div",{class:"lcars","data-bench":"lcars"},y("div",{class:"lc-top"},y("div",{class:"lc-top-side","aria-hidden":"true"},y("span",{},"LCARS")),y("div",{class:"lc-top-body"},y("div",{class:"lc-headline"},this.title,y("p",{class:"lc-sub"},this.flips[0],this.count,this.flips[1])),this.about),y("span",{class:"lc-elbow","aria-hidden":"true"}),y("div",{class:"lc-bar"},o("a wide","b","c thin"),this.lights,o("d","a"))),y("div",{class:"lc-main"},y("span",{class:"lc-elbow","aria-hidden":"true"}),y("div",{class:"lc-bar"},o("c wide","a","d thin","b","c")),a,this.body));for(const[i,r]of Object.entries(ie))this.element.style.setProperty(`--lc-${i}`,`${r}px`);this.focus=new Sp(this.element,{title:()=>this.work.example.title,dismiss:()=>this.dismiss(),home:()=>this.schematic,wake:()=>this.wake(),changed:()=>this.focusChanged(),entered:()=>this.setting.told?.("full")}),this.focusChanged(),this.watched=typeof IntersectionObserver=="function"?new IntersectionObserver(i=>{for(const r of i)this.onScreen=r.isIntersecting;this.showFlow()}):void 0,this.watched?.observe(this.element),this.showFlow(),this.listen(),this.work.still&&this.board.showStill(this.work.still),this.tellAbout(),this.render()}setting;element;work;chosen=null;reveal=null;traced=null;pointed=null;closeMenu=null;running=null;letGo=null;swallow=!1;stood=new WeakMap;last=Vt;moving=null;flowing=!0;onScreen=!0;watched;title=y("p",{class:"lc-title"});count=y("span",{class:"lc-count"});about=y("p",{class:"lc-about"});lights=y("span",{class:"lc-lights","aria-hidden":"true"});schematic=y("div",{class:"lc-schematic",tabindex:0,role:"group","aria-label":"The schematic: the blueprint's modules and conduits"});counted=y("span",{class:"lc-deck-said"});fill=y("span",{class:"lc-fill","aria-hidden":"true"});body;status=y("p",{class:"lc-status","aria-live":"polite"});query;board;keys;flips;whose=y("span",{class:"lc-whose"});focus;panels=new hh;open(e){e!==this.work.example&&(this.forgetHand(),this.last=Vt,this.work.open(e),this.tellAbout(),this.focus.relabel())}dismiss(){if(this.closeMenu)return this.closeMenu(),!0;if(this.panels.close())return!0;if(this.running)return this.endRun(),!0;if(this.moving)return this.letGo?.(),this.moving=null,this.render(),!0;const e=document.activeElement?.closest("input, select, textarea, [contenteditable]");if(e&&this.element.contains(e)){if(this.query.element.contains(e))return this.schematic.focus({preventScroll:!0}),!0;if(!this.focus.open)return!1}return this.chosen!==null?(this.choose(null),!0):!1}ask(e){this.forgetHand(),this.work.ask(e),this.say()}forgetHand(){this.letGo?.(),this.closeMenu?.(),this.element.querySelector(".wb-examples, .wb-text, .lc-help")?.contains(document.activeElement)&&this.schematic.focus({preventScroll:!0}),this.panels.close(),this.running=null,this.moving=null,this.pointed=null,this.chosen=null,this.reveal=null,this.swallow=!1}putAway(){this.closeMenu?.(),this.panels.kind!=="text"&&this.panels.close(),!(!this.running&&!this.moving)&&(this.letGo?.(),this.running=null,this.moving=null,this.render())}wake(){this.work.wake()}placed(){}stop(){this.work.stop(),this.watched?.disconnect(),this.forgetHand(),this.focus.stop()}tellAbout(){const{title:e,about:n}=this.work.example,{examples:s}=this.work,o=s.indexOf(this.work.example);this.title.textContent=e||"Blueprint",this.about.textContent=n,this.about.title=n,this.about.hidden=!n,this.count.textContent=s.length>1&&o>=0?`Blueprint ${o+1} of ${s.length}`:"Blueprint";const a=this.keys.examples.querySelector(".lc-key-code");a&&(a.textContent=o>=0?`${_o(o+1)}-${_o(s.length)}`:"")}render(){const e=this.element.contains(document.activeElement),{work:n}=this;this.chosen!==null&&!n.now.nodes.some(a=>a.id===this.chosen)&&(this.chosen=null),this.drawSchematic(),this.showQuery(),this.reveal&&n.evaluation.has(this.reveal.node)&&this.revealList(),(n.ran||!n.still)&&this.board.show(n.dials(),n.cards(),this.traced?.picture,n.report),this.keys.undo.disabled=!n.canUndo,this.keys.redo.disabled=!n.canRedo,this.keys.reset.disabled=!n.canReset;const s=n.examples.length>1;this.keys.examples.hidden=!s;for(const a of this.flips)a.hidden=!s;Ba(this.keys.undo,n.undoing?`Undo: ${n.undoing} (Ctrl+Z)`:"Undo (Ctrl+Z)"),Ba(this.keys.redo,n.redoing?`Redo: ${n.redoing} (Ctrl+Shift+Z)`:"Redo (Ctrl+Shift+Z)");const o=n.whose;this.whose.title!==o.about&&(this.whose.dataset.whose=o.is,this.whose.textContent=o.said,this.whose.title=o.about),this.keys.tidy.disabled=er(n.now,this.put())===er(n.now,Vt),this.say(),e&&Xl(this.element,this.schematic)}drawSchematic(){const{now:e,evaluation:n,runs:s}=this.work,o=new Map(this.work.dials().map(r=>[r.node,r.said])),a=this.joining(),{moving:i}=this;ni(this.schematic,x2({blueprint:e,kit:this.setting.kit,evaluation:n,chosen:this.chosen,pointed:this.pointed,lineage:this.tracing(),runs:s,changed:this.work.report?.changed,set:o,read:this.setting.files.read,put:i?.rows??this.put(),...a&&{joining:a},...i&&{moving:i}})),this.schematic.classList.toggle("blank",e.nodes.length===0),this.counted.textContent=`${e.nodes.length} ${e.nodes.length===1?"module":"modules"} · ${e.wires.length} ${e.wires.length===1?"conduit":"conduits"}`,this.fill.textContent=`${_o(e.nodes.length)}-${_o(e.wires.length)}`,this.lights.replaceChildren(...e.nodes.map(r=>y("i",{class:n.get(r.id)?.state??"idle"})))}showQuery(){const{kit:e}=this.setting,n=this.work.now,s=n.nodes.find(l=>l.id===this.chosen);if(!s)return this.query.show(null);const o=this.work.dials().find(l=>l.node===s.id),a=new Map(n.wires.flatMap(l=>{const h=n.nodes.find(m=>m.id===l.from.node),c=h&&e.kinds.get(h.kind);if(l.to.node!==s.id||!h)return[];const u=c?.outputs.find(m=>m.name===l.from.pin),d=h.title??c?.title??h.kind;return[[l.to.pin,{node:h.id,pin:l.from.pin,said:(c?.outputs.length??0)>1&&u?`${d} · ${u.label}`:d}]]})),i=this.work.evaluation.get(s.id),r=i?.state==="blocked"?n.nodes.find(l=>l.id===i.by):void 0;this.query.show({node:s,result:i,from:a,editors:o?new Map([["value",o.editor]]):this.work.editorsOf(s),sources:l=>tu(n,e,{node:s.id,pin:l}),next:this.work.nextFor(s.id),...o&&{said:`on the board: ${o.said}`},...r&&{holder:r.title??e.kinds.get(r.kind)?.title??r.kind},noAnswer:ei(n,e).has(s.id),...this.running&&!this.running.held&&this.running.from.node===s.id&&{feeding:this.running.from.port}})}say(e){const n=e??(this.running&&!this.running.held?I2:this.work.notice||E2);n!==this.status.textContent&&this.status.classList.remove("whole"),this.status.textContent=n,this.status.title=n}choose(e){this.chosen=e,this.render(),e!==null&&this.inView(e)}inView(e){[...this.schematic.querySelectorAll("[data-node]")].find(n=>n.dataset.node===e)?.scrollIntoView?.({block:"nearest",inline:"nearest"})}trace(e){const n=hn(this.work.now,this.setting.kit,e),s=n??e;if(!this.work.now.nodes.some(a=>a.id===s))return;const o=n===null?`Nothing works out ${this.titleOf(e)} yet: feed its module from another.`:`${this.titleOf(e)} is ${n===e?"drawn by its own module":`worked out by ${this.titleOf(n)}`}, lit with the conduits it stands on.`;this.traced=n===null?null:{picture:e,by:n,said:o},this.chosen=s,this.work.tell(o),this.inView(s)}tracing(){const{traced:e}=this,n=e&&e.by===this.chosen&&!this.running?Vl(this.work.now,e.picture):null;return(!n||n.size===0)&&(e&&this.work.stopSaying(e.said),this.traced=null),this.traced&&n}point(e){e!==this.pointed&&(this.pointed=e,this.drawSchematic())}follow(e,n){const s=this.work.nextFor(e).find(a=>a.label===n),o=s&&this.work.follow(e,s);o&&this.stepPut(o,e)}stepPut(e,n){this.choose(e.added);const s=this.titleOf(e.added),o=this.titleOf(n),a=e.readers.map(l=>this.titleOf(l)),i=e.asBefore.map(l=>this.titleOf(l)),r=a.length>0?`${s}: put in after ${o}; ${An(a)} now ${a.length===1?"reads":"read"} it.`:i.length>0?`${s}: added beside ${o}, wired from it; nothing reads it yet, and ${An(i)} ${i.length===1?"reads":"read"} ${o} as before.`:`${s}: added, wired from ${o}.`;this.work.tell(`${r} What could come after it is offered in turn.`)}addedAlone(e,n){this.choose(e);const{kit:s}=this.setting,o=this.work.now,a=this.kindOf(e),i=h=>o.wires.some(c=>c.to.node===e&&c.to.pin===h),r=(a?.inputs??[]).filter(h=>s.types.get(h.type)?.writable!==!0&&h.initial===void 0&&h.optional!==!0&&!i(h.name)),l=r.filter(h=>tu(o,s,{node:e,pin:h.name}).length>0);if(r.length===0)return this.work.tell(`${n} added.`);if(l.length===0)return this.work.tell(`${n} added: no module here gives it ${s.types.get(r[0]?.type??"")?.label??"what it reads"} yet.`);this.work.tell(`${n} added: choose where it reads its ${An(l.map(h=>h.label||h.name))} from in the ${l.length===1?"list":"lists"} below.`),this.reveal={node:e,pin:l[0]?.name??""},this.revealList()}revealList(){const{reveal:e}=this;e&&(e.node===this.chosen&&this.query.element.querySelector(`.lc-take[data-pin="${e.pin}"] .lc-reads`)?.scrollIntoView?.({block:"nearest"}),(e.node!==this.chosen||this.work.evaluation.has(e.node))&&(this.reveal=null))}promote(e,n){this.work.promote(e,n,{x:0,y:0})!==null&&this.work.tell("On the board now, as a dial: turn it there.")}remove(e){const n=new Map(this.work.now.nodes.map(l=>[l.id,this.titleOf(l.id)])),s=l=>n.get(l)??l,{joined:o,dials:a}=this.work.takeOut([e]),i=`Undo brings ${a.length>0?"them":"it"} back.`;if(o.length===0)return this.work.tell(`Taken out, with its conduits${a.length>0?`, and ${An(a.map(s))}, which turned nothing else`:""}. ${i}`);const r=o.map(({from:l,readers:h})=>`${An(h.map(s))} now ${h.length===1?"reads":"read"} ${s(l)}`);this.work.tell(`${s(e)}: taken out; ${r.join("; ")}${a.length>0?`; ${An(a.map(s))}, which turned nothing else, went with it`:""}. ${i}`)}offer(e){const{kit:n}=this.setting,s=this.body.getBoundingClientRect();let o=hl({left:8,top:8},s.width,Es(this.body));o.cramped&&s.height>0&&(this.body.scrollIntoView?.({block:"nearest",behavior:"instant"}),o=hl({left:8,top:8},s.width,Es(this.body)));const a=e?null:this.chosen,i=a!==null&&this.work.followable(a)?a:null,r=this.element.ownerDocument.defaultView?.matchMedia?.("(pointer: coarse)").matches??!1,[l,h]=r?["tapping the search to narrow it","a tap elsewhere"]:["typing to narrow it","Escape"];this.say(e?`Choose what it feeds, ${l}; ${h} lets the conduit go.`:i!==null?`Choose what comes after ${this.titleOf(i)}, ${l}; ${h} closes the menu. It goes in after it, as Next puts what it offers.`:`Choose what to add, ${l}; ${h} closes the menu. What it needs is run to it once it is there.`),this.closeMenu=qp(this.body,{kinds:new Map([...n.kinds].filter(([,c])=>this.work.offers(c))),types:n.types},{left:o.left,top:o.top,...s.height>0&&{height:o.height},side:o.side},e&&{type:e.type,side:"output"},({kind:c,pin:u})=>{if(i!==null){const m=this.work.putAfter(i,c.name);if(m)return this.stepPut(m,i)}const d=c.role==="note";this.addedAlone(this.work.add(c.name,{x:0,y:0},e&&u!==void 0?{pin:u,from:{node:e.node,pin:e.pin}}:void 0,d&&a!==null?a:void 0),c.title),d&&this.query.element.querySelector('.lc-take[data-pin="text"] textarea')?.focus()},()=>{this.closeMenu=null,this.say()},void 0,void 0,()=>this.setting.told?.("search-none"))}add(){if(this.closeMenu)return this.closeMenu();this.offer()}put(){const e=this.work.now,n=this.layoutOf(e);return this.stood.set(e,n),this.last=n,n}layoutOf(e){return this.stood.get(e)??(e===this.work.original?Vt:this.last)}laid(){const e=[...this.schematic.querySelectorAll("[data-node]")].map(o=>({id:o.dataset.node??"",column:Number(o.dataset.column),row:Number(o.dataset.row),y:Number.parseFloat(o.style.top)||0})),s=(this.schematic.querySelector(".lc-world")?.dataset.rows??"").split(" ").filter(Boolean).map(o=>({top:Number(o.split(":")[0]),height:Number(o.split(":")[1])}));return{modules:e,rows:s}}arrange(e,n,s=n,o=""){const a=this.work.now,i={...a};this.stood.set(i,e),this.work.edit(i,o),this.work.tell(this.work.now===a?s:n)}carry(e,n){const s=e.clientY,o=this.laid(),a=o.modules.find(i=>i.id===n);a&&this.track(i=>{if(!this.moving&&Math.abs(i.clientY-s)<ou)return;this.moving||this.closeMenu?.();const r=a.y+i.clientY-s,l=m2(o.rows,r+ie.pad/2);this.moving={node:n,top:r,rows:l===a.row?this.put():nu(o.modules,n,l),changed:l!==a.row},this.drawSchematic(),this.say("Let go to stand it on this row. A module keeps its column: the flow says which.")},i=>{const{moving:r}=this;return r?(this.moving=null,i.type==="pointercancel"||!r.changed?this.render():this.arrange(r.rows,su,(r.rows.get(n)??a.row)>a.row?Go.below:Go.above,`${this.titleOf(n)} put on another row`),!0):!1})}nudge(e){const n=this.laid(),s=n.modules.find(o=>o.id===this.chosen);s&&this.arrange(nu(n.modules,s.id,s.row+e),su,e>0?Go.below:Go.above,`${this.titleOf(s.id)} put on another row`)}track(e,n){const s=this.element.ownerDocument,o=a=>{this.letGo?.(),n(a)&&(this.swallow=!0,setTimeout(()=>this.swallow=!1,0))};s.addEventListener("pointermove",e),s.addEventListener("pointerup",o),s.addEventListener("pointercancel",o),this.letGo=()=>{s.removeEventListener("pointermove",e),s.removeEventListener("pointerup",o),s.removeEventListener("pointercancel",o),this.letGo=null}}kindOf(e){return this.setting.kit.kinds.get(this.work.now.nodes.find(n=>n.id===e)?.kind??"")}titleOf(e){return this.work.now.nodes.find(n=>n.id===e)?.title??this.kindOf(e)?.title??e}under(e){return e.lifted?La(this.work.now,e.lifted.to,"input"):this.work.now}joining(){const{running:e}=this;if(!e)return null;const n=this.under(e),s=new Map(n.nodes.flatMap(o=>{const a=[...new Set(Qi(n,this.setting.kit,e.from,{node:o.id}).wires.map(i=>i.to.pin))];return a.length>0?[[o.id,a]]:[]}));return{from:{node:e.from.node,port:e.from.port},into:s,...e.at&&{at:e.at},...e.over&&{over:e.over},...e.lifted&&{lifted:e.lifted.to}}}endAt(e){if(!(e instanceof Element)||!this.schematic.contains(e))return null;const n=e.closest("[data-node]")?.dataset.node,s=e.closest(".lc-ins .lc-tab, .lc-row")?.dataset.pin;return n===void 0?null:{node:n,...s!==void 0&&{pin:s}}}pressed(e){if(this.swallow=!1,e.button!==0||this.running)return;const n=e.target.closest(".lc-tab"),s=e.target.closest("[data-node]")?.dataset.node,o=n?.dataset.pin;if(s===void 0)return;if(!n||o===void 0)return e.pointerType==="touch"?void 0:this.carry(e,s);const a=n.closest(".lc-ins")!==null,i=a?this.work.now.wires.find(c=>c.to.node===s&&c.to.pin===o):void 0;if(a&&!i)return;const r=n.classList.contains("lc-figure")&&(this.kindOf(s)?.outputs.length??0)>1,l=i?{node:i.from.node,pin:i.from.pin,port:i.from.pin}:{node:s,port:o,...!r&&{pin:o}};try{n.releasePointerCapture?.(e.pointerId)}catch{}const h={x:e.clientX,y:e.clientY};this.track(c=>{if(!this.running){if(Math.hypot(c.clientX-h.x,c.clientY-h.y)<ou)return;this.closeMenu?.(),this.running={from:l,lifted:i??null,held:!0}}this.runTo(c)},c=>this.running?.held?(c.type==="pointercancel"?this.endRun():(this.runTo(c),this.drop(this.running.over??null,{x:c.clientX,y:c.clientY})),!0):!1)}runTo(e){const{running:n}=this;if(!n)return;const s=this.element.ownerDocument,o=this.schematic.getBoundingClientRect();o.width>0&&e.clientX>o.right-au?this.schematic.scrollLeft+=iu:o.width>0&&e.clientX<o.left+au&&(this.schematic.scrollLeft-=iu);const a=this.schematic.querySelector(".lc-world")?.getBoundingClientRect();n.at={x:Math.round(e.clientX-(a?.left??0)),y:Math.round(e.clientY-(a?.top??0))},n.over=this.endAt(s.elementFromPoint?.(e.clientX,e.clientY)??e.target),this.drawSchematic();const{over:i}=n;if(!i)return this.say(n.lifted?"Let go on a module to feed it instead, or where nothing stands to take the conduit out.":"Let go on a module that is lit to feed it, or where nothing stands for what could come next.");const r=Qi(this.under(n),this.setting.kit,n.from,i),l=this.titleOf(i.node);this.say(r.plain?`Let go to feed ${this.inputSaid(r.plain)} of ${l}.`:r.wires.length>0?`Let go, and say which input of ${l} it feeds.`:`Not there: ${r.refused}.`)}inputSaid(e){return this.kindOf(e.to.node)?.inputs.find(s=>s.name===e.to.pin)?.label||e.to.pin}outputSaid(e){const n=this.kindOf(e.from.node)?.outputs??[],s=n.find(o=>o.name===e.from.pin);return n.length>1?`${this.titleOf(e.from.node)} (${s?.label||e.from.pin})`:this.titleOf(e.from.node)}drop(e,n){const{running:s}=this;if(!s)return;const o=this.under(s);if(this.running=null,!e&&s.lifted)return this.work.edit(o,this.cutSaid(s.lifted)),this.work.tell("Conduit taken out. Undo brings it back.");if(!e){this.render();const i=this.kindOf(s.from.node)?.outputs.find(r=>r.name===s.from.port);s.held&&i&&this.offer({node:s.from.node,pin:i.name,type:i.type});return}const a=Qi(o,this.setting.kit,s.from,e);if(a.plain)return this.join(o,a.plain,s.lifted);if(this.render(),a.wires.length===0)return this.work.tell(`Not wired: ${a.refused}.`);this.askWhich(o,a.wires,s.lifted,n)}join(e,n,s){if(s!==null&&s.from.node===n.from.node&&s.from.pin===n.from.pin&&s.to.node===n.to.node&&s.to.pin===n.to.pin)return this.render();this.work.edit(bt(e,n),this.feedsSaid(n)),this.choose(n.to.node),this.work.tell(this.fedSaid(n))}readFrom(e){this.work.edit(bt(this.work.now,e),this.feedsSaid(e)),this.work.tell(this.fedSaid(e))}fedSaid(e){return`${this.outputSaid(e)} now feeds ${this.inputSaid(e)} of ${this.titleOf(e.to.node)}.`}feedsSaid(e){return`${this.outputSaid(e)} feeds ${this.inputSaid(e)} of ${this.titleOf(e.to.node)}`}cutSaid(e){return`conduit into ${this.inputSaid(e)} of ${this.titleOf(e.to.node)} taken out`}askWhich(e,n,s,o){const{asked:a,choices:i}=u2(e,this.setting.kit,n),r=this.body.getBoundingClientRect();this.say("Say which, at the pads; Escape lets the conduit go."),this.closeMenu=S2(this.body,{left:Math.max(8,Math.min(o.x-r.left,r.width-260))+this.body.scrollLeft,top:Math.max(8,o.y-r.top)+this.body.scrollTop},a,i,l=>{const h=n[l];h&&this.join(e,h,s)},()=>{this.closeMenu=null,this.say()})}feed(e,n){const{running:s}=this;this.closeMenu?.(),this.running=s&&!s.held&&s.from.node===e&&s.from.pin===n?null:{from:{node:e,pin:n,port:n},lifted:null,held:!1},this.render()}cut(e,n){this.work.edit(La(this.work.now,{node:e,pin:n},"input"),this.cutSaid({to:{node:e,pin:n}})),this.work.tell("Conduit taken out. Undo brings it back.")}endRun(){this.letGo?.(),this.running=null,this.render()}toggleText(){this.toggle("text",e=>ah(this.body,{text:this.work.text(),draft:this.work.draft,kit:this.setting.kit,chosen:this.chosen===null?[]:[this.chosen]},{applied:n=>this.rewrite(n),kept:n=>this.work.keep(n)},e)),this.panels.kind==="text"&&this.setting.told?.("text")}rewrite(e){this.last=new Map(this.laid().modules.map(n=>[n.id,n.row])),this.work.rewrite(e)}toggle(e,n){const s=this.keys[e];this.panels.toggle(e,n,o=>s.setAttribute("aria-expanded",String(o))),this.panels.kind===e&&this.body.lastElementChild?.scrollIntoView?.({block:"nearest"})}async share(){const e=this.work.link();try{await this.setting.copy(e),this.work.tell("A link to this blueprint, as it is now, is copied: whoever opens it sees it so.")}catch{this.work.tell(e)}}toggleExamples(){const{work:e}=this;this.toggle("examples",n=>eh(this.body,e.examples,e.example,s=>this.open(s),n,s=>e.mine(s),{isYours:s=>e.isYours(s),rename:(s,o)=>this.rename(s,o),throwAway:s=>this.throwAway(s)}))}toggleNew(){const e=this.work.sources().map(n=>({kind:n.name,title:n.title,summary:n.summary,shelf:n.shelf}));this.toggle("new",n=>Tp(this.body,e,s=>this.begin(s),n))}begin(e){this.forgetHand(),this.last=Vt,this.work.begin(e),this.tellAbout(),this.focus.relabel(),this.choose(this.work.now.nodes[0]?.id??null)}pictured(e){this.focus.open&&this.board.reveal(e)}rename(e,n){this.work.rename(e,n),this.tellAbout(),this.focus.relabel()}throwAway(e){const n=e===this.work.example;n&&(this.forgetHand(),this.last=Vt),this.work.throwAway(e),this.tellAbout(),n&&this.focus.relabel()}flip(e){const{examples:n}=this.work,s=n.indexOf(this.work.example),o=n[(s+e+n.length)%n.length];o&&this.open(o)}toggleHelp(){this.toggle("help",e=>th(this.body,{label:"How this display is worked",lines:N2,className:"lc-help"},e))}toggleFlow(){this.flowing=!this.flowing,this.showFlow()}showFlow(){this.element.classList.toggle("flowing",this.flowing&&this.onScreen),this.keys.flow.setAttribute("aria-pressed",String(this.flowing))}focusChanged(){const{open:e}=this.focus;e||this.putAway(),this.board.onTheWholeWindow(e),this.keys.back.hidden=!e,this.keys.new.hidden=!e,this.keys.full.hidden=e,this.keys.browserFull.hidden=!e||!this.focus.browserFullOffered,this.keys.browserFull.setAttribute("aria-pressed",String(this.focus.browserFull))}listen(){this.status.addEventListener("click",()=>this.status.classList.toggle("whole")),this.schematic.addEventListener("pointerdown",e=>this.pressed(e)),this.schematic.addEventListener("click",e=>{if(this.swallow)return void(this.swallow=!1);if(this.running)return this.drop(this.endAt(e.target),{x:e.clientX,y:e.clientY});const n=e.target?.closest("[data-node]");this.choose(n?.dataset.node&&n.dataset.node!==this.chosen?n.dataset.node:null)}),this.element.addEventListener("keydown",e=>{if(e.key==="Escape"){!e.defaultPrevented&&!e.isComposing&&this.dismiss()&&e.preventDefault();return}const n=a=>{const i=e.target.closest(a);return i!==null&&i!==this.element},s=n("[role=dialog]")?"panel":n("input, select, textarea, [contenteditable]")?"field":"canvas",o=ih(e,s);if(o==="undo")this.work.undo();else if(o==="redo")this.work.redo();else{if(s!=="canvas")return;if((e.key==="Delete"||e.key==="Backspace")&&this.chosen!==null)this.remove(this.chosen);else if(e.altKey&&(e.key==="ArrowDown"||e.key==="ArrowUp")&&this.chosen!==null)this.nudge(e.key==="ArrowDown"?1:-1);else return}e.preventDefault()})}}const L2={name:"lcars",flags:[{name:"lcars",description:"the blueprints as a starship's display: modules on a grid and pads to press, conduits run and modules moved by hand"}],benches:{lcars:t=>new j2(t)}},_e={N:1,S:2,E:4,W:8};function eg(t){const{width:e,height:n,cells:s,links:o}=t,a=e*n-1,i=new Map([[0,-1]]),r=[0];for(let h=0;h<r.length;h+=1){const c=r[h];if(c===a)break;const u=c%e,d=Math.floor(c/e),m=s[c],f=[];m&_e.E&&u+1<e&&f.push(c+1),m&_e.W&&u>0&&f.push(c-1),m&_e.N&&d+1<n&&f.push(c+e),m&_e.S&&d>0&&f.push(c-e);const p=o.get(c);p!==void 0&&o.get(p)===c&&f.push(p);for(const g of f)i.has(g)||(i.set(g,c),r.push(g))}if(!i.has(a))return null;const l=[];for(let h=a;h!==-1;h=i.get(h))l.unshift({x:h%e,y:Math.floor(h/e)});return l}function tg(t){const e=eg(t);if(!e)return"There is no way out: the only one ran through a sphere that leads nowhere.";const n=e.slice(1).filter((o,a)=>Math.abs(o.x-e[a].x)+Math.abs(o.y-e[a].y)>1).length,s=n===0?"touches no sphere":`jumps through ${n===1?"one sphere":`${n} spheres`}`;return`The way out is ${e.length} rooms long, and ${s}.`}const ru=0x5deece66dn,P2=0xbn,lu=(1n<<48n)-1n;class B2{seed;constructor(e){this.seed=(BigInt(e)^ru)&lu}nextInt(e){if((e&-e)===e)return Number(BigInt(e)*BigInt(this.next(31))>>31n);for(;;){const n=this.next(31),s=n%e;if((n-s+(e-1)|0)>=0)return s}}next(e){return this.seed=this.seed*ru+P2&lu,Number(BigInt.asIntN(32,this.seed>>BigInt(48-e)))}}const hu=16,F2=[["N","E","W","S"],["W","S","E","N"],["S","E","W","N"]],R2={N:[0,1,"S"],S:[0,-1,"N"],E:[1,0,"W"],W:[-1,0,"E"]};function ng(t,e,n,{spheres:s=!0}={}){const o=new B2(n),a=new Array(t*e).fill(0),i=new Map,r=[],l=(u,d)=>u+d*t;function h(u,d){r.push({x:u,y:d}),s&&o.nextInt(10)<1&&c(u,d);for(const m of F2[o.nextInt(3)]){const[f,p,g]=R2[m],w=u+f,b=d+p;w<0||b<0||w>=t||b>=e||a[l(w,b)]!==0||(a[l(u,d)]|=_e[m],a[l(w,b)]=_e[g],h(w,b),r.push({x:u,y:d}))}}function c(u,d){const m=o.nextInt(t),f=o.nextInt(e);a[l(m,f)]===0&&(a[l(u,d)]|=hu,a[l(m,f)]=hu,i.set(l(u,d),l(m,f)),i.set(l(m,f),l(u,d)),h(m,f),r.push({x:u,y:d}))}return h(0,0),a[l(0,0)]|=_e.S,a[l(t-1,e-1)]|=_e.N,{width:t,height:e,cells:a,links:i,path:r}}const Ee=10,Uo=4;function sg(t,{trail:e,way:n}={}){const{width:s,height:o,cells:a,links:i}=t,r=w=>Uo+w*Ee,l=w=>Uo+(o-1-w)*Ee,h=({x:w,y:b})=>[r(w)+Ee/2,l(b)+Ee/2],c=[];for(let w=0;w<o;w+=1)for(let b=0;b<s;b+=1){const v=a[b+w*s];v&_e.S||c.push(`M${r(b)} ${l(w)+Ee}h${Ee}`),v&_e.W||c.push(`M${r(b)} ${l(w)}v${Ee}`),w===o-1&&!(v&_e.N)&&c.push(`M${r(b)} ${l(w)}h${Ee}`),b===s-1&&!(v&_e.E)&&c.push(`M${r(b)+Ee} ${l(w)}v${Ee}`)}const u=new Map;let d=0;const m=[...i].map(([w,b])=>{const v=i.get(b)===w;if(!v)d+=1;else if(!u.has(w)){const S=String.fromCharCode(97+u.size/2%26);u.set(w,S).set(b,S)}const[k,x]=h({x:w%s,y:Math.floor(w/s)});return`<circle class="sphere${v?"":" dead"}" cx="${k}" cy="${x}" r="${Ee*.3}"/><text class="letter" x="${k}" y="${x}">${v?u.get(w):"×"}</text>`}),f=w=>w.map((b,v)=>{const k=w[v-1];return`${k&&Math.abs(b.x-k.x)+Math.abs(b.y-k.y)===1?"L":"M"}${h(b).join(" ")}`}).join(""),p=[];if(n&&p.push(`<path class="way" d="${f(n)}"/>`),e!==void 0&&e>0){const w=t.path.slice(0,e),[b,v]=h(w[w.length-1]);p.push(`<path class="trail" d="${f(w)}"/>`,`<circle class="walker" cx="${b}" cy="${v}" r="${Ee*.22}"/>`)}return`<svg class="maze" role="img" aria-label="${`A ${s} by ${o} maze with ${i.size} sphere${i.size===1?"":"s"}`+(d?`, ${d} leading nowhere`:"")+"."}" viewBox="0 0 ${s*Ee+2*Uo} ${o*Ee+2*Uo}">`+p.join("")+`<path class="walls" d="${c.join("")}"/>`+m.join("")+"</svg>"}const Fn={size:7,seed:543},D2=100;function W2(t){let e,n=0,s=!1,o=null;const a=y("div",{class:"figure"}),i=y("p",{class:"status"}),r=y("output",{},String(Fn.size)),l=y("input",{type:"range",min:5,max:30,step:1,value:Fn.size,oninput:()=>f()}),h=y("input",{type:"number",value:Fn.seed,onchange:()=>f()}),c=y("input",{type:"checkbox",checked:!0,onchange:()=>f()}),u=y("button",{type:"button",onclick:()=>o?g():p()},"walk the camera"),d=y("button",{type:"button",onclick:()=>w()},"show the way out");function m(){a.innerHTML=sg(e,{trail:n,way:s?eg(e):null})}function f(){g(),n=0,r.textContent=l.value,e=ng(Number(l.value),Number(l.value),Number(h.value),{spheres:c.checked}),i.textContent=tg(e),m()}function p(){n>=e.path.length&&(n=0),u.textContent="stop",o=setInterval(()=>{n+=1,m(),n>=e.path.length&&g()},D2)}function g(){o&&clearInterval(o),o=null,u.textContent="walk the camera"}function w(){s=!s,d.textContent=s?"hide the way out":"show the way out",m()}const b=y("button",{type:"button",onclick:()=>(h.value=String(Math.floor(Math.random()*1e6)),f())},"another"),v=y("div",{class:"dials"},y("label",{},"Rooms a side: ",r,l),y("label",{},"Seed: ",h,b),y("label",{},c," spheres, as on 20 May (unticked: 13 May)"));return t.replaceChildren(y("div",{class:"maze-app"},a,i,y("div",{class:"row"},u,d),v)),f(),g}const H2=()=>{const t=ng(Fn.size,Fn.size,Fn.seed);return`<div class="maze-app"><div class="figure">${sg(t)}</div><p class="status">${tg(t)}</p></div>`},q2={name:"maze",apps:{maze:W2},stills:{maze:H2}};function z2(t,e){let n=Array.from({length:e.length+1},(s,o)=>o);for(let s=1;s<=t.length;s+=1){const o=[s];for(let a=1;a<=e.length;a+=1){const i=(n[a-1]??0)+(t[s-1]===e[a-1]?0:1);o[a]=Math.min(i,(n[a]??0)+1,(o[a-1]??0)+1)}n=o}return n[e.length]??0}function G2(t,e){if(e.includes(t))return t;let n=null,s=1/0;for(const o of e){const a=z2(t,o);a<s&&([n,s]=[o,a])}return n}const _2=/[\p{L}\p{M}\p{N}']+|[.,!?;:]/gu,U2=/\]\([^)]*\)|^---[\s\S]*?\n---|[#*_`>\[\]|]|::[a-z-]+/gm;function Da(t){return t.normalize("NFKC").replace(U2," ").toLowerCase().match(_2)??[]}const Yo=" ";class dl{constructor(e,n){this.memory=n;const s=Da(e),o=new Map;for(const a of s)o.set(a,(o.get(a)??0)+1);this.vocabulary=[...o.keys()],this.commonest=[...o].reduce((a,i)=>a&&a[1]>=i[1]?a:i,null)?.[0]??null;for(let a=1;a<s.length;a+=1)for(let i=1;i<=n&&i<=a;i+=1){const r=s.slice(a-i,a).join(Yo),l=this.followers.get(r)??new Map;l.set(s[a]??"",(l.get(s[a]??"")??0)+1),this.followers.set(r,l)}}memory;vocabulary;commonest;followers=new Map;after(e){for(let n=Math.min(this.memory,e.length);n>=1;n-=1){const s=e.slice(-n),o=this.followers.get(s.join(Yo));if(o)return{context:s,candidates:cu(o)}}return{context:[],candidates:[]}}transitions(){return[...this.followers].filter(([e])=>e.split(Yo).length===this.memory).flatMap(([e,n])=>cu(n).map(s=>({context:e.split(Yo),...s}))).sort((e,n)=>n.probability-e.probability||n.count-e.count)}}function cu(t){const e=[...t.values()].reduce((n,s)=>n+s,0);return[...t].map(([n,s])=>({word:n,count:s,probability:s/e})).sort((n,s)=>s.count-n.count)}function Y2(t,e){let n=e();for(const s of t)if(n-=s.probability,n<=0)return s.word;return t[t.length-1]?.word??null}function du(t){return t.reduce((e,n)=>e===""||/^[.,!?;:]$/.test(n)?e+n:`${e} ${n}`,"")}function og(t,e){if(e<=0)return t.map((o,a)=>({...o,probability:a===0?1:0}));const n=t.map(o=>o.probability**(1/e)),s=n.reduce((o,a)=>o+a,0);return t.map((o,a)=>({...o,probability:(n[a]??0)/s}))}const tr=40,uu=8,nr=t=>`${Math.round(t*100)}%`;function ag(t,e,n){const{context:s,candidates:o}=t.after(e),a=o.slice(0,uu),i=og(o,n).slice(0,uu),r=o.reduce((p,{count:g})=>p+g,0),l=e.slice(0,e.length-s.length),h=`<p class="written">${A(du(l))}${l.length&&s.length?" ":""}${s.length?`<mark>${A(du(s))}</mark>`:""}<span class="caret"></span></p>`,c=a.length?`<ol class="offered">${a.map(({word:p,count:g,probability:w},b)=>{const v=i[b]?.probability??0;return`<li><button type="button" data-word="${A(p)}" title="seen ${g} of ${r} times: ${nr(w)} as learnt"><span class="word">${A(p)}</span><span class="chance" style="--p:${v.toFixed(3)}"></span><span class="figure">${nr(v)}</span></button></li>`}).join("")}</ol>`:`<p class="offered">It never saw anything follow “${A(e[e.length-1]??"")}”. This is where it stops.</p>`,u=p=>s.length===t.memory&&p.context.join(" ")===s.join(" "),d=t.transitions(),m=[...d.filter(u),...d.filter(p=>!u(p))].slice(0,tr).map(p=>`<tr${u(p)?' class="now"':""}><td>${A(p.context.join(" "))}</td><td>${A(p.word)}</td><td>${p.count}</td><td>${nr(p.probability)}</td></tr>`).join(""),f=`<table class="learnt"><caption>What it learnt: ${d.length} transitions between ${t.vocabulary.length} words${d.length>tr?`, the first ${tr} shown`:""}</caption><thead><tr><th>after</th><th>comes</th><th>seen</th><th>chance</th></tr></thead><tbody>${m}</tbody></table>`;return`<div class="next-word">${h}<h4>What may come next</h4>${c}${f}</div>`}const wa="The cat is happy. The dog is glad. The cat sleeps. The dog plays. The cat eats. The dog runs. The car is fast. The car goes far.",J2=350;function K2(t,{site:e}){const n={small:()=>wa,site:()=>e.pages.map($=>$.body).join(`

`),own:()=>c.value};let s=new dl(wa,1),o=Da("the"),a=null;const i=y("div"),r=($,M)=>y("option",{value:$},M),l=y("select",{onchange:()=>w()},r("small","eight short sentences"),r("site","this website"),r("own","your own text")),h=y("select",{onchange:()=>w()},r(1,"one word back"),r(2,"two words back"),r(3,"three words back")),c=y("textarea",{rows:5,hidden:!0,placeholder:"Paste any text here. The longer, the better it pretends.",oninput:()=>w()}),u=y("output",{},"1"),d=y("input",{type:"range",min:0,max:2,step:.1,value:1,oninput:()=>p()}),m=y("input",{type:"text",value:"the",onchange:()=>g()}),f=y("button",{type:"button",onclick:()=>a?k():v()},"write");function p(){u.textContent=d.value,i.innerHTML=ag(s,o,Number(d.value))}function g(){k();const $=Da(m.value).flatMap(M=>G2(M,s.vocabulary)??[]);o=$.length?$:s.commonest?[s.commonest]:[],p()}function w(){c.hidden=l.value!=="own",s=new dl(n[l.value]?.()??wa,Number(h.value)),g()}function b(){const $=Y2(og(s.after(o).candidates,Number(d.value)),Math.random);return $===null?!1:(o=[...o,$],p(),!0)}function v(){f.textContent="stop",a=setInterval(()=>{b()||k()},J2)}function k(){a&&clearInterval(a),a=null,f.textContent="write"}i.addEventListener("click",$=>{const M=$.target?.closest("[data-word]")?.getAttribute("data-word");M&&(o=[...o,M],p())});const x=y("div",{class:"dials"},y("label",{},"It has read",l),y("label",{},"It looks",h),y("label",{},"Temperature: ",u,d),y("label",{},"Start from",m)),S=y("div",{class:"row"},y("button",{type:"button",onclick:()=>{b()}},"next word"),f,y("button",{type:"button",onclick:()=>g()},"start over"));return t.replaceChildren(x,c,S,i),p(),k}const V2=()=>ag(new dl(wa,1),Da("the"),1),X2={name:"next-word",apps:{"next-word":K2},stills:{"next-word":V2}},sr={"string-cache-map":"a WeakMap replacement for string keys, with a bounded cache behind it","async-barrier":"a helper that makes async/await tests say what they wait for","spy-middleware":"a Redux middleware for spying on actions in tests","grunt-frontmatter":"a Grunt task: many files with YAML front matter into one JSON","object-canonical-keys":"always the same array of keys for the same keys, so comparisons stay cheap","async-deferrer":"one function that returns a promise, or resolves it"},mu=160,or=28,ya=t=>t.toLocaleString("en-US");function ar(t,e){const n=Math.max(1,...t.map(e)),s=mu/t.length,o=t.map((a,i)=>{const r=e(a)/n*(or-2);return`<rect x="${(i*s+1).toFixed(1)}" y="${(or-r).toFixed(1)}" width="${(s-2).toFixed(1)}" height="${r.toFixed(1)}"><title>${a}: ${ya(e(a))}</title></rect>`}).join("");return`<svg class="spark" viewBox="0 0 ${mu} ${or}" role="img" aria-label="Downloads a year, ${t[0]} to ${t[t.length-1]}">${o}</svg>`}function ig(t){const e=Object.keys(t.years).sort(),n=c=>u=>t.years[u]?.[c]??0,s=c=>e.reduce((u,d)=>u+c(d),0),o=Object.keys(sr).sort((c,u)=>s(n(u))-s(n(c))),a=[...new Set(e.flatMap(c=>Object.keys(t.years[c]??{})))].filter(c=>!(c in sr)),i=c=>a.reduce((u,d)=>u+n(d)(c),0),r=c=>Object.values(t.years[c]??{}).reduce((u,d)=>u+d,0),l=o.filter(c=>s(n(c))>0).map(c=>`<tr><th scope="row"><a href="https://www.npmjs.com/package/${c}"><code>${c}</code></a><span>${sr[c]}</span></th><td>${ar(e,n(c))}</td><td>${ya(s(n(c)))}</td></tr>`).join(""),h=a.length?`<tr><th scope="row">the other ${a.length}<span>mostly AngularJS and Redux helpers written for one project each</span></th><td>${ar(e,i)}</td><td>${ya(s(i))}</td></tr>`:"";return`<figure class="packages"><table class="packages"><thead><tr><th>package</th><th>${e[0]} to ${e[e.length-1]}, a bar a year</th><th>downloads</th></tr></thead><tbody>${l}${h}</tbody><tfoot><tr><th scope="row">all of them</th><td>${ar(e,r)}</td><td>${ya(s(r))}</td></tr></tfoot></table></figure>`}function Z2(t){if(t.querySelector("figure"))return;const e=Hl(t,"/data/npm/index.json");fetch("/data/npm/downloads.json").then(n=>n.json()).then(n=>{t.innerHTML=ig(n),t.append(e)}).catch(()=>{t.textContent="The download counts did not arrive. The rest of the page does not depend on them."})}const ir=["string-cache-map","async-barrier","spy-middleware","grunt-frontmatter","object-canonical-keys","gherkin-genie","async-deferrer","egg-hatchery","angular-tags","class-strict","micro-egg-hatchery","node-dio","ducks-middleware","drpx-updateable","generator-drpx","grunt-ngtags","teal-redux-egg","ducks-reducer","drpx-storage-mocks","strict-classes","ngtags","redux-egg","esmoquin","drpx-storage","dio-provider","drpx-components","grunt-angular-tags","drpx-bind-angular","drpx-toggle","drpx-id","drpx-seo","drpx-otherwisehome","drpx-class-route","drpx-transcludeto"],rr="downloads.json",Q2={name:"npm",directory:"public/data/npm",firstYear:2015,files:[rr],about:{measures:"downloads a year of the npm packages published as drpicox",attribution:"npm, Inc. Download counts of the public registry.",dataset:"https://github.com/npm/registry/blob/main/docs/download-counts.md",packages:ir},requestsFor(t){return[`https://api.npmjs.org/downloads/point/${t}-01-01:${t}-12-31/${ir.join(",")}`]},withYear(t,e,n){const s=n[0],o=Object.entries(typeof s=="object"&&s!==null?s:{}).flatMap(([a,i])=>{const r=i?.downloads;return ir.includes(a)&&typeof r=="number"&&r>0?[[a,r]]:[]});if(o.length===0)throw new Error("the registry did not answer with downloads");return{[rr]:{years:{...t[rr]?.years,[e]:Object.fromEntries(o)}}}}},eS=t=>ig(JSON.parse(t("/data/npm/downloads.json")))+Xa(JSON.parse(t("/data/npm/index.json"))),tS={name:"packages",apps:{packages:Z2},stills:{packages:eS},sources:[Q2]},nS={node:{a:"a box",one:"box",many:"boxes"},input:{a:"a setting",one:"setting",many:"settings"},output:{a:"an answer",one:"answer",many:"answers"},pin:{a:"a dot",one:"dot",many:"dots"},wire:{a:"a connection",one:"connection",many:"connections",verb:"connect",done:"connected",from:"to",into:"to",outOf:"from"},dial:{a:"a setting",one:"setting",many:"settings",verb:"change",does:"sets",done:"set",asNode:"a Setting box"},canvas:{one:"drawing",the:"the drawing",on:"in the drawing"},board:{one:"answers",the:"the answers",on:"among the answers"},plainTitles:!0},sS={name:"plain",flags:[{name:"plain",description:"the blueprints in plain words: box, setting and answer, where the canvas says node, pin and wire"}],words:{plain:nS}},oS={name:"portfolio",flags:[{name:"portfolio",description:"the lists with pictures as cards, the width of a program",trial:.5}]},aS=/^\s*\* (.*)$/,iS=/^#{1,6} /;function rS(t){let e="";const n=[],s={s:0,n:0},o=r=>e+=e===""?r.toLowerCase():r[0].toUpperCase()+r.slice(1).toLowerCase(),a=(r,l)=>{s[l]+=1;const h=/shouldBe/i.test(e)&&!n.some(c=>c.name==="expected");n.push({value:r,name:h?"expected":`${l}${s[l]}`})},i=t.matchAll(/([A-Za-z]+)|("[^"]+")|(\d+)/g);for(const[,r,l,h]of i)r?o(r):l?(a(l,"s"),o("S")):h&&(a(h,"n"),o("N"));return{name:e,args:n}}const lS=["there","is","are","has","have","need","needs"],ls=(t,e)=>new RegExp(`\\b${e}\\b`,"i").test(t);function hS(t,e){if(t.length===0)return[{line:e,message:'does not have any executable instruction by tests. Post lines that run must begin with " * ".'}];if(!t.some(o=>/should/i.test(o.name)))return[{line:t[t.length-1].line,message:'does not have any executable instruction that contains "should": at least one line must test that the outcome is the expected.'}];for(const o of t){const a=lS.find(i=>ls(o.text,i));if(a&&!ls(o.text,"given")&&!ls(o.text,"should"))return[{line:o.line,message:`has an instruction with the word "${a}" but no "should" or "given". Add "given" if it sets up, or "should" if it checks a result.`}]}const n=t.find(o=>ls(o.text,"given")&&ls(o.text,"should"));if(n)return[{line:n.line,message:'has an instruction with the word "given" and "should" at the same time. Keep "given" for a setup, "should" for an assertion.'}];if(t.some(o=>o.name===""))return[{line:t.find(o=>o.name==="").line,message:"has an instruction with no words in it."}];const s=t[t.length-1];return/should/i.test(s.name)?[]:[{line:s.line,message:'the last instruction must contain "should": a post ends by checking what it set out to show.'}]}function cS(t){const[e="",...n]=t.replace(/\.md$/,"").split("_");return`Post_${e.replace(/-/g,"")}_${n.map(s=>s[0].toUpperCase()+s.slice(1)).join("")}_Context`}function rg(t,e){const n=t.replace(/^---[\s\S]*?\n---\n/,m=>m.replace(/[^\n]/g,"")).split(`
`),s=n.find(m=>/^# /.test(m))?.slice(2).trim()??e,o=cS(e),a=[],i=[];n.forEach((m,f)=>{const p=aS.exec(m);if(p){const{name:g,args:w}=rS(p[1]??""),b=`${g}(${w.map(v=>v.value).join(", ")})`;a.push({line:f+1,text:m.trim(),name:g,args:w,call:b}),i.push(`  await context.${b};	// ${m.trim()}`)}else iS.test(m)&&i.push("",`  // ${m.trim()}`)});const r=Math.max(0,...i.map(m=>m.indexOf("	"))),l=i.map(m=>m.includes("	")?m.replace("	"," ".repeat(r-m.indexOf("	")+1)):m),h=["// !!! IMPORTANT !!!","// This test file is AUTOGENERATED by yarn create-tests","// DO NOT MODIFY manually.","",`test("${e}", async () => {`,`  const context = new ${o}();`,"  await context.beforeTest();",...l,"","  await context.afterTest();","});",""].join(`
`),c=new Set,u=a.filter(m=>!c.has(m.name)&&c.add(m.name)),d=[`export class ${o} {`,"  async beforeTest() {}","",...u.flatMap(m=>[`  async ${m.name}(${m.args.map(f=>f.name).join(", ")}) {`,"    // TODO","  }",""]),"  async afterTest() {}","}",""].join(`
`);return{title:s,className:o,steps:a,test:h,context:d,problems:hS(a,n.length)}}const Ss=[{file:"2022-07-15_hello_blog.md",label:"Hello Blog — the first post of the course",markdown:`---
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
`}],ri=t=>new Set(t.split(/\s+/).filter(Boolean)),dS=ri(`
  var let const function return if else for while do break continue new this
  true false null undefined class extends import export from default async await
  throw try catch finally typeof instanceof in of switch case delete void yield`),uS=ri(`
  auto break case char const continue default do double else enum extern float for goto if
  inline int long register restrict return short signed sizeof static struct switch typedef
  union unsigned void volatile while NULL true false`),mS=ri(`
  abstract assert boolean break byte case catch char class const continue default do double
  else enum extends final finally float for goto if implements import instanceof int interface
  long native new package private protected public return short static strictfp super switch
  synchronized this throw throws transient try var void volatile while true false null`),fS=ri(`
  AND AS CASE CLS CONST DECLARE DEFDBL DIM DO DOUBLE ELSE END EXIT FOR FUNCTION IF IS
  LOCATE LOOP NEXT NOT OR PRINT RANDOMIZE SCREEN SELECT SHARED STATIC STEP SUB THEN TO
  UNTIL WHILE OPTION BASE`);function fe(t,e){return`<span class="hl-${t}">${A(e)}</span>`}function ch(t,e,n){for(let s=e+1;s<t.length;s+=1)if(t[s]==="\\")s+=1;else if(t[s]===n)return s+1;return t.length}function lr(t,e,n){let s="",o=0;for(;o<t.length;){const a=t.slice(o);let i;const r=t.lastIndexOf(`
`,o-1)+1,l=/^\s*$/.test(t.slice(r,o));if(a.startsWith("//")||n&&a[0]==="#"&&l){const h=t.indexOf(`
`,o),c=h<0?t.length:h;s+=fe(a[0]==="#"?"a":"c",t.slice(o,c)),o=c}else if(a.startsWith("/*")){const h=t.indexOf("*/",o+2),c=h<0?t.length:h+2;s+=fe("c",t.slice(o,c)),o=c}else if(a[0]==='"'||a[0]==="'"||a[0]==="`"){const h=ch(t,o,a[0]??"");s+=fe("s",t.slice(o,h)),o=h}else if(i=/^[A-Za-z_$][\w$]*/.exec(a)){const h=i[0];s+=e.has(h)?fe("k",h):A(h),o+=h.length}else(i=/^\d+(?:\.\d+)?/.exec(a))?(s+=fe("n",i[0]),o+=i[0].length):(s+=A(a[0]??""),o+=1)}return s}function pS(t){let e="",n=0;for(;n<t.length;){const s=t.slice(n);let o;if(s.startsWith("%")){const a=t.indexOf(`
`,n),i=a<0?t.length:a;e+=fe("c",t.slice(n,i)),n=i}else if(s.startsWith("/*")){const a=t.indexOf("*/",n+2),i=a<0?t.length:a+2;e+=fe("c",t.slice(n,i)),n=i}else if(s[0]==="'"){const a=ch(t,n,"'");e+=fe("s",t.slice(n,a)),n=a}else if(s.startsWith("-->")||s.startsWith(":-")){const a=s.startsWith("-->")?"-->":":-";e+=fe("k",a),n+=a.length}else(o=/^[A-Z_][\w]*/.exec(s))?(e+=fe("a",o[0]),n+=o[0].length):(o=/^[a-z][\w]*/.exec(s))?(e+=A(o[0]),n+=o[0].length):(e+=A(s[0]??""),n+=1)}return e}function gS(t){let e="",n=0;for(;n<t.length;){const s=t.slice(n);let o;if(s[0]==="'"||/^REM\b/i.test(s)){const a=t.indexOf(`
`,n),i=a<0?t.length:a;e+=fe("c",t.slice(n,i)),n=i}else if(s[0]==='"'){const a=t.indexOf('"',n+1),i=a<0?t.length:a+1;e+=fe("s",t.slice(n,i)),n=i}else(o=/^[A-Za-z_][\w]*[$!#%&]?/.exec(s))?(e+=fS.has(o[0].toUpperCase())?fe("k",o[0]):A(o[0]),n+=o[0].length):(o=/^\d+(?:\.\d+)?/.exec(s))?(e+=fe("n",o[0]),n+=o[0].length):(e+=A(s[0]??""),n+=1)}return e}function wS(t){let e="",n=0;for(;n<t.length;){const s=t.slice(n);if(s.startsWith("<!--")){const a=t.indexOf("-->",n+4),i=a<0?t.length:a+3;e+=fe("c",t.slice(n,i)),n=i;continue}const o=/^<(\/?)([A-Za-z][\w-]*)/.exec(s);if(!o){const a=t.indexOf("<",n+1),i=a<0?t.length:a;e+=A(t.slice(n,i)),n=i;continue}for(e+=`&lt;${o[1]}${fe("t",o[2]??"")}`,n+=o[0].length;n<t.length&&t[n]!==">";){const a=t.slice(n);let i;if(i=/^\s+/.exec(a))e+=i[0],n+=i[0].length;else if(i=/^[A-Za-z_:][\w:.-]*/.exec(a))e+=fe("a",i[0]),n+=i[0].length;else if(a[0]==="="&&(a[1]==='"'||a[1]==="'")){const r=ch(t,n+1,a[1]??"");e+=`=${fe("s",t.slice(n+1,r))}`,n=r}else e+=A(a[0]??""),n+=1}t[n]===">"&&(e+="&gt;",n+=1)}return e}const yS=/^(\s*)(Feature:|Background:|Scenario Outline:|Scenario:|Example:|Examples:|Rule:|Given|When|Then|And|But|\*)(?=\s|$)/;function bS(t){return t.split(`
`).map(e=>{const n=e.trimStart(),s=e.slice(0,e.length-n.length);if(n.startsWith("#"))return s+fe("c",n);if(n.startsWith("@"))return s+fe("a",n);const o=yS.exec(e),a=o?s+fe("k",o[2]??""):"",i=o?e.slice(o[0].length):e;return o?a+i.split(/("[^"]*"|\b\d+(?:\.\d+)?\b)/).map(r=>/^"/.test(r)?fe("s",r):/^\d/.test(r)?fe("n",r):A(r)).join(""):A(e)}).join(`
`)}function We(t,e){return e==="js"||e==="javascript"?lr(t,dS,!1):e==="c"?lr(t,uS,!0):e==="java"?lr(t,mS,!1):e==="prolog"?pS(t):e==="html"?wS(t):e==="basic"?gS(t):e==="gherkin"||e==="feature"?bS(t):A(t)}function lg(t,e){return`<div class="compiled">${t.problems.length?`<div class="refused"><strong>${A(e)}</strong> line ${t.problems[0].line}: ${A(t.problems[0].message)}<br>The tests are not written until the post is fixed.</div>`:""}<h4>${A(e.replace(/\.md$/,""))} → the test, never edited by hand</h4><pre><code>${We(t.test,"js")}</code></pre><h4>→ the context, written once and filled in by the coder</h4><pre><code>${We(t.context,"js")}</code></pre></div>`}function vS(t){const e=y("div"),n=y("textarea",{class:"post",spellcheck:!1,rows:28,oninput:()=>i()}),s=y("input",{type:"text",value:Ss[0].file,oninput:()=>i()}),o=y("select",{onchange:()=>a(Number(o.value))},...Ss.map((r,l)=>y("option",{value:l},r.label)));function a(r){const l=Ss[r]??Ss[0];n.value=l.markdown,s.value=l.file,i()}function i(){e.innerHTML=lg(rg(n.value,s.value),s.value)}t.replaceChildren(y("div",{class:"row"},y("label",{},"Post ",o),y("label",{},"File ",s)),y("div",{class:"post-tests"},n,e)),a(0)}const kS=()=>{const t=Ss[0];return`<div class="post-tests"><pre class="post">${t.markdown.replace(/&/g,"&amp;").replace(/</g,"&lt;")}</pre>${lg(rg(t.markdown,t.file),t.file)}</div>`},$S={name:"post-tests",apps:{"post-tests":vS},stills:{"post-tests":kS}},Jo=t=>t.outputs?.table,fu=(t,e)=>t.columns.some(n=>n.name===e&&n.key),xS={name:"cross",title:"Cross two sources",role:"paint",shelf:"Recipes",flag:"recipes",summary:"Two tables in one node: joined on the keys they share, kept to what was measured whole, the season and the years taken out if asked, and a column of one against a column of the other — their correlation, and a scatter.",plain:{summary:"Two tables in one box: joined on the keys they share, kept to what was measured whole, the season and the years taken out if asked, and a column of one against a column of the other — their correlation, and a scatter."},sentence:"Set the rows of {left} beside those of {right}, keep what was measured whole, take out {out}, and measure how nearly {x} and {y} go up and down together, drawing their dots[, captioned {caption}]",inputs:[{name:"left",label:"one",type:"table"},{name:"right",label:"the other",type:"table"},{name:"x",label:"x, of the one",type:"text",optional:!0,editor:{kind:"column",of:"left",numeric:!0}},{name:"y",label:"y, of the other",type:"text",optional:!0,editor:{kind:"column",of:"right",numeric:!0}},{name:"out",label:"taking out",type:"text",initial:"both",editor:{kind:"choice",choices:[{value:"nothing",label:"nothing"},{value:"season",label:"the season"},{value:"both",label:"the season and the years"}]}},$e.pin],outputs:[{name:"r",label:"r",type:"number"},{name:"table",label:"what is left",type:"table"}],run:(t,e)=>{const[n,s]=[t.left,t.right],o=Q(n,t.x,"x, of the one",{numeric:!0,measured:!0}),a=Q(s,t.y,"y, of the other",{numeric:!0,measured:!0}),i=jp.run({left:n,right:s},e),r=Jo(i),l=String(i.settled?.on??"").split(" "),h=s.columns.filter(v=>!l.includes(v.name)).findIndex(v=>v.name===a.name),c=r.columns[n.columns.length+h]?.name??a.name,u=r.columns.some(v=>v.name==="whole")?Jo(Lp.run({table:r,column:"whole",is:"equals",value:"yes"},e)):r,d=String(t.out??"both"),m=fu(u,"year")&&fu(u,"month"),f=m&&d!=="nothing"?Jo(ll.run({table:u,by:"month"},e)):u,p=m&&d==="both"?Jo(ll.run({table:f,by:"year"},e)):f,g={table:p,x:o.name,y:c},w=Ip.run({...g,of:"values"},e),b=Rp.run({...g,...p.columns.some(v=>v.name==="season")&&{colour:"season"},fit:!0,caption:t.caption},e);return{outputs:{r:w.outputs?.r,table:p},...b.painting&&{painting:b.painting},...w.said&&{said:w.said},settled:{x:o.name,y:a.name}}}};function pu(t,e){const[n,s]=String(t??"").split(/[\s,–-]+/).filter(Boolean).map(Number);if(n===void 0||s===void 0||!Number.isFinite(n)||!Number.isFinite(s))throw new Error(`${e}: two hours, as 13 16`);return[Math.min(n,s),Math.max(n,s)]}const SS={name:"day-parts",title:"Two times of day",role:"step",shelf:"Recipes",flag:"recipes",summary:"Two times of a day compared in one node: for every day the hours make up — a month of a year — the mean of the first hours and of the second, and how much the second rose over the first.",plain:{summary:"Two times of a day compared in one box: for every day the hours make up — a month of a year — the mean of the first hours and of the second, and how much the second rose over the first."},sentence:"Compare the mean[ of {value}] in the hours {first} with that in the hours {second}, month by month",inputs:[{name:"table",label:"table",type:"table"},{name:"value",label:"of",type:"text",optional:!0,editor:{kind:"column",of:"table",numeric:!0}},{name:"first",label:"first, hours",type:"text",initial:"13 16",hint:"two hours, as 13 16: from the one to the other, both in"},{name:"second",label:"then, hours",type:"text",initial:"19 22",hint:"two hours, as 19 22"}],outputs:[{name:"table",label:"table",type:"table"}],run:t=>{const e=t.table,n=Q(e,"hour","hours"),s=Q(e,t.value,"of",{numeric:!0,measured:!0,besides:[n.name]}),[o,a]=[pu(t.first,"first, hours"),pu(t.second,"then, hours")],i=e.columns.filter(f=>f.key&&f.name!==n.name),r=f=>JSON.stringify(i.map(p=>f[p.name]??null)),l=([f,p])=>ii(e.rows,r,g=>Number(g[n.name])>=f&&Number(g[n.name])<=p?g[s.name]:null),[h,c]=[l(o),l(a)],u=[...ai(e.rows,r)].map(([f,[p]])=>{const[g,w]=[h.get(f)??null,c.get(f)??null];return{...Object.fromEntries(i.map(b=>[b.name,p?.[b.name]??null])),early:g,late:w,rise:g===null||w===null?null:w-g}}),d=s.unit===void 0?{}:{unit:s.unit};return{outputs:{table:{columns:[...i,{name:"early",kind:"number",...d,about:`the mean of ${s.name}, hours ${o[0]} to ${o[1]}`},{name:"late",kind:"number",...d,about:`the mean of ${s.name}, hours ${a[0]} to ${a[1]}`},{name:"rise",kind:"number",...d,about:"the later less the earlier"}],rows:u,credits:e.credits}},said:`${u.length} rows: hours ${o.join("–")} against ${a.join("–")}`,settled:{value:s.name}}}},TS={name:"recipes",flags:[{name:"recipes",description:"bigger nodes in the blueprints: two sources crossed, two times of a day compared, each one node"}],nodes:[xS,SS]},Ue=[{code:"estartit",name:"Off L'Estartit",lat:42.125,lon:3.375},{code:"barcelona",name:"Off Barcelona",lat:41.375,lon:2.375},{code:"tarragona",name:"Off Tarragona",lat:41.125,lon:1.375},{code:"ebre",name:"Off the Ebre delta",lat:40.625,lon:.875}],Wa={kind:"choice",choices:[...Ue.map(t=>({value:t.code,label:t.name})),{value:"all",label:"every point",pools:!0}]},gu="/data/sea/running.json";function dh(t,e){const n=e==="all"?Ue.map(l=>l.code):[e];if(!Ue.some(l=>l.code===n[0]))throw new Error(`off: there is no point ${e}`);const s=Ul(t,gu),o=s===null?null:Wt(()=>s,gu),a=n.map(l=>St(JSON.parse(t(`/data/sea/${l}.json`)),o,`${l}.json`)),i=JSON.parse(t("/data/sea/index.json")),r=o&&o.refreshed>i.refreshed?o.refreshed:i.refreshed;return{points:a,credit:{said:i.attribution,refreshed:r}}}const MS=864e5,wu=t=>Math.round(t*100)/100,yu=(t,e)=>new Date(Date.UTC(t,0,1)+e*MS).toISOString().slice(0,10),AS={name:"sea-days",title:"Sea day by day",role:"source",shelf:"Sea",summary:"A year of the sea off a stretch of the coast, day by day, beside the normal for each day — the mean of the same day over the years asked — and how far above it.",sentence:"Take the sea's temperature, day by day[ in {year}], beside its normal from {from} to {to}: {point}",inputs:[{name:"point",label:"off",type:"text",initial:"barcelona",editor:{kind:"choice",choices:Wa.kind==="choice"?Wa.choices.filter(t=>t.value!=="all"):[]}},{name:"year",label:"the year",type:"number",optional:!0,editor:{kind:"number",min:1982,max:2100,step:1},hint:"the latest the site has when left empty"},{name:"from",label:"normal from",type:"number",initial:1991,editor:{kind:"number",min:1982,max:2100,step:1}},{name:"to",label:"normal to",type:"number",initial:2020,editor:{kind:"number",min:1982,max:2100,step:1}}],outputs:[{name:"table",label:"table",type:"table"}],run:(t,{read:e})=>{const{points:[n],credit:s}=dh(e,String(t.point));if(!n)throw new Error("off: there is no point to read");const o=Object.keys(n.years).map(Number),a=t.year===void 0||t.year===""?Math.max(...o):Number(t.year),i=n.years[String(a)];if(!i)throw new Error(`the year: the site holds ${o[0]} to ${o.at(-1)}, not ${a}`);const[r,l]=[Number(t.from),Number(t.to)],h=Object.entries(n.years).flatMap(([m,f])=>Number(m)<r||Number(m)>l?[]:f.map((p,g)=>({year:Number(m),day:g,value:p}))),c=ii(h,({year:m,day:f})=>yu(m,f).slice(5),({value:m})=>m),u=i.map((m,f)=>{const p=yu(a,f),g=c.get(p.slice(5)),w=g===void 0?null:wu(g);return{day:f+1,date:p,sst:m,normal:w,above:m===null||w===null?null:wu(m-w)}});return{outputs:{table:{columns:[{name:"day",kind:"number",key:!0,about:`the day of ${a}, from the first of January`},{name:"date",kind:"text"},{name:"sst",kind:"number",unit:"°C",about:`the temperature of the sea's surface, ${a}`},{name:"normal",kind:"number",unit:"°C",about:`the mean of the same day, ${r} to ${l}`},{name:"above",kind:"number",unit:"°C",about:"how far the day was above its normal; below it, less than nothing"}],rows:u,credits:[s]}},settled:{year:a}}}},OS=.95,ES=t=>Math.round(t*100)/100,IS={name:"sea-months",title:"Sea by month",role:"source",shelf:"Sea",summary:"The temperature of the sea's surface off a stretch of the Catalan coast, month by month: the mean of its days, the warmest and the coolest.",sentence:"Take the sea's temperature, month by month: {point}",inputs:[{name:"point",label:"off",type:"text",initial:"barcelona",editor:Wa}],outputs:[{name:"table",label:"table",type:"table"}],run:(t,{read:e})=>{const n=String(t.point),{points:s,credit:o}=dh(e,n),a=s.flatMap(r=>Object.entries(r.years).flatMap(([l,h])=>{const c=Number(l),u=r.soFar?.year===c;return Array.from({length:12},(d,m)=>{const f=new Date(Date.UTC(c,m+1,0)).getUTCDate(),p=(Date.UTC(c,m,1)-Date.UTC(c,0,1))/864e5,g=h.slice(p,p+f).filter(k=>k!==null);if(g.length===0)return null;const{mean:w,highest:b,lowest:v}=sn(g);return{...n==="all"&&{point:r.code},year:c,month:m+1,season:Vs(m+1),sst:ES(w),warmest:b,coolest:v,days:g.length,whole:!u&&g.length>=OS*f?"yes":"no"}}).filter(d=>d!==null)}));return{outputs:{table:{columns:[...n==="all"?[{name:"point",kind:"text",key:!0}]:[],{name:"year",kind:"number",key:!0},{name:"month",kind:"number",key:!0},{name:"season",kind:"text",key:!0,about:"winter is December to February, as meteorologists count it",order:Ks},{name:"sst",kind:"number",unit:"°C",about:"the mean temperature of the sea's surface over the month's days"},{name:"warmest",kind:"number",unit:"°C",about:"the month's warmest day"},{name:"coolest",kind:"number",unit:"°C",about:"the month's coolest day"},{name:"days",kind:"number",about:"the days measured"},{name:"whole",kind:"text",about:"yes when nearly every day was measured, and the month is over"}],rows:a,credits:[o]}}}}},CS={name:"sea-points",title:"Sea points",role:"source",shelf:"Sea",summary:"The four cells of sea off the Catalan coast the site keeps, north to south: their names and where they are.",sentence:"Take the list of the sea's points, north to south",inputs:[],outputs:[{name:"table",label:"table",type:"table"}],run:()=>({outputs:{table:{columns:[{name:"point",kind:"text",key:!0},{name:"name",kind:"text"},{name:"lat",kind:"number",unit:"°N",about:"the latitude of the cell's centre"},{name:"lon",kind:"number",unit:"°E",about:"the longitude of the cell's centre"}],rows:Ue.map(t=>({point:t.code,name:t.name,lat:t.lat,lon:t.lon})),credits:[]}}})},NS=.95,jS=t=>Math.round(t*100)/100,LS=t=>(Date.UTC(t+1,0,1)-Date.UTC(t,0,1))/864e5,PS={name:"sea-years",title:"Sea by year",role:"source",shelf:"Sea",summary:"The temperature of the sea off a stretch of the Catalan coast, year by year: the mean of its days, its warmest day, and the days at least as warm as asked.",sentence:"Take the sea's temperature, year by year, and the days at {warm} or more: {point}",inputs:[{name:"point",label:"off",type:"text",initial:"barcelona",editor:Wa},{name:"warm",label:"warm from",type:"number",initial:26,editor:{kind:"number",min:10,max:30,step:.5,show:t=>`${oe(t)} °C`}}],outputs:[{name:"table",label:"table",type:"table"}],run:(t,{read:e})=>{const n=String(t.point),s=Number(t.warm),{points:o,credit:a}=dh(e,n),i=o.flatMap(l=>Object.entries(l.years).flatMap(([h,c])=>{const u=Number(h),d=c.filter(g=>g!==null);if(d.length===0)return[];const{mean:m,highest:f}=sn(d),p=l.soFar?.year!==u&&d.length>=NS*LS(u);return[{...n==="all"&&{point:l.code},year:u,sst:jS(m),warmest:f,warm:d.filter(g=>g>=s).length,days:d.length,whole:p?"yes":"no"}]}));return{outputs:{table:{columns:[...n==="all"?[{name:"point",kind:"text",key:!0}]:[],{name:"year",kind:"number",key:!0},{name:"sst",kind:"number",unit:"°C",about:"the mean temperature of the sea's surface over the year's days"},{name:"warmest",kind:"number",unit:"°C",about:"the year's warmest day"},{name:"warm",kind:"number",unit:"days",about:`the days the sea was at ${oe(s)} °C or more`},{name:"days",kind:"number",about:"the days measured"},{name:"whole",kind:"text",about:"yes when nearly every day was measured, and the year is over"}],rows:i,credits:[a]}}}}},BS=[IS,PS,AS,CS],FS=-1e30,bu=t=>(t??"").split(",").map(e=>Number(e.trim()));function RS(t,e="sst"){const n=/message\s*=\s*"([^"]*)"/.exec(t);if(t.trimStart().startsWith("Error")||n)throw new Error(n?.[1]??"the server answered with an error");const s=t.split(`
`),o=h=>bu(s[s.findIndex(c=>c.startsWith(`${e}.${h}[`))+1]),a=s.findIndex(h=>h.startsWith(`${e}.${e}[`));if(a<0)throw new Error(`the answer has no ${e}`);const[i=0,r=0]=[...(s[a]??"").matchAll(/\[(\d+)\]/g)].map(h=>Number(h[1])),l=Array.from({length:i},(h,c)=>Array.from({length:r},(u,d)=>{const m=s[a+1+c*r+d]??"";if(!m.startsWith(`[${c}][${d}],`))throw new Error(`the answer breaks off at day ${c}`);return bu(m.slice(m.indexOf(",")+1)).map(f=>Number.isFinite(f)&&f>FS?f:null)}));return{times:o("time"),lats:o("lat"),lons:o("lon"),values:l}}const DS="https://psl.noaa.gov/thredds/dodsC/Datasets/noaa.oisst.v2.highres",uh=864e5,WS=Date.UTC(1800,0,1),hr=92,HS=3,qS=15,cr=t=>(Date.UTC(t+1,0,1)-Date.UTC(t,0,1))/uh,zS=t=>Math.round((t+89.875)/.25),GS=t=>Math.round((t-.125)/.25),_S=(()=>{const[t,e]=[Ue.map(n=>zS(n.lat)),Ue.map(n=>GS(n.lon))];return`[${Math.min(...t)}:1:${Math.max(...t)}][${Math.min(...e)}:1:${Math.max(...e)}]`})(),US=t=>t===null?null:Math.round(t*100)/100,vu=(t,e)=>Math.abs(t-e)<1e-6;function ku(t,e){const n=new Map(Ue.map(a=>[a.code,[]])),s=(Date.UTC(t,0,1)-WS)/uh;let o=0;for(const a of e){const i=RS(String(a));for(const[r,l]of i.times.entries()){if(l!==s+o)throw new Error(`the days of ${t} are not in order: day ${l-s} came where day ${o} was due`);for(const h of Ue){const c=i.lats.findIndex(d=>vu(d,h.lat)),u=i.lons.findIndex(d=>vu(d,h.lon));if(c<0||u<0)throw new Error(`the answer has no cell at ${h.lat}, ${h.lon}`);n.get(h.code)?.push(US(i.values[r]?.[c]?.[u]??null))}o+=1}}return{count:o,values:n}}const YS={name:"sea",directory:"public/data/sea",firstYear:1982,answers:"text",files:Ue.map(t=>`${t.code}.json`),about:{measures:"the temperature of the sea's surface, a day at a time, in cells of a quarter of a degree",dataset:"https://psl.noaa.gov/data/gridded/data.noaa.oisst.v2.highres.html",attribution:"NOAA OISST v2.1 (Huang and others, 2021): data provided by the NOAA PSL, Boulder, Colorado, USA, from their website at https://psl.noaa.gov.",points:Ue},requestsFor(t,e){if(t<e.getUTCFullYear()&&e.getTime()<Date.UTC(t+1,0,qS))throw new Error(`the last days of ${t} are revised until the middle of January`);const n=Math.min(cr(t),Math.floor((e.getTime()-Date.UTC(t,0,1))/uh)-HS+1);if(n<1)throw new Error(`the server has no day of ${t} yet`);return Array.from({length:Math.ceil(n/hr)},(s,o)=>{const a=`[${o*hr}:1:${Math.min(n,(o+1)*hr)-1}]${_S}`;return`${DS}/sst.day.mean.${t}.nc.ascii?sst${a.replaceAll("[","%5B").replaceAll("]","%5D")}`})},withYear(t,e,n){const{count:s,values:o}=ku(e,n);if(s!==cr(e))throw new Error(`${e} has ${s} days, not ${cr(e)}`);return Object.fromEntries(Ue.map(a=>[`${a.code}.json`,{...a,years:{...t[`${a.code}.json`]?.years,[e]:o.get(a.code)??[]}}]))},soFar(t,e){const{count:n,values:s}=ku(t,e);if(n===0)throw new Error(`the server has no day of ${t} yet`);return{files:Object.fromEntries(Ue.map(a=>[`${a.code}.json`,{...a,years:{[t]:s.get(a.code)??[]}}])),through:new Date(Date.UTC(t,0,n)).toISOString().slice(0,10)}}},JS={name:"sea",sources:[YS],nodes:BS};function hg(t,e=t){const n=t.ownerDocument;if(!t.isConnected||typeof n.elementFromPoint!="function")return!1;const s=t.getBoundingClientRect(),o=n.elementFromPoint(s.left+s.width/2,s.top+s.height/2);return o!==null&&!e.contains(o)}function Lt(t){let e="";for(const n of t){if(n.length>1){e+=n;continue}const s=(n.normalize("NFD")[0]??n).toLowerCase();e+=s.length===1?s:n}return e}const Bt=t=>t.replace(/\]\([^)]*\)/g,"]").replace(/[#*_`>\[\]]/g,"").trim(),KS=/[\p{L}\p{N}]/u;function to(t,e){const n=[];if(!e)return n;for(let s=t.indexOf(e);s>=0;s=t.indexOf(e,s+1))(s===0||!KS.test(t[s-1]))&&n.push(s);return n}const On={title:8,summary:3,route:2,said:.5,saidAtMost:5,whole:1},VS=/[\p{L}\p{N}]/u,dr=180,$u=new WeakMap;function XS(t){const e=[];let n=!1;for(const s of t.split(`
`))s.trimStart().startsWith("```")?n=!n:!n&&!s.trimStart().startsWith("::")&&e.push(Bt(s));return e.filter(Boolean)}function xu(t){const e=$u.get(t);if(e)return e;const n=XS(t.body),s={title:Lt(t.title),summary:Lt(t.summary),route:Lt(t.route),lines:n,folded:n.map(Lt)};return $u.set(t,s),s}const ba=(t,e)=>to(t,e).length>0,ZS=(t,e)=>to(t,e).some(n=>!VS.test(t[n+e.length]??""));function QS(t,e){let n=0;for(const s of e){const o=t.folded.reduce((h,c)=>h+to(c,s).length,0),[a,i,r]=[ba(t.title,s),ba(t.summary,s),ba(t.route,s)];if(!a&&!i&&!r&&o===0)return null;const l=[t.title,t.summary,...t.folded].some(h=>ZS(h,s));n+=(a?On.title:0)+(i?On.summary:0)+(r?On.route:0)+Math.min(o,On.saidAtMost)*On.said+(l?On.whole:0)}return n}function eT(t,e,n){const s=t.folded.map(h=>e.filter(c=>ba(h,c)).length),o=s.indexOf(Math.max(0,...s));if(o<0||s[o]===0)return n;const a=t.lines[o];if(a.length<=dr)return a;const i=Math.min(...e.flatMap(h=>to(t.folded[o],h).slice(0,1))),r=Math.max(0,a.lastIndexOf(" ",Math.max(0,i-dr/3))+1),l=Math.min(a.length,r+dr);return`${r>0?"…":""}${a.slice(r,l).trim()}${l<a.length?"…":""}`}function cg(t,e){const n=Lt(e).split(/\s+/).filter(Boolean);return n.length===0?[]:t.pages.flatMap(s=>{const o=QS(xu(s),n);return o===null?[]:[{page:s,score:o}]}).sort((s,o)=>o.score-s.score||s.page.route.localeCompare(o.page.route)).map(({page:s})=>({route:s.route,title:s.title,summary:s.summary,section:s.route.split("/").filter(Boolean)[0]??"",line:eT(xu(s),n,s.summary)}))}function dg(t,e){const n=Lt(t),s=Array.from({length:t.length},()=>!1);for(const a of e)for(const i of to(n,a))s.fill(!0,i,i+a.length);for(let a=1;a<t.length;a+=1){if(s[a]||!/\s/.test(t[a])||!s[a-1])continue;let i=a;for(;i<t.length&&/\s/.test(t[i]);)i+=1;s[i]&&s.fill(!0,a,i)}let o="";for(let a=0;a<t.length;){let i=a;for(;i<t.length&&s[i]===s[a];)i+=1;const r=A(t.slice(a,i));o+=s[a]?`<mark>${r}</mark>`:r,a=i}return o}const tT=8,nT=t=>t==="/"?"README.md":t.slice(1);function sT(t,e,n=tT){if(t.length===0)return'<p class="none">No page says that.</p>';const s=t.slice(0,n),o=`<ol class="found">${s.map(({route:i,title:r,line:l})=>`<li><a href="${A(i)}">${A(nT(i))}</a><span class="hint"> # ${A(r)}</span><span class="said">${dg(l,e)}</span></li>`).join("")}</ol>`,a=t.length-s.length;return a>0?`${o}<p class="more">${a} more. Another word narrows it.</p>`:o}function oT(t,e,n){return e===0?-1:n==="ArrowDown"?t<0?0:(t+1)%e:n==="ArrowUp"?t<0?e-1:(t-1+e)%e:t}function aT(t,e,n,s){let o=-1;const a=()=>[...n.querySelectorAll("a")],i=()=>a().forEach((l,h)=>l.closest("li")?.classList.toggle("chosen",h===o)),r=()=>{const l=Lt(e.value).split(/\s+/).filter(Boolean);n.innerHTML=l.length?sT(cg(t,e.value),l):`<p class="none">${s}</p>`,o=a().length?0:-1,i()};return e.addEventListener("input",r),e.addEventListener("keydown",l=>{l.key==="ArrowDown"||l.key==="ArrowUp"?(l.preventDefault(),o=oT(o,a().length,l.key),i(),a()[o]?.scrollIntoView?.({block:"nearest"})):l.key==="Enter"&&(l.preventDefault(),a()[Math.max(0,o)]?.click())}),{show:r,clear:()=>{e.value="",n.replaceChildren(),o=-1}}}function iT(t){const e=t.target;return e instanceof Element&&e.closest("input, textarea, select, [contenteditable]")!==null}function rT(t){const e=document.querySelector(".site-header .session"),n=e?.querySelector(":scope > p.ran");if(!e||!n)return()=>{};const s=document.querySelector(".terminal form.prompt input"),o=y("button",{class:"search-open",type:"button",title:"search the site"},y("kbd",{},"/")," search"),a=y("input",{type:"text",class:"search-input",autocomplete:"off",autocapitalize:"off",spellcheck:"false","aria-label":"Search the site"}),i=y("p",{class:"ran search-line"},y("a",{class:"brand",href:"/"},"@drpicox"),y("span",{class:"ps1"},"~ $"),y("span",{},"search"),a),r=y("div",{class:"found-here","aria-live":"polite"}),l=y("button",{class:"search-key",type:"button",title:"search the site"},y("kbd",{},"/")," search");n.append(" ",o),e.append(i,r),s?.form?.append(l);const h=aT(t,a,r,"Every page that says the words, as they are typed.");let c="";const u=w=>{s&&(s.value=w,s.dispatchEvent(new KeyboardEvent("keyup")),c=w)},d=()=>{e.classList.add("searching"),window.scrollTo({top:0}),a.focus({preventScroll:!0}),h.show(),u(`search ${a.value}`)},m=(w=!1)=>{e.classList.contains("searching")&&(e.classList.remove("searching"),h.clear(),!w&&s?.value===c&&u(""))};a.addEventListener("input",()=>u(`search ${a.value}`)),a.addEventListener("keydown",w=>{w.key==="Escape"&&(w.preventDefault(),m())}),o.addEventListener("click",d),l.addEventListener("click",w=>{w.stopPropagation(),d()}),r.addEventListener("click",w=>{w.target.closest("a")&&setTimeout(()=>m())});const f=w=>{const b=w.target;e.contains(b)||m(s?.form?.contains(b)??!1)},p=w=>w.target instanceof Element&&w.target.closest("[data-bench]")!==null,g=w=>{w.key!=="/"||iT(w)||w.metaKey||w.ctrlKey||w.altKey||p(w)||hg(l)||(w.preventDefault(),w.stopImmediatePropagation(),d())};return document.addEventListener("click",f),window.addEventListener("keydown",g,{capture:!0}),()=>{window.removeEventListener("keydown",g,{capture:!0}),document.removeEventListener("click",f),m(),o.remove(),i.remove(),r.remove(),l.remove()}}const ur=10,lT={name:"search",usage:"search <words>",description:"the pages that say some words, the best first, each with a line that says them",run({site:t},e){if(e.length===0)return{text:"search: usage: search <words>",error:!0};const n=e.join(" "),s=cg(t,n);if(s.length===0)return{text:`search: no page says "${n}"`};const o=Lt(n).split(/\s+/).filter(Boolean),a=s.slice(0,ur),i=s.length>ur?[`… and ${s.length-ur} more. Another word narrows it.`]:[],r=Math.max(...a.map(({route:l})=>l.length));return{text:[...a.flatMap(({route:l,title:h,line:c})=>[`${l.padEnd(r)}  # ${h}`,`  ${c}`]),...i].join(`
`),html:`<pre class="listing wrap found">${[...a.map(({route:l,title:h,line:c})=>`<span class="line"><a href="${A(l)}">${A(l)}</a>${" ".repeat(r-l.length)}<span class="hint">  # ${A(h)}</span></span><span class="line said">  ${dg(c,o)}</span>`),...i.map(l=>`<span class="line">${A(l)}</span>`)].join("")}</pre>`}}},hT={name:"search",commands:[lT],install:(t,{site:e})=>rT(e)};function ul(t,e){t.dispatchEvent(new CustomEvent(ln,{detail:e}))}function Rn(t){return t.toLowerCase().replace(/\s+/g,"-")}const mr=t=>typeof t=="string"?Rn(t):String(Number(t.toPrecision(4)));function cT(t,e){const n=t.parameters.flatMap(s=>{const o=e[s.name];return o===void 0||mr(o)===mr(s.initial)?[]:[`--${s.name} ${mr(o)}`]});return[t.name,...n].join(" ")}function mh(t){return Object.fromEntries(t.parameters.map(e=>[e.name,e.initial]))}function dT(t){return t.scale!=="log"?{min:t.min,max:t.max,step:t.step,positionOf:e=>e,valueAt:e=>e}:{min:Math.log10(t.min),max:Math.log10(t.max),step:t.step,positionOf:e=>Math.log10(e),valueAt:e=>10**e}}const ml="program-ran";function uT(t,e){const n=dT(t),s=t.show??String,o=y("output"),a=y("input",{type:"range",name:t.name,min:n.min,max:n.max,step:n.step});return a.addEventListener("input",()=>e(n.valueAt(Number(a.value)))),{label:y("label",{},`${t.label}: `,o,a),settle:i=>{a.value=String(n.positionOf(Number(i))),o.textContent=s(Number(i))}}}function mT(t,e){const n=y("select",{name:t.name},...t.choices.map(s=>y("option",{value:s},s)));return n.addEventListener("change",()=>e(n.value)),{label:y("label",{},`${t.label} `,n),settle:s=>{n.value=String(s)}}}function ug(t){return e=>{let n=mh(t);const s=e.dataset.dials?.split(" "),o=s!==void 0&&t.glance!==void 0,a=y("code"),i=y("div",{class:o?"program-figure glance":"program-figure"}),r=u=>d=>{n={...n,[u]:d},h()},l=t.parameters.filter(u=>!s||s.includes(u.name)).map(u=>({name:u.name,dial:"choices"in u?mT(u,r(u.name)):uT(u,r(u.name))}));function h(){for(const{name:u,dial:d}of l)d.settle(n[u]??"");a.textContent=`$ ${cT(t,n)}`,i.innerHTML=o?t.glance?.(n)??"":t.run(n).html,e.dispatchEvent(new CustomEvent(ml,{detail:n}))}const c=u=>{n={...n,...u.detail},h()};return e.addEventListener(ln,c),e.replaceChildren(y("div",{class:"dials"},...l.map(({dial:u})=>u.label)),y("p",{class:"program-line"},a),i),h(),()=>e.removeEventListener(ln,c)}}const Ko=149597870700,En=94607e11,Dn=[{name:"the Moon",metres:3844e5,said:"384,400 km"},{name:"Mars",metres:.52*Ko,said:"0.52 au"},{name:"Jupiter",metres:4.2*Ko,said:"4.2 au"},{name:"Saturn",metres:8.5*Ko,said:"8.5 au"},{name:"Pluto",metres:38.5*Ko,said:"38.5 au"},{name:"Proxima Centauri",metres:4.24*En,said:"4.24 light-years"},{name:"Sirius",metres:8.58*En,said:"8.58 light-years"},{name:"Epsilon Eridani",metres:10.52*En,said:"10.52 light-years"},{name:"Tau Ceti",metres:11.91*En,said:"11.91 light-years"},{name:"the centre of the galaxy",metres:26e3*En,said:"26,000 light-years",towards:{ra:17.76,dec:-29}},{name:"Andromeda",metres:25e5*En,said:"2.5 million light-years",towards:{ra:.712,dec:41.27}}],js={dryMass:25e3,fuel:5e3,exhaust:.72},fT=299792458;function fh(t){if(t<.01)return`${Math.round(t*fT/1e3).toLocaleString("en-US")} km/s`;if(t<.99)return`${(t*100).toPrecision(2)}% of c`;const e=Math.min(12,Math.ceil(-Math.log10(1-t)));return`${(Math.floor(t*10**e)/10**(e-2)).toFixed(e-2)}% of c`}const pT=[[365.25*86400*1e6,"million years"],[365.25*86400,"years"],[86400,"days"],[3600,"hours"],[60,"minutes"],[1,"seconds"]];function Rt(t){const[e,n]=pT.find(([a])=>t>=a)??[1,"seconds"],s=t/e;return`${s>=10?Math.round(s).toLocaleString("en-US"):String(Math.round(s*10)/10)} ${n}`}const gT=new Intl.NumberFormat("en-US",{notation:"compact",maximumSignificantDigits:3});function Ha(t){return t>=1e6?`${gT.format(t)} t`:`${t>=100?Math.round(t).toLocaleString("en-US"):t.toPrecision(2)} t`}const Ve=299792458,wT=9.81;function ph(t,e){const n=e.acceleration*wT,s=e.dryMass+e.fuel,o=e.exhaust*Ve,a=Ve/n*Math.acosh(1+n*t/(2*Ve*Ve)),i=s*(1-Math.exp(-2*n*a/o)),r=i>e.fuel,l=r?o/(2*n)*Math.log(s/e.dryMass):a,h=Math.tanh(n*l/Ve),c=Ve/n*Math.sinh(n*l/Ve),u=Ve*Ve/n*(Math.cosh(n*l/Ve)-1),d=Math.max(0,t-2*u),m=r?d/(h*Ve):0,f=m*Math.sqrt(1-h*h);return{shipTime:2*l+f,homeTime:2*c+m,burnTime:l,coastTime:f,topSpeed:h,fuelBurnt:r?e.fuel:i,coasts:r}}const yT=299792458,bT=9.81,hs=720,Vo=170,Re={top:12,right:10,bottom:24,left:40};function vT(t,e){const n=hs-Re.left-Re.right,s=Vo-Re.top-Re.bottom,o=d=>Re.left+d/t.shipTime*n,a=d=>Re.top+s-d/Math.max(t.topSpeed,1e-12)*s,i=e.acceleration*bT,r=24,l=Array.from({length:r+1},(d,m)=>t.burnTime*m/r).map(d=>[d,Math.tanh(i*d/yT)]),c=[...l.map(([d,m])=>[d,m]),...l.reverse().map(([d,m])=>[t.shipTime-d,m])].map(([d,m])=>`${o(d).toFixed(1)},${a(m).toFixed(1)}`).join(" "),u=t.coasts?`<text x="${((o(t.burnTime)+o(t.shipTime-t.burnTime))/2).toFixed(1)}" y="${(a(t.topSpeed)+14).toFixed(1)}" text-anchor="middle">engine off, ${Rt(t.coastTime)}</text>`:"";return`<svg class="trip" viewBox="0 0 ${hs} ${Vo}" role="img" aria-label="Speed against the ship's clock"><line class="grid" x1="${Re.left}" x2="${hs-Re.right}" y1="${a(0)}" y2="${a(0)}"/><line class="grid" x1="${Re.left}" x2="${hs-Re.right}" y1="${a(t.topSpeed)}" y2="${a(t.topSpeed)}"/><text x="${Re.left}" y="${a(t.topSpeed)-3}">${fh(t.topSpeed)}</text><polyline class="line" points="${c}"/>${u}<text x="${Re.left}" y="${Vo-6}">departure</text><text x="${hs-Re.right}" y="${Vo-6}" text-anchor="end">arrival, ${Rt(t.shipTime)} on board</text></svg>`}function kT(t,e){const n=Dn.map(a=>({destination:a,trip:ph(a.metres,t)})),s=n.map(({destination:a,trip:i})=>{const r=[a.name===e?"chosen":"",i.coasts?"coasts":""].filter(Boolean).join(" "),l=i.coasts?`all ${Ha(t.fuel)}, then coasts`:Ha(i.fuelBurnt);return`<tr${r?` class="${r}"`:""} data-destination="${a.name}"><th scope="row">${a.name}</th><td>${a.said}</td><td>${Rt(i.shipTime)}</td><td>${Rt(i.homeTime)}</td><td>${fh(i.topSpeed)}</td><td>${l}</td></tr>`}).join(""),o=n.find(({destination:a})=>a.name===e)??n[0];return`<figure class="rocket"><table class="voyages"><thead><tr><th>to</th><th>distance</th><th>on board</th><th>at home</th><th>top speed</th><th>fuel burnt</th></tr></thead><tbody>${s}</tbody></table>`+(o?`<h4>To ${o.destination.name}: speed against the ship's clock</h4>${vT(o.trip,t)}`:"")+"</figure>"}function mg(t){return{dryMass:js.dryMass,fuel:Number(t.fuel)*js.dryMass,exhaust:Number(t.exhaust)/100,acceleration:Number(t.acceleration)}}const Su=365.25*86400,$T=94607e11,xT=new Intl.NumberFormat("en-US",{notation:"compact",maximumSignificantDigits:2}),fl={name:"rocket",summary:"a relativistic rocket: how long a trip takes on board and at home, and what it burns",parameters:[{name:"acceleration",label:"Acceleration",description:"what the crew feels while the engine burns, in g",min:.05,max:3,step:.05,initial:.3,show:t=>`${t.toFixed(2)} g`},{name:"fuel",label:"Fuel",description:"fuel on board, as a multiple of the ship's own mass",min:.1,max:1e13,step:.05,initial:js.fuel/js.dryMass,scale:"log",show:t=>`${xT.format(t)} × the ship`},{name:"exhaust",label:"Exhaust speed",description:"the speed of what leaves the engine, in percent of the speed of light",min:1,max:100,step:1,initial:js.exhaust*100,show:t=>`${Math.round(t)}% of c`},{name:"to",label:"To",description:"where to fly",choices:Dn.map(t=>t.name),initial:"Proxima Centauri"}],run(t){const e=mg(t),n=String(t.to),s=Dn.find(({name:i})=>i===n)??Dn[0],o=ph(s.metres,e),a=o.coasts?`all ${Ha(e.fuel)} of fuel, then coasts`:`${Ha(o.fuelBurnt)} of fuel`;return{text:`to ${s.name}, ${s.said}: ${Rt(o.shipTime)} on board, ${Rt(o.homeTime)} at home, top speed ${fh(o.topSpeed)}, ${a}`,html:kT(e,n),data:{ship:{dryMassTonnes:e.dryMass,fuelTonnes:e.fuel,exhaustFractionOfC:e.exhaust,accelerationG:e.acceleration},trip:{to:s.name,distance:s.said,distanceLightYears:s.metres/$T,onBoardYears:o.shipTime/Su,atHomeYears:o.homeTime/Su,topSpeedFractionOfC:o.topSpeed,fuelBurntTonnes:o.fuelBurnt,coasts:o.coasts}}}}},Xo=[{name:"Proxima Centauri",ra:14.495,dec:-62.68,lightYears:4.24},{name:"Alpha Centauri",ra:14.66,dec:-60.83,lightYears:4.37},{name:"Barnard's Star",ra:17.963,dec:4.69,lightYears:5.96},{name:"Wolf 359",ra:10.941,dec:7.01,lightYears:7.86},{name:"Lalande 21185",ra:11.056,dec:35.97,lightYears:8.31},{name:"Sirius",ra:6.752,dec:-16.72,lightYears:8.58},{name:"Luyten 726-8",ra:1.65,dec:-17.95,lightYears:8.73},{name:"Ross 154",ra:18.83,dec:-23.84,lightYears:9.69},{name:"Ross 248",ra:23.699,dec:44.18,lightYears:10.3},{name:"Epsilon Eridani",ra:3.549,dec:-9.46,lightYears:10.52},{name:"Lacaille 9352",ra:23.098,dec:-35.85,lightYears:10.72},{name:"Ross 128",ra:11.796,dec:.8,lightYears:11.01},{name:"EZ Aquarii",ra:22.643,dec:-15.3,lightYears:11.1},{name:"61 Cygni",ra:21.115,dec:38.75,lightYears:11.4},{name:"Procyon",ra:7.655,dec:5.22,lightYears:11.46},{name:"Struve 2398",ra:18.713,dec:59.63,lightYears:11.5},{name:"Groombridge 34",ra:.306,dec:44.02,lightYears:11.6},{name:"Epsilon Indi",ra:22.056,dec:-56.78,lightYears:11.87},{name:"Tau Ceti",ra:1.734,dec:-15.94,lightYears:11.91}];function Zo(t,e){const n=e.radius/e.reach;return t.map(({name:s,ra:o,dec:a,lightYears:i})=>{const r=o/24*2*Math.PI,l=a/180*Math.PI,h=i*Math.cos(l)*Math.cos(r),c=i*Math.cos(l)*Math.sin(r),u=i*Math.sin(l),d=c*Math.cos(e.yaw)-h*Math.sin(e.yaw),m=h*Math.cos(e.yaw)+c*Math.sin(e.yaw),f=u*Math.cos(e.pitch)-m*Math.sin(e.pitch),p=m*Math.cos(e.pitch)+u*Math.sin(e.pitch);return{name:s,x:d*n,y:-f*n,depth:p}})}const Xt=299792458,ST=9.81;function TT(t,e,n){const s=e.acceleration*ST,o=u=>({distance:Xt*Xt/s*(Math.cosh(s*u/Xt)-1),homeTime:Xt/s*Math.sinh(s*u/Xt),speed:Math.tanh(s*u/Xt)}),a=o(t.burnTime),i=t.homeTime-2*a.homeTime,r=i*t.topSpeed*Xt,l=2*a.distance+r,h=Math.max(0,Math.min(n,t.shipTime));if(h<=t.burnTime){const u=o(h);return{along:u.distance/l,homeTime:u.homeTime,speed:u.speed}}if(h<=t.burnTime+t.coastTime){const u=(h-t.burnTime)/t.coastTime;return{along:(a.distance+u*r)/l,homeTime:a.homeTime+u*i,speed:t.topSpeed}}const c=o(t.shipTime-h);return{along:1-c.distance/l,homeTime:t.homeTime-c.homeTime,speed:c.speed}}const Qo=12.5,Tu=9,Mu=1.5,MT=new Set(["Alpha Centauri"]),Se={ground:"#06080f",ring:"rgba(127,166,234,0.22)",stem:"rgba(127,166,234,0.18)",star:"#dfe7f5",dim:"#7d8aa3",sun:"#ffd98a",way:"#ff9d6e",ship:"#ffffff"};function AT(t,e,n){const s=t.getContext("2d");if(!s)return()=>{};const o=s,a=window.matchMedia("(prefers-reduced-motion: reduce)").matches,i=new Set(Dn.map(({name:b})=>b));let r={yaw:.6,pitch:.45,radius:1,reach:Qo},l=0,h=performance.now(),c=null,u=[];const d=()=>({x:t.clientWidth/2,y:t.clientHeight/2});function m(b){const v=t.clientWidth,k=t.clientHeight,x=window.devicePixelRatio||1;t.width!==Math.round(v*x)&&(t.width=Math.round(v*x),t.height=Math.round(k*x)),o.setTransform(x,0,0,x,0,0),o.fillStyle=Se.ground,o.fillRect(0,0,v,k),!a&&!c&&(r={...r,yaw:r.yaw+.0015}),r={...r,radius:Math.min(v,k)*.47};const S=d(),$=T=>({x:S.x+T.x,y:S.y+T.y});o.font="11px ui-monospace, Menlo, monospace";for(const T of[5,10]){const B=Zo(Array.from({length:73},(H,D)=>({name:"",ra:D/72*24,dec:0,lightYears:T})),r);o.beginPath(),B.forEach((H,D)=>D?o.lineTo($(H).x,$(H).y):o.moveTo($(H).x,$(H).y)),o.strokeStyle=Se.ring,o.stroke();const q=$(B[0]??{x:0,y:0});o.fillStyle=Se.dim,o.fillText(`${T} ly`,q.x+4,q.y-3)}const{ship:M,chosen:I}=e(),C=Dn.find(({name:T})=>T===I),N=Xo.find(({name:T})=>T===I),j=C?ph(C.metres,M):null;u=Zo(Xo,r);const F=Zo(Xo.map(T=>({...T,lightYears:T.lightYears*Math.cos(T.dec/180*Math.PI),dec:0})),r),G=u.map((T,B)=>B).sort((T,B)=>(u[T]?.depth??0)-(u[B]?.depth??0));for(const T of G){const B=$(u[T]??{x:0,y:0}),q=$(F[T]??{x:0,y:0}),H=u[T]?.name??"",D=((u[T]?.depth??0)+Qo)/(2*Qo);o.strokeStyle=Se.stem,o.beginPath(),o.moveTo(B.x,B.y),o.lineTo(q.x,q.y),o.stroke(),o.fillStyle=H===I?Se.way:Se.star,o.globalAlpha=.45+.55*D,o.beginPath(),o.arc(B.x,B.y,1.6+1.8*D,0,2*Math.PI),o.fill(),i.has(H)&&(o.strokeStyle=H===I?Se.way:Se.dim,o.beginPath(),o.arc(B.x,B.y,7,0,2*Math.PI),o.stroke()),o.fillStyle=H===I?Se.way:Se.dim,MT.has(H)||o.fillText(H,B.x+10,B.y+4),o.globalAlpha=1}if(o.fillStyle=Se.sun,o.beginPath(),o.arc(S.x,S.y,4,0,2*Math.PI),o.fill(),o.fillText("the Sun",S.x+8,S.y-6),j&&C){const T=C.towards?Zo([{name:"",...C.towards,lightYears:Qo*1.15}],r)[0]:null,B=N?u[Xo.indexOf(N)]:T,q=(b-h)/1e3%(Tu+2*Mu),H=a?.5:Math.min(1,Math.max(0,(q-Mu)/Tu)),D=TT(j,M,H*j.shipTime);if(B){const Z=$(B);o.strokeStyle=Se.way,o.setLineDash(N?[]:[4,4]),o.beginPath(),o.moveTo(S.x,S.y),o.lineTo(Z.x,Z.y),o.stroke(),o.setLineDash([]);const ae={x:S.x+(Z.x-S.x)*D.along,y:S.y+(Z.y-S.y)*D.along};o.fillStyle=Se.ship,o.beginPath(),o.arc(ae.x,ae.y,3,0,2*Math.PI),o.fill(),N||o.fillText(`to ${C.name}, ${C.said}: not to scale`,12,k-34)}else o.fillStyle=Se.dim,o.fillText(`${C.name} is inside the dot: the planets are a thousandth of a light-year away`,12,k-34);o.fillStyle=Se.star,o.font="13px ui-monospace, Menlo, monospace",o.fillText(`on board ${Rt(H*j.shipTime)}`,12,22),o.fillText(`at home  ${Rt(D.homeTime)}`,12,40),o.fillStyle=Se.dim,o.fillText(`${(D.speed*100).toFixed(D.speed>.99?4:1)}% of c`,12,58),o.fillText("drag to turn",v-96,k-14)}l=a&&!c?0:requestAnimationFrame(m)}const f=b=>{const v=t.getBoundingClientRect();return{x:b.clientX-v.left,y:b.clientY-v.top}},p=b=>{c=f(b),t.setPointerCapture(b.pointerId),l||(l=requestAnimationFrame(m))},g=b=>{if(!c)return;const v=f(b);r={...r,yaw:r.yaw+(v.x-c.x)*.01,pitch:Math.max(-1.4,Math.min(1.4,r.pitch+(v.y-c.y)*.01))},c=v},w=b=>{const v=f(b),k=d(),x=u.find(S=>i.has(S.name)&&Math.hypot(k.x+S.x-v.x,k.y+S.y-v.y)<12);c=null,x&&(h=performance.now(),n(x.name))};return t.addEventListener("pointerdown",p),t.addEventListener("pointermove",g),t.addEventListener("pointerup",w),l=requestAnimationFrame(m),()=>{cancelAnimationFrame(l),t.removeEventListener("pointerdown",p),t.removeEventListener("pointermove",g),t.removeEventListener("pointerup",w)}}const OT=(t,e)=>{let n=mh(fl);const s=l=>{n=l.detail};t.addEventListener(ml,s);const o=ug(fl)(t,e),a=l=>{const h=l.target?.closest("[data-destination]")?.getAttribute("data-destination");h&&ul(t,{to:h})};t.addEventListener("click",a);const i=y("canvas",{class:"starmap","aria-label":"The stars within twelve light-years of the Sun, turning, with the ship flying the chosen trip"});t.prepend(i);const r=AT(i,()=>({ship:mg(n),chosen:String(n.to)}),l=>ul(t,{to:l}));return()=>{r(),o?.(),t.removeEventListener(ml,s),t.removeEventListener("click",a)}},ET={name:"rocket",programs:[fl],apps:{rocket:OT}},pl=["Go to the blog section,","You should see a list of posts,",'The last post title should be "Hello Blog", this post'];function IT(t){let e=0,n="";const s=[],o={},a=h=>{const c=h.exec(t.slice(e));return c&&(e+=c[0].length),c?.[0]},i=h=>{n+=n.length===0?h.toLowerCase():h[0]?.toUpperCase()+h.slice(1).toLowerCase()},r=(h,c,u)=>{const d=o[c]??1;o[c]=d+1;const m=/shouldBe/i.test(n)&&!s.some(f=>f.name==="expected");s.push({value:h,name:m?"expected":`${c}${d}`,type:u})};let l=-1;for(;e<t.length&&l!==e;){l=e,a(/^[^a-z0-9"]+/i);const h=a(/^[a-z]+/i);h&&i(h);const c=a(/^"[^"]+"/);c&&(r(c,"s","String"),i("S"));const u=a(/^[0-9]+/);u&&(r(u,"n","int"),i("N"))}return{name:n,arguments:s,text:t}}const ea=(t,e,n,s)=>`<div class="${s}"><h4>${A(t)}</h4><pre><code>${We(n,e)}</code></pre></div>`;function Au(t){const e=t.map(s=>`context.${s.name}(${s.arguments.map(o=>o.value).join(", ")});`),n=Math.max(0,...e.map(s=>s.length));return e.map((s,o)=>`  ${s.padEnd(n)}  // ${t[o]?.text.trim()}`).join(`
`)}function Ou(t){const e=new Set;return t.filter(n=>!e.has(n.name)&&e.add(n.name))}function fg(t){const e=t.map(IT).filter(i=>i.name.length>0),n=`@Test
public void post() {
${Au(e)}
}`,s=`test("post", () => {
${Au(e)}
});`,o=Ou(e).map(i=>`public void ${i.name}(${i.arguments.map(r=>`${r.type} ${r.name}`).join(", ")}) {
  // to write
}`).join(`

`),a=Ou(e).map(i=>`${i.name}(${i.arguments.map(r=>r.name).join(", ")}) {
  // to write
}`).join(`

`);return'<div class="step-code">'+ea("The test, for the server","java",n,"step-test")+ea("The test, for the client","js",s,"step-test")+ea("What is left to write, in Java","java",o,"step-context")+ea("And in JavaScript","js",a,"step-context")+"</div>"}function CT(t){const e=y("textarea",{class:"step-post",rows:6,spellcheck:!1,"aria-label":"A post, one step a line"});e.value=pl.map(o=>`* ${o}`).join(`
`);const n=y("div"),s=()=>{n.innerHTML=fg(e.value.split(`
`).map(o=>o.replace(/^\s*[*-]\s*/,"")))};e.addEventListener("input",s),t.replaceChildren(e,n),s()}const NT=()=>`<pre class="step-post">${pl.map(t=>`* ${t}`).join(`
`)}</pre>${fg(pl)}`,jT={name:"step-names",apps:{"step-names":CT},stills:{"step-names":NT}};class LT{constructor(e,n=lt){this.phrases=n,this.element.hidden=!0,this.element.append(this.line),this.watched=typeof IntersectionObserver=="function"?new IntersectionObserver(s=>{for(const o of s)this.away=!o.isIntersecting;this.place()}):void 0,this.watched?.observe(e)}phrases;element=y("div",{class:"wb-strip","aria-hidden":"true"});line=y("div",{class:"wb-strip-line"});watched;away=!1;figures=0;show(e,n=new Map){const s=e.flatMap(o=>o.painting?.figure?[{node:o.node,title:o.title,figure:o.painting.figure}]:[]);this.line.replaceChildren(...s.map(({node:o,title:a,figure:i})=>{const r=n.get(o);return y("span",{class:"wb-strip-figure","data-node":o},y("span",{class:"wb-strip-title"},a)," ",y("strong",{},i.unit?`${i.said} ${i.unit}`:i.said),r===void 0?null:y("span",{class:"wb-strip-was"},` ${this.phrases.report.was(r)}`))})),this.figures=s.length,this.place()}stop(){this.watched?.disconnect()}place(){this.element.hidden=!this.away||this.figures===0}}function Eu(t,e){const n=new Map;for(const s of t){if(n.has(s.name))throw new Error(`two ${e} are called ${s.name}`);n.set(s.name,s)}return n}function pg(t,e){return{kinds:Eu(t,"kinds of node"),types:Eu(e,"kinds of wire")}}function gg(t){return pg([...t.kinds.values()].map(e=>e.plain?{...e,...e.plain}:e),[...t.types.values()].map(e=>e.plain?{...e,...e.plain}:e))}function PT(t){const e=new Set(t.nodes.map(a=>a.id)),n=new Map;for(const{from:a,to:i}of t.wires)e.has(a.node)&&n.set(i.node,(n.get(i.node)??new Set).add(a.node));const s=new Set,o=()=>t.nodes.find(a=>!s.has(a.id)&&[...n.get(a.id)??[]].every(i=>s.has(i)));for(let a=o();a!==void 0;a=o())s.add(a.id);return[...s,...t.nodes.filter(a=>!s.has(a.id)).map(a=>a.id)]}function wg(t,e){const n=new Map(t.nodes.map(a=>[a.id,e.kinds.get(a.kind)])),s=PT(t).filter(a=>n.get(a)?.role!=="dial"),o=new Map(s.flatMap(a=>{const i=n.get(a);if(i?.inputs.find(h=>h.name===i.shows)?.type!=="number")return[];const r=hn(t,e,a),l=t.wires.find(h=>h.to.node===a&&h.to.pin===i.shows&&h.from.node===r);return l&&n.has(l.from.node)?[[a,l.from]]:[]}));return s.filter(a=>!o.has(a)).map(a=>({node:a,shown:s.flatMap(i=>{const r=o.get(i);return r?.node===a?[{node:i,from:r.pin}]:[]})}))}const BT=7,ta=3;function FT(t,e,n){const s=Vl(t,n),o=wg(t,e).filter(a=>s.has(a.node));return o.length<=BT?o:[...o.slice(0,ta),{folded:o.slice(ta,-ta)},...o.slice(-ta)]}const RT=/\[([^[\]]*)\]/,DT=/\{([A-Za-z0-9-]+)\}/,Iu=(t,e)=>t.split(DT).flatMap((n,s)=>s%2===1?[{blank:n,holds:e[n]??""}]:n===""?[]:[{words:n}]);function WT(t,e){return t.split(RT).flatMap((n,s)=>{if(s%2===0)return Iu(n,e);const o=Iu(n,e);return[{run:o,said:o.every(a=>!("blank"in a)||a.holds.trim()!=="")}]})}function HT(t,e){const n=a=>e.get(a.type)?.writable!==!0,[s,...o]=t.inputs;return s!==void 0&&n(s)&&!o.some(a=>a.optional!==!0&&n(a))?s:void 0}const yg=t=>t.type==="flag",Cu=t=>t.label===""||yg(t)?`{${t.name}}`:`${t.label} {${t.name}}`,Nu=t=>t.optional===!0||yg(t);function qT(t,e){if(t.sentence!==void 0)return t.sentence;const n=HT(t,e),s=t.inputs.filter(i=>i!==n),o=s.filter(i=>!Nu(i)).map(Cu),a=s.filter(Nu).map(Cu);return[t.title,...o.map((i,r)=>`${r===0?":":","} ${i}`),...a.map((i,r)=>`[${o.length===0&&r===0?":":","} ${i}]`)].join("")}function zT(t,e,n,s,o,a){if(typeof t=="boolean")return t?n.label:"";const i=dn(e,n,s,a,o);return i.kind==="choice"?i.choices.find(r=>r.value===String(t))?.label??String(t):i.kind==="span"?String(t).trim().split(/\s+/).join(" and "):typeof t=="number"?i.kind==="number"&&i.show?i.show(t):oe(t):String(t).replace(/\s+/g," ").trim()}function GT(t,e,n,s,o,a){const i=n.wires.find(h=>h.to.node===t.id&&h.to.pin===e.name);if(i&&s.types.get(e.type)?.writable!==!0){const h=n.nodes.find(c=>c.id===i.from.node);return h?.title??s.kinds.get(h?.kind??"")?.title??i.from.node}const r=o.get(t.id),l=r?.state==="done"?r.inputs[e.name]??r.settled[e.name]:void 0;return l===void 0?"":zT(l,t,e,s,o,a)}function _T(t,e,n,s,o){const a=n.kinds.get(t.kind);return Object.fromEntries((a?.inputs??[]).map(i=>[i.name,GT(t,i,e,n,s,o)]))}const UT={one:"row",many:"rows"},YT=(t,e)=>t.rows.some(n=>n[e.name]!==t.rows[0]?.[e.name]);function fr(t){const e=t.columns.filter(r=>r.key),n=e.filter(r=>YT(t,r)),s=n.length>0?n:e,o=Jp(s),a=(s.length===1?s[0]:o.length===s.length?o[0]:void 0)?.name.toLowerCase(),i=a===void 0?void 0:Up(a);return a!==void 0&&i!==void 0?{one:a,many:i}:UT}const bg=t=>t.length>1?`${t.slice(0,-1).join(", ")} and ${t.at(-1)}`:t[0]??"",pr=(t,e)=>`${t} ${t===1?e.one:e.many}`;function JT(t){const e=t.columns.find(a=>a.key&&a.name.toLowerCase()==="year");if(e===void 0)return;const n=t.rows.map(a=>a[e.name]).filter(a=>typeof a=="number");if(n.length===0)return;const[s,o]=[Math.min(...n),Math.max(...n)];return s===o?`in ${s}`:`${s} to ${o}`}function KT(t,e,n){const s=e&&Kp(e,t),o=n?void 0:JT(t);if(e===void 0||s===void 0)return[pr(t.rows.length,fr(t)),o].filter(Boolean).join(", ");if(s.count===0)return[`all ${pr(t.rows.length,fr(t))}`,o].filter(Boolean).join(", ");const a=`keeps ${t.rows.length===0?"none":t.rows.length} of ${pr(e.rows.length,fr(e))}`;return n?a:[a,s.named?`leaving out ${bg(s.named)}`:o].filter(Boolean).join(", ")}function VT(t,e,n){if(t.role==="paint")return e.painting?.caption??e.said;const s=t.outputs[0],o=s?.type==="table"?e.outputs[s.name]:void 0,a=t.inputs.find(i=>i.type==="table");return o===void 0?e.said:KT(o,a&&e.inputs[a.name],n)}function XT(t,e,n){const s=e.outputs[n.from],o=n.said??(typeof s=="number"?oe(s):void 0);return[t.outputs.find(a=>a.name===n.from)?.label??n.from,o].filter(Boolean).join(" ")}function ZT(t,e,n={}){const s=VT(t,e,n.brief===!0);if(n.brief)return s;const o=t.role==="paint"?void 0:t.outputs[0]?.name,a=n.shown??[],i=[...t.role==="paint"&&n.title!==void 0?[n.title]:[],...a.filter(h=>h.from===o).map(h=>h.title)],r=i.length===0?s:[s,`shown as ${bg(i)}`].filter(Boolean).join(", "),l=a.filter(h=>h.from!==o).map(h=>`${XT(t,e,h)}, shown as ${h.title}`);return[r,...l].filter(Boolean).join("; ")}function QT(t,e,n){const{xs:s,ys:o,rows:a}=_n(t,e,n),i=Gs(s,o),r=t.columns.filter(c=>c.key),l=(c,u)=>r.map(d=>Ae(c[d.name])).join(" ")||String(u+1),h=a.map((c,u)=>({x:s[u]??0,y:o[u]??0,key:l(c,u)}));return{picture:Fp({points:h,x:e,y:n,fit:i}),fit:i}}const gr=t=>t===""?"":`${t[0]?.toUpperCase()}${t.slice(1)}${/[.!?…]$/.test(t)?"":"."}`,eM=t=>typeof t=="object"&&t!==null&&"columns"in t&&"rows"in t;function ju(t){const[e,n,s]=[t.inputs.table,t.inputs.x??t.settled.x,t.inputs.y??t.settled.y];return eM(e)&&typeof n=="string"&&typeof s=="string"?QT(e,n,s).picture.html:void 0}function tM(t,e){return e?.state!=="done"&&e?.state!=="failed"?new Set:new Set(t.inputs.flatMap(n=>typeof n.editor=="object"&&n.editor.kind==="values"&&Jn(e.inputs[n.editor.test])?.asks==="nothing"?[n.name]:[]))}function nM(t,e,n,s,o,a){const i=e.nodes.find(p=>p.id===t.node),r=i&&n.kinds.get(i.kind),l=s.get(t.node),h=p=>{const g=e.nodes.find(w=>w.id===p);return g?.title??n.kinds.get(g?.kind??"")?.title??p};if(!i||!r)return{parts:[{words:i?.title??i?.kind??t.node}],gave:gr($t(l,i?.kind??t.node).said),trouble:!0};const c=tM(r,l),u=WT(qT(r,n.types),_T(i,e,n,s,o)).filter(p=>!("run"in p&&p.run.some(g=>"blank"in g&&c.has(g.blank))));if(l?.state!=="done"){const p=$t(l,i.kind,l?.state==="blocked"?h(l.by):void 0),g={parts:u,gave:gr(p.said),trouble:p.trouble};if(i.kind!=="trend")return g;const w=l&&"was"in l&&l.was&&ju(l.was);return w?{...g,picture:w,stale:!0}:l===void 0||l.state==="unknown"||l.state==="waiting"||l.state==="blocked"&&l.fetching!==void 0?{...g,picture:""}:g}const d=t.shown.map(p=>{const g=a.get(p.node);return{title:g?.title??h(p.node),from:p.from,...g?.said!==void 0&&{said:g.said}}}),m=gr(ZT(r,l,{title:i.title??r.title,shown:d})),f=i.kind==="trend"?ju(l):void 0;return f===void 0?{parts:u,gave:m,trouble:!1}:{parts:u,gave:m,trouble:!1,picture:f}}const sM=60,At=t=>Math.round(t*10)/10;function va(t,e){const n=Math.max(sM,Math.abs(e.x-t.x)/2);return`M${At(t.x)} ${At(t.y)} C${At(t.x+n)} ${At(t.y)} ${At(e.x-n)} ${At(e.y)} ${At(e.x)} ${At(e.y)}`}const na=24,cs={value:18,foot:36,note:34},wr=(t,e)=>t.length>e?`${t.slice(0,e-1)}…`:t,yr=(t,e)=>`var(${t.types.get(e)?.colour??"--dim"})`;function oM(t,e,n,s){const o=new Map(t.nodes.map(g=>[g.id,xt(e.kinds.get(g.kind))])),a=Math.max(0,...t.nodes.map(g=>g.x+(o.get(g.id)?.width??we.width))),i=Math.max(0,...t.nodes.map(g=>g.y+(o.get(g.id)?.height??0))),[r,l]=[Math.min(0,...t.nodes.map(g=>g.x)),Math.min(0,...t.nodes.map(g=>g.y))],h=new Map(t.nodes.map(g=>[g.id,g])),c=g=>{const w=h.get(g);return w?w.title??e.kinds.get(w.kind)?.title??w.kind:g},u=t.wires.flatMap(({from:g,to:w})=>{const[b,v]=[h.get(g.node),h.get(w.node)],k=b&&o.get(b.id)?.outputs.get(g.pin),x=v&&o.get(v.id)?.inputs.get(w.pin);if(!b||!v||!k||!x)return[];const S=e.kinds.get(b.kind)?.outputs.find($=>$.name===g.pin)?.type??"value";return[L("path",{class:"bp-wire",d:va({x:b.x+k.x,y:b.y+k.y},{x:v.x+x.x,y:v.y+x.y}),style:`stroke: ${yr(e,S)}`})]}),d=ei(t,e),m=t.nodes.map(g=>{const w=e.kinds.get(g.kind),b=o.get(g.id)??xt(void 0),v=n.get(g.id),k=v?.state==="done"?v.settled:{},x=$t(v,g.kind,v?.state==="blocked"?c(v.by):void 0,d.has(g.id)),S=new Set(t.wires.filter(C=>C.to.node===g.id).map(C=>C.to.pin)),$=(w?.outputs??[]).map(C=>{const N=b.outputs.get(C.name)?.y??0;return[L("text",{class:"pin-label out",x:b.width-12,y:N+4,"text-anchor":"end"},C.label),L("circle",{class:"pin",cx:b.width,cy:N,r:4.5,style:`fill: ${yr(e,C.type)}`})]}),M=w?.role==="note",I=(w?.inputs??[]).map(C=>{const N=b.inputs.get(C.name)?.y??0;if(M){const G=Xp(String(g.values[C.name]??""),cs.note).slice(0,(b.rows.get(C.name)??1)+1);return L("text",{class:"note-text",x:10,y:N-2},G.map((T,B)=>L("tspan",{x:10,dy:B===0?0:15},T)))}const j=g.values[C.name],F=S.has(C.name)?null:j!==void 0?{text:cn(dn(g,C,e,s,n),j),how:"written"}:k[C.name]!==void 0?{text:`${String(k[C.name])}`,how:"settled"}:C.initial!==void 0?{text:cn(dn(g,C,e,s,n),C.initial),how:"initial"}:C.optional?null:{text:"—",how:"missing"};return[L("circle",{class:S.has(C.name)?"pin":"pin open",cx:0,cy:N,r:4.5,style:`${S.has(C.name)?"fill":"stroke"}: ${yr(e,C.type)}`}),L("text",{class:"pin-label in",x:12,y:N+4},C.label),F?L("text",{class:`value ${F.how}`,x:b.width-10,y:N+4,"text-anchor":"end"},wr(F.text,b.width<we.width?cs.value-8:cs.value)):null]});return L("g",{class:`bp-node bp-role-${w?.role??"unknown"}${x.trouble?" trouble":""}${d.has(g.id)?" no-answer":""}`,"data-node":g.id,transform:`translate(${g.x} ${g.y})`},L("rect",{class:"body",width:b.width,height:b.height,rx:6}),L("path",{class:"head",d:`M0 ${we.header} V6 Q0 0 6 0 H${b.width-6} Q${b.width} 0 ${b.width} 6 V${we.header} Z`}),L("text",{class:"title",x:10,y:19},wr(g.title??w?.title??g.kind,30)),$,I,L("text",{class:`foot${x.trouble?" trouble":""}`,x:10,y:b.height-7},x.said.length>cs.foot?L("title",{},x.said):null,wr(x.said,cs.foot)))}),[f,p]=[a-r+na*2,i-l+na*2];return L("svg",{class:"bp-diagram",viewBox:`${r-na} ${l-na} ${f} ${p}`,role:"img","aria-label":`A blueprint of ${t.nodes.length} nodes and ${t.wires.length} wires`},L("g",{class:"wires"},u),L("g",{class:"nodes"},m)).html}class aM{element;drawing=y("figure",{class:"bp-drawn st-map-drawing"});shown=null;label="";drawn=null;constructor(e){this.element=y("details",{class:"st-map"},y("summary",{},e),this.drawing),this.element.addEventListener("toggle",()=>this.paint())}show(e,n,s,o,a){this.shown=[e,n,s,o],this.label=a,this.paint()}paint(){if(!this.element.open||!this.shown)return;const[e,n,s,o]=this.shown,a=oM(Is(e,n),n,s,o);a!==this.drawn&&(this.drawn=a,this.drawing.innerHTML=a),this.drawing.querySelector("svg")?.setAttribute("aria-label",this.label)}}function vg(t){return t.map(e=>"words"in e?e.words:"blank"in e?e.holds:e.said?vg(e.run):"").join("")}function iM(t,e){const n=new Set,s=r=>{const l=[];let h=[];const c=()=>{const u=vg(h);u&&l.push({words:u}),h=[]};for(const u of r){if(!("blank"in u)||!e.has(u.blank)||n.has(u.blank)){h.push(u);continue}c(),n.add(u.blank),l.push(e.get(u.blank)?.editor.kind==="flag"?{blank:u.blank,flag:!0}:{blank:u.blank})}return c(),l},o=[];let a=[];const i=()=>{o.push(...s(a)),a=[]};for(const r of t){if(!("run"in r)){a.push(r);continue}i(),(r.said||r.run.every(h=>!("blank"in h)||e.has(h.blank)))&&o.push({run:s(r.run),said:r.said})}return i(),o}const Lu=t=>JSON.stringify(t.map(e=>"run"in e?{run:e.run}:e));class rM{constructor(e){this.node=e,this.element=y("li",{class:"st-step","data-node":e,tabindex:-1},this.number,y("div",{class:"st-body"},this.told,this.sentence,this.gave,this.picture))}node;element;number=y("span",{class:"st-number","aria-hidden":"true"});sentence=y("p",{class:"st-sentence"});told=y("p",{class:"st-told"});gave=y("p",{class:"st-gave"});picture=y("div",{class:"st-picture"});rows=new Map;runs=[];shape="";drawn;show(e){this.number.textContent=String(e.number);const n=iM(e.parts,e.controls);Lu(n)!==this.shape&&this.build(n),n.flatMap(o=>"run"in o?[o]:[]).forEach((o,a)=>this.runs[a]?.classList.toggle("st-unsaid",!o.said));for(const[o,a]of this.rows){const i=e.controls.get(o);i&&a.show(i.editor.kind==="flag"?{...i,beside:()=>[y("span",{class:"st-flag-words"},i.options.label)]}:i)}this.told.textContent=e.told??"",this.told.hidden=e.told===void 0,this.gave.textContent=e.gave,this.gave.classList.toggle("trouble",e.trouble),e.picture!==this.drawn&&(this.drawn=e.picture,this.picture.innerHTML=e.picture??""),this.picture.hidden=e.picture===void 0,this.picture.classList.toggle("st-stale",e.stale===!0)}build(e){const n=this.element.ownerDocument,s=[...this.rows].find(([,r])=>r.element.contains(n.activeElement))?.[0],o=e.flatMap(r=>"run"in r?r.run:[r]),a=new Map(o.flatMap(r=>"blank"in r?[[r.blank,r.flag?"LABEL":"SPAN"]]:[]));for(const[r,l]of this.rows)a.get(r)!==l.element.tagName&&(l.clear(),this.rows.delete(r));const i=r=>{if("words"in r)return r.words;const l=this.rows.get(r.blank)??new ti(y(r.flag?"label":"span",{class:"st-blank","data-blank":r.blank}));return this.rows.set(r.blank,l),l.element};this.runs=[],this.sentence.replaceChildren(...e.map(r=>{if(!("run"in r))return i(r);const l=y("span",{class:"st-run"},...r.run.map(i));return this.runs.push(l),l})),this.shape=Lu(e),s!==void 0&&this.rows.get(s)?.element.querySelector("select, input, textarea, button")?.focus({preventScroll:!0})}}const lM=["examples","text","help"];function hM({node:t,wire:e,dial:n,canvas:s,board:o}){const a=`${t.many} and ${e.many}`;return{label:"The steps the blueprint is made of, in the order its data flows",head:i=>`How it is made, in ${i===1?"one step":`${i} steps`}`,map:`As ${a}`,drawing:(i,r)=>`The blueprint as it now is: ${i} ${i===1?t.one:t.many} and ${r} ${r===1?e.one:e.many}`,instead:`Work on it as ${a}`,insteadAbout:`Work on it as ${a}: ${s.the} in this place, on the blueprint as it now is`,all:"Show all",chain:(i,r,l)=>l?`${i} stands on every step.`:`${i} stands on the ${r===1?"step":`${r} steps`} lit; the rest stand back.`,traced:(i,r,l)=>`${i} is ${l?"drawn":"worked out"} in step ${r}, lit with the steps it stands on.`,found:i=>`Step ${i} holds it back: what it says under it is why.`,helpLabel:"How the steps are read and changed",help:i=>[["Each step",`is a sentence, in the order the data flows. A word in a box is what the step is told: change it there, and every answer after it is worked out again. Under the step is what it gave, and where it is shown ${o.on}.`],[`A word that is also ${n.a} ${o.on}`,"is one value in two places: change either, and both change."],["How is this worked out?",`under a picture ${o.on} lights the steps it stands on, the rest standing back, and takes you to the step that works it out. Show all, or Escape, brings every step back.`],[`Under the ${n.many}`,"is what the last change did: what was done, then each figure it changed, as it is now and as it was. ↶ Undo there takes it back."],["Undo, or Ctrl+Z,","takes back the last change, and Redo, or Ctrl+Shift+Z, does it again. Reset goes back to the blueprint as the page wrote it; beside it is whose the one open is."],[`As ${a}`,"under the steps, draws the blueprint as it now is, to look at."],...i?[[`Work on it as ${a}`,`puts ${s.the} in this place, on the blueprint as it now is, where steps are added and taken out by hand. The steps are a flag away: flags steps on.`]]:[],["Examples","opens another of the page's blueprints here, or one of your own. Your changes to each are kept apart, in this browser."],["Text","is the blueprint as it is written, to read, copy or write by hand: Apply writes it."],["Link","copies a link to the blueprint as it now is: whoever opens it sees it so."]],keys:[["Ctrl+Z","takes back the last change, in a box too; Ctrl+Shift+Z, or Ctrl+Y, does it again. On a Mac, ⌘ does what Ctrl does."],["Escape","closes what is open over the steps, then brings every step back."]]}}class cM{constructor(e){this.setting=e,this.phrases=lt.in(e.words),this.said=hM(this.phrases.words),this.kit=e.words?.plainTitles?gg(e.kit):e.kit,this.work=new lh({...e,kit:this.kit},()=>this.render(),{positions:!1},this.phrases),this.board=new Ql({turn:(i,r,l)=>this.work.write(i,"value",r,l),find:i=>{this.setting.told?.("traced"),this.find(i)},trace:i=>{this.setting.told?.("traced"),this.trace(i)},point:i=>this.point(i),pointHow:i=>this.point(hn(this.work.now,this.kit,i)??i),rename:(i,r)=>this.work.edit(Pa(this.work.now,i,r)),undo:()=>this.work.undo(),redo:()=>this.work.redo()},this.phrases),this.strip=new LT(this.board.element,this.phrases),this.map=new aM(this.said.map);const n=(i,r,l,h)=>{const c=y("button",{type:"button",class:`st-key-${i}`,title:l},r);return c.addEventListener("click",h),c};this.keys={examples:n("examples","Examples","Open another blueprint here: one of the page's examples, or one of your own",()=>this.toggleExamples()),undo:n("undo","↶ Undo","Undo (Ctrl+Z)",()=>this.work.undo()),redo:n("redo","↷ Redo","Redo (Ctrl+Shift+Z)",()=>this.work.redo()),reset:n("reset","Reset","Reset the blueprint to what the page wrote",()=>this.work.reset()),text:n("text","Text","The blueprint as text, to read, copy or write",()=>this.toggleText()),help:n("help","Help","Help: how the steps are read and changed",()=>this.toggleHelp())};for(const i of lM)this.keys[i].setAttribute("aria-expanded","false");const s=n("link","Link","Copy a link to the blueprint as it is now",()=>{this.share()}),o=e.instead?n("instead",this.said.instead,this.said.insteadAbout,()=>this.setting.instead?.()):null,a=y("button",{type:"button",class:"st-all"},this.said.all);a.addEventListener("click",()=>this.untrace()),this.chain=y("p",{class:"st-chain",hidden:!0},this.chainSaid," ",a),this.column=y("section",{class:"st-steps",tabindex:-1,"aria-label":this.said.label},this.strip.element,this.head,this.chain,this.list),this.element=y("div",{class:"st-bench","data-bench":"steps"},y("div",{class:"wb-bar",role:"toolbar","aria-label":"Blueprint"},this.keys.examples,y("span",{class:"wb-reset"},this.keys.reset,this.whose),this.keys.undo,this.keys.redo,this.keys.text,s,this.keys.help,o),this.underBar,this.about,this.status,y("div",{class:"st-main"},y("section",{class:"st-answers"},this.board.element),this.column),this.map.element),this.listen(),this.work.still&&this.board.showStill(this.work.still),this.tellAbout(),this.render()}setting;element;kit;phrases;said;work;board;strip;map;cards=new Map;steps=[];list=y("ol",{class:"st-list"});head=y("p",{class:"st-head"});chainSaid=y("span",{});chain;column;about=y("p",{class:"bp-about st-about"});status=y("p",{class:"st-status","aria-live":"polite"});whose=y("span",{class:"wb-whose"});keys;panels=new hh;underBar=y("div",{class:"wb-under-bar"});traced=null;landed=null;pointed=null;placed(){}wake(){this.work.wake()}open(e){e!==this.work.example&&(this.forgetHand(),this.work.open(e),this.tellAbout())}ask(e){this.forgetHand(),this.work.ask(e)}stop(){this.work.stop(),this.strip.stop(),this.forgetHand()}tellAbout(){const{title:e,about:n}=this.work.example;this.about.replaceChildren(y("strong",{},e),n?` ${n}`:""),this.about.hidden=!e}render(){const e=this.element.contains(document.activeElement),{work:n}=this;this.traced&&!n.now.nodes.some(a=>a.id===this.traced?.picture)&&this.forgetTrace();const s=n.cards();(n.ran||!n.still)&&(this.board.show(n.dials(),s,this.traced?.picture??null,n.report),this.strip.show(s,n.report?.was)),this.drawSteps(s),this.keys.undo.disabled=!n.canUndo,this.keys.redo.disabled=!n.canRedo,this.keys.reset.disabled=!n.canReset,this.keys.undo.title=n.undoing?`Undo: ${n.undoing} (Ctrl+Z)`:"Undo (Ctrl+Z)",this.keys.redo.title=n.redoing?`Redo: ${n.redoing} (Ctrl+Shift+Z)`:"Redo (Ctrl+Shift+Z)",this.keys.examples.hidden=n.examples.length<2;const o=n.whose;this.whose.dataset.whose=o.is,this.whose.textContent=o.said,this.whose.title=o.about,this.status.textContent=n.notice,this.map.show(n.now,this.kit,n.evaluation,this.setting.files.read,this.said.drawing(n.now.nodes.length,n.now.wires.length)),e&&Xl(this.element,this.column)}drawSteps(e){const{work:n,kit:s}=this;this.steps=wg(n.now,s);const o=this.traced?new Set(FT(n.now,s,this.traced.picture).flatMap(l=>("folded"in l?l.folded:[l]).map(h=>h.node))):null,a=new Map(n.dials().flatMap(l=>l.targets.map(h=>[`${h.node}\0${h.pin}`,l]))),i=new Map(e.map(l=>[l.node,{title:l.title,...l.painting?.figure&&{said:[l.painting.figure.said,l.painting.figure.unit].filter(Boolean).join(" ")}}]));this.head.textContent=this.said.head(this.steps.length);const r=this.steps.map((l,h)=>{const c=this.cards.get(l.node)??new rM(l.node);return this.cards.set(l.node,c),c.show(this.shownOf(l,h+1,a,i)),c.element.classList.toggle("st-dim",o!==null&&!o.has(l.node)),c.element.classList.toggle("st-landed",l.node===this.landed?.node),c.element});for(const l of[...this.cards.keys()])this.steps.some(h=>h.node===l)||this.cards.delete(l);if((r.length!==this.list.children.length||r.some((l,h)=>this.list.children[h]!==l))&&this.list.replaceChildren(...r),this.chain.hidden=o===null,this.traced&&o){const l=this.steps.filter(h=>o.has(h.node)).length;this.chainSaid.textContent=this.said.chain(this.titleOf(this.traced.picture),l,l===this.steps.length)}this.markPointed()}shownOf(e,n,s,o){const{work:a,kit:i}=this,r=nM(e,a.now,i,a.evaluation,this.setting.files.read,o),l=a.now.nodes.find(b=>b.id===e.node),h=l&&i.kinds.get(l.kind),c=new Map,{landed:u}=this,d=u?.node===e.node&&a.notice===u.said?{told:u.said}:{};if(!l||!h)return{number:n,controls:c,...r,...d};const m=a.editorsOf(l),f=a.evaluation.get(l.id),g=(f?.state==="done"?f:f&&"was"in f?f.was:void 0)?.settled??{},w=b=>!r.parts.some(v=>"blank"in v&&v.blank===b);for(const b of h.inputs){const v=s.get(`${l.id}\0${b.name}`),k=m.get(b.name);if(v){const x=a.now.nodes.find(S=>S.id===v.node)?.values.value;c.set(b.name,{editor:v.editor,value:x,options:{style:"inline",label:v.label,changed:(S,$)=>a.write(v.node,"value",S,$)}})}else if(k&&!a.now.wires.some(x=>x.to.node===l.id&&x.to.pin===b.name)){const x=k.kind==="choice"||k.kind==="flag",S=g[b.name]??b.initial,$=k.kind==="flag"||k.kind==="choice"&&k.choices.some(M=>M.value===String(S));c.set(b.name,{editor:k,value:l.values[b.name]??($?S:void 0),options:{style:"inline",optional:b.optional===!0||!x&&b.initial!==void 0,...S!==void 0?{settled:String(S)}:w(b.name)?{nothing:""}:{},label:b.label||b.name,changed:(M,I)=>a.write(l.id,b.name,M,I)}})}}return{number:n,controls:c,...r,...d}}titleOf(e){const n=this.work.now.nodes.find(s=>s.id===e);return n?.title??this.kit.kinds.get(n?.kind??"")?.title??e}stepOf(e){return this.steps.find(n=>n.node===e||n.shown.some(s=>s.node===e))}trace(e){const n=this.stepOf(hn(this.work.now,this.kit,e)??e);if(!n)return;const s=this.said.traced(this.titleOf(e),this.steps.indexOf(n)+1,n.node===e);this.traced&&this.work.stopSaying(this.traced.said),this.traced={picture:e,by:n.node,said:s},this.landed={node:n.node,said:s},this.work.tell(s),this.land(n.node)}find(e){const n=this.stepOf(e);if(!n)return;const s=this.said.found(this.steps.indexOf(n)+1);this.landed={node:n.node,said:s},this.work.tell(s),this.land(n.node)}land(e){const n=this.cards.get(e)?.element;n?.scrollIntoView?.({block:"nearest"}),n?.focus({preventScroll:!0})}untrace(){if(!this.traced)return;const e=this.element.contains(document.activeElement);this.forgetTrace(),this.render(),e&&this.column.focus({preventScroll:!0})}forgetTrace(){this.traced&&this.work.stopSaying(this.traced.said),this.traced=null,this.landed=null}point(e){e!==this.pointed&&(this.pointed=e,this.markPointed())}markPointed(){const{pointed:e}=this,n=e===null?void 0:this.work.dials().find(o=>o.node===e),s=new Set((n?n.targets.map(o=>o.node):e===null?[]:[e]).flatMap(o=>this.stepOf(o)?.node??[]));for(const[o,a]of this.cards)a.element.classList.toggle("st-pointed",s.has(o))}forgetHand(){this.element.querySelector(".wb-examples, .wb-text, .wb-help")?.contains(document.activeElement)&&this.column.focus({preventScroll:!0}),this.panels.close(),this.forgetTrace(),this.pointed=null}dismiss(){return this.panels.close()?!0:this.traced?(this.untrace(),!0):this.landed===null?!1:(this.landed=null,this.render(),!0)}toggle(e,n){const s=this.keys[e];this.panels.toggle(e,n,o=>s.setAttribute("aria-expanded",String(o)))}toggleExamples(){const{work:e}=this;this.toggle("examples",n=>eh(this.underBar,e.examples,e.example,s=>this.open(s),n,s=>e.mine(s),{isYours:s=>e.isYours(s),rename:(s,o)=>{e.rename(s,o),this.tellAbout()},throwAway:s=>this.throwAway(s)}))}throwAway(e){e===this.work.example&&this.forgetHand(),this.work.throwAway(e),this.tellAbout()}toggleText(){this.toggle("text",e=>ah(this.underBar,{text:this.work.text(),draft:this.work.draft,kit:this.kit,chosen:this.landed===null?[]:[this.landed.node]},{applied:n=>{this.work.rewrite(n)},kept:n=>this.work.keep(n)},e,this.phrases)),this.panels.kind==="text"&&this.setting.told?.("text")}toggleHelp(){this.toggle("help",e=>th(this.underBar,{label:this.said.helpLabel,lines:this.said.help(this.setting.instead!==void 0),keys:this.said.keys},e))}async share(){const e=this.work.link();try{await this.setting.copy(e),this.work.tell("A link to this blueprint, as it is now, is copied: whoever opens it sees it so.")}catch{this.work.tell(e)}}listen(){this.element.addEventListener("keydown",e=>{if(e.key==="Escape"){!e.defaultPrevented&&!e.isComposing&&this.dismiss()&&e.preventDefault();return}const n=o=>{const a=e.target.closest(o);return a!==null&&a!==this.element},s=ih(e,n("[role=dialog]")?"panel":n("input, select, textarea, [contenteditable]")?"field":"canvas");if(s==="undo")this.work.undo();else if(s==="redo")this.work.redo();else return;e.preventDefault()})}}const dM={name:"steps",flags:[{name:"steps",description:"the blueprints as numbered steps: each a sentence whose words can be changed, with what it gives under it; the canvas of nodes and wires one press away"}],benches:{steps:t=>new cM(t)}},Ts='import Game from "./bowling";',Ie=`${Ts}

let g;
beforeEach(() => (g = new Game()));`,In=(t,e,n="i++")=>`test("gutter game", () => {
${t?`  const g = new Game();
`:""}  for (let i = 0; i < 20; ${n})
    g.roll(0);
${e?`  expect(g.score()).toBe(0);
`:""}});`,Zt=(t,e="i++")=>`test("all ones", () => {
${t?`  const g = new Game();
`:""}  for (let i = 0; i < 20; ${e})
    g.roll(1);
  expect(g.score()).toBe(20);
});`,pt=`test("gutter game", () => {
  rollMany(20, 0);
  expect(g.score()).toBe(0);
});`,Ot=`test("all ones", () => {
  rollMany(20, 1);
  expect(g.score()).toBe(20);
});`,kg=`test("one spare", () => {
  g.roll(5);
  g.roll(5); // spare
  g.roll(3);
  rollMany(17, 0);
  expect(g.score()).toBe(16);
});`,uM=kg.split(`
`).map(t=>`// ${t}`).join(`
`),ds=`test("one spare", () => {
  rollSpare();
  g.roll(3);
  rollMany(17, 0);
  expect(g.score()).toBe(16);
});`,mM=`test("one strike", () => {
  g.roll(10); // strike
  g.roll(3);
  g.roll(4);
  rollMany(16, 0);
  expect(g.score()).toBe(24);
});`,br=`test("one strike", () => {
  rollStrike();
  g.roll(3);
  g.roll(4);
  rollMany(16, 0);
  expect(g.score()).toBe(24);
});`,Pu=t=>`test("perfect game", () => {
  rollMany(12, 10);
  expect(g.score()).toBe(${t});
});`,us=`function rollMany(rolls, pins) {
  for (let i = 0; i < rolls; i += 1)
    g.roll(pins);
}`,ms=`function rollMany(rolls, pins) {
  for (let i = 0; i < rolls; i += 1) g.roll(pins);
}`,fs=`function rollSpare() {
  g.roll(5);
  g.roll(5);
}`,vr=`function rollStrike() {
  g.roll(10);
}`,be=(...t)=>t.join(`

`),X={gutterNoImport:`test('gutter game', () => {
  const g = new Game();
});`,gutterNew:be(Ts,`test("gutter game", () => {
  const g = new Game();
});`),gutterRolls:be(Ts,In(!0,!1)),gutterScore:be(Ts,In(!0,!0)),allOnes:be(Ts,In(!0,!0),Zt(!0)),setUp:be(Ie,In(!0,!0),Zt(!0)),gutterShared:be(Ie,In(!1,!0),Zt(!0)),bothShared:be(Ie,In(!1,!0),Zt(!1)),named:be(Ie,`test("gutter game", () => {
  const pins = 0;
  const rolls = 20;
  for (let i = 0; i < rolls; i += 1)
    g.roll(pins);
  expect(g.score()).toBe(0);
});`,Zt(!1,"i += 1")),extracted:be(Ie,`test("gutter game", () => {
  const pins = 0;
  const rolls = 20;
  rollMany(rolls, pins);
  expect(g.score()).toBe(0);
});`,Zt(!1,"i += 1"),us),inlined:be(Ie,pt,Zt(!1,"i += 1"),us),rollMany:be(Ie,pt,Ot,us),spare:be(Ie,pt,Ot,kg,us),spareAside:be(Ie,pt,Ot,uM,us),rollSpare:be(Ie,pt,Ot,ds,ms,fs),strike:be(Ie,pt,Ot,ds,mM,ms,fs),rollStrike:be(Ie,pt,Ot,ds,br,ms,fs,vr),perfect:be(Ie,pt,Ot,ds,br,Pu("300"),ms,fs,vr),perfectFails:be(Ie,pt,Ot,ds,br,Pu('"fail"'),ms,fs,vr)},ve=(...t)=>`export default class Game {
${t.join(`
`)}
}`,de=(t,...e)=>e.length?`  ${t} {
${e.map(n=>`    ${n}`).join(`
`)}
  }`:`  ${t} {}`,kr=["let score = 0;","for (let i = 0; i < this.#rolls.length; i++) {","  score += this.#rolls[i];","}","return score;"],Qt=(...t)=>["const rolls = this.#rolls;","let score = 0;",...t,"return score;"],Ce="  #rolls = [];",Xe=de("roll(pins)","this.#rolls.push(pins);"),Cn=`function isSpare(rolls, frameIndex) {
  return rolls[frameIndex] + rolls[frameIndex + 1] == 10;
}`,fM=`function isStrike(rolls, frameIndex) {
  return rolls[frameIndex] === 10;
}`,sa=`function strikeBonus(rolls, frameIndex) {
  return rolls[frameIndex + 1] + rolls[frameIndex + 2];
}`,$r=`function spareBonus(rolls, frameIndex) {
  return rolls[frameIndex + 2];
}`,Bu=`function sumOfBallsInFrame(rolls, frameIndex) {
  return rolls[frameIndex] + rolls[frameIndex + 1];
}`,en=t=>["let frameIndex = 0;","for (let frame = 0; frame < 10; frame++) {",...t.map(e=>`  ${e}`),"}"],Fu=(t,e)=>[`if (${t}) {`,...t.includes("isSpare")?[]:["  // spare"],"  score += 10 + rolls[frameIndex + 2];","  frameIndex += 2;","} else {",`  score += ${e};`,"  frameIndex += 2;","}"],K={none:"",empty:"export default class Game {}",roll:ve(de("roll()")),scoreEmpty:ve(de("roll()"),de("score()")),scoreZero:ve(de("roll()"),de("score()","return 0;")),summing:ve("  #score = 0;",de("roll(pins)","this.#score += pins;"),de("score()","return this.#score;")),rollsField:ve("  #score = 0;",Ce,de("roll(pins)","this.#score += pins;"),de("score()","return this.#score;")),bothWritten:ve("  #score = 0;",Ce,de("roll(pins)","this.#score += pins;","this.#rolls.push(pins);"),de("score()","return this.#score;")),readFromRolls:ve("  #score = 0;",Ce,de("roll(pins)","this.#score += pins;","this.#rolls.push(pins);"),de("score()",...kr)),oldUnwritten:ve("  #score = 0;",Ce,Xe,de("score()",...kr)),rollsOnly:ve(Ce,Xe,de("score()",...kr)),twoAtATime:ve(Ce,Xe,de("score()","const rolls = this.#rolls;","let score = 0;","let i = 0;","for (let frame = 0; frame < 10; frame++) {","  score += rolls[i] + rolls[i + 1];","  i += 2;","}","return score;")),spareByI:ve(Ce,Xe,de("score()","const rolls = this.#rolls;","let score = 0;","let i = 0;","for (let frame = 0; frame < 10; frame++) {","  if (rolls[i] + rolls[i + 1] == 10) {","    // spare","    score += 10 + rolls[i + 2];","    i += 2;","  } else {","    score += rolls[i] + rolls[i + 1];","    i += 2;","  }","}","return score;")),frameIndex:ve(Ce,Xe,de("score()",...Qt(...en(Fu("rolls[frameIndex] + rolls[frameIndex + 1] == 10","rolls[frameIndex] + rolls[frameIndex + 1]"))))),isSpare:`${ve(Ce,Xe,de("score()",...Qt(...en(Fu("isSpare(rolls, frameIndex)","rolls[frameIndex] + rolls[frameIndex + 1]")))))}

${Cn}`,strike:`${ve(Ce,Xe,de("score()",...Qt(...en(["if (rolls[frameIndex] == 10) {","  // strike","  score += 10 +","    rolls[frameIndex + 1] +","    rolls[frameIndex + 2];","  frameIndex += 1;","} else if (isSpare(rolls, frameIndex)) {","  score += 10 + rolls[frameIndex + 2];","  frameIndex += 2;","} else {","  score += rolls[frameIndex] + rolls[frameIndex + 1];","  frameIndex += 2;","}"]))))}

${Cn}`,strikeBonus:`${ve(Ce,Xe,de("score()",...Qt(...en(["if (rolls[frameIndex] == 10) {","  // strike","  score += 10 + strikeBonus(rolls, frameIndex);","  frameIndex += 1;","} else if (isSpare(rolls, frameIndex)) {","  score += 10 + rolls[frameIndex + 2];","  frameIndex += 2;","} else {","  score += rolls[frameIndex]+rolls[frameIndex + 1];","  frameIndex += 2;","}"]))))}

${sa}

${Cn}`,spareBonus:`${ve(Ce,Xe,de("score()",...Qt(...en(["if (rolls[frameIndex] == 10) {","  // strike","  score += 10 + strikeBonus(rolls, frameIndex);","  frameIndex += 1;","} else if (isSpare(rolls, frameIndex)) {","  score += 10 + spareBonus(rolls, frameIndex);","  frameIndex += 2;","} else {","  score += rolls[frameIndex]+rolls[frameIndex + 1];","  frameIndex += 2;","}"]))))}

${sa}

${$r}

${Cn}`,sumOfBalls:`${ve(Ce,Xe,de("score()",...Qt(...en(["if (rolls[frameIndex] == 10) {","  // strike","  score += 10 + strikeBonus(rolls, frameIndex);","  frameIndex += 1;","} else if (isSpare(rolls, frameIndex)) {","  score += 10 + spareBonus(rolls, frameIndex);","  frameIndex += 2;","} else {","  score += sumOfBallsInFrame(rolls, frameIndex);","  frameIndex += 2;","}"]))))}

${sa}

${$r}

${Bu}

${Cn}`,isStrike:`${ve(Ce,Xe,de("score()",...Qt(...en(["if (isStrike(rolls, frameIndex)) {","  score += 10 + strikeBonus(rolls, frameIndex);","  frameIndex += 1;","} else if (isSpare(rolls, frameIndex)) {","  score += 10 + spareBonus(rolls, frameIndex);","  frameIndex += 2;","} else {","  score += sumOfBallsInFrame(rolls, frameIndex);","  frameIndex += 2;","}"]))))}

${fM}

${sa}

${$r}

${Bu}

${Cn}`},gt=["Roll loop is duplicated","Game creation duplicated"],Ne=["ugly comment in test."],xr=["ugly comment in test.","ugly comment in conditional.","i is a bad name for this variable"],ps=["ugly comment in test.","ugly comment in conditional.","ugly expressions."],V=(t,e,n,s,o=[],a)=>a===void 0?{commit:t,stage:e,test:n,code:s,smells:o}:{commit:t,stage:e,test:n,code:s,smells:o,note:a},an=[V(0,"test","",K.none,[],"Create the BowlingGame project. Create a test file bowling.spec.js. Execute the test and verify that you get the following error."),V(1,"test",X.gutterNoImport,K.none),V(2,"code",X.gutterNew,K.empty),V(3,"test",X.gutterRolls,K.empty),V(4,"code",X.gutterRolls,K.roll),V(5,"test",X.gutterScore,K.roll),V(6,"code",X.gutterScore,K.scoreEmpty),V(7,"code",X.gutterScore,K.scoreZero),V(8,"test",X.allOnes,K.scoreZero,gt),V(9,"code",X.allOnes,K.summing,gt),V(10,"clean",X.setUp,K.summing,gt),V(11,"clean",X.gutterShared,K.summing,gt),V(12,"clean",X.bothShared,K.summing,gt),V(13,"clean",X.named,K.summing,gt),V(14,"clean",X.extracted,K.summing,gt),V(15,"clean",X.inlined,K.summing,gt),V(16,"clean",X.rollMany,K.summing,gt),V(17,"test",X.spare,K.summing,Ne),V(18,"test",X.spareAside,K.summing,Ne,"Tempted to use flag to remember previous roll. So design must be wrong. roll() calculates score, but name does not imply that. score() does not calculate score, but name implies that it does. Design is wrong. Responsibilities are misplaced."),V(19,"clean",X.spareAside,K.rollsField,Ne),V(20,"clean",X.spareAside,K.bothWritten,Ne),V(21,"clean",X.spareAside,K.readFromRolls,Ne),V(22,"clean",X.spareAside,K.oldUnwritten,Ne),V(23,"clean",X.spareAside,K.rollsOnly,Ne),V(24,"test",X.spare,K.rollsOnly,Ne),V(25,"test",X.spareAside,K.rollsOnly,Ne,"This isn’t going to work because i might not refer to the first ball of the frame. Design is still wrong. Need to walk through array two balls (one frame) at a time."),V(26,"clean",X.spareAside,K.twoAtATime,Ne),V(27,"test",X.spare,K.twoAtATime,Ne),V(28,"code",X.spare,K.spareByI,Ne),V(29,"clean",X.spare,K.frameIndex,xr),V(30,"clean",X.spare,K.isSpare,xr),V(31,"clean",X.rollSpare,K.isSpare,xr),V(32,"test",X.strike,K.isSpare,Ne),V(33,"code",X.strike,K.strike,Ne),V(34,"clean",X.strike,K.strikeBonus,ps),V(35,"clean",X.strike,K.spareBonus,ps),V(36,"clean",X.strike,K.sumOfBalls,ps),V(37,"clean",X.strike,K.isStrike,ps),V(38,"clean",X.rollStrike,K.isStrike,ps),V(39,"test",X.perfect,K.isStrike),V(40,"test",X.perfectFails,K.isStrike),V(41,"test",X.perfect,K.isStrike)];function pM(t,e){const n=t===""?[]:t.split(`
`),s=e.split(`
`),o=Array.from({length:n.length+1},()=>new Array(s.length+1).fill(0));for(let l=n.length-1;l>=0;l-=1)for(let h=s.length-1;h>=0;h-=1)o[l][h]=n[l]===s[h]?(o[l+1][h+1]??0)+1:Math.max(o[l+1][h]??0,o[l][h+1]??0);const a=[];let i=0,r=0;for(;i<n.length||r<s.length;)i<n.length&&r<s.length&&n[i]===s[r]?(a.push({kind:"same",line:s[r]}),i+=1,r+=1):i<n.length&&(r>=s.length||(o[i+1][r]??0)>=(o[i][r+1]??0))?(a.push({kind:"removed",line:n[i]}),i+=1):(a.push({kind:"added",line:s[r]}),r+=1);return a}const oa={id:"fc771d5e39e8",title:"Lessons Learned From The Bowling Game Kata: What To Test?"},gs={id:"90b110a2ad17",title:"Refactor Lessons Learned From The Bowling Game Kata (1/2)"},Et={id:"1d28b3a78b08",title:"Refactor Lessons Learned From The Bowling Game Kata (2/2)"},Ru={id:"a37d8d11be9c",title:"Lessons Learned From The Bowling Game Kata: How To Design?"},Du={id:"6813582074f3",title:"Don't Trust Tests"},gM=[{commits:[1,4],title:"Step tests come and go",text:"The test first only creates a game, as a step test would, and then rolls, as another would. Such tests appear and disappear while a business test is written: none is needed.",essay:{...oa,section:"Chapter Four. Step tests are redundant."}},{commits:[5,7],title:"The simplest rule first",text:"The gutter game scores no point, so it needs no hard thinking, and it lays the foundation of the code. Then comes the simplest rule that remains, and so on.",essay:{...oa,section:"Chapter Seven. Start with the most simple rule."}},{commits:[8,9],title:"Refactor only after it works",text:"The second test repeats code from the first, and the kata waits: it only marks the duplication. Solving the problem and cleaning the code are two tasks, and the first comes first.",essay:{...gs,section:"Lesson 1: Refactor only after it works."}},{commits:[10,10],title:"Add new code before removing the old",text:"It works again, so the refactor begins, oddly: a game for every test, kept and then ignored. Doing nothing, it breaks nothing — which shows the new code is safe to use.",essay:{...gs,section:"Lesson 2: Add new code before removing old."}},{commits:[11,12],title:"Remove as little as possible",text:"The old creation goes one test at a time: the gutter game first, then, once everything works, all ones. Should they behave differently, a small change makes the cause easy to find.",essay:{...gs,section:"Lesson 3: Remove the minimal amount of old code."}},{commits:[13,13],title:"One aspect at a time",text:"Only with the game's creation clean does the kata turn to the other thing to clean, the repeated loop. Many improvements may come to mind; it takes them one at a time.",essay:{...gs,section:"Lesson 4: Refactor only one aspect at a time."}},{commits:[14,16],title:"Let the IDE do it",text:"With the rolls and the pins in constants, extracting the loop makes them the parameters of rollMany, and nothing is done by hand. Then the constants go, and the second loop calls it too.",essay:{...gs,section:"Lesson 5: Leverage on the IDE."}},{commits:[17,17],title:"Not from scratch",text:"The design so far is the least one the needs so far asked for, and it was necessary. Now it no longer serves, and starting again from scratch is out of the question.",essay:{...Et,section:"The Final Lesson"}},{commits:[18,18],title:"Step 0 · Name the parts",text:"The failing test is set aside, so everything works again before the refactor. Then the kinds of code: the counter is the internal representation, roll its setter, score its getter.",essay:{...Et,section:"Step 0. Identifying types of code"}},{commits:[19,19],title:"Step 1 · Add the new beside the old",text:"The new internal representation, the list of rolls, goes in just below the counter. The old one is not removed, so the code still works.",essay:{...Et,section:"Step 1. Introducing the new internal representation"}},{commits:[20,20],title:"Step 2 · Write to both",text:"The setter, roll, also keeps each roll in the list. It goes on updating the counter as well, so for now it writes to both, and the code still works.",essay:{...Et,section:"Step 2. Make setters update the new internal representation."}},{commits:[21,21],title:"Step 3 · Read from the new",text:"The getter, score, now adds up the list. Only its own old line goes: that breaks nobody, and an undo would bring it back. The counter and its update stay.",essay:{...Et,section:"Step 3. Make getters use the new internal representation."}},{commits:[22,22],title:"Step 4 · Stop writing the old",text:"roll stops updating the counter, and everything works: no getter reads it any more. Had something broken, some code would still be using it: undo the removal, and keep refactoring.",essay:{...Et,section:"The Five Steps"}},{commits:[23,23],title:"Step 5 · Remove the old",text:"Nobody uses the counter, so it goes, and the code works again — the mantra behind each step. So every step could be committed and merged, without stopping delivery.",essay:{...Et,section:"The five steps mantra"}},{commits:[24,26],title:"No guarantee of success",text:"The refactor is complete, and the spare still fails: a good technique is not a guarantee. It works again first; then most of the code stays, and only the algorithm changes.",essay:{...Et,section:"Additional steps."}},{commits:[27,27],title:"The test comes back as it was",text:"The spare test returns unchanged; the kata writes no test for its roll-by-roll attempt. It just continues the refactor, and fixes the algorithm.",essay:{...oa,section:"Chapter Five. Do not test mistakes."}},{commits:[32,32],title:"The tests are the rules",text:"The strike test is one more rule of scoring: tests and rules match one by one. They call the game, roll and score, and what they test is the business rules.",essay:{...oa,section:"Chapter One. The basics."}},{commits:[37,37],title:"Code that reads as the rules",text:"The score now reads as the instructions for scoring bowling: frame by frame, a strike, a spare or neither, with the bonuses where they are due.",essay:{...Ru,section:"Comparing typical design with the kata design"}},{commits:[39,39],title:"No code for the tenth frame",text:"The perfect game passes at once. The tenth frame has no code and no test of its own: this game checks it, and the bonuses count its extra rolls.",essay:{...Ru,section:"Where is the Tenth Frame?"}},{commits:[40,40],title:"Make it fail once",text:"A test that passes without failing first has lost what TDD gives: a mistake could pass unnoticed. So it is made to fail on purpose, and the error shows it checks the right thing.",essay:{...Du,section:""}},{commits:[41,41],title:"Trust a test seen failing",text:"Seen failing as it should, the test is known to check the right thing, and it gets its expectation back. Never trust a test that did not fail before.",essay:{...Du,section:""}}];function $g(t){return gM.find(({commits:[e,n]})=>t>=e&&t<=n)}function li(t){return t instanceof Error?`${t.name}: ${t.message}`:String(t)}const xg=new WeakSet,Ms=t=>typeof t=="string"?JSON.stringify(t):typeof t=="function"?xg.has(t)?"[MockFunction]":`[Function ${t.name||"anonymous"}]`:String(t),Sg=t=>t.map(Ms).join(", "),Wu=t=>t.length===0?"called with no arguments":`called with ${Sg(t)}`;class ka extends Error{}const Hu=t=>t instanceof ka?t.message:li(t);function wM(){const t=[],e=Object.assign((...n)=>{t.push(n)},{calls:t});return xg.add(e),e}const yM=(t,e)=>t.length===e.length&&t.every((n,s)=>Object.is(n,e[s]));function bM(t){return{toBe(e){if(!Object.is(t,e))throw new ka(`Expected: ${Ms(e)}. Received: ${Ms(t)}.`)},toContain(e){if(!Array.isArray(t)||!t.includes(e))throw new ka(`Expected: something containing ${Ms(e)}. Received: ${Array.isArray(t)?`[${Sg(t)}]`:Ms(t)}.`)},toHaveBeenCalledWith(...e){const n=t?.calls??[];if(n.some(o=>yM(o,e)))return;const s=n[n.length-1];throw new ka(`Expected: ${Wu(e)}. Received: ${s?Wu(s):"never called"}.`)}}}function qa(t,e={}){const n=[],s=[],o=[],a=(u,d)=>n.push({name:[...o,u].join(" "),body:d}),i=(u,d)=>{o.push(u),d(),o.pop()},r=["test","it","describe","beforeEach","expect","fn",...Object.keys(e)],l=[a,a,i,u=>s.push(u),bM,wM,...Object.values(e)];try{new Function(...r,t)(...l)}catch(u){return{passed:!1,message:Hu(u),results:[]}}if(n.length===0)return{passed:!1,message:"Your test suite must contain at least one test.",results:[]};const h=n.map(({name:u,body:d})=>{try{for(const m of s)m();return d(),{name:u,passed:!0}}catch(m){return{name:u,passed:!1,message:Hu(m)}}}),c=h.find(u=>!u.passed);return c?{passed:!1,message:c.message,results:h}:{passed:!0,results:h}}const qu=/^\s*import Game from "\.\/bowling";\s*$/m;function Tg(t,e){let n;try{n=e.trim()?new Function(`${e.replace(/export default class Game/,"class Game")}
return Game;`)():void 0}catch(s){return{passed:!1,message:li(s),results:[]}}return qu.test(t)?qa(t.replace(qu,""),{Game:n}):qa(t)}const vM={test:"Test: write or change a test",code:"Code: write what the test asks for",clean:"Clean: tidy, and stay green"},kM={same:"line",added:"line added",removed:"line removed"};function zu(t,e,n,s){const o=n===void 0?e.split(`
`).map(i=>({kind:"same",line:i})):pM(n,e);if(!e.trim()&&!o.some(i=>i.kind==="removed"))return`<figure class="kata-file"><figcaption>${t}</figcaption><p class="kata-empty">${s}</p></figure>`;const a=o.map(({kind:i,line:r})=>`<span class="${kM[i]}">${We(r,"js")||" "}</span>`);return`<figure class="kata-file"><figcaption>${t}</figcaption><pre><code>${a.join(`
`)}</code></pre></figure>`}function Mg(t,e){const n=Tg(t.test,t.code),s=n.passed?'<p class="kata-bar green">All tests pass.</p>':`<p class="kata-bar red">${A(n.message??"")}</p>`,o=t.smells.length?`<div class="kata-smells"><h4>Still to clean</h4><ul>${t.smells.map(l=>`<li>${A(l)}</li>`).join("")}</ul></div>`:"",a=t.note?`<p class="kata-note">${A(t.note)}</p>`:"",i=$g(t.commit),r=i?`<aside class="kata-lesson"><h4>${A(i.title)}</h4><p>${A(i.text)} <a href="https://medium.com/p/${i.essay.id}" target="_blank" rel="noopener noreferrer">${A(i.essay.title)}${i.essay.section?` — ${A(i.essay.section)}`:""}</a></p></aside>`:"";return`<div class="kata-step"><p class="kata-move"><strong>commit ${t.commit}</strong> · ${vM[t.stage]}</p>${s}${r}<div class="kata-files">${zu("bowling.spec.js",t.test,e?.test,"An empty file.")}${zu("bowling.js",t.code,e?.code,"Not written yet.")}</div>${a}${o}</div>`}function $M(t,e){return`commit ${t.commit} · ${t.stage} · ${e.passed?"All tests pass.":e.message}`}function Ag(t,e){return`<ol class="kata-strip" aria-label="The commits of the kata, red or green">${t.map(o=>{const a=Tg(o.test,o.code),i=a.passed?"green":"red",r=o.commit===e;return`<li class="${i} ${o.stage}${r?" here":""}" data-commit="${o.commit}" title="${A($M(o,a))}"${r?' aria-current="step"':""}>${o.commit}</li>`}).join("")}</ol><p class="kata-legend"><span class="red">a test fails</span> <span class="green code">all pass</span> <span class="green clean">a clean step: all still pass</span></p>`}const xM=()=>`<div class="kata">${Ag(an,0)}${Mg(an[0])}</div>`,Gu=an.length-1;function SM(t){let e=0;const n=y("div"),s=y("div"),o=y("button",{type:"button"},"← previous"),a=y("button",{type:"button",class:"invite"},"next →"),i=y("span",{class:"kata-hint"},"click any commit, or use ← →"),r=l=>{l!==e&&a.classList.remove("invite"),e=Math.max(0,Math.min(Gu,l)),n.innerHTML=Ag(an,e),s.innerHTML=Mg(an[e],an[e-1]),o.disabled=e===0,a.disabled=e===Gu};o.addEventListener("click",()=>r(e-1)),a.addEventListener("click",()=>r(e+1)),n.addEventListener("click",l=>{const h=l.target?.closest("[data-commit]");h&&r(Number(h.dataset.commit))}),t.tabIndex=0,t.addEventListener("keydown",l=>{if(l.key==="ArrowRight")r(e+1);else if(l.key==="ArrowLeft")r(e-1);else return;l.preventDefault()}),t.replaceChildren(y("div",{class:"kata"},n,y("div",{class:"kata-nav"},o,a,i),s)),r(0)}const TM=/^---(?:\s+(.*))?$/;function MM(t){const e=[];let n=[];for(const s of t.split(`
`)){const o=TM.exec(s);if(!o){n.push(s);continue}const a=o[1]?.trim()??"",i=/^(red|green)\s/.exec(a)?.[1],r=n.join(`
`);a?e.push({text:r,status:i?{kind:i,text:a.slice(i.length).trim()}:{kind:"note",text:a}}):e.push({text:r}),n=[]}return n.some(s=>s.trim())&&e.push({text:n.join(`
`)}),e}function Og(t,e){const n=MM(t),s=n.map((o,a)=>{const i=o.status?`<p class="slide-status ${o.status.kind}">${A(o.status.text)}</p>`:"";return`<div class="slide${a===n.length-1?" current":""}"><pre><code>${We(o.text,e)}</code></pre>${i}</div>`});return`<figure class="slides" data-language="${A(e)}"><div class="slides-screen">${s.join("")}</div></figure>`}const AM=[18,19,20,21,22,23];function OM(){return AM.map(t=>`${an[t]?.code??""}
--- green commit ${t} · ${$g(t)?.title??""} — all tests pass.`).join(`
`)}function Eg(){return Og(OM(),"js")}function EM(t){t.querySelector("figure.slides")||(t.innerHTML=Eg())}const IM=()=>Eg(),CM={name:"bowling-kata",apps:{"bowling-kata":SM,"kata-five-steps":EM},stills:{"bowling-kata":xM,"kata-five-steps":IM}},gl=[{name:"original",label:"Original",said:"The dispatcher the three tests imply: its listeners kept in an array, _queue.",source:`class Dispatcher {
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
}`}],NM=`let dispatcher, cb;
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
});`;function jM(t,e=NM){let n;try{n=new Function(`${t}
return Dispatcher;`)()}catch(s){return{passed:!1,message:li(s),results:[]}}return qa(e,{Dispatcher:n})}const _u=["addListener should add a callback to the queue","deliver should invoke queue callbacks with the received argument"];function wl(t){const e=jM(t.source),n=o=>{const a=e.results.find(l=>l.name===o),i=a?.passed??!1,r=i?"":`<span class="said">${A(a?.message??e.message??"")}</span>`;return`<li class="${i?"green":"red"}"><code>${A(o)}</code>${r}</li>`},s=e.results.map(o=>o.name).filter(o=>!_u.includes(o));return`<div class="dispatcher-run"><figure class="kata-file"><figcaption>dispatcher.js — ${A(t.label.toLowerCase())}</figcaption><pre><code>${We(t.source,"js")}</code></pre></figure><div class="dispatcher-tests"><p class="said-change">${A(t.said)}</p><h4>Looking inside</h4><ul class="test-results">${_u.map(n).join("")}</ul><h4>Reading like documentation</h4><ul class="test-results">${s.map(n).join("")}</ul></div></div>`}function LM(t){const e=y("div"),n=gl.map((s,o)=>{const a=y("input",{type:"radio",name:"dispatcher",value:s.name,checked:o===0});return a.addEventListener("change",()=>{e.innerHTML=wl(s)}),y("label",{},a,` ${s.label}`)});t.replaceChildren(y("div",{class:"dispatcher-choice",role:"radiogroup","aria-label":"The dispatcher"},...n),e),e.innerHTML=wl(gl[0])}const PM=()=>gl.map(t=>`<section><h4>${t.label}</h4>${wl(t)}</section>`).join(""),BM={name:"tests-as-examples",apps:{"tests-as-examples":LM},stills:{"tests-as-examples":PM}},Ig=`Feature: Magic of Disappearing Cucumbers

  Scenario: Eating 5 out of 12 cucumbers
    Given I have 12 cucumbers
    When I eat 5 cucumbers
    Then I should have 7 cucumbers remaining`,Cg=`class CucumberSteps {
  #count = 0;

  givenIHaveNCucumbers(count) {
    this.#count = count;
  }
}`,Uu=(t,e)=>`<p class="kata-bar ${t?"green":"red"}">${A(e)}</p>`;function Ng(t){if(t.error)return Uu(!1,t.error);if(t.wished){const[s="",...o]=t.wished.split(`
`);return`<pre class="genie-wished">${A(s)}
${We(o.join(`
`),"js")}</pre>`}const e=t.run;if(!e)return"";const n=e.results.map(s=>`<li class="${s.passed?"green":"red"}"><code>${A(s.name)}</code>${s.passed?"":`<span class="said">${A(s.message??"")}</span>`}</li>`);return`${Uu(e.passed,e.passed?"Every scenario passes.":e.message??"")}<ul class="test-results">${n.join("")}</ul>`}const FM={n:`
`,r:"\r",t:"	",b:"\b",f:"\f",v:"\v",0:"\0",s:" "},Yu=t=>t.charAt(0).toUpperCase()+t.slice(1).toLowerCase();function RM(t,e){return t.endsWith(e)?t.at(-2)!=="\\"||/(^|[^\\])(\\\\)+.$/.test(t):!1}function jg(t){const e=t.split(" "),n=[],s=[];for(let o=0;o<e.length;){const a=e[o]??"",i=a[0];if(i==='"'||i==="'"){let l=e[o++]??"";for(;o<e.length&&!RM(l,i);)l+=` ${e[o++]}`;s.push(l.slice(1,-1).replace(/\\(.)/g,(h,c)=>FM[c]??c)),n.push("S");continue}if(o+=1,a&&!Number.isNaN(Number(a))){s.push(Number(a)),n.push("N");continue}const r=a.normalize("NFD").replace(/([^\w]|\d)/g,"");r?n.push(Yu(r)):a&&(n.push("X"),s.push(a))}return{matchName:n.map(Yu).join(""),args:s}}const DM=/^(Given|When|Then|And|But) (.*)$/,WM=/^(?:Scenario|Example):\s*(.*)$/,HM=/^("""|```)/;function qM(t){const e=[];let n=null,s=null;const o=t.split(`
`),a=()=>s?.at(-1),i=r=>{s&&(s[s.length-1]=r)};for(let r=0;r<o.length;r+=1){const l=(o[r]??"").trim();if(!l||l.startsWith("#")||l.startsWith("@"))continue;if(l.startsWith("Background:")){n=[],s=n;continue}const h=WM.exec(l);if(h){const m=[...n??[]];e.push({name:h[1]??"",steps:m}),s=m;continue}const c=DM.exec(l);if(c){s?.push({keyword:c[1]??"",text:c[2]??""});continue}const u=a();if(l.startsWith("|")&&u){const m=l.replace(/^\||\|$/g,"").split("|").map(f=>f.trim());i({...u,table:[...u.table??[],m]});continue}const d=HM.exec(l);if(d&&u){const m=(o[r]??"").indexOf(d[1]??""),f=[];for(r+=1;r<o.length&&!(o[r]??"").trim().startsWith(d[1]??"");r+=1){const p=o[r]??"";f.push(p.slice(Math.min(m,p.length-p.trimStart().length)))}i({...u,docString:f.join(`
`)})}}return e}function zM(t,e){const n=new Set(e),s=[];for(const o of t.flatMap(a=>a.steps)){const{matchName:a,args:i}=jg(o.text);if(n.has(a))continue;let r=1,l=1;const h=i.map(c=>typeof c=="number"?`number${r++}`:`string${l++}`);o.docString!==void 0&&h.push("docString"),o.table&&h.push("table"),s.push(`  ${o.keyword.toLowerCase()}${a}(${h.join(", ")}) {
    throw new Error("Unimplemented");
  }`),n.add(a)}return s.length===0?"":["There are missing steps. Please implement them:","","class WishedSteps {",s.join(`

`),"}"].join(`
`)}const Ju=/^(given|when|then|and|but)([A-Z])/,ws=t=>JSON.stringify(t);function GM(t){const[e=[],...n]=t;return n.map(s=>Object.fromEntries(e.map((o,a)=>[o,s[a]??""])))}function Lg(t,e){const n=e.trim().replace(/;+$/,"");let s;try{s=new Function(`return (${n});`)()}catch(l){return{wished:"",error:li(l)}}if(typeof s!="function")return{wished:"",error:"The steps must be a class."};const o=new Map;for(const l of Object.getOwnPropertyNames(s.prototype))Ju.test(l)&&o.set(l.replace(Ju,"$2"),l);const a=qM(t),i=zM(a,new Set(o.keys()));if(i)return{wished:i};const r=a.map(l=>{const h=l.steps.map(c=>{const{matchName:u,args:d}=jg(c.text),m=[...d.map(ws),...c.docString===void 0?[]:[ws(c.docString)],...c.table?[ws(GM(c.table))]:[]];return`  steps[${ws(o.get(u))}](${m.join(", ")});`});return`test(${ws(l.name)}, () => {
  const steps = new Steps();
${h.join(`
`)}
});`});return{wished:"",run:qa(`const Steps = (${n});
${r.join(`
`)}`)}}function Ku(t,e,n,s,o,a){const i=`<code>${We(s,n)}</code>`,r=a?`<div class="genie-editor"><pre class="genie-source genie-colours" aria-hidden="true">${i}</pre><textarea class="genie-source" data-genie="${e}" data-language="${n}" rows="${o}" spellcheck="false" autocapitalize="off" aria-label="${A(t)}">${A(s)}</textarea></div>`:`<pre class="genie-source">${i}</pre>`;return`<figure class="kata-file"><figcaption>${A(t)}</figcaption>${r}</figure>`}function Pg(t,e,n){return`<div class="genie"><div class="genie-in">${Ku("cucumbers.feature","feature","gherkin",t,7,n)}${Ku("steps.js","steps","js",e,10,n)}</div><figure class="kata-file genie-out"><figcaption>npm test</figcaption><div class="genie-output">${Ng(Lg(t,e))}</div></figure></div>`}function _M(t){t.innerHTML=Pg(Ig,Cg,!0);const e=t.querySelector('[data-genie="feature"]'),n=t.querySelector('[data-genie="steps"]'),s=t.querySelector(".genie-output");if(!e||!n||!s)return;for(const a of[e,n]){const i=a.previousElementSibling,r=()=>{i&&(i.innerHTML=`<code>${We(a.value,a.dataset.language??"")}
</code>`)};a.addEventListener("input",r),a.addEventListener("scroll",()=>{i&&(i.scrollTop=a.scrollTop,i.scrollLeft=a.scrollLeft)})}const o=()=>{s.innerHTML=Ng(Lg(e.value,n.value))};e.addEventListener("input",o),n.addEventListener("input",o)}const UM=()=>Pg(Ig,Cg,!1),YM={name:"gherkin-genie",apps:{"gherkin-genie":_M},stills:{"gherkin-genie":UM}};function Bg(t,e){if(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)return()=>{};let n=e(),s=!0,o=!1,a=!0,i;const r=y("button",{type:"button",class:"player"}),l=(d,m)=>{r.setAttribute("aria-label",d),r.textContent=m};l("Pause","⏸");const h=()=>{if(i=void 0,!s||!a||o)return;const d=n();if(d===null){o=!0,l("Play again","↻");return}i=setTimeout(h,d)},c=()=>{clearTimeout(i),i=void 0};r.addEventListener("click",()=>{if(o){n=e(),o=!1,s=!0,l("Pause","⏸"),c(),h();return}s=!s,l(s?"Pause":"Play",s?"⏸":"▶"),s?h():c()}),t.append(r);const u=typeof IntersectionObserver=="function"?new IntersectionObserver(d=>{for(const m of d)a=m.isIntersecting;a?i===void 0&&h():c()}):void 0;return u?.observe(t),h(),()=>{c(),u?.disconnect(),r.remove()}}function Fg(t,e){const n=[];for(;n.length<e;){n.push("test");const s=Math.floor(t()*4);for(let o=0;o<s&&n.length<e;o+=1)n.push("clean")}return n}function Rg(t){return`<ol class="small-steps" role="img" aria-label="Small steps: a test fails and is put right at once; clean steps between; again and again">${t.map(n=>`<li class="${n}"></li>`).join("")}</ol>`}const yl=40,Vu=220,JM=950,KM=2200,VM=45;function XM(t,{wipe:e=!0}={}){const n=t.map(()=>"empty"),s=[{marks:[...n],hold:Vu}],o=a=>s.push({marks:[...n],hold:a});return t.forEach((a,i)=>{a==="test"?(n[i]="red",o(JM),n[i]="fixed"):n[i]="clean",o(i===t.length-1?KM:Vu)}),e&&t.forEach((a,i)=>{n[i]="empty",o(VM)}),s}const Xu=3;function ZM(t){const e=y("div",{class:"small-steps-row"});return t.replaceChildren(e),Bg(t,()=>{e.innerHTML=Rg(Array.from({length:yl},()=>"empty"));const s=[...e.querySelectorAll("li")],o=Array.from({length:Xu},(i,r)=>XM(Fg(Math.random,yl),{wipe:r<Xu-1})).flat();let a=0;return()=>{const i=o[a++];return i?(i.marks.forEach((r,l)=>{const h=s[l];h&&h.className!==r&&(h.className=r)}),i.hold):null}})}const QM=()=>Rg(Fg(Xs(2026),yl).map(t=>t==="test"?"green":"clean")),eA={name:"small-steps",apps:{"small-steps":ZM},stills:{"small-steps":QM}},Sr=-100,Tr=100,Mr=(t,e,n)=>`${t},${e},${n}`;class tA{#t;#e=[{a:2,b:4,c:8}];#n=null;#s=0;constructor(e){this.#t=e}get rows(){return this.#e.map(({a:e,b:n,c:s})=>({a:e,b:n,c:s,holds:this.#t.holds(e,n,s),last:Mr(e,n,s)===this.#n})).sort((e,n)=>Number(n.holds)-Number(e.holds)||e.a-n.a||e.b-n.b||e.c-n.c)}test(e,n,s){return[e,n,s].some(Number.isNaN)?"Ops! Invalid numbers.":(this.#n=Mr(e,n,s),this.#e.some(o=>Mr(o.a,o.b,o.c)===this.#n)?"Ops! Sequence already present.":(this.#e.push({a:e,b:n,c:s}),""))}guess(e){if(this.#s>=this.#e.length)return"Ops! Add another sequence test before a guess.";const n="Ops! Cannot compile rule, please check your javascript rule or console for more information.";let s;try{s=new Function(`'use strict';return (a,b,c) => ${e}`)()}catch{return n}this.#s+=1;try{for(let o=Sr;o<=Tr;o+=1)for(let a=Sr;a<=Tr;a+=1)for(let i=Sr;i<=Tr;i+=1)if(s(o,a,i)!==this.#t.holds(o,a,i))return"Ops! This is not the rule. Test more sequences and guess again."}catch{return n}return`Good! "${e}" is the rule.`}}function Dg(t){return`<table class="guess-table"><thead><tr><th>a,</th><th>b,</th><th>c</th><th></th></tr></thead><tbody>${t.map(({a:n,b:s,c:o,holds:a,last:i})=>`<tr${i?' class="last"':""}><td>${n},</td><td>${s},</td><td>${o}</td><td>${a?"✅":"❌"}</td></tr>`).join("")}</tbody></table>`}const nA=t=>({text:t,holds:new Function("a","b","c",`return ${t};`)}),Ar=["a < b && b < c","a + 1 < b && b + 1 < c","a + 1 < b && b + 2 < c","a <= b && b <= c","a <= b && b < c","a < b && b <= c","2 * a === b && 2 * b === c","a > 0 && b > 0 && c > 0","a === 2","b === 4","c === 8","c > 3","a + b + c > 5","a + b + c >= 5","a + b < c","a + b <= c","c - a > b","a * b === c","a * b <= c","a * b >= c","a !== b && b !== c && a !== c","a === 2 && b === 4 && c === 8","a % 2 === 0 && b % 2 === 0 && c % 2 === 0"].map(nA);function sA(t,e=Math.random){const n=new tA(Ar[Math.floor(Ar.length*e())]??Ar[0]),s=y("div",{class:"guess-rows"}),o=(w,b)=>y("input",{type:"number",value:w,"aria-label":b}),[a,i,r]=[o(2,"a"),o(4,"b"),o(8,"c")],l=y("p",{class:"guess-said","data-said":"test",hidden:!0}),h=y("input",{type:"text",value:"true",spellcheck:!1,autocapitalize:"off","aria-label":"The rule, in JavaScript"}),c=y("p",{class:"guess-said","data-said":"guess",hidden:!0}),u=(w,b)=>{w.textContent=b,w.hidden=!b,w.classList.toggle("good",b.startsWith("Good!"))},d=()=>{s.innerHTML=Dg(n.rows)},m=()=>{u(l,n.test(Number(a.value),Number(i.value),Number(r.value))),d()},f=()=>u(c,n.guess(h.value)),p=y("button",{type:"button",class:"test",onclick:m},"Test"),g=y("button",{type:"button",class:"guess",onclick:f},"Guess");for(const w of[a,i,r])w.addEventListener("keydown",b=>b.key==="Enter"&&m());h.addEventListener("keydown",w=>w.key==="Enter"&&f()),t.replaceChildren(y("div",{class:"guess-the-rule"},y("h4",{},"Sequence numbers and their result:"),s,y("h4",{},"Propose a new sequence:"),y("p",{class:"guess-sequence"},"a: ",a,", b: ",i,", c: ",r," ",p),l,y("h4",{},"Propose a rule:"),y("p",{class:"guess-rule"},h," ",g),c,y("p",{class:"guess-note"},"Write any valid javascript expression that evaluates true or false. Use variables a, b and c in the expression."))),d()}const oA=()=>`<div class="guess-the-rule"><h4>Sequence numbers and their result:</h4>${Dg([{a:2,b:4,c:8,holds:!0,last:!1}])}<p class="guess-note">The rule is drawn, and the guessing played, when the page runs.</p></div>`,aA={name:"guess-the-rule",apps:{"guess-the-rule":t=>sA(t)},stills:{"guess-the-rule":oA}};function iA(t,e){return e.on(n=>t.follow(n))}const rA=900,lA=480,aa={x:1600,y:1e3};function ia(t,e){return(t%e+e)%e}class hA{x=0;y=0;written="";driving=!1;follow({byRadians:e,tiltedBy:n,seconds:s}){const o=document.documentElement;if(o.dataset.sky!=="stars")return;this.driving||this.takeOver(o);const a=rA/(Math.PI*2),i=(s/lA*Math.PI*2+e)*a;this.x=ia(this.x+i,aa.x),this.y=ia(this.y-n*a,aa.y);const r=`${(Math.round(this.x*2)/2).toFixed(1)}px ${(Math.round(this.y*2)/2).toFixed(1)}px`;if(r===this.written)return;this.written=r;const[l,h]=r.split(" ");o.style.setProperty("--sky-x",l??"0px"),o.style.setProperty("--sky-y",h??"0px")}release(){const e=document.documentElement;e.classList.remove("sky-driven"),e.style.removeProperty("--sky-x"),e.style.removeProperty("--sky-y"),this.x=0,this.y=0,this.written="",this.driving=!1}takeOver(e){const n=getComputedStyle(document.body,"::before").transform;if(n&&n!=="none")try{const s=new DOMMatrixReadOnly(n);this.x=ia(s.m41,aa.x),this.y=ia(s.m42,aa.y)}catch{}e.classList.add("sky-driven"),this.driving=!0}}function cA(...t){const e=new hA;return{name:"sky",install:()=>{const n=t.map(s=>iA(e,s));return()=>{for(const s of n)s()}},arrive:()=>e.release()}}const{width:Zu,height:ra,pad:nt}=Jl;function dA(t,e){const n=Math.max(...t.map(c=>c.values.length),1),s=Math.max(1,...t.flatMap(c=>c.values)),o=Zu-nt.left-nt.right,a=ra-nt.top-nt.bottom,i=c=>nt.left+c/Math.max(1,n-1)*o,r=c=>nt.top+a-c/s*a,l=t.map(c=>{const u=c.values.map((d,m)=>`${i(m).toFixed(1)},${r(d).toFixed(1)}`).join(" ");return`<polyline class="line ${c.className}" points="${u}"><title>${c.name}</title></polyline>`}).join(""),h=t.map((c,u)=>`<rect class="${c.className}" x="${nt.left+u*90}" y="${ra-nt.bottom+20}" width="10" height="3"/><text x="${nt.left+u*90+14}" y="${ra-nt.bottom+24}">${c.name}</text>`).join("");return`<svg viewBox="0 0 ${Zu} ${ra}" role="img" aria-label="${e.y} by ${e.x}">${rp(s,e,n,Ja(s))}${l}${h}</svg>`}const Or=20;function uA(t){const{baseTime:e,shortcutFactor:n,interestRate:s,timeHorizon:o}=t,a=[];let i=null;const r=e;let l=e*(1-n),h=0,c=0,u=0,d=0,m=0,f=0;for(let p=0;p<o*Or;){for(;m<=p;)h+=1,u+=1,m+=r;for(;f<=p;)c+=1,d+=1,f+=l,l*=1+s;if(p+=1,p%Or===0){const g=p/Or;a.push({month:g,cleanCumulative:h,debtCumulative:c,cleanMonthly:u,debtMonthly:d,debtFeatureCost:l}),u=0,d=0,i===null&&h>c&&(i=g)}}return{months:a,breakEvenMonth:i}}const Qu=t=>uA({baseTime:Number(t["base-time"]),shortcutFactor:Number(t.shortcuts)/100,interestRate:Number(t.interest)/100,timeHorizon:Number(t.timeline)}),em=({months:t})=>`<div class="chart"><h4>Cumulative features</h4>${dA([{name:"Clean",className:"clean",values:t.map(e=>e.cleanCumulative)},{name:"Debt-driven",className:"debt",values:t.map(e=>e.debtCumulative)}],{x:"Months",y:"Features"})}</div>`,mA={name:"technical-debt",summary:"what shortcuts cost, compounded: two teams build the same features, one of them cutting corners",parameters:[{name:"base-time",label:"Base time",description:"days a feature takes when it is done properly",min:1,max:30,step:1,initial:20,show:t=>`${t} days`},{name:"shortcuts",label:"Shortcuts",description:"percent of that time a shortcut saves, at first",min:0,max:90,step:5,initial:25,show:t=>`${t}%`},{name:"interest",label:"Interest",description:"percent dearer every shortcut feature makes the next one",min:0,max:100,step:1,initial:10,show:t=>`${t}%`},{name:"timeline",label:"Timeline",description:"months to look ahead",min:6,max:60,step:1,initial:24,show:t=>`${t} months`}],run(t){const e=Number(t.shortcuts),n=Number(t.interest),s=Number(t.timeline),o=Qu(t),{months:a,breakEvenMonth:i}=o,r=a[a.length-1],l=r?.cleanCumulative??0,h=r?.debtCumulative??0,c=l>0?(l-h)/l*100:0,u=Math.abs(c)<.1,d=u?"even":c>0?"loss":"gain",m=u?"≈0%":`${Math.abs(c).toFixed(1)}%`,f=i?`month ${i}`:"never",p=n===0?"With no interest there is no compound slowdown, and the shortcut simply wins. That is the one case that does not happen to real code.":i?`${e}% saved at first, ${n}% interest on every feature: clean development overtakes at month ${i}, and by month ${s} the shortcut road has delivered ${m} less.`:`${e}% saved at first, ${n}% interest on every feature: in ${s} months the clean road has not yet caught up. Give it longer, or raise the interest.`,g=[`<div class="clean"><strong>${l}</strong>clean features</div>`,`<div class="debt"><strong>${h}</strong>debt features</div>`,`<div><strong>${f}</strong>break-even</div>`,`<div><strong>${m}</strong>${d} on the shortcut road</div>`].join(""),w=lp([{name:"Clean",className:"clean",values:a.slice(1).map(b=>b.cleanMonthly)},{name:"Debt-driven",className:"debt",values:a.slice(1).map(b=>b.debtMonthly)}],{x:"Months",y:"Features a month"});return{text:`clean ${l} features, debt-driven ${h}, break-even ${f}
${p}`,html:`<div class="figures">${g}</div><div class="charts">${em(o)}<div class="chart"><h4>Monthly delivery rate</h4>${w}</div></div><p>${p}</p>`,data:{cleanFeatures:l,debtFeatures:h,breakEvenMonth:i,months:a}}},glance:t=>em(Qu(t))},fA={name:"technical-debt",programs:[mA]},pA="theme";function Wg(){const t=document.documentElement,e=t.dataset.pageTheme;let n=null;try{n=localStorage.getItem(pA)}catch{n=null}const s=e??(n==="light"||n==="dark"||n==="pink"?n:null);s?t.dataset.theme=s:delete t.dataset.theme}function rn(...t){return t.map(e=>e.replace(/^[a-z]+:\/\//,"").replace(/^\/+|\/+$/g,"")).filter(Boolean).join("-")}const gA=1e4,bl=[];let ys=null;function tm(){const t=window.goatcounter?.count;if(!t)return!1;for(const e of bl.splice(0))t({path:e,title:e,event:!0});return!0}function Pn(t){if(bl.push(t),tm()||ys)return;const e=Date.now();ys=setInterval(()=>{(tm()||Date.now()-e>gA)&&(ys&&clearInterval(ys),ys=null,bl.splice(0))},250)}const vl="theme";function wA(){return window.matchMedia("(prefers-color-scheme: dark)").matches}function yA(){let t=null;try{t=localStorage.getItem(vl)}catch{t=document.documentElement.dataset.theme??null}return t==="light"||t==="dark"?t:t==="pink"?"light":wA()?"dark":"light"}class bA{apply(e){const n=e==="toggle"?yA()==="dark"?"light":"dark":e;try{n==="system"?localStorage.removeItem(vl):localStorage.setItem(vl,n)}catch{}return Wg(),Pn(rn("theme","set",n)),n}}function vA(){let t=null;try{t=localStorage.getItem("theme")}catch{}Pn(rn("theme","start",t??"system"))}function kA(t){const e=document.querySelector(".theme-toggle");return e?(e.classList.add("ready"),e.removeAttribute("aria-hidden"),e.removeAttribute("tabindex"),e.addEventListener("click",t),()=>e.removeEventListener("click",t)):()=>{}}const kl=["light","dark","system","pink"];function $A(t){return kl.includes(t)}const xA={light:"☀︎",dark:"☾︎",system:"◐︎",pink:"❀︎"};function nm(t){const e=n=>`${xA[n]} ${n}`;return{text:`theme   ${kl.map(n=>n===t?`[${e(n)}]`:e(n)).join("   ")}`,html:`<pre class="choices">theme   ${kl.map(n=>n===t?`<strong aria-current="true">${e(n)}</strong>`:`<a href="#" data-run="theme ${n}" title="theme ${n}">${e(n)}</a>`).join("   ")}</pre>`}}function SA(t){return{name:"theme",usage:"theme [light|dark|system|pink|auto]",description:"switch the colours, or toggle them",run({site:e,cwd:n},[s]){const o=e.at(n)?.fields.theme;if(o)return{text:`theme: this page keeps its own, ${o}. It works everywhere else.`,error:!0};if(s===void 0)return nm(t.apply("toggle"));const a=s==="auto"?"system":s;return $A(a)?nm(t.apply(a)):{text:`theme: ${s}: choose light, dark, system or pink`,error:!0}}}}const TA={name:"theme",commands:[SA(new bA)],install:t=>(vA(),kA(()=>t.run("theme"))),arrive:()=>Wg()},sm=[{machine:"small",algorithm:"pairs",vertices:8,graphs:150,serial:42.43,openmp:14.34,cuda:2.572},{machine:"small",algorithm:"pairs",vertices:16,graphs:150,serial:738.92,openmp:247.95,cuda:33.06},{machine:"small",algorithm:"pairs",vertices:24,graphs:150,serial:4387.13,openmp:1208.97,cuda:109.093},{machine:"large",algorithm:"pairs",vertices:8,graphs:150,serial:7.483,openmp:1.511,cuda:.653},{machine:"large",algorithm:"pairs",vertices:16,graphs:150,serial:135.505,openmp:25.061,cuda:5.24},{machine:"large",algorithm:"pairs",vertices:24,graphs:150,serial:515.757,openmp:126.228,cuda:18.99},{machine:"small",algorithm:"common-labelling",vertices:8,graphs:50,serial:843.21,openmp:214.51,cuda:33.404},{machine:"small",algorithm:"common-labelling",vertices:16,graphs:50,serial:17061.4,openmp:4284.01,cuda:550.153},{machine:"small",algorithm:"common-labelling",vertices:24,graphs:50,serial:71670.13,openmp:20274.32,cuda:2332.076}],MA={small:"Intel Atom 330, 2 cores, 8 W · NVIDIA 9400M, 16 cores, 10 W",large:"Intel i7 950, 4 cores, 130 W · NVIDIA GT 430, 96 cores, 49 W"},AA={pairs:t=>`Matching every pair of ${t} graphs`,"common-labelling":t=>`Finding one labelling common to ${t} graphs`};function Er(t){if(t<10)return`${t.toFixed(1)} s`;if(t<60)return`${Math.round(t)} s`;const e=Math.floor(t/60);return e<60?e<10?`${e} min ${Math.round(t-e*60)} s`:`${Math.round(t/60)} min`:`${Math.floor(e/60)} h ${e%60} min`}const OA=t=>`×${t>=10?Math.round(t):t.toFixed(1)}`;function om(t){const e=Math.max(...t.map(o=>o.serial/o.cuda)),n=(o,a)=>`<span class="bar ${a}" style="--p:${(o/e).toFixed(3)}"></span><span class="factor">${OA(o)}</span>`;return`<figure class="runs"><table class="runs"><thead><tr><th>each graph has</th><th>one thread</th><th>OpenMP, every core</th><th>CUDA, the graphics card</th></tr></thead>${[...new Set(t.map(o=>`${o.algorithm}/${o.machine}`))].map(o=>{const a=t.filter(h=>`${h.algorithm}/${h.machine}`===o),{algorithm:i,machine:r}=a[0],l=a.map(h=>`<tr><th scope="row">${h.vertices} vertices</th><td>${Er(h.serial)}</td><td>${Er(h.openmp)}<div class="speedup">${n(h.serial/h.openmp,"openmp")}</div></td><td>${Er(h.cuda)}<div class="speedup">${n(h.serial/h.cuda,"cuda")}</div></td></tr>`).join("");return`<tbody><tr class="group"><th colspan="4">${AA[i](a[0]?.graphs??0)}<span>${MA[r]}</span></th></tr>${l}</tbody>`}).join("")}</table><figcaption>Measured in 2011, on graphs of the GREC dataset. Each bar is how many times faster than one thread of the same machine, and all the bars are on one scale.</figcaption></figure>`}const EA={name:"thesis-results",stills:{"graph-matching-runs":()=>om(sm)},apps:{"graph-matching-runs":t=>{t.firstChild||(t.innerHTML=om(sm))}}},Pe=[{id:"torrid-nights",name:"torrid nights",variable:"tn",atLeast:!0,threshold:25},{id:"tropical-nights",name:"tropical nights",variable:"tn",atLeast:!0,threshold:20},{id:"hot-days",name:"hot days",variable:"tx",atLeast:!0,threshold:30},{id:"torrid-days",name:"torrid days",variable:"tx",atLeast:!0,threshold:35},{id:"frost-days",name:"frost days",variable:"tn",atLeast:!1,threshold:0},{id:"rainy-days",name:"rainy days",variable:"pp",atLeast:!0,threshold:1},{id:"heavy-rain",name:"days of heavy rain",variable:"pp",atLeast:!0,threshold:20},{id:"downpours",name:"days with a downpour",variable:"pi",atLeast:!0,threshold:10}],[Ir]=Pe,$l={variable:Ir.variable,atLeast:Ir.atLeast,threshold:Ir.threshold,months:[0,1,2,3,4,5,6,7,8,9,10,11]};function IA(t,e){const n=t.map(({value:f})=>f),s=Math.floor(Math.min(...n,...(e.spans??[]).map(({value:f})=>f))),o=Math.ceil(Math.max(...n,s+1)),a=ep(t.map(({year:f})=>f),s,o),{x:i,y:r,slot:l}=a,h=f=>i(f)+l/2,c=[];for(const f of t){const p=c[c.length-1];p&&p[p.length-1]?.year===f.year-1?p.push(f):c.push([f])}const u=c.map(f=>`<polyline class="line" points="${f.map(({year:p,value:g})=>`${O(h(p))},${O(r(g))}`).join(" ")}"/>`).join(""),d=t.map(({year:f,value:p,title:g,partial:w})=>`<circle class="dot${w?" partial":""}" cx="${O(h(f))}" cy="${O(r(p))}" r="3.5"><title>${g}</title></circle>`).join(""),m=a.levels(e.spans??[]);return a.wrap(e.label,`${u}${d}${m}`)}function CA(t,{threshold:e,atLeast:n},s){if(!t)return 0;const[o=0,...a]=t;return a.reduce((i,r,l)=>o+l*s>=e-1e-9===n?i+r:i,0)}const Ye={tn:{code:1002,unit:"°C",name:"daily minimum",summary:"mean",bin:.5,range:[-30,35]},tx:{code:1001,unit:"°C",name:"daily maximum",summary:"mean",bin:.5,range:[-25,50]},pp:{code:1300,unit:"mm",name:"daily rain",summary:"sum",bin:.5,range:[0,250]},pi:{code:1303,unit:"mm/h",name:"most rain in one hour",summary:"max",bin:.5,range:[0,100]}},NA=.95,jA=(t,e)=>new Date(Date.UTC(t,e+1,0)).getUTCDate(),Nt=t=>t.reduce((e,n)=>e+n,0);function LA(t,e){return t.length===0?null:e==="sum"?Nt(t.map(({figure:n})=>n)):e==="max"?Math.max(...t.map(({figure:n})=>n)):Nt(t.map(({figure:n,weight:s})=>n*s))/Nt(t.map(({weight:n})=>n))}function gh(t,e){const n=Ye[e.variable];return Object.entries(t.years).flatMap(([s,o])=>{const a=o[e.variable];if(!a)return[];const i=Number(s),r=a.months.map(g=>({days:CA(g,e,n.bin),measured:Nt(g?.slice(1)??[])})),l=g=>e.months.includes(g),h=Nt(r.filter((g,w)=>l(w)).map(g=>g.measured)),c=Nt(e.months.map(g=>jA(i,g))),u=Nt(r.filter((g,w)=>l(w)).map(g=>g.days)),d=a.summaries.flatMap((g,w)=>l(w)&&g!==null?[{figure:g,weight:r[w]?.measured??0}]:[]),m=LA(d,n.summary),f=t.soFar?.year===i,p=!f&&h/c>=NA;return[{year:i,days:u,elsewhere:Nt(r.map(g=>g.days))-u,measured:h,expected:c,whole:p,summary:m,months:r,...f&&{through:t.soFar.through}}]}).sort((s,o)=>s.year-o.year)}const am=["January","February","March","April","May","June","July","August","September","October","November","December"];function xl(t){const{name:e,unit:n}=Ye[t.variable],s=t.variable==="pi"?"":"a ",o=t.atLeast?`of ${t.threshold} ${n} or more`:`below ${t.threshold} ${n}`,a=am[t.months[0]??0],i=am[t.months[t.months.length-1]??11],r=t.months.length===12?"whole year":`${a} to ${i}`;return`days with ${s}${e} ${o}, ${r}`}function Hg(t,e){const n=Object.values(t.years).flatMap(o=>o[e.variable]?[o[e.variable].record]:[]);return n.length===0?null:n.map(([o,a,i,r])=>e.atLeast?{value:o,date:a}:{value:i,date:r}).reduce((o,a)=>(e.atLeast?a.value>o.value:a.value<o.value)?a:o)}const qg=["January","February","March","April","May","June","July","August","September","October","November","December"],PA=.55;function BA(t,e,{days:n,measured:s}){const o=`${qg[e]} ${t}`;if(s===0)return`<td class="none" title="${o}: not measured"></td>`;const a=Math.round(n/s*1e3)/1e3;return`<td${a>=PA?' class="deep"':""} style="--v:${a}" title="${o}: ${n} of ${s} days">${n||""}</td>`}function FA(t,e){const n=`<tr><th></th>${qg.map(o=>`<th scope="col">${o.slice(0,3)}</th>`).join("")}</tr>`,s=[...t].reverse().map(({year:o,months:a})=>`<tr><th scope="row">${o}</th>${a.map((i,r)=>BA(o,r,i)).join("")}</tr>`);return`<table class="heat calendar${e?" warm":""}"><thead>${n}</thead><tbody>${s.join("")}</tbody></table>`}const im=t=>t.reduce((e,n)=>e+n,0)/t.length;function rm(t){const e=t.flatMap(({summary:n})=>n===null?[]:[n]);return{from:t[0]?.year??0,to:t[t.length-1]?.year??0,years:t.length,days:im(t.map(({days:n})=>n)),summary:e.length?im(e):null}}function zg(t){const e=t.filter(s=>s.whole);if(e.length<4)return null;const n=Math.floor(e.length/2);return[rm(e.slice(0,n)),rm(e.slice(n))]}const RA={mean:"The mean",sum:"The total",max:"The highest"},As=t=>String(Math.round(t*10)/10),DA=t=>`${t>0?"+":t<0?"−":""}${As(Math.abs(t))}`,WA=t=>`${kt(t)} ${t.slice(0,4)}`;function HA(t,e){const{unit:n,name:s}=Ye[e.variable],{value:o,date:a}=Hg(t,e);return`<p class="record">The ${e.atLeast?"highest":"lowest"} ${s} on record here: ${o} ${n} on ${WA(a)}, whatever months are chosen.</p>`}function Gg(t,e){const n=Ye[e.variable],s=`<figcaption><strong>${t.name}</strong> · ${t.altitude} m, ${t.setting} · ${xl(e)}</figcaption>`,o=gh(t,e);if(o.length===0)return`<figure class="weather">${s}<p>This station has no ${n.name} on record.</p></figure>`;const a=zg(o),i=({from:f,to:p})=>`${f}–${p}`,r=a?'<div class="figures">'+a.map(f=>`<div><strong>${As(f.days)}</strong>days a year, ${i(f)}</div>`).join("")+`<div><strong>${DA(a[1].days-a[0].days)}</strong>days a year, from one half to the other</div></div>`:"",l=o.map(({year:f,days:p,elsewhere:g,measured:w,expected:b,whole:v,through:k})=>{const x=g>0?`, and ${g} more outside the months chosen`:"";if(k)return{year:f,value:p,running:!0,title:`${f} so far, to ${kt(k)}: ${p} days${x}`};const S=v?"":`, with only ${w} of ${b} days measured`;return{year:f,value:p,partial:!v,title:`${f}: ${p} days${S}${x}`}}),h=(a??[]).map(f=>({from:f.from,to:f.to,value:f.days,label:`${As(f.days)} a year`})),c=o.flatMap(({year:f,summary:p,whole:g})=>p===null||!g?[]:[{year:f,value:p,title:`${f}: ${As(p)} ${n.unit}`}]),u=(a??[]).flatMap(f=>f.summary===null?[]:[{from:f.from,to:f.to,value:f.summary,label:`${As(f.summary)} ${n.unit}`}]),d=`${RA[n.summary]} ${n.name} of each year, ${n.unit}`,m=(n.summary==="mean"?IA:ol)(c,{label:d,spans:u});return`<figure class="weather">${s}${r}<h4>Days a year</h4>${ol(l,{label:`Days a year: ${xl(e)}`,spans:h})}<h4>When in the year they fell</h4>${FA(o,e.atLeast&&n.unit==="°C")}<h4>${d}, in the months chosen</h4>${m}`+HA(t,e)+"</figure>"}const Os=[{code:"baic0008",name:"Barcelona - Observatori Fabra, since 1950",municipality:"Barcelona",altitude:412,setting:"wooded hill above the city"},{code:"baic0007",name:"Aeroport del Prat, since 1950",municipality:"El Prat de Llobregat",altitude:3,setting:"airport by the sea"},{code:"baic0019",name:"Granollers, since 1950",municipality:"Granollers",altitude:202,setting:"inland town of the Vallès"},{code:"baic0009",name:"Girona, since 1950",municipality:"Girona",altitude:72,setting:"inland city"},{code:"baic0012",name:"Lleida, since 1950",municipality:"Lleida",altitude:192,setting:"city of the inland plain"},{code:"baic0005",name:"Observatori de l'Ebre, since 1950",municipality:"Roquetes",altitude:49,setting:"observatory in the lower Ebre valley"}],ot=[{code:"WU",name:"Badalona - Museu",municipality:"Badalona",altitude:42,setting:"urban, by the sea"},{code:"X4",name:"Barcelona - el Raval",municipality:"Barcelona",altitude:33,setting:"dense city, on a roof"},{code:"X8",name:"Barcelona - Zona Universitària",municipality:"Barcelona",altitude:82,setting:"city edge"},{code:"D5",name:"Barcelona - Observatori Fabra",municipality:"Barcelona",altitude:410,setting:"wooded hill above the city"},{code:"UP",name:"Cabrils",municipality:"Cabrils",altitude:81,setting:"coastal slope, half rural"},{code:"XF",name:"Sabadell - Parc Agrari",municipality:"Sabadell",altitude:259,setting:"farmland beside a city"},{code:"XJ",name:"Girona",municipality:"Girona",altitude:72,setting:"market gardens by the city"},{code:"XE",name:"Tarragona - Complex Educatiu",municipality:"Tarragona",altitude:6,setting:"coast"},{code:"VK",name:"Raimat",municipality:"Lleida",altitude:286,setting:"inland plain, vineyards"}],at=[{label:"Automatic stations",directory:"/data/weather",running:!0,every:{name:"all",label:"every station"},stations:ot},{label:"Long series, since 1950",directory:"/data/climate-series",running:!1,every:{name:"all-series",label:"every long series"},stations:Os}];function wh(t){const e=at.find(s=>s.every.name===t);if(e)return{group:e,codes:e.stations.map(({code:s})=>s)};const n=at.find(s=>s.stations.some(({code:o})=>o===t));return n&&{group:n,codes:[t]}}const Cr=[["whole year",[0,1,2,3,4,5,6,7,8,9,10,11]],["June to August",[5,6,7]],["May to October",[4,5,6,7,8,9]],["December to February",[0,1,11]]],qA={tn:[-10,30],tx:[0,45],pp:[.5,100],pi:[.5,60]};function zA(t){const e=at[0],n=new Map,s=new Map,o=new Map,a=S=>{const $=s.get(S)??(S.running?Wl(`${S.directory}/running.json`):Promise.resolve(null));return s.set(S,$),$},i=S=>{const $=o.get(S)??Hl(S===e?t:y("div"),`${S.directory}/index.json`,S.running?`${S.directory}/running.json`:void 0);return o.set(S,$),$};let r=i(e);const l=y("div");l.append(...t.querySelectorAll("figure"));let h=null,c=$l,u=!1;const d=(S,$)=>y("option",{value:S},$),m=y("select",{onchange:()=>{k(m.value)}},...at.map(S=>y("optgroup",{label:S.label},...S.stations.map(({code:$,name:M})=>d($,M))))),f=y("select",{onchange:()=>{const S=Pe.find(({id:$})=>$===f.value);S&&v({variable:S.variable,atLeast:S.atLeast,threshold:S.threshold})}},...Pe.map(({id:S,name:$})=>d(S,$))),p=y("select",{onchange:()=>v({months:Cr[Number(p.value)]?.[1]??$l.months})},...Cr.map(([S],$)=>d($,S))),g=y("output"),w=y("input",{type:"range",step:.5,oninput:()=>v({threshold:Number(w.value)})});function b(){const[S,$]=qA[c.variable];w.min=String(S),w.max=String($),w.value=String(c.threshold),g.textContent=`${c.atLeast?"":"below "}${c.threshold} ${Ye[c.variable].unit}${c.atLeast?" or more":""}`,h&&(l.innerHTML=Gg(h,c))}function v(S){c={...c,...S},b()}async function k(S){const $=wh(S)?.group??e,M=n.get(S)??fetch(`${$.directory}/${S}.json`).then(I=>I.json());n.set(S,M);try{const[I,C]=await Promise.all([M,a($)]);if(u||m.value!==S)return;h=St(I,C,`${S}.json`);const N=i($);N!==r&&r.replaceWith(N),r=N,b()}catch{n.delete(S),l.replaceChildren(y("p",{},"The measurements for this station did not arrive. The rest of the page does not depend on them."))}}t.addEventListener(ln,S=>{const{station:$,kind:M,threshold:I,months:C}=S.detail,N=Pe.find(({id:G})=>G===M);if(!N)return;const j=String(C).split(",").map(Number);f.value=N.id;const F=Cr.findIndex(([,G])=>G.join(",")===j.join(","));F>=0&&(p.value=String(F)),c={variable:N.variable,atLeast:N.atLeast,threshold:Number(I),months:j},m.value=String($),k(m.value)});const x=y("div",{class:"dials"},y("label",{},"Station",m),y("label",{},"Counting",f),y("label",{},"Threshold: ",g,w),y("label",{},"Months",p));return t.replaceChildren(x,l,r),k(m.value),()=>{u=!0}}const GA=-99,lm=t=>(t??"").trim().padStart(2,"0");function _A(t){const e=t.split(/\r?\n/),n=e.findIndex(c=>c.startsWith("ANY	"));if(n<0)throw new Error("the answer is not a series of the Meteocat: it names no columns");const s=(e[n]??"").trim().split("	"),o=c=>s.indexOf(c),[a,i,r]=[o("PPT"),o("TX"),o("TN")];if(a<0||i<0||r<0)throw new Error(`the series has no ${["PPT","TX","TN"].filter(c=>o(c)<0).join(", ")}`);const l=(c,u)=>{const d=Number(c[u]);return Number.isFinite(d)&&d>GA?d:null},h=[];for(const c of e.slice(n+1)){if(c.trim()==="")continue;const u=c.trim().split("	"),d=`${u[0]}-${lm(u[1])}-${lm(u[2])}`,m=h.at(-1)?.date??"";if(d===m)throw new Error(`the series has ${d} twice`);if(d<m)throw new Error(`the series is out of order: ${d} comes after ${m}`);h.push({date:d,pp:l(u,a),tx:l(u,i),tn:l(u,r)})}return h}function UA(t,e,[n,s]){if(t.length===0)return null;const o=Math.round((s-n)/e),a=new Map;for(const h of t){const c=Math.min(o-1,Math.max(0,Math.floor((h-n)/e+1e-9)));a.set(c,(a.get(c)??0)+1)}const i=Math.min(...a.keys()),r=Math.max(...a.keys());return[Math.round((n+i*e)*1e3)/1e3,...Array.from({length:r-i+1},(h,c)=>a.get(i+c)??0)]}const YA=(t,e)=>Math.round(t*10**e)/10**e;function JA(t,e){if(t.length===0)return null;if(e==="max")return Math.max(...t);const n=t.reduce((s,o)=>s+o,0);return YA(e==="sum"?n:n/t.length,2)}function _g(t,e){const n=Array.from({length:12},(a,i)=>t.filter(({date:r})=>Number(r.slice(5,7))===i+1).map(({value:r})=>r)),s=t.reduce((a,i)=>i.value>a.value?i:a),o=t.reduce((a,i)=>i.value<a.value?i:a);return{months:n.map(a=>UA(a,e.bin,e.range)),summaries:n.map(a=>JA(a,e.summary)),record:[s.value,s.date,o.value,o.date]}}const KA="https://static-m.meteo.cat/content/climatologia/series-climatiques",VA=["tn","tx","pp"],hm=t=>(Date.UTC(t+1,0,1)-Date.UTC(t,0,1))/864e5;function XA(t,e,n){const s=e.filter(({date:o})=>o.startsWith(`${n}-`));if(s.length===0)throw new Error(`${t} does not reach ${n} yet`);if(s.length!==hm(n))throw new Error(`${t} has ${s.length} days of ${n}, not ${hm(n)}`);return Object.fromEntries(VA.flatMap(o=>{const a=s.flatMap(({date:i,[o]:r})=>r===null?[]:[{date:i,value:r}]);return a.length>0?[[o,_g(a,Ye[o])]]:[]}))}const ZA={name:"climate-series",directory:"public/data/climate-series",firstYear:1950,answers:"text",files:Os.map(t=>`${t.code}.json`),about:{measures:"daily minimum and maximum temperature and daily rain, checked and homogenised",network:"CADTEP, the Meteocat's long series since 1950",attribution:"Servei Meteorològic de Catalunya, CADTEP (Prohom and others, 2023).",dataset:"https://www.meteo.cat/wpweb/climatologia/dades-i-productes-climatics/series-climatiques-des-de-1950/",stations:Os},requestsFor(){return Os.map(t=>`${KA}/${t.code}d.txt`)},withYear(t,e,n){return Object.fromEntries(Os.map((s,o)=>{const a=`${s.code}.json`,i=_A(String(n[o]));return[a,{...s,years:{...t[a]?.years,[e]:XA(s.name,i,e)}}]}))}},cm=at.flatMap(t=>[...t.stations.map(({code:e})=>e),t.every.name]),dm=t=>`${t.slice(0,-1).join(", ")} or ${t.at(-1)}`,Nr=t=>typeof t=="number"?t:typeof t=="string"&&t.trim()!==""?Number(t):Number.NaN;function QA(t){const e=String(t.station??cm[0]),n=wh(e);if(!n)return{refused:`station: ${e} is not one of ${dm(cm)}`};const s=String(t.kind??Pe[0]?.id),o=Pe.find(({id:c})=>c===s);if(!o)return{refused:`kind: ${s} is not one of ${dm(Pe.map(({id:c})=>c))}`};const a=t.threshold===void 0?o.threshold:Nr(t.threshold);if(!Number.isFinite(a))return{refused:`threshold: ${String(t.threshold)} is not a number`};const i=Array.isArray(t.months)?t.months:t.months===void 0?Array.from({length:12},(c,u)=>u+1):[t.months],r=i.find(c=>!Number.isInteger(c)||c<1||c>12);if(r!==void 0)return{refused:`months: ${String(r)} is not a month from 1 to 12`};const l=t.from===void 0?void 0:Nr(t.from);if(l!==void 0&&!Number.isInteger(l))return{refused:`from: ${String(t.from)} is not a year`};const h=t.to===void 0?void 0:Nr(t.to);return h!==void 0&&!Number.isInteger(h)?{refused:`to: ${String(t.to)} is not a year`}:{codes:n.codes,group:n.group,kind:s,question:{variable:o.variable,atLeast:o.atLeast,threshold:a,months:[...new Set(i)].sort((c,u)=>c-u).map(c=>c-1)},...l!==void 0&&{from:l},...h!==void 0&&{to:h}}}const um="weather",la=t=>Math.round(t*10)/10,eO=t=>t.reduce((e,n)=>e+n,0)/t.length,tO=(t,e)=>e.running?t(`${e.directory}/running.json`).then(n=>Wt(()=>n,""),()=>null):Promise.resolve(null);async function nO(t,e,n,s){return(await Promise.allSettled(t.map(a=>n(`${e.directory}/${a}.json`).then(i=>St(JSON.parse(i),s,`${a}.json`))))).flatMap(a=>a.status==="fulfilled"?[a.value]:[])}function mm(t,e,n=-1/0,s=1/0){const o=gh(t,e),a=zg(o),i=o.filter(l=>l.whole),r=Hg(t,e);return{station:{code:t.code,name:t.name,municipality:t.municipality,altitudeMetres:t.altitude,setting:t.setting},years:o.filter(({year:l})=>l>=n&&l<=s).map(({year:l,days:h,whole:c,measured:u,expected:d,through:m})=>({year:l,days:h,whole:c,measuredDays:u,expectedDays:d,...m&&{soFarThrough:m}})),halves:a?.map(l=>({from:l.from,to:l.to,years:l.years,daysPerYear:la(l.days)}))??null,...a&&{changeDaysPerYear:la(a[1].days-a[0].days)},daysPerYearRecently:a?la(a[1].days):i.length?la(eO(i.map(({days:l})=>l))):null,...r&&{[e.atLeast?"highestOnRecord":"lowestOnRecord"]:{value:r.value,unit:Ye[e.variable].unit,date:r.date}}}}function sO(t,e,n){const[s,o]=t.halves??[],a=s&&o?`: ${s.daysPerYear} a year ${s.from}–${s.to}, ${o.daysPerYear} a year ${o.from}–${o.to} (${t.changeDaysPerYear>=0?"+":""}${t.changeDaysPerYear})`:": too few whole years to halve the record",i=n&&t.years.find(({year:r})=>r===n.year);return`${t.station.name}, ${e}${a}.${i?` ${n.year} so far, to ${kt(n.through)}: ${i.days}.`:""}`}const oO={name:"hot-nights",description:`Days of a kind counted year by year at ${ot.length} automatic weather stations of the Meteocat in Catalonia, from 1988, or in ${at[1]?.stations.length} of its long series, checked and homogenised by its climatologists, from 1950: torrid nights (the daily minimum at 25 °C or more), tropical nights (20 °C or more), hot and torrid days, frost, rain. For a station or a series: every year's count, whether it was measured whole, the year still running so far where it is kept, the two halves of the record compared, and its most extreme day; for all, or all-series: them side by side.`,inputSchema:{type:"object",properties:{station:{type:"string",enum:at.flatMap(t=>[...t.stations.map(({code:e})=>e),t.every.name]),default:ot[0]?.code,description:at.map(t=>`${t.stations.map(({code:e,name:n})=>`${e} ${n}`).join("; ")}; or ${t.every.name}, ${t.every.label}`).join(". ")},kind:{type:"string",enum:Pe.map(({id:t})=>t),default:Pe[0]?.id,description:Pe.map(({id:t,name:e,atLeast:n,threshold:s,variable:o})=>`${t}: ${e}, ${Ye[o].name} ${n?"at least":"below"} ${s} ${Ye[o].unit}`).join("; ")},threshold:{type:"number",description:"moves the kind's threshold, in its unit: °C, mm or mm/h"},months:{type:"array",items:{type:"integer",minimum:1,maximum:12},description:"the months to count in, January being 1; every month when left out"},from:{type:"integer",description:"the first year to list; the halves are always of the whole record"},to:{type:"integer",description:"the last year to list"}},required:[],additionalProperties:!1},readOnly:!0,shows:!0,async answer(t,{site:e,read:n}){const s=QA(t);if("refused"in s)return s;const{codes:o,group:a,question:i,kind:r,from:l,to:h}=s,c=JSON.parse(await n(`${a.directory}/index.json`)),u=await tO(n,a),d=await nO(o,a,n,u);if(d.length===0)return{refused:"the measurements did not arrive; ask again"};const m=xl(i),f=Qa(e,um)?.route,p={source:c.attribution,refreshed:u&&d.some(b=>b.soFar)?u.refreshed:c.refreshed,...f!==void 0&&{route:f}};if(o.length===1){const[b]=d,v=mm(b,i,l,h);return{summary:sO(v,m,b.soFar),data:{question:m,...v},...p,show:{app:um,values:{station:b.code,kind:r,threshold:i.threshold,months:i.months.join(",")}}}}const g=d.map(b=>mm(b,i,l,h)).sort((b,v)=>(v.daysPerYearRecently??-1)-(b.daysPerYearRecently??-1)),w=g.map(({station:b,daysPerYearRecently:v})=>`${b.name}, ${v??"no whole year"}${v===null?"":" a year"}`).join("; ");return{summary:`Most ${m}, in the second half of each record: ${w}.`,data:{question:m,stations:g.map(({station:b,...v})=>({code:b.code,name:b.name,...v}))},...p}}};function jr(t,e=t.threshold){const{name:n,unit:s}=Ye[t.variable];return`the ${n} ${t.atLeast?"at least":"below"} ${e} ${s}`}const Ug={kind:"choice",choices:at.flatMap(t=>[...t.stations.map(e=>({value:e.code,label:e.name})),{value:t.every.name,label:t.every.label,pools:!0}])};function Yg(t,e){const n=wh(e);if(!n)throw new Error(`station: there is no station ${e}`);const{group:s,codes:o}=n,a=`${s.directory}/running.json`,i=s.running?Ul(t,a):null,r=i===null?null:Wt(()=>i,a),l=o.map(u=>St(JSON.parse(t(`${s.directory}/${u}.json`)),r,`${u}.json`)),h=JSON.parse(t(`${s.directory}/index.json`)),c=r&&r.refreshed>h.refreshed?r.refreshed:h.refreshed;return{stations:l,every:s.every.name===e,credit:{said:h.attribution,refreshed:c}}}function aO(t){const e=t.split(/[\s,]+/).filter(Boolean).map(Number),n=e.find(s=>!Number.isInteger(s)||s<1||s>12);if(n!==void 0)throw new Error(`months: ${n} is not a month: January is 1, December 12`);return e.length>0?e.map(s=>s-1):Array.from({length:12},(s,o)=>o)}const iO={name:"weather-days",title:"Days of a kind",role:"source",shelf:"Weather",summary:"How many days of a kind each year at a weather station, or in one of the long series: torrid or tropical nights, hot days, frost, rain — the threshold moved if asked.",words:["temperature","climate","heat","heatwave"],sentence:"Count the {kind} each year at {station}[, the threshold at {threshold}][, in the months {months}]",inputs:[{name:"station",label:"station",type:"text",initial:ot[0]?.code??"WU",editor:Ug},{name:"kind",label:"kind",type:"text",initial:Pe[0]?.id??"torrid-nights",editor:{kind:"choice",choices:Pe.map(t=>({value:t.id,label:t.name,about:jr(t)}))}},{name:"threshold",label:"threshold",type:"number",optional:!0,editor:{kind:"number",min:-20,max:60,step:.5},hint:"moves the kind's own: °C, mm or mm/h"},{name:"months",label:"months",type:"text",optional:!0,hint:"the months to count in, January being 1, as: 6 7 8; every month when left empty"}],outputs:[{name:"table",label:"table",type:"table"}],run:(t,{read:e})=>{const n=Pe.find(d=>d.id===t.kind);if(!n)throw new Error(`kind: there is no kind ${String(t.kind)}: there are ${Pe.map(d=>d.id).join(", ")}`);const s=t.threshold===void 0?n.threshold:Number(t.threshold),o={variable:n.variable,atLeast:n.atLeast,threshold:s,months:aO(String(t.months??""))},a=String(t.station),{stations:i,every:r,credit:l}=Yg(e,a),h=i.flatMap(d=>gh(d,o).map(m=>({...r&&{station:d.code},year:m.year,days:m.days,measured:m.measured,whole:m.whole?"yes":"no"}))),c=Ye[n.variable];return{outputs:{table:{columns:[...r?[{name:"station",kind:"text",key:!0}]:[],{name:"year",kind:"number",key:!0},{name:"days",kind:"number",about:`${n.name}: ${jr(n,s)}`},{name:"measured",kind:"number",about:"the days measured in the months asked"},{name:"whole",kind:"text",about:"yes when nearly every day was measured, and the year is over"}],rows:h,credits:[l]}},said:`${n.name}: ${c.name} ${n.atLeast?"≥":"<"} ${s} ${c.unit}`,means:{kind:jr(n,s)}}}},rO=.95,lO=(t,e)=>new Date(Date.UTC(t,e+1,0)).getUTCDate(),fm=t=>(t??[0]).slice(1).reduce((e,n)=>e+n,0),hO={name:"weather-months",title:"Weather by month",role:"source",shelf:"Weather",summary:"A weather station of the Meteocat, or one of its long series, month by month: the mean daily minimum and maximum, the rain, and the most rain in an hour.",words:["temperature","climate"],sentence:"Take the weather at {station}, month by month",inputs:[{name:"station",label:"station",type:"text",initial:ot[0]?.code??"WU",editor:Ug}],outputs:[{name:"table",label:"table",type:"table"}],run:(t,{read:e})=>{const n=String(t.station),{stations:s,every:o,credit:a}=Yg(e,n),i=s.flatMap(l=>Object.entries(l.years).flatMap(([h,c])=>Array.from({length:12},(u,d)=>{const[m,f,p,g]=[c.tn?.summaries[d]??null,c.tx?.summaries[d]??null,c.pp?.summaries[d]??null,c.pi?.summaries[d]??null];if(m===null&&f===null&&p===null)return null;const w=Math.max(fm(c.tn?.months[d]),fm(c.tx?.months[d])),b=l.soFar?.year===Number(h);return{...o&&{station:l.code},year:Number(h),month:d+1,season:Vs(d+1),tn:m,tx:f,rain:p,downpour:g,days:w,whole:!b&&w>=rO*lO(Number(h),d)?"yes":"no"}}).filter(u=>u!==null)));return{outputs:{table:{columns:[...o?[{name:"station",kind:"text",key:!0}]:[],{name:"year",kind:"number",key:!0},{name:"month",kind:"number",key:!0},{name:"season",kind:"text",key:!0,about:"winter is December to February, as meteorologists count it",order:Ks},{name:"tn",kind:"number",unit:"°C",about:"the mean daily minimum"},{name:"tx",kind:"number",unit:"°C",about:"the mean daily maximum"},{name:"rain",kind:"number",unit:"mm",about:"the month's rain"},{name:"downpour",kind:"number",unit:"mm/h",about:"the most rain in one hour, which the long series do not have"},{name:"days",kind:"number",about:"the days measured"},{name:"whole",kind:"text",about:"yes when nearly every day was measured, and the month is over"}],rows:i,credits:[a]}}}}},cO={name:"weather-stations",title:"Weather stations",role:"source",shelf:"Weather",summary:"The weather stations themselves, and the long series: their code, name, town, height above the sea, what is around them, and which kind of record each is.",sentence:"Take the list of the weather stations and the long series",inputs:[],outputs:[{name:"table",label:"table",type:"table"}],run:()=>({outputs:{table:{columns:[{name:"station",kind:"text",key:!0},{name:"name",kind:"text"},{name:"municipality",kind:"text"},{name:"altitude",kind:"number",unit:"m"},{name:"setting",kind:"text"},{name:"record",kind:"text",about:"an automatic station of the network, or one of the Meteocat's long series, checked and homogenised since 1950"}],rows:at.flatMap(e=>e.stations.map(n=>({station:n.code,name:n.name,municipality:n.municipality,altitude:n.altitude,setting:n.setting,record:e.label})))}}})},dO=[hO,iO,cO],pm="7bvh-jvq2",Jg=5e4,Kg=Object.entries(Ye),uO="No representatiu",mO=["Representatiu",""];function gm(t,e){if(!Array.isArray(t))throw new Error("the portal did not answer with rows");if(t.length>=Jg)throw new Error("the answer was cut short at the limit");const n=t;if(n.length===0)throw new Error("the portal has no days of it yet");if(e&&!n.some(a=>a.data_lectura?.slice(5,7)==="12"))throw new Error("the year does not reach December yet");const s=new Map,o=new Set;for(const a of n){const i=a.estat??"";if(i===uO)continue;if(!mO.includes(i))throw new Error(`the network marks days as "${i}", which nobody has decided how to read`);const r=a.data_lectura?.slice(0,10)??"",l=`${a.codi_estacio}/${a.codi_variable}`;if(o.has(`${l}/${r}`))throw new Error(`${l} has ${r} twice`);o.add(`${l}/${r}`);const h=Number(a.valor);Number.isFinite(h)&&s.set(l,[...s.get(l)??[],{date:r,value:h}])}return s}function wm(t,e,n){return Object.fromEntries(ot.map(s=>{const o=`${s.code}.json`,a=Kg.flatMap(([l,h])=>{const c=n.get(`${s.code}/${h.code}`);return c?[[l,_g(c,h)]]:[]}),i=Object.fromEntries(a),r={...t[o]?.years,...a.length?{[e]:i}:{}};return[o,{...s,years:r}]}))}const fO={name:"weather",directory:"public/data/weather",firstYear:1988,files:ot.map(t=>`${t.code}.json`),about:{measures:"daily minimum and maximum temperature, daily rain, most rain in one hour",network:"Xarxa d'Estacions Meteorològiques Automàtiques (XEMA)",attribution:"Servei Meteorològic de Catalunya (XEMA). Dades obertes de la Generalitat de Catalunya.",dataset:`https://analisi.transparenciacatalunya.cat/d/${pm}`,stations:ot},requestsFor(t){const e=ot.map(s=>`'${s.code}'`).join(","),n=Kg.map(([,s])=>s.code).join(",");return[sp(pm,{select:"codi_estacio,codi_variable,data_lectura,valor,estat",where:`codi_estacio in (${e}) and codi_variable in (${n}) and data_lectura between '${t}-01-01T00:00:00' and '${t}-12-31T23:59:59'`,limit:Jg})]},withYear(t,e,n){return wm(t,e,gm(n[0],!0))},soFar(t,e){const n=gm(e[0],!1),s=[...n.values()].flat().reduce((o,{date:a})=>a>o?a:o,"");return{files:wm({},t,n),through:s}}},pO=t=>{const e=`${ot[0]?.code}.json`,n=Wt(t,"/data/weather/running.json"),s=St(JSON.parse(t(`/data/weather/${e}`)),n,e),o=JSON.parse(t("/data/weather/index.json"));return Gg(s,$l)+Xa(o,n)},gO={name:"weather",apps:{weather:zA},stills:{weather:pO},sources:[fO,ZA],tools:[oO],nodes:dO},Sl=new zf,Lr="header-world",$a={saved(){try{const t=localStorage.getItem(Lr);if(!t)return null;const e=JSON.parse(t);return[e.seed,e.levels,e.roughness,e.share].every(s=>typeof s=="number"&&Number.isFinite(s))?e:null}catch{return null}},remember(t){try{localStorage.setItem(Lr,JSON.stringify(t))}catch{}},forget(){try{localStorage.removeItem(Lr)}catch{}}};function Vg(t,e,n){const s=t.mesh.faces[n*3]??0,o=t.mesh.faces[n*3+1]??0,a=t.mesh.faces[n*3+2]??0;return((e[s]??0)+(e[o]??0)+(e[a]??0))/3}function wO(t,e){return Vg(t,t.mesh.radii,e)}const yO=[24,92,168],bO=[62,176,206],vO=[214,196,138],ym=[190,158,84],Pr=[70,138,66],kO=[74,104,76],$O=[136,128,116],bm=[238,243,247];function nn(t,e,n){const s=Math.min(1,Math.max(0,n));return[t[0]+(e[0]-t[0])*s,t[1]+(e[1]-t[1])*s,t[2]+(e[2]-t[2])*s]}function xO(t){return t>.78?ym:t>.62?nn(Pr,ym,(t-.62)/.16):t>.3?Pr:nn(kO,Pr,(t-.12)*5.5)}const Xg=t=>{const e=new Uint8ClampedArray(t.mesh.faceCount*3),n=t.mesh.radii.reduce((o,a)=>Math.max(o,a),-1/0),s=Math.max(1e-6,n-t.seaRadius);for(let o=0;o<t.mesh.faceCount;o+=1){const a=(wO(t,o)-t.seaRadius)/s,i=Vg(t,t.temperature,o);let r;a<=.002?(r=nn(bO,yO,.55),i<.16&&(r=nn(r,bm,(.16-i)*6))):(r=nn(vO,xO(i),Math.min(1,a*9)),r=nn(r,$O,Math.max(0,a-.55)*2.2),i<.26&&(r=nn(r,bm,(.26-i)*4))),e[o*3]=r[0],e[o*3+1]=r[1],e[o*3+2]=r[2]}return{...t,faceColour:e}};function Zg(t,e){const n=new Float32Array(t.length*3),s=new Float32Array(t.length),o=new Float32Array(t.length);t.forEach((i,r)=>{n[r*3]=i.direction[0],n[r*3+1]=i.direction[1],n[r*3+2]=i.direction[2],s[r]=i.radius,o[r]=i.surface});const a=new Uint32Array(e.length*3);return e.forEach(([i,r,l],h)=>{a[h*3]=i,a[h*3+1]=r,a[h*3+2]=l}),{directions:n,radii:s,surface:o,faces:a,faceCount:e.length,vertexCount:t.length}}const SO=(t,e)=>(t+e)/2;function TO(t,e,n=SO){const s=Array.from({length:t.vertexCount},(r,l)=>({direction:[t.directions[l*3]??0,t.directions[l*3+1]??0,t.directions[l*3+2]??0],radius:t.radii[l]??1,surface:t.surface[l]??0})),o=new Map,a=(r,l)=>{const h=r<l?`${r}:${l}`:`${l}:${r}`,c=o.get(h);if(c!==void 0)return c;const u=s[r],d=s[l],[m,f,p]=u.direction,[g,w,b]=d.direction,v=Math.hypot(m*u.radius-g*d.radius,f*u.radius-w*d.radius,p*u.radius-b*d.radius),[k,x,S]=[(m+g)/2,(f+w)/2,(p+b)/2],$=Math.hypot(k,x,S)||1,M=n(u.surface,d.surface);s.push({direction:[k/$,x/$,S/$],radius:(u.radius+d.radius)/2+e(v),surface:M});const I=s.length-1;return o.set(h,I),I},i=[];for(let r=0;r<t.faceCount;r+=1){const l=t.faces[r*3],h=t.faces[r*3+1],c=t.faces[r*3+2],u=a(l,h),d=a(h,c),m=a(c,l);i.push([l,u,m],[h,d,u],[c,m,d],[u,d,m])}return Zg(s,i)}function MO(t,e){return{...t,mesh:e,temperature:new Float32Array(e.vertexCount),faceColour:new Uint8ClampedArray(e.faceCount*3)}}const Qg=(t=4,e=.28,n=.2)=>s=>{const o=Xs(s.seed);let a=s.mesh;const i=Float32Array.from(a.surface,()=>o());a={...a,surface:i};for(let r=0;r<t;r+=1)a=TO(a,l=>l*e*(o()-.5),(l,h)=>{const c=.5+(o()-.5)*(l-h)*n;return Math.min(1,Math.max(0,l*(1-c)+h*c))});return MO(s,a)},ew=(t=.55)=>e=>{const n=Float32Array.from(e.mesh.radii).sort(),s=Math.min(n.length-1,Math.floor(n.length*t)),o=n[s]??1,a=Float32Array.from(e.mesh.radii,i=>Math.max(i,o));return{...e,mesh:{...e.mesh,radii:a},seaRadius:o}};function AO(t,e){return Math.abs(t.mesh.directions[e*3+1]??0)}const tw=({equator:t=1,pole:e=.05,peak:n=0}={})=>s=>{const o=new Float32Array(s.mesh.vertexCount),a=s.mesh.radii,i=a.reduce((h,c)=>Math.min(h,c),1/0),l=a.reduce((h,c)=>Math.max(h,c),-1/0)-i||1;for(let h=0;h<s.mesh.vertexCount;h+=1){const c=((a[h]??1)-i)/l,u=AO(s,h)**2.2;o[h]=t+(e-t)*u+(n-t)*c}return{...s,temperature:o}},Ge=(1+Math.sqrt(5))/2,OO=[[-1,Ge,0],[1,Ge,0],[-1,-Ge,0],[1,-Ge,0],[0,-1,Ge],[0,1,Ge],[0,-1,-Ge],[0,1,-Ge],[Ge,0,-1],[Ge,0,1],[-Ge,0,-1],[-Ge,0,1]],EO=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];function IO(){const t=OO.map(([e,n,s])=>{const o=Math.hypot(e,n,s);return{direction:[e/o,n/o,s/o],radius:1,surface:0}});return Zg(t,EO.map(e=>[...e]))}function CO(t){const e=IO();return{seed:t,mesh:e,temperature:new Float32Array(e.vertexCount),faceColour:new Uint8ClampedArray(e.faceCount*3),seaRadius:0}}const NO=[Qg(),ew(),tw(),Xg];function jO(t,e=NO){return e.reduce((n,s)=>s(n),CO(t))}function nw(t){return jO(t.seed,[Qg(t.levels,t.roughness),ew(t.share),tw(),Xg])}const vm=.3,LO=[-.5,.45,.74],PO=1.02;class yh{size;pixels;depth;view=new Float32Array(0);screen=new Float32Array(0);constructor(e,n=new Uint8ClampedArray(e*e*4)){if(n.length!==e*e*4)throw new Error(`SphereRaster: ${e}×${e} needs ${e*e*4} bytes, not ${n.length}`);this.size=e,this.pixels=n,this.depth=new Float32Array(e*e)}paint(e,n){const{size:s,pixels:o,depth:a}=this;o.fill(0),a.fill(-1/0);const[i,r,l]=BO(n.light??LO),h=n.tilt??-.38,c=Math.cos(h),u=Math.sin(h),d=Math.cos(n.rotation),m=Math.sin(n.rotation),{directions:f,radii:p,faces:g,faceCount:w,vertexCount:b}=e.mesh;let v=1;for(let $=0;$<b;$+=1){const M=p[$]??1;M>v&&(v=M)}const k=s/(2*v*PO);this.view.length<b*3&&(this.view=new Float32Array(b*3),this.screen=new Float32Array(b*3));const x=this.view,S=this.screen;for(let $=0;$<b;$+=1){const M=p[$]??1,I=(f[$*3]??0)*M,C=(f[$*3+1]??0)*M,N=(f[$*3+2]??0)*M,j=I*d-N*m,F=I*m+N*d,G=C*c+F*u,T=-C*u+F*c;x[$*3]=j,x[$*3+1]=G,x[$*3+2]=T,S[$*3]=s/2+j*k,S[$*3+1]=s/2-G*k,S[$*3+2]=T}for(let $=0;$<w;$+=1){const M=g[$*3]??0,I=g[$*3+1]??0,C=g[$*3+2]??0,N=S[M*3],j=S[M*3+1],F=S[M*3+2],G=S[I*3],T=S[I*3+1],B=S[I*3+2],q=S[C*3],H=S[C*3+1],D=S[C*3+2],Z=(G-N)*(H-j)-(T-j)*(q-N);if(Z>=0)continue;const ae=x[M*3],z=x[M*3+1],W=x[M*3+2],se=x[I*3]-ae,E=x[I*3+1]-z,P=x[I*3+2]-W,_=x[C*3]-ae,le=x[C*3+1]-z,J=x[C*3+2]-W,ne=E*J-P*le,re=P*_-se*J,ce=se*le-E*_,Oe=Math.hypot(ne,re,ce)||1,pn=ne/Oe*i+re/Oe*r+ce/Oe*l,Ht=vm+(1-vm)*Math.max(0,pn),hi=(e.faceColour[$*3]??0)*Ht,ci=(e.faceColour[$*3+1]??0)*Ht,no=(e.faceColour[$*3+2]??0)*Ht,so=Math.max(0,Math.floor(Math.min(N,G,q))),oo=Math.min(s-1,Math.ceil(Math.max(N,G,q))),ao=Math.max(0,Math.floor(Math.min(j,T,H))),io=Math.min(s-1,Math.ceil(Math.max(j,T,H)));for(let Tt=ao;Tt<=io;Tt+=1)for(let qt=so;qt<=oo;qt+=1){const gn=qt+.5,Xn=Tt+.5,ro=(G-N)*(Xn-j)-(T-j)*(gn-N),wn=(q-G)*(Xn-T)-(H-T)*(gn-G),yn=(N-q)*(Xn-H)-(j-H)*(gn-q);if(ro>0||wn>0||yn>0)continue;const zt=wn/Z,Zn=yn/Z,R=F*zt+B*Zn+D*(1-zt-Zn),Y=Tt*s+qt;R<=a[Y]||(a[Y]=R,o[Y*4]=hi,o[Y*4+1]=ci,o[Y*4+2]=no,o[Y*4+3]=255)}}return o}}function BO([t,e,n]){const s=Math.hypot(t,e,n)||1;return[t/s,e/s,n/s]}const FO=.2,RO=.36,DO=[{upTo:20,dark:4,bright:12},{upTo:70,dark:6,bright:14},{upTo:160,dark:2,bright:10},{upTo:198,dark:3,bright:11},{upTo:275,dark:1,bright:9},{upTo:330,dark:5,bright:13},{upTo:360,dark:4,bright:12}];function WO(t,e,n){const s=Math.max(t,e,n),o=Math.min(t,e,n),a=(s+o)/2/255;if((s===0?0:(s-o)/s)<FO)return a<.08?0:a<.5?8:a<.8?7:15;const r=s-o;let l;s===t?l=(e-n)/r*60:s===e?l=(2+(n-t)/r)*60:l=(4+(t-e)/r)*60,l<0&&(l+=360);const h=DO.find(({upTo:c})=>l<c)??{dark:4,bright:12};return a<.08?0:a>=RO?h.bright:h.dark}function HO(t,e){const n=(o,a)=>{const i=(a*e+o)*4;return(t[i+3]??0)===0?-1:WO(t[i]??0,t[i+1]??0,t[i+2]??0)},s=[];for(let o=0;o<e/2;o+=1){const a=[];for(let i=0;i<e;i+=1)a.push({top:n(i,o*2),bottom:n(i,o*2+1)});s.push(a)}return s}const bs=["#000000","#0000aa","#00aa00","#00aaaa","#aa0000","#aa00aa","#aa5500","#aaaaaa","#555555","#5555ff","#55ff55","#55ffff","#ff5555","#ff55ff","#ffff55","#ffffff"];function qO(t){const e=({top:n,bottom:s})=>n<0&&s<0?"<span> </span>":n<0?`<span style="color:${bs[s]}">▄</span>`:s<0?`<span style="color:${bs[n]}">▀</span>`:n===s?`<span style="color:${bs[n]}">█</span>`:`<span style="color:${bs[n]};background:${bs[s]}">▀</span>`;return t.map(n=>n.map(e).join("")).join(`
`)}const Tl={levels:4,roughness:.28,share:.55},vs=32;let Br=null,km=null,Fr=null;function $m(t,e){const n=document.querySelector('link[rel="icon"]');if(!n)return;Br??=Object.assign(document.createElement("canvas"),{width:vs,height:vs});const s=Br.getContext("2d");s&&(Fr??=s.createImageData(vs,vs),km??=new yh(vs,Fr.data),km.paint(t,{rotation:e}),s.putImageData(Fr,0,0),n.type="image/png",n.href=Br.toDataURL("image/png"))}const zO=90,GO=1e3/12,_O=400,Rr=new WeakMap;function UO(t){const e=(t.textContent??"").split(`
`);return{columns:Math.max(...e.map(n=>n.length)),rows:e.length}}function Ml(t,e){Rr.get(t)?.();const n=e??{...Tl,seed:Math.floor(Math.random()*16777215)},{columns:s,rows:o}=UO(t),a=Math.min(s,o*2),i=nw(n),r=new yh(a);t.dataset.seed=String(n.seed),t.title=`World ${n.seed}, ${i.mesh.faceCount.toLocaleString("en")} triangles`;const l=g=>{t.innerHTML=qO(HO(r.paint(i,{rotation:g}),a)),t.classList.add("grown")};if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return l(.6),$m(i,.6),Rr.set(t,()=>{}),()=>{};let h=0,c=-1/0,u=-1/0;const d=performance.now(),m=Js(t),f=g=>{const w=(g-d)/1e3/zO*Math.PI*2;m.onScreen()&&g-c>=GO&&(l(w),c=g),g-u>_O&&($m(i,w),u=g),h=requestAnimationFrame(f)};h=requestAnimationFrame(f);const p=()=>{cancelAnimationFrame(h),m.stop()};return Rr.set(t,p),p}function YO(){const t=document.querySelector(".planet");return t?Ml(t,$a.saved()??void 0):()=>{}}const Nn=360,JO=60,KO=1.4,xm=Math.PI*2/JO,Sm=Math.PI*4;function VO(t){const e=y("canvas",{class:"world",width:Nn,height:Nn}),n=e.getContext("2d");if(!n)return()=>{};const s={...Tl,seed:Math.floor(Math.random()*16777215)},o=n.createImageData(Nn,Nn),a=new yh(Nn,o.data),i=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let r,l=.6,h=-.38,c=!i,u=null,d=0,m=performance.now();const f=y("p",{class:"hint"}),p=document.querySelector(".planet"),g=(20*4**Tl.levels).toLocaleString("en"),w=()=>{r=nw(s);const j=$a.saved();f.textContent=`World ${s.seed}: ${r.mesh.faceCount.toLocaleString("en")} triangles. `+(j?`The header is keeping world ${j.seed}, ${(20*4**j.levels).toLocaleString("en")} triangles.`:`The header grows a new one every visit, ${g} triangles each.`),v.hidden=!j,k()},b=y("button",{type:"button",onclick:()=>{$a.remember({...s}),p&&Ml(p,{...s}),w()}},"Put it in the header"),v=y("button",{type:"button",hidden:!0,onclick:()=>{$a.forget(),p&&Ml(p),w()}},"Let the header grow its own"),k=()=>{a.paint(r,{rotation:l,tilt:h}),n.putImageData(o,0,0)};let x=0;const S=Js(e),$=j=>{const F=Math.min(.1,(j-m)/1e3);if(!u&&S.onScreen()){if(d!==0){d*=Math.exp(-F/KO);const G=c?xm:0;(Math.abs(d)<=G||Math.abs(d)<.01)&&(d=0)}d!==0?(l-=d*F,k()):c&&(l+=xm*F,k()),Sl.send({byRadians:d*F,tiltedBy:0,seconds:F})}m=j,x=requestAnimationFrame($)};e.addEventListener("pointerdown",j=>{u={x:j.clientX,y:j.clientY,at:j.timeStamp},d=0,e.setPointerCapture(j.pointerId)}),e.addEventListener("pointermove",j=>{if(!u)return;const F=e.clientWidth||Nn,G=(j.clientX-u.x)/F*Math.PI;l-=G;const T=h;h=Math.max(-1.2,Math.min(1.2,h-(j.clientY-u.y)/F*Math.PI)),Sl.send({byRadians:G,tiltedBy:h-T,seconds:0});const B=Math.max(.004,(j.timeStamp-u.at)/1e3);d=Math.max(-Sm,Math.min(Sm,d*.4+G/B*.6)),u={x:j.clientX,y:j.clientY,at:j.timeStamp},k()}),e.addEventListener("pointerup",j=>{u&&j.timeStamp-u.at>120&&(d=0),u=null,m=performance.now()}),e.addEventListener("pointercancel",()=>{u=null,d=0});const M=y("input",{type:"number",min:0,value:s.seed,onchange:()=>{s.seed=Math.max(0,Math.floor(Number(M.value)||0)),w()}}),I=y("button",{type:"button",onclick:()=>{s.seed=Math.floor(Math.random()*16777215),M.value=String(s.seed),w()}},"Another world"),C=y("button",{type:"button",onclick:()=>{c=!c,C.textContent=c?"Hold still":"Turn"}},c?"Hold still":"Turn"),N=(j,F,G,T,B,q)=>{const H=y("output",{},q(s[j])),D=y("input",{type:"range",min:G,max:T,step:B,value:s[j],onchange:()=>{s[j]=Number(D.value),H.textContent=q(s[j]),w()},oninput:()=>{H.textContent=q(Number(D.value))}});return y("label",{},`${F}: `,H,D)};return t.append(e,y("div",{class:"row"},y("span",{},"Seed "),M,I,C,b,v),y("div",{class:"dials"},N("levels","Detail",2,6,1,j=>`${j} splits`),N("roughness","Roughness",.02,1,.01,j=>j.toFixed(2)),N("share","Sea",0,.98,.01,j=>`${Math.round(j*100)}%`)),f),w(),x=requestAnimationFrame($),()=>{cancelAnimationFrame(x),S.stop()}}const XO={name:"world",apps:{worlds:VO},install:()=>YO()},ZO=/^- \[(.+)\]\((\S+)\)\s*$/;function QO(t){const e=t.split(`
`);let n="";return e.flatMap((s,o)=>{s.startsWith("## ")&&(n=Bt(s));const a=ZO.exec(s);if(!a)return[];const[,i="",r=""]=a;return[{title:i,url:r,about:n,said:Bt(e[o+1]??"")}]})}const Tm=/\[[^\]]*\]\(([^)\s]+)\)/;function eE(t,e){let n="";return t.split(`
`).flatMap(s=>{s.startsWith("## ")&&(n=Bt(s));const o=s.indexOf(" :: ");if(o<0)return[];const a=s.slice(o+4),i=/\*\*(.+?)\*\*/.exec(a)?.[1]??"",r=Tm.exec(i)?.[1]??Tm.exec(a)?.[1];return[{date:s.slice(0,o).trim(),title:Bt(i),...r!==void 0&&{url:r.startsWith("/")?`${e}${r}`:r},about:n,said:Bt(a).replace(/ -- /g," — ")}]})}const Mm=["essays","talks","both"],Am="/essays/",Om="/talks/",Em=(t,e)=>`${t} ${e}${t===1?"":"s"}`,Im=(t,e)=>e.every(n=>new RegExp(`(^|[^\\p{L}\\p{N}])${n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}`,"iu").test(t)),tE=t=>(t.match(/\d{4}/g)??[]).map(Number),nE=t=>/\]\((https?:[^)\s]+)\)/.exec(t.body.split(`
## `)[0]??"")?.[1];function Cm(t,e){if(e===void 0)return{};const n=typeof e=="number"?e:typeof e=="string"&&/^\s*\d{4}\s*$/.test(e)?Number(e):Number.NaN;return Number.isInteger(n)?{year:n}:{refused:`${t}: ${String(e)} is not a year`}}const sE={name:"writings",description:"The essays and talks this site lists — each with its title, link, the subject it is grouped under and what the page says of it; talks with their date — and where to find the ones it does not list. Nothing on the reader's screen moves.",inputSchema:{type:"object",properties:{kind:{type:"string",enum:Mm,default:"both",description:"essays, talks, or both"},about:{type:"string",description:"words that must all be in its title, what is said of it, or its subject, e.g. tdd, technical debt, ai"},from:{type:"number",description:"the first year, for talks: the essays are not dated here, so asking for years leaves them out"},to:{type:"number",description:"the last year, for talks"}},required:[],additionalProperties:!1},readOnly:!0,shows:!1,answer(t,{site:e,origin:n}){const s=String(t.kind??"both");if(!Mm.includes(s))return{refused:`kind: ${s} is not one of essays, talks or both`};const o=Cm("from",t.from);if("refused"in o)return o;const a=Cm("to",t.to);if("refused"in a)return a;const i=o.year!==void 0||a.year!==void 0;if(i&&s==="essays")return{refused:`${o.year!==void 0?"from":"to"}: the essays are not dated here; years are for talks`};const r=String(t.about??"").toLowerCase().split(/\s+/).filter(Boolean),l=s!=="talks"&&!i?e.at(Am):void 0,h=s!=="essays"?e.at(Om):void 0,c=b=>tE(b).some(v=>v>=(o.year??-1/0)&&v<=(a.year??1/0)),u=l?QO(l.body).filter(b=>Im(`${b.title} ${b.said} ${b.about}`,r)):[],d=h?eE(h.body,n).filter(b=>Im(`${b.title} ${b.said} ${b.about}`,r)&&c(b.date)):[],m=l&&nE(l),f={...l&&m&&{essays:{said:l.summary,url:m}},...h&&{talks:{said:h.summary,url:`${n}${h.route}`}}},p=[l&&Em(u.length,"essay"),h&&Em(d.length,"talk")].filter(Boolean).join(" and "),g=f.essays?` ${f.essays.said.replace(/\.$/,"")}: ${f.essays.url}`:f.talks?` The rest are told on ${f.talks.url}`:"",w=l&&!h?Am:h&&!l?Om:void 0;return{summary:`${p}${r.length>0?` about "${r.join(" ")}"`:""}.${g}`,data:{essays:u,talks:d,more:f},...w!==void 0&&{route:w}}}},oE={name:"writings",tools:[sE]},It=[XO,TA,cA(Sl),fA,Zv,r$,Pv,gO,Kv,JS,X2,ET,tS,EA,Z0,$S,Kk,d$,q2,Ok,yk,oS,M0,jT,CM,BM,YM,eA,aA,oE,TS,L2,dM,sS,hT],Nm="flags",jm="flags-chosen",Lm="flags-drawn";function Dr(t){try{return localStorage.getItem(t)??""}catch{return""}}function Wr(t,e){try{e?localStorage.setItem(t,e):localStorage.removeItem(t)}catch{}}class aE{on;picked;lots;constructor(){this.on=new Set((Dr(Nm)||document.documentElement.dataset.flags||"").split(" ").filter(Boolean)),this.picked=new Set(Dr(jm).split(" ").filter(Boolean));let e={};try{e=JSON.parse(Dr(Lm)||"{}")}catch{}this.lots=e}isOn(e){return this.on.has(e)}chosen(e){return this.picked.has(e)}drawn(e){return this.lots[e]}set(e,n){this.picked.add(e),delete this.lots[e],this.keep(e,n)}draw(e,n){this.lots[e]=n,this.keep(e,n)}keep(e,n){n?this.on.add(e):this.on.delete(e);const s=[...this.on].join(" ");Wr(Nm,s),Wr(jm,[...this.picked].join(" ")),Wr(Lm,Object.keys(this.lots).length?JSON.stringify(this.lots):""),s?document.documentElement.dataset.flags=s:delete document.documentElement.dataset.flags}}function iE(){return[document,navigator].map(e=>e.modelContext).find(e=>typeof e?.registerTool=="function")}function Pm(t,e){const n=[];for(const s of document.querySelectorAll(".app[data-app]")){const o=t[s.dataset.app??""]?.(s,e);o&&n.push(o)}return()=>{for(const s of n)s()}}function rE(t){const e={},n=t.fields.theme;(n==="dark"||n==="light")&&(e["data-page-theme"]=n);const s=t.fields.sky;return s&&(e["data-sky"]=s),e}const lE=["data-page-theme","data-sky"];function hE(t,e){return e==="/"?t==="/":t.startsWith(e)}const sw=7.8,Bm=17,ow=12,cE=8,Hr=28,Fm=44,Ls=8,dE=40,uE=16;function mE(t){const e=new Map;for(const v of t.nodes){const k=v.label.split(`
`),x=Math.max(...k.map(S=>S.length),1);e.set(v.id,{id:v.id,label:v.label,real:!0,rank:-1,along:Math.max(40,x*sw+ow*2),across:k.length*Bm+cE*2,pos:0,preds:[],succs:[]})}for(const v of t.edges)if(!e.has(v.from)||!e.has(v.to))throw new Error(`flow: edge ${v.from} --> ${v.to} names a node that is not there`);const n=fE(t),s={...t,edges:t.edges.map((v,k)=>n.has(k)?{...v,from:v.to,to:v.from}:v)};for(const v of s.edges){const k=e.get(v.from),x=e.get(v.to);k.succs.push(x),x.preds.push(k)}pE(e);const o=gE(e,s),a=wE(e);yE(a);const i=a.length,r=a.map(v=>Math.max(Bm,...v.map(k=>k.real?k.across:0))),l=[];let h=Ls;for(let v=0;v<i;v+=1)l.push(h),h+=(r[v]??0)+Fm;const c=v=>(l[v.rank]??0)+((r[v.rank]??0)-(v.real?v.across:0))/2,u=Math.max(...[...e.values()].map(v=>v.pos+v.along))+Ls,d=h-Fm+Ls,m=t.direction==="LR",f=(v,k)=>m?[k,v]:[v,k],p=[...e.values()].filter(v=>v.real).map(v=>{const[k,x]=f(v.pos,c(v));return{id:v.id,label:v.label,x:k,y:x,width:m?v.across:v.along,height:m?v.along:v.across}}),g=t.edges.map((v,k)=>{const x=o[k]??[],S=x[0],$=x[x.length-1];if(!S||!$)throw new Error("flow: an edge lost its ends");const M=t.edges.some(F=>F.from===v.to&&F.to===v.from),I=Math.min(dE,S.along/3,$.along/3),C=M?n.has(k)?I:-I:0,N=[f(S.pos+S.along/2+C,c(S)+S.across),...x.slice(1,-1).map(F=>f(F.pos+F.along/2,c(F)+(r[F.rank]??0)/2)),f($.pos+$.along/2+C,c($))],j=n.has(k)?N.reverse():N;return v.label===void 0?{from:v.from,to:v.to,points:j}:{from:v.from,to:v.to,label:v.label,points:j}}),[w,b]=f(u,d);return{direction:t.direction,width:w,height:b,nodes:p,edges:g}}function fE(t){const e=new Set,n=new Map,s=o=>{n.set(o,"walking"),t.edges.forEach((a,i)=>{a.from!==o||e.has(i)||(n.get(a.to)==="walking"?e.add(i):n.has(a.to)||s(a.to))}),n.set(o,"done")};for(const o of t.nodes)n.has(o.id)||s(o.id);return e}function pE(t){const e=new Set,n=s=>{if(s.rank>=0)return s.rank;if(e.has(s))throw new Error(`flow: there is a cycle through ${s.id}, and a flow has a direction`);return e.add(s),s.rank=s.preds.length===0?0:Math.max(...s.preds.map(n))+1,e.delete(s),s.rank};for(const s of t.values())n(s)}function gE(t,e){let n=0;return e.edges.map(s=>{const o=t.get(s.from),a=t.get(s.to);if(!o||!a)return[];const i=[o];let r=o;for(let l=o.rank+1;l<a.rank;l+=1){n+=1;const h={id:`\0${n}`,label:"",real:!1,rank:l,along:Math.max(uE,(s.label?.length??0)*sw+ow),across:0,pos:0,preds:[r],succs:[]};t.set(h.id,h),r.succs.push(h),i.push(h),r=h}return r!==o&&(r.succs.push(a),a.preds.push(r),o.succs.splice(o.succs.indexOf(a),1),a.preds.splice(a.preds.indexOf(o),1)),i.push(a),i})}function wE(t){const e=Math.max(...[...t.values()].map(i=>i.rank))+1,n=Array.from({length:e},()=>[]);for(const i of t.values())n[i.rank]?.push(i);const s=new Map,o=i=>i.forEach((r,l)=>s.set(r,l));n.forEach(o);const a=(i,r)=>r.length===0?s.get(i)??0:r.reduce((l,h)=>l+(s.get(h)??0),0)/r.length;for(let i=0;i<4;i+=1){for(let r=1;r<e;r+=1){const l=n[r]??[];l.sort((h,c)=>a(h,h.preds)-a(c,c.preds)),o(l)}for(let r=e-2;r>=0;r-=1){const l=n[r]??[];l.sort((h,c)=>a(h,h.succs)-a(c,c.succs)),o(l)}}return n}function yE(t){const e=i=>i.reduce((r,l)=>r+l.along,0)+Hr*Math.max(0,i.length-1),n=Math.max(...t.map(e));for(const i of t){let r=Ls+(n-e(i))/2;for(const l of i)l.pos=r,r+=l.along+Hr}const s=i=>i.pos+i.along/2,o=(i,r)=>{const l=i.map(u=>{const d=r(u);return d.length===0?s(u):d.reduce((m,f)=>m+s(f),0)/d.length});let h=-1/0;i.forEach((u,d)=>{u.pos=Math.max((l[d]??0)-u.along/2,h),h=u.pos+u.along+Hr});const c=i.reduce((u,d,m)=>u+s(d)-(l[m]??0),0)/Math.max(1,i.length);for(const u of i)u.pos-=c};for(let i=0;i<3;i+=1){for(let r=1;r<t.length;r+=1)o(t[r]??[],l=>l.preds);for(let r=t.length-2;r>=0;r-=1)o(t[r]??[],l=>l.succs)}const a=Math.min(...t.flat().map(i=>i.pos));for(const i of t.flat())i.pos+=Ls-a}const Al=/(\w[\w.-]*)(?:\[([^\]]*)\])?/,bE=new RegExp(`^${Al.source}\\s*-->(?:\\|([^|]*)\\|)?\\s*${Al.source}$`),vE=new RegExp(`^${Al.source}$`),kE=/^(?:flow\s+)?(TD|LR)$/i;function $E(t){const e=new Map,n=[];let s="TD";const o=(r,l)=>{r&&(e.has(r)||e.set(r,r),l!==void 0&&e.set(r,l.replace(/\\n/g,`
`)))},a=t.split(`
`);let i=!0;return a.forEach((r,l)=>{const h=r.trim();if(h===""||h.startsWith("%"))return;if(i){i=!1;const d=kE.exec(h);if(d){s=d[1]?.toUpperCase()==="LR"?"LR":"TD";return}}const c=bE.exec(h);if(c){const[,d,m,f,p,g]=c;o(d,m),o(p,g),n.push(f===void 0?{from:d??"",to:p??""}:{from:d??"",to:p??"",label:f});return}const u=vE.exec(h);if(u){o(u[1],u[2]);return}throw new Error(`flow: cannot read line ${l+1}: "${h}"`)}),{direction:s,nodes:[...e].map(([r,l])=>({id:r,label:l})),edges:n}}const xE=20,Rm=17;function SE(t){let e=5381;for(let n=0;n<t.length;n+=1)e=(e*33^t.charCodeAt(n))>>>0;return e.toString(36)}const ke=t=>String(Math.round(t*10)/10);function TE(t,e){const[n,...s]=t.points;if(!n)return"";let o=`M${ke(n[0])},${ke(n[1])}`,a=n;for(const i of s){const[r,l]=a,[h,c]=i,u=e?[(r+h)/2,l]:[r,(l+c)/2],d=e?[(r+h)/2,c]:[h,(l+c)/2];o+=` C${ke(u[0])},${ke(u[1])} ${ke(d[0])},${ke(d[1])} ${ke(h)},${ke(c)}`,a=i}return o}function ME(t){const{points:e}=t,n=e[Math.floor((e.length-1)/2)]??[0,0],s=e[Math.ceil((e.length-1)/2)]??n;return[(n[0]+s[0])/2,(n[1]+s[1])/2]}function AE(t){const e=mE($E(t)),n=e.direction==="LR",s=`arrow-${SE(t)}`,o=e.edges.map(l=>{const h=`<path class="edge" d="${TE(l,n)}" marker-end="url(#${s})"/>`;if(l.label===void 0)return h;const[c,u]=ME(l);return`${h}<text class="edge-label" x="${ke(c)}" y="${ke(u)}" text-anchor="middle" dominant-baseline="middle">${A(l.label)}</text>`}).join(""),a=e.nodes.map(l=>{const h=l.x+l.width/2,c=l.label.split(`
`),u=l.y+(l.height-c.length*Rm)/2,d=c.map((m,f)=>`<tspan x="${ke(h)}" y="${ke(u+xE-8+f*Rm)}">${A(m)}</tspan>`).join("");return`<g class="node"><rect x="${ke(l.x)}" y="${ke(l.y)}" width="${ke(l.width)}" height="${ke(l.height)}" rx="4"/><text text-anchor="middle" dominant-baseline="middle">${d}</text></g>`}).join(""),i=ke(e.width),r=ke(e.height);return`<figure class="flow"><svg class="flow" viewBox="0 0 ${i} ${r}" width="${i}" height="${r}" style="max-width: 100%; height: auto" role="img"><defs><marker id="${s}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z"/></marker></defs>${o}${a}</svg></figure>`}const ks={">=":"≥","<=":"≤","!=":"≠","->":"→","...":"…","*":"·",star:"∗","-":"−","'":"′",cdot:"·",inf:"∞",alpha:"α",beta:"β",gamma:"γ",delta:"δ",epsilon:"ε",lambda:"λ",mu:"μ",pi:"π",sigma:"σ",tau:"τ",phi:"φ",omega:"ω",Delta:"Δ",Sigma:"Σ"},Dm={sum:"∑",prod:"∏",int:"∫"},OE=new Set(["max","min","lim","log","ln","sin","cos","exp","arg"]);function EE(t){const e=[],n=/\s+|\.\.\.|>=|<=|!=|->|\d+(?:\.\d+)?|[A-Za-z]+|[{}]|[_^]|./g;for(const[s]of t.matchAll(n))/^\s+$/.test(s)||(s==="{"||s==="}"?e.push({kind:"brace",text:s}):s==="_"||s==="^"?e.push({kind:"script",text:s}):/^\d/.test(s)?e.push({kind:"number",text:s}):/^[A-Za-z]/.test(s)?e.push({kind:"name",text:s}):e.push({kind:"sign",text:s}));return e}function IE(t){return t.split(`
`).map(e=>e.trim()).filter(Boolean).map(e=>`<math display="block"><mrow>${new CE(EE(e)).expression()}</mrow></math>`).join("")}class CE{constructor(e){this.tokens=e}tokens;at=0;limits=!1;expression(){let e="";for(;this.at<this.tokens.length&&this.peek()?.text!=="}"&&this.peek()?.text!==")";)e+=this.item();return e}item(){let e=this.atom();const n=this.limits;this.limits=!1;let s=null,o=null;for(;this.peek()?.kind==="script";){const i=this.next().text,r=`<mrow>${this.group()}</mrow>`;i==="_"?s=r:o=r}const a=s&&o?n?"munderover":"msubsup":s?n?"munder":"msub":n?"mover":"msup";return!s&&!o?e:`<${a}>${e}${s??""}${o??""}</${a}>`}atom(){const e=this.next();if(e.kind==="brace"&&e.text==="{"){const n=this.expression();return this.expect("}"),`<mrow>${n}</mrow>`}if(e.text==="("){const n=this.expression();return this.peek()?.text===")"&&(this.at+=1),`<mrow><mo>(</mo>${n}<mo>)</mo></mrow>`}return e.kind==="number"?`<mn>${e.text}</mn>`:e.kind==="name"?e.text==="frac"?`<mfrac><mrow>${this.group()}</mrow><mrow>${this.group()}</mrow></mfrac>`:e.text==="sqrt"?`<msqrt>${this.group()}</msqrt>`:e.text==="text"?`<mtext>${A(this.phrase())}</mtext>`:e.text in Dm?(this.limits=!0,`<mo>${Dm[e.text]}</mo>`):OE.has(e.text)?`<mo>${e.text}</mo>`:e.text in ks?/^[α-ωΑ-Ω]$/.test(ks[e.text])?`<mi>${ks[e.text]}</mi>`:`<mo>${ks[e.text]}</mo>`:`<mi>${A(e.text)}</mi>`:`<mo>${A(ks[e.text]??e.text)}</mo>`}group(){if(this.peek()?.text==="{"){this.next();const e=this.expression();return this.expect("}"),e}return this.atom()}phrase(){this.expect("{");const e=[];for(;this.at<this.tokens.length&&this.peek()?.text!=="}";)e.push(this.next().text);return this.expect("}"),e.join(" ")}peek(){return this.tokens[this.at]}next(){const e=this.tokens[this.at];if(!e)throw new Error("the formula ends early");return this.at+=1,e}expect(e){if(this.peek()?.text!==e)throw new Error(`expected ${e} in the formula`);this.at+=1}}function NE(t,e){const s=/^https?:/.test(e)?' target="_blank" rel="noopener noreferrer"':"",o=/^\d+$/.test(t)?' class="ref"':"";return`<a href="${A(e)}"${s}${o}>${t}</a>`}const jE=["large","wide","card"];function LE(t,e,n){if(n==="card dark"){const a=e.replace(/(\.[a-z]+)$/,"-dark$1");return`<img src="${A(e)}" alt="${A(t)}" class="card shot-light" loading="lazy"><img src="${A(a)}" alt="${A(t)}" class="card shot-dark" loading="lazy">`}const s=n&&jE.includes(n)?` class="${n}"`:"",o=n==="card"?' loading="lazy"':"";return`<img src="${A(e)}" alt="${A(t)}"${s}${o}>`}const PE=/(`[^`]+`|!\[[^\]]*\]\([^)\s]+(?:\s+"[^"]*")?\)|\[[^[\]]+\]\([^)\s]+\))/g,BE=/^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)$/,FE=/^\[([^[\]]+)\]\(([^)\s]+)\)$/;function aw(t){return t.split(PE).map(e=>{if(e.startsWith("`")&&e.endsWith("`")&&e.length>1)return`<code>${A(e.slice(1,-1))}</code>`;const n=BE.exec(e);if(n)return LE(n[1]??"",n[2]??"",n[3]);const s=FE.exec(e);return s?NE(aw(s[1]??""),s[2]??""):A(e)}).join("")}function RE(t){const e=[];return t.replace(/<code>[\s\S]*?<\/code>/g,s=>`\0${e.push(s)-1}\0`).replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/(^|[^*])\*([^*]+)\*/g,"$1<em>$2</em>").replace(/ {2,}\n/g,"<br>").replace(/\n/g," ").replace(/ -- /g," — ").replace(/\u0000(\d+)\u0000/g,(s,o)=>e[Number(o)]??"")}function it(t){return RE(aw(t))}function DE(t){const e=t.split(`
`).map(m=>m.trim()).filter(Boolean),n=e.find(m=>!m.includes(" :: ")),s=e.filter(m=>m.includes(" :: ")).map(m=>{const f=m.indexOf(" :: ");return{left:m.slice(0,f).trim(),right:m.slice(f+4).trim()}}),o=s.filter(({left:m})=>m.startsWith("=")).map(({left:m,right:f})=>({value:Number(m.slice(1)),name:f})),a=s.filter(({left:m})=>!m.startsWith("=")).map(({left:m,right:f})=>{const[p="",g]=f.split("|").map(b=>b.trim()),w=Number(p.replace(/!$/,"").trim());return{label:m,value:w,shown:g??String(w),marked:p.endsWith("!")}}),i=Math.max(0,...a.map(({value:m})=>m),...o.map(({value:m})=>m))||1,r=m=>(Math.max(0,m)/i).toFixed(3),l=o[0],h=a.map(({label:m,value:f,shown:p,marked:g})=>`<tr${g?' class="marked"':""}><th scope="row">${it(m)}</th><td><span class="bar" style="--p:${r(f)}"></span><span class="value">${A(p)}</span></td></tr>`).join(""),c=l?` style="--rule:${r(l.value)}"`:"",u=l?` The line is ${A(l.name)}, at ${l.value}.`:"",d=n||l?`<figcaption>${n?it(n)+".":""}${u}</figcaption>`:"";return`<figure class="bars"><table${c}${l?' class="ruled"':""}><tbody>${h}</tbody></table>${d}</figure>`}function iw(t){return t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}const Wm=/^(?:[-*]|\d+\.)\s/;function WE(t,e,n){if(!Wm.test(t[0]??""))return!1;const s=e.slice(n).find(o=>o.trim()!=="");return s!==void 0&&Wm.test(s)}function HE(t){const e=[],n=t.replace(/\r\n?/g,`
`).split(`
`);let s=[],o=!1;return n.forEach((a,i)=>{if(a.startsWith("```")){o=!o,s.push(a),o||(e.push(s),s=[]);return}if(!o&&a.trim()===""){if(WE(s,n,i+1))return;s.length&&e.push(s),s=[];return}s.push(a)}),s.length&&e.push(s),e}function qE(t){const e=/^(#{1,4})\s+(.*)$/.exec(t[0]??"");if(!e||!t.slice(0,-1).every(a=>/ {2,}$/.test(a)))return null;const s=e[1]?.length??1,o=[e[2]??"",...t.slice(1)].join(`
`);return`<h${s} id="${iw(o)}">${it(o)}</h${s}>`}const rw=/^::([a-z0-9-]+)((?:\s+--[a-z0-9-]+)*)$/;function lw(t,e,n){const s=e.split(/\s+/).filter(Boolean).map(o=>o.slice(2));return`<div class="app" data-app="${t}"${s.length?` data-dials="${s.join(" ")}"`:""}${n===void 0?"":` data-source="${A(n)}"`}></div>`}function zE(t){if(!t[0]?.startsWith("```"))return null;const e=t[0].slice(3).trim(),n=t.slice(1,-1).join(`
`),s=rw.exec(e);return s?lw(s[1]??"",s[2]??"",n):e==="flow"?AE(n):e==="bars"?DE(n):e==="math"?IE(n):e==="slides"||e.startsWith("slides ")?Og(n,e.slice(6).trim()):`<pre><code>${We(n,e)}</code></pre>`}function GE(t,e){const n=[];for(const s of t)e.test(s)?n.push(s.replace(e,"")):n.length&&(n[n.length-1]+=`
${s.trim()}`);return n}function _E(t){const e=t[0]??"",n=/^\d+\.\s/.test(e),s=/^[-*]\s/.test(e);if(!n&&!s)return null;const o=n?/^\d+\.\s+/:/^[-*]\s+/;if(!t.every(r=>o.test(r)||/^\s/.test(r)))return null;const a=n?"ol":"ul",i=GE(t,o).map(r=>`<li>${it(r)}</li>`).join("");return`<${a}>${i}</${a}>`}function UE(t){return t.every(n=>n.includes(" :: "))?`<dl>${t.map(n=>{const s=n.indexOf(" :: ");return[n.slice(0,s),n.slice(s+4)]}).map(([n,s])=>`<dt>${it(n)}</dt><dd>${it(s)}</dd>`).join("")}</dl>`:null}function YE(t){const e=s=>s.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(o=>o.trim());if(t.length<2||!t.every(s=>s.trim().startsWith("|"))||!e(t[1]??"").every(s=>/^:?-+:?$/.test(s)))return null;const n=(s,o)=>`<tr>${e(s).map(a=>`<${o}>${it(a)}</${o}>`).join("")}</tr>`;return`<div class="table"><table><thead>${n(t[0]??"","th")}</thead><tbody>${t.slice(2).map(s=>n(s,"td")).join("")}</tbody></table></div>`}function JE(t){if(!t.every(n=>n.startsWith(">")))return null;const e=t.map(n=>n.replace(/^>\s?/,"")).join(" ");return`<blockquote>${it(e)}</blockquote>`}function KE(t){const e=rw.exec(t[0]??"");return e&&t.length===1?lw(e[1]??"",e[2]??""):null}function VE(t){return t.length===1&&/^-{3,}$/.test(t[0]??"")?"<hr>":null}function XE(t){const e=t.length===1&&/^(\\+)$/.exec(t[0]??"");return e?`<div class="space" style="--n:${e[1]?.length??1}"></div>`:null}function ZE(t){return t.length===1&&/^!\[[^\]]*\]\([^)\s]+(?:\s+"[^"]*")?\)$/.test(t[0]??"")?`<figure>${it(t[0]??"")}</figure>`:null}function QE(t){return`<p>${it(t.join(`
`))}</p>`}const eI=[VE,XE,qE,zE,YE,JE,KE,ZE,UE,_E];function hw(t){return HE(t).map(e=>{for(const n of eI){const s=n(e);if(s!==null)return s}return QE(e)}).join(`
`)}function bh(t){return t==="/"?"~":`~${t.replace(/\/$/,"")}`}function cw(t){return`<ul class="listing">${t.map(n=>`<li><a class="entry" href="${n.route}"><code>${A(n.name)}${n.link?"@":"/"}</code><span class="title">${A(n.title)}</span>`+(n.summary?`<span class="summary">${A(n.summary)}</span>`:"")+"</a></li>").join("")}</ul>`}function dw(t,e){return`<p class="ran"><span class="ps1">${A(t)} $</span> ${A(e)}</p>`}function tI(t,e){const n=t.childrenOf(e.route);return n.length===0?"":`${dw(bh(e.route),"ls")}
${cw(n)}`}function nI(t,e){const n=t.trailTo(e.route).slice(1).map(s=>s.name).join("/");return dw("~",n?`cd ${n} && cat README.md`:"cat README.md")}function sI(t,e){return`${nI(t,e)}
${hw(e.body)}
${tI(t,e)}`}const qr=t=>t.endsWith("/")?t:`${t}/`;function oI(t,e){const n=document.querySelector("main");if(!n)return()=>!1;let s=qr(window.location.pathname);const o=(a,{push:i=!0,keep:r=!1}={})=>{const l=t.at(a);if(!l)return!1;r||(n.innerHTML=sI(t,l)),s=a;const h=rE(l);for(const c of lE){const u=h[c];u?document.documentElement.setAttribute(c,u):document.documentElement.removeAttribute(c)}document.title=l.route==="/"?"David Rodenas":`${l.title} — David Rodenas`;for(const c of document.querySelectorAll("nav .navlink"))hE(a,c.getAttribute("href")??"\0")?c.setAttribute("aria-current","page"):c.removeAttribute("aria-current");return i&&(a===window.location.pathname?window.history.replaceState({route:a},"",a):window.history.pushState({route:a},"",a),r||window.scrollTo({top:0})),window.goatcounter?.count?.({path:a,title:document.title}),e(l,r),!0};return document.addEventListener("click",a=>{if(a.defaultPrevented||a.button!==0||a.metaKey||a.ctrlKey||a.shiftKey||a.altKey)return;const i=a.target?.closest("a[href]");if(!i||i.target||i.dataset.run)return;const r=new URL(i.href,window.location.href);if(r.origin!==window.location.origin)return;const l=qr(r.pathname);!t.at(l)||r.hash&&l===s||(a.preventDefault(),l!==window.location.pathname&&o(l))}),window.addEventListener("popstate",()=>{const a=qr(window.location.pathname);a!==s&&o(a,{push:!1})}),o}function Hm(t,e,n){for(let s=1;s<=Math.min(t.length,e.length)&&t.at(-s)===e.at(-s);s+=1)if(t.at(-s)===`
`)return[t.slice(0,-s),t.slice(-s)+e.slice(0,-s),e.slice(-s)+n];return[t,e,n]}function aI(t,e){let n=0;for(;n<t.length&&n<e.length&&t[n]===e[n];)n+=1;let s=0;for(;s<t.length-n&&s<e.length-n&&t[t.length-1-s]===e[e.length-1-s];)s+=1;let o=t.slice(0,n),a=t.slice(t.length-s),i=t.slice(n,t.length-s),r=e.slice(n,e.length-s);i?r||([o,i,a]=Hm(o,i,a)):[o,r,a]=Hm(o,r,a),n=o.length;const l=[];for(let h=i.length-1;h>=0;h-=1)l.push({text:o+i.slice(0,h)+a,caret:n+h});for(let h=1;h<=r.length;h+=1)l.push({text:o+r.slice(0,h)+a,caret:n+h});return l}const iI=32,rI=14,lI=450,hI=1900,cI=900,dI=160;function uI(t){const e=[],n=t[0]?.text??"";let s=n.length>dI?n:"";for(const o of t){for(const a of aI(s,o.text))e.push({...a,hold:a.text.length<s.length?rI:iI}),s=a.text;s=o.text,o.status?e.push({text:s,hold:lI},{text:s,status:o.status,hold:hI}):e.push({text:s,hold:cI})}return e}function mI(t){return[...t.querySelectorAll(".slide:not(.live)")].map(e=>{const n=e.querySelector("code")?.textContent??"",s=e.querySelector(".slide-status"),o=["red","green","note"].find(a=>s?.classList.contains(a));return s&&o?{text:n,status:{kind:o,text:s.textContent??""}}:{text:n}})}function fI(t){const e=t.dataset.language??"",n=mI(t),s=y("code"),o=y("p",{class:"slide-status",hidden:!0}),a=y("div",{class:"slide live"},y("pre",{},s),o),i=h=>{s.innerHTML=h.caret===void 0?We(h.text,e):`${We(h.text.slice(0,h.caret),e)}<span class="caret"></span>${We(h.text.slice(h.caret),e)}`,o.hidden=!h.status,h.status&&(o.className=`slide-status ${h.status.kind}`,o.textContent=h.status.text)},l=Bg(t,()=>{a.isConnected||t.querySelector(".slides-screen")?.append(a),t.classList.add("playing");const h=uI(n);let c=0;return()=>{const u=h[c++];return u?(i(u),u.hold):null}});return()=>{l(),a.remove(),t.classList.remove("playing")}}function qm(t){const e=[...t.querySelectorAll("figure.slides")].map(fI);return()=>{for(const n of e)n()}}class pI{typed=[];drafts=[];index=0;get lines(){return this.typed}add(e){this.typed.push(e),this.drafts=[...this.typed,""],this.index=this.typed.length}previous(e){return this.moveTo(this.index-1,e)}next(e){return this.moveTo(this.index+1,e)}moveTo(e,n){return this.drafts.length===0&&(this.drafts=[""]),e<0||e>=this.drafts.length?n:(this.drafts[this.index]=n,this.index=e,this.drafts[e]??n)}}function gI(t,e,n,s){if(t==="k"){const o=e.slice(n);return{line:e.slice(0,n),caret:n,killed:o||s}}if(t==="u"){const o=e.slice(0,n);return{line:e.slice(n),caret:0,killed:o||s}}return t==="y"?{line:e.slice(0,n)+s+e.slice(n),caret:n+s.length,killed:s}:null}function uw(t){return t.split(/\s*(?:;|&&)\s*/).map(e=>e.trim().split(/\s+/).filter(Boolean)).filter(e=>e.length>0)}function un(t,e){const s=e.startsWith("~")||e.startsWith("/")?[]:t.split("/").filter(Boolean),o=e.replace(/^~/,"").split("/").filter(Boolean),a=[...s];for(const i of o)i!=="."&&(i===".."?a.pop():a.push(i));return a.length===0?"/":`/${a.join("/")}/`}function wI(t){return t.replace(/(?:^|\/)(?:README\.md|\*)$/,"")||"."}const yI={name:"cat",usage:"cat <file>",description:"print a page, README.md or * for the one here",run({site:t,cwd:e},[n]){if(!n)return{text:"cat: usage: cat <file>",error:!0};const s=un(e,wI(n)),o=t.at(s);return!o||/\.md$/.test(n)!==/README\.md$/.test(n)?{text:`cat: ${n}: no such file`,error:!0}:{html:hw(o.body),at:o.route}}},bI={name:"cd",usage:"cd [dir]",description:"go to a directory (the address follows)",run(t,[e="~"]){const n=un(t.cwd,e),s=t.site.at(n);return s?(t.cwd=s.route,{at:s.route}):{text:`cd: ${e}: no such directory`,error:!0}}},vI={name:"clear",usage:"clear",description:"clear what the shell has printed",run(){return{clear:!0}}},kI={name:"find",usage:"find [path] [word]",description:"every page under a directory; with a word, those it is in the name or title of, then those that say it",run({site:t,cwd:e},n){const[s,o]=n,a=s!==void 0&&(s==="."||s.includes("/")||t.at(un(e,s))!==void 0),i=a?s??".":".",r=(a?o:s)?.toLowerCase(),l=un(e,i);if(!t.at(l))return{text:`find: ${i}: no such directory`,error:!0};const h=g=>t.childrenOf(g).filter(w=>!w.link).flatMap(w=>[w,...h(w.route)]),c=[t.at(l),...h(l)],u=c.filter(g=>!r||g.route.toLowerCase().includes(r)||g.title.toLowerCase().includes(r)),d=r?c.filter(g=>!u.includes(g)&&`${g.summary}
${g.body}`.toLowerCase().includes(r)):[],m=[...u.map(g=>({page:g,said:""})),...d.map(g=>({page:g,said:" — in the text"}))];if(m.length===0)return{text:`find: nothing under ${i}${r?` with "${r}" in it`:""}`};const f=Math.max(...m.map(({page:g})=>g.route.length)),p=g=>" ".repeat(f-g.route.length);return{text:m.map(({page:g,said:w})=>`${g.route}${p(g)}  # ${g.title}${w}`).join(`
`),html:`<pre class="listing">${m.map(({page:g,said:w})=>`<span class="line"><a href="${A(g.route)}">${A(g.route)}</a>${p(g)}<span class="hint">  # ${A(g.title)}${w}</span></span>`).join("")}</pre>`}}},zr=40,$I={name:"grep",usage:"grep <word> [path]",description:"the lines of every page under a directory that say a word",run({site:t,cwd:e},[n,s="."]){if(!n)return{text:"grep: usage: grep <word> [path]",error:!0};const o=un(e,s);if(!t.at(o))return{text:`grep: ${s}: no such directory`,error:!0};const a=n.toLowerCase(),i=t.pages.filter(c=>c.route.startsWith(o)).flatMap(c=>c.body.split(`
`).map((u,d)=>({page:c,number:d+1,line:Bt(u)})).filter(({line:u})=>u.toLowerCase().includes(a)));if(i.length===0)return{text:`grep: no page under ${s} says "${n}"`};const r=i.slice(0,zr),l=i.length>zr?[`… and ${i.length-zr} more. Give grep a directory to look in.`]:[],h=c=>A(c).replace(new RegExp(A(n).replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"ig"),u=>`<mark>${u}</mark>`);return{text:[...r.map(({page:c,number:u,line:d})=>`${c.route}:${u}: ${d}`),...l].join(`
`),html:`<pre class="listing wrap">${[...r.map(({page:c,number:u,line:d})=>`<span class="line"><a href="${A(c.route)}">${A(c.route)}</a>:${u}: <span class="hint">${h(d)}</span></span>`),...l.map(c=>`<span class="line">${A(c)}</span>`)].join("")}</pre>`}}},xI={name:"help",usage:"help [command]",description:"this",run({commands:t},[e]){if(e){const i=t.find(r=>r.name===e);return i?{text:`${i.usage}
  ${i.description}`}:{text:`help: ${e}: no such command`,error:!0}}const n=Math.max(...t.map(i=>i.usage.length)),s=t.map(i=>`${i.usage.padEnd(n)}  ${i.description}`),o="Tab completes, ⇧Tab leaves; → takes the grey suggestion. ↑↓ recall. ^K kills to the end of the line, ^U back to the start, ^Y puts it back.",a=t.map(i=>`<dt><a href="#" data-run="help ${i.name}">${A(i.usage)}</a></dt><dd>${A(i.description)}</dd>`).join("");return{text:["Commands:",...s,"",o].join(`
`),html:`<p>Commands:</p><dl class="help">${a}</dl><p>${A(o)}</p>`}}};function SI(t){const e=t.filter(s=>s.startsWith("-")).flatMap(s=>s.slice(1).split("")),n=t.find(s=>!s.startsWith("-"))??".";return{flags:e,path:n}}function TI(t,e,n,s){const o=s==="."?"":`${s.replace(/\/$/,"")}/`;return[...e?[{mode:"dr-x",name:"..",title:e.title,summary:e.summary,href:e.route,run:`cd ${o}..`}]:[],{mode:"--r-",name:"README.md",title:t.title,summary:t.summary,href:t.route,run:`cat ${o}README.md`},...n.map(a=>a.link?{mode:"lr-x",name:`${a.name}@`,title:`-> ${a.route}  ${a.title}`,summary:a.summary,href:a.route}:{mode:"dr-x",name:`${a.name}/`,title:a.title,summary:a.summary,href:a.route})]}function zm(t){const e=t.run?` data-run="${A(t.run)}"`:"";return`<a href="${A(t.href)}"${e}>${A(t.name)}</a>`}function MI(t,e){const n=Math.max(...t.map(r=>r.name.length)),s=r=>" ".repeat(n-r.length),o=r=>e?`${r.mode}  ${r.name}${s(r.name)}  ${r.title}${r.summary?` — ${r.summary}`:""}`:`${r.name}${s(r.name)}  # ${r.title}`,a=r=>e?`<span class="line">${r.mode}  ${zm(r)}${s(r.name)}  ${A(r.title)}${r.summary?`<span class="hint"> — ${A(r.summary)}</span>`:""}</span>`:`<span class="line">${zm(r)}${s(r.name)}<span class="hint">  # ${A(r.title)}</span></span>`,i=e?[`total ${t.length}`]:[];return{text:[...i,...t.map(o)].join(`
`),html:`<pre class="listing">${[...i.map(r=>`<span class="line">${r}</span>`),...t.map(a)].join("")}</pre>`}}const AI={name:"ls",usage:"ls [-lnrt] [path]",description:"what a directory holds, in the site's own order; -l says more, -n sorts by name, -r reverses, -t as the table at the end of a page",run({site:t,cwd:e},n){const{flags:s,path:o}=SI(n),a=s.find(c=>!["l","n","r","t"].includes(c));if(a)return{text:`ls: -${a}: no such option. Try ls -l, -n by name, -r reversed, -t as a table`,error:!0};const i=un(e,o),r=t.at(i);if(!r)return{text:`ls: ${o}: no such directory`,error:!0};const l=r.parent===null?void 0:t.at(r.parent),h=[...t.childrenOf(i)];if(s.includes("n")&&h.sort((c,u)=>c.name.localeCompare(u.name)),s.includes("r")&&h.reverse(),s.includes("t")){const c=Math.max(0,...h.map(d=>d.name.length+1)),u=d=>`${d.name}${d.link?"@":"/"}`.padEnd(c);return{text:h.map(d=>`${u(d)}  ${d.title}${d.summary?` — ${d.summary}`:""}`).join(`
`),html:cw(h)}}return MI(TI(r,l,h,o),s.includes("l"))}},OI={name:"pwd",usage:"pwd",description:"print where you are",run({cwd:t}){return{text:bh(t)}}},mw=[AI,bI,yI,kI,$I,OI,xI,vI];class EI{context;constructor(e,n,s=mw){this.context={site:e,cwd:n,commands:s}}get prompt(){return`${bh(this.context.cwd)} $`}moveTo(e){return this.context.site.at(e)?(this.context.cwd=e,!0):!1}run(e){const n=[];for(const[s="",...o]of uw(e)){const a=this.context.commands.find(r=>r.name===s),i=a?a.run(this.context,o):{text:`${s}: command not found. Try help`,error:!0};if(n.push(i),i.error)break}return n}complete(e){const n=e.split(/\s+/),s=n.pop()??"",o=n.length===0?"":`${n.join(" ")} `;return(n.length===0?this.commandNames():this.pathNames(s)).filter(i=>i.startsWith(s)).map(i=>o+i)}commandNames(){return this.context.commands.map(e=>e.name).sort()}pathNames(e){const n=e.lastIndexOf("/"),s=n<0?".":e.slice(0,n+1),o=un(this.context.cwd,s);if(!this.context.site.at(o))return[];const a=n<0?"":s;return["README.md",...this.context.site.childrenOf(o).map(r=>`${r.name}/`)].map(r=>a+r)}}function II(t,e,n){if(t==="")return"help";const o=[...[...e].reverse(),...n].find(a=>a.startsWith(t)&&a!==t);return o?o.slice(t.length):""}function CI(t){if(t.length===0)return null;const e=[];let n="";for(const s of t)s==="Enter"?(e.push(n),n=""):s==="Backspace"?n=n.slice(0,-1):n+=s;return{finished:e,unfinished:n}}const Gr="shell-pending",Gm={carry(t){try{t&&sessionStorage.setItem(Gr,t)}catch{}},take(){try{const t=sessionStorage.getItem(Gr)??"";return sessionStorage.removeItem(Gr),t}catch{return""}}};function NI(){window.__stopTyped?.();const t=window.__typed??[];return window.__typed=[],CI(t)}function jI(t,e,n={}){const s=document.querySelector(".terminal"),o=document.querySelector(".screen"),a=s?.querySelector("form.prompt"),i=a?.querySelector("input"),r=a?.querySelector(".line"),l=a?.querySelector(".suggest"),h=a?.querySelector(".ps1"),c=document.querySelector(".ran.end"),u=c?.querySelector(".ps1"),d=c?.querySelector(".line"),m=c?.querySelector(".typed");if(!s||!o||!a||!i||!r||!l||!h||!c||!u||!d||!m)return null;const f=()=>{h.textContent=p.prompt,u.textContent=p.prompt},p=new EI(t,e,n.commands),g=new pI;let w=null;const b=T=>{o.append(T)},v=()=>{w?.remove(),w=null},k=()=>{const T=i.selectionStart??i.value.length;r.style.setProperty("--caret",String(T)),r.style.setProperty("--typed",String(i.value.length)),m.textContent=i.value,d.style.setProperty("--caret",String(T)),l.textContent=T===i.value.length?II(i.value,g.lines,p.complete(i.value)):""},x=(T,B=T.length)=>{i.value=T,i.setSelectionRange(B,B),k()},S=T=>{if(T.clear&&(o.replaceChildren(),n.clearPage?.()),T.html){const B=y("div",{class:T.text?"listing-out":"cat"});B.innerHTML=T.html,b(B)}else T.text&&b(y("pre",{class:T.error?"error":""},T.text))},$=T=>{v();const B=[],q=y("p",{class:"echo"},y("span",{class:"ps1"},p.prompt),` ${T}`);b(q);let H=!1;const D=uw(T).map(Z=>Z.join(" "));for(let Z=0;Z<D.length;Z+=1){n.heard?.((D[Z]??"").split(" ")[0]??"");const[ae]=p.run(D[Z]??"");if(ae){if(B.push(ae),S(ae),ae.html&&!ae.text&&(H=!0),ae.at&&!n.moveTo?.(ae.at))return Gm.carry(D.slice(Z+1).join(" && ")),window.location.assign(ae.at),B;if(ae.error)break}}return f(),k(),H?q.scrollIntoView({block:"start"}):window.scrollTo({top:document.documentElement.scrollHeight}),B},M=()=>{if(v(),i.value.trim()===""){x("help");return}const T=p.complete(i.value);T.length===1?x(T[0]??i.value):T.length>1&&(w=y("p",{class:"hint"},T.map(B=>B.split(" ").pop()).join("  ")),a.insertAdjacentElement("afterend",w),window.scrollTo({top:document.documentElement.scrollHeight}))};a.addEventListener("submit",T=>{T.preventDefault();const B=i.value.trim();x(""),B&&(g.add(B),$(B))});let I="",C=!1;i.addEventListener("keydown",T=>{if(C=!1,T.key==="Tab"&&!T.shiftKey)T.preventDefault(),M();else if(T.key==="ArrowUp")T.preventDefault(),x(g.previous(i.value));else if(T.key==="ArrowDown")T.preventDefault(),x(g.next(i.value));else if(T.key==="ArrowRight"&&i.selectionStart===i.value.length&&l.textContent)T.preventDefault(),x(i.value+l.textContent);else if(T.ctrlKey&&!T.metaKey&&!T.altKey){const B=gI(T.key,i.value,i.selectionStart??i.value.length,I);if(!B)return;T.preventDefault(),v(),x(B.line,B.caret),I=B.killed}else v()});for(const T of["input","keyup","click","focus","select"])i.addEventListener(T,k);let N=!0;i.addEventListener("input",()=>{N&&i.value!==""&&!C&&window.scrollTo({top:document.documentElement.scrollHeight}),N=i.value==="",C=!1}),document.addEventListener("selectionchange",()=>{document.activeElement===i&&k()}),o.addEventListener("click",T=>{const B=T.target?.closest("a[data-run]");B?.dataset.run&&(T.preventDefault(),$(B.dataset.run))}),window.addEventListener("keydown",T=>{const B=T.target instanceof Element?T.target:null,q=B?.matches("input, textarea, select, [contenteditable]")??!1,H=T.key.length===1&&T.key!==" "&&!T.ctrlKey&&!T.metaKey&&!T.altKey;q||!H||T.defaultPrevented||B?.closest("[data-bench]")||hg(i,s)||(C=!0,i.focus({preventScroll:!0}))}),a.addEventListener("click",()=>i.focus()),c.addEventListener("click",()=>i.focus()),k();const j=Gm.take();j&&$(j);const F=NI();if(F){for(const T of F.finished)T.trim()&&(g.add(T.trim()),$(T.trim()));x(F.unfinished),N=i.value==="",i.focus({preventScroll:!0})}return{run:$,moveTo:T=>{p.moveTo(T)&&(o.replaceChildren(),f(),k())}}}function xa(t,e,n){if("refused"in t)return{summary:`Refused, nothing was run: ${t.refused}`,refused:!0};const{summary:s,data:o,route:a,source:i,refreshed:r}=t;return{summary:s,...o!==void 0&&{data:o},...a!==void 0&&{url:`${e}${a}`},...i!==void 0&&{source:i},...r!==void 0&&{refreshed:r},...n!==void 0&&{shown:n}}}const LI="Answers as JSON: summary, in words; data, the figures, each with its unit in its name; url, the page it is about; source and refreshed, for figures someone else publishes.",PI={type:"boolean",default:!0,description:"true puts it in front of the reader: the site goes to the page that has it, and what is there moves to what was asked. false answers and leaves the reader's page as it is."};function BI(t){const e=t.shows?" Unless told show: false, the reader is shown it too; the answer's shown says whether they were.":"",n=t.shows?{...t.inputSchema,properties:{...t.inputSchema.properties,show:PI}}:t.inputSchema;return{name:t.name,description:`${t.description} ${LI}${e}`,inputSchema:n,annotations:{readOnlyHint:t.readOnly}}}const FI={amp:"&",lt:"<",gt:">",quot:'"',"#39":"'",nbsp:" "};function RI(t){return t.text?t.text:t.html?t.html.replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/g,"").replace(/<\/(p|h[1-6]|li|tr|div|pre|dt|dd|figcaption|blockquote)>|<br\s*\/?>/g,`
`).replace(/<[^>]+>/g,"").replace(/&(amp|lt|gt|quot|#39|nbsp);/g,(e,n)=>FI[n]??"").split(`
`).map(e=>e.replace(/\s+/g," ").trim()).filter(Boolean).join(`
`):""}function DI(t,e,n){const s=`.app[data-app="${t}"]`,o=document.querySelector(s);return o||(e===void 0||!n(e)?null:document.querySelector(s))}function WI({show:t,route:e},{goTo:n}){if(!t)return!1;const s=DI(t.app,e,n);return s?(ul(s,t.values),s.scrollIntoView?.({behavior:"smooth",block:"start"}),!0):!1}function HI(t,e){const n=s=>JSON.stringify(s);return{...BI(t),async execute(s){if(!t.shows)return n(xa(await t.answer(s,e),e.origin));const{show:o=!0,...a}=s;if(typeof o!="boolean")return n(xa({refused:`show: ${String(o)} is not true or false`},e.origin));const i=await t.answer(a,e);return n(xa(i,e.origin,!("refused"in i)&&o&&WI(i,e)))}}}function qI({run:t,origin:e}){return{name:"shell",description:"Runs a line at this site's prompt, as if the reader had typed it, and they see it echoed and answered. The site is laid out as directories of pages: ls, cd, cat README.md, find, grep and help work over it, and every program is a command too. Commands chain with &&. To read or search without the reader seeing it, read and search do. Answers as JSON: summary, what the line printed.",inputSchema:{type:"object",properties:{line:{type:"string",description:"the line to run, e.g. `cd projects && ls`"}},required:["line"],additionalProperties:!1},async execute(n){const s=t(String(n.line??"")),o=s.map(RI).filter(Boolean).join(`

`);return JSON.stringify(xa(s.some(a=>a.error)?{refused:o}:{summary:o},e,!0))}}}function zI(t,e){if(!t)return()=>{};const n=new AbortController,s=[...e.tools.map(o=>HI(o,e)),qI(e)];for(const o of s)t.registerTool(o,{signal:n.signal});return()=>{n.abort();for(const o of s)t.unregisterTool?.(o.name)}}function GI(t){return Object.assign({},...t.flatMap(e=>e.programs??[]).map(e=>({[e.name]:ug(e)})),...t.map(e=>e.apps??{}))}function _I(t,e){const n=t.flatMap(s=>Object.entries(s.benches??{})).find(([s])=>e(s));return n&&{flag:n[0],make:n[1]}}const _r=6,_m=t=>Vn(t)===!0;function UI(t){const{rows:e,columns:n}=t,s=n.slice(0,_r).map(a=>a.name).join(", "),o=n.length>_r?` +${n.length-_r}`:"";return`${e.length} ${e.length===1?"row":"rows"} · ${s}${o}`}const YI=[{name:"number",label:"a number",colour:"--bp-number",describe:t=>oe(Number(t)),writable:!0},{name:"text",label:"some words",colour:"--bp-text",describe:t=>`“${String(t)}”`,writable:!0},{name:"flag",label:"yes or no",colour:"--bp-flag",describe:t=>_m(t)?"yes":"no",writable:!0},{name:"table",label:"a table",colour:"--bp-table",describe:UI},{name:"line",label:"a straight line",colour:"--bp-line",describe:t=>sh(t)},{name:"value",label:"a dial's value",plain:{label:"a setting's value"},colour:"--bp-value",describe:t=>typeof t=="number"?oe(t):typeof t=="boolean"?t?"yes":"no":String(t),becomes:{number:t=>Number(t),text:t=>String(t),flag:_m},writable:!0}],fw=t=>t.length<2?t.join(""):`${t.slice(0,-1).join(", ")} or ${t.at(-1)}`;function JI(t,e){if("choices"in t){if(e===void 0)return{value:t.initial};const s=Rn(String(e)),o=t.choices.find(a=>Rn(a)===s);return o===void 0?{error:`${t.name}: ${String(e)} is not one of ${fw(t.choices.map(Rn))}`}:{value:o}}const n=e===void 0?t.initial:typeof e=="number"?e:typeof e=="string"&&e.trim()!==""?Number(e):Number.NaN;return Number.isFinite(n)?n<t.min||n>t.max?{error:`${t.name}: ${n} is outside ${t.min} to ${t.max}`}:{value:n}:{error:`${t.name}: ${String(e)} is not a number`}}function vh(t,e){const n=t.parameters.map(a=>a.name),s=Object.keys(e).find(a=>!n.includes(a));if(s!==void 0)return{error:`no option ${s}: choose ${fw(n)}`};const o={};for(const a of t.parameters){const i=JI(a,e[a.name]);if("error"in i)return i;o[a.name]=i.value}return{values:o}}const Ct=t=>t.join("-").replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase().replace(/[^a-z0-9-]+/g,"-"),Um=(t,e)=>e.reduce((n,s)=>n&&typeof n=="object"?n[s]:void 0,t);function KI(t){const e=t[0]??{},n=Object.entries(e).flatMap(([o,a])=>typeof a=="number"?[{name:o,kind:"number"}]:typeof a=="string"?[{name:o,kind:"text"}]:[]),s=t.map(o=>Object.fromEntries(n.map(a=>[a.name,o[a.name]??null])));return{columns:n,rows:s}}function pw(t,e=[]){return typeof t=="number"?[{pin:{name:Ct(e),label:Ct(e).replace(/-/g," "),type:"number"},path:e}]:typeof t=="boolean"?[{pin:{name:Ct(e),label:Ct(e).replace(/-/g," "),type:"flag"},path:e}]:typeof t=="string"?[{pin:{name:Ct(e),label:Ct(e).replace(/-/g," "),type:"text"},path:e}]:Array.isArray(t)?t.length>0&&typeof t[0]=="object"?[{pin:{name:Ct(e),label:Ct(e).replace(/-/g," "),type:"table"},path:e}]:[]:t&&typeof t=="object"?Object.entries(t).flatMap(([n,s])=>pw(s,[...e,n])):[]}const VI=t=>`${t.charAt(0).toUpperCase()}${t.slice(1).replace(/-/g," ")}`;function XI(t){const e=pw(t.run(mh(t)).data);return{name:t.name,title:VI(t.name),role:"paint",shelf:"Programs",summary:`${t.summary.charAt(0).toUpperCase()}${t.summary.slice(1)}: the program of its page, as a node.`,plain:{summary:`${t.summary.charAt(0).toUpperCase()}${t.summary.slice(1)}: the program of its page, as a box.`},inputs:[...t.parameters.map(n=>"choices"in n?{name:n.name,label:n.label.toLowerCase(),type:"text",initial:n.initial,hint:n.description,editor:{kind:"choice",choices:n.choices.map(s=>({value:s,label:s}))}}:{name:n.name,label:n.label.toLowerCase(),type:"number",initial:n.initial,hint:n.description,editor:{kind:"number",min:n.min,max:n.max,step:n.step,...n.show&&{show:n.show}}}),$e.pin],outputs:e.map(n=>n.pin),run:n=>{const{[$e.pin.name]:s,...o}=n,a=vh(t,o);if("error"in a)throw new Error(a.error);const i=t.run(a.values);return{outputs:Object.fromEntries(e.map(({pin:l,path:h})=>[l.name,l.type==="table"?KI(Um(i.data,h)??[]):Um(i.data,h)??void 0])),painting:$e.under({html:i.html,caption:i.text.split(`
`)[0]??""},s)}}}}function gw(t){const e=t.flatMap(n=>n.programs??[]).map(XI);return pg([...Hp,...t.flatMap(n=>n.nodes??[]),...e],[...YI,...t.flatMap(n=>n.pinTypes??[])])}function ZI(t,e){return t.flatMap(n=>Object.entries(n.words??{})).find(([n])=>e(n))?.[1]}const QI=/^##\s+(.*)$/,Ym=/^#(?!#)\s?(.*)$/;function eC(t){const e=[{title:"",lines:[]}];for(const n of t.split(`
`)){const s=QI.exec(n.trim());s?e.push({title:s[1]?.trim()??"",lines:[]}):e.at(-1)?.lines.push(n)}return e.flatMap(({title:n,lines:s})=>{const o=s.findIndex(r=>r.trim()&&!Ym.test(r.trim()));if(!n&&o===-1)return[];const i=(o===-1?s:s.slice(0,o)).map(r=>Ym.exec(r.trim())?.[1]?.trim()).filter(Boolean).join(" ");return[{title:n,slug:iw(n),about:i,text:o===-1?"":s.slice(o).join(`
`).trim()}]})}function tC(t){let e=2166136261;for(let n=0;n<t.length;n+=1)e^=t.charCodeAt(n),e=Math.imul(e,16777619)>>>0;return e.toString(36)}function nC(t){const e=new TextEncoder().encode(t);let n="";for(const s of e)n+=String.fromCharCode(s);return btoa(n).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function sC(t){try{const e=atob(t.replace(/-/g,"+").replace(/_/g,"/"));return new TextDecoder("utf-8",{fatal:!0}).decode(Uint8Array.from(e,n=>n.charCodeAt(0)))}catch{return null}}class oC{constructor(e){this.fetchText=e}fetchText;held=new Map;listeners=new Set;read=e=>{const n=this.held.get(e);if(n?.state==="here")return n.text;throw n?.state==="missing"?new Error(`there is no ${e}`):(n||(this.held.set(e,{state:"coming"}),this.fetchText(e).then(s=>this.settle(e,{state:"here",text:s}),()=>this.settle(e,{state:"missing"}))),new Za(e))};listen(e){return this.listeners.add(e),()=>this.listeners.delete(e)}settle(e,n){this.held.set(e,n);for(const s of this.listeners)s()}}const Ur="blueprint:";class aC{constructor(e){this.storage=e}storage;get(e){try{return this.storage()?.getItem(Ur+e)??null}catch{return null}}set(e,n){try{this.storage()?.setItem(Ur+e,n)}catch{}}forget(e){try{this.storage()?.removeItem(Ur+e)}catch{}}}function iC(t,e,n){const s=new Map;let o=t;for(const r of t.nodes.filter(l=>e.includes(l.id))){const l=on(o,r.kind);s.set(r.id,l);const h={...r,id:l,x:r.x+n,y:r.y+n};o={...o,nodes:[...o.nodes,h]}}const i=t.wires.filter(({from:r,to:l})=>s.has(r.node)&&s.has(l.node)).map(({from:r,to:l})=>({from:{...r,node:s.get(r.node)??r.node},to:{...l,node:s.get(l.node)??l.node}}));return{blueprint:{...o,wires:[...o.wires,...i]},ids:[...s.values()]}}const Jm=.8;function Km(t,e,n,s){const o=new Set(e);return{...t,nodes:t.nodes.map(a=>o.has(a.id)?{...a,x:a.x+n,y:a.y+s}:a)}}const Vm=.25,rC=2,lC=8;function Xm(t,e,n,s){return t<s?s-t:e>n-s?-Math.min(e-(n-s),t-s):0}class hC{constructor(e=0,n=0,s=1){this.x=e,this.y=n,this.zoom=s}x;y;zoom;fitted=!1;toWorld(e,n){return{x:(e-this.x)/this.zoom,y:(n-this.y)/this.zoom}}zoomAt(e,n,s){const o=Math.min(rC,Math.max(Vm,this.zoom*s)),a=this.toWorld(e,n);this.zoom=o,this.moveTo(e-a.x*o,n-a.y*o),this.fitted=!1}panBy(e,n){this.moveTo(this.x+e,this.y+n)}moveTo(e,n){e===this.x&&n===this.y||(this.x=e,this.y=n,this.fitted=!1)}fit({bounds:e,least:n=Vm,chosen:s,aside:o=0},a,i=32){if(e.width<=0||a.width<=0||a.height<=0)return;const r=a.width-i-Math.max(i,o+lC),l=Math.min(r/e.width,(a.height-i*2)/e.height),h=Math.min(1,Math.max(n,l));this.zoom=h,this.fitted=!0,h<=l?(this.x=i+(r-e.width*h)/2-e.x*h,this.y=(a.height-e.height*h)/2-e.y*h):s?(this.x=a.width/2-(s.x+s.width/2)*h,this.y=a.height/2-(s.y+s.height/2)*h):(this.x=i-e.x*h,this.y=e.height*h<=a.height-i*2?(a.height-e.height*h)/2-e.y*h:i-e.y*h)}resized(e,n,s){if(this.fitted&&s)return this.fit(s,n);if(e.width<=0||e.height<=0)return;const o=this.toWorld(e.width/2,e.height/2);this.x=n.width/2-o.x*this.zoom,this.y=n.height/2-o.y*this.zoom}reveal(e,n,s={top:0,bottom:n.height},o=24){if(n.width<=0||n.height<=0)return;const{top:a,bottom:i}=s.bottom-s.top>o*2?s:{top:0,bottom:n.height};this.panBy(Xm(e.x*this.zoom+this.x,(e.x+e.width)*this.zoom+this.x,n.width,o),Xm(e.y*this.zoom+this.y-a,(e.y+e.height)*this.zoom+this.y-a,i-a,o))}lookAt(e,n,s){this.zoom<s&&(this.zoom=s,this.fitted=!1),this.centre({x:e.x+e.width/2,y:e.y+e.height/2},n)}centre(e,n){this.moveTo(n.width/2-e.x*this.zoom,n.height/2-e.y*this.zoom)}pinch(e,n){const s=([r,l])=>({x:(r.x+l.x)/2,y:(r.y+l.y)/2}),o=([r,l])=>Math.hypot(r.x-l.x,r.y-l.y),[a,i]=[s(e),s(n)];this.zoomAt(a.x,a.y,o(n)/Math.max(1,o(e))),this.panBy(i.x-a.x,i.y-a.y)}}function cC(t,e,n,s,o){const a=p=>({kind:"refused",why:p}),i=p=>e.kinds.get(t.nodes.find(g=>g.id===p)?.kind??""),r=t.nodes.find(p=>p.id===s),l=i(s);if(!r||!l)return a(o.foot.unknown(r?.kind??s));if(n.node===s)return a(o.refused.itself);if(l.role==="dial")return a(o.refused.dial);const h=i(n.node)?.outputs.find(p=>p.name===n.pin)?.type??"value",c=l.inputs.filter(p=>Ft(e,h,p.type)).map(p=>({from:{node:n.node,pin:n.pin},to:{node:s,pin:p.name}}));if(c.length===0)return a(o.cannotTake(r.title??l.title,e.types.get(h)?.label??h));const u=eo(t,e,c[0]);if(u!==null)return a(u);const d=p=>t.wires.some(g=>g.to.node===s&&g.to.pin===p.to.pin&&g.from.node===n.node&&g.from.pin===n.pin),m=c.filter(p=>!d(p)),[f]=m;return f?m.length===1?{kind:"wire",wire:f}:{kind:"which",wires:m}:{kind:"there",wire:c[0]}}function ha(t,e,n=14,s=()=>!0){let o=null,a=n;for(const{id:i,box:r,shape:l}of t.nodes)for(const[h,c]of[["input",l.inputs],["output",l.outputs]])for(const[u,d]of c){const m=Math.hypot(r.x+d.x-e.x,r.y+d.y-e.y),f={node:i,pin:u,side:h};m<=a&&s(f)&&(a=m,o=f)}return o}function Zm(t){if(t.length===0)return null;const e=Math.min(...t.map(a=>a.x)),n=Math.min(...t.map(a=>a.y)),s=Math.max(...t.map(a=>a.x+a.width)),o=Math.max(...t.map(a=>a.y+a.height));return{x:e,y:n,width:s-e,height:o-n}}function Yn(t,e){const n=new Map(t.nodes.map(c=>[c.id,c])),s=c=>e.kinds.get(n.get(c)?.kind??""),o=(c,u,d)=>{const m=s(c),f=(d==="input"?m?.inputs:m?.outputs)?.find(g=>g.name===u);if(!f)return null;const p="hint"in f?f.hint:void 0;return{label:f.label||f.name,type:f.type,...p&&{hint:p}}},a=t.nodes.map(c=>{const u=xt(e.kinds.get(c.kind));return{id:c.id,box:{x:c.x,y:c.y,width:u.width,height:u.height},shape:u}}),i=new Map(a.map(c=>[c.id,c])),r=(c,u,d)=>{const m=i.get(c),f=m?.shape[d==="input"?"inputs":"outputs"].get(u);return m&&f?{x:m.box.x+f.x,y:m.box.y+f.y}:null},l=t.wires.flatMap(c=>{const[u,d]=[r(c.from.node,c.from.pin,"output"),r(c.to.node,c.to.pin,"input")];return u&&d?[{wire:c,from:u,to:d,type:o(c.from.node,c.from.pin,"output")?.type??"value"}]:[]}),h=(c,u)=>new Set(t.wires.filter(d=>d[u].node===c).map(d=>d[u].pin));return{nodes:a,wires:l,bounds:Zm(a.map(({box:c})=>c)),pin:r,around:c=>Zm([...c].flatMap(u=>i.get(u)?.box??[])),within:c=>a.filter(({box:u})=>u.x<c.x+c.width&&u.x+u.width>c.x&&u.y<c.y+c.height&&u.y+u.height>c.y).map(({id:u})=>u),wiredInto:c=>h(c,"to"),wiredOutOf:c=>h(c,"from"),title:c=>n.get(c)?.title??s(c)?.title??n.get(c)?.kind??c,declared:o}}const ca=12,dC=we.row*2;function uC(t,e,n){const s=Math.round(e.x),o=t.nodes.map(({box:i})=>i).filter(i=>s+n.width+ca>i.x&&i.x+i.width+ca>s),a=i=>o.every(r=>i+n.height+ca<=r.y||r.y+r.height+ca<=i);for(let i=0;;i+=1){const r=Math.round(e.y+(i%2===1?1:-1)*Math.ceil(i/2)*dC);if(a(r))return{x:s,y:r}}}const mC=80,ww=48;function _s(t,e,n){return uC(t,fC(t,e,n),n)}function fC(t,e,n){if("after"in e)return pC(t,e,n);if("before"in e)return gC(t,e,n);const s="below"in e?t.around([e.below]):null;return s?{x:s.x,y:s.y+s.height+we.row}:{x:e.at.x,y:e.at.y-we.header/2}}function pC(t,{after:e,into:n,at:s},o){const a=t.around(e.map(c=>c.node)),i=o.inputs.get(n)?.y??we.header/2;if(!a)return s?{x:s.x,y:s.y-i}:{x:0,y:0};const r=a.x+a.width;if(s)return{x:Math.max(s.x,r+ww),y:s.y-i};const[l]=e,h=l?t.pin(l.node,l.pin,"output"):null;return{x:r+mC,y:(h?.y??a.y)-i}}function gC(t,{before:e,out:n,at:s},o){const a=t.around([e.node]),i=o.outputs.get(n)?.y??we.header/2;if(!a)return s?{x:s.x-o.width,y:s.y-i}:{x:0,y:0};const r=a.x-ww-o.width;return s?{x:Math.min(s.x-o.width,r),y:s.y-i}:{x:r,y:(t.pin(e.node,e.pin,"input")?.y??a.y)-i}}function wC(t,e,n,s){const o=Yn(t,e),a=o.around(n.feeds.map(u=>u.node));if(!a)return t;const i=a.x+a.width,r=_s(o,{after:n.feeds,into:n.into},s),l=r.x-i,h=n.readers.flatMap(u=>o.around([u])?.x??[]).filter(u=>u>=i),c=h.length>0?r.x+s.width+l-Math.min(...h):0;return c<=0?t:{...t,nodes:t.nodes.map(u=>u.x>=i?{...u,x:u.x+c}:u)}}function yC(t,e,n){const s=t.nodes.find(h=>h.id===n.id);if(!s)return t;const o=xt(e.kinds.get(s.kind)),a={...t,nodes:t.nodes.filter(h=>h.id!==n.id)},i=n.readers.length>0?wC(a,e,n,o):a,r=_s(Yn(i,e),{after:n.feeds,into:n.into},o),l=new Map(i.nodes.map(h=>[h.id,h]));return{...t,nodes:t.nodes.map(h=>h.id===n.id?{...h,x:r.x,y:r.y}:l.get(h.id)??h)}}function bC(t,e,n,s){const o=t.wires.find(r=>r.from.node===e&&n.has(r.to.node));if(o)return{before:o.to,out:o.from.pin};const a={x:s.bounds?.x??0,y:s.bounds?.y??0},i=t.nodes.slice(0,t.nodes.findIndex(r=>r.id===e)).reverse().find(r=>n.has(r.id));return i?{below:i.id,at:a}:{at:a}}function yw(t,e,n,s=new Set([e])){return t.wires.filter(o=>o.from.node===e&&!s.has(o.to.node)).flatMap(({to:o})=>(s.add(o.node),n.has(o.node)?[o.node]:yw(t,o.node,n,s)))}function vC(t,e,n,s){const o=Yn(t,s).nodes.find(r=>r.id===e)?.shape;if(!o)return t;const a=Yn({...t,nodes:t.nodes.filter(r=>r.id!==e)},s),i=_s(a,bC(t,e,n,a),o);return{...t,nodes:t.nodes.map(r=>r.id===e?{...r,x:i.x,y:i.y}:r)}}function kC(t,e,n,s){let o=t;for(let a=[...n];a.length>0;){const i=new Set(a),r=new Set(o.nodes.map(p=>p.id).filter(p=>!i.has(p))),l=p=>o.wires.filter(g=>g.to.node===p&&r.has(g.from.node)),h=a.find(p=>l(p).length>0)??a[0];a=a.filter(p=>p!==h);const c={...o,nodes:o.nodes.filter(p=>r.has(p.id)||p.id===h)},u=l(h),[d]=u,m=d?s(c,{id:h,feeds:u.map(p=>p.from),into:d.to.pin,readers:yw(o,h,r)}):vC(c,h,r,e),f=new Map(m.nodes.map(p=>[p.id,p]));o={...o,nodes:o.nodes.map(p=>f.get(p.id)??p)}}return o}const Qm=(t,e)=>t!==null&&t.to.node===e.to.node&&t.to.pin===e.to.pin;function $C(t,e,n){return t.filter(({wire:s})=>(s.from.node===e.chosen||Qm(e.wire,s)||Qm(e.pointed,s))&&n(s.from.node)).map(({wire:s,from:o,to:a})=>({wire:s,at:{x:(o.x+a.x)/2,y:(o.y+a.y)/2}}))}function ef(t,e,n,s){const o=eo(t,e,n);if(o===null)return null;if(n.from.node===n.to.node)return s.refused.itself;const a=t.nodes.find(i=>i.id===n.to.node);return a&&e.kinds.get(a.kind)?.role==="dial"?s.refused.dial:o}class xC{constructor(e,n=lt,s={rename:()=>{},takeOut:()=>{}}){this.take=e,this.phrases=n;const{nodes:o}=n,a=(i,r,l,h)=>{const c=y("button",{type:"button",class:i,title:l,hidden:!0},r);return c.addEventListener("click",()=>{this.chosen!==null&&h(this.chosen)}),c};this.own=[{button:a("wb-rename-it",o.renameIt,o.renameItTitle,i=>s.rename(i)),label:o.renameItLabel},{button:a("wb-take-out",o.takeOut,o.takeOutTitle,i=>s.takeOut(i)),label:o.takeOutLabel}],this.element=y("div",{class:"wb-under-canvas"},...this.own.map(({button:i})=>i),this.offers)}take;phrases;element;offers=y("div",{class:"wb-next",role:"toolbar","aria-label":"What could come next"});own;shown=null;chosen=null;show(e,n,s=!1){this.chosen=e&&s?e.id:null;for(const{button:i,label:r}of this.own)i.hidden=this.chosen===null,e&&i.setAttribute("aria-label",r(e.title));const o=e?this.phrases.next.nothingAfter(e.title):this.phrases.next.rest,a=JSON.stringify([e,o,n]);a!==this.shown&&(this.shown=a,this.offers.replaceChildren(y("span",{class:"wb-next-said"},this.phrases.next.said),...!e||n.length===0?[y("span",{class:"wb-next-rest"},o)]:n.map(({label:i,kind:r})=>{const l=y("button",{type:"button",title:this.phrases.next.take(r)},i);return l.addEventListener("click",()=>this.take(e.id,i)),l})))}}const SC=new Set(["number","text","flag"]);class TC{constructor(e,n,s,o){this.kit=e,this.id=n,this.hands=s,this.phrases=o,this.title=y("span",{class:"wb-title"}),this.kindSaid=y("span",{class:"wb-kind"}),this.foot=y("footer",{class:"wb-foot"}),this.element=y("div",{class:"wb-node","data-node":n}),this.title.addEventListener("dblclick",()=>this.rename())}kit;id;hands;phrases;element;title;kindSaid;foot;rows=new Map;outs=new Map;kind="";show({node:e,result:n,wiredIn:s,wiredOut:o,editors:a,selected:i,foot:r,holder:l,changesNoAnswer:h=!1,changed:c=!1}){const u=this.kit.kinds.get(e.kind);this.kind!==e.kind&&this.build(e);const d=xt(u),m=r!==void 0&&(n===void 0||n.state==="done")?{said:r,trouble:!1}:Zl(n,e.kind,this.phrases,l,h);this.element.className=["wb-node",`wb-role-${u?.role??"unknown"}`,i?"selected":"",m.trouble?"trouble":"",n?.state==="waiting"?"waiting":"",h?"no-answer":"",c?"changed":""].filter(Boolean).join(" "),this.element.style.left=`${e.x}px`,this.element.style.top=`${e.y}px`,this.element.style.width=`${d.width}px`,this.element.style.height=`${d.height}px`,this.title.getAttribute("contenteditable")!=="true"&&(this.title.textContent=e.title??u?.title??e.kind),this.kindSaid.textContent=e.title!==void 0&&u&&e.title!==u.title?u.title:"",this.foot.textContent=m.said,this.foot.title=m.said;for(const[p,g]of this.outs)g.classList.toggle("open",!o.has(p));const f=n?.state==="done"?n.settled:{};for(const p of u?.inputs??[]){const g=this.rows.get(p.name);if(!g)continue;const w=s.has(p.name);g.pin.classList.toggle("open",!w),g.row.classList.toggle("wired",w);const b=a.get(p.name);w||!b?g.input.clear():this.showControl(e,p,g.input,b,f[p.name])}}build(e){const n=this.kit.kinds.get(e.kind);this.kind=e.kind,this.rows.clear(),this.outs.clear();const s=h=>`var(${this.kit.types.get(h)?.colour??"--dim"})`,o=(n?.outputs??[]).map(h=>{const c=y("span",{class:"wb-pin open","data-pin":h.name,"data-side":"output",style:`--pin: ${s(h.type)}`,title:this.phrases.pin({name:h.label||h.name,type:this.kit.types.get(h.type)?.label??h.type,side:"output"})});this.outs.set(h.name,c);const u=y("button",{type:"button",class:"wb-label wb-peek",title:`Look at what it gives: ${this.kit.types.get(h.type)?.label??h.type}`},h.label);return u.addEventListener("click",()=>this.hands.peek(this.id,h.name,u)),y("div",{class:"wb-row wb-out"},u,c)}),a=xt(n),i=(n?.inputs??[]).map(h=>{const c=y("span",{class:"wb-pin open","data-pin":h.name,"data-side":"input",style:`--pin: ${s(h.type)}`,title:this.phrases.pin({name:h.label||h.name,type:this.kit.types.get(h.type)?.label??h.type,side:"input",...h.hint&&{hint:h.hint}})}),u=y("span",{class:"wb-edit"}),d=y("div",{class:"wb-row wb-in",style:`height: calc(var(--bp-row) * ${a.rows.get(h.name)??1})`},c,h.label?y("span",{class:"wb-label"},h.label):null,u);return this.rows.set(h.name,{row:d,pin:c,input:new ti(u)}),d}),r=y("button",{type:"button",class:"wb-rename",title:"Give it a name of its own (or double-click its title)","aria-label":this.phrases.nodes.rename},"✎");r.addEventListener("click",()=>this.rename());const l=y("header",{class:"wb-head",title:n?.summary??this.phrases.nodes.unknown(e.kind)},y("span",{class:"wb-glyph","aria-hidden":"true"}),this.title,this.kindSaid,r);this.element.replaceChildren(l,...o,...i,this.foot)}showControl(e,n,s,o,a){const i=o.kind==="choice"||o.kind==="flag",r=a??n.initial,l=n.label||n.name,h=this.kit.kinds.get(e.kind)?.role,c=()=>{const u=y("button",{type:"button",class:"wb-promote",title:this.phrases.nodes.promote,"aria-label":this.phrases.nodes.promoteLabel(l)},"◉");return u.addEventListener("click",()=>this.hands.promote(this.id,n.name)),[u]};s.show({editor:o,value:e.values[n.name]??(i?n.initial:void 0),options:{style:"inline",optional:n.optional===!0||!i&&n.initial!==void 0,...r!==void 0&&{settled:String(r)},label:l,changed:(u,d)=>this.hands.write(this.id,n.name,u,d)},...SC.has(n.type)&&h!=="dial"&&n.dial!==!1&&{beside:c}})}rename(){if(this.title.getAttribute("contenteditable")==="true")return;const e=this.title.textContent??"",n=rt(this.title.ownerDocument);this.title.setAttribute("contenteditable","true"),this.title.focus(),this.title.ownerDocument.getSelection()?.selectAllChildren(this.title);const s=i=>{this.title.removeEventListener("blur",o),this.title.removeEventListener("keydown",a),n(this.title),this.title.removeAttribute("contenteditable");const r=(this.title.textContent??"").trim();i&&r!==e?this.hands.rename(this.id,r):this.title.textContent=e},o=()=>s(!0),a=i=>{i.key==="Enter"?(i.preventDefault(),s(!0)):i.key==="Escape"&&s(!1),i.stopPropagation()};this.title.addEventListener("blur",o),this.title.addEventListener("keydown",a)}}function MC(t,e,n,s){const o=y("button",{type:"button",class:"wb-help-close","aria-label":"Close"},"✕"),a=y("div",{class:"wb-peek-body"});a.innerHTML=n;const i=y("div",{class:"wb-peek-panel",role:"dialog","aria-label":e},o,y("p",{class:"wb-peek-title"},e),a),r=t.getBoundingClientRect(),l=s.getBoundingClientRect();i.style.left=`${Math.round(Math.max(4,Math.min(l.right-r.left+10,r.width-400)))}px`,i.style.top=`${Math.round(Math.max(4,Math.min(l.top-r.top-10,r.height-240)))}px`;const h=t.ownerDocument,c=rt(h);let u=!0,d=n;const m=()=>{u&&(u=!1,c(i),i.remove(),h.removeEventListener("pointerdown",f,!0),h.removeEventListener("keydown",p,!0))},f=g=>{i.contains(g.target)||m()},p=g=>{g.key==="Escape"&&(g.stopPropagation(),m())};return o.addEventListener("click",m),i.addEventListener("wheel",g=>g.stopPropagation()),t.append(i),h.addEventListener("pointerdown",f,!0),h.addEventListener("keydown",p,!0),{show:g=>{!u||g===d||(d=g,ni(a,g))},close:m,get open(){return u}}}function AC(t,e,n,s,o,a){const i=s.map(m=>y("button",{type:"button"},y("strong",{},m.label),...m.said?[y("span",{},m.said)]:[])),r=y("div",{class:"wb-which",role:"dialog","aria-label":n,style:`left: ${Math.round(e.left)}px; top: ${Math.round(e.top)}px`},y("p",{},n),...i),l=t.ownerDocument,h=rt(l),c=new AbortController,u=()=>{c.signal.aborted||(c.abort(),h(r),r.remove(),a())},d=m=>{r.contains(m.target)||u()};return i.forEach((m,f)=>m.addEventListener("click",()=>{u(),o(f)})),r.addEventListener("keydown",m=>{const f=i.indexOf(l.activeElement);if(m.key==="Escape")u();else if(m.key==="ArrowDown")i[f+1]?.focus();else if(m.key==="ArrowUp")i[f-1]?.focus();else return;m.stopPropagation(),m.preventDefault()}),t.append(r),i[0]?.focus({preventScroll:!0}),l.addEventListener("pointerdown",d,{capture:!0,signal:c.signal}),u}function OC(t,e=lt){const n=t.told||t.chosen||null,s=t.fingers&&!t.focused,o=t.guide??(n&&s?`${e.begin.fingers} ${n}`:n);return{said:o??(t.fingers?s?e.begin.fingers:e.begin.taps:e.begin.hand),resting:o===null,pointed:t.pointed??""}}function tf(t,e,n=!1){t.title===e&&!n||(t.textContent=n&&t.textContent===e?`${e} `:e,t.title=e)}class EC{constructor(e=lt){this.phrases=e,this.show(this.last)}phrases;said=y("p",{class:"wb-status","aria-live":"polite"});pointed=y("p",{class:"wb-pointed"});element=y("div",{class:"wb-signs"},this.said,this.pointed);last={told:"",guide:null,chosen:null,fingers:!1,focused:!1};pointerSaid=null;tellings=0;show(e,n=this.tellings){const s=n!==this.tellings&&e.told!==""&&e.guide===null;this.tellings=n,this.last=e;const o=OC({...e,pointed:this.pointerSaid},this.phrases);tf(this.said,o.said,s),this.said.classList.toggle("resting",o.resting),tf(this.pointed,o.pointed)}point(e){this.pointerSaid=e,this.show(this.last)}}const Yr="http://www.w3.org/2000/svg",IC=["examples","new","text","help"],CC="Fit as much of the blueprint into view as can be read (F)",nf=".wb-menu, .wb-which, .wb-edit, .wb-promote, .wb-rename, .wb-peek, .wb-peek-panel, .wb-plus, [contenteditable]",sf=22,of={finger:10,hand:4},af=14,Jr={width:240,head:52,row:46},Kr=1.5,NC=200,jC=1200;class LC{constructor(e,n){this.setting=e;const s=lt.in(n);this.phrases=s,this.work=new lh(e,()=>this.drawn(),{positions:!0},s,l=>this.pictured(l)),this.next=new xC((l,h)=>this.follow(l,h),s,{rename:l=>this.views.get(l)?.rename(),takeOut:l=>this.takeOut([l])}),this.signs=new EC(s),this.wires=document.createElementNS(Yr,"svg"),this.wires.classList.add("wb-wires"),this.nodes=y("div",{class:"wb-nodes"}),this.world=y("div",{class:"wb-world"},this.wires,this.nodes),this.marquee=y("div",{class:"wb-marquee",hidden:!0}),this.canvas=y("div",{class:"wb-canvas",tabindex:0,role:"application","aria-label":s.bench.canvasLabel},this.world,this.pluses,this.marquee,y("p",{class:"wb-blank"},this.touching()?s.blank.fingers:s.blank.hand)),this.about=y("p",{class:"bp-about wb-about"}),this.board=new Ql({turn:(l,h,c)=>this.write(l,"value",h,c),find:l=>{this.setting.told?.("traced"),this.find(l)},trace:l=>{this.setting.told?.("traced"),this.trace(l)},point:(l,h)=>this.point(l,h),pointHow:l=>this.pointHow(l),rename:(l,h)=>this.edit(Pa(this.work.now,l,h)),undo:()=>this.step("undo"),redo:()=>this.step("redo")},s,["bars","lines","scatter"].map(l=>e.kit.kinds.get(l)?.title??l));const o=(l,h,c,u="")=>{const d=y("button",{type:"button",title:h,"aria-label":h,class:u},l);return d.addEventListener("click",c),d};this.buttons={examples:o("Examples","Open another blueprint here: one of the page's examples, or one of your own",()=>this.toggleExamples(),"wb-examples-button"),new:o("New","New: begin a blueprint of your own, from where its data comes from",()=>this.toggleNew(),"wb-new-button"),text:o("Text","The blueprint as text, to read, copy or write",()=>this.toggleText()),help:o("?","Help: how to use it",()=>this.toggleHelp(),"wb-help-button"),undo:o("Undo","Undo (Ctrl+Z)",()=>this.step("undo")),redo:o("Redo","Redo (Ctrl+Shift+Z)",()=>this.step("redo")),reset:o("Reset","Reset the blueprint to what the page wrote",()=>this.reset()),fit:o("Fit",CC,()=>this.fit()),full:o("Full screen","Full screen: work on it on the whole window (Esc gives the page back)",()=>this.focus.enter(this.buttons.full),"wb-full-button"),back:o("← Back","Back to the page (Esc)",()=>this.focus.leave(),"wb-back"),browserFull:o("⤢","Hide the browser's own frame too",()=>this.focus.toggleBrowserFull(),"wb-browser-full")},this.buttons.back.append(y("span",{class:"wb-back-more"}," to the page"));for(const l of IC)this.buttons[l].setAttribute("aria-expanded","false");const a=o("Work on it","Work on it on the whole window, with your fingers",()=>this.focus.enter(a),"wb-work-on"),i=y("div",{class:"wb-zoom",role:"group","aria-label":"Zoom"},o("+","Zoom in",()=>this.zoomBy(Kr)),o("−","Zoom out",()=>this.zoomBy(1/Kr)),this.buttons.fit);this.zoomGroup=i;const r=y("div",{class:"wb-bar",role:"toolbar","aria-label":"Blueprint"},this.buttons.back,this.buttons.examples,this.buttons.new,o(s.bench.add,s.bench.addTitle,()=>this.openMenu(null,void 0),"wb-add"),this.buttons.undo,this.buttons.redo,o("Tidy",s.bench.tidyTitle,()=>this.tidy()),this.buttons.text,o("Link","Copy a link to the blueprint as it is now",()=>{this.share()}),y("span",{class:"wb-reset"},this.buttons.reset,this.whose),this.buttons.help,this.buttons.browserFull,this.buttons.full);this.element=y("div",{class:"workbench","data-bench":"workbench"},r,this.underBar,this.about,y("div",{class:"wb-main"},y("div",{class:"wb-stage"},this.canvas,this.signs.element,i,a,this.next.element),this.board.element));for(const[l,h]of Object.entries(we))this.element.style.setProperty(`--bp-${l}`,`${h}px`);this.focus=new Sp(this.element,{title:()=>this.work.example.title,dismiss:()=>this.dismiss(),home:()=>this.canvas,wake:()=>this.wake(),changed:()=>this.focusChanged(),entered:()=>this.setting.told?.("full")}),this.focusChanged(),this.roomWatched=typeof ResizeObserver=="function"?new ResizeObserver(()=>this.roomChanged()):void 0,this.roomWatched?.observe(this.canvas),this.listen(),this.work.still&&this.board.showStill(this.work.still),this.tellAbout(),this.render()}setting;element;work;preview=null;selection=new Set;traced=null;chosenWire=null;gesture=null;held=null;wheeling={at:Number.NEGATIVE_INFINITY,onCanvas:!1};camera=new hC;canvas;world;wires;nodes;marquee;pluses=y("div",{class:"wb-pluses"});plusesDrawn="";pointedWire=null;pointedLeft;pressedOn=null;pressedByFinger=!1;next;signs;menuSaid=null;saidBy=null;about;board;views=new Map;buttons;whose=y("span",{class:"wb-whose"});focus;room=null;roomWatched;closeMenu=null;peeked=null;panels=new hh;underBar=y("div",{class:"wb-under-bar"});zoomGroup;pinches=new Map;seen=null;scened=null;keyDoes={add:()=>this.openMenu(null,void 0),fit:()=>this.fit(),remove:()=>this.remove(),undo:()=>this.step("undo"),redo:()=>this.step("redo"),duplicate:()=>this.duplicate(),all:()=>{this.choose(this.work.now.nodes.map(e=>e.id)),this.render()}};phrases;open(e){e!==this.work.example&&(this.forgetHand(),this.work.open(e),this.tellAbout(),this.focus.relabel(),this.fit())}dismiss(){if(this.closeMenu)return this.closeMenu(),!0;if(this.peeked?.peek.open)return this.peeked.peek.close(),!0;if(this.panels.close())return!0;if(this.gesture)return this.stopGesture(),!0;if(this.held)return this.letGo(),!0;const e=document.activeElement;if(e&&e!==this.canvas&&this.element.contains(e)&&this.keyedOn(e)==="field"){if(this.canvas.contains(e))return this.canvas.focus({preventScroll:!0}),!0;if(!this.focus.open)return!1}return this.selection.size>0||this.chosenWire?(this.choose([]),this.render(),!0):!1}forgetHand(){this.closeMenu?.(),this.peeked?.peek.close(),this.closePanel(),this.dropGesture(),this.letGo(),this.selection.clear(),this.chosenWire=null}closePanel(){return this.element.querySelector(".wb-examples, .wb-text, .wb-help")?.contains(document.activeElement)&&this.canvas.focus({preventScroll:!0}),this.panels.close()}stopGesture(){const{gesture:e}=this;this.dropGesture(),e?.kind==="marquee"&&(this.selection=new Set(e.base)),this.render()}putAway(){this.closeMenu?.(),this.peeked?.peek.close(),this.panels.kind!=="text"&&this.panels.close(),this.gesture&&this.stopGesture(),this.letGo()}dropGesture(){this.gesture?.kind==="wire"&&this.signs.point(null),this.gesture=null,this.preview=null,this.marquee.hidden=!0,this.clearFits()}tellAbout(){const{title:e,about:n}=this.work.example;this.about.hidden=!e,this.about.title=n,this.about.replaceChildren(y("strong",{},e),n?` ${n}`:"")}ask(e){this.forgetHand(),this.work.ask(e),this.fit()}wake(){this.work.wake()}get blueprint(){return this.preview??this.work.now}get scene(){const{blueprint:e}=this;return this.scened?.blueprint!==e&&(this.scened={blueprint:e,scene:Yn(e,this.setting.kit)}),this.scened.scene}placed(){this.fit()}stop(){this.work.stop(),clearTimeout(this.pointedLeft),this.forgetHand(),this.focus.stop(),this.roomWatched?.disconnect()}edit(e,n){this.preview=null,this.work.edit(e,n)}drawn(){const{nodes:e,wires:n}=this.work.now,s=new Set(e.map(i=>i.id));this.selection=new Set([...this.selection].filter(i=>s.has(i)));const o=this.chosenWire;o&&!n.some(({from:i,to:r})=>i.node===o.from.node&&i.pin===o.from.pin&&r.node===o.to.node&&r.pin===o.to.pin)&&(this.chosenWire=null);const{held:a}=this;a&&!this.scene.declared(a.from.node,a.from.pin,"output")&&this.letGo(),this.followPeek(),this.render()}followPeek(){const{peeked:e}=this;if(!e?.peek.open)return;const n=this.lookAt(e.id,e.pin);n?e.peek.show(n.html):e.peek.close()}step(e){this.preview=null,e==="undo"?this.work.undo():this.work.redo()}reset(){this.work.reset(),this.fit()}render(){const e=this.element.contains(document.activeElement),n=this.blueprint,{kit:s}=this.setting,o=new Map(this.work.dials().map(c=>[c.node,c])),a=ei(n,s),{report:i}=this.work,r=this.tracing(),l=new Set;for(const c of n.nodes){l.add(c.id);let u=this.views.get(c.id);u||(u=new TC(s,c.id,{write:(f,p,g,w)=>this.write(f,p,g,w),promote:(f,p)=>this.promote(f,p),rename:(f,p)=>this.edit(Pa(this.work.now,f,p)),peek:(f,p,g)=>this.peek(f,p,g)},this.phrases),this.views.set(c.id,u),this.nodes.append(u.element));const d=o.get(c.id),m=this.work.evaluation.get(c.id);u.show({node:c,result:m,wiredIn:this.scene.wiredInto(c.id),wiredOut:this.scene.wiredOutOf(c.id),editors:d?new Map([["value",d.editor]]):this.work.editorsOf(c),selected:this.selection.has(c.id),...d&&{foot:this.phrases.bench.dialFoot(d.said)},...m?.state==="blocked"&&{holder:this.scene.title(m.by)},changesNoAnswer:a.has(c.id),changed:i?.changed.has(c.id)===!0}),u.element.classList.toggle("lineage",r?.lit.has(c.id)===!0)}for(const[c,u]of this.views)l.has(c)||(u.element.remove(),this.views.delete(c));this.drawWires(r?.lit),this.held&&this.markFits({...this.held.from,side:"output"}),this.gesture||this.offerNext(),(this.work.ran||!this.work.still)&&this.board.show(this.work.dials(),this.work.cards(),r?.picture,i),this.canvas.classList.toggle("blank",n.nodes.length===0),this.canvas.classList.toggle("tracing",r!==null),this.buttons.undo.disabled=!this.work.canUndo,this.buttons.redo.disabled=!this.work.canRedo,this.buttons.reset.disabled=!this.work.canReset,this.buttons.examples.hidden=this.work.examples.length<2,Ba(this.buttons.undo,this.phrases.bench.undo(this.work.undoing)),Ba(this.buttons.redo,this.phrases.bench.redo(this.work.redoing));const h=this.work.whose;this.whose.title!==h.about&&(this.whose.dataset.whose=h.is,this.whose.textContent=h.said,this.whose.title=h.about),this.showSigns(),e&&Xl(this.element,this.canvas)}drawWires(e){const{kit:n}=this.setting,s=[];for(const{wire:a,from:i,to:r,type:l}of this.scene.wires){const h=va(i,r),c=this.chosenWire?.to.node===a.to.node&&this.chosenWire.to.pin===a.to.pin,u=this.work.evaluation.get(a.from.node)?.state!=="done";s.push(this.path(h,`wb-wire${c?" chosen":""}${u?" idle":""}${e?.has(a.to.node)?" lineage":""}`,n.types.get(l)?.colour));const d=this.path(h,"wb-wire-hit");d.dataset.to=`${a.to.node}\0${a.to.pin}`;const m=this.carried(a);m&&d.append(Object.assign(document.createElementNS(Yr,"title"),{textContent:m})),s.push(d)}const o=this.gesture;if(o?.kind==="wire"){const a=this.scene.pin(o.end.node,o.end.pin,o.end.side);a&&s.push(this.path(o.end.side==="output"?va(a,o.at):va(o.at,a),"wb-wire dragging",n.types.get(o.type)?.colour))}this.wires.replaceChildren(...s),this.drawPluses()}drawPluses(){const[e=null]=this.selection.size===1?[...this.selection]:[],o=(!this.gesture&&!this.held&&(this.focus.open||!this.touching())?$C(this.scene.wires,{chosen:e,wire:this.chosenWire,pointed:this.pointedWire},i=>this.work.followable(i)):[]).map(({wire:i,at:r})=>({wire:i,at:r,said:this.plusSaid(i.from)})),a=JSON.stringify(o);a!==this.plusesDrawn&&(this.plusesDrawn=a,this.pluses.replaceChildren(...o.map(({wire:i,at:r,said:l})=>{const h=y("button",{type:"button",class:"wb-plus",title:l,"aria-label":l,"data-to":`${i.to.node}\0${i.to.pin}`},"＋");return h.style.setProperty("--at-x",String(r.x)),h.style.setProperty("--at-y",String(r.y)),h.addEventListener("click",c=>{c.detail>0&&this.pressedOn!==h||this.plusPressed(i,r)}),h})))}plusSaid(e){const n=this.scene.nodes.find(s=>s.id===e.node)?.shape.outputs.size??0;return this.phrases.bench.plus(this.scene.title(e.node),n>1?this.scene.declared(e.node,e.pin,"output")?.label??e.pin:void 0)}plusPressed(e,n){const s=this.scene.declared(e.from.node,e.from.pin,"output")?.type??"value";this.openMenu(n,{type:s,side:"output"},{...e.from,side:"output"},null,e.from)}pointAtWire(e){clearTimeout(this.pointedLeft),this.pointedLeft=void 0,e?(this.pointedWire=e,this.drawPluses()):this.pointedWire&&(this.pointedLeft=setTimeout(()=>{this.pointedWire=null,this.drawPluses()},jC))}offerNext(){const[e]=this.selection.size===1?[...this.selection]:[],n=e?this.work.nextFor(e).map(s=>({label:this.offerSaid(e,s),kind:this.setting.kit.kinds.get(s.kind)?.title??s.kind})):[];this.next.show(e?{id:e,title:this.scene.title(e)}:null,n,this.focus.open||!this.touching())}follow(e,n){const s=this.work.nextFor(e).find(a=>this.offerSaid(e,a)===n),o=s&&this.work.follow(e,s,this.stood);o&&this.stepPut(o,e,s.also?[s.also.from.node]:[])}stood=(e,n)=>yC(e,this.setting.kit,n);stepPut(e,n,s){this.choose([e.added]),this.reveal([e.added,...e.readers]);const o=a=>this.scene.title(a);this.work.tell(e.readers.length>0?this.phrases.putAfter(o(e.added),o(n),e.readers.map(o)):e.asBefore.length>0?this.phrases.setBeside(o(e.added),o(n),e.asBefore.map(o),s.map(o)):this.phrases.added(o(e.added),[n,...s].map(o)))}offerSaid(e,n){return n.kind==="readout"?this.phrases.next.shown(this.scene.declared(e,n.from,"output")?.label??n.from):n.label}carried(e){const{kit:n}=this.setting,s=this.work.evaluation.get(e.from.node);if(s?.state!=="done"||!(e.from.pin in s.outputs))return null;const o=this.scene.declared(e.from.node,e.from.pin,"output")?.type??"value",a=this.scene.declared(e.to.node,e.to.pin,"input")?.type,i=n.types.get(o);return this.phrases.carries(i?.label??o,i?i.describe(s.outputs[e.from.pin]):"",a&&a!==o?n.types.get(a)?.label??a:void 0)}peek(e,n,s){const o=this.lookAt(e,n);o&&(this.peeked?.peek.close(),this.peeked={id:e,pin:n,peek:MC(this.canvas,o.title,o.html,s)})}lookAt(e,n){const{kit:s}=this.setting,o=this.work.now.nodes.find(h=>h.id===e),a=this.scene.declared(e,n,"output");if(!o||!a)return null;const i=this.work.evaluation.get(e),r=()=>Zl(i,o.kind,this.phrases,i?.state==="blocked"?this.scene.title(i.by):void 0).said,l=i?.state==="done"&&n in i.outputs?Qp(i.outputs[n],a.type,s).html:L("p",{},r()||"It has not run yet.").html;return{title:this.phrases.gives(this.scene.title(e),a.label),html:l}}path(e,n,s){const o=document.createElementNS(Yr,"path");return o.setAttribute("d",e),o.setAttribute("class",n),s&&o.style.setProperty("--pin",`var(${s})`),o}applyCamera(){const{x:e,y:n,zoom:s}=this.camera;this.world.style.transform=`translate(${e}px, ${n}px) scale(${s})`,this.canvas.style.setProperty("--wb-x",`${e}px`),this.canvas.style.setProperty("--wb-y",`${n}px`),this.canvas.style.setProperty("--wb-zoom",String(s))}zoomBy(e){const{width:n,height:s}=this.canvas.getBoundingClientRect();this.camera.zoomAt(n/2,s/2,e),this.applyCamera()}fit(){const e=this.canvas.getBoundingClientRect(),n=this.fitting();n&&this.camera.fit(n,e),e.width>0&&e.height>0&&(this.room={width:e.width,height:e.height}),this.applyCamera()}fitting(){const{bounds:e}=Yn(this.work.now,this.setting.kit);if(!e)return null;const n=this.zoomGroup.getBoundingClientRect(),s=n.width>0?Math.max(0,this.canvas.getBoundingClientRect().right-n.left):0;return{bounds:e,least:Jm,chosen:this.scene.around(this.selection),aside:s}}roomChanged(){const e=this.canvas.getBoundingClientRect();if(e.width<=0||e.height<=0)return;const n=this.room;if(!n)return this.fit();n.width===e.width&&n.height===e.height||(this.room={width:e.width,height:e.height},this.camera.resized(n,this.room,this.fitting()),this.applyCamera())}focusChanged(){const{open:e}=this.focus;e||this.putAway(),this.board.onTheWholeWindow(e),this.drawPluses(),this.gesture||this.offerNext(),this.buttons.back.hidden=!e,this.buttons.new.hidden=!e,this.buttons.full.hidden=e,this.buttons.browserFull.hidden=!e||!this.focus.browserFullOffered,this.buttons.browserFull.setAttribute("aria-pressed",String(this.focus.browserFull)),this.showSigns()}showSigns(){this.signs.show({told:this.work.notice,guide:this.menuSaid??this.held?.said??null,chosen:this.wireChosenSaid(),fingers:this.touching(),focused:this.focus.open},this.work.tellings)}wireChosenSaid(){return this.chosenWire?this.work.followable(this.chosenWire.from.node)?this.phrases.wireChosen:this.phrases.dialWireChosen:null}pinSaid(e,n,s){return this.phrases.pinOf(this.scene.declared(e,n,s)?.label??n,this.scene.title(e))}write(e,n,s,o){this.preview=null,this.work.write(e,n,s,o)}promote(e,n){const{kit:s}=this.setting,o=this.work.now.nodes.find(l=>l.id===e),i=(o&&s.kinds.get(o.kind))?.inputs.find(l=>l.name===n);if(!o||!i)return;const r=this.work.promote(e,n,_s(this.scene,{before:{node:e,pin:n},out:"value"},xt(s.kinds.get("dial"))));r!==null&&(this.choose([r]),this.reveal([r,e]),this.work.tell(this.phrases.dialled(i.label||n)))}tidy(){this.edit(Is(this.work.now,this.setting.kit),this.phrases.edit.tidy),this.fit()}remove(){if(this.selection.size>0)this.takeOut([...this.selection]);else if(this.chosenWire){const{to:e}=this.chosenWire;this.chosenWire=null,this.unwire(e)}}takeOut(e){this.preview=null;const n=this.scene,s=r=>n.title(r),o=e.map(s),{joined:a,dials:i}=this.work.takeOut(e);this.work.tell(a.length>0?this.phrases.takenOut(o,a.map(({from:r,readers:l})=>({from:s(r),readers:l.map(s)})),i.map(s)):this.phrases.takenAway(o,i.map(s)))}unwire(e,n="input"){const s=this.work.now,o=La(s,e,n),a=s.wires.length-o.wires.length;if(a===0)return;const i=this.pinSaid(e.node,e.pin,n);this.edit(o),this.work.tell(n==="input"?this.phrases.unwired(i):this.phrases.unwiredOut(i,a))}duplicate(){if(this.selection.size===0)return;const{blueprint:e,ids:n}=iC(this.work.now,[...this.selection],30);this.choose(n),this.edit(e)}point(e,n){this.lightPointed(e);const s=e?this.work.now.nodes.find(i=>i.id===e):void 0;if(s&&n!==void 0)return this.signs.point(this.phrases.holdsBack(this.scene.title(s.id),this.scene.title(n)));const o=s&&this.setting.kit.kinds.get(s.kind);if(!s||!o)return this.signs.point(null);const a=this.work.now.wires.filter(i=>i.from.node===s.id).map(i=>this.pinSaid(i.to.node,i.to.pin,"input"));this.signs.point(o.role==="dial"?this.phrases.turns(s.title??this.phrases.bench.thisDial,a):this.phrases.comesFrom(s.title??o.title,o.title))}pointHow(e){const n=hn(this.work.now,this.setting.kit,e);if(n===null||n===e)return this.point(e);this.lightPointed(n),this.signs.point(this.phrases.worksOut(this.scene.title(e),this.scene.title(n)))}lightPointed(e){for(const[n,s]of this.views)s.element.classList.toggle("pointed",n===e)}bringIn(e){const n=this.scene.around([e]);return n?(this.choose([e]),this.camera.lookAt(n,this.canvas.getBoundingClientRect(),Jm),this.applyCamera(),this.canvas.scrollIntoView?.({block:"nearest",behavior:window.matchMedia?.("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}),!0):!1}find(e){this.bringIn(e)&&this.render()}trace(e){const n=hn(this.work.now,this.setting.kit,e);if(n===null){this.bringIn(e)&&this.work.tell(this.phrases.nothingWorksOut(this.scene.title(e)));return}this.bringIn(n)&&(this.traced={picture:e,by:n,said:this.phrases.workedOut(this.scene.title(e),n===e?null:this.scene.title(n))},this.work.tell(this.traced.said))}tracing(){const{traced:e}=this,n=e&&this.selection.size===1&&this.selection.has(e.by)&&this.gesture?.kind!=="wire"?Vl(this.blueprint,e.picture):null;return!e||!n||n.size===0?(e&&this.work.stopSaying(e.said),this.traced=null,null):{picture:e.picture,lit:n}}openMenu(e,n,s,o,a){this.closeMenu?.(),this.letGo();const i=this.canvas.getBoundingClientRect(),r=()=>{const f=Es(this.canvas),p=e??this.camera.toWorld(i.width/2-we.width/2,f.top+(f.bottom-f.top)/4);return{world:p,where:hl({left:p.x*this.camera.zoom+this.camera.x,top:p.y*this.camera.zoom+this.camera.y},i.width,f)}};let{world:l,where:h}=r();h.cramped&&i.height>0&&(this.canvas.scrollIntoView?.({block:"nearest",behavior:"instant"}),{world:l,where:h}=r(),h.cramped&&this.closePanel()&&({world:l,where:h}=r()));let c=!1;const[u]=a?[a.node]:!n&&this.selection.size===1?[...this.selection]:[],d=u!==void 0&&(a!==void 0||this.work.followable(u))?u:void 0,m=this.touching()?"fingers":"hand";this.menuSaid=d?this.phrases.choosingAfter[m](this.scene.title(d)):n?this.phrases.choosingNext[m]:this.phrases.choosing[m],this.showSigns(),this.closeMenu=qp(this.canvas,this.offeredKit(),{left:h.left,top:h.top,...i.height>0&&{height:h.height},side:h.side},n,f=>{c=!0;const p=this.add(f,l,{end:s,after:d,output:a?.pin,about:u});((f.kind.role==="note"?this.canvas.querySelector(`.wb-node[data-node="${p}"] textarea`):null)??this.canvas).focus({preventScroll:!0})},f=>{this.closeMenu=null,this.menuSaid=null,!c&&o?(this.unwire(o.to),this.saidBy=f??null):c||(this.preview=null),this.render()},f=>this.seenIn(f.name),this.phrases,()=>this.setting.told?.("search-none"))}offeredKit(){const{kit:e}=this.setting;return{kinds:new Map([...e.kinds].filter(([,n])=>this.work.offers(n))),types:e.types}}seenIn(e){if(!this.seen){this.seen=new Map;for(const n of this.setting.examples)for(const s of new Set(Un(n.text,this.setting.kit).blueprint.nodes.map(o=>o.kind)))this.seen.set(s,[...this.seen.get(s)??[],n.title])}return this.seen.get(e)??[]}add(e,n,{end:s,after:o,output:a,about:i}={}){if(o!==void 0){const p=this.work.putAfter(o,e.kind.name,this.stood,a);if(p)return this.stepPut(p,o,[]),p.added}const r=this.work.now,l=on(r,e.kind.name),h=e.kind.role==="note"&&!s?i:void 0,c=s&&e.pin?s.side==="output"?{after:[s],into:e.pin,at:n}:{before:s,out:e.pin,at:n}:h!==void 0?{below:h,at:n}:{at:n},u={id:l,kind:e.kind.name,..._s(this.scene,c,xt(e.kind)),values:{}};let d=Ra(r,u,h);s&&e.pin&&(d=bt(d,s.side==="output"?{from:{node:s.node,pin:s.pin},to:{node:l,pin:e.pin}}:{from:{node:l,pin:e.pin},to:{node:s.node,pin:s.pin}}));const m=s&&e.pin?s:void 0,f=this.phrases.added(e.kind.title,m?.side==="output"?[this.scene.title(m.node)]:[],m?.side==="input"?this.pinSaid(m.node,m.pin,"input"):void 0);return this.choose([l]),this.edit(d),this.reveal([l]),this.work.tell(f),l}reveal(e){const n=this.scene.around(e);n&&(this.camera.reveal(n,this.canvas.getBoundingClientRect(),Es(this.canvas)),this.applyCamera())}toggleText(){this.togglePanel("text",e=>ah(this.underBar,{text:this.work.text(),draft:this.work.draft,kit:this.setting.kit,chosen:[...this.selection]},{applied:n=>{this.preview=null;const s=this.work.rewrite(n,(o,a)=>kC(o,this.setting.kit,a,this.stood));s.length===this.work.now.nodes.length?this.fit():this.reveal(s)},kept:n=>this.work.keep(n)},e,this.phrases)),this.panels.kind==="text"&&this.setting.told?.("text")}togglePanel(e,n){const s=this.buttons[e];this.panels.toggle(e,n,o=>s.setAttribute("aria-expanded",String(o)))}async share(){const e=this.work.link();try{await this.setting.copy(e),this.work.tell(this.phrases.linkCopied)}catch{this.work.tell(e)}}toggleExamples(){const{work:e}=this;this.togglePanel("examples",n=>eh(this.underBar,e.examples,e.example,s=>this.open(s),n,s=>e.mine(s),{isYours:s=>e.isYours(s),rename:(s,o)=>this.rename(s,o),throwAway:s=>this.throwAway(s)}))}toggleNew(){const e=this.work.sources().map(n=>({kind:n.name,title:n.title,summary:n.summary,shelf:n.shelf}));this.togglePanel("new",n=>Tp(this.underBar,e,s=>this.begin(s),n))}begin(e){this.forgetHand(),this.work.begin(e),this.tellAbout(),this.focus.relabel(),this.choose(this.work.now.nodes.map(n=>n.id)),this.fit(),this.render()}pictured(e){this.fit(),this.focus.open&&this.board.reveal(e)}rename(e,n){this.work.rename(e,n),this.tellAbout(),this.focus.relabel()}throwAway(e){const n=e===this.work.example;n&&this.forgetHand(),this.work.throwAway(e),this.tellAbout(),n&&(this.focus.relabel(),this.fit())}toggleHelp(){this.togglePanel("help",e=>th(this.underBar,{label:"How to use it",lines:this.phrases.help,keys:this.phrases.keys},e))}touching(){return window.matchMedia?.("(pointer: coarse)").matches??!1}listen(){const e=this.canvas;e.addEventListener("pointerdown",n=>{this.pressedOn=n.target,this.pressedByFinger=n.pointerType==="touch",this.pressed(n)}),e.addEventListener("pointermove",n=>this.moved(n)),e.addEventListener("pointerup",n=>this.released(n)),e.addEventListener("pointercancel",n=>{this.pinches.delete(n.pointerId),this.dropGesture(),this.render()}),e.addEventListener("dblclick",n=>{const s=n.target===e,o=s?this.pressedOn??e:n.target,a=o instanceof Element?o:null;if(a?.closest(nf))return;if(a?.closest(".wb-title")&&!this.pressedByFinger){s&&this.views.get(a.closest(".wb-node")?.dataset.node??"")?.rename();return}n.stopPropagation();const i=e.getBoundingClientRect();this.camera.zoomAt(n.clientX-i.left,n.clientY-i.top,Kr),this.applyCamera()},{capture:!0}),this.element.addEventListener("wheel",n=>{n.timeStamp-this.wheeling.at>NC&&(this.wheeling.onCanvas=e.contains(n.target)),this.wheeling.at=n.timeStamp},{capture:!0,passive:!0}),e.addEventListener("wheel",n=>{if(n.target.closest(".wb-menu")||!this.wheeling.onCanvas)return;const s=e.getBoundingClientRect();if(n.ctrlKey||n.metaKey)n.preventDefault(),this.camera.zoomAt(n.clientX-s.left,n.clientY-s.top,Math.exp(-n.deltaY/300));else if(this.focus.open)n.preventDefault(),this.camera.panBy(-n.deltaX,-n.deltaY);else return;this.applyCamera()},{passive:!1}),e.addEventListener("pointerover",n=>{this.gesture||this.hovered(n.target,n.pointerType!=="touch")}),e.addEventListener("pointerleave",()=>{this.pointAtWire(null),this.gesture||this.signs.point(null)}),e.addEventListener("scroll",()=>{this.camera.panBy(-e.scrollLeft,-e.scrollTop),e.scrollLeft=0,e.scrollTop=0,this.applyCamera()}),this.element.addEventListener("keydown",n=>this.keyed(n))}pointOf(e){const n=this.canvas.getBoundingClientRect();return this.camera.toWorld(e.clientX-n.left,e.clientY-n.top)}pressed(e){const n=e.target,s=this.held?n.closest(".wb-node"):null;if(!s&&n.closest(nf)||e.pointerType==="touch"&&!this.focus.open)return;if(e.pointerType==="touch"&&(this.pinches.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.pinches.size===2)){this.gesture=null,this.preview=null;return}if(e.button!==0)return;this.closeMenu?.();const o=this.pointOf(e);if(this.held){const h=s?null:ha(this.scene,o,this.reachOf(e),c=>this.dotDrawn(c));this.gesture={kind:"aim",x:e.clientX,y:e.clientY,from:{x:this.camera.x,y:this.camera.y},moved:!1,on:s?.dataset.node??h?.node??null},this.canvas.setPointerCapture?.(e.pointerId),this.canvas.focus({preventScroll:!0});return}this.work.notice&&e!==this.saidBy&&this.work.tell("");const a=e.pointerType==="touch"?ha(this.scene,o,sf/this.camera.zoom,h=>h.side==="output"):null,i=n.closest(".wb-pin"),r=n.closest(".wb-node"),l=n.closest(".wb-wire-hit");if(this.chosenWire=null,a)this.grabPin(e,a,o);else if(i&&r?.dataset.node)this.grabPin(e,{node:r.dataset.node,pin:i.dataset.pin??"",side:i.dataset.side==="input"?"input":"output"},o);else if(r?.dataset.node){const h=r.dataset.node;e.shiftKey&&this.selection.has(h)?this.selection.delete(h):e.shiftKey?this.selection.add(h):this.selection.has(h)||(this.selection=new Set([h])),this.gesture={kind:"move",ids:[...this.selection],from:o,before:this.work.now,moved:!1}}else if(l?.dataset.to){const[h="",c=""]=l.dataset.to.split("\0");this.chosenWire=this.work.now.wires.find(u=>u.to.node===h&&u.to.pin===c)??null,this.selection.clear()}else e.shiftKey?this.gesture={kind:"marquee",from:o,at:o,base:new Set(this.selection)}:this.gesture={kind:"pan",x:e.clientX,y:e.clientY,from:{x:this.camera.x,y:this.camera.y},moved:!1};this.canvas.setPointerCapture?.(e.pointerId),this.canvas.focus({preventScroll:!0}),this.render()}grabPin(e,n,s){const o=this.work.now,a=l=>this.scene.declared(l.node,l.pin,l.side)?.type??"value";if(e.altKey){this.unwire({node:n.node,pin:n.pin},n.side);return}const i=n.side==="input"?o.wires.find(l=>l.to.node===n.node&&l.to.pin===n.pin):void 0,r={pressed:n,x:e.clientX,y:e.clientY,moved:!1};if(i){const l={node:i.from.node,pin:i.from.pin,side:"output"};this.preview=La(o,i.to,"input"),this.gesture={kind:"wire",end:l,type:a(l),at:s,detached:i,before:o,...r}}else this.gesture={kind:"wire",end:n,type:a(n),at:s,detached:null,before:o,...r};this.markFits(this.gesture.end)}markFits(e){const{kit:n}=this.setting,s=this.blueprint;this.canvas.classList.add("wiring");for(const[o,a]of this.views)for(const i of a.element.querySelectorAll(".wb-pin")){const r=i.dataset.pin??"",l=i.dataset.side,h=e.side==="output"&&l==="input"?{from:{node:e.node,pin:e.pin},to:{node:o,pin:r}}:e.side==="input"&&l==="output"?{from:{node:o,pin:r},to:{node:e.node,pin:e.pin}}:null;i.classList.toggle("fits",h!==null&&eo(s,n,h)===null),i.classList.toggle("held",o===e.node&&r===e.pin&&l===e.side)}}clearFits(){this.canvas.classList.remove("wiring");for(const e of this.canvas.querySelectorAll(".wb-pin.fits, .wb-pin.held"))e.classList.remove("fits","held")}moved(e){if(this.pinches.has(e.pointerId)){const o=[...this.pinches.values()];this.pinches.set(e.pointerId,{x:e.clientX,y:e.clientY});const a=[...this.pinches.values()],[i,r,l,h]=[o[0],o[1],a[0],a[1]];if(o.length===2&&i&&r&&l&&h){const c=this.canvas.getBoundingClientRect(),u=d=>({x:d.x-c.left,y:d.y-c.top});this.camera.pinch([u(i),u(r)],[u(l),u(h)]),this.applyCamera();return}}const n=this.gesture;if(!n)return;const s=this.pointOf(e);if(n.kind==="pan"||n.kind==="aim")n.moved||=Math.hypot(e.clientX-n.x,e.clientY-n.y)>(n.kind==="aim"?this.stillOf(e):3),this.camera.moveTo(n.from.x+e.clientX-n.x,n.from.y+e.clientY-n.y),this.applyCamera();else if(n.kind==="move"){const[o,a]=[Math.round(s.x-n.from.x),Math.round(s.y-n.from.y)];n.moved||=Math.abs(o)+Math.abs(a)>2,n.moved&&(this.preview=Km(n.before,n.ids,o,a),this.render())}else if(n.kind==="wire"){n.at=s,n.moved||=Math.hypot(e.clientX-n.x,e.clientY-n.y)>this.stillOf(e);const o=ha(this.scene,s,this.reachOf(e)),a=o&&this.wireBetween(n.end,o),i=a&&ef(this.blueprint,this.setting.kit,a,this.phrases);this.signs.point(a?i?this.phrases.notHere(i):this.phrases.letGoInto(this.pinSaid(a.to.node,a.to.pin,"input")):this.phrases.letGo),this.drawWires()}else{n.at=s;const[o,a]=[Math.min(n.from.x,s.x),Math.min(n.from.y,s.y)],[i,r]=[Math.max(n.from.x,s.x),Math.max(n.from.y,s.y)];this.selection=new Set([...n.base,...this.scene.within({x:o,y:a,width:i-o,height:r-a})]),Object.assign(this.marquee.style,{left:`${o*this.camera.zoom+this.camera.x}px`,top:`${a*this.camera.zoom+this.camera.y}px`,width:`${(i-o)*this.camera.zoom}px`,height:`${(r-a)*this.camera.zoom}px`}),this.marquee.hidden=!1,this.render()}}wireBetween(e,n){if(e.side===n.side)return null;const[s,o]=e.side==="output"?[e,n]:[n,e];return{from:{node:s.node,pin:s.pin},to:{node:o.node,pin:o.pin}}}released(e){this.pinches.delete(e.pointerId);const n=this.gesture;if(this.gesture=null,this.marquee.hidden=!0,this.held||this.clearFits(),!n)return;const s=n.kind!=="pan"&&n.kind!=="move"&&n.kind!=="marquee"&&!n.moved&&Math.hypot(e.clientX-n.x,e.clientY-n.y)<=this.stillOf(e);if(n.kind==="aim")s?n.on===null||n.on===this.held?.from.node?this.letGo():this.land(n.on):this.render();else if(n.kind==="wire"&&s)this.preview=null,n.pressed.side==="output"?this.hold(n.pressed):this.render();else if(n.kind==="pan"&&!n.moved)this.selection.clear(),this.render();else if(n.kind==="move"&&n.moved)this.edit(Km(n.before,n.ids,Math.round(this.pointOf(e).x-n.from.x),Math.round(this.pointOf(e).y-n.from.y)));else if(n.kind==="wire"){this.signs.point(null);const o=this.pointOf(e),a=ha(this.scene,o,this.reachOf(e)),i=a&&this.wireBetween(n.end,a);if(i){const r=ef(this.blueprint,this.setting.kit,i,this.phrases);r?(this.preview=null,this.work.tell(this.phrases.notWired(r))):(this.edit(bt(this.blueprint,i)),this.work.tell(this.phrases.wired(this.pinSaid(i.from.node,i.from.pin,"output"),this.pinSaid(i.to.node,i.to.pin,"input"))))}else a&&a.node===n.end.node&&a.pin===n.end.pin?(this.preview=null,this.render()):this.openMenu(o,{type:n.type,side:n.end.side},n.end,n.detached)}else this.render()}dotDrawn(e){const n=this.blueprint.nodes.find(s=>s.id===e.node);return e.side==="output"||this.setting.kit.kinds.get(n?.kind??"")?.role!=="dial"}stillOf(e){return e.pointerType==="touch"?of.finger:of.hand}reachOf(e){return e.pointerType==="touch"?Math.max(af,sf/this.camera.zoom):af}hold(e,n=!1){const s=this.outputSaid(e),o=this.touching()?"fingers":"hand";this.held={from:e,said:n?this.phrases.holdingOn[o](this.scene.title(e.node),s):this.phrases.holding[o](s)},this.canvas.classList.add("holding"),document.addEventListener("pointerdown",this.pressedAway,!0),this.render()}pressedAway=e=>{const n=e.target;!this.canvas.contains(n)&&!this.zoomGroup.contains(n)&&this.letGo()};letGo(){this.held&&(this.held=null,this.canvas.classList.remove("holding"),document.removeEventListener("pointerdown",this.pressedAway,!0),this.closeMenu?.(),this.clearFits(),this.render())}land(e){const{held:n}=this;if(!n)return;const s=cC(this.work.now,this.setting.kit,n.from,e,this.phrases);if(s.kind==="which")return this.askWhich(e,n.from,s.wires);if(this.letGo(),s.kind==="refused")return this.work.tell(this.phrases.notWired(s.why));if(s.kind==="there")return this.work.tell(this.phrases.readsAlready(this.scene.title(e),this.intoSaid(s.wire),this.outputSaid(n.from)));this.reads(s.wire)}askWhich(e,n,s){const o=this.scene.title(e),a=this.scene.around([e]),i=this.canvas.getBoundingClientRect(),r=Es(this.canvas),l=s.map(d=>{const m=this.work.now.wires.find(f=>f.to.node===d.to.node&&f.to.pin===d.to.pin);return{label:this.intoSaid(d),...m&&{said:this.phrases.which.inPlaceOf(this.outputSaid(m.from))}}}),h=(a?.x??0)*this.camera.zoom+this.camera.x,c=((a?.y??0)+we.header)*this.camera.zoom+this.camera.y,u={left:Math.max(4,Math.min(h,i.width-Jr.width-4)),top:Math.max(r.top+4,Math.min(c,r.bottom-Jr.head-l.length*Jr.row))};this.menuSaid=this.phrases.which[this.touching()?"fingers":"hand"](o),this.closeMenu=AC(this.canvas,u,this.phrases.which.asked(o,this.outputSaid(n)),l,d=>{const m=s[d];m&&this.reads(m)},()=>{this.closeMenu=null,this.menuSaid=null,this.letGo()}),this.showSigns()}reads(e){const n=this.outputSaid(e.from);this.edit(bt(this.work.now,e)),this.work.tell(this.phrases.readsNow(this.scene.title(e.to.node),this.intoSaid(e),n));const s=this.passedOn(e);s&&this.hold(s,!0)}passedOn(e){const n=this.work.now.nodes.find(i=>i.id===e.to.node),s=n&&this.setting.kit.kinds.get(n.kind),o=s?.inputs.find(i=>i.name===e.to.pin)?.type;if(!s||s.role!=="step"||s.inputs.filter(i=>i.type===o).length!==1)return null;const a=s.outputs.find(i=>i.type===o&&!this.scene.wiredOutOf(e.to.node).has(i.name));return a?{node:e.to.node,pin:a.name}:null}outputSaid(e){return(this.scene.nodes.find(s=>s.id===e.node)?.shape.outputs.size??0)>1?this.pinSaid(e.node,e.pin,"output"):this.scene.title(e.node)}intoSaid(e){return this.scene.declared(e.to.node,e.to.pin,"input")?.label??e.to.pin}keyed(e){const n=ih(e,this.keyedOn(e.target));if(n!==null){if(n==="let-go"){!e.defaultPrevented&&this.dismiss()&&e.preventDefault();return}this.gesture&&(this.dropGesture(),this.render()),n!=="fit"&&this.letGo(),e.preventDefault(),this.keyDoes[n]()}}keyedOn(e){const n=e instanceof Element?e:null,s=o=>{const a=n?.closest(o);return a!=null&&a!==this.element&&this.element.contains(a)};return s("[role=dialog]")?"panel":s("textarea, select, [contenteditable], input:not([type=checkbox]):not([type=radio]):not([type=range])")?"field":s("button, a[href], input")?"control":"canvas"}choose(e){this.selection=new Set(e),this.chosenWire=null}inputSaid(e,n,s){const o=e?.closest(".wb-row.wb-in")?.querySelector(".wb-pin")?.dataset.pin,a=o?this.work.editorsOf(s).get(o)?.hint:void 0;return o&&a?this.phrases.canBe(this.scene.declared(n,o,"input")?.label??o,a):null}hovered(e,n){const s=e,o=s?.closest(".wb-plus");if(o)return clearTimeout(this.pointedLeft),this.signs.point(o.title);const a=s?.closest(".wb-wire-hit")?.dataset.to;if(a){const[g="",w=""]=a.split("\0"),b=this.work.now.wires.find(v=>v.to.node===g&&v.to.pin===w);return n&&this.pointAtWire(b??null),this.signs.point(b?this.carried(b):null)}this.pointAtWire(null);const i=s?.closest(".wb-pin"),r=s?.closest(".wb-node")?.dataset.node,l=r?this.work.now.nodes.find(g=>g.id===r):void 0,h=l&&this.setting.kit.kinds.get(l.kind);if(!r||!h)return this.signs.point(null);if(!i)return this.signs.point(this.inputSaid(s,r,l)??this.phrases.node(h.title,h.summary));const c=i.dataset.pin??"",u=this.work.evaluation.get(r),d=i.dataset.side==="output"?"output":"input",m=this.scene.declared(r,c,d),f=m&&this.setting.kit.types.get(m.type),p=u?.state==="done"?d==="output"?u.outputs[c]:u.inputs[c]:void 0;this.signs.point(this.phrases.pin({name:m?.label??c,type:f?.label??"a value",side:d,...p!==void 0&&f&&{flowing:f.describe(p)},...m?.hint&&{hint:m.hint}}))}}let PC;function BC(t,e){if(typeof IntersectionObserver!="function")return e(),()=>{};const n=new IntersectionObserver(s=>{s.some(o=>o.isIntersecting)&&(n.disconnect(),e())},{rootMargin:"400px"});return n.observe(t),()=>n.disconnect()}function FC(t){for(let e=t.previousElementSibling;e;e=e.previousElementSibling)if(/^H[1-4]$/.test(e.tagName))return e.textContent;return null}function RC(t){try{const e=JSON.parse(t??"null");return typeof e?.typed=="string"&&typeof e?.over=="string"?{typed:e.typed,over:e.over}:null}catch{return null}}function DC(t){try{const e=JSON.parse(t??"[]"),n=s=>["title","slug","about","text"].every(o=>typeof s?.[o]=="string");return Array.isArray(e)?e.filter(n):[]}catch{return[]}}const WC=t=>fetch(t).then(e=>e.ok?e.text():Promise.reject(new Error(`${t}: ${e.status}`)));function HC(t,e=()=>!1,n=()=>{},s=()=>{},o={}){const a=o.told??(()=>{}),i=r=>{const l=s();return new LC(l?.plainTitles?{...r,kit:gg(r.kit)}:r,l)};return r=>{const l=n(),h=PC??=new oC(WC),c=[...document.querySelectorAll('.app[data-app="blueprint"]')];r.id||=`blueprint-${c.indexOf(r)+1}`;const u=c.map((W,se)=>eC(W.dataset.source??"").map(E=>E.title?E:{...E,title:FC(W)??`Blueprint ${se+1}`})),d=u[c.indexOf(r)]??[],m=new aC(()=>window.localStorage),f=`yours:${window.location.pathname}#${r.id}`,p=new Map;let g=null;const w=()=>g?[...g]:DC(m.get(f)).map(W=>{const se=p.get(W.slug);return!se||se.text!==W.text||se.about!==W.about?(p.set(W.slug,W),W):(se.title=W.title,se)}),b=W=>d.includes(W)?W.slug:w().includes(W)?`${r.id}-${W.slug}`:"",v=()=>[...d,...w()].find(W=>b(W)!==""&&`#${b(W)}`===decodeURIComponent(window.location.hash)),k=v(),x=new URLSearchParams(window.location.search),S=window.location.hash===`#${r.id}`||k?x.get("blueprint"):null,$=S?sC(S):null,M=$&&!k?x.get("name"):null,I=new Set(u.flat()),C=W=>`${window.location.pathname}#${I.has(W)?tC(W.text):`${r.id}:${W.slug}`}`,N=r.querySelector(".bp-board")?.innerHTML;let j=k??u.flat()[0],F=$&&!M?{example:j,text:$}:null;const G=(W,se,E=s())=>({kit:t,files:h,examples:u.flat(),start:W,...N&&{stillBoard:N},own:{get:P=>m.get(C(P)),set:(P,_)=>{F?.example===P&&(F=null),_===null?m.forget(C(P)):m.set(C(P),_)}},yours:{get:w,set:P=>{for(const le of P)p.set(le.slug,le);const _=P.length>0?JSON.stringify(P):null;_!==null?m.set(f,_):m.forget(f),g=m.get(f)===_?null:[...P]}},drafts:{get:P=>RC(m.get(`draft:${C(P)}`)),set:(P,_)=>_===null?m.forget(`draft:${C(P)}`):m.set(`draft:${C(P)}`,JSON.stringify(_))},opened:P=>{j=P;const _=b(P);_&&window.history.replaceState(window.history.state,"",`${window.location.pathname}#${_}`)},linkTo:(P,_)=>`${window.location.origin}${window.location.pathname}?blueprint=${nC(_)}${w().includes(P)?`&name=${encodeURIComponent(P.title)}`:""}#${d.includes(P)&&P.slug||r.id}`,copy:P=>navigator.clipboard.writeText(P),isOn:e,told:a,...E&&{words:E},...se&&{instead:se}});let T=l?.flag,B,q=()=>{};const H=d.filter(W=>W.slug).map(W=>y("span",{id:W.slug,class:"wb-anchor"})),D=W=>{B=W,r.replaceChildren(...H,W.element),W.placed(),q=BC(r,()=>{a(`woke-${T??"canvas"}`),W.wake()})},Z=()=>{if(T===void 0)return;o.choose?.(T,!1),a("canvas"),T=void 0;const W=r.contains(document.activeElement);q(),B.stop(),D(i(G({...j&&{example:j},...F&&F.example===j&&{text:F.text}}))),W&&B.element.querySelector(".wb-canvas")?.focus({preventScroll:!0})};D((l?.make??i)(G({...k&&{example:k},...$&&{text:$},...M&&{name:M}},l&&Z))),(k||M)&&(k&&d.includes(k)?document.getElementById(k.slug):r)?.scrollIntoView?.();const ae=()=>{const W=v();W&&B.open(W)};window.addEventListener("hashchange",ae);const z=W=>{const se=W.detail?.text;typeof se=="string"&&B.ask(se)};return r.addEventListener(ln,z),()=>{r.removeEventListener(ln,z),window.removeEventListener("hashchange",ae),q(),B.stop()}}}function qC(t,e,n={}){return{...GI(t),blueprint:HC(gw(t),e,()=>_I(t,e),()=>ZI(t,e),n)}}function bw(t){const n=t.trim().replace(/^[a-z]+:\/\/[^/]+/i,"").replace(/[?#].*$/,"").replace(/(?:^|\/)(?:README\.md|index\.html)$/,"").split("/").filter(s=>s!==""&&s!==".");return n.length===0?"/":`/${n.join("/")}/`}const zC={name:"read",description:"The words of one page of this site, as the markdown it is written in, and the pages under it. Nothing on the reader's screen moves.",inputSchema:{type:"object",properties:{path:{type:"string",description:"the page's address, e.g. /projects/rocket/ — or its whole URL"}},required:["path"],additionalProperties:!1},readOnly:!0,shows:!1,answer(t,{site:e}){const n=String(t.path??""),s=e.at(bw(n));if(!s)return{refused:`no page at ${n}: search finds pages by what they say`};const o=e.childrenOf(s.route).map(({route:a,title:i,summary:r})=>({path:a,title:i,summary:r}));return{summary:s.summary?`${s.title}: ${s.summary}`:s.title,data:{title:s.title,summary:s.summary,markdown:s.body,pages:o},route:s.route}}},GC=20,_C=3,rf=5,lf=(t,e)=>e.every(n=>t.toLowerCase().includes(n));function UC(t){const e=t.slice(0,rf).join(", ");return t.length>rf?`${e}…`:`${e}.`}const YC={name:"search",description:"The pages of this site that say every word of a query, the ones named for it first, each with its title, summary and the lines that say it. Nothing on the reader's screen moves.",inputSchema:{type:"object",properties:{query:{type:"string",description:"the words to look for; case does not matter"},under:{type:"string",description:"only the pages under this address, e.g. /projects/"}},required:["query"],additionalProperties:!1},readOnly:!0,shows:!1,answer(t,{site:e}){const n=String(t.query??"").trim();if(!n)return{refused:"query: say what to look for"};const s=n.toLowerCase().split(/\s+/),o=bw(String(t.under??"/")),a=e.pages.filter(d=>d.route.startsWith(o)),i=a.filter(d=>lf(`${d.route} ${d.title}`,s)),r=a.filter(d=>!i.includes(d)&&lf(`${d.summary}
${d.body}`,s)),l=[...i,...r],h=d=>d.body.split(`
`).map(Bt).filter(m=>s.some(f=>m.toLowerCase().includes(f))).slice(0,_C),c=l.slice(0,GC).map(d=>({path:d.route,title:d.title,summary:d.summary,lines:h(d)}));return{summary:l.length===0?`No page says "${n}".`:`${l.length} ${l.length===1?"page says":"pages say"} "${n}": ${UC(l.map(d=>d.title))}`,data:{pages:c}}}},JC=[zC,YC],KC=[{file:"book/index.md",markdown:`---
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

How to work on one is said in the editor's own help, which on the canvas
is under **?**, on its bar: first how to turn a dial, ask how a picture is
worked out, put in the next step, undo it and begin one of your own, then
the rest of what a hand does, and the keys last.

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
`}],hf="---";function VC(t){return(/^"(.*)"$/.exec(t)??/^'(.*)'$/.exec(t))?.[1]??t}function XC(t){const e=t.replace(/\r\n?/g,`
`).split(`
`);if(e[0]?.trim()!==hf)return{fields:{},body:t.trim()};const n=e.indexOf(hf,1);if(n<0)return{fields:{},body:t.trim()};const s={};for(const o of e.slice(1,n)){const a=o.indexOf(":");a<=0||(s[o.slice(0,a).trim()]=VC(o.slice(a+1).trim()))}return{fields:s,body:e.slice(n+1).join(`
`).trim()}}function ZC(t){const n=t.replace(/\.md$/,"").replace(/(^|\/)index$/,"");return n===""?"/":`/${n}/`}function cf(t){if(t==="/")return"/";const e=t.slice(0,-1);return e.slice(e.lastIndexOf("/")+1)}function QC(t){if(t==="/")return null;const e=t.slice(0,-1);return e.slice(0,e.lastIndexOf("/")+1)}function eN(t){const{fields:e,body:n}=XC(t.markdown),s=ZC(t.file);return{file:t.file,route:s,parent:QC(s),name:cf(s),title:e.title??cf(s),summary:e.summary??"",order:Number(e.order??"100"),body:n,fields:e}}function tN(t){return t.endsWith("/")?t:`${t}/`}function df(t,e){return t.order-e.order||t.name.localeCompare(e.name)}class nN{byRoute;linked;constructor(e){const n=e.map(eN),s=n.filter(o=>!o.fields.link).sort(df);this.byRoute=new Map(s.map(o=>[o.route,o])),this.linked=new Map(n.flatMap(o=>{const a=this.byRoute.get(tN(o.fields.link??""));return!o.fields.link||!a?[]:[[o.route,{...a,parent:o.parent,name:o.name,order:o.order,link:o.route}]]}))}get links(){return[...this.linked.values()].map(e=>({from:e.link,to:e.route}))}get pages(){return[...this.byRoute.values()]}at(e){const n=this.linked.get(e);return this.byRoute.get(n?n.route:e)}childrenOf(e){return[...this.pages,...this.linked.values()].filter(n=>n.parent===e).sort(df)}trailTo(e){const n=this.at(e);return n?n.parent===null?[n]:[...this.trailTo(n.parent),n]:[]}}const tn=new nN(KC),Us="off",Ps=t=>[...t.choices??["on"],Us];function Ol(t,e){return t.choices?t.choices.find(n=>e.isOn(`${t.name}=${n}`))??Us:e.isOn(t.name)?"on":Us}function sN(t,e,n){if(!t.choices)return e.set(t.name,n==="on");for(const s of t.choices)e.set(`${t.name}=${s}`,s===n)}const oN=t=>`${t.slice(0,-1).join(", ")} or ${t.at(-1)}`;function uf(t,e){if(t.length===0)return{text:"No flags to try just now."};const n=Math.max(...t.map(r=>r.name.length)),s=t.map(r=>Ps(r).map(l=>l===Ol(r,e)?`[${l}]`:` ${l} `).join("")),o=Math.max(...s.map(r=>r.length)),a=t.map((r,l)=>`${r.name.padEnd(n)}  ${s[l].padEnd(o)}  ${r.description}`),i=t.map(r=>{const l=Ps(r).map(h=>h===Ol(r,e)?`<strong aria-current="true">${A(h)}</strong>`:`<a href="#" data-run="flags ${r.name} ${h}" title="flags ${r.name} ${h}">${A(h)}</a>`).join(" ");return`<dt>${A(r.name)} <span class="switch">${l}</span></dt><dd>${A(r.description)}</dd>`});return{text:a.map(r=>r.trimEnd()).join(`
`),html:`<dl class="help flags">${i.join("")}</dl>`}}function aN(t,e){return{name:"flags",usage:"flags [name [on|off|a choice]]",description:"list the trials this site can be switched into, or switch one",run(n,[s,o]){if(s===void 0)return uf(t,e);const a=t.find(i=>i.name===s);return a?o!==void 0&&!Ps(a).includes(o)?{text:`flags: ${s}: choose ${oN(Ps(a))}`,error:!0}:(sN(a,e,o??(Ol(a,e)===Us?Ps(a)[0]:Us)),uf(t,e)):{text:`flags: ${s}: no such flag. Try flags`,error:!0}}}}function iN(t,e,n){return t.flatMap(s=>{if(s.trial===void 0||s.choices||e.chosen(s.name))return[];let o=e.drawn(s.name);return o===void 0&&(o=n()<s.trial,e.draw(s.name,o)),[{name:s.name,on:o}]})}function rN(t,e,n){t.set(e,n);const s=new URLSearchParams(window.location.search),o=e.replace(/=.*/,"");if(!s.has(o))return;s.delete(o);const a=s.toString();window.history.replaceState(window.history.state,"",`${window.location.pathname}${a?`?${a}`:""}${window.location.hash}`)}function lN(t,e){const n=new URLSearchParams(e),s={};for(const{name:o,choices:a}of t){const i=n.get(o);if(i!==null){if(!a)(i==="on"||i==="off")&&(s[o]=i==="on");else if(i==="off"||a.includes(i))for(const r of a)s[`${o}=${r}`]=r===i}}return s}const hN=["dial","traced","choice","step-added","step-feeds-answer","answer-moved","step-removed","trouble","search-none","undo","reset","own","example","full","text","canvas"];function cN(t,e){const n=new Set(t.flatMap(a=>Object.keys(a.benches??{}))),s=new Set([...hN,"woke-canvas",...[...n].map(a=>`woke-${a}`)]),o=e.filter(a=>n.has(a.name)).map(a=>`${a.name}-${a.on?"on":"off"}`);return a=>s.has(a)?[rn("blueprint",a),...o.map(i=>rn(i,"blueprint",a))]:[]}function dN(t){if(t.includes("--help"))return{help:!0};const e={};for(let n=0;n<t.length;n+=1){const s=t[n]??"";if(!s.startsWith("--"))return{error:`${s}: options are written --name value`};const o=s.indexOf("=");if(o>0){e[s.slice(2,o)]=s.slice(o+1);continue}const a=t[n+1];if(a===void 0)return{error:`${s} needs a value`};e[s.slice(2)]=a,n+=1}return{given:e}}const uN=t=>"choices"in t?t.choices.map(Rn).join("|"):"n",mN=t=>"choices"in t?Rn(t.initial):`${t.min} to ${t.max}, ${t.initial}`;function fN(t){const e=[t.name,...t.parameters.map(o=>`[--${o.name} ${uN(o)}]`)].join(" "),n=Math.max(...t.parameters.map(o=>o.name.length+2)),s=t.parameters.map(o=>`  ${`--${o.name}`.padEnd(n)}  ${o.description} (${mN(o)})`);return[e,`  ${t.summary}`,"",...s].join(`
`)}function pN(t){return{name:t.name,usage:`${t.name} [--help] [--option n]...`,description:t.summary,run(e,n){const s=dN(n);if("help"in s)return{text:fN(t)};const o="error"in s?s:vh(t,s.given);if("error"in o)return{text:`${t.name}: ${o.error}`,error:!0};const a=t.run(o.values);return{text:a.text,html:`<div class="app program-out">${a.html}</div>`}}}}function gN(t){return[...t.flatMap(e=>e.commands??[]),...t.flatMap(e=>e.programs??[]).map(pN)]}const wN=40,yN=8;function bN(t){const e=new Map;for(const n of t.kinds.values())e.set(n.shelf,[...e.get(n.shelf)??[],`${n.name}(${n.inputs.map(s=>s.name).join(", ")})`]);return[...e].map(([n,s])=>`${n}: ${s.join(", ")}`).join(". ")}const mf=t=>typeof t=="number"&&Number.isFinite(t)?Number(t.toPrecision(5)):t;async function vN(t,e,n){const{blueprint:s}=Un(t,e),o=new Map,a=r=>{if(!o.has(r))throw new Za(r);const l=o.get(r);if(l==null)throw new Error(`there is no ${r}`);return l};let i=Fa(s,e,{read:a});for(let r=0;r<yN;r+=1){const l=[...new Set([...i.values()].flatMap(h=>h.state==="waiting"?[h.path]:[]))];if(l.length===0)break;await Promise.all(l.map(h=>n(h).then(c=>{o.set(h,c)},()=>{o.set(h,null)}))),i=Fa(s,e,{read:a},i)}return{blueprint:s,evaluation:i}}function kN(t){return{name:"blueprint",description:`Runs a blueprint: a small dataflow program over this site's data — the Meteocat's weather stations, the Generalitat's NO2 measuring points, this site's own source code as a graph and its history, and its simulations — written as text, one node a line: \`name = kind "Title" input: value input: value\`. A value that names another node, or \`node.output\`, is a wire from it; other values are written as they are, quoted if they have spaces. Tables flow along most wires, so the steps, statistics and pictures work on every source alike. For example: \`heat = weather-months station: WU\` / \`air = no2-months station: 08015021\` / \`both = join left: heat right: air\` / \`season = season table: both by: month\` / \`correlation table: season x: tx y: no2\`. Words of your own go on it as on the page: under a picture, as its last input, \`caption: "Faint: not measured whole."\`; and anywhere among the pictures, where the blueprint has it, in a note, \`note text: "Turn the station: the bars move."\`. Answers with what each node said, the numbers it gave, the tables it drew and the words said under its picture, and can show it to the reader on the blueprints page. The kinds: ${bN(t)}.`,inputSchema:{type:"object",properties:{text:{type:"string",description:"the blueprint, one node a line, as in the examples on /projects/blueprints/"}},required:["text"],additionalProperties:!1},readOnly:!0,shows:!0,async answer(e,{site:n,read:s}){const o=String(e.text??""),{problems:a}=Un(o,t);if(a.length>0)return{refused:a.map(d=>`line ${d.line}: ${d.message}`).join("; ")};const{blueprint:i,evaluation:r}=await vN(o,t,s);if(i.nodes.length===0)return{refused:"the blueprint has no nodes: write one a line, as `heat = weather-months station: WU`"};const l=(d,m)=>{const f=r.get(d),p=f?.state==="blocked"?i.nodes.find(g=>g.id===f.by):void 0;return $t(f,m,p&&(p.title??t.kinds.get(p.kind)?.title??p.kind))},h=i.nodes.map(d=>{const m=t.kinds.get(d.kind),f=r.get(d.id),p=l(d.id,d.kind),g=f?.state==="done"?Object.fromEntries(Object.entries(f.outputs).filter(([,v])=>typeof v=="number").map(([v,k])=>[v,mf(k)])):{},w=m?.role==="paint"&&f?.state==="done"?f.inputs.table:void 0,b=f?.state==="done"?f.painting?.words:void 0;return{id:d.id,kind:d.kind,...d.title&&{title:d.title},[p.trouble?"problem":"said"]:p.said,...Object.keys(g).length>0&&{numbers:g},...b&&{words:b},...w?.columns&&{table:{columns:w.columns.map(v=>v.unit?`${v.name} (${v.unit})`:v.name),rows:w.rows.slice(0,wN).map(v=>w.columns.map(k=>mf(v[k.name]??null))),totalRows:w.rows.length}}}}),c=i.nodes.flatMap(d=>{const m=t.kinds.get(d.kind)?.role,f=l(d.id,d.kind);return m==="paint"||m==="statistic"||f.trouble?[`${d.title??d.id}: ${f.said}`]:[]}),u=Qa(n,"blueprint")?.route;return{summary:c.join("; ")||"The blueprint ran; nothing in it paints or sums up.",data:{nodes:h},...u!==void 0&&{route:u},show:{app:"blueprint",values:{text:o}}}}}}function $N(t){const e=`${t.label}: ${t.description}`;return"choices"in t?{type:"string",enum:t.choices,default:t.initial,description:e}:{type:"number",minimum:t.min,maximum:t.max,default:t.initial,description:e}}function xN(t){return{type:"object",properties:Object.fromEntries(t.parameters.map(n=>[n.name,$N(n)])),required:[],additionalProperties:!1}}function SN(t){return{name:t.name,description:`${t.summary}.`,inputSchema:xN(t),readOnly:!0,shows:!0,answer(e,{site:n}){const s=vh(t,e);if("error"in s)return{refused:s.error};const{text:o,data:a}=t.run(s.values),i=Qa(n,t.name)?.route;return{summary:o,data:a,...i!==void 0&&{route:i},show:{app:t.name,values:s.values}}}}}function TN(t){return[...t.flatMap(e=>e.programs??[]).map(SN),...t.flatMap(e=>e.tools??[]),kN(gw(t))]}function ff(){const t=It.flatMap(k=>k.flags??[]),e=new aE;for(const[k,x]of Object.entries(lN(t,window.location.search)))e.set(k,x);const n=iN(t,e,Math.random),s=k=>`${k.name}-${k.on?"on":"off"}`;for(const k of n)Pn(rn("trial",s(k)));document.addEventListener("click",k=>{const x=k.target?.closest("main a[href]");if(!x||window.location.pathname!=="/"||n.length===0)return;const S=x.host===window.location.host?x.pathname:x.href;for(const $ of n)Pn(rn(s($),"open",S))},{capture:!0});const o=[...mw,...gN(It),aN(t,e)],a=cN(It,n),r=qC(It,k=>e.isOn(k),{told:k=>{for(const x of a(k))Pn(x)},choose:(k,x)=>rN(e,k,x)}),h=(k=>k.endsWith("/")?k:`${k}/`)(window.location.pathname),c=tn.at(h);let u=Pm(r,{site:tn}),d=qm(document),m=null;const f=oI(tn,(k,x)=>{u(),u=Pm(r,{site:tn}),d(),d=qm(document);for(const S of It)S.arrive?.(k);x||m?.moveTo(k.route)});if(m=jI(tn,c?h:"/",{moveTo:k=>f(k,{keep:!0}),clearPage:()=>{u(),u=()=>{},d(),d=()=>{},document.querySelector("main")?.replaceChildren()},commands:o,heard:k=>Pn(rn("command",o.some(x=>x.name===k)?k:"unknown"))}),c)for(const k of It)k.arrive?.(c);const w={run:k=>{m?.run(k)}};for(const k of It)k.install?.(w,{site:tn});const b=[...JC,...TN(It)],v=k=>fetch(k).then(x=>x.ok?x.text():Promise.reject(new Error(`${k}: ${x.status}`)));zI(iE(),{tools:b,site:tn,origin:window.location.origin,read:v,goTo:k=>f(k),run:k=>m?.run(k)??[]})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",ff):ff();
