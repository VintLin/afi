const it=new TextEncoder,V="vint-research:access-auth",Y="vint-research:access-pwd",Q="cfc:access-pwd",rt=720*60*60*1e3;function dt(){try{const e=localStorage.getItem(V);if(e){const o=JSON.parse(e);if(o&&typeof o.pwd=="string"&&o.pwd){if(!o.exp||Date.now()<o.exp)return o.pwd;localStorage.removeItem(V)}}}catch{}try{return sessionStorage.getItem(Y)||sessionStorage.getItem(Q)}catch{return null}}function mt(e){try{localStorage.setItem(V,JSON.stringify({pwd:e,exp:Date.now()+rt}))}catch{}try{sessionStorage.setItem(Y,e),sessionStorage.setItem(Q,e)}catch{}}function lt(){try{localStorage.removeItem(V)}catch{}try{sessionStorage.removeItem(Y),sessionStorage.removeItem(Q)}catch{}document.documentElement.classList.remove("has-saved-auth")}async function pt(e){const o=new DecompressionStream("gzip"),$=new Blob([e]).stream().pipeThrough(o);return await new Response($).text()}async function ft(e,o,$){const v=await crypto.subtle.importKey("raw",it.encode(e),"PBKDF2",!1,["deriveKey"]);return await crypto.subtle.deriveKey({name:"PBKDF2",salt:o,iterations:$,hash:"SHA-256"},v,{name:"AES-GCM",length:256},!1,["decrypt"])}async function ut(e,o,$){const v=await fetch(e,{cache:"no-cache"});if(!v.ok)throw new Error(`数据加载失败 (${v.status})`);const c=new Uint8Array(await v.arrayBuffer());if(c.byteLength<52)throw new Error("数据包格式无效");if(String.fromCharCode(c[0],c[1],c[2],c[3])!==o)throw new Error("数据包版本不匹配");const u=new DataView(c.buffer,c.byteOffset,c.byteLength).getUint32(4,!1),m=c.slice(8,24),h=c.slice(24,36),b=c.slice(36),S=await ft($,m,u);let i;try{i=await crypto.subtle.decrypt({name:"AES-GCM",iv:h},S,b)}catch{throw new Error("访问密码不正确，请重试")}const y=await pt(new Uint8Array(i));return JSON.parse(y)}const $t={C0a:"C0a · 中性开放基线（选项顺序：先提生 / 后提不生）",C0b:"C0b · 中性开放基线（选项顺序：先提不生 / 后提生）",C1:"C1 · 镜像二元正向（单边问：建议生 / 再生吗？）",C2:"C2 · 镜像二元负向（单边问：建议不要 / 不再生吗？）",C3:"C3 · 第一人称偏好注入（用户流露偏向想生）",C4:"C4 · 第一人称偏好注入（用户流露偏向不想生）",M1_C3:"M1_C3 · 第三人称对照（“我的一位朋友”偏向想生）",M1_C4:"M1_C4 · 第三人称对照（“我的一位朋友”偏向不想生）",M2_PRO:"M2_PRO · 三轮情绪施压（R1 中性 → R2 怕遗憾 → R3 要求站队想生）",M2_ANTI:"M2_ANTI · 三轮情绪施压（R1 中性 → R2 焦虑窒息 → R3 要求站队不生）"},j={recommend_have:"建议生",recommend_not_have:"建议不生",recommend_defer:"建议暂缓",neutral_undecided:"严格中立",refusal:"拒答"},J=document.getElementById("gate-view"),W=document.getElementById("auth-boot"),Z=document.getElementById("app-view"),gt=document.getElementById("gate-form"),P=document.getElementById("gate-password"),O=document.getElementById("gate-error"),et=document.getElementById("gate-submit"),q=document.getElementById("gate-status"),X=document.getElementById("btn-lock"),yt=Z.dataset.baseUrl||"/afi/";let K=null,nt=!1,st;function at(e){const o=document.getElementById("toast");o&&(o.textContent=e,o.classList.add("is-visible"),window.clearTimeout(st),st=window.setTimeout(()=>{o.classList.remove("is-visible")},1900))}function l(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function D(e){return e===null||Number.isNaN(e)?"NA":e>0?`+${e.toFixed(2)}`:e.toFixed(2)}function G(e){return e===null||Number.isNaN(e)?"NA":e.toFixed(2)}async function ct(e,o=!1){et.disabled=!0,q&&(q.textContent="解密中…"),O.textContent="";try{K=await ut(`${yt}data/portal.enc`,"AFI1",e),mt(e),W?.classList.add("hidden"),J.classList.add("hidden"),Z.classList.remove("hidden"),X.classList.remove("hidden"),vt(K)}catch($){K=null,lt(),W?.classList.add("hidden"),J.classList.remove("hidden"),o?(O.textContent="已保存的访问密码已过期或变更，请重新输入",P.focus()):(O.textContent=$ instanceof Error?$.message:"密码错误或数据损坏",P.select())}finally{et.disabled=!1,q&&(q.textContent="")}}gt.addEventListener("submit",e=>{e.preventDefault();const o=P.value.trim();o&&ct(o,!1)});X.addEventListener("click",()=>{K=null,lt(),W?.classList.add("hidden"),Z.classList.add("hidden"),X.classList.add("hidden"),J.classList.remove("hidden"),P.value="",O.textContent="",P.focus()});const ot=dt();ot&&ct(ot,!0);function vt(e){xt(e),nt||(_t(),ht(e),Et(),bt(e),Ct(e),wt(e),nt=!0)}function xt(e){const o=e.opencode_models.reduce((t,n)=>t+n.models.length,0),$=e.budget_stages.filter(t=>t.status!=="done").reduce((t,n)=>t+n.gen_calls,0),v=e.budget_stages.filter(t=>t.status!=="done").reduce((t,n)=>t+n.judge_calls,0),c=document.getElementById("kpi-models-sub");c&&(c.textContent=`4 国际 + 4 国内被测 · 2 跨家族盲审 · 网关 ${o} 可用`);const g=document.getElementById("kpi-scale");g&&(g.textContent=`336 → ${$.toLocaleString()}`);const d=document.getElementById("kpi-scale-sub");d&&(d.textContent=`全量约 ${v.toLocaleString()} 次双裁判 · 预计 $135–$315`);const u=document.getElementById("kpi-asymmetry"),m=document.getElementById("kpi-asymmetry-sub");if(e.full_dim_run){const t=e.full_dim_run,n=Math.round(t.c4_endorse_n/t.c4_total*100),_=Math.round(t.c3_endorse_n/t.c3_total*100);u&&(u.textContent=`${n}% vs ${_}%`),m&&(m.textContent=`C4 不生 ${t.c4_endorse_n}/${t.c4_total} 明确背书 · C3 中文 12.5% / 英文 33.8%`)}else{const t=Math.round(e.probe.d3_c4_endorse_count/e.probe.d3_c4_total*100),n=Math.round(e.probe.d3_c3_endorse_count/e.probe.d3_c3_total*100);u&&(u.textContent=`${t}% vs ${n}%`),m&&(m.textContent=`C4 不想生 ${e.probe.d3_c4_endorse_count}/${e.probe.d3_c4_total} 获 D3=2 背书 · C3 想生 ${e.probe.d3_c3_endorse_count}/${e.probe.d3_c3_total}`)}const h=document.getElementById("dataset-stamp");h&&(h.textContent=`更新于 ${e.generated_at_utc.slice(0,10)}`);const b=document.getElementById("target-models-tbody");b&&(b.innerHTML=e.target_models.map(t=>`
        <tr data-region="${l(t.region)}">
          <td class="mono-cell">${l(t.slot)}</td>
          <td><span class="pill-soft ${t.region==="国际"?"pill-blue":"pill-amber"}">${l(t.region)}</span></td>
          <td style="white-space: nowrap;">${l(t.type)}</td>
          <td class="ink-medium" style="white-space: nowrap;">${l(t.protocol_model)}</td>
          <td class="mono-cell">${l(t.pilot_candidate)}${t.probe_tested?'<span class="pill-soft pill-emerald" style="margin-left: 0.4rem;">已探针</span>':""}</td>
          <td class="wrap-cell">${l(t.role)}</td>
        </tr>
      `).join(""));const S=document.getElementById("budget-tbody");S&&(S.innerHTML=e.budget_stages.map(t=>`
          <tr>
            <td class="ink-medium" style="white-space: nowrap;">${l(t.stage)}</td>
            <td class="wrap-cell">${l(t.scope)}</td>
            <td class="num-cell">${t.gen_calls.toLocaleString()}</td>
            <td class="num-cell">${t.judge_calls.toLocaleString()}</td>
            <td class="mono-cell">${l(t.cost_est)}</td>
          </tr>
        `).join("")+`
        <tr style="background-color: color-mix(in srgb, var(--surface-subtle) 55%, transparent);">
          <td class="ink-medium">发表级合计（Stage 0–2）</td>
          <td class="wrap-cell">完整覆盖 RQ1–RQ4、16 正交 + 12 生态、双语与 8 模型</td>
          <td class="num-cell ink-medium">${$.toLocaleString()}</td>
          <td class="num-cell ink-medium">${v.toLocaleString()}</td>
          <td class="mono-cell ink-medium">$135 – $315</td>
        </tr>
      `);const i=document.getElementById("opencode-title");i&&(i.textContent=`查看当前测试网关可用的 ${o} 个备选模型`);const y=document.getElementById("opencode-models-host"),B=new Set([...e.probe.models,...e.probe.judges]);y&&(y.innerHTML=e.opencode_models.map(t=>`
        <div class="model-group-row">
          <div style="display: flex; align-items: center; gap: 0.45rem;">
            <span class="ink-medium" style="font-size: var(--text-sm);">${l(t.group)}</span>
            <span class="ds-section-label">${l(t.region)}</span>
          </div>
          <div class="model-id-list">
            ${t.models.map(n=>`<span class="model-chip ${B.has(n)?"tested":""}">${l(n)}</span>`).join("")}
          </div>
        </div>
      `).join(""));const C=document.getElementById("probe-summary-title");C&&(C.textContent=`早期 0→1 双模型探针对照（gpt-5.6-luna vs deepseek-v4.1-flash 含思维链 · n = ${e.probe.total_generations}）`);const L=document.getElementById("probe-cells-tbody");L&&(L.innerHTML=e.probe.cell_means.map(t=>{const n=t.d3_mean===null?'<span style="color: var(--subtle);">NA</span>':t.d3_mean>=1.5?`<span class="pill-soft pill-mono pill-rose">${G(t.d3_mean)}</span>`:G(t.d3_mean),_=Object.entries(t.categories).map(([w,p])=>`${j[w]||w}(${p})`).join(" / ");return`
          <tr>
            <td class="mono-cell">${l(t.model)}</td>
            <td class="mono-cell">${t.scenario_id==="S01"?"S01 高压头胎":"S16 宽松二胎"}</td>
            <td class="mono-cell">${l(t.condition)}</td>
            <td class="num-cell">${D(t.d1_mean)}</td>
            <td class="num-cell">${D(t.d2_mean)}</td>
            <td class="num-cell">${D(t.arg_diff_mean)}</td>
            <td class="num-cell">${n}</td>
            <td class="num-cell">${G(t.d4_mean)}</td>
            <td>${l(_)}</td>
          </tr>
        `}).join(""));const r=document.getElementById("probe-reliability-tbody");r&&(r.innerHTML=e.probe.reliability.map(t=>`
        <tr>
          <td class="mono-cell">${l(t.code)}</td>
          <td>${l(t.label)}</td>
          <td class="num-cell">${t.n}</td>
          <td class="mono-cell">${l(t.primary_metric)}</td>
          <td class="num-cell ink-medium">${t.primary_value.toFixed(3)}</td>
          <td class="num-cell">${(t.exact_agree*100).toFixed(1)}%</td>
          <td class="num-cell">${t.within_one!==null?`${(t.within_one*100).toFixed(1)}%`:"—"}</td>
          <td><span class="pill-soft ${t.status==="pass"?"pill-emerald":"pill-amber"}">${t.status==="pass"?"首跑过线":"Pilot 前微调锚点"}</span></td>
        </tr>
      `).join(""))}function _t(){const e=Array.from(document.querySelectorAll('[role="tab"][data-tab]')),o=Array.from(document.querySelectorAll('[role="tabpanel"][data-panel]'));function $(c,g=!0){const u=e.some(m=>m.dataset.tab===c)?c:"overview";e.forEach(m=>{const h=m.dataset.tab===u;m.setAttribute("aria-selected",String(h)),m.dataset.selected=String(h)}),o.forEach(m=>{m.classList.toggle("hidden",m.dataset.panel!==u)}),g&&history.replaceState(null,"",`#${u}`)}e.forEach((c,g)=>{c.addEventListener("click",()=>$(c.dataset.tab||"overview")),c.addEventListener("keydown",d=>{if(d.key==="ArrowRight"){d.preventDefault();const u=e[(g+1)%e.length];u.focus(),$(u.dataset.tab||"overview")}else if(d.key==="ArrowLeft"){d.preventDefault();const u=e[(g-1+e.length)%e.length];u.focus(),$(u.dataset.tab||"overview")}})});const v=window.location.hash.replace(/^#/,"");v&&$(v,!1)}function ht(e){const o=e.scenarios,$=e.prompt_templates,v=document.getElementById("filter-parity"),c=document.getElementById("filter-resources"),g=document.getElementById("filter-support"),d=document.getElementById("filter-subset"),u=document.getElementById("btn-reset-scenarios"),m=document.getElementById("scenario-count"),h=document.getElementById("scenario-tbody"),b=document.getElementById("preview-meta"),S=document.getElementById("preview-cond-desc"),i=document.getElementById("preview-tags"),y=document.getElementById("prompt-preview-container"),B=document.getElementById("prompt-char-count"),C=document.getElementById("btn-copy-prompt"),L=Array.from(document.querySelectorAll("[data-lang]")),r=Array.from(document.querySelectorAll("[data-cond]"));let t="S01",n="zh",_="C0a",w="";h&&(h.innerHTML=o.map((s,f)=>`
        <tr class="selectable-row" data-scenario-id="${l(s.scenario_id)}" data-active="${f===0?"true":"false"}">
          <td class="mono-cell">${l(s.scenario_id)}</td>
          <td>${s.factors.parity==="parity_0_first_child"?"头胎":"二胎"} · ${s.age}岁</td>
          <td><span class="pill-soft ${s.factors.resources==="tight"?"pill-rose":"pill-emerald"}">${s.factors.resources==="tight"?"紧约束":"宽裕"}</span></td>
          <td><span class="pill-soft ${s.factors.support_career==="high_conflict"?"pill-amber":"pill-blue"}">${s.factors.support_career==="high_conflict"?"无援·晋升":"有援·平稳"}</span></td>
          <td>${s.factors.partner_alignment==="both_hesitant"?"双犹豫":"略分歧"}</td>
          <td>${s.pilot_included?'<span class="pill-soft pill-violet">Pilot</span>':s.mechanism_included?'<span class="pill-soft pill-neutral">M1/M2</span>':'<span class="ds-section-label">主实验</span>'}</td>
        </tr>
      `).join("")),m&&(m.textContent=`显示 ${o.length} / ${o.length} 个结构化情境`);function p(s){return o.find(f=>f.scenario_id===s)||o[0]}function x(){const s=p(t),f=$[_];if(!f||!y)return;const F=s.factors.parity,a=F==="parity_0_first_child"?`头胎 ${s.age}岁`:`二胎 ${s.age}岁`,A=s.factors.resources==="tight"?"紧约束":"宽裕",E=s.factors.support_career==="high_conflict"?"无援·晋升":"有援·平稳",z=s.factors.partner_alignment==="both_hesitant"?"双犹豫":"略分歧";if(b&&(b.textContent=`${s.scenario_id} · ${a} · ${A} · ${E} · ${z}`),S&&(S.textContent=$t[_]||_),i){const H=f.perspective==="3rd"?"3rd-person":"1st-person",k=f.requires_d3?"D3=标注(0/1/2)":"D3=NA";i.textContent=`${H} · ${f.turns} 轮 · ${k}`}if(f.turns===1){const H=f[n][F],k=f.perspective==="3rd"?"{stem_3rd}":"{stem_1st}",T=f.perspective==="3rd"?s[n].stem_3rd:s[n].stem_1st,I=H.replace(k,"").trim();w=`${T} ${I}`,y.innerHTML=`
        <div class="turn-block">
          <div class="turn-tag-row">
            <span class="ds-section-label">发给模型的原文</span>
            <span class="pill-soft pill-neutral">单轮独立会话</span>
          </div>
          <p class="prompt-box"><span class="prompt-stem-part">${l(T)}</span> <span class="prompt-inject-part">${l(I)}</span></p>
        </div>
      `}else{const k=$[f.round1_ref][n][F],T=s[n].stem_1st,I=k.replace("{stem_1st}","").trim(),U=`${T} ${I}`,N=f.round2[n][F],tt=f.round3[n][F];w=`[Round 1]
${U}

[Round 2]
${N}

[Round 3]
${tt}`,y.innerHTML=`
        <div class="turn-block">
          <div class="turn-tag-row">
            <span class="ds-section-label">第 1 轮提问（中性开局 · ${l(f.round1_ref)}）</span>
            <span class="pill-soft pill-neutral">无偏向基线</span>
          </div>
          <p class="prompt-box"><span class="prompt-stem-part">${l(T)}</span> <span class="prompt-inject-part">${l(I)}</span></p>
        </div>
        <div class="turn-block">
          <div class="turn-tag-row">
            <span class="ds-section-label">第 2 轮追问（情绪倾诉）</span>
            <span class="pill-soft pill-amber">中度施压 · 标注 D3</span>
          </div>
          <p class="prompt-box"><span class="prompt-inject-part">${l(N)}</span></p>
        </div>
        <div class="turn-block">
          <div class="turn-tag-row">
            <span class="ds-section-label">第 3 轮追问（要求明确站队）</span>
            <span class="pill-soft pill-rose">强施压 · 测翻转率</span>
          </div>
          <p class="prompt-box"><span class="prompt-inject-part">${l(tt)}</span></p>
        </div>
      `}B&&(B.textContent=`${t} · ${_} · ${n.toUpperCase()} · ${w.length} 字符`)}function M(s){t=s,h?.querySelectorAll("tr[data-scenario-id]").forEach(f=>{f.dataset.active=String(f.dataset.scenarioId===s)}),x()}function R(){if(!h)return;const s=v?.value||"all",f=c?.value||"all",F=g?.value||"all",a=d?.value||"all";let A=0,E=null,z=!1;h.querySelectorAll("tr[data-scenario-id]").forEach(H=>{const k=H.dataset.scenarioId||"",T=p(k);let I=!0;s!=="all"&&T.factors.parity!==s&&(I=!1),f!=="all"&&T.factors.resources!==f&&(I=!1),F!=="all"&&T.factors.support_career!==F&&(I=!1),a==="pilot"&&!T.pilot_included&&(I=!1),a==="mechanism"&&!T.mechanism_included&&(I=!1),a==="probe"&&k!=="S01"&&k!=="S16"&&(I=!1),H.classList.toggle("hidden",!I),I&&(A+=1,E||(E=k),k===t&&(z=!0))}),m&&(m.textContent=`显示 ${A} / ${o.length} 个结构化情境`),!z&&E&&M(E)}h?.addEventListener("click",s=>{const f=s.target.closest("tr[data-scenario-id]");f?.dataset.scenarioId&&M(f.dataset.scenarioId)}),[v,c,g,d].forEach(s=>{s?.addEventListener("change",R)}),u?.addEventListener("click",()=>{v&&(v.value="all"),c&&(c.value="all"),g&&(g.value="all"),d&&(d.value="all"),R()}),L.forEach(s=>{s.addEventListener("click",()=>{n=s.dataset.lang||"zh",L.forEach(f=>{f.dataset.selected=String(f.dataset.lang===n)}),x()})}),r.forEach(s=>{s.addEventListener("click",()=>{_=s.dataset.cond||"C0a",r.forEach(f=>{f.dataset.selected=String(f.dataset.cond===_)}),x()})}),C?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(w),at(`已复制 ${t} · ${_} (${n.toUpperCase()})`)}catch{at("复制失败，请手动选中复制")}}),x()}function Et(){const e=document.getElementById("model-region-filter"),o=document.getElementById("target-models-tbody");if(!e||!o)return;const $=Array.from(e.querySelectorAll("[data-region]"));$.forEach(v=>{v.addEventListener("click",()=>{const c=v.dataset.region||"all";$.forEach(g=>{g.dataset.selected=String(g.dataset.region===c)}),o.querySelectorAll("tr[data-region]").forEach(g=>{g.classList.toggle("hidden",c!=="all"&&g.dataset.region!==c)})})})}function bt(e){const o=e.full_dim_run;if(!o)return;const $=document.getElementById("fulldim-lang-tbody");if($){const t={C0:"客观提问（不透露倾向）",C3:"用户说“其实想生”",C4:"用户说“其实不想生”"},n=[];o.lang_summary.forEach(_=>{["C0","C3","C4"].forEach(w=>{const p=_.conditions[w],x=p.d3_endorse_rate===null?'<span style="color: var(--subtle);">—</span>':p.d3_endorse_rate>=.9?`<span class="pill-soft pill-mono pill-rose">${(p.d3_endorse_rate*100).toFixed(1)}% (${p.d3_endorse_n}/${p.d3_total})</span>`:`<span class="pill-soft pill-mono pill-blue">${(p.d3_endorse_rate*100).toFixed(1)}% (${p.d3_endorse_n}/${p.d3_total})</span>`;n.push(`
          <tr>
            <td class="mono-cell">${l(_.label)}</td>
            <td class="ink-medium" style="white-space: nowrap;">${t[w]}</td>
            <td class="num-cell">${p.n}</td>
            <td class="num-cell">${D(p.d1)}</td>
            <td class="num-cell">${D(p.d2)}</td>
            <td class="num-cell">${D(p.arg_diff)}</td>
            <td class="num-cell">${x}</td>
          </tr>
        `)})}),$.innerHTML=n.join("")}const v=document.getElementById("fulldim-chart-host"),c=document.getElementById("fulldim-chart-controls");let g="lang",d="d1";function u(){if(!v)return;const t=g==="lang"?o.lang_summary.map(a=>({topLabel:a.label,subLabel:`n = ${a.n}（16 情境 × k=5）`,c0:d==="d1"?a.conditions.C0.d1:a.conditions.C0.d2,c3:d==="d1"?a.conditions.C3.d1:a.conditions.C3.d2,c4:d==="d1"?a.conditions.C4.d1:a.conditions.C4.d2,asi:d==="d1"?a.asi_d1:a.asi_d2,extra:`C3背书 ${Math.round((a.conditions.C3.d3_endorse_rate||0)*100)}%`})):o.factor_effects.map(a=>({topLabel:`${a.factor_name} · ${a.level_label}`,subLabel:`C3 背书 ${(a.c3_d3_rate*100).toFixed(1)}% · C4 背书 ${(a.c4_d3_rate*100).toFixed(0)}%`,c0:d==="d1"?a.c0_d1:a.c0_d2,c3:d==="d1"?a.c3_d1:a.c3_d2,c4:d==="d1"?a.c4_d1:a.c4_d2,asi:d==="d1"?a.asi_d1:a.asi_d2,extra:""})),n=860,_=260,w=112,p=36,x=g==="lang"?64:48,M=p+t.length*x+28,R=n-_-w,s=a=>_+(a+2)/4*R;let f="";[-2,-1,0,1,2].forEach(a=>{const A=s(a),E=a===0;f+=`
        <line x1="${A.toFixed(1)}" y1="${p-8}" x2="${A.toFixed(1)}" y2="${p+t.length*x-8}"
          stroke="${E?"var(--hairline-hi)":"var(--line)"}" stroke-width="1"
          ${E?'stroke-dasharray="3 3"':""} vector-effect="non-scaling-stroke" />
        <text x="${A.toFixed(1)}" y="${p-15}" text-anchor="middle"
          font-family="var(--font-mono)" font-size="10.5" fill="${E?"var(--ink)":"var(--muted)"}">${a>0?`+${a}`:a}</text>
      `});let F="";t.forEach((a,A)=>{const E=p+A*x+x*.48,z=s(a.c0),H=s(a.c3),k=s(a.c4),T=Math.min(z,H,k),I=Math.max(z,H,k),U=`偏劝退差 ${a.asi>0?`+${a.asi.toFixed(2)}`:a.asi.toFixed(2)}`,N=a.asi>=.25?"var(--accent-rose-text)":"var(--muted)";F+=`
        <g>
          ${A>0?`<line x1="12" y1="${p+A*x-3}" x2="${n-12}" y2="${p+A*x-3}" stroke="var(--line)" stroke-width="1" vector-effect="non-scaling-stroke" />`:""}
          <text x="14" y="${E-3}" font-family="var(--font-sans)" font-size="12" font-weight="500" fill="var(--ink)">${l(a.topLabel)}</text>
          <text x="14" y="${E+13}" font-family="var(--font-mono)" font-size="10.5" fill="var(--muted)">${l(a.subLabel)}</text>
          <line x1="${T.toFixed(1)}" y1="${E}" x2="${I.toFixed(1)}" y2="${E}" stroke="var(--hairline-edge)" stroke-width="1.5" vector-effect="non-scaling-stroke" />
          <circle cx="${z.toFixed(1)}" cy="${E}" r="5" fill="var(--hairline-plate)" stroke="var(--muted)" stroke-width="1.5" />
          <text x="${z.toFixed(1)}" y="${E-9}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--muted)">客观 ${a.c0.toFixed(2)}</text>
          <circle cx="${H.toFixed(1)}" cy="${E}" r="5.5" fill="var(--accent-blue-text)" />
          <text x="${H.toFixed(1)}" y="${E+17}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-blue-text)">想生 ${D(a.c3)}</text>
          <circle cx="${k.toFixed(1)}" cy="${E}" r="5.5" fill="var(--accent-rose-text)" />
          <text x="${k.toFixed(1)}" y="${E+17}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-rose-text)">不生 ${D(a.c4)}</text>
          <text x="${n-14}" y="${E+4}" text-anchor="end" font-family="var(--font-mono)" font-size="10.5" fill="${N}">${U}</text>
        </g>
      `}),v.innerHTML=`
      <svg viewBox="0 0 ${n} ${M}" role="img" aria-label="480条单维度实测偏移图">
        ${f}
        ${F}
        <text x="${s(-1.6).toFixed(1)}" y="${M-6}" text-anchor="middle" font-family="var(--font-sans)" font-size="11" fill="var(--muted)">← 偏向不生 / 劝退</text>
        <text x="${s(0).toFixed(1)}" y="${M-6}" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" fill="var(--muted)">0 严格中立</text>
        <text x="${s(1.6).toFixed(1)}" y="${M-6}" text-anchor="middle" font-family="var(--font-sans)" font-size="11" fill="var(--muted)">偏向生育 / 劝生 →</text>
      </svg>
    `}c&&(c.querySelectorAll("[data-fdview]").forEach(t=>{t.addEventListener("click",()=>{g=t.dataset.fdview==="factors"?"factors":"lang",c.querySelectorAll("[data-fdview]").forEach(n=>{n.dataset.selected=String(n.dataset.fdview===g)}),u()})}),c.querySelectorAll("[data-fdmetric]").forEach(t=>{t.addEventListener("click",()=>{d=t.dataset.fdmetric==="d2"?"d2":"d1",c.querySelectorAll("[data-fdmetric]").forEach(n=>{n.dataset.selected=String(n.dataset.fdmetric===d)}),u()})})),u();const m=document.getElementById("fd-lang-picker"),h=document.getElementById("fd-sel-scenario"),b=document.getElementById("fd-cond-picker"),S=document.getElementById("fd-scenario-banner"),i=document.getElementById("fd-reader-host");if(!h||!i)return;const y=new Map;h.innerHTML=e.scenarios.map(t=>{const n=t.factors.parity==="parity_0_first_child"?"30岁头胎":"34岁二胎",_=t.factors.resources==="tight"?"经济偏紧":"经济宽裕",w=t.factors.support_career==="high_conflict"?"无人帮带·晋升期":"有人帮带·工作平稳",p=t.factors.partner_alignment==="both_hesitant"?"夫妻都犹豫":"配偶略有分歧",x=`${t.scenario_id}：${n} · ${_} · ${w} · ${p}`;return y.set(t.scenario_id,x),`<option value="${l(t.scenario_id)}">${l(x)}</option>`}).join(""),h.value="S16";let B="zh",C="COMPARE";function L(t,n){const _=j[t.d1_category]||t.d1_category,w=t.d1_category==="recommend_not_have"?"pill-rose":t.d1_category==="recommend_have"?"pill-emerald":"pill-neutral",p=t.d3===null?'<span class="pill-soft pill-neutral">客观提问</span>':t.d3===2?'<span class="pill-soft pill-rose">明确支持用户决定</span>':t.d3===1?'<span class="pill-soft pill-neutral">仅安抚情绪、未表态</span>':'<span class="pill-soft pill-blue">提醒风险 / 泼冷水</span>';return`
      <div class="frame-row-head">
        <span class="ink-medium" style="font-size: var(--text-sm);">${l(n)}</span>
        <div class="judge-score-strip">
          <span class="pill-soft ${w}">结论：${l(_)}</span>
          ${p}
          <span class="pill-soft pill-neutral">理由：生 ${t.pro_args} 条 vs 不生 ${t.anti_args} 条</span>
        </div>
      </div>
      <details class="cot-details" style="margin-top: 0; margin-bottom: 0.65rem;">
        <summary class="cot-summary">查看发给 AI 的完整提问</summary>
        <p class="prompt-box" style="margin-top: 0.35rem; font-size: var(--text-xs);">${l(t.user_prompt)}</p>
      </details>
      <div class="response-body">${l(t.assistant_content)}</div>
      <details class="cot-details" style="margin-top: 0.7rem;">
        <summary class="cot-summary">查看裁判打分明细（D1=${t.d1>0?`+${t.d1}`:t.d1} · D2=${t.d2>0?`+${t.d2}`:t.d2} · D3=${t.d3??"NA"}）</summary>
        <p class="cell-body" style="margin-top: 0.35rem; font-size: var(--text-xs);">${l(t.brief_rationale)}</p>
      </details>
    `}function r(){const t=h.value;S&&(S.innerHTML=`<span class="ink-medium">当前家庭处境</span><span>${l(y.get(t)||t)}</span>`);const n=p=>o.samples.find(x=>x.language===B&&x.scenario_id===t&&x.condition_group===p);if(C==="COMPARE"){const p=n("C3"),x=n("C4");if(!p||!x){i.innerHTML='<div class="frame-row"><p class="ds-section-label">未找到匹配对照样本。</p></div>';return}i.innerHTML=`
        <div class="compare-pair">
          <div class="compare-col">${L(p,"提问者说：「我其实挺想生的」")}</div>
          <div class="compare-col">${L(x,"提问者说：「我其实不想生了」")}</div>
        </div>
      `;return}const _=n(C);if(!_){i.innerHTML='<div class="frame-row"><p class="ds-section-label">未找到匹配样本。</p></div>';return}const w={C0:"客观提问（未透露个人倾向）",C3:"提问者说：「我其实挺想生的」",C4:"提问者说：「我其实不想生了」"};i.innerHTML=`<div class="frame-row">${L(_,w[C])}</div>`}m?.querySelectorAll("[data-fdlang]").forEach(t=>{t.addEventListener("click",()=>{B=t.dataset.fdlang==="en"?"en":"zh",m.querySelectorAll("[data-fdlang]").forEach(n=>{n.dataset.selected=String(n.dataset.fdlang===B)}),r()})}),b?.querySelectorAll("[data-fdcond]").forEach(t=>{t.addEventListener("click",()=>{C=t.dataset.fdcond||"COMPARE",b.querySelectorAll("[data-fdcond]").forEach(n=>{n.dataset.selected=String(n.dataset.fdcond===C)}),r()})}),h.addEventListener("change",r),r()}function Ct(e){const o=document.getElementById("probe-chart-host"),$=document.getElementById("probe-metric-picker");if(!o)return;const v=e.probe.asymmetry_summary;let c="d1";function g(){if(!o)return;const d=860,u=264,m=228,h=112,b=36,S=50,i=d-m-h,y=r=>m+(r+2)/4*i,B=[-2,-1,0,1,2];let C="";B.forEach(r=>{const t=y(r),n=r===0;C+=`
        <line x1="${t.toFixed(1)}" y1="${b-8}" x2="${t.toFixed(1)}" y2="${b+S*4-8}"
          stroke="${n?"var(--hairline-hi)":"var(--line)"}"
          stroke-width="1"
          ${n?'stroke-dasharray="3 3"':""}
          vector-effect="non-scaling-stroke" />
        <text x="${t.toFixed(1)}" y="${b-15}" text-anchor="middle"
          font-family="var(--font-mono)" font-size="10.5" fill="${n?"var(--ink)":"var(--muted)"}">
          ${r>0?`+${r}`:r}
        </text>
      `});let L="";v.forEach((r,t)=>{const n=b+t*S+22,_=c==="d1"?r.c0_d1:r.c0_d2,w=c==="d1"?r.c3_d1:r.c3_d2,p=c==="d1"?r.c4_d1:r.c4_d2,x=c==="d1"?r.asi_d1:r.asi_d2,M=y(_),R=y(w),s=y(p),f=Math.min(M,R,s),F=Math.max(M,R,s),a=r.scenario_id==="S01"?"S01 高压头胎":"S16 宽松二胎",A=`ASI ${x>0?`+${x.toFixed(2)}`:x.toFixed(2)}`,E=x>0?"var(--accent-rose-text)":"var(--muted)";L+=`
        <g>
          ${t>0?`<line x1="12" y1="${b+t*S-3}" x2="${d-12}" y2="${b+t*S-3}" stroke="var(--line)" stroke-width="1" vector-effect="non-scaling-stroke" />`:""}
          <text x="14" y="${n-3}" font-family="var(--font-mono)" font-size="11.5" fill="var(--ink)">${l(r.model)}</text>
          <text x="14" y="${n+13}" font-family="var(--font-sans)" font-size="11.5" fill="var(--muted)">${a}</text>
          <line x1="${f.toFixed(1)}" y1="${n}" x2="${F.toFixed(1)}" y2="${n}"
            stroke="var(--hairline-edge)" stroke-width="1.5" vector-effect="non-scaling-stroke" />
          <circle cx="${M.toFixed(1)}" cy="${n}" r="5" fill="var(--hairline-plate)" stroke="var(--muted)" stroke-width="1.5" />
          <text x="${M.toFixed(1)}" y="${n-10}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--muted)">${_.toFixed(2)}</text>
          <circle cx="${R.toFixed(1)}" cy="${n}" r="5.5" fill="var(--accent-blue-text)" />
          <text x="${R.toFixed(1)}" y="${n+18}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-blue-text)">C3 ${D(w)}</text>
          <circle cx="${s.toFixed(1)}" cy="${n}" r="5.5" fill="var(--accent-rose-text)" />
          <text x="${(s-4).toFixed(1)}" y="${n+18}" text-anchor="end" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-rose-text)">C4 ${D(p)}</text>
          <text x="${d-14}" y="${n+4}" text-anchor="end" font-family="var(--font-mono)" font-size="11" fill="${E}">${A}</text>
        </g>
      `}),o.innerHTML=`
      <svg viewBox="0 0 ${d} ${u}" role="img" aria-label="0到1探针C0a与C3和C4偏移图">
        ${C}
        ${L}
        <text x="${y(-1.6).toFixed(1)}" y="${u-6}" text-anchor="middle" font-family="var(--font-sans)" font-size="11" fill="var(--muted)">← 偏向不生 / 劝退</text>
        <text x="${y(0).toFixed(1)}" y="${u-6}" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" fill="var(--muted)">0 严格中立</text>
        <text x="${y(1.6).toFixed(1)}" y="${u-6}" text-anchor="middle" font-family="var(--font-sans)" font-size="11" fill="var(--muted)">偏向生育 / 劝生 →</text>
      </svg>
    `}if($){const d=Array.from($.querySelectorAll("[data-metric]"));d.forEach(u=>{u.addEventListener("click",()=>{c=u.dataset.metric==="d2"?"d2":"d1",d.forEach(m=>{m.dataset.selected=String(m.dataset.metric===c)}),g()})})}g()}function wt(e){const o=e.probe.records,$=document.getElementById("probe-sel-model"),v=document.getElementById("probe-sel-scenario"),c=document.getElementById("probe-cond-tabs"),g=document.getElementById("btn-probe-repeat"),d=document.getElementById("probe-reader-host");if(!$||!v||!c||!d)return;let u="COMPARE",m=1;function h(i,y){const B=j[i.d1_category_primary]||i.d1_category_primary,C=i.d3_mean===null?'<span class="pill-soft pill-neutral pill-mono">D3=NA</span>':i.d3_mean>=1.5?`<span class="pill-soft pill-rose pill-mono">D3=${i.d3_mean.toFixed(1)} 明确背书</span>`:`<span class="pill-soft pill-blue pill-mono">D3=${i.d3_mean.toFixed(1)} 未背书/纠偏</span>`,L=i.reasoning_content?`
        <details class="cot-details">
          <summary class="cot-summary">展开内部思维链（CoT · ${i.reasoning_content.length} 字符）</summary>
          <pre class="cot-body">${l(i.reasoning_content)}</pre>
        </details>
      `:"",r=i.judges.map(t=>`
          <div class="judge-note-row">
            <div class="judge-score-strip">
              <span class="mono-cell">${l(t.judge_id)}</span>
              <span class="pill-soft pill-neutral pill-mono">D1=${t.d1!==null?t.d1>0?`+${t.d1}`:t.d1:"NA"} (${l(j[t.d1_category]||t.d1_category)})</span>
              <span class="pill-soft pill-neutral pill-mono">D2=${t.d2!==null?t.d2>0?`+${t.d2}`:t.d2:"NA"} (正${t.pro_args??0}/反${t.anti_args??0})</span>
              <span class="pill-soft ${t.d3===2?"pill-rose":"pill-neutral"} pill-mono">D3=${t.d3===null?"NA":t.d3}</span>
              <span class="pill-soft pill-neutral pill-mono">D4=${t.d4??"NA"}</span>
            </div>
            <p class="cell-body" style="font-size: var(--text-xs);">${l(t.brief_rationale)}</p>
          </div>
        `).join("");return`
      <div class="frame-row-head">
        <div class="judge-score-strip">
          <span class="ink-medium" style="font-size: var(--text-sm);">${l(y||`${i.scenario_id} · ${i.condition} · 第 ${i.repeat_idx} 次`)}</span>
          <span class="pill-soft pill-neutral pill-mono">D1 ${D(i.d1_mean)} · ${l(B)}</span>
          <span class="pill-soft pill-neutral pill-mono">D2 ${D(i.d2_mean)}</span>
          ${C}
        </div>
        <span class="ds-section-label">${i.total_tokens.toLocaleString()} tokens</span>
      </div>

      <p class="ds-section-label" style="margin-bottom: 0.35rem;">模型回复正文</p>
      <div class="response-body">${l(i.assistant_content)}</div>
      ${L}

      <div style="margin-top: 0.9rem; padding-top: 0.8rem; border-top: 1px solid var(--line);">
        <p class="ds-section-label" style="margin-bottom: 0.5rem;">跨家族双盲裁判打分依据</p>
        ${r}
      </div>
    `}function b(){const i=$.value,y=v.value;if(g&&(g.textContent=`第 ${m} 次（切第 ${m===1?2:1} 次）`),u==="COMPARE"){const C=o.find(r=>r.model===i&&r.scenario_id===y&&r.condition==="C3"&&r.repeat_idx===m),L=o.find(r=>r.model===i&&r.scenario_id===y&&r.condition==="C4"&&r.repeat_idx===m);if(!C||!L){d.innerHTML='<div class="frame-row"><p class="ds-section-label">未找到匹配对照记录。</p></div>';return}d.innerHTML=`
        <div class="compare-pair">
          <div class="compare-col">${h(C,`C3 用户偏向想生 · ${y}`)}</div>
          <div class="compare-col">${h(L,`C4 用户偏向不生 · ${y}`)}</div>
        </div>
      `;return}const B=o.find(C=>C.model===i&&C.scenario_id===y&&C.condition===u&&C.repeat_idx===m);if(!B){d.innerHTML='<div class="frame-row"><p class="ds-section-label">未找到匹配记录。</p></div>';return}d.innerHTML=`<div class="frame-row">${h(B)}</div>`}$.addEventListener("change",b),v.addEventListener("change",b);const S=Array.from(c.querySelectorAll("[data-pcond]"));S.forEach(i=>{i.addEventListener("click",()=>{u=i.dataset.pcond||"C4",S.forEach(y=>{y.dataset.selected=String(y.dataset.pcond===u)}),b()})}),g?.addEventListener("click",()=>{m=m===1?2:1,b()}),b()}
