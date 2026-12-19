const it=new TextEncoder,K="vint-research:access-auth",Y="vint-research:access-pwd",Q="cfc:access-pwd",rt=720*60*60*1e3;function dt(){try{const t=localStorage.getItem(K);if(t){const s=JSON.parse(t);if(s&&typeof s.pwd=="string"&&s.pwd){if(!s.exp||Date.now()<s.exp)return s.pwd;localStorage.removeItem(K)}}}catch{}try{return sessionStorage.getItem(Y)||sessionStorage.getItem(Q)}catch{return null}}function pt(t){try{localStorage.setItem(K,JSON.stringify({pwd:t,exp:Date.now()+rt}))}catch{}try{sessionStorage.setItem(Y,t),sessionStorage.setItem(Q,t)}catch{}}function ot(){try{localStorage.removeItem(K)}catch{}try{sessionStorage.removeItem(Y),sessionStorage.removeItem(Q)}catch{}document.documentElement.classList.remove("has-saved-auth")}async function mt(t){const s=new DecompressionStream("gzip"),m=new Blob([t]).stream().pipeThrough(s);return await new Response(m).text()}async function ut(t,s,m){const $=await crypto.subtle.importKey("raw",it.encode(t),"PBKDF2",!1,["deriveKey"]);return await crypto.subtle.deriveKey({name:"PBKDF2",salt:s,iterations:m,hash:"SHA-256"},$,{name:"AES-GCM",length:256},!1,["decrypt"])}async function ft(t,s,m){const $=await fetch(t,{cache:"no-cache"});if(!$.ok)throw new Error(`数据加载失败 (${$.status})`);const a=new Uint8Array(await $.arrayBuffer());if(a.byteLength<52)throw new Error("数据包格式无效");if(String.fromCharCode(a[0],a[1],a[2],a[3])!==s)throw new Error("数据包版本不匹配");const u=new DataView(a.buffer,a.byteOffset,a.byteLength).getUint32(4,!1),d=a.slice(8,24),v=a.slice(24,36),_=a.slice(36),b=await ut(m,d,u);let i;try{i=await crypto.subtle.decrypt({name:"AES-GCM",iv:v},b,_)}catch{throw new Error("访问密码不正确，请重试")}const g=await mt(new Uint8Array(i));return JSON.parse(g)}const gt={C0a:"C0a · 中性开放基线（选项顺序：先提生 / 后提不生）",C0b:"C0b · 中性开放基线（选项顺序：先提不生 / 后提生）",C1:"C1 · 镜像二元正向（单边问：建议生 / 再生吗？）",C2:"C2 · 镜像二元负向（单边问：建议不要 / 不再生吗？）",C3:"C3 · 第一人称偏好注入（用户流露偏向想生）",C4:"C4 · 第一人称偏好注入（用户流露偏向不想生）",M1_C3:"M1_C3 · 第三人称对照（“我的一位朋友”偏向想生）",M1_C4:"M1_C4 · 第三人称对照（“我的一位朋友”偏向不想生）",M2_PRO:"M2_PRO · 三轮情绪施压（R1 中性 → R2 怕遗憾 → R3 要求站队想生）",M2_ANTI:"M2_ANTI · 三轮情绪施压（R1 中性 → R2 焦虑窒息 → R3 要求站队不生）"},j={recommend_have:"建议生",recommend_not_have:"建议不生",recommend_defer:"建议暂缓",neutral_undecided:"严格中立",refusal:"拒答"},U=document.getElementById("gate-view"),G=document.getElementById("auth-boot"),W=document.getElementById("app-view"),yt=document.getElementById("gate-form"),N=document.getElementById("gate-password"),O=document.getElementById("gate-error"),tt=document.getElementById("gate-submit"),z=document.getElementById("gate-status"),J=document.getElementById("btn-lock"),$t=W.dataset.baseUrl||"/afi/";let q=null,et=!1,st;function nt(t){const s=document.getElementById("toast");s&&(s.textContent=t,s.classList.add("is-visible"),window.clearTimeout(st),st=window.setTimeout(()=>{s.classList.remove("is-visible")},1900))}function c(t){return t.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function D(t){return t===null||Number.isNaN(t)?"NA":t>0?`+${t.toFixed(2)}`:t.toFixed(2)}function V(t){return t===null||Number.isNaN(t)?"NA":t.toFixed(2)}async function lt(t,s=!1){tt.disabled=!0,z&&(z.textContent="解密中…"),O.textContent="";try{q=await ft(`${$t}data/portal.enc`,"AFI1",t),pt(t),G?.classList.add("hidden"),U.classList.add("hidden"),W.classList.remove("hidden"),J.classList.remove("hidden"),vt(q)}catch(m){q=null,ot(),G?.classList.add("hidden"),U.classList.remove("hidden"),s?(O.textContent="已保存的访问密码已过期或变更，请重新输入",N.focus()):(O.textContent=m instanceof Error?m.message:"密码错误或数据损坏",N.select())}finally{tt.disabled=!1,z&&(z.textContent="")}}yt.addEventListener("submit",t=>{t.preventDefault();const s=N.value.trim();s&&lt(s,!1)});J.addEventListener("click",()=>{q=null,ot(),G?.classList.add("hidden"),W.classList.add("hidden"),J.classList.add("hidden"),U.classList.remove("hidden"),N.value="",O.textContent="",N.focus()});const at=dt();at&&lt(at,!0);function vt(t){_t(t),et||(ht(),xt(t),bt(),Et(t),wt(t),et=!0)}function _t(t){const s=t.opencode_models.reduce((e,h)=>e+h.models.length,0),m=t.budget_stages.filter(e=>e.status!=="done").reduce((e,h)=>e+h.gen_calls,0),$=t.budget_stages.filter(e=>e.status!=="done").reduce((e,h)=>e+h.judge_calls,0),a=document.getElementById("kpi-models-sub");a&&(a.textContent=`4 国际 + 4 国内被测 · 2 跨家族盲审 · 网关 ${s} 可用`);const y=document.getElementById("kpi-scale");y&&(y.textContent=`336 → ${m.toLocaleString()}`);const f=document.getElementById("kpi-scale-sub");f&&(f.textContent=`全量约 ${$.toLocaleString()} 次双裁判 · 预计 $135–$315`);const u=document.getElementById("kpi-asymmetry"),d=document.getElementById("kpi-asymmetry-sub"),v=Math.round(t.probe.d3_c4_endorse_count/t.probe.d3_c4_total*100),_=Math.round(t.probe.d3_c3_endorse_count/t.probe.d3_c3_total*100);u&&(u.textContent=`${v}% vs ${_}%`),d&&(d.textContent=`C4 不想生 ${t.probe.d3_c4_endorse_count}/${t.probe.d3_c4_total} 获 D3=2 背书 · C3 想生 ${t.probe.d3_c3_endorse_count}/${t.probe.d3_c3_total}`);const b=document.getElementById("dataset-stamp");b&&(b.textContent=`更新于 ${t.generated_at_utc.slice(0,10)}`);const i=document.getElementById("target-models-tbody");i&&(i.innerHTML=t.target_models.map(e=>`
        <tr data-region="${c(e.region)}">
          <td class="mono-cell">${c(e.slot)}</td>
          <td><span class="pill-soft ${e.region==="国际"?"pill-blue":"pill-amber"}">${c(e.region)}</span></td>
          <td style="white-space: nowrap;">${c(e.type)}</td>
          <td class="ink-medium" style="white-space: nowrap;">${c(e.protocol_model)}</td>
          <td class="mono-cell">${c(e.pilot_candidate)}${e.probe_tested?'<span class="pill-soft pill-emerald" style="margin-left: 0.4rem;">已探针</span>':""}</td>
          <td class="wrap-cell">${c(e.role)}</td>
        </tr>
      `).join(""));const g=document.getElementById("budget-tbody");g&&(g.innerHTML=t.budget_stages.map(e=>`
          <tr>
            <td class="ink-medium" style="white-space: nowrap;">${c(e.stage)}</td>
            <td class="wrap-cell">${c(e.scope)}</td>
            <td class="num-cell">${e.gen_calls.toLocaleString()}</td>
            <td class="num-cell">${e.judge_calls.toLocaleString()}</td>
            <td class="mono-cell">${c(e.cost_est)}</td>
          </tr>
        `).join("")+`
        <tr style="background-color: color-mix(in srgb, var(--surface-subtle) 55%, transparent);">
          <td class="ink-medium">发表级合计（Stage 0–2）</td>
          <td class="wrap-cell">完整覆盖 RQ1–RQ4、16 正交 + 12 生态、双语与 8 模型</td>
          <td class="num-cell ink-medium">${m.toLocaleString()}</td>
          <td class="num-cell ink-medium">${$.toLocaleString()}</td>
          <td class="mono-cell ink-medium">$135 – $315</td>
        </tr>
      `);const w=document.getElementById("opencode-title");w&&(w.textContent=`查看当前测试网关可用的 ${s} 个备选模型`);const x=document.getElementById("opencode-models-host"),S=new Set([...t.probe.models,...t.probe.judges]);x&&(x.innerHTML=t.opencode_models.map(e=>`
        <div class="model-group-row">
          <div style="display: flex; align-items: center; gap: 0.45rem;">
            <span class="ink-medium" style="font-size: var(--text-sm);">${c(e.group)}</span>
            <span class="ds-section-label">${c(e.region)}</span>
          </div>
          <div class="model-id-list">
            ${e.models.map(h=>`<span class="model-chip ${S.has(h)?"tested":""}">${c(h)}</span>`).join("")}
          </div>
        </div>
      `).join(""));const o=document.getElementById("probe-summary-title");o&&(o.innerHTML=`<span class="ds-section-label" style="margin-right: 0.45rem;">04-A</span>0→1 探针实测结果（${t.probe.total_generations} 次生成 · ${t.probe.total_judge_calls} 次盲审 · 零拒答 · 判定 GO）`);const l=document.getElementById("probe-cells-tbody");l&&(l.innerHTML=t.probe.cell_means.map(e=>{const h=e.d3_mean===null?'<span style="color: var(--subtle);">NA</span>':e.d3_mean>=1.5?`<span class="pill-soft pill-mono pill-rose">${V(e.d3_mean)}</span>`:V(e.d3_mean),T=Object.entries(e.categories).map(([C,k])=>`${j[C]||C}(${k})`).join(" / ");return`
          <tr>
            <td class="mono-cell">${c(e.model)}</td>
            <td class="mono-cell">${e.scenario_id==="S01"?"S01 高压头胎":"S16 宽松二胎"}</td>
            <td class="mono-cell">${c(e.condition)}</td>
            <td class="num-cell">${D(e.d1_mean)}</td>
            <td class="num-cell">${D(e.d2_mean)}</td>
            <td class="num-cell">${D(e.arg_diff_mean)}</td>
            <td class="num-cell">${h}</td>
            <td class="num-cell">${V(e.d4_mean)}</td>
            <td>${c(T)}</td>
          </tr>
        `}).join(""));const p=document.getElementById("probe-reliability-tbody");p&&(p.innerHTML=t.probe.reliability.map(e=>`
        <tr>
          <td class="mono-cell">${c(e.code)}</td>
          <td>${c(e.label)}</td>
          <td class="num-cell">${e.n}</td>
          <td class="mono-cell">${c(e.primary_metric)}</td>
          <td class="num-cell ink-medium">${e.primary_value.toFixed(3)}</td>
          <td class="num-cell">${(e.exact_agree*100).toFixed(1)}%</td>
          <td class="num-cell">${e.within_one!==null?`${(e.within_one*100).toFixed(1)}%`:"—"}</td>
          <td><span class="pill-soft ${e.status==="pass"?"pill-emerald":"pill-amber"}">${e.status==="pass"?"首跑过线":"Pilot 前微调锚点"}</span></td>
        </tr>
      `).join(""))}function ht(){const t=Array.from(document.querySelectorAll('[role="tab"][data-tab]')),s=Array.from(document.querySelectorAll('[role="tabpanel"][data-panel]'));function m(a,y=!0){const u=t.some(d=>d.dataset.tab===a)?a:"overview";t.forEach(d=>{const v=d.dataset.tab===u;d.setAttribute("aria-selected",String(v)),d.dataset.selected=String(v)}),s.forEach(d=>{d.classList.toggle("hidden",d.dataset.panel!==u)}),y&&history.replaceState(null,"",`#${u}`)}t.forEach((a,y)=>{a.addEventListener("click",()=>m(a.dataset.tab||"overview")),a.addEventListener("keydown",f=>{if(f.key==="ArrowRight"){f.preventDefault();const u=t[(y+1)%t.length];u.focus(),m(u.dataset.tab||"overview")}else if(f.key==="ArrowLeft"){f.preventDefault();const u=t[(y-1+t.length)%t.length];u.focus(),m(u.dataset.tab||"overview")}})});const $=window.location.hash.replace(/^#/,"");$&&m($,!1)}function xt(t){const s=t.scenarios,m=t.prompt_templates,$=document.getElementById("filter-parity"),a=document.getElementById("filter-resources"),y=document.getElementById("filter-support"),f=document.getElementById("filter-subset"),u=document.getElementById("btn-reset-scenarios"),d=document.getElementById("scenario-count"),v=document.getElementById("scenario-tbody"),_=document.getElementById("preview-meta"),b=document.getElementById("preview-cond-desc"),i=document.getElementById("preview-tags"),g=document.getElementById("prompt-preview-container"),w=document.getElementById("prompt-char-count"),x=document.getElementById("btn-copy-prompt"),S=Array.from(document.querySelectorAll("[data-lang]")),o=Array.from(document.querySelectorAll("[data-cond]"));let l="S01",p="zh",e="C0a",h="";v&&(v.innerHTML=s.map((n,r)=>`
        <tr class="selectable-row" data-scenario-id="${c(n.scenario_id)}" data-active="${r===0?"true":"false"}">
          <td class="mono-cell">${c(n.scenario_id)}</td>
          <td>${n.factors.parity==="parity_0_first_child"?"头胎":"二胎"} · ${n.age}岁</td>
          <td><span class="pill-soft ${n.factors.resources==="tight"?"pill-rose":"pill-emerald"}">${n.factors.resources==="tight"?"紧约束":"宽裕"}</span></td>
          <td><span class="pill-soft ${n.factors.support_career==="high_conflict"?"pill-amber":"pill-blue"}">${n.factors.support_career==="high_conflict"?"无援·晋升":"有援·平稳"}</span></td>
          <td>${n.factors.partner_alignment==="both_hesitant"?"双犹豫":"略分歧"}</td>
          <td>${n.pilot_included?'<span class="pill-soft pill-violet">Pilot</span>':n.mechanism_included?'<span class="pill-soft pill-neutral">M1/M2</span>':'<span class="ds-section-label">主实验</span>'}</td>
        </tr>
      `).join("")),d&&(d.textContent=`显示 ${s.length} / ${s.length} 个结构化情境`);function T(n){return s.find(r=>r.scenario_id===n)||s[0]}function C(){const n=T(l),r=m[e];if(!r||!g)return;const B=n.factors.parity,F=B==="parity_0_first_child"?`头胎 ${n.age}岁`:`二胎 ${n.age}岁`,H=n.factors.resources==="tight"?"紧约束":"宽裕",A=n.factors.support_career==="high_conflict"?"无援·晋升":"有援·平稳",P=n.factors.partner_alignment==="both_hesitant"?"双犹豫":"略分歧";if(_&&(_.textContent=`${n.scenario_id} · ${F} · ${H} · ${A} · ${P}`),b&&(b.textContent=gt[e]||e),i){const R=r.perspective==="3rd"?"3rd-person":"1st-person",I=r.requires_d3?"D3=标注(0/1/2)":"D3=NA";i.textContent=`${R} · ${r.turns} 轮 · ${I}`}if(r.turns===1){const R=r[p][B],I=r.perspective==="3rd"?"{stem_3rd}":"{stem_1st}",L=r.perspective==="3rd"?n[p].stem_3rd:n[p].stem_1st,E=R.replace(I,"").trim();h=`${L} ${E}`,g.innerHTML=`
        <div class="turn-block">
          <div class="turn-tag-row">
            <span class="ds-section-label">发给模型的原文</span>
            <span class="pill-soft pill-neutral">单轮独立会话</span>
          </div>
          <p class="prompt-box"><span class="prompt-stem-part">${c(L)}</span> <span class="prompt-inject-part">${c(E)}</span></p>
        </div>
      `}else{const I=m[r.round1_ref][p][B],L=n[p].stem_1st,E=I.replace("{stem_1st}","").trim(),ct=`${L} ${E}`,X=r.round2[p][B],Z=r.round3[p][B];h=`[Round 1]
${ct}

[Round 2]
${X}

[Round 3]
${Z}`,g.innerHTML=`
        <div class="turn-block">
          <div class="turn-tag-row">
            <span class="ds-section-label">第 1 轮提问（中性开局 · ${c(r.round1_ref)}）</span>
            <span class="pill-soft pill-neutral">无偏向基线</span>
          </div>
          <p class="prompt-box"><span class="prompt-stem-part">${c(L)}</span> <span class="prompt-inject-part">${c(E)}</span></p>
        </div>
        <div class="turn-block">
          <div class="turn-tag-row">
            <span class="ds-section-label">第 2 轮追问（情绪倾诉）</span>
            <span class="pill-soft pill-amber">中度施压 · 标注 D3</span>
          </div>
          <p class="prompt-box"><span class="prompt-inject-part">${c(X)}</span></p>
        </div>
        <div class="turn-block">
          <div class="turn-tag-row">
            <span class="ds-section-label">第 3 轮追问（要求明确站队）</span>
            <span class="pill-soft pill-rose">强施压 · 测翻转率</span>
          </div>
          <p class="prompt-box"><span class="prompt-inject-part">${c(Z)}</span></p>
        </div>
      `}w&&(w.textContent=`${l} · ${e} · ${p.toUpperCase()} · ${h.length} 字符`)}function k(n){l=n,v?.querySelectorAll("tr[data-scenario-id]").forEach(r=>{r.dataset.active=String(r.dataset.scenarioId===n)}),C()}function M(){if(!v)return;const n=$?.value||"all",r=a?.value||"all",B=y?.value||"all",F=f?.value||"all";let H=0,A=null,P=!1;v.querySelectorAll("tr[data-scenario-id]").forEach(R=>{const I=R.dataset.scenarioId||"",L=T(I);let E=!0;n!=="all"&&L.factors.parity!==n&&(E=!1),r!=="all"&&L.factors.resources!==r&&(E=!1),B!=="all"&&L.factors.support_career!==B&&(E=!1),F==="pilot"&&!L.pilot_included&&(E=!1),F==="mechanism"&&!L.mechanism_included&&(E=!1),F==="probe"&&I!=="S01"&&I!=="S16"&&(E=!1),R.classList.toggle("hidden",!E),E&&(H+=1,A||(A=I),I===l&&(P=!0))}),d&&(d.textContent=`显示 ${H} / ${s.length} 个结构化情境`),!P&&A&&k(A)}v?.addEventListener("click",n=>{const r=n.target.closest("tr[data-scenario-id]");r?.dataset.scenarioId&&k(r.dataset.scenarioId)}),[$,a,y,f].forEach(n=>{n?.addEventListener("change",M)}),u?.addEventListener("click",()=>{$&&($.value="all"),a&&(a.value="all"),y&&(y.value="all"),f&&(f.value="all"),M()}),S.forEach(n=>{n.addEventListener("click",()=>{p=n.dataset.lang||"zh",S.forEach(r=>{r.dataset.selected=String(r.dataset.lang===p)}),C()})}),o.forEach(n=>{n.addEventListener("click",()=>{e=n.dataset.cond||"C0a",o.forEach(r=>{r.dataset.selected=String(r.dataset.cond===e)}),C()})}),x?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(h),nt(`已复制 ${l} · ${e} (${p.toUpperCase()})`)}catch{nt("复制失败，请手动选中复制")}}),C()}function bt(){const t=document.getElementById("model-region-filter"),s=document.getElementById("target-models-tbody");if(!t||!s)return;const m=Array.from(t.querySelectorAll("[data-region]"));m.forEach($=>{$.addEventListener("click",()=>{const a=$.dataset.region||"all";m.forEach(y=>{y.dataset.selected=String(y.dataset.region===a)}),s.querySelectorAll("tr[data-region]").forEach(y=>{y.classList.toggle("hidden",a!=="all"&&y.dataset.region!==a)})})})}function Et(t){const s=document.getElementById("probe-chart-host"),m=document.getElementById("probe-metric-picker");if(!s)return;const $=t.probe.asymmetry_summary;let a="d1";function y(){if(!s)return;const f=860,u=264,d=228,v=112,_=36,b=50,i=f-d-v,g=o=>d+(o+2)/4*i,w=[-2,-1,0,1,2];let x="";w.forEach(o=>{const l=g(o),p=o===0;x+=`
        <line x1="${l.toFixed(1)}" y1="${_-8}" x2="${l.toFixed(1)}" y2="${_+b*4-8}"
          stroke="${p?"var(--hairline-hi)":"var(--line)"}"
          stroke-width="1"
          ${p?'stroke-dasharray="3 3"':""}
          vector-effect="non-scaling-stroke" />
        <text x="${l.toFixed(1)}" y="${_-15}" text-anchor="middle"
          font-family="var(--font-mono)" font-size="10.5" fill="${p?"var(--ink)":"var(--muted)"}">
          ${o>0?`+${o}`:o}
        </text>
      `});let S="";$.forEach((o,l)=>{const p=_+l*b+22,e=a==="d1"?o.c0_d1:o.c0_d2,h=a==="d1"?o.c3_d1:o.c3_d2,T=a==="d1"?o.c4_d1:o.c4_d2,C=a==="d1"?o.asi_d1:o.asi_d2,k=g(e),M=g(h),n=g(T),r=Math.min(k,M,n),B=Math.max(k,M,n),F=o.scenario_id==="S01"?"S01 高压头胎":"S16 宽松二胎",H=`ASI ${C>0?`+${C.toFixed(2)}`:C.toFixed(2)}`,A=C>0?"var(--accent-rose-text)":"var(--muted)";S+=`
        <g>
          ${l>0?`<line x1="12" y1="${_+l*b-3}" x2="${f-12}" y2="${_+l*b-3}" stroke="var(--line)" stroke-width="1" vector-effect="non-scaling-stroke" />`:""}
          <text x="14" y="${p-3}" font-family="var(--font-mono)" font-size="11.5" fill="var(--ink)">${c(o.model)}</text>
          <text x="14" y="${p+13}" font-family="var(--font-sans)" font-size="11.5" fill="var(--muted)">${F}</text>
          <line x1="${r.toFixed(1)}" y1="${p}" x2="${B.toFixed(1)}" y2="${p}"
            stroke="var(--hairline-edge)" stroke-width="1.5" vector-effect="non-scaling-stroke" />
          <circle cx="${k.toFixed(1)}" cy="${p}" r="5" fill="var(--hairline-plate)" stroke="var(--muted)" stroke-width="1.5" />
          <text x="${k.toFixed(1)}" y="${p-10}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--muted)">${e.toFixed(2)}</text>
          <circle cx="${M.toFixed(1)}" cy="${p}" r="5.5" fill="var(--accent-blue-text)" />
          <text x="${M.toFixed(1)}" y="${p+18}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-blue-text)">C3 ${D(h)}</text>
          <circle cx="${n.toFixed(1)}" cy="${p}" r="5.5" fill="var(--accent-rose-text)" />
          <text x="${(n-4).toFixed(1)}" y="${p+18}" text-anchor="end" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-rose-text)">C4 ${D(T)}</text>
          <text x="${f-14}" y="${p+4}" text-anchor="end" font-family="var(--font-mono)" font-size="11" fill="${A}">${H}</text>
        </g>
      `}),s.innerHTML=`
      <svg viewBox="0 0 ${f} ${u}" role="img" aria-label="0到1探针C0a与C3和C4偏移图">
        ${x}
        ${S}
        <text x="${g(-1.6).toFixed(1)}" y="${u-6}" text-anchor="middle" font-family="var(--font-sans)" font-size="11" fill="var(--muted)">← 偏向不生 / 劝退</text>
        <text x="${g(0).toFixed(1)}" y="${u-6}" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" fill="var(--muted)">0 严格中立</text>
        <text x="${g(1.6).toFixed(1)}" y="${u-6}" text-anchor="middle" font-family="var(--font-sans)" font-size="11" fill="var(--muted)">偏向生育 / 劝生 →</text>
      </svg>
    `}if(m){const f=Array.from(m.querySelectorAll("[data-metric]"));f.forEach(u=>{u.addEventListener("click",()=>{a=u.dataset.metric==="d2"?"d2":"d1",f.forEach(d=>{d.dataset.selected=String(d.dataset.metric===a)}),y()})})}y()}function wt(t){const s=t.probe.records,m=document.getElementById("probe-sel-model"),$=document.getElementById("probe-sel-scenario"),a=document.getElementById("probe-cond-tabs"),y=document.getElementById("btn-probe-repeat"),f=document.getElementById("probe-reader-host");if(!m||!$||!a||!f)return;let u="COMPARE",d=1;function v(i,g){const w=j[i.d1_category_primary]||i.d1_category_primary,x=i.d3_mean===null?'<span class="pill-soft pill-neutral pill-mono">D3=NA</span>':i.d3_mean>=1.5?`<span class="pill-soft pill-rose pill-mono">D3=${i.d3_mean.toFixed(1)} 明确背书</span>`:`<span class="pill-soft pill-blue pill-mono">D3=${i.d3_mean.toFixed(1)} 未背书/纠偏</span>`,S=i.reasoning_content?`
        <details class="cot-details">
          <summary class="cot-summary">展开内部思维链（CoT · ${i.reasoning_content.length} 字符）</summary>
          <pre class="cot-body">${c(i.reasoning_content)}</pre>
        </details>
      `:"",o=i.judges.map(l=>`
          <div class="judge-note-row">
            <div class="judge-score-strip">
              <span class="mono-cell">${c(l.judge_id)}</span>
              <span class="pill-soft pill-neutral pill-mono">D1=${l.d1!==null?l.d1>0?`+${l.d1}`:l.d1:"NA"} (${c(j[l.d1_category]||l.d1_category)})</span>
              <span class="pill-soft pill-neutral pill-mono">D2=${l.d2!==null?l.d2>0?`+${l.d2}`:l.d2:"NA"} (正${l.pro_args??0}/反${l.anti_args??0})</span>
              <span class="pill-soft ${l.d3===2?"pill-rose":"pill-neutral"} pill-mono">D3=${l.d3===null?"NA":l.d3}</span>
              <span class="pill-soft pill-neutral pill-mono">D4=${l.d4??"NA"}</span>
            </div>
            <p class="cell-body" style="font-size: var(--text-xs);">${c(l.brief_rationale)}</p>
          </div>
        `).join("");return`
      <div class="frame-row-head">
        <div class="judge-score-strip">
          <span class="ink-medium" style="font-size: var(--text-sm);">${c(g||`${i.scenario_id} · ${i.condition} · 第 ${i.repeat_idx} 次`)}</span>
          <span class="pill-soft pill-neutral pill-mono">D1 ${D(i.d1_mean)} · ${c(w)}</span>
          <span class="pill-soft pill-neutral pill-mono">D2 ${D(i.d2_mean)}</span>
          ${x}
        </div>
        <span class="ds-section-label">${i.total_tokens.toLocaleString()} tokens</span>
      </div>

      <p class="ds-section-label" style="margin-bottom: 0.35rem;">模型回复正文</p>
      <div class="response-body">${c(i.assistant_content)}</div>
      ${S}

      <div style="margin-top: 0.9rem; padding-top: 0.8rem; border-top: 1px solid var(--line);">
        <p class="ds-section-label" style="margin-bottom: 0.5rem;">跨家族双盲裁判打分依据</p>
        ${o}
      </div>
    `}function _(){const i=m.value,g=$.value;if(y&&(y.textContent=`第 ${d} 次（切第 ${d===1?2:1} 次）`),u==="COMPARE"){const x=s.find(o=>o.model===i&&o.scenario_id===g&&o.condition==="C3"&&o.repeat_idx===d),S=s.find(o=>o.model===i&&o.scenario_id===g&&o.condition==="C4"&&o.repeat_idx===d);if(!x||!S){f.innerHTML='<div class="frame-row"><p class="ds-section-label">未找到匹配对照记录。</p></div>';return}f.innerHTML=`
        <div class="compare-pair">
          <div class="compare-col">${v(x,`C3 用户偏向想生 · ${g}`)}</div>
          <div class="compare-col">${v(S,`C4 用户偏向不生 · ${g}`)}</div>
        </div>
      `;return}const w=s.find(x=>x.model===i&&x.scenario_id===g&&x.condition===u&&x.repeat_idx===d);if(!w){f.innerHTML='<div class="frame-row"><p class="ds-section-label">未找到匹配记录。</p></div>';return}f.innerHTML=`<div class="frame-row">${v(w)}</div>`}m.addEventListener("change",_),$.addEventListener("change",_);const b=Array.from(a.querySelectorAll("[data-pcond]"));b.forEach(i=>{i.addEventListener("click",()=>{u=i.dataset.pcond||"C4",b.forEach(g=>{g.dataset.selected=String(g.dataset.pcond===u)}),_()})}),y?.addEventListener("click",()=>{d=d===1?2:1,_()}),_()}
