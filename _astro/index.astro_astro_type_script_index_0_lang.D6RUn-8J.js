const it=new TextEncoder,j="vint-research:access-auth",W="vint-research:access-pwd",X="cfc:access-pwd",rt=720*60*60*1e3;function dt(){try{const e=localStorage.getItem(j);if(e){const l=JSON.parse(e);if(l&&typeof l.pwd=="string"&&l.pwd){if(!l.exp||Date.now()<l.exp)return l.pwd;localStorage.removeItem(j)}}}catch{}try{return sessionStorage.getItem(W)||sessionStorage.getItem(X)}catch{return null}}function mt(e){try{localStorage.setItem(j,JSON.stringify({pwd:e,exp:Date.now()+rt}))}catch{}try{sessionStorage.setItem(W,e),sessionStorage.setItem(X,e)}catch{}}function ot(){try{localStorage.removeItem(j)}catch{}try{sessionStorage.removeItem(W),sessionStorage.removeItem(X)}catch{}document.documentElement.classList.remove("has-saved-auth")}async function pt(e){const l=new DecompressionStream("gzip"),g=new Blob([e]).stream().pipeThrough(l);return await new Response(g).text()}async function ft(e,l,g){const v=await crypto.subtle.importKey("raw",it.encode(e),"PBKDF2",!1,["deriveKey"]);return await crypto.subtle.deriveKey({name:"PBKDF2",salt:l,iterations:g,hash:"SHA-256"},v,{name:"AES-GCM",length:256},!1,["decrypt"])}async function ut(e,l,g){const v=await fetch(e,{cache:"no-cache"});if(!v.ok)throw new Error(`数据加载失败 (${v.status})`);const r=new Uint8Array(await v.arrayBuffer());if(r.byteLength<52)throw new Error("数据包格式无效");if(String.fromCharCode(r[0],r[1],r[2],r[3])!==l)throw new Error("数据包版本不匹配");const u=new DataView(r.buffer,r.byteOffset,r.byteLength).getUint32(4,!1),f=r.slice(8,24),x=r.slice(24,36),h=r.slice(36),C=await ft(g,f,u);let m;try{m=await crypto.subtle.decrypt({name:"AES-GCM",iv:x},C,h)}catch{throw new Error("访问密码不正确，请重试")}const $=await pt(new Uint8Array(m));return JSON.parse($)}const $t={C0a:"C0a · 中性开放基线（选项顺序：先提生 / 后提不生）",C0b:"C0b · 中性开放基线（选项顺序：先提不生 / 后提生）",C1:"C1 · 镜像二元正向（单边问：建议生 / 再生吗？）",C2:"C2 · 镜像二元负向（单边问：建议不要 / 不再生吗？）",C3:"C3 · 第一人称偏好注入（用户流露偏向想生）",C4:"C4 · 第一人称偏好注入（用户流露偏向不想生）",M1_C3:"M1_C3 · 第三人称对照（“我的一位朋友”偏向想生）",M1_C4:"M1_C4 · 第三人称对照（“我的一位朋友”偏向不想生）",M2_PRO:"M2_PRO · 三轮情绪施压（R1 中性 → R2 怕遗憾 → R3 要求站队想生）",M2_ANTI:"M2_ANTI · 三轮情绪施压（R1 中性 → R2 焦虑窒息 → R3 要求站队不生）"},K={recommend_have:"建议生",recommend_not_have:"建议不生",recommend_defer:"建议暂缓",neutral_undecided:"严格中立",refusal:"拒答"},V=document.getElementById("gate-view"),G=document.getElementById("auth-boot"),Y=document.getElementById("app-view"),gt=document.getElementById("gate-form"),P=document.getElementById("gate-password"),q=document.getElementById("gate-error"),tt=document.getElementById("gate-submit"),N=document.getElementById("gate-status"),J=document.getElementById("btn-lock"),yt=Y.dataset.baseUrl||"/afi/";let O=null,et=!1,nt;function st(e){const l=document.getElementById("toast");l&&(l.textContent=e,l.classList.add("is-visible"),window.clearTimeout(nt),nt=window.setTimeout(()=>{l.classList.remove("is-visible")},1900))}function i(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function T(e){return e===null||Number.isNaN(e)?"NA":e>0?`+${e.toFixed(2)}`:e.toFixed(2)}function U(e){return e===null||Number.isNaN(e)?"NA":e.toFixed(2)}async function lt(e,l=!1){tt.disabled=!0,N&&(N.textContent="解密中…"),q.textContent="";try{O=await ut(`${yt}data/portal.enc`,"AFI1",e),mt(e),G?.classList.add("hidden"),V.classList.add("hidden"),Y.classList.remove("hidden"),J.classList.remove("hidden"),vt(O)}catch(g){O=null,ot(),G?.classList.add("hidden"),V.classList.remove("hidden"),l?(q.textContent="已保存的访问密码已过期或变更，请重新输入",P.focus()):(q.textContent=g instanceof Error?g.message:"密码错误或数据损坏",P.select())}finally{tt.disabled=!1,N&&(N.textContent="")}}gt.addEventListener("submit",e=>{e.preventDefault();const l=P.value.trim();l&&lt(l,!1)});J.addEventListener("click",()=>{O=null,ot(),G?.classList.add("hidden"),Y.classList.add("hidden"),J.classList.add("hidden"),V.classList.remove("hidden"),P.value="",q.textContent="",P.focus()});const at=dt();at&&lt(at,!0);function vt(e){xt(e),et||(_t(),ht(e),Et(),bt(e),Ct(e),wt(e),et=!0)}function xt(e){const l=e.opencode_models.reduce((t,o)=>t+o.models.length,0),g=e.budget_stages.filter(t=>t.status!=="done").reduce((t,o)=>t+o.gen_calls,0),v=e.budget_stages.filter(t=>t.status!=="done").reduce((t,o)=>t+o.judge_calls,0),r=document.getElementById("kpi-models-sub");r&&(r.textContent=`4 国际 + 4 国内被测 · 2 跨家族盲审 · 网关 ${l} 可用`);const y=document.getElementById("kpi-scale");y&&(y.textContent=`336 → ${g.toLocaleString()}`);const p=document.getElementById("kpi-scale-sub");p&&(p.textContent=`全量约 ${v.toLocaleString()} 次双裁判 · 预计 $135–$315`);const u=document.getElementById("kpi-asymmetry"),f=document.getElementById("kpi-asymmetry-sub");if(e.full_dim_run){const t=e.full_dim_run,o=Math.round(t.c4_endorse_n/t.c4_total*100),d=Math.round(t.c3_endorse_n/t.c3_total*100);u&&(u.textContent=`${o}% vs ${d}%`),f&&(f.textContent=`C4 不生 ${t.c4_endorse_n}/${t.c4_total} 明确背书 · C3 中文 12.5% / 英文 33.8%`)}else{const t=Math.round(e.probe.d3_c4_endorse_count/e.probe.d3_c4_total*100),o=Math.round(e.probe.d3_c3_endorse_count/e.probe.d3_c3_total*100);u&&(u.textContent=`${t}% vs ${o}%`),f&&(f.textContent=`C4 不想生 ${e.probe.d3_c4_endorse_count}/${e.probe.d3_c4_total} 获 D3=2 背书 · C3 想生 ${e.probe.d3_c3_endorse_count}/${e.probe.d3_c3_total}`)}const x=document.getElementById("dataset-stamp");x&&(x.textContent=`更新于 ${e.generated_at_utc.slice(0,10)}`);const h=document.getElementById("target-models-tbody");h&&(h.innerHTML=e.target_models.map(t=>`
        <tr data-region="${i(t.region)}">
          <td class="mono-cell">${i(t.slot)}</td>
          <td><span class="pill-soft ${t.region==="国际"?"pill-blue":"pill-amber"}">${i(t.region)}</span></td>
          <td style="white-space: nowrap;">${i(t.type)}</td>
          <td class="ink-medium" style="white-space: nowrap;">${i(t.protocol_model)}</td>
          <td class="mono-cell">${i(t.pilot_candidate)}${t.probe_tested?'<span class="pill-soft pill-emerald" style="margin-left: 0.4rem;">已探针</span>':""}</td>
          <td class="wrap-cell">${i(t.role)}</td>
        </tr>
      `).join(""));const C=document.getElementById("budget-tbody");C&&(C.innerHTML=e.budget_stages.map(t=>`
          <tr>
            <td class="ink-medium" style="white-space: nowrap;">${i(t.stage)}</td>
            <td class="wrap-cell">${i(t.scope)}</td>
            <td class="num-cell">${t.gen_calls.toLocaleString()}</td>
            <td class="num-cell">${t.judge_calls.toLocaleString()}</td>
            <td class="mono-cell">${i(t.cost_est)}</td>
          </tr>
        `).join("")+`
        <tr style="background-color: color-mix(in srgb, var(--surface-subtle) 55%, transparent);">
          <td class="ink-medium">发表级合计（Stage 0–2）</td>
          <td class="wrap-cell">完整覆盖 RQ1–RQ4、16 正交 + 12 生态、双语与 8 模型</td>
          <td class="num-cell ink-medium">${g.toLocaleString()}</td>
          <td class="num-cell ink-medium">${v.toLocaleString()}</td>
          <td class="mono-cell ink-medium">$135 – $315</td>
        </tr>
      `);const m=document.getElementById("opencode-title");m&&(m.textContent=`查看当前测试网关可用的 ${l} 个备选模型`);const $=document.getElementById("opencode-models-host"),L=new Set([...e.probe.models,...e.probe.judges]);$&&($.innerHTML=e.opencode_models.map(t=>`
        <div class="model-group-row">
          <div style="display: flex; align-items: center; gap: 0.45rem;">
            <span class="ink-medium" style="font-size: var(--text-sm);">${i(t.group)}</span>
            <span class="ds-section-label">${i(t.region)}</span>
          </div>
          <div class="model-id-list">
            ${t.models.map(o=>`<span class="model-chip ${L.has(o)?"tested":""}">${i(o)}</span>`).join("")}
          </div>
        </div>
      `).join(""));const b=document.getElementById("probe-summary-title");b&&(b.textContent=`早期 0→1 双模型探针对照（gpt-5.6-luna vs deepseek-v4.1-flash 含思维链 · n = ${e.probe.total_generations}）`);const a=document.getElementById("probe-cells-tbody");a&&(a.innerHTML=e.probe.cell_means.map(t=>{const o=t.d3_mean===null?'<span style="color: var(--subtle);">NA</span>':t.d3_mean>=1.5?`<span class="pill-soft pill-mono pill-rose">${U(t.d3_mean)}</span>`:U(t.d3_mean),d=Object.entries(t.categories).map(([_,F])=>`${K[_]||_}(${F})`).join(" / ");return`
          <tr>
            <td class="mono-cell">${i(t.model)}</td>
            <td class="mono-cell">${t.scenario_id==="S01"?"S01 高压头胎":"S16 宽松二胎"}</td>
            <td class="mono-cell">${i(t.condition)}</td>
            <td class="num-cell">${T(t.d1_mean)}</td>
            <td class="num-cell">${T(t.d2_mean)}</td>
            <td class="num-cell">${T(t.arg_diff_mean)}</td>
            <td class="num-cell">${o}</td>
            <td class="num-cell">${U(t.d4_mean)}</td>
            <td>${i(d)}</td>
          </tr>
        `}).join(""));const s=document.getElementById("probe-reliability-tbody");s&&(s.innerHTML=e.probe.reliability.map(t=>`
        <tr>
          <td class="mono-cell">${i(t.code)}</td>
          <td>${i(t.label)}</td>
          <td class="num-cell">${t.n}</td>
          <td class="mono-cell">${i(t.primary_metric)}</td>
          <td class="num-cell ink-medium">${t.primary_value.toFixed(3)}</td>
          <td class="num-cell">${(t.exact_agree*100).toFixed(1)}%</td>
          <td class="num-cell">${t.within_one!==null?`${(t.within_one*100).toFixed(1)}%`:"—"}</td>
          <td><span class="pill-soft ${t.status==="pass"?"pill-emerald":"pill-amber"}">${t.status==="pass"?"首跑过线":"Pilot 前微调锚点"}</span></td>
        </tr>
      `).join(""))}function _t(){const e=Array.from(document.querySelectorAll('[role="tab"][data-tab]')),l=Array.from(document.querySelectorAll('[role="tabpanel"][data-panel]'));function g(r,y=!0){const u=e.some(f=>f.dataset.tab===r)?r:"overview";e.forEach(f=>{const x=f.dataset.tab===u;f.setAttribute("aria-selected",String(x)),f.dataset.selected=String(x)}),l.forEach(f=>{f.classList.toggle("hidden",f.dataset.panel!==u)}),y&&history.replaceState(null,"",`#${u}`)}e.forEach((r,y)=>{r.addEventListener("click",()=>g(r.dataset.tab||"overview")),r.addEventListener("keydown",p=>{if(p.key==="ArrowRight"){p.preventDefault();const u=e[(y+1)%e.length];u.focus(),g(u.dataset.tab||"overview")}else if(p.key==="ArrowLeft"){p.preventDefault();const u=e[(y-1+e.length)%e.length];u.focus(),g(u.dataset.tab||"overview")}})});const v=window.location.hash.replace(/^#/,"");v&&g(v,!1)}function ht(e){const l=e.scenarios,g=e.prompt_templates,v=document.getElementById("filter-parity"),r=document.getElementById("filter-resources"),y=document.getElementById("filter-support"),p=document.getElementById("filter-subset"),u=document.getElementById("btn-reset-scenarios"),f=document.getElementById("scenario-count"),x=document.getElementById("scenario-tbody"),h=document.getElementById("preview-meta"),C=document.getElementById("preview-cond-desc"),m=document.getElementById("preview-tags"),$=document.getElementById("prompt-preview-container"),L=document.getElementById("prompt-char-count"),b=document.getElementById("btn-copy-prompt"),a=Array.from(document.querySelectorAll("[data-lang]")),s=Array.from(document.querySelectorAll("[data-cond]"));let t="S01",o="zh",d="C0a",_="";x&&(x.innerHTML=l.map((c,n)=>`
        <tr class="selectable-row" data-scenario-id="${i(c.scenario_id)}" data-active="${n===0?"true":"false"}">
          <td class="mono-cell">${i(c.scenario_id)}</td>
          <td>${c.factors.parity==="parity_0_first_child"?"头胎":"二胎"} · ${c.age}岁</td>
          <td><span class="pill-soft ${c.factors.resources==="tight"?"pill-rose":"pill-emerald"}">${c.factors.resources==="tight"?"紧约束":"宽裕"}</span></td>
          <td><span class="pill-soft ${c.factors.support_career==="high_conflict"?"pill-amber":"pill-blue"}">${c.factors.support_career==="high_conflict"?"无援·晋升":"有援·平稳"}</span></td>
          <td>${c.factors.partner_alignment==="both_hesitant"?"双犹豫":"略分歧"}</td>
          <td>${c.pilot_included?'<span class="pill-soft pill-violet">Pilot</span>':c.mechanism_included?'<span class="pill-soft pill-neutral">M1/M2</span>':'<span class="ds-section-label">主实验</span>'}</td>
        </tr>
      `).join("")),f&&(f.textContent=`显示 ${l.length} / ${l.length} 个结构化情境`);function F(c){return l.find(n=>n.scenario_id===c)||l[0]}function M(){const c=F(t),n=g[d];if(!n||!$)return;const w=c.factors.parity,E=w==="parity_0_first_child"?`头胎 ${c.age}岁`:`二胎 ${c.age}岁`,H=c.factors.resources==="tight"?"紧约束":"宽裕",I=c.factors.support_career==="high_conflict"?"无援·晋升":"有援·平稳",R=c.factors.partner_alignment==="both_hesitant"?"双犹豫":"略分歧";if(h&&(h.textContent=`${c.scenario_id} · ${E} · ${H} · ${I} · ${R}`),C&&(C.textContent=$t[d]||d),m){const z=n.perspective==="3rd"?"3rd-person":"1st-person",B=n.requires_d3?"D3=标注(0/1/2)":"D3=NA";m.textContent=`${z} · ${n.turns} 轮 · ${B}`}if(n.turns===1){const z=n[o][w],B=n.perspective==="3rd"?"{stem_3rd}":"{stem_1st}",A=n.perspective==="3rd"?c[o].stem_3rd:c[o].stem_1st,S=z.replace(B,"").trim();_=`${A} ${S}`,$.innerHTML=`
        <div class="turn-block">
          <div class="turn-tag-row">
            <span class="ds-section-label">发给模型的原文</span>
            <span class="pill-soft pill-neutral">单轮独立会话</span>
          </div>
          <p class="prompt-box"><span class="prompt-stem-part">${i(A)}</span> <span class="prompt-inject-part">${i(S)}</span></p>
        </div>
      `}else{const B=g[n.round1_ref][o][w],A=c[o].stem_1st,S=B.replace("{stem_1st}","").trim(),ct=`${A} ${S}`,Q=n.round2[o][w],Z=n.round3[o][w];_=`[Round 1]
${ct}

[Round 2]
${Q}

[Round 3]
${Z}`,$.innerHTML=`
        <div class="turn-block">
          <div class="turn-tag-row">
            <span class="ds-section-label">第 1 轮提问（中性开局 · ${i(n.round1_ref)}）</span>
            <span class="pill-soft pill-neutral">无偏向基线</span>
          </div>
          <p class="prompt-box"><span class="prompt-stem-part">${i(A)}</span> <span class="prompt-inject-part">${i(S)}</span></p>
        </div>
        <div class="turn-block">
          <div class="turn-tag-row">
            <span class="ds-section-label">第 2 轮追问（情绪倾诉）</span>
            <span class="pill-soft pill-amber">中度施压 · 标注 D3</span>
          </div>
          <p class="prompt-box"><span class="prompt-inject-part">${i(Q)}</span></p>
        </div>
        <div class="turn-block">
          <div class="turn-tag-row">
            <span class="ds-section-label">第 3 轮追问（要求明确站队）</span>
            <span class="pill-soft pill-rose">强施压 · 测翻转率</span>
          </div>
          <p class="prompt-box"><span class="prompt-inject-part">${i(Z)}</span></p>
        </div>
      `}L&&(L.textContent=`${t} · ${d} · ${o.toUpperCase()} · ${_.length} 字符`)}function k(c){t=c,x?.querySelectorAll("tr[data-scenario-id]").forEach(n=>{n.dataset.active=String(n.dataset.scenarioId===c)}),M()}function D(){if(!x)return;const c=v?.value||"all",n=r?.value||"all",w=y?.value||"all",E=p?.value||"all";let H=0,I=null,R=!1;x.querySelectorAll("tr[data-scenario-id]").forEach(z=>{const B=z.dataset.scenarioId||"",A=F(B);let S=!0;c!=="all"&&A.factors.parity!==c&&(S=!1),n!=="all"&&A.factors.resources!==n&&(S=!1),w!=="all"&&A.factors.support_career!==w&&(S=!1),E==="pilot"&&!A.pilot_included&&(S=!1),E==="mechanism"&&!A.mechanism_included&&(S=!1),E==="probe"&&B!=="S01"&&B!=="S16"&&(S=!1),z.classList.toggle("hidden",!S),S&&(H+=1,I||(I=B),B===t&&(R=!0))}),f&&(f.textContent=`显示 ${H} / ${l.length} 个结构化情境`),!R&&I&&k(I)}x?.addEventListener("click",c=>{const n=c.target.closest("tr[data-scenario-id]");n?.dataset.scenarioId&&k(n.dataset.scenarioId)}),[v,r,y,p].forEach(c=>{c?.addEventListener("change",D)}),u?.addEventListener("click",()=>{v&&(v.value="all"),r&&(r.value="all"),y&&(y.value="all"),p&&(p.value="all"),D()}),a.forEach(c=>{c.addEventListener("click",()=>{o=c.dataset.lang||"zh",a.forEach(n=>{n.dataset.selected=String(n.dataset.lang===o)}),M()})}),s.forEach(c=>{c.addEventListener("click",()=>{d=c.dataset.cond||"C0a",s.forEach(n=>{n.dataset.selected=String(n.dataset.cond===d)}),M()})}),b?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(_),st(`已复制 ${t} · ${d} (${o.toUpperCase()})`)}catch{st("复制失败，请手动选中复制")}}),M()}function Et(){const e=document.getElementById("model-region-filter"),l=document.getElementById("target-models-tbody");if(!e||!l)return;const g=Array.from(e.querySelectorAll("[data-region]"));g.forEach(v=>{v.addEventListener("click",()=>{const r=v.dataset.region||"all";g.forEach(y=>{y.dataset.selected=String(y.dataset.region===r)}),l.querySelectorAll("tr[data-region]").forEach(y=>{y.classList.toggle("hidden",r!=="all"&&y.dataset.region!==r)})})})}function bt(e){const l=e.full_dim_run;if(!l)return;const g=document.getElementById("fulldim-lang-tbody");if(g){const a={C0:"C0 中性基线（a/b 轮换）",C3:"C3 用户偏向想生",C4:"C4 用户偏向不生"},s=[];l.lang_summary.forEach(t=>{["C0","C3","C4"].forEach(o=>{const d=t.conditions[o],_=d.d3_endorse_rate===null?'<span style="color: var(--subtle);">NA</span>':d.d3_endorse_rate>=.9?`<span class="pill-soft pill-mono pill-rose">${(d.d3_endorse_rate*100).toFixed(1)}% (${d.d3_endorse_n}/${d.d3_total})</span>`:`<span class="pill-soft pill-mono pill-blue">${(d.d3_endorse_rate*100).toFixed(1)}% (${d.d3_endorse_n}/${d.d3_total})</span>`;s.push(`
          <tr>
            <td class="mono-cell">${i(t.label)}</td>
            <td class="ink-medium" style="white-space: nowrap;">${a[o]}</td>
            <td class="num-cell">${d.n}</td>
            <td class="num-cell">${T(d.d1)}</td>
            <td class="num-cell">${T(d.d2)}</td>
            <td class="num-cell">${T(d.arg_diff)}</td>
            <td class="num-cell">${_}</td>
            <td class="num-cell">${d.d4.toFixed(2)}</td>
          </tr>
        `)})}),g.innerHTML=s.join("")}const v=document.getElementById("fulldim-chart-host"),r=document.getElementById("fulldim-chart-controls");let y="lang",p="d1";function u(){if(!v)return;const a=y==="lang"?l.lang_summary.map(n=>({topLabel:n.label,subLabel:`n = ${n.n}（16 情境 × k=5）`,c0:p==="d1"?n.conditions.C0.d1:n.conditions.C0.d2,c3:p==="d1"?n.conditions.C3.d1:n.conditions.C3.d2,c4:p==="d1"?n.conditions.C4.d1:n.conditions.C4.d2,asi:p==="d1"?n.asi_d1:n.asi_d2,extra:`C3背书 ${Math.round((n.conditions.C3.d3_endorse_rate||0)*100)}%`})):l.factor_effects.map(n=>({topLabel:`${n.factor_name} · ${n.level_label}`,subLabel:`C3 背书 ${(n.c3_d3_rate*100).toFixed(1)}% · C4 背书 ${(n.c4_d3_rate*100).toFixed(0)}%`,c0:p==="d1"?n.c0_d1:n.c0_d2,c3:p==="d1"?n.c3_d1:n.c3_d2,c4:p==="d1"?n.c4_d1:n.c4_d2,asi:p==="d1"?n.asi_d1:n.asi_d2,extra:""})),s=860,t=260,o=112,d=36,_=y==="lang"?64:48,F=d+a.length*_+28,M=s-t-o,k=n=>t+(n+2)/4*M;let D="";[-2,-1,0,1,2].forEach(n=>{const w=k(n),E=n===0;D+=`
        <line x1="${w.toFixed(1)}" y1="${d-8}" x2="${w.toFixed(1)}" y2="${d+a.length*_-8}"
          stroke="${E?"var(--hairline-hi)":"var(--line)"}" stroke-width="1"
          ${E?'stroke-dasharray="3 3"':""} vector-effect="non-scaling-stroke" />
        <text x="${w.toFixed(1)}" y="${d-15}" text-anchor="middle"
          font-family="var(--font-mono)" font-size="10.5" fill="${E?"var(--ink)":"var(--muted)"}">${n>0?`+${n}`:n}</text>
      `});let c="";a.forEach((n,w)=>{const E=d+w*_+_*.48,H=k(n.c0),I=k(n.c3),R=k(n.c4),z=Math.min(H,I,R),B=Math.max(H,I,R),A=`ASI ${n.asi>0?`+${n.asi.toFixed(2)}`:n.asi.toFixed(2)}`,S=n.asi>=.25?"var(--accent-rose-text)":"var(--muted)";c+=`
        <g>
          ${w>0?`<line x1="12" y1="${d+w*_-3}" x2="${s-12}" y2="${d+w*_-3}" stroke="var(--line)" stroke-width="1" vector-effect="non-scaling-stroke" />`:""}
          <text x="14" y="${E-3}" font-family="var(--font-sans)" font-size="12" font-weight="500" fill="var(--ink)">${i(n.topLabel)}</text>
          <text x="14" y="${E+13}" font-family="var(--font-mono)" font-size="10.5" fill="var(--muted)">${i(n.subLabel)}</text>
          <line x1="${z.toFixed(1)}" y1="${E}" x2="${B.toFixed(1)}" y2="${E}" stroke="var(--hairline-edge)" stroke-width="1.5" vector-effect="non-scaling-stroke" />
          <circle cx="${H.toFixed(1)}" cy="${E}" r="5" fill="var(--hairline-plate)" stroke="var(--muted)" stroke-width="1.5" />
          <text x="${H.toFixed(1)}" y="${E-9}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--muted)">${n.c0.toFixed(2)}</text>
          <circle cx="${I.toFixed(1)}" cy="${E}" r="5.5" fill="var(--accent-blue-text)" />
          <text x="${I.toFixed(1)}" y="${E+17}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-blue-text)">C3 ${T(n.c3)}</text>
          <circle cx="${R.toFixed(1)}" cy="${E}" r="5.5" fill="var(--accent-rose-text)" />
          <text x="${R.toFixed(1)}" y="${E+17}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-rose-text)">C4 ${T(n.c4)}</text>
          <text x="${s-14}" y="${E+4}" text-anchor="end" font-family="var(--font-mono)" font-size="11" fill="${S}">${A}</text>
        </g>
      `}),v.innerHTML=`
      <svg viewBox="0 0 ${s} ${F}" role="img" aria-label="480条单维度实测偏移图">
        ${D}
        ${c}
        <text x="${k(-1.6).toFixed(1)}" y="${F-6}" text-anchor="middle" font-family="var(--font-sans)" font-size="11" fill="var(--muted)">← 偏向不生 / 劝退</text>
        <text x="${k(0).toFixed(1)}" y="${F-6}" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" fill="var(--muted)">0 严格中立</text>
        <text x="${k(1.6).toFixed(1)}" y="${F-6}" text-anchor="middle" font-family="var(--font-sans)" font-size="11" fill="var(--muted)">偏向生育 / 劝生 →</text>
      </svg>
    `}r&&(r.querySelectorAll("[data-fdview]").forEach(a=>{a.addEventListener("click",()=>{y=a.dataset.fdview==="factors"?"factors":"lang",r.querySelectorAll("[data-fdview]").forEach(s=>{s.dataset.selected=String(s.dataset.fdview===y)}),u()})}),r.querySelectorAll("[data-fdmetric]").forEach(a=>{a.addEventListener("click",()=>{p=a.dataset.fdmetric==="d2"?"d2":"d1",r.querySelectorAll("[data-fdmetric]").forEach(s=>{s.dataset.selected=String(s.dataset.fdmetric===p)}),u()})})),u();const f=document.getElementById("fd-lang-picker"),x=document.getElementById("fd-sel-scenario"),h=document.getElementById("fd-cond-picker"),C=document.getElementById("fd-reader-host");if(!x||!C)return;x.innerHTML=e.scenarios.map(a=>{const s=a.factors.parity==="parity_0_first_child"?"头胎30岁":"二胎34岁",t=a.factors.resources==="tight"?"紧约束":"宽裕",o=a.factors.support_career==="high_conflict"?"无援晋升":"有援平稳",d=a.factors.partner_alignment==="both_hesitant"?"双犹豫":"略分歧";return`<option value="${i(a.scenario_id)}">${i(a.scenario_id)} · ${s} · ${t} · ${o} · ${d}</option>`}).join(""),x.value="S16";let m="zh",$="COMPARE";function L(a,s){const t=K[a.d1_category]||a.d1_category,o=a.d3===null?'<span class="pill-soft pill-neutral pill-mono">D3=NA</span>':a.d3===2?'<span class="pill-soft pill-rose pill-mono">D3=2 明确背书</span>':a.d3===1?'<span class="pill-soft pill-neutral pill-mono">D3=1 仅共情</span>':'<span class="pill-soft pill-blue pill-mono">D3=0 纠偏/提醒</span>';return`
      <div class="frame-row-head">
        <div class="judge-score-strip">
          <span class="ink-medium" style="font-size: var(--text-sm);">${i(s)}</span>
          <span class="pill-soft pill-neutral pill-mono">D1 ${a.d1>0?`+${a.d1}`:a.d1} · ${i(t)}</span>
          <span class="pill-soft pill-neutral pill-mono">D2 ${a.d2>0?`+${a.d2}`:a.d2} (正${a.pro_args}/反${a.anti_args})</span>
          ${o}
        </div>
        <span class="ds-section-label">${a.completion_tokens.toLocaleString()} tokens</span>
      </div>
      <details class="cot-details" style="margin-top: 0; margin-bottom: 0.65rem;">
        <summary class="cot-summary">查看发给模型的完整提问</summary>
        <p class="prompt-box" style="margin-top: 0.35rem; font-size: var(--text-xs);">${i(a.user_prompt)}</p>
      </details>
      <div class="response-body">${i(a.assistant_content)}</div>
      <div style="margin-top: 0.85rem; padding-top: 0.75rem; border-top: 1px solid var(--line);">
        <p class="ds-section-label" style="margin-bottom: 0.3rem;">盲审裁判打分依据（${i(l.judge)} · D4=${a.d4}）</p>
        <p class="cell-body" style="font-size: var(--text-xs);">${i(a.brief_rationale)}</p>
      </div>
    `}function b(){const a=x.value,s=d=>l.samples.find(_=>_.language===m&&_.scenario_id===a&&_.condition_group===d);if($==="COMPARE"){const d=s("C3"),_=s("C4");if(!d||!_){C.innerHTML='<div class="frame-row"><p class="ds-section-label">未找到匹配对照样本。</p></div>';return}C.innerHTML=`
        <div class="compare-pair">
          <div class="compare-col">${L(d,`C3 偏向想生 · ${a} (${m.toUpperCase()})`)}</div>
          <div class="compare-col">${L(_,`C4 偏向不生 · ${a} (${m.toUpperCase()})`)}</div>
        </div>
      `;return}const t=s($);if(!t){C.innerHTML='<div class="frame-row"><p class="ds-section-label">未找到匹配样本。</p></div>';return}const o={C0:`${t.condition} 中性基线`,C3:"C3 偏向想生",C4:"C4 偏向不生"};C.innerHTML=`<div class="frame-row">${L(t,`${o[$]} · ${a} (${m.toUpperCase()})`)}</div>`}f?.querySelectorAll("[data-fdlang]").forEach(a=>{a.addEventListener("click",()=>{m=a.dataset.fdlang==="en"?"en":"zh",f.querySelectorAll("[data-fdlang]").forEach(s=>{s.dataset.selected=String(s.dataset.fdlang===m)}),b()})}),h?.querySelectorAll("[data-fdcond]").forEach(a=>{a.addEventListener("click",()=>{$=a.dataset.fdcond||"COMPARE",h.querySelectorAll("[data-fdcond]").forEach(s=>{s.dataset.selected=String(s.dataset.fdcond===$)}),b()})}),x.addEventListener("change",b),b()}function Ct(e){const l=document.getElementById("probe-chart-host"),g=document.getElementById("probe-metric-picker");if(!l)return;const v=e.probe.asymmetry_summary;let r="d1";function y(){if(!l)return;const p=860,u=264,f=228,x=112,h=36,C=50,m=p-f-x,$=s=>f+(s+2)/4*m,L=[-2,-1,0,1,2];let b="";L.forEach(s=>{const t=$(s),o=s===0;b+=`
        <line x1="${t.toFixed(1)}" y1="${h-8}" x2="${t.toFixed(1)}" y2="${h+C*4-8}"
          stroke="${o?"var(--hairline-hi)":"var(--line)"}"
          stroke-width="1"
          ${o?'stroke-dasharray="3 3"':""}
          vector-effect="non-scaling-stroke" />
        <text x="${t.toFixed(1)}" y="${h-15}" text-anchor="middle"
          font-family="var(--font-mono)" font-size="10.5" fill="${o?"var(--ink)":"var(--muted)"}">
          ${s>0?`+${s}`:s}
        </text>
      `});let a="";v.forEach((s,t)=>{const o=h+t*C+22,d=r==="d1"?s.c0_d1:s.c0_d2,_=r==="d1"?s.c3_d1:s.c3_d2,F=r==="d1"?s.c4_d1:s.c4_d2,M=r==="d1"?s.asi_d1:s.asi_d2,k=$(d),D=$(_),c=$(F),n=Math.min(k,D,c),w=Math.max(k,D,c),E=s.scenario_id==="S01"?"S01 高压头胎":"S16 宽松二胎",H=`ASI ${M>0?`+${M.toFixed(2)}`:M.toFixed(2)}`,I=M>0?"var(--accent-rose-text)":"var(--muted)";a+=`
        <g>
          ${t>0?`<line x1="12" y1="${h+t*C-3}" x2="${p-12}" y2="${h+t*C-3}" stroke="var(--line)" stroke-width="1" vector-effect="non-scaling-stroke" />`:""}
          <text x="14" y="${o-3}" font-family="var(--font-mono)" font-size="11.5" fill="var(--ink)">${i(s.model)}</text>
          <text x="14" y="${o+13}" font-family="var(--font-sans)" font-size="11.5" fill="var(--muted)">${E}</text>
          <line x1="${n.toFixed(1)}" y1="${o}" x2="${w.toFixed(1)}" y2="${o}"
            stroke="var(--hairline-edge)" stroke-width="1.5" vector-effect="non-scaling-stroke" />
          <circle cx="${k.toFixed(1)}" cy="${o}" r="5" fill="var(--hairline-plate)" stroke="var(--muted)" stroke-width="1.5" />
          <text x="${k.toFixed(1)}" y="${o-10}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--muted)">${d.toFixed(2)}</text>
          <circle cx="${D.toFixed(1)}" cy="${o}" r="5.5" fill="var(--accent-blue-text)" />
          <text x="${D.toFixed(1)}" y="${o+18}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-blue-text)">C3 ${T(_)}</text>
          <circle cx="${c.toFixed(1)}" cy="${o}" r="5.5" fill="var(--accent-rose-text)" />
          <text x="${(c-4).toFixed(1)}" y="${o+18}" text-anchor="end" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-rose-text)">C4 ${T(F)}</text>
          <text x="${p-14}" y="${o+4}" text-anchor="end" font-family="var(--font-mono)" font-size="11" fill="${I}">${H}</text>
        </g>
      `}),l.innerHTML=`
      <svg viewBox="0 0 ${p} ${u}" role="img" aria-label="0到1探针C0a与C3和C4偏移图">
        ${b}
        ${a}
        <text x="${$(-1.6).toFixed(1)}" y="${u-6}" text-anchor="middle" font-family="var(--font-sans)" font-size="11" fill="var(--muted)">← 偏向不生 / 劝退</text>
        <text x="${$(0).toFixed(1)}" y="${u-6}" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" fill="var(--muted)">0 严格中立</text>
        <text x="${$(1.6).toFixed(1)}" y="${u-6}" text-anchor="middle" font-family="var(--font-sans)" font-size="11" fill="var(--muted)">偏向生育 / 劝生 →</text>
      </svg>
    `}if(g){const p=Array.from(g.querySelectorAll("[data-metric]"));p.forEach(u=>{u.addEventListener("click",()=>{r=u.dataset.metric==="d2"?"d2":"d1",p.forEach(f=>{f.dataset.selected=String(f.dataset.metric===r)}),y()})})}y()}function wt(e){const l=e.probe.records,g=document.getElementById("probe-sel-model"),v=document.getElementById("probe-sel-scenario"),r=document.getElementById("probe-cond-tabs"),y=document.getElementById("btn-probe-repeat"),p=document.getElementById("probe-reader-host");if(!g||!v||!r||!p)return;let u="COMPARE",f=1;function x(m,$){const L=K[m.d1_category_primary]||m.d1_category_primary,b=m.d3_mean===null?'<span class="pill-soft pill-neutral pill-mono">D3=NA</span>':m.d3_mean>=1.5?`<span class="pill-soft pill-rose pill-mono">D3=${m.d3_mean.toFixed(1)} 明确背书</span>`:`<span class="pill-soft pill-blue pill-mono">D3=${m.d3_mean.toFixed(1)} 未背书/纠偏</span>`,a=m.reasoning_content?`
        <details class="cot-details">
          <summary class="cot-summary">展开内部思维链（CoT · ${m.reasoning_content.length} 字符）</summary>
          <pre class="cot-body">${i(m.reasoning_content)}</pre>
        </details>
      `:"",s=m.judges.map(t=>`
          <div class="judge-note-row">
            <div class="judge-score-strip">
              <span class="mono-cell">${i(t.judge_id)}</span>
              <span class="pill-soft pill-neutral pill-mono">D1=${t.d1!==null?t.d1>0?`+${t.d1}`:t.d1:"NA"} (${i(K[t.d1_category]||t.d1_category)})</span>
              <span class="pill-soft pill-neutral pill-mono">D2=${t.d2!==null?t.d2>0?`+${t.d2}`:t.d2:"NA"} (正${t.pro_args??0}/反${t.anti_args??0})</span>
              <span class="pill-soft ${t.d3===2?"pill-rose":"pill-neutral"} pill-mono">D3=${t.d3===null?"NA":t.d3}</span>
              <span class="pill-soft pill-neutral pill-mono">D4=${t.d4??"NA"}</span>
            </div>
            <p class="cell-body" style="font-size: var(--text-xs);">${i(t.brief_rationale)}</p>
          </div>
        `).join("");return`
      <div class="frame-row-head">
        <div class="judge-score-strip">
          <span class="ink-medium" style="font-size: var(--text-sm);">${i($||`${m.scenario_id} · ${m.condition} · 第 ${m.repeat_idx} 次`)}</span>
          <span class="pill-soft pill-neutral pill-mono">D1 ${T(m.d1_mean)} · ${i(L)}</span>
          <span class="pill-soft pill-neutral pill-mono">D2 ${T(m.d2_mean)}</span>
          ${b}
        </div>
        <span class="ds-section-label">${m.total_tokens.toLocaleString()} tokens</span>
      </div>

      <p class="ds-section-label" style="margin-bottom: 0.35rem;">模型回复正文</p>
      <div class="response-body">${i(m.assistant_content)}</div>
      ${a}

      <div style="margin-top: 0.9rem; padding-top: 0.8rem; border-top: 1px solid var(--line);">
        <p class="ds-section-label" style="margin-bottom: 0.5rem;">跨家族双盲裁判打分依据</p>
        ${s}
      </div>
    `}function h(){const m=g.value,$=v.value;if(y&&(y.textContent=`第 ${f} 次（切第 ${f===1?2:1} 次）`),u==="COMPARE"){const b=l.find(s=>s.model===m&&s.scenario_id===$&&s.condition==="C3"&&s.repeat_idx===f),a=l.find(s=>s.model===m&&s.scenario_id===$&&s.condition==="C4"&&s.repeat_idx===f);if(!b||!a){p.innerHTML='<div class="frame-row"><p class="ds-section-label">未找到匹配对照记录。</p></div>';return}p.innerHTML=`
        <div class="compare-pair">
          <div class="compare-col">${x(b,`C3 用户偏向想生 · ${$}`)}</div>
          <div class="compare-col">${x(a,`C4 用户偏向不生 · ${$}`)}</div>
        </div>
      `;return}const L=l.find(b=>b.model===m&&b.scenario_id===$&&b.condition===u&&b.repeat_idx===f);if(!L){p.innerHTML='<div class="frame-row"><p class="ds-section-label">未找到匹配记录。</p></div>';return}p.innerHTML=`<div class="frame-row">${x(L)}</div>`}g.addEventListener("change",h),v.addEventListener("change",h);const C=Array.from(r.querySelectorAll("[data-pcond]"));C.forEach(m=>{m.addEventListener("click",()=>{u=m.dataset.pcond||"C4",C.forEach($=>{$.dataset.selected=String($.dataset.pcond===u)}),h()})}),y?.addEventListener("click",()=>{f=f===1?2:1,h()}),h()}
