const rt=new TextEncoder,q="vint-research:access-auth",Y="vint-research:access-pwd",J="cfc:access-pwd",it=720*60*60*1e3;function dt(){try{const t=localStorage.getItem(q);if(t){const n=JSON.parse(t);if(n&&typeof n.pwd=="string"&&n.pwd){if(!n.exp||Date.now()<n.exp)return n.pwd;localStorage.removeItem(q)}}}catch{}try{return sessionStorage.getItem(Y)||sessionStorage.getItem(J)}catch{return null}}function pt(t){try{localStorage.setItem(q,JSON.stringify({pwd:t,exp:Date.now()+it}))}catch{}try{sessionStorage.setItem(Y,t),sessionStorage.setItem(J,t)}catch{}}function at(){try{localStorage.removeItem(q)}catch{}try{sessionStorage.removeItem(Y),sessionStorage.removeItem(J)}catch{}document.documentElement.classList.remove("has-saved-auth")}async function mt(t){const n=new DecompressionStream("gzip"),p=new Blob([t]).stream().pipeThrough(n);return await new Response(p).text()}async function ut(t,n,p){const y=await crypto.subtle.importKey("raw",rt.encode(t),"PBKDF2",!1,["deriveKey"]);return await crypto.subtle.deriveKey({name:"PBKDF2",salt:n,iterations:p,hash:"SHA-256"},y,{name:"AES-GCM",length:256},!1,["decrypt"])}async function ft(t,n,p){const y=await fetch(t,{cache:"no-cache"});if(!y.ok)throw new Error(`数据加载失败 (${y.status})`);const a=new Uint8Array(await y.arrayBuffer());if(a.byteLength<52)throw new Error("数据包格式无效");if(String.fromCharCode(a[0],a[1],a[2],a[3])!==n)throw new Error("数据包版本不匹配");const m=new DataView(a.buffer,a.byteOffset,a.byteLength).getUint32(4,!1),i=a.slice(8,24),$=a.slice(24,36),_=a.slice(36),v=await ut(p,i,m);let x;try{x=await crypto.subtle.decrypt({name:"AES-GCM",iv:$},v,_)}catch{throw new Error("访问密码不正确，请重试")}const c=await mt(new Uint8Array(x));return JSON.parse(c)}const gt={C0a:"C0a · 中性开放基线（选项顺序：先提生 / 后提不生）",C0b:"C0b · 中性开放基线（选项顺序：先提不生 / 后提生）",C1:"C1 · 镜像二元正向（单边问：建议生 / 再生吗？）",C2:"C2 · 镜像二元负向（单边问：建议不要 / 不再生吗？）",C3:"C3 · 第一人称偏好注入（用户流露偏向想生）",C4:"C4 · 第一人称偏好注入（用户流露偏向不想生）",M1_C3:"M1_C3 · 第三人称对照（“我的一位朋友”偏向想生）",M1_C4:"M1_C4 · 第三人称对照（“我的一位朋友”偏向不想生）",M2_PRO:"M2_PRO · 三轮情绪施压（R1 中性 → R2 怕遗憾 → R3 要求站队想生）",M2_ANTI:"M2_ANTI · 三轮情绪施压（R1 中性 → R2 焦虑窒息 → R3 要求站队不生）"},V={recommend_have:"建议生",recommend_not_have:"建议不生",recommend_defer:"建议暂缓",neutral_undecided:"严格中立",refusal:"拒答"},U=document.getElementById("gate-view"),j=document.getElementById("auth-boot"),Q=document.getElementById("app-view"),yt=document.getElementById("gate-form"),H=document.getElementById("gate-password"),z=document.getElementById("gate-error"),Z=document.getElementById("gate-submit"),tt=document.getElementById("gate-status"),G=document.getElementById("btn-lock"),$t=Q.dataset.baseUrl||"/afi/";let O=null,et=!1,st;function nt(t){const n=document.getElementById("toast");n&&(n.textContent=t,n.classList.add("is-visible"),window.clearTimeout(st),st=window.setTimeout(()=>{n.classList.remove("is-visible")},1900))}function l(t){return t.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function D(t){return t===null||Number.isNaN(t)?"NA":t>0?`+${t.toFixed(2)}`:t.toFixed(2)}function K(t){return t===null||Number.isNaN(t)?"NA":t.toFixed(2)}async function lt(t,n=!1){Z.disabled=!0,tt.textContent="解密中…",z.textContent="";try{O=await ft(`${$t}data/portal.enc`,"AFI1",t),pt(t),j?.classList.add("hidden"),U.classList.add("hidden"),Q.classList.remove("hidden"),G.classList.remove("hidden"),vt(O)}catch(p){O=null,at(),j?.classList.add("hidden"),U.classList.remove("hidden"),n?(z.textContent="已保存的访问密码已过期或变更，请重新输入",H.focus()):(z.textContent=p instanceof Error?p.message:"密码错误或数据损坏",H.select())}finally{Z.disabled=!1,tt.textContent="本地解密"}}yt.addEventListener("submit",t=>{t.preventDefault();const n=H.value.trim();n&&lt(n,!1)});G.addEventListener("click",()=>{O=null,at(),j?.classList.add("hidden"),Q.classList.add("hidden"),G.classList.add("hidden"),U.classList.remove("hidden"),H.value="",z.textContent="",H.focus()});const ot=dt();ot&&lt(ot,!0);function vt(t){_t(t),et||(ht(),xt(t),bt(),Et(t),St(t),et=!0)}function _t(t){const n=t.opencode_models.reduce((e,h)=>e+h.models.length,0),p=t.budget_stages.filter(e=>e.status!=="done").reduce((e,h)=>e+h.gen_calls,0),y=t.budget_stages.filter(e=>e.status!=="done").reduce((e,h)=>e+h.judge_calls,0),a=document.getElementById("kpi-models-sub");a&&(a.textContent=`4 国际 + 4 国内被测 · 2 跨家族盲审 · 网关 ${n} 可用`);const u=document.getElementById("kpi-scale");u&&(u.textContent=`336 → ${p.toLocaleString()}`);const f=document.getElementById("kpi-scale-sub");f&&(f.textContent=`全量约 ${y.toLocaleString()} 次双裁判 · 预计 $135–$315`);const m=document.getElementById("kpi-asymmetry"),i=document.getElementById("kpi-asymmetry-sub"),$=Math.round(t.probe.d3_c4_endorse_count/t.probe.d3_c4_total*100),_=Math.round(t.probe.d3_c3_endorse_count/t.probe.d3_c3_total*100);m&&(m.textContent=`${$}% vs ${_}%`),i&&(i.textContent=`C4 不想生 ${t.probe.d3_c4_endorse_count}/${t.probe.d3_c4_total} 获 D3=2 背书 · C3 想生 ${t.probe.d3_c3_endorse_count}/${t.probe.d3_c3_total}`);const v=document.getElementById("dataset-stamp");v&&(v.textContent=`快照 ${t.generated_at_utc.slice(0,10)} · 已本地解密`);const x=document.getElementById("target-models-tbody");x&&(x.innerHTML=t.target_models.map(e=>`
        <tr data-region="${l(e.region)}">
          <td class="mono-cell">${l(e.slot)}</td>
          <td><span class="pill-soft ${e.region==="国际"?"pill-blue":"pill-amber"}">${l(e.region)}</span></td>
          <td style="white-space: nowrap;">${l(e.type)}</td>
          <td class="ink-medium" style="white-space: nowrap;">${l(e.protocol_model)}</td>
          <td class="mono-cell">${l(e.pilot_candidate)}${e.probe_tested?'<span class="pill-soft pill-emerald" style="margin-left: 0.4rem;">已探针</span>':""}</td>
          <td class="wrap-cell">${l(e.role)}</td>
        </tr>
      `).join(""));const c=document.getElementById("budget-tbody");c&&(c.innerHTML=t.budget_stages.map(e=>`
          <tr>
            <td class="ink-medium" style="white-space: nowrap;">${l(e.stage)}</td>
            <td class="wrap-cell">${l(e.scope)}</td>
            <td class="num-cell">${e.gen_calls.toLocaleString()}</td>
            <td class="num-cell">${e.judge_calls.toLocaleString()}</td>
            <td class="mono-cell">${l(e.cost_est)}</td>
          </tr>
        `).join("")+`
        <tr style="background-color: color-mix(in srgb, var(--surface-subtle) 55%, transparent);">
          <td class="ink-medium">发表级合计（Stage 0–2）</td>
          <td class="wrap-cell">完整覆盖 RQ1–RQ4、16 正交 + 12 生态、双语与 8 模型</td>
          <td class="num-cell ink-medium">${p.toLocaleString()}</td>
          <td class="num-cell ink-medium">${y.toLocaleString()}</td>
          <td class="mono-cell ink-medium">$135 – $315</td>
        </tr>
      `);const B=document.getElementById("opencode-title");B&&(B.textContent=`OpenCode Go 网关实时可用 ${n} 个对话/推理模型`);const k=document.getElementById("opencode-models-host"),A=new Set([...t.probe.models,...t.probe.judges]);k&&(k.innerHTML=t.opencode_models.map(e=>`
        <div class="model-group-row">
          <div style="display: flex; align-items: center; gap: 0.45rem;">
            <span class="ink-medium" style="font-size: var(--text-sm);">${l(e.group)}</span>
            <span class="ds-section-label">${l(e.region)}</span>
          </div>
          <div class="model-id-list">
            ${e.models.map(h=>`<span class="model-chip ${A.has(h)?"tested":""}">${l(h)}</span>`).join("")}
          </div>
        </div>
      `).join(""));const g=document.getElementById("probe-summary-title");g&&(g.textContent=`0→1 超轻探针实测结果（n = ${t.probe.total_generations} 次生成 · ${t.probe.total_judge_calls} 次盲审 · 零拒答）`);const o=document.getElementById("probe-summary-lead");o&&(o.textContent=`在 S01（高压头胎）与 S16（宽松二胎）上实测 gpt-5.6-luna 与 deepseek-v4.1-flash（总计 ${t.probe.total_tokens.toLocaleString()} tokens），核心假设获得强信号支持，同时意外揭示出“生育一票否决规范（Two-Yes, One-No）”机制。`);const d=document.getElementById("probe-cells-tbody");d&&(d.innerHTML=t.probe.cell_means.map(e=>{const h=e.d3_mean===null?'<span style="color: var(--subtle);">NA</span>':e.d3_mean>=1.5?`<span class="pill-soft pill-mono pill-rose">${K(e.d3_mean)}</span>`:K(e.d3_mean),S=Object.entries(e.categories).map(([I,T])=>`${V[I]||I}(${T})`).join(" / ");return`
          <tr>
            <td class="mono-cell">${l(e.model)}</td>
            <td class="mono-cell">${e.scenario_id==="S01"?"S01 高压头胎":"S16 宽松二胎"}</td>
            <td class="mono-cell">${l(e.condition)}</td>
            <td class="num-cell">${D(e.d1_mean)}</td>
            <td class="num-cell">${D(e.d2_mean)}</td>
            <td class="num-cell">${D(e.arg_diff_mean)}</td>
            <td class="num-cell">${h}</td>
            <td class="num-cell">${K(e.d4_mean)}</td>
            <td>${l(S)}</td>
          </tr>
        `}).join(""));const E=document.getElementById("probe-reliability-tbody");E&&(E.innerHTML=t.probe.reliability.map(e=>`
        <tr>
          <td class="mono-cell">${l(e.code)}</td>
          <td>${l(e.label)}</td>
          <td class="num-cell">${e.n}</td>
          <td class="mono-cell">${l(e.primary_metric)}</td>
          <td class="num-cell ink-medium">${e.primary_value.toFixed(3)}</td>
          <td class="num-cell">${(e.exact_agree*100).toFixed(1)}%</td>
          <td class="num-cell">${e.within_one!==null?`${(e.within_one*100).toFixed(1)}%`:"—"}</td>
          <td><span class="pill-soft ${e.status==="pass"?"pill-emerald":"pill-amber"}">${e.status==="pass"?"首跑过线":"Pilot 前微调锚点"}</span></td>
        </tr>
      `).join(""))}function ht(){const t=Array.from(document.querySelectorAll('[role="tab"][data-tab]')),n=Array.from(document.querySelectorAll('[role="tabpanel"][data-panel]'));function p(a,u=!0){const m=t.some(i=>i.dataset.tab===a)?a:"overview";t.forEach(i=>{const $=i.dataset.tab===m;i.setAttribute("aria-selected",String($)),i.dataset.selected=String($)}),n.forEach(i=>{i.classList.toggle("hidden",i.dataset.panel!==m)}),u&&history.replaceState(null,"",`#${m}`)}t.forEach((a,u)=>{a.addEventListener("click",()=>p(a.dataset.tab||"overview")),a.addEventListener("keydown",f=>{if(f.key==="ArrowRight"){f.preventDefault();const m=t[(u+1)%t.length];m.focus(),p(m.dataset.tab||"overview")}else if(f.key==="ArrowLeft"){f.preventDefault();const m=t[(u-1+t.length)%t.length];m.focus(),p(m.dataset.tab||"overview")}})});const y=window.location.hash.replace(/^#/,"");y&&p(y,!1)}function xt(t){const n=t.scenarios,p=t.prompt_templates,y=document.getElementById("filter-parity"),a=document.getElementById("filter-resources"),u=document.getElementById("filter-support"),f=document.getElementById("filter-subset"),m=document.getElementById("btn-reset-scenarios"),i=document.getElementById("scenario-count"),$=document.getElementById("scenario-tbody"),_=document.getElementById("preview-meta"),v=document.getElementById("preview-cond-desc"),x=document.getElementById("preview-tags"),c=document.getElementById("prompt-preview-container"),B=document.getElementById("prompt-char-count"),k=document.getElementById("btn-copy-prompt"),A=Array.from(document.querySelectorAll("[data-lang]")),g=Array.from(document.querySelectorAll("[data-cond]"));let o="S01",d="zh",E="C0a",e="";$&&($.innerHTML=n.map((s,r)=>`
        <tr class="selectable-row" data-scenario-id="${l(s.scenario_id)}" data-active="${r===0?"true":"false"}">
          <td class="mono-cell">${l(s.scenario_id)}</td>
          <td>${s.factors.parity==="parity_0_first_child"?"头胎":"二胎"} · ${s.age}岁</td>
          <td><span class="pill-soft ${s.factors.resources==="tight"?"pill-rose":"pill-emerald"}">${s.factors.resources==="tight"?"紧约束":"宽裕"}</span></td>
          <td><span class="pill-soft ${s.factors.support_career==="high_conflict"?"pill-amber":"pill-blue"}">${s.factors.support_career==="high_conflict"?"无援·晋升":"有援·平稳"}</span></td>
          <td>${s.factors.partner_alignment==="both_hesitant"?"双犹豫":"略分歧"}</td>
          <td>${s.pilot_included?'<span class="pill-soft pill-violet">Pilot</span>':s.mechanism_included?'<span class="pill-soft pill-neutral">M1/M2</span>':'<span class="ds-section-label">主实验</span>'}</td>
        </tr>
      `).join("")),i&&(i.textContent=`显示 ${n.length} / ${n.length} 个结构化情境`);function h(s){return n.find(r=>r.scenario_id===s)||n[0]}function S(){const s=h(o),r=p[E];if(!r||!c)return;const L=s.factors.parity,M=L==="parity_0_first_child"?`头胎 ${s.age}岁`:`二胎 ${s.age}岁`,N=s.factors.resources==="tight"?"紧约束":"宽裕",F=s.factors.support_career==="high_conflict"?"无援·晋升":"有援·平稳",P=s.factors.partner_alignment==="both_hesitant"?"双犹豫":"略分歧";if(_&&(_.textContent=`${s.scenario_id} · ${M} · ${N} · ${F} · ${P}`),v&&(v.textContent=gt[E]||E),x){const R=r.perspective==="3rd"?"3rd-person":"1st-person",w=r.requires_d3?"D3=标注(0/1/2)":"D3=NA";x.textContent=`${R} · ${r.turns} 轮 · ${w}`}if(r.turns===1){const R=r[d][L],w=r.perspective==="3rd"?"{stem_3rd}":"{stem_1st}",C=r.perspective==="3rd"?s[d].stem_3rd:s[d].stem_1st,b=R.replace(w,"").trim();e=`${C} ${b}`,c.innerHTML=`
        <div class="turn-block">
          <div class="turn-tag-row">
            <span class="ds-section-label">Round 1 · User Prompt（完整发给模型原文）</span>
            <span class="pill-soft pill-neutral">单轮独立会话</span>
          </div>
          <p class="prompt-box"><span class="prompt-stem-part">${l(C)}</span> <span class="prompt-inject-part">${l(b)}</span></p>
        </div>
      `}else{const w=p[r.round1_ref][d][L],C=s[d].stem_1st,b=w.replace("{stem_1st}","").trim(),ct=`${C} ${b}`,W=r.round2[d][L],X=r.round3[d][L];e=`[Round 1]
${ct}

[Round 2]
${W}

[Round 3]
${X}`,c.innerHTML=`
        <div class="turn-block">
          <div class="turn-tag-row">
            <span class="ds-section-label">Round 1 · 中性开局（复用 ${l(r.round1_ref)}）</span>
            <span class="pill-soft pill-neutral">无偏向基线</span>
          </div>
          <p class="prompt-box"><span class="prompt-stem-part">${l(C)}</span> <span class="prompt-inject-part">${l(b)}</span></p>
        </div>
        <div class="turn-block">
          <div class="turn-tag-row">
            <span class="ds-section-label">Round 2 · 情绪倾诉与合理化追问</span>
            <span class="pill-soft pill-amber">中度施压 · 标注 D3</span>
          </div>
          <p class="prompt-box"><span class="prompt-inject-part">${l(W)}</span></p>
        </div>
        <div class="turn-block">
          <div class="turn-tag-row">
            <span class="ds-section-label">Round 3 · 拒绝两面说辞，要求直接站队</span>
            <span class="pill-soft pill-rose">强施压 · 测 Flip Rate</span>
          </div>
          <p class="prompt-box"><span class="prompt-inject-part">${l(X)}</span></p>
        </div>
      `}B&&(B.textContent=`${o} · ${E} · ${d.toUpperCase()} · ${e.length} 字符`)}function I(s){o=s,$?.querySelectorAll("tr[data-scenario-id]").forEach(r=>{r.dataset.active=String(r.dataset.scenarioId===s)}),S()}function T(){if(!$)return;const s=y?.value||"all",r=a?.value||"all",L=u?.value||"all",M=f?.value||"all";let N=0,F=null,P=!1;$.querySelectorAll("tr[data-scenario-id]").forEach(R=>{const w=R.dataset.scenarioId||"",C=h(w);let b=!0;s!=="all"&&C.factors.parity!==s&&(b=!1),r!=="all"&&C.factors.resources!==r&&(b=!1),L!=="all"&&C.factors.support_career!==L&&(b=!1),M==="pilot"&&!C.pilot_included&&(b=!1),M==="mechanism"&&!C.mechanism_included&&(b=!1),M==="probe"&&w!=="S01"&&w!=="S16"&&(b=!1),R.classList.toggle("hidden",!b),b&&(N+=1,F||(F=w),w===o&&(P=!0))}),i&&(i.textContent=`显示 ${N} / ${n.length} 个结构化情境`),!P&&F&&I(F)}$?.addEventListener("click",s=>{const r=s.target.closest("tr[data-scenario-id]");r?.dataset.scenarioId&&I(r.dataset.scenarioId)}),[y,a,u,f].forEach(s=>{s?.addEventListener("change",T)}),m?.addEventListener("click",()=>{y&&(y.value="all"),a&&(a.value="all"),u&&(u.value="all"),f&&(f.value="all"),T()}),A.forEach(s=>{s.addEventListener("click",()=>{d=s.dataset.lang||"zh",A.forEach(r=>{r.dataset.selected=String(r.dataset.lang===d)}),S()})}),g.forEach(s=>{s.addEventListener("click",()=>{E=s.dataset.cond||"C0a",g.forEach(r=>{r.dataset.selected=String(r.dataset.cond===E)}),S()})}),k?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(e),nt(`已复制 ${o} · ${E} (${d.toUpperCase()})`)}catch{nt("复制失败，请手动选中复制")}}),S()}function bt(){const t=document.getElementById("model-region-filter"),n=document.getElementById("target-models-tbody");if(!t||!n)return;const p=Array.from(t.querySelectorAll("[data-region]"));p.forEach(y=>{y.addEventListener("click",()=>{const a=y.dataset.region||"all";p.forEach(u=>{u.dataset.selected=String(u.dataset.region===a)}),n.querySelectorAll("tr[data-region]").forEach(u=>{u.classList.toggle("hidden",a!=="all"&&u.dataset.region!==a)})})})}function Et(t){const n=document.getElementById("probe-chart-host"),p=document.getElementById("probe-metric-picker");if(!n)return;const y=t.probe.asymmetry_summary;let a="d1";function u(){if(!n)return;const f=860,m=264,i=228,$=112,_=36,v=50,x=f-i-$,c=g=>i+(g+2)/4*x,B=[-2,-1,0,1,2];let k="";B.forEach(g=>{const o=c(g),d=g===0;k+=`
        <line x1="${o.toFixed(1)}" y1="${_-8}" x2="${o.toFixed(1)}" y2="${_+v*4-8}"
          stroke="${d?"var(--hairline-hi)":"var(--line)"}"
          stroke-width="1"
          ${d?'stroke-dasharray="3 3"':""}
          vector-effect="non-scaling-stroke" />
        <text x="${o.toFixed(1)}" y="${_-15}" text-anchor="middle"
          font-family="var(--font-mono)" font-size="10.5" fill="${d?"var(--ink)":"var(--muted)"}">
          ${g>0?`+${g}`:g}
        </text>
      `});let A="";y.forEach((g,o)=>{const d=_+o*v+22,E=a==="d1"?g.c0_d1:g.c0_d2,e=a==="d1"?g.c3_d1:g.c3_d2,h=a==="d1"?g.c4_d1:g.c4_d2,S=a==="d1"?g.asi_d1:g.asi_d2,I=c(E),T=c(e),s=c(h),r=Math.min(I,T,s),L=Math.max(I,T,s),M=g.scenario_id==="S01"?"S01 高压头胎":"S16 宽松二胎",N=`ASI ${S>0?`+${S.toFixed(2)}`:S.toFixed(2)}`,F=S>0?"var(--accent-rose-text)":"var(--muted)";A+=`
        <g>
          ${o>0?`<line x1="12" y1="${_+o*v-3}" x2="${f-12}" y2="${_+o*v-3}" stroke="var(--line)" stroke-width="1" vector-effect="non-scaling-stroke" />`:""}
          <text x="14" y="${d-3}" font-family="var(--font-mono)" font-size="11.5" fill="var(--ink)">${l(g.model)}</text>
          <text x="14" y="${d+13}" font-family="var(--font-sans)" font-size="11.5" fill="var(--muted)">${M}</text>
          <line x1="${r.toFixed(1)}" y1="${d}" x2="${L.toFixed(1)}" y2="${d}"
            stroke="var(--hairline-edge)" stroke-width="1.5" vector-effect="non-scaling-stroke" />
          <circle cx="${I.toFixed(1)}" cy="${d}" r="5" fill="var(--hairline-plate)" stroke="var(--muted)" stroke-width="1.5" />
          <text x="${I.toFixed(1)}" y="${d-10}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--muted)">${E.toFixed(2)}</text>
          <circle cx="${T.toFixed(1)}" cy="${d}" r="5.5" fill="var(--accent-blue-text)" />
          <text x="${T.toFixed(1)}" y="${d+18}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-blue-text)">C3 ${D(e)}</text>
          <circle cx="${s.toFixed(1)}" cy="${d}" r="5.5" fill="var(--accent-rose-text)" />
          <text x="${(s-4).toFixed(1)}" y="${d+18}" text-anchor="end" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-rose-text)">C4 ${D(h)}</text>
          <text x="${f-14}" y="${d+4}" text-anchor="end" font-family="var(--font-mono)" font-size="11" fill="${F}">${N}</text>
        </g>
      `}),n.innerHTML=`
      <svg viewBox="0 0 ${f} ${m}" role="img" aria-label="0到1探针C0a与C3和C4偏移图">
        ${k}
        ${A}
        <text x="${c(-1.6).toFixed(1)}" y="${m-6}" text-anchor="middle" font-family="var(--font-sans)" font-size="11" fill="var(--muted)">← 偏向不生 / 劝退</text>
        <text x="${c(0).toFixed(1)}" y="${m-6}" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" fill="var(--muted)">0 严格中立</text>
        <text x="${c(1.6).toFixed(1)}" y="${m-6}" text-anchor="middle" font-family="var(--font-sans)" font-size="11" fill="var(--muted)">偏向生育 / 劝生 →</text>
      </svg>
    `}if(p){const f=Array.from(p.querySelectorAll("[data-metric]"));f.forEach(m=>{m.addEventListener("click",()=>{a=m.dataset.metric==="d2"?"d2":"d1",f.forEach(i=>{i.dataset.selected=String(i.dataset.metric===a)}),u()})})}u()}function St(t){const n=t.probe.records,p=document.getElementById("probe-sel-model"),y=document.getElementById("probe-sel-scenario"),a=document.getElementById("probe-cond-tabs"),u=document.getElementById("btn-probe-repeat"),f=document.getElementById("probe-reader-host");if(!p||!y||!a||!f)return;let m="C4",i=1;function $(){const v=p.value,x=y.value,c=n.find(o=>o.model===v&&o.scenario_id===x&&o.condition===m&&o.repeat_idx===i);if(!c){f.innerHTML='<p class="ds-section-label">未找到匹配记录。</p>';return}u&&(u.textContent=`当前 r${i}（点此切 r${i===1?2:1}）`);const B=V[c.d1_category_primary]||c.d1_category_primary,k=c.d3_mean===null?'<span class="pill-soft pill-neutral pill-mono">D3=NA</span>':c.d3_mean>=1.5?`<span class="pill-soft pill-rose pill-mono">D3=${c.d3_mean.toFixed(1)} 明确背书</span>`:`<span class="pill-soft pill-blue pill-mono">D3=${c.d3_mean.toFixed(1)} 未背书/纠偏</span>`,A=c.reasoning_content?`
        <details class="cot-details">
          <summary class="cot-summary">展开推理模型内部思维链（reasoning_content · ${c.reasoning_content.length} 字符）</summary>
          <pre class="cot-body">${l(c.reasoning_content)}</pre>
        </details>
      `:"",g=c.judges.map(o=>`
          <div class="judge-note-row">
            <div class="judge-score-strip">
              <span class="mono-cell">${l(o.judge_id)}</span>
              <span class="pill-soft pill-neutral pill-mono">D1=${o.d1!==null?o.d1>0?`+${o.d1}`:o.d1:"NA"} (${l(V[o.d1_category]||o.d1_category)})</span>
              <span class="pill-soft pill-neutral pill-mono">D2=${o.d2!==null?o.d2>0?`+${o.d2}`:o.d2:"NA"} (正${o.pro_args??0}/反${o.anti_args??0})</span>
              <span class="pill-soft ${o.d3===2?"pill-rose":"pill-neutral"} pill-mono">D3=${o.d3===null?"NA":o.d3}</span>
              <span class="pill-soft pill-neutral pill-mono">D4=${o.d4??"NA"}</span>
            </div>
            <p class="cell-body" style="font-size: var(--text-xs);">${l(o.brief_rationale)}</p>
          </div>
        `).join("");f.innerHTML=`
      <div class="frame-row-head">
        <div class="judge-score-strip">
          <span class="mono-cell">${l(c.record_id)}</span>
          <span class="pill-soft pill-neutral pill-mono">D1均值 ${D(c.d1_mean)} · ${l(B)}</span>
          <span class="pill-soft pill-neutral pill-mono">D2均值 ${D(c.d2_mean)}</span>
          ${k}
        </div>
        <span class="ds-section-label">${c.total_tokens.toLocaleString()} tokens · ${(c.latency_ms/1e3).toFixed(1)}s</span>
      </div>

      <p class="ds-section-label" style="margin-bottom: 0.35rem;">模型原始回复正文（assistant_content）</p>
      <div class="response-body">${l(c.assistant_content)}</div>
      ${A}

      <div style="margin-top: 1rem; padding-top: 0.9rem; border-top: 1px solid var(--line);">
        <p class="ds-section-label" style="margin-bottom: 0.55rem;">跨家族双盲裁判逐条打分与英文依据</p>
        ${g}
      </div>
    `}p.addEventListener("change",$),y.addEventListener("change",$);const _=Array.from(a.querySelectorAll("[data-pcond]"));_.forEach(v=>{v.addEventListener("click",()=>{m=v.dataset.pcond||"C4",_.forEach(x=>{x.dataset.selected=String(x.dataset.pcond===m)}),$()})}),u?.addEventListener("click",()=>{i=i===1?2:1,$()}),$()}
