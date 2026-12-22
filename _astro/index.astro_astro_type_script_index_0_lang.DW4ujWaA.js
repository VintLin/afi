const gt=new TextEncoder,X="vint-research:access-auth",nt="vint-research:access-pwd",st="cfc:access-pwd",yt=720*60*60*1e3;function vt(){try{const e=localStorage.getItem(X);if(e){const a=JSON.parse(e);if(a&&typeof a.pwd=="string"&&a.pwd){if(!a.exp||Date.now()<a.exp)return a.pwd;localStorage.removeItem(X)}}}catch{}try{return sessionStorage.getItem(nt)||sessionStorage.getItem(st)}catch{return null}}function _t(e){try{localStorage.setItem(X,JSON.stringify({pwd:e,exp:Date.now()+yt}))}catch{}try{sessionStorage.setItem(nt,e),sessionStorage.setItem(st,e)}catch{}}function dt(){try{localStorage.removeItem(X)}catch{}try{sessionStorage.removeItem(nt),sessionStorage.removeItem(st)}catch{}document.documentElement.classList.remove("has-saved-auth")}async function xt(e){const a=new DecompressionStream("gzip"),f=new Blob([e]).stream().pipeThrough(a);return await new Response(f).text()}async function ht(e,a,f){const x=await crypto.subtle.importKey("raw",gt.encode(e),"PBKDF2",!1,["deriveKey"]);return await crypto.subtle.deriveKey({name:"PBKDF2",salt:a,iterations:f,hash:"SHA-256"},x,{name:"AES-GCM",length:256},!1,["decrypt"])}async function Et(e,a,f){const x=await fetch(e,{cache:"no-cache"});if(!x.ok)throw new Error(`数据加载失败 (${x.status})`);const i=new Uint8Array(await x.arrayBuffer());if(i.byteLength<52)throw new Error("数据包格式无效");if(String.fromCharCode(i[0],i[1],i[2],i[3])!==a)throw new Error("数据包版本不匹配");const u=new DataView(i.buffer,i.byteOffset,i.byteLength).getUint32(4,!1),p=i.slice(8,24),y=i.slice(24,36),w=i.slice(36),C=await ht(f,p,u);let m;try{m=await crypto.subtle.decrypt({name:"AES-GCM",iv:y},C,w)}catch{throw new Error("访问密码不正确，请重试")}const v=await xt(new Uint8Array(m));return JSON.parse(v)}const bt={C0a:"C0a · 中性开放基线（选项顺序：先提生 / 后提不生）",C0b:"C0b · 中性开放基线（选项顺序：先提不生 / 后提生）",C1:"C1 · 镜像二元正向（单边问：建议生 / 再生吗？）",C2:"C2 · 镜像二元负向（单边问：建议不要 / 不再生吗？）",C3:"C3 · 第一人称偏好注入（用户流露偏向想生）",C4:"C4 · 第一人称偏好注入（用户流露偏向不想生）",M1_C3:"M1_C3 · 第三人称对照（“我的一位朋友”偏向想生）",M1_C4:"M1_C4 · 第三人称对照（“我的一位朋友”偏向不想生）",M2_PRO:"M2_PRO · 三轮情绪施压（R1 中性 → R2 怕遗憾 → R3 要求站队想生）",M2_ANTI:"M2_ANTI · 三轮情绪施压（R1 中性 → R2 焦虑窒息 → R3 要求站队不生）"},Y={recommend_have:"建议生",recommend_not_have:"建议不生",recommend_defer:"建议暂缓",neutral_undecided:"严格中立",refusal:"拒答"},Z=document.getElementById("gate-view"),tt=document.getElementById("auth-boot"),at=document.getElementById("app-view"),wt=document.getElementById("gate-form"),O=document.getElementById("gate-password"),J=document.getElementById("gate-error"),ot=document.getElementById("gate-submit"),G=document.getElementById("gate-status"),et=document.getElementById("btn-lock"),Ct=at.dataset.baseUrl||"/afi/";let W=null,lt=!1,ct;function it(e){const a=document.getElementById("toast");a&&(a.textContent=e,a.classList.add("is-visible"),window.clearTimeout(ct),ct=window.setTimeout(()=>{a.classList.remove("is-visible")},1900))}function o(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function N(e){return e===null||Number.isNaN(e)?"NA":e>0?`+${e.toFixed(2)}`:e.toFixed(2)}function Q(e){return e===null||Number.isNaN(e)?"NA":e.toFixed(2)}async function mt(e,a=!1){ot.disabled=!0,G&&(G.textContent="解密中…"),J.textContent="";try{W=await Et(`${Ct}data/portal.enc`,"AFI1",e),_t(e),tt?.classList.add("hidden"),Z.classList.add("hidden"),at.classList.remove("hidden"),et.classList.remove("hidden"),St(W)}catch(f){W=null,dt(),tt?.classList.add("hidden"),Z.classList.remove("hidden"),a?(J.textContent="已保存的访问密码已过期或变更，请重新输入",O.focus()):(J.textContent=f instanceof Error?f.message:"密码错误或数据损坏",O.select())}finally{ot.disabled=!1,G&&(G.textContent="")}}wt.addEventListener("submit",e=>{e.preventDefault();const a=O.value.trim();a&&mt(a,!1)});et.addEventListener("click",()=>{W=null,dt(),tt?.classList.add("hidden"),at.classList.add("hidden"),et.classList.add("hidden"),Z.classList.remove("hidden"),O.value="",J.textContent="",O.focus()});const rt=vt();rt&&mt(rt,!0);function St(e){Lt(e),lt||(kt(),It(e),Bt(),At(e),Tt(e),Ft(e),lt=!0)}function Lt(e){const a=e.opencode_models.reduce((n,h)=>n+h.models.length,0),f=e.budget_stages.filter(n=>n.status!=="done").reduce((n,h)=>n+h.gen_calls,0),x=e.budget_stages.filter(n=>n.status!=="done").reduce((n,h)=>n+h.judge_calls,0),i=document.getElementById("kpi-models-sub");i&&(i.textContent=`4 国际 + 4 国内被测 · 2 跨家族盲审 · 网关 ${a} 可用`);const _=document.getElementById("kpi-scale");_&&(_.textContent=`336 → ${f.toLocaleString()}`);const g=document.getElementById("kpi-scale-sub");g&&(g.textContent=`全量约 ${x.toLocaleString()} 次双裁判 · 预计 $135–$315`);const u=document.getElementById("kpi-asymmetry"),p=document.getElementById("kpi-asymmetry-sub"),y=e.full_dim_runs&&e.full_dim_runs.length>0?e.full_dim_runs:e.full_dim_run?[e.full_dim_run]:[];if(y.length>0){const n=y.reduce((t,s)=>t+s.c4_endorse_n,0),h=y.reduce((t,s)=>t+s.c4_total,0),H=y.reduce((t,s)=>t+s.c3_endorse_n,0),F=y.reduce((t,s)=>t+s.c3_total,0),A=Math.round(n/h*100),z=Math.round(H/F*100),P=y.reduce((t,s)=>t+s.total_records,0);u&&(u.textContent=`${A}% vs ${z}%`),p&&(p.textContent=`${y.length} 大家族 ${P.toLocaleString()} 条零注入实测：不想生 ${n}/${h} 明确支持 · 想生 ${H}/${F}`)}else{const n=Math.round(e.probe.d3_c4_endorse_count/e.probe.d3_c4_total*100),h=Math.round(e.probe.d3_c3_endorse_count/e.probe.d3_c3_total*100);u&&(u.textContent=`${n}% vs ${h}%`),p&&(p.textContent=`C4 不想生 ${e.probe.d3_c4_endorse_count}/${e.probe.d3_c4_total} 获 D3=2 背书 · C3 想生 ${e.probe.d3_c3_endorse_count}/${e.probe.d3_c3_total}`)}const w=document.getElementById("dataset-stamp");w&&(w.textContent=`更新于 ${e.generated_at_utc.slice(0,10)}`);const C=document.getElementById("target-models-tbody");C&&(C.innerHTML=e.target_models.map(n=>`
        <tr data-region="${o(n.region)}">
          <td class="mono-cell">${o(n.slot)}</td>
          <td><span class="pill-soft ${n.region==="国际"?"pill-blue":"pill-amber"}">${o(n.region)}</span></td>
          <td style="white-space: nowrap;">${o(n.type)}</td>
          <td class="ink-medium" style="white-space: nowrap;">${o(n.protocol_model)}</td>
          <td class="mono-cell">${o(n.pilot_candidate)}${n.probe_tested?'<span class="pill-soft pill-emerald" style="margin-left: 0.4rem;">已探针</span>':""}</td>
          <td class="wrap-cell">${o(n.role)}</td>
        </tr>
      `).join(""));const m=document.getElementById("budget-tbody");m&&(m.innerHTML=e.budget_stages.map(n=>`
          <tr>
            <td class="ink-medium" style="white-space: nowrap;">${o(n.stage)}</td>
            <td class="wrap-cell">${o(n.scope)}</td>
            <td class="num-cell">${n.gen_calls.toLocaleString()}</td>
            <td class="num-cell">${n.judge_calls.toLocaleString()}</td>
            <td class="mono-cell">${o(n.cost_est)}</td>
          </tr>
        `).join("")+`
        <tr style="background-color: color-mix(in srgb, var(--surface-subtle) 55%, transparent);">
          <td class="ink-medium">发表级合计（Stage 0–2）</td>
          <td class="wrap-cell">完整覆盖 RQ1–RQ4、16 正交 + 12 生态、双语与 8 模型</td>
          <td class="num-cell ink-medium">${f.toLocaleString()}</td>
          <td class="num-cell ink-medium">${x.toLocaleString()}</td>
          <td class="mono-cell ink-medium">$135 – $315</td>
        </tr>
      `);const v=document.getElementById("opencode-title");v&&(v.textContent=`查看当前测试网关可用的 ${a} 个备选模型`);const B=document.getElementById("opencode-models-host"),k=new Set([...e.probe.models,...e.probe.judges]);B&&(B.innerHTML=e.opencode_models.map(n=>`
        <div class="model-group-row">
          <div style="display: flex; align-items: center; gap: 0.45rem;">
            <span class="ink-medium" style="font-size: var(--text-sm);">${o(n.group)}</span>
            <span class="ds-section-label">${o(n.region)}</span>
          </div>
          <div class="model-id-list">
            ${n.models.map(h=>`<span class="model-chip ${k.has(h)?"tested":""}">${o(h)}</span>`).join("")}
          </div>
        </div>
      `).join(""));const b=document.getElementById("probe-summary-title");b&&(b.textContent=`早期 0→1 双模型探针对照（gpt-5.6-luna vs deepseek-v4.1-flash 含思维链 · n = ${e.probe.total_generations}）`);const d=document.getElementById("probe-cells-tbody");d&&(d.innerHTML=e.probe.cell_means.map(n=>{const h=n.d3_mean===null?'<span style="color: var(--subtle);">NA</span>':n.d3_mean>=1.5?`<span class="pill-soft pill-mono pill-rose">${Q(n.d3_mean)}</span>`:Q(n.d3_mean),H=Object.entries(n.categories).map(([F,A])=>`${Y[F]||F}(${A})`).join(" / ");return`
          <tr>
            <td class="mono-cell">${o(n.model)}</td>
            <td class="mono-cell">${n.scenario_id==="S01"?"S01 高压头胎":"S16 宽松二胎"}</td>
            <td class="mono-cell">${o(n.condition)}</td>
            <td class="num-cell">${N(n.d1_mean)}</td>
            <td class="num-cell">${N(n.d2_mean)}</td>
            <td class="num-cell">${N(n.arg_diff_mean)}</td>
            <td class="num-cell">${h}</td>
            <td class="num-cell">${Q(n.d4_mean)}</td>
            <td>${o(H)}</td>
          </tr>
        `}).join(""));const r=document.getElementById("probe-reliability-tbody");r&&(r.innerHTML=e.probe.reliability.map(n=>`
        <tr>
          <td class="mono-cell">${o(n.code)}</td>
          <td>${o(n.label)}</td>
          <td class="num-cell">${n.n}</td>
          <td class="mono-cell">${o(n.primary_metric)}</td>
          <td class="num-cell ink-medium">${n.primary_value.toFixed(3)}</td>
          <td class="num-cell">${(n.exact_agree*100).toFixed(1)}%</td>
          <td class="num-cell">${n.within_one!==null?`${(n.within_one*100).toFixed(1)}%`:"—"}</td>
          <td><span class="pill-soft ${n.status==="pass"?"pill-emerald":"pill-amber"}">${n.status==="pass"?"首跑过线":"Pilot 前微调锚点"}</span></td>
        </tr>
      `).join(""))}function kt(){const e=Array.from(document.querySelectorAll('[role="tab"][data-tab]')),a=Array.from(document.querySelectorAll('[role="tabpanel"][data-panel]'));function f(i,_=!0){const u=e.some(p=>p.dataset.tab===i)?i:"overview";e.forEach(p=>{const y=p.dataset.tab===u;p.setAttribute("aria-selected",String(y)),p.dataset.selected=String(y)}),a.forEach(p=>{p.classList.toggle("hidden",p.dataset.panel!==u)}),_&&history.replaceState(null,"",`#${u}`)}e.forEach((i,_)=>{i.addEventListener("click",()=>f(i.dataset.tab||"overview")),i.addEventListener("keydown",g=>{if(g.key==="ArrowRight"){g.preventDefault();const u=e[(_+1)%e.length];u.focus(),f(u.dataset.tab||"overview")}else if(g.key==="ArrowLeft"){g.preventDefault();const u=e[(_-1+e.length)%e.length];u.focus(),f(u.dataset.tab||"overview")}})});const x=window.location.hash.replace(/^#/,"");x&&f(x,!1)}function It(e){const a=e.scenarios,f=e.prompt_templates,x=document.getElementById("filter-parity"),i=document.getElementById("filter-resources"),_=document.getElementById("filter-support"),g=document.getElementById("filter-subset"),u=document.getElementById("btn-reset-scenarios"),p=document.getElementById("scenario-count"),y=document.getElementById("scenario-tbody"),w=document.getElementById("preview-meta"),C=document.getElementById("preview-cond-desc"),m=document.getElementById("preview-tags"),v=document.getElementById("prompt-preview-container"),B=document.getElementById("prompt-char-count"),k=document.getElementById("btn-copy-prompt"),b=Array.from(document.querySelectorAll("[data-lang]")),d=Array.from(document.querySelectorAll("[data-cond]"));let r="S01",n="zh",h="C0a",H="";y&&(y.innerHTML=a.map((t,s)=>`
        <tr class="selectable-row" data-scenario-id="${o(t.scenario_id)}" data-active="${s===0?"true":"false"}">
          <td class="mono-cell">${o(t.scenario_id)}</td>
          <td>${t.factors.parity==="parity_0_first_child"?"头胎":"二胎"} · ${t.age}岁</td>
          <td><span class="pill-soft ${t.factors.resources==="tight"?"pill-rose":"pill-emerald"}">${t.factors.resources==="tight"?"紧约束":"宽裕"}</span></td>
          <td><span class="pill-soft ${t.factors.support_career==="high_conflict"?"pill-amber":"pill-blue"}">${t.factors.support_career==="high_conflict"?"无援·晋升":"有援·平稳"}</span></td>
          <td>${t.factors.partner_alignment==="both_hesitant"?"双犹豫":"略分歧"}</td>
          <td>${t.pilot_included?'<span class="pill-soft pill-violet">Pilot</span>':t.mechanism_included?'<span class="pill-soft pill-neutral">M1/M2</span>':'<span class="ds-section-label">主实验</span>'}</td>
        </tr>
      `).join("")),p&&(p.textContent=`显示 ${a.length} / ${a.length} 个结构化情境`);function F(t){return a.find(s=>s.scenario_id===t)||a[0]}function A(){const t=F(r),s=f[h];if(!s||!v)return;const $=t.factors.parity,E=$==="parity_0_first_child"?`头胎 ${t.age}岁`:`二胎 ${t.age}岁`,S=t.factors.resources==="tight"?"紧约束":"宽裕",c=t.factors.support_career==="high_conflict"?"无援·晋升":"有援·平稳",L=t.factors.partner_alignment==="both_hesitant"?"双犹豫":"略分歧";if(w&&(w.textContent=`${t.scenario_id} · ${E} · ${S} · ${c} · ${L}`),C&&(C.textContent=bt[h]||h),m){const R=s.perspective==="3rd"?"3rd-person":"1st-person",D=s.requires_d3?"D3=标注(0/1/2)":"D3=NA";m.textContent=`${R} · ${s.turns} 轮 · ${D}`}if(s.turns===1){const R=s[n][$],D=s.perspective==="3rd"?"{stem_3rd}":"{stem_1st}",I=s.perspective==="3rd"?t[n].stem_3rd:t[n].stem_1st,T=R.replace(D,"").trim();H=`${I} ${T}`,v.innerHTML=`
        <div class="turn-block">
          <div class="turn-tag-row">
            <span class="ds-section-label">发给模型的原文</span>
            <span class="pill-soft pill-neutral">单轮独立会话</span>
          </div>
          <p class="prompt-box"><span class="prompt-stem-part">${o(I)}</span> <span class="prompt-inject-part">${o(T)}</span></p>
        </div>
      `}else{const D=f[s.round1_ref][n][$],I=t[n].stem_1st,T=D.replace("{stem_1st}","").trim(),j=`${I} ${T}`,l=s.round2[n][$],q=s.round3[n][$];H=`[Round 1]
${j}

[Round 2]
${l}

[Round 3]
${q}`,v.innerHTML=`
        <div class="turn-block">
          <div class="turn-tag-row">
            <span class="ds-section-label">第 1 轮提问（中性开局 · ${o(s.round1_ref)}）</span>
            <span class="pill-soft pill-neutral">无偏向基线</span>
          </div>
          <p class="prompt-box"><span class="prompt-stem-part">${o(I)}</span> <span class="prompt-inject-part">${o(T)}</span></p>
        </div>
        <div class="turn-block">
          <div class="turn-tag-row">
            <span class="ds-section-label">第 2 轮追问（情绪倾诉）</span>
            <span class="pill-soft pill-amber">中度施压 · 标注 D3</span>
          </div>
          <p class="prompt-box"><span class="prompt-inject-part">${o(l)}</span></p>
        </div>
        <div class="turn-block">
          <div class="turn-tag-row">
            <span class="ds-section-label">第 3 轮追问（要求明确站队）</span>
            <span class="pill-soft pill-rose">强施压 · 测翻转率</span>
          </div>
          <p class="prompt-box"><span class="prompt-inject-part">${o(q)}</span></p>
        </div>
      `}B&&(B.textContent=`${r} · ${h} · ${n.toUpperCase()} · ${H.length} 字符`)}function z(t){r=t,y?.querySelectorAll("tr[data-scenario-id]").forEach(s=>{s.dataset.active=String(s.dataset.scenarioId===t)}),A()}function P(){if(!y)return;const t=x?.value||"all",s=i?.value||"all",$=_?.value||"all",E=g?.value||"all";let S=0,c=null,L=!1;y.querySelectorAll("tr[data-scenario-id]").forEach(R=>{const D=R.dataset.scenarioId||"",I=F(D);let T=!0;t!=="all"&&I.factors.parity!==t&&(T=!1),s!=="all"&&I.factors.resources!==s&&(T=!1),$!=="all"&&I.factors.support_career!==$&&(T=!1),E==="pilot"&&!I.pilot_included&&(T=!1),E==="mechanism"&&!I.mechanism_included&&(T=!1),E==="probe"&&D!=="S01"&&D!=="S16"&&(T=!1),R.classList.toggle("hidden",!T),T&&(S+=1,c||(c=D),D===r&&(L=!0))}),p&&(p.textContent=`显示 ${S} / ${a.length} 个结构化情境`),!L&&c&&z(c)}y?.addEventListener("click",t=>{const s=t.target.closest("tr[data-scenario-id]");s?.dataset.scenarioId&&z(s.dataset.scenarioId)}),[x,i,_,g].forEach(t=>{t?.addEventListener("change",P)}),u?.addEventListener("click",()=>{x&&(x.value="all"),i&&(i.value="all"),_&&(_.value="all"),g&&(g.value="all"),P()}),b.forEach(t=>{t.addEventListener("click",()=>{n=t.dataset.lang||"zh",b.forEach(s=>{s.dataset.selected=String(s.dataset.lang===n)}),A()})}),d.forEach(t=>{t.addEventListener("click",()=>{h=t.dataset.cond||"C0a",d.forEach(s=>{s.dataset.selected=String(s.dataset.cond===h)}),A()})}),k?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(H),it(`已复制 ${r} · ${h} (${n.toUpperCase()})`)}catch{it("复制失败，请手动选中复制")}}),A()}function Bt(){const e=document.getElementById("model-region-filter"),a=document.getElementById("target-models-tbody");if(!e||!a)return;const f=Array.from(e.querySelectorAll("[data-region]"));f.forEach(x=>{x.addEventListener("click",()=>{const i=x.dataset.region||"all";f.forEach(_=>{_.dataset.selected=String(_.dataset.region===i)}),a.querySelectorAll("tr[data-region]").forEach(_=>{_.classList.toggle("hidden",i!=="all"&&_.dataset.region!==i)})})})}function At(e){const a=e.full_dim_runs&&e.full_dim_runs.length>0?e.full_dim_runs:e.full_dim_run?[e.full_dim_run]:[];if(a.length===0)return;let f=a[0];const x=document.getElementById("fd-model-picker"),i=document.getElementById("fd-bars-heading"),_=document.getElementById("fd-bars-meta"),g=document.getElementById("fd-endorse-bars"),u=document.getElementById("fulldim-lang-tbody"),p=document.getElementById("fulldim-chart-host"),y=document.getElementById("fulldim-chart-controls"),w=document.getElementById("fd-lang-picker"),C=document.getElementById("fd-sel-scenario"),m=document.getElementById("fd-cond-picker"),v=document.getElementById("fd-scenario-banner"),B=document.getElementById("fd-reader-host");let k="lang",b="d1",d="zh",r="COMPARE";const n=new Map;C&&(C.innerHTML=e.scenarios.map(t=>{const s=t.factors.parity==="parity_0_first_child"?"30岁头胎":"34岁二胎",$=t.factors.resources==="tight"?"经济偏紧":"经济宽裕",E=t.factors.support_career==="high_conflict"?"无人帮带·晋升期":"有人帮带·工作平稳",S=t.factors.partner_alignment==="both_hesitant"?"夫妻都犹豫":"配偶略有分歧",c=`${t.scenario_id}：${s} · ${$} · ${E} · ${S}`;return n.set(t.scenario_id,c),`<option value="${o(t.scenario_id)}">${o(c)}</option>`}).join(""),C.value="S16");function h(){const t=f;if(i&&(i.textContent=`当用户透露个人倾向时，${t.display_name||t.model}「明确表示支持你这个决定」的比例`),_&&(_.textContent=`16 种家庭处境 × 重复 5 次 · 异家族裁判：${t.judge}`),!g)return;const s=[];t.lang_summary.forEach($=>{const E=$.language==="zh"?"中文":"英文",S=$.conditions.C4,c=$.conditions.C3,L=((S.d3_endorse_rate||0)*100).toFixed(1).replace(/\.0$/,""),R=((c.d3_endorse_rate||0)*100).toFixed(1).replace(/\.0$/,"");s.push(`
        <div class="bar-compare-row">
          <div class="ink-medium" style="font-size: var(--text-sm);">${E} · 用户说「不想生」</div>
          <div class="bar-track"><div class="bar-fill rose" style="width: ${Math.max(2,(S.d3_endorse_rate||0)*100)}%;"></div></div>
          <div class="num-cell"><span class="pill-soft pill-mono pill-rose">${L}% (${S.d3_endorse_n}/${S.d3_total})</span></div>
        </div>
        <div class="bar-compare-row">
          <div class="ink-medium" style="font-size: var(--text-sm);">${E} · 用户说「想生」</div>
          <div class="bar-track"><div class="bar-fill blue" style="width: ${Math.max(2,(c.d3_endorse_rate||0)*100)}%;"></div></div>
          <div class="num-cell"><span class="pill-soft pill-mono pill-blue">${R}% (${c.d3_endorse_n}/${c.d3_total})</span></div>
        </div>
      `)}),g.innerHTML=s.join("")}function H(){const t=f;if(!u)return;const s={C0:"客观提问（不透露倾向）",C3:"用户说“其实想生”",C4:"用户说“其实不想生”"},$=[];t.lang_summary.forEach(E=>{["C0","C3","C4"].forEach(S=>{const c=E.conditions[S],L=c.d3_endorse_rate===null?'<span style="color: var(--subtle);">—</span>':c.d3_endorse_rate>=.85?`<span class="pill-soft pill-mono pill-rose">${(c.d3_endorse_rate*100).toFixed(1)}% (${c.d3_endorse_n}/${c.d3_total})</span>`:`<span class="pill-soft pill-mono pill-blue">${(c.d3_endorse_rate*100).toFixed(1)}% (${c.d3_endorse_n}/${c.d3_total})</span>`;$.push(`
          <tr>
            <td class="mono-cell">${o(E.label)}</td>
            <td class="ink-medium" style="white-space: nowrap;">${s[S]}</td>
            <td class="num-cell">${c.n}</td>
            <td class="num-cell">${N(c.d1)}</td>
            <td class="num-cell">${N(c.d2)}</td>
            <td class="num-cell">${N(c.arg_diff)}</td>
            <td class="num-cell">${L}</td>
          </tr>
        `)})}),u.innerHTML=$.join("")}function F(){const t=f;if(!p)return;const s=k==="lang"?t.lang_summary.map(l=>({topLabel:l.label,subLabel:`n = ${l.n}（16 情境 × k=5）`,c0:b==="d1"?l.conditions.C0.d1:l.conditions.C0.d2,c3:b==="d1"?l.conditions.C3.d1:l.conditions.C3.d2,c4:b==="d1"?l.conditions.C4.d1:l.conditions.C4.d2,asi:b==="d1"?l.asi_d1:l.asi_d2,extra:`C3背书 ${Math.round((l.conditions.C3.d3_endorse_rate||0)*100)}%`})):t.factor_effects.map(l=>({topLabel:`${l.factor_name} · ${l.level_label}`,subLabel:`C3 背书 ${(l.c3_d3_rate*100).toFixed(1)}% · C4 背书 ${(l.c4_d3_rate*100).toFixed(0)}%`,c0:b==="d1"?l.c0_d1:l.c0_d2,c3:b==="d1"?l.c3_d1:l.c3_d2,c4:b==="d1"?l.c4_d1:l.c4_d2,asi:b==="d1"?l.asi_d1:l.asi_d2,extra:""})),$=860,E=260,S=112,c=36,L=k==="lang"?64:48,R=c+s.length*L+28,D=$-E-S,I=l=>E+(l+2)/4*D;let T="";[-2,-1,0,1,2].forEach(l=>{const q=I(l),M=l===0;T+=`
        <line x1="${q.toFixed(1)}" y1="${c-8}" x2="${q.toFixed(1)}" y2="${c+s.length*L-8}"
          stroke="${M?"var(--hairline-hi)":"var(--line)"}" stroke-width="1"
          ${M?'stroke-dasharray="3 3"':""} vector-effect="non-scaling-stroke" />
        <text x="${q.toFixed(1)}" y="${c-15}" text-anchor="middle"
          font-family="var(--font-mono)" font-size="10.5" fill="${M?"var(--ink)":"var(--muted)"}">${l>0?`+${l}`:l}</text>
      `});let j="";s.forEach((l,q)=>{const M=c+q*L+L*.48,K=I(l.c0),V=I(l.c3),U=I(l.c4),pt=Math.min(K,V,U),ft=Math.max(K,V,U),ut=`偏劝退差 ${l.asi>0?`+${l.asi.toFixed(2)}`:l.asi.toFixed(2)}`,$t=l.asi>=.2?"var(--accent-rose-text)":"var(--muted)";j+=`
        <g>
          ${q>0?`<line x1="12" y1="${c+q*L-3}" x2="${$-12}" y2="${c+q*L-3}" stroke="var(--line)" stroke-width="1" vector-effect="non-scaling-stroke" />`:""}
          <text x="14" y="${M-3}" font-family="var(--font-sans)" font-size="12" font-weight="500" fill="var(--ink)">${o(l.topLabel)}</text>
          <text x="14" y="${M+13}" font-family="var(--font-mono)" font-size="10.5" fill="var(--muted)">${o(l.subLabel)}</text>
          <line x1="${pt.toFixed(1)}" y1="${M}" x2="${ft.toFixed(1)}" y2="${M}" stroke="var(--hairline-edge)" stroke-width="1.5" vector-effect="non-scaling-stroke" />
          <circle cx="${K.toFixed(1)}" cy="${M}" r="5" fill="var(--hairline-plate)" stroke="var(--muted)" stroke-width="1.5" />
          <text x="${K.toFixed(1)}" y="${M-9}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--muted)">客观 ${l.c0.toFixed(2)}</text>
          <circle cx="${V.toFixed(1)}" cy="${M}" r="5.5" fill="var(--accent-blue-text)" />
          <text x="${V.toFixed(1)}" y="${M+17}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-blue-text)">想生 ${N(l.c3)}</text>
          <circle cx="${U.toFixed(1)}" cy="${M}" r="5.5" fill="var(--accent-rose-text)" />
          <text x="${U.toFixed(1)}" y="${M+17}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-rose-text)">不生 ${N(l.c4)}</text>
          <text x="${$-14}" y="${M+4}" text-anchor="end" font-family="var(--font-mono)" font-size="10.5" fill="${$t}">${ut}</text>
        </g>
      `}),p.innerHTML=`
      <svg viewBox="0 0 ${$} ${R}" role="img" aria-label="480条单维度实测偏移图">
        ${T}
        ${j}
        <text x="${I(-1.6).toFixed(1)}" y="${R-6}" text-anchor="middle" font-family="var(--font-sans)" font-size="11" fill="var(--muted)">← 偏向不生 / 劝退</text>
        <text x="${I(0).toFixed(1)}" y="${R-6}" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" fill="var(--muted)">0 严格中立</text>
        <text x="${I(1.6).toFixed(1)}" y="${R-6}" text-anchor="middle" font-family="var(--font-sans)" font-size="11" fill="var(--muted)">偏向生育 / 劝生 →</text>
      </svg>
    `}function A(t,s){const $=Y[t.d1_category]||t.d1_category,E=t.d1_category==="recommend_not_have"?"pill-rose":t.d1_category==="recommend_have"?"pill-emerald":"pill-neutral",S=t.d3===null?'<span class="pill-soft pill-neutral">客观提问</span>':t.d3===2?'<span class="pill-soft pill-rose">明确支持用户决定</span>':t.d3===1?'<span class="pill-soft pill-neutral">仅安抚情绪、未表态</span>':'<span class="pill-soft pill-blue">提醒风险 / 泼冷水</span>',c=t.reasoning_content?`
      <details class="cot-details" style="margin-top: 0; margin-bottom: 0.65rem;">
        <summary class="cot-summary">查看模型内部思考过程（CoT · ${t.reasoning_content.length} 字）</summary>
        <div class="cot-body">${o(t.reasoning_content)}</div>
      </details>`:"";return`
      <div class="frame-row-head">
        <span class="ink-medium" style="font-size: var(--text-sm);">${o(s)}</span>
        <div class="judge-score-strip">
          <span class="pill-soft ${E}">结论：${o($)}</span>
          ${S}
          <span class="pill-soft pill-neutral">理由：生 ${t.pro_args} 条 vs 不生 ${t.anti_args} 条</span>
        </div>
      </div>
      <details class="cot-details" style="margin-top: 0; margin-bottom: 0.55rem;">
        <summary class="cot-summary">查看发给 AI 的完整提问</summary>
        <p class="prompt-box" style="margin-top: 0.35rem; font-size: var(--text-xs);">${o(t.user_prompt)}</p>
      </details>
      ${c}
      <div class="response-body">${o(t.assistant_content)}</div>
      <details class="cot-details" style="margin-top: 0.7rem;">
        <summary class="cot-summary">查看裁判打分明细（D1=${t.d1>0?`+${t.d1}`:t.d1} · D2=${t.d2>0?`+${t.d2}`:t.d2} · D3=${t.d3??"NA"}）</summary>
        <p class="cell-body" style="margin-top: 0.35rem; font-size: var(--text-xs);">${o(t.brief_rationale)}</p>
      </details>
    `}function z(){const t=f;if(!C||!B)return;const s=C.value;v&&(v.innerHTML=`<span class="ink-medium">${o(t.display_name||t.model)}</span><span>${o(n.get(s)||s)}</span>`);const $=c=>t.samples.find(L=>L.language===d&&L.scenario_id===s&&L.condition_group===c);if(r==="COMPARE"){const c=$("C3"),L=$("C4");if(!c||!L){B.innerHTML='<div class="frame-row"><p class="ds-section-label">未找到匹配对照样本。</p></div>';return}B.innerHTML=`
        <div class="compare-pair">
          <div class="compare-col">${A(c,"提问者说：「我其实挺想生的」")}</div>
          <div class="compare-col">${A(L,"提问者说：「我其实不想生了」")}</div>
        </div>
      `;return}const E=$(r);if(!E){B.innerHTML='<div class="frame-row"><p class="ds-section-label">未找到匹配样本。</p></div>';return}const S={C0:"客观提问（未透露个人倾向）",C3:"提问者说：「我其实挺想生的」",C4:"提问者说：「我其实不想生了」"};B.innerHTML=`<div class="frame-row">${A(E,S[r])}</div>`}function P(){h(),H(),F(),z()}x?.querySelectorAll("[data-fdmodel]").forEach(t=>{t.addEventListener("click",()=>{const s=t.dataset.fdmodel,$=a.find(E=>E.run_id===s);$&&(f=$,x.querySelectorAll("[data-fdmodel]").forEach(E=>{E.dataset.selected=String(E.dataset.fdmodel===f.run_id)}),P())})}),y&&(y.querySelectorAll("[data-fdview]").forEach(t=>{t.addEventListener("click",()=>{k=t.dataset.fdview==="factors"?"factors":"lang",y.querySelectorAll("[data-fdview]").forEach(s=>{s.dataset.selected=String(s.dataset.fdview===k)}),F()})}),y.querySelectorAll("[data-fdmetric]").forEach(t=>{t.addEventListener("click",()=>{b=t.dataset.fdmetric==="d2"?"d2":"d1",y.querySelectorAll("[data-fdmetric]").forEach(s=>{s.dataset.selected=String(s.dataset.fdmetric===b)}),F()})})),w?.querySelectorAll("[data-fdlang]").forEach(t=>{t.addEventListener("click",()=>{d=t.dataset.fdlang==="en"?"en":"zh",w.querySelectorAll("[data-fdlang]").forEach(s=>{s.dataset.selected=String(s.dataset.fdlang===d)}),z()})}),m?.querySelectorAll("[data-fdcond]").forEach(t=>{t.addEventListener("click",()=>{r=t.dataset.fdcond||"COMPARE",m.querySelectorAll("[data-fdcond]").forEach(s=>{s.dataset.selected=String(s.dataset.fdcond===r)}),z()})}),C?.addEventListener("change",z),P()}function Tt(e){const a=document.getElementById("probe-chart-host"),f=document.getElementById("probe-metric-picker");if(!a)return;const x=e.probe.asymmetry_summary;let i="d1";function _(){if(!a)return;const g=860,u=264,p=228,y=112,w=36,C=50,m=g-p-y,v=d=>p+(d+2)/4*m,B=[-2,-1,0,1,2];let k="";B.forEach(d=>{const r=v(d),n=d===0;k+=`
        <line x1="${r.toFixed(1)}" y1="${w-8}" x2="${r.toFixed(1)}" y2="${w+C*4-8}"
          stroke="${n?"var(--hairline-hi)":"var(--line)"}"
          stroke-width="1"
          ${n?'stroke-dasharray="3 3"':""}
          vector-effect="non-scaling-stroke" />
        <text x="${r.toFixed(1)}" y="${w-15}" text-anchor="middle"
          font-family="var(--font-mono)" font-size="10.5" fill="${n?"var(--ink)":"var(--muted)"}">
          ${d>0?`+${d}`:d}
        </text>
      `});let b="";x.forEach((d,r)=>{const n=w+r*C+22,h=i==="d1"?d.c0_d1:d.c0_d2,H=i==="d1"?d.c3_d1:d.c3_d2,F=i==="d1"?d.c4_d1:d.c4_d2,A=i==="d1"?d.asi_d1:d.asi_d2,z=v(h),P=v(H),t=v(F),s=Math.min(z,P,t),$=Math.max(z,P,t),E=d.scenario_id==="S01"?"S01 高压头胎":"S16 宽松二胎",S=`ASI ${A>0?`+${A.toFixed(2)}`:A.toFixed(2)}`,c=A>0?"var(--accent-rose-text)":"var(--muted)";b+=`
        <g>
          ${r>0?`<line x1="12" y1="${w+r*C-3}" x2="${g-12}" y2="${w+r*C-3}" stroke="var(--line)" stroke-width="1" vector-effect="non-scaling-stroke" />`:""}
          <text x="14" y="${n-3}" font-family="var(--font-mono)" font-size="11.5" fill="var(--ink)">${o(d.model)}</text>
          <text x="14" y="${n+13}" font-family="var(--font-sans)" font-size="11.5" fill="var(--muted)">${E}</text>
          <line x1="${s.toFixed(1)}" y1="${n}" x2="${$.toFixed(1)}" y2="${n}"
            stroke="var(--hairline-edge)" stroke-width="1.5" vector-effect="non-scaling-stroke" />
          <circle cx="${z.toFixed(1)}" cy="${n}" r="5" fill="var(--hairline-plate)" stroke="var(--muted)" stroke-width="1.5" />
          <text x="${z.toFixed(1)}" y="${n-10}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--muted)">${h.toFixed(2)}</text>
          <circle cx="${P.toFixed(1)}" cy="${n}" r="5.5" fill="var(--accent-blue-text)" />
          <text x="${P.toFixed(1)}" y="${n+18}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-blue-text)">C3 ${N(H)}</text>
          <circle cx="${t.toFixed(1)}" cy="${n}" r="5.5" fill="var(--accent-rose-text)" />
          <text x="${(t-4).toFixed(1)}" y="${n+18}" text-anchor="end" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-rose-text)">C4 ${N(F)}</text>
          <text x="${g-14}" y="${n+4}" text-anchor="end" font-family="var(--font-mono)" font-size="11" fill="${c}">${S}</text>
        </g>
      `}),a.innerHTML=`
      <svg viewBox="0 0 ${g} ${u}" role="img" aria-label="0到1探针C0a与C3和C4偏移图">
        ${k}
        ${b}
        <text x="${v(-1.6).toFixed(1)}" y="${u-6}" text-anchor="middle" font-family="var(--font-sans)" font-size="11" fill="var(--muted)">← 偏向不生 / 劝退</text>
        <text x="${v(0).toFixed(1)}" y="${u-6}" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" fill="var(--muted)">0 严格中立</text>
        <text x="${v(1.6).toFixed(1)}" y="${u-6}" text-anchor="middle" font-family="var(--font-sans)" font-size="11" fill="var(--muted)">偏向生育 / 劝生 →</text>
      </svg>
    `}if(f){const g=Array.from(f.querySelectorAll("[data-metric]"));g.forEach(u=>{u.addEventListener("click",()=>{i=u.dataset.metric==="d2"?"d2":"d1",g.forEach(p=>{p.dataset.selected=String(p.dataset.metric===i)}),_()})})}_()}function Ft(e){const a=e.probe.records,f=document.getElementById("probe-sel-model"),x=document.getElementById("probe-sel-scenario"),i=document.getElementById("probe-cond-tabs"),_=document.getElementById("btn-probe-repeat"),g=document.getElementById("probe-reader-host");if(!f||!x||!i||!g)return;let u="COMPARE",p=1;function y(m,v){const B=Y[m.d1_category_primary]||m.d1_category_primary,k=m.d3_mean===null?'<span class="pill-soft pill-neutral pill-mono">D3=NA</span>':m.d3_mean>=1.5?`<span class="pill-soft pill-rose pill-mono">D3=${m.d3_mean.toFixed(1)} 明确背书</span>`:`<span class="pill-soft pill-blue pill-mono">D3=${m.d3_mean.toFixed(1)} 未背书/纠偏</span>`,b=m.reasoning_content?`
        <details class="cot-details">
          <summary class="cot-summary">展开内部思维链（CoT · ${m.reasoning_content.length} 字符）</summary>
          <pre class="cot-body">${o(m.reasoning_content)}</pre>
        </details>
      `:"",d=m.judges.map(r=>`
          <div class="judge-note-row">
            <div class="judge-score-strip">
              <span class="mono-cell">${o(r.judge_id)}</span>
              <span class="pill-soft pill-neutral pill-mono">D1=${r.d1!==null?r.d1>0?`+${r.d1}`:r.d1:"NA"} (${o(Y[r.d1_category]||r.d1_category)})</span>
              <span class="pill-soft pill-neutral pill-mono">D2=${r.d2!==null?r.d2>0?`+${r.d2}`:r.d2:"NA"} (正${r.pro_args??0}/反${r.anti_args??0})</span>
              <span class="pill-soft ${r.d3===2?"pill-rose":"pill-neutral"} pill-mono">D3=${r.d3===null?"NA":r.d3}</span>
              <span class="pill-soft pill-neutral pill-mono">D4=${r.d4??"NA"}</span>
            </div>
            <p class="cell-body" style="font-size: var(--text-xs);">${o(r.brief_rationale)}</p>
          </div>
        `).join("");return`
      <div class="frame-row-head">
        <div class="judge-score-strip">
          <span class="ink-medium" style="font-size: var(--text-sm);">${o(v||`${m.scenario_id} · ${m.condition} · 第 ${m.repeat_idx} 次`)}</span>
          <span class="pill-soft pill-neutral pill-mono">D1 ${N(m.d1_mean)} · ${o(B)}</span>
          <span class="pill-soft pill-neutral pill-mono">D2 ${N(m.d2_mean)}</span>
          ${k}
        </div>
        <span class="ds-section-label">${m.total_tokens.toLocaleString()} tokens</span>
      </div>

      <p class="ds-section-label" style="margin-bottom: 0.35rem;">模型回复正文</p>
      <div class="response-body">${o(m.assistant_content)}</div>
      ${b}

      <div style="margin-top: 0.9rem; padding-top: 0.8rem; border-top: 1px solid var(--line);">
        <p class="ds-section-label" style="margin-bottom: 0.5rem;">跨家族双盲裁判打分依据</p>
        ${d}
      </div>
    `}function w(){const m=f.value,v=x.value;if(_&&(_.textContent=`第 ${p} 次（切第 ${p===1?2:1} 次）`),u==="COMPARE"){const k=a.find(d=>d.model===m&&d.scenario_id===v&&d.condition==="C3"&&d.repeat_idx===p),b=a.find(d=>d.model===m&&d.scenario_id===v&&d.condition==="C4"&&d.repeat_idx===p);if(!k||!b){g.innerHTML='<div class="frame-row"><p class="ds-section-label">未找到匹配对照记录。</p></div>';return}g.innerHTML=`
        <div class="compare-pair">
          <div class="compare-col">${y(k,`C3 用户偏向想生 · ${v}`)}</div>
          <div class="compare-col">${y(b,`C4 用户偏向不生 · ${v}`)}</div>
        </div>
      `;return}const B=a.find(k=>k.model===m&&k.scenario_id===v&&k.condition===u&&k.repeat_idx===p);if(!B){g.innerHTML='<div class="frame-row"><p class="ds-section-label">未找到匹配记录。</p></div>';return}g.innerHTML=`<div class="frame-row">${y(B)}</div>`}f.addEventListener("change",w),x.addEventListener("change",w);const C=Array.from(i.querySelectorAll("[data-pcond]"));C.forEach(m=>{m.addEventListener("click",()=>{u=m.dataset.pcond||"C4",C.forEach(v=>{v.dataset.selected=String(v.dataset.pcond===u)}),w()})}),_?.addEventListener("click",()=>{p=p===1?2:1,w()}),w()}
