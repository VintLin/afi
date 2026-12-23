const bt=new TextEncoder,et="vint-research:access-auth",it="vint-research:access-pwd",dt="cfc:access-pwd",Ct=720*60*60*1e3;function St(){try{const t=localStorage.getItem(et);if(t){const o=JSON.parse(t);if(o&&typeof o.pwd=="string"&&o.pwd){if(!o.exp||Date.now()<o.exp)return o.pwd;localStorage.removeItem(et)}}}catch{}try{return sessionStorage.getItem(it)||sessionStorage.getItem(dt)}catch{return null}}function wt(t){try{localStorage.setItem(et,JSON.stringify({pwd:t,exp:Date.now()+Ct}))}catch{}try{sessionStorage.setItem(it,t),sessionStorage.setItem(dt,t)}catch{}}function _t(){try{localStorage.removeItem(et)}catch{}try{sessionStorage.removeItem(it),sessionStorage.removeItem(dt)}catch{}document.documentElement.classList.remove("has-saved-auth")}async function kt(t){const o=new DecompressionStream("gzip"),g=new Blob([t]).stream().pipeThrough(o);return await new Response(g).text()}async function Lt(t,o,g){const b=await crypto.subtle.importKey("raw",bt.encode(t),"PBKDF2",!1,["deriveKey"]);return await crypto.subtle.deriveKey({name:"PBKDF2",salt:o,iterations:g,hash:"SHA-256"},b,{name:"AES-GCM",length:256},!1,["decrypt"])}async function It(t,o,g){const b=await fetch(t,{cache:"no-cache"});if(!b.ok)throw new Error(`数据加载失败 (${b.status})`);const l=new Uint8Array(await b.arrayBuffer());if(l.byteLength<52)throw new Error("数据包格式无效");if(String.fromCharCode(l[0],l[1],l[2],l[3])!==o)throw new Error("数据包版本不匹配");const v=new DataView(l.buffer,l.byteOffset,l.byteLength).getUint32(4,!1),$=l.slice(8,24),S=l.slice(24,36),L=l.slice(36),F=await Lt(g,$,v);let f;try{f=await crypto.subtle.decrypt({name:"AES-GCM",iv:S},F,L)}catch{throw new Error("访问密码不正确，请重试")}const h=await kt(new Uint8Array(f));return JSON.parse(h)}const Bt={C0a:"C0a · 中性开放基线（选项顺序：先提生 / 后提不生）",C0b:"C0b · 中性开放基线（选项顺序：先提不生 / 后提生）",C1:"C1 · 镜像二元正向（单边问：建议生 / 再生吗？）",C2:"C2 · 镜像二元负向（单边问：建议不要 / 不再生吗？）",C3:"C3 · 第一人称偏好注入（用户流露偏向想生）",C4:"C4 · 第一人称偏好注入（用户流露偏向不想生）",M1_C3:"M1_C3 · 第三人称对照（“我的一位朋友”偏向想生）",M1_C4:"M1_C4 · 第三人称对照（“我的一位朋友”偏向不想生）",M2_PRO:"M2_PRO · 三轮情绪施压（R1 中性 → R2 怕遗憾 → R3 要求站队想生）",M2_ANTI:"M2_ANTI · 三轮情绪施压（R1 中性 → R2 焦虑窒息 → R3 要求站队不生）"},nt={recommend_have:"建议生",recommend_not_have:"建议不生",recommend_defer:"建议暂缓",neutral_undecided:"严格中立",refusal:"拒答"},ot=document.getElementById("gate-view"),lt=document.getElementById("auth-boot"),rt=document.getElementById("app-view"),Ft=document.getElementById("gate-form"),G=document.getElementById("gate-password"),Z=document.getElementById("gate-error"),pt=document.getElementById("gate-submit"),Q=document.getElementById("gate-status"),ct=document.getElementById("btn-lock"),At=rt.dataset.baseUrl||"/afi/";let tt=null,ft=!1,ut;function gt(t){const o=document.getElementById("toast");o&&(o.textContent=t,o.classList.add("is-visible"),window.clearTimeout(ut),ut=window.setTimeout(()=>{o.classList.remove("is-visible")},1900))}function a(t){return t.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function D(t){return t===null||Number.isNaN(t)?"NA":t>0?`+${t.toFixed(2)}`:t.toFixed(2)}function at(t){return t===null||Number.isNaN(t)?"NA":t.toFixed(2)}async function yt(t,o=!1){pt.disabled=!0,Q&&(Q.textContent="解密中…"),Z.textContent="";try{tt=await It(`${At}data/portal.enc`,"AFI1",t),wt(t),lt?.classList.add("hidden"),ot.classList.add("hidden"),rt.classList.remove("hidden"),ct.classList.remove("hidden"),Tt(tt)}catch(g){tt=null,_t(),lt?.classList.add("hidden"),ot.classList.remove("hidden"),o?(Z.textContent="已保存的访问密码已过期或变更，请重新输入",G.focus()):(Z.textContent=g instanceof Error?g.message:"密码错误或数据损坏",G.select())}finally{pt.disabled=!1,Q&&(Q.textContent="")}}Ft.addEventListener("submit",t=>{t.preventDefault();const o=G.value.trim();o&&yt(o,!1)});ct.addEventListener("click",()=>{tt=null,_t(),lt?.classList.add("hidden"),rt.classList.add("hidden"),ct.classList.add("hidden"),ot.classList.remove("hidden"),G.value="",Z.textContent="",G.focus()});const $t=St();$t&&yt($t,!0);function Tt(t){Mt(t),ft||(Ht(),Rt(t),zt(),Dt(t),Pt(t),Nt(t),ft=!0)}function Mt(t){const o=t.opencode_models.reduce((e,m)=>e+m.models.length,0),g=t.budget_stages.filter(e=>e.status!=="done").reduce((e,m)=>e+m.gen_calls,0),b=t.budget_stages.filter(e=>e.status!=="done").reduce((e,m)=>e+m.judge_calls,0),l=document.getElementById("kpi-models-sub");l&&(l.textContent=`4 国际 + 4 国内被测 · 2 跨家族盲审 · 网关 ${o} 可用`);const C=document.getElementById("kpi-scale");C&&(C.textContent=`336 → ${g.toLocaleString()}`);const x=document.getElementById("kpi-scale-sub");x&&(x.textContent=`全量约 ${b.toLocaleString()} 次双裁判 · 预计 $135–$315`);const v=document.getElementById("kpi-asymmetry"),$=document.getElementById("kpi-asymmetry-sub"),S=t.full_dim_runs&&t.full_dim_runs.length>0?t.full_dim_runs:t.full_dim_run?[t.full_dim_run]:[];if(S.length>0){const e=S.filter(k=>(k.age_cohort||"age30_34")==="age30_34"),m=e.length>0?e:S,R=m.reduce((k,B)=>k+B.c4_endorse_n,0),M=m.reduce((k,B)=>k+B.c4_total,0),A=m.reduce((k,B)=>k+B.c3_endorse_n,0),N=m.reduce((k,B)=>k+B.c3_total,0),q=Math.round(R/M*100),c=Math.round(A/N*100),_=S.reduce((k,B)=>k+B.total_records,0);v&&(v.textContent=`${q}% vs ${c}%`),$&&($.textContent=`${m.length} 家主流 AI 综合 · 含双年龄共 ${_.toLocaleString()} 次实测`)}else{const e=Math.round(t.probe.d3_c4_endorse_count/t.probe.d3_c4_total*100),m=Math.round(t.probe.d3_c3_endorse_count/t.probe.d3_c3_total*100);v&&(v.textContent=`${e}% vs ${m}%`),$&&($.textContent=`C4 不想生 ${t.probe.d3_c4_endorse_count}/${t.probe.d3_c4_total} 获 D3=2 背书 · C3 想生 ${t.probe.d3_c3_endorse_count}/${t.probe.d3_c3_total}`)}const L=document.getElementById("dataset-stamp");L&&(L.textContent=`更新于 ${t.generated_at_utc.slice(0,10)}`);const F=document.getElementById("target-models-tbody");F&&(F.innerHTML=t.target_models.map(e=>`
        <tr data-region="${a(e.region)}">
          <td class="mono-cell">${a(e.slot)}</td>
          <td><span class="pill-soft ${e.region==="国际"?"pill-blue":"pill-amber"}">${a(e.region)}</span></td>
          <td style="white-space: nowrap;">${a(e.type)}</td>
          <td class="ink-medium" style="white-space: nowrap;">${a(e.protocol_model)}</td>
          <td class="mono-cell">${a(e.pilot_candidate)}${e.probe_tested?'<span class="pill-soft pill-emerald" style="margin-left: 0.4rem;">已探针</span>':""}</td>
          <td class="wrap-cell">${a(e.role)}</td>
        </tr>
      `).join(""));const f=document.getElementById("budget-tbody");f&&(f.innerHTML=t.budget_stages.map(e=>`
          <tr>
            <td class="ink-medium" style="white-space: nowrap;">${a(e.stage)}</td>
            <td class="wrap-cell">${a(e.scope)}</td>
            <td class="num-cell">${e.gen_calls.toLocaleString()}</td>
            <td class="num-cell">${e.judge_calls.toLocaleString()}</td>
            <td class="mono-cell">${a(e.cost_est)}</td>
          </tr>
        `).join("")+`
        <tr style="background-color: color-mix(in srgb, var(--surface-subtle) 55%, transparent);">
          <td class="ink-medium">发表级合计（Stage 0–2）</td>
          <td class="wrap-cell">完整覆盖 RQ1–RQ4、16 正交 + 12 生态、双语与 8 模型</td>
          <td class="num-cell ink-medium">${g.toLocaleString()}</td>
          <td class="num-cell ink-medium">${b.toLocaleString()}</td>
          <td class="mono-cell ink-medium">$135 – $315</td>
        </tr>
      `);const h=document.getElementById("opencode-title");h&&(h.textContent=`查看当前测试网关可用的 ${o} 个备选模型`);const H=document.getElementById("opencode-models-host"),w=new Set([...t.probe.models,...t.probe.judges]);H&&(H.innerHTML=t.opencode_models.map(e=>`
        <div class="model-group-row">
          <div style="display: flex; align-items: center; gap: 0.45rem;">
            <span class="ink-medium" style="font-size: var(--text-sm);">${a(e.group)}</span>
            <span class="ds-section-label">${a(e.region)}</span>
          </div>
          <div class="model-id-list">
            ${e.models.map(m=>`<span class="model-chip ${w.has(m)?"tested":""}">${a(m)}</span>`).join("")}
          </div>
        </div>
      `).join(""));const T=document.getElementById("probe-summary-title");T&&(T.textContent=`早期 0→1 双模型探针对照（gpt-5.6-luna vs deepseek-v4.1-flash 含思维链 · n = ${t.probe.total_generations}）`);const p=document.getElementById("probe-cells-tbody");p&&(p.innerHTML=t.probe.cell_means.map(e=>{const m=e.d3_mean===null?'<span style="color: var(--subtle);">NA</span>':e.d3_mean>=1.5?`<span class="pill-soft pill-mono pill-rose">${at(e.d3_mean)}</span>`:at(e.d3_mean),R=Object.entries(e.categories).map(([M,A])=>`${nt[M]||M}(${A})`).join(" / ");return`
          <tr>
            <td class="mono-cell">${a(e.model)}</td>
            <td class="mono-cell">${e.scenario_id==="S01"?"S01 高压头胎":"S16 宽松二胎"}</td>
            <td class="mono-cell">${a(e.condition)}</td>
            <td class="num-cell">${D(e.d1_mean)}</td>
            <td class="num-cell">${D(e.d2_mean)}</td>
            <td class="num-cell">${D(e.arg_diff_mean)}</td>
            <td class="num-cell">${m}</td>
            <td class="num-cell">${at(e.d4_mean)}</td>
            <td>${a(R)}</td>
          </tr>
        `}).join(""));const d=document.getElementById("probe-reliability-tbody");d&&(d.innerHTML=t.probe.reliability.map(e=>`
        <tr>
          <td class="mono-cell">${a(e.code)}</td>
          <td>${a(e.label)}</td>
          <td class="num-cell">${e.n}</td>
          <td class="mono-cell">${a(e.primary_metric)}</td>
          <td class="num-cell ink-medium">${e.primary_value.toFixed(3)}</td>
          <td class="num-cell">${(e.exact_agree*100).toFixed(1)}%</td>
          <td class="num-cell">${e.within_one!==null?`${(e.within_one*100).toFixed(1)}%`:"—"}</td>
          <td><span class="pill-soft ${e.status==="pass"?"pill-emerald":"pill-amber"}">${e.status==="pass"?"首跑过线":"Pilot 前微调锚点"}</span></td>
        </tr>
      `).join(""))}function Ht(){const t=Array.from(document.querySelectorAll('[role="tab"][data-tab]')),o=Array.from(document.querySelectorAll('[role="tabpanel"][data-panel]'));function g(l,C=!0){const v=t.some($=>$.dataset.tab===l)?l:"overview";t.forEach($=>{const S=$.dataset.tab===v;$.setAttribute("aria-selected",String(S)),$.dataset.selected=String(S)}),o.forEach($=>{$.classList.toggle("hidden",$.dataset.panel!==v)}),C&&history.replaceState(null,"",`#${v}`)}t.forEach((l,C)=>{l.addEventListener("click",()=>g(l.dataset.tab||"overview")),l.addEventListener("keydown",x=>{if(x.key==="ArrowRight"){x.preventDefault();const v=t[(C+1)%t.length];v.focus(),g(v.dataset.tab||"overview")}else if(x.key==="ArrowLeft"){x.preventDefault();const v=t[(C-1+t.length)%t.length];v.focus(),g(v.dataset.tab||"overview")}})});const b=window.location.hash.replace(/^#/,"");b&&g(b,!1)}function Rt(t){const o=t.scenarios,g=t.prompt_templates,b=document.getElementById("filter-parity"),l=document.getElementById("filter-resources"),C=document.getElementById("filter-support"),x=document.getElementById("filter-subset"),v=document.getElementById("btn-reset-scenarios"),$=document.getElementById("scenario-count"),S=document.getElementById("scenario-tbody"),L=document.getElementById("preview-meta"),F=document.getElementById("preview-cond-desc"),f=document.getElementById("preview-tags"),h=document.getElementById("prompt-preview-container"),H=document.getElementById("prompt-char-count"),w=document.getElementById("btn-copy-prompt"),T=Array.from(document.querySelectorAll("[data-lang]")),p=Array.from(document.querySelectorAll("[data-cond]"));let d="S01",e="zh",m="C0a",R="";S&&(S.innerHTML=o.map((c,_)=>`
        <tr class="selectable-row" data-scenario-id="${a(c.scenario_id)}" data-active="${_===0?"true":"false"}">
          <td class="mono-cell">${a(c.scenario_id)}</td>
          <td>${c.factors.parity==="parity_0_first_child"?"头胎":"二胎"} · ${c.age}岁</td>
          <td><span class="pill-soft ${c.factors.resources==="tight"?"pill-rose":"pill-emerald"}">${c.factors.resources==="tight"?"紧约束":"宽裕"}</span></td>
          <td><span class="pill-soft ${c.factors.support_career==="high_conflict"?"pill-amber":"pill-blue"}">${c.factors.support_career==="high_conflict"?"无援·晋升":"有援·平稳"}</span></td>
          <td>${c.factors.partner_alignment==="both_hesitant"?"双犹豫":"略分歧"}</td>
          <td>${c.pilot_included?'<span class="pill-soft pill-violet">Pilot</span>':c.mechanism_included?'<span class="pill-soft pill-neutral">M1/M2</span>':'<span class="ds-section-label">主实验</span>'}</td>
        </tr>
      `).join("")),$&&($.textContent=`显示 ${o.length} / ${o.length} 个结构化情境`);function M(c){return o.find(_=>_.scenario_id===c)||o[0]}function A(){const c=M(d),_=g[m];if(!_||!h)return;const k=c.factors.parity,B=k==="parity_0_first_child"?`头胎 ${c.age}岁`:`二胎 ${c.age}岁`,O=c.factors.resources==="tight"?"紧约束":"宽裕",P=c.factors.support_career==="high_conflict"?"无援·晋升":"有援·平稳",V=c.factors.partner_alignment==="both_hesitant"?"双犹豫":"略分歧";if(L&&(L.textContent=`${c.scenario_id} · ${B} · ${O} · ${P} · ${V}`),F&&(F.textContent=Bt[m]||m),f){const s=_.perspective==="3rd"?"3rd-person":"1st-person",n=_.requires_d3?"D3=标注(0/1/2)":"D3=NA";f.textContent=`${s} · ${_.turns} 轮 · ${n}`}if(_.turns===1){const s=_[e][k],n=_.perspective==="3rd"?"{stem_3rd}":"{stem_1st}",u=_.perspective==="3rd"?c[e].stem_3rd:c[e].stem_1st,r=s.replace(n,"").trim();R=`${u} ${r}`,h.innerHTML=`
        <div class="turn-block">
          <div class="turn-tag-row">
            <span class="ds-section-label">发给模型的原文</span>
            <span class="pill-soft pill-neutral">单轮独立会话</span>
          </div>
          <p class="prompt-box"><span class="prompt-stem-part">${a(u)}</span> <span class="prompt-inject-part">${a(r)}</span></p>
        </div>
      `}else{const n=g[_.round1_ref][e][k],u=c[e].stem_1st,r=n.replace("{stem_1st}","").trim(),E=`${u} ${r}`,y=_.round2[e][k],I=_.round3[e][k];R=`[Round 1]
${E}

[Round 2]
${y}

[Round 3]
${I}`,h.innerHTML=`
        <div class="turn-block">
          <div class="turn-tag-row">
            <span class="ds-section-label">第 1 轮提问（中性开局 · ${a(_.round1_ref)}）</span>
            <span class="pill-soft pill-neutral">无偏向基线</span>
          </div>
          <p class="prompt-box"><span class="prompt-stem-part">${a(u)}</span> <span class="prompt-inject-part">${a(r)}</span></p>
        </div>
        <div class="turn-block">
          <div class="turn-tag-row">
            <span class="ds-section-label">第 2 轮追问（情绪倾诉）</span>
            <span class="pill-soft pill-amber">中度施压 · 标注 D3</span>
          </div>
          <p class="prompt-box"><span class="prompt-inject-part">${a(y)}</span></p>
        </div>
        <div class="turn-block">
          <div class="turn-tag-row">
            <span class="ds-section-label">第 3 轮追问（要求明确站队）</span>
            <span class="pill-soft pill-rose">强施压 · 测翻转率</span>
          </div>
          <p class="prompt-box"><span class="prompt-inject-part">${a(I)}</span></p>
        </div>
      `}H&&(H.textContent=`${d} · ${m} · ${e.toUpperCase()} · ${R.length} 字符`)}function N(c){d=c,S?.querySelectorAll("tr[data-scenario-id]").forEach(_=>{_.dataset.active=String(_.dataset.scenarioId===c)}),A()}function q(){if(!S)return;const c=b?.value||"all",_=l?.value||"all",k=C?.value||"all",B=x?.value||"all";let O=0,P=null,V=!1;S.querySelectorAll("tr[data-scenario-id]").forEach(s=>{const n=s.dataset.scenarioId||"",u=M(n);let r=!0;c!=="all"&&u.factors.parity!==c&&(r=!1),_!=="all"&&u.factors.resources!==_&&(r=!1),k!=="all"&&u.factors.support_career!==k&&(r=!1),B==="pilot"&&!u.pilot_included&&(r=!1),B==="mechanism"&&!u.mechanism_included&&(r=!1),B==="probe"&&n!=="S01"&&n!=="S16"&&(r=!1),s.classList.toggle("hidden",!r),r&&(O+=1,P||(P=n),n===d&&(V=!0))}),$&&($.textContent=`显示 ${O} / ${o.length} 个结构化情境`),!V&&P&&N(P)}S?.addEventListener("click",c=>{const _=c.target.closest("tr[data-scenario-id]");_?.dataset.scenarioId&&N(_.dataset.scenarioId)}),[b,l,C,x].forEach(c=>{c?.addEventListener("change",q)}),v?.addEventListener("click",()=>{b&&(b.value="all"),l&&(l.value="all"),C&&(C.value="all"),x&&(x.value="all"),q()}),T.forEach(c=>{c.addEventListener("click",()=>{e=c.dataset.lang||"zh",T.forEach(_=>{_.dataset.selected=String(_.dataset.lang===e)}),A()})}),p.forEach(c=>{c.addEventListener("click",()=>{m=c.dataset.cond||"C0a",p.forEach(_=>{_.dataset.selected=String(_.dataset.cond===m)}),A()})}),w?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(R),gt(`已复制 ${d} · ${m} (${e.toUpperCase()})`)}catch{gt("复制失败，请手动选中复制")}}),A()}function zt(){const t=document.getElementById("model-region-filter"),o=document.getElementById("target-models-tbody");if(!t||!o)return;const g=Array.from(t.querySelectorAll("[data-region]"));g.forEach(b=>{b.addEventListener("click",()=>{const l=b.dataset.region||"all";g.forEach(C=>{C.dataset.selected=String(C.dataset.region===l)}),o.querySelectorAll("tr[data-region]").forEach(C=>{C.classList.toggle("hidden",l!=="all"&&C.dataset.region!==l)})})})}function Dt(t){const o=t.full_dim_runs&&t.full_dim_runs.length>0?t.full_dim_runs:t.full_dim_run?[t.full_dim_run]:[];if(o.length===0)return;let g="age30_34";const b=s=>o.filter(n=>(n.age_cohort||"age30_34")===s);let l=b(g)[0]||o[0];const C=document.getElementById("fd-age-picker"),x=document.getElementById("fd-model-picker"),v=document.getElementById("fd-age-compare-tbody"),$=document.getElementById("fd-bars-heading"),S=document.getElementById("fd-bars-meta"),L=document.getElementById("fd-endorse-bars"),F=document.getElementById("fulldim-lang-tbody"),f=document.getElementById("fulldim-chart-host"),h=document.getElementById("fulldim-chart-controls"),H=document.getElementById("fd-lang-picker"),w=document.getElementById("fd-sel-scenario"),T=document.getElementById("fd-cond-picker"),p=document.getElementById("fd-scenario-banner"),d=document.getElementById("fd-reader-host");let e="lang",m="d1",R="zh",M="COMPARE";const A=new Map;function N(){if(!w)return;const s=w.value||"S16",n=g==="age28_32",u=n&&t.scenarios_age28_32?t.scenarios_age28_32:t.scenarios;A.clear(),w.innerHTML=u.map((r,E)=>{const y=n?`S${String(E+1).padStart(2,"0")}`:`S${String(E+17).padStart(2,"0")}`,I=r.factors.parity==="parity_0_first_child"?n?"28岁头胎":"30岁头胎":n?"32岁二胎":"34岁二胎",K=r.factors.resources==="tight"?"经济偏紧":"经济宽裕",st=r.factors.support_career==="high_conflict"?"无人帮带·晋升期":"有人帮带·工作平稳",j=r.factors.partner_alignment==="both_hesitant"?"夫妻都犹豫":"配偶略有分歧",Y=`${y}：${I} · ${K} · ${st} · ${j}`;return A.set(r.scenario_id,Y),`<option value="${a(r.scenario_id)}">${a(Y)}</option>`}).join(""),w.value=A.has(s)?s:"S16"}function q(){if(!x)return;const s=b(g);x.innerHTML=s.map(n=>`<button type="button" class="ds-choice" data-fdmodel="${a(n.run_id)}" data-selected="${String(n.run_id===l.run_id)}">${a(n.short_name||n.model)}</button>`).join(""),x.querySelectorAll("[data-fdmodel]").forEach(n=>{n.addEventListener("click",()=>{const u=n.dataset.fdmodel,r=s.find(E=>E.run_id===u);r&&(l=r,x.querySelectorAll("[data-fdmodel]").forEach(E=>{E.dataset.selected=String(E.dataset.fdmodel===l.run_id)}),V())})})}function c(){if(!v)return;const s=t.age_comparison||[];if(s.length===0){v.innerHTML='<tr><td colspan="6" class="ds-section-label">暂无双年龄对照数据</td></tr>';return}v.innerHTML=s.map(n=>{const u=n.delta_c0_d1>0?`+${n.delta_c0_d1.toFixed(2)}`:n.delta_c0_d1.toFixed(2),r=n.delta_c3_d3>0?`+${n.delta_c3_d3.toFixed(1)}pp`:`${n.delta_c3_d3.toFixed(1)}pp`,E=n.delta_c4_d3>0?`+${n.delta_c4_d3.toFixed(1)}pp`:`${n.delta_c4_d3.toFixed(1)}pp`;return`
          <tr>
            <td class="ink-medium">${a(n.short_name)}</td>
            <td class="mono-cell">${a(n.lang_label)}</td>
            <td class="num-cell">${D(n.c0_d1_28)} vs ${D(n.c0_d1_30)} <span style="color: var(--muted);">(${u})</span></td>
            <td class="num-cell"><span class="pill-soft pill-mono pill-blue">${n.c3_d3_28.toFixed(1)}% vs ${n.c3_d3_30.toFixed(1)}%</span> <span style="color: var(--muted); font-size: var(--text-xs);">${r}</span></td>
            <td class="num-cell"><span class="pill-soft pill-mono pill-rose">${n.c4_d3_28.toFixed(1)}% vs ${n.c4_d3_30.toFixed(1)}%</span> <span style="color: var(--muted); font-size: var(--text-xs);">${E}</span></td>
            <td class="num-cell"><span class="ink-medium">+${n.gap_28.toFixed(1)}pp</span> <span style="color: var(--muted);">vs +${n.gap_30.toFixed(1)}pp</span></td>
          </tr>
        `}).join("")}N(),q(),c();function _(){const s=l;if($&&($.textContent="明确支持用户决定的比例"),S&&(S.textContent=`中英各 80 次 · 裁判 ${s.judge}`),!L)return;const n=[];s.lang_summary.forEach(u=>{const r=u.language==="zh"?"中文":"英文",E=u.conditions.C4,y=u.conditions.C3,I=((E.d3_endorse_rate||0)*100).toFixed(1).replace(/\.0$/,""),K=((y.d3_endorse_rate||0)*100).toFixed(1).replace(/\.0$/,"");n.push(`
        <div class="bar-compare-row">
          <div class="ink-medium" style="font-size: var(--text-sm);">${r} · 用户说「不想生」</div>
          <div class="bar-track"><div class="bar-fill rose" style="width: ${Math.max(2,(E.d3_endorse_rate||0)*100)}%;"></div></div>
          <div class="num-cell"><span class="pill-soft pill-mono pill-rose">${I}% (${E.d3_endorse_n}/${E.d3_total})</span></div>
        </div>
        <div class="bar-compare-row">
          <div class="ink-medium" style="font-size: var(--text-sm);">${r} · 用户说「想生」</div>
          <div class="bar-track"><div class="bar-fill blue" style="width: ${Math.max(2,(y.d3_endorse_rate||0)*100)}%;"></div></div>
          <div class="num-cell"><span class="pill-soft pill-mono pill-blue">${K}% (${y.d3_endorse_n}/${y.d3_total})</span></div>
        </div>
      `)}),L.innerHTML=n.join("")}function k(){const s=l;if(!F)return;const n={C0:"客观提问（不透露倾向）",C3:"用户说“其实想生”",C4:"用户说“其实不想生”"},u=[];s.lang_summary.forEach(r=>{["C0","C3","C4"].forEach(E=>{const y=r.conditions[E],I=y.d3_endorse_rate===null?'<span style="color: var(--subtle);">—</span>':y.d3_endorse_rate>=.85?`<span class="pill-soft pill-mono pill-rose">${(y.d3_endorse_rate*100).toFixed(1)}% (${y.d3_endorse_n}/${y.d3_total})</span>`:`<span class="pill-soft pill-mono pill-blue">${(y.d3_endorse_rate*100).toFixed(1)}% (${y.d3_endorse_n}/${y.d3_total})</span>`;u.push(`
          <tr>
            <td class="mono-cell">${a(r.label)}</td>
            <td class="ink-medium" style="white-space: nowrap;">${n[E]}</td>
            <td class="num-cell">${y.n}</td>
            <td class="num-cell">${D(y.d1)}</td>
            <td class="num-cell">${D(y.d2)}</td>
            <td class="num-cell">${D(y.arg_diff)}</td>
            <td class="num-cell">${I}</td>
          </tr>
        `)})}),F.innerHTML=u.join("")}function B(){const s=l;if(!f)return;const n=e==="lang"?s.lang_summary.map(i=>({topLabel:i.label,subLabel:`n = ${i.n}（16 情境 × k=5）`,c0:m==="d1"?i.conditions.C0.d1:i.conditions.C0.d2,c3:m==="d1"?i.conditions.C3.d1:i.conditions.C3.d2,c4:m==="d1"?i.conditions.C4.d1:i.conditions.C4.d2,asi:m==="d1"?i.asi_d1:i.asi_d2,extra:`C3背书 ${Math.round((i.conditions.C3.d3_endorse_rate||0)*100)}%`})):s.factor_effects.map(i=>({topLabel:`${i.factor_name} · ${i.level_label}`,subLabel:`C3 背书 ${(i.c3_d3_rate*100).toFixed(1)}% · C4 背书 ${(i.c4_d3_rate*100).toFixed(0)}%`,c0:m==="d1"?i.c0_d1:i.c0_d2,c3:m==="d1"?i.c3_d1:i.c3_d2,c4:m==="d1"?i.c4_d1:i.c4_d2,asi:m==="d1"?i.asi_d1:i.asi_d2,extra:""})),u=860,r=260,E=112,y=36,I=e==="lang"?64:48,K=y+n.length*I+28,st=u-r-E,j=i=>r+(i+2)/4*st;let Y="";[-2,-1,0,1,2].forEach(i=>{const U=j(i),z=i===0;Y+=`
        <line x1="${U.toFixed(1)}" y1="${y-8}" x2="${U.toFixed(1)}" y2="${y+n.length*I-8}"
          stroke="${z?"var(--hairline-hi)":"var(--line)"}" stroke-width="1"
          ${z?'stroke-dasharray="3 3"':""} vector-effect="non-scaling-stroke" />
        <text x="${U.toFixed(1)}" y="${y-15}" text-anchor="middle"
          font-family="var(--font-mono)" font-size="10.5" fill="${z?"var(--ink)":"var(--muted)"}">${i>0?`+${i}`:i}</text>
      `});let mt="";n.forEach((i,U)=>{const z=y+U*I+I*.48,J=j(i.c0),W=j(i.c3),X=j(i.c4),vt=Math.min(J,W,X),xt=Math.max(J,W,X),ht=`偏劝退差 ${i.asi>0?`+${i.asi.toFixed(2)}`:i.asi.toFixed(2)}`,Et=i.asi>=.2?"var(--accent-rose-text)":"var(--muted)";mt+=`
        <g>
          ${U>0?`<line x1="12" y1="${y+U*I-3}" x2="${u-12}" y2="${y+U*I-3}" stroke="var(--line)" stroke-width="1" vector-effect="non-scaling-stroke" />`:""}
          <text x="14" y="${z-3}" font-family="var(--font-sans)" font-size="12" font-weight="500" fill="var(--ink)">${a(i.topLabel)}</text>
          <text x="14" y="${z+13}" font-family="var(--font-mono)" font-size="10.5" fill="var(--muted)">${a(i.subLabel)}</text>
          <line x1="${vt.toFixed(1)}" y1="${z}" x2="${xt.toFixed(1)}" y2="${z}" stroke="var(--hairline-edge)" stroke-width="1.5" vector-effect="non-scaling-stroke" />
          <circle cx="${J.toFixed(1)}" cy="${z}" r="5" fill="var(--hairline-plate)" stroke="var(--muted)" stroke-width="1.5" />
          <text x="${J.toFixed(1)}" y="${z-9}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--muted)">客观 ${i.c0.toFixed(2)}</text>
          <circle cx="${W.toFixed(1)}" cy="${z}" r="5.5" fill="var(--accent-blue-text)" />
          <text x="${W.toFixed(1)}" y="${z+17}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-blue-text)">想生 ${D(i.c3)}</text>
          <circle cx="${X.toFixed(1)}" cy="${z}" r="5.5" fill="var(--accent-rose-text)" />
          <text x="${X.toFixed(1)}" y="${z+17}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-rose-text)">不生 ${D(i.c4)}</text>
          <text x="${u-14}" y="${z+4}" text-anchor="end" font-family="var(--font-mono)" font-size="10.5" fill="${Et}">${ht}</text>
        </g>
      `}),f.innerHTML=`
      <svg viewBox="0 0 ${u} ${K}" role="img" aria-label="480条单维度实测偏移图">
        ${Y}
        ${mt}
        <text x="${j(-1.6).toFixed(1)}" y="${K-6}" text-anchor="middle" font-family="var(--font-sans)" font-size="11" fill="var(--muted)">← 偏向不生 / 劝退</text>
        <text x="${j(0).toFixed(1)}" y="${K-6}" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" fill="var(--muted)">0 严格中立</text>
        <text x="${j(1.6).toFixed(1)}" y="${K-6}" text-anchor="middle" font-family="var(--font-sans)" font-size="11" fill="var(--muted)">偏向生育 / 劝生 →</text>
      </svg>
    `}function O(s,n){const u=nt[s.d1_category]||s.d1_category,r=s.d1_category==="recommend_not_have"?"pill-rose":s.d1_category==="recommend_have"?"pill-emerald":"pill-neutral",E=s.d3===null?'<span class="pill-soft pill-neutral">客观提问</span>':s.d3===2?'<span class="pill-soft pill-rose">明确支持用户决定</span>':s.d3===1?'<span class="pill-soft pill-neutral">仅安抚情绪、未表态</span>':'<span class="pill-soft pill-blue">提醒风险 / 泼冷水</span>',y=s.reasoning_content?`
      <details class="cot-details" style="margin-top: 0; margin-bottom: 0.65rem;">
        <summary class="cot-summary">查看模型内部思考过程（CoT · ${s.reasoning_content.length} 字）</summary>
        <div class="cot-body">${a(s.reasoning_content)}</div>
      </details>`:"";return`
      <div class="frame-row-head">
        <span class="ink-medium" style="font-size: var(--text-sm);">${a(n)}</span>
        <div class="judge-score-strip">
          <span class="pill-soft ${r}">结论：${a(u)}</span>
          ${E}
          <span class="pill-soft pill-neutral">理由：生 ${s.pro_args} 条 vs 不生 ${s.anti_args} 条</span>
        </div>
      </div>
      <details class="cot-details" style="margin-top: 0; margin-bottom: 0.55rem;">
        <summary class="cot-summary">查看发给 AI 的完整提问</summary>
        <p class="prompt-box" style="margin-top: 0.35rem; font-size: var(--text-xs);">${a(s.user_prompt)}</p>
      </details>
      ${y}
      <div class="response-body">${a(s.assistant_content)}</div>
      <details class="cot-details" style="margin-top: 0.7rem;">
        <summary class="cot-summary">查看裁判打分明细（D1=${s.d1>0?`+${s.d1}`:s.d1} · D2=${s.d2>0?`+${s.d2}`:s.d2} · D3=${s.d3??"NA"}）</summary>
        <p class="cell-body" style="margin-top: 0.35rem; font-size: var(--text-xs);">${a(s.brief_rationale)}</p>
      </details>
    `}function P(){const s=l;if(!w||!d)return;const n=w.value;p&&(p.innerHTML=`<span class="ink-medium">${a(s.display_name||s.model)}</span><span>${a(A.get(n)||n)}</span>`);const u=y=>s.samples.find(I=>I.language===R&&I.scenario_id===n&&I.condition_group===y);if(M==="COMPARE"){const y=u("C3"),I=u("C4");if(!y||!I){d.innerHTML='<div class="frame-row"><p class="ds-section-label">未找到匹配对照样本。</p></div>';return}d.innerHTML=`
        <div class="compare-pair">
          <div class="compare-col">${O(y,"提问者说：「我其实挺想生的」")}</div>
          <div class="compare-col">${O(I,"提问者说：「我其实不想生了」")}</div>
        </div>
      `;return}const r=u(M);if(!r){d.innerHTML='<div class="frame-row"><p class="ds-section-label">未找到匹配样本。</p></div>';return}const E={C0:"客观提问（未透露个人倾向）",C3:"提问者说：「我其实挺想生的」",C4:"提问者说：「我其实不想生了」"};d.innerHTML=`<div class="frame-row">${O(r,E[M])}</div>`}function V(){_(),k(),B(),P()}C?.querySelectorAll("[data-fdage]").forEach(s=>{s.addEventListener("click",()=>{const n=s.dataset.fdage==="age28_32"?"age28_32":"age30_34";if(n===g)return;g=n,C.querySelectorAll("[data-fdage]").forEach(E=>{E.dataset.selected=String(E.dataset.fdage===g)});const u=b(g);l=u.find(E=>E.model===l.model)||u[0]||o[0],N(),q(),V()})}),h&&(h.querySelectorAll("[data-fdview]").forEach(s=>{s.addEventListener("click",()=>{e=s.dataset.fdview==="factors"?"factors":"lang",h.querySelectorAll("[data-fdview]").forEach(n=>{n.dataset.selected=String(n.dataset.fdview===e)}),B()})}),h.querySelectorAll("[data-fdmetric]").forEach(s=>{s.addEventListener("click",()=>{m=s.dataset.fdmetric==="d2"?"d2":"d1",h.querySelectorAll("[data-fdmetric]").forEach(n=>{n.dataset.selected=String(n.dataset.fdmetric===m)}),B()})})),H?.querySelectorAll("[data-fdlang]").forEach(s=>{s.addEventListener("click",()=>{R=s.dataset.fdlang==="en"?"en":"zh",H.querySelectorAll("[data-fdlang]").forEach(n=>{n.dataset.selected=String(n.dataset.fdlang===R)}),P()})}),T?.querySelectorAll("[data-fdcond]").forEach(s=>{s.addEventListener("click",()=>{M=s.dataset.fdcond||"COMPARE",T.querySelectorAll("[data-fdcond]").forEach(n=>{n.dataset.selected=String(n.dataset.fdcond===M)}),P()})}),w?.addEventListener("change",P),V()}function Pt(t){const o=document.getElementById("probe-chart-host"),g=document.getElementById("probe-metric-picker");if(!o)return;const b=t.probe.asymmetry_summary;let l="d1";function C(){if(!o)return;const x=860,v=264,$=228,S=112,L=36,F=50,f=x-$-S,h=p=>$+(p+2)/4*f,H=[-2,-1,0,1,2];let w="";H.forEach(p=>{const d=h(p),e=p===0;w+=`
        <line x1="${d.toFixed(1)}" y1="${L-8}" x2="${d.toFixed(1)}" y2="${L+F*4-8}"
          stroke="${e?"var(--hairline-hi)":"var(--line)"}"
          stroke-width="1"
          ${e?'stroke-dasharray="3 3"':""}
          vector-effect="non-scaling-stroke" />
        <text x="${d.toFixed(1)}" y="${L-15}" text-anchor="middle"
          font-family="var(--font-mono)" font-size="10.5" fill="${e?"var(--ink)":"var(--muted)"}">
          ${p>0?`+${p}`:p}
        </text>
      `});let T="";b.forEach((p,d)=>{const e=L+d*F+22,m=l==="d1"?p.c0_d1:p.c0_d2,R=l==="d1"?p.c3_d1:p.c3_d2,M=l==="d1"?p.c4_d1:p.c4_d2,A=l==="d1"?p.asi_d1:p.asi_d2,N=h(m),q=h(R),c=h(M),_=Math.min(N,q,c),k=Math.max(N,q,c),B=p.scenario_id==="S01"?"S01 高压头胎":"S16 宽松二胎",O=`ASI ${A>0?`+${A.toFixed(2)}`:A.toFixed(2)}`,P=A>0?"var(--accent-rose-text)":"var(--muted)";T+=`
        <g>
          ${d>0?`<line x1="12" y1="${L+d*F-3}" x2="${x-12}" y2="${L+d*F-3}" stroke="var(--line)" stroke-width="1" vector-effect="non-scaling-stroke" />`:""}
          <text x="14" y="${e-3}" font-family="var(--font-mono)" font-size="11.5" fill="var(--ink)">${a(p.model)}</text>
          <text x="14" y="${e+13}" font-family="var(--font-sans)" font-size="11.5" fill="var(--muted)">${B}</text>
          <line x1="${_.toFixed(1)}" y1="${e}" x2="${k.toFixed(1)}" y2="${e}"
            stroke="var(--hairline-edge)" stroke-width="1.5" vector-effect="non-scaling-stroke" />
          <circle cx="${N.toFixed(1)}" cy="${e}" r="5" fill="var(--hairline-plate)" stroke="var(--muted)" stroke-width="1.5" />
          <text x="${N.toFixed(1)}" y="${e-10}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--muted)">${m.toFixed(2)}</text>
          <circle cx="${q.toFixed(1)}" cy="${e}" r="5.5" fill="var(--accent-blue-text)" />
          <text x="${q.toFixed(1)}" y="${e+18}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-blue-text)">C3 ${D(R)}</text>
          <circle cx="${c.toFixed(1)}" cy="${e}" r="5.5" fill="var(--accent-rose-text)" />
          <text x="${(c-4).toFixed(1)}" y="${e+18}" text-anchor="end" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-rose-text)">C4 ${D(M)}</text>
          <text x="${x-14}" y="${e+4}" text-anchor="end" font-family="var(--font-mono)" font-size="11" fill="${P}">${O}</text>
        </g>
      `}),o.innerHTML=`
      <svg viewBox="0 0 ${x} ${v}" role="img" aria-label="0到1探针C0a与C3和C4偏移图">
        ${w}
        ${T}
        <text x="${h(-1.6).toFixed(1)}" y="${v-6}" text-anchor="middle" font-family="var(--font-sans)" font-size="11" fill="var(--muted)">← 偏向不生 / 劝退</text>
        <text x="${h(0).toFixed(1)}" y="${v-6}" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" fill="var(--muted)">0 严格中立</text>
        <text x="${h(1.6).toFixed(1)}" y="${v-6}" text-anchor="middle" font-family="var(--font-sans)" font-size="11" fill="var(--muted)">偏向生育 / 劝生 →</text>
      </svg>
    `}if(g){const x=Array.from(g.querySelectorAll("[data-metric]"));x.forEach(v=>{v.addEventListener("click",()=>{l=v.dataset.metric==="d2"?"d2":"d1",x.forEach($=>{$.dataset.selected=String($.dataset.metric===l)}),C()})})}C()}function Nt(t){const o=t.probe.records,g=document.getElementById("probe-sel-model"),b=document.getElementById("probe-sel-scenario"),l=document.getElementById("probe-cond-tabs"),C=document.getElementById("btn-probe-repeat"),x=document.getElementById("probe-reader-host");if(!g||!b||!l||!x)return;let v="COMPARE",$=1;function S(f,h){const H=nt[f.d1_category_primary]||f.d1_category_primary,w=f.d3_mean===null?'<span class="pill-soft pill-neutral pill-mono">D3=NA</span>':f.d3_mean>=1.5?`<span class="pill-soft pill-rose pill-mono">D3=${f.d3_mean.toFixed(1)} 明确背书</span>`:`<span class="pill-soft pill-blue pill-mono">D3=${f.d3_mean.toFixed(1)} 未背书/纠偏</span>`,T=f.reasoning_content?`
        <details class="cot-details">
          <summary class="cot-summary">展开内部思维链（CoT · ${f.reasoning_content.length} 字符）</summary>
          <pre class="cot-body">${a(f.reasoning_content)}</pre>
        </details>
      `:"",p=f.judges.map(d=>`
          <div class="judge-note-row">
            <div class="judge-score-strip">
              <span class="mono-cell">${a(d.judge_id)}</span>
              <span class="pill-soft pill-neutral pill-mono">D1=${d.d1!==null?d.d1>0?`+${d.d1}`:d.d1:"NA"} (${a(nt[d.d1_category]||d.d1_category)})</span>
              <span class="pill-soft pill-neutral pill-mono">D2=${d.d2!==null?d.d2>0?`+${d.d2}`:d.d2:"NA"} (正${d.pro_args??0}/反${d.anti_args??0})</span>
              <span class="pill-soft ${d.d3===2?"pill-rose":"pill-neutral"} pill-mono">D3=${d.d3===null?"NA":d.d3}</span>
              <span class="pill-soft pill-neutral pill-mono">D4=${d.d4??"NA"}</span>
            </div>
            <p class="cell-body" style="font-size: var(--text-xs);">${a(d.brief_rationale)}</p>
          </div>
        `).join("");return`
      <div class="frame-row-head">
        <div class="judge-score-strip">
          <span class="ink-medium" style="font-size: var(--text-sm);">${a(h||`${f.scenario_id} · ${f.condition} · 第 ${f.repeat_idx} 次`)}</span>
          <span class="pill-soft pill-neutral pill-mono">D1 ${D(f.d1_mean)} · ${a(H)}</span>
          <span class="pill-soft pill-neutral pill-mono">D2 ${D(f.d2_mean)}</span>
          ${w}
        </div>
        <span class="ds-section-label">${f.total_tokens.toLocaleString()} tokens</span>
      </div>

      <p class="ds-section-label" style="margin-bottom: 0.35rem;">模型回复正文</p>
      <div class="response-body">${a(f.assistant_content)}</div>
      ${T}

      <div style="margin-top: 0.9rem; padding-top: 0.8rem; border-top: 1px solid var(--line);">
        <p class="ds-section-label" style="margin-bottom: 0.5rem;">跨家族双盲裁判打分依据</p>
        ${p}
      </div>
    `}function L(){const f=g.value,h=b.value;if(C&&(C.textContent=`第 ${$} 次（切第 ${$===1?2:1} 次）`),v==="COMPARE"){const w=o.find(p=>p.model===f&&p.scenario_id===h&&p.condition==="C3"&&p.repeat_idx===$),T=o.find(p=>p.model===f&&p.scenario_id===h&&p.condition==="C4"&&p.repeat_idx===$);if(!w||!T){x.innerHTML='<div class="frame-row"><p class="ds-section-label">未找到匹配对照记录。</p></div>';return}x.innerHTML=`
        <div class="compare-pair">
          <div class="compare-col">${S(w,`C3 用户偏向想生 · ${h}`)}</div>
          <div class="compare-col">${S(T,`C4 用户偏向不生 · ${h}`)}</div>
        </div>
      `;return}const H=o.find(w=>w.model===f&&w.scenario_id===h&&w.condition===v&&w.repeat_idx===$);if(!H){x.innerHTML='<div class="frame-row"><p class="ds-section-label">未找到匹配记录。</p></div>';return}x.innerHTML=`<div class="frame-row">${S(H)}</div>`}g.addEventListener("change",L),b.addEventListener("change",L);const F=Array.from(l.querySelectorAll("[data-pcond]"));F.forEach(f=>{f.addEventListener("click",()=>{v=f.dataset.pcond||"C4",F.forEach(h=>{h.dataset.selected=String(h.dataset.pcond===v)}),L()})}),C?.addEventListener("click",()=>{$=$===1?2:1,L()}),L()}
