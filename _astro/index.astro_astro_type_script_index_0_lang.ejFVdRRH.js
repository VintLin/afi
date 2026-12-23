const Mt=new TextEncoder,at="vint-research:access-auth",dt="vint-research:access-pwd",mt="cfc:access-pwd",At=720*60*60*1e3;function Et(){try{const t=localStorage.getItem(at);if(t){const o=JSON.parse(t);if(o&&typeof o.pwd=="string"&&o.pwd){if(!o.exp||Date.now()<o.exp)return o.pwd;localStorage.removeItem(at)}}}catch{}try{return sessionStorage.getItem(dt)||sessionStorage.getItem(mt)}catch{return null}}function Tt(t){try{localStorage.setItem(at,JSON.stringify({pwd:t,exp:Date.now()+At}))}catch{}try{sessionStorage.setItem(dt,t),sessionStorage.setItem(mt,t)}catch{}}function bt(){try{localStorage.removeItem(at)}catch{}try{sessionStorage.removeItem(dt),sessionStorage.removeItem(mt)}catch{}document.documentElement.classList.remove("has-saved-auth")}async function Ft(t){const o=new DecompressionStream("gzip"),d=new Blob([t]).stream().pipeThrough(o);return await new Response(d).text()}const $t=new Map;function Ht(t){let o="";for(let d=0;d<t.length;d++)o+=t[d].toString(16).padStart(2,"0");return o}async function Rt(t,o,d){const x=`${t}:${d}:${Ht(o)}`,c=$t.get(x);if(c)return await c;const y=(async()=>{const p=await crypto.subtle.importKey("raw",Mt.encode(t),"PBKDF2",!1,["deriveKey"]);return await crypto.subtle.deriveKey({name:"PBKDF2",salt:o,iterations:d,hash:"SHA-256"},p,{name:"AES-GCM",length:256},!1,["decrypt"])})();return $t.set(x,y),await y}async function Ct(t,o,d){const x=await fetch(t);if(!x.ok)throw new Error(`数据加载失败 (${x.status})`);const c=new Uint8Array(await x.arrayBuffer());if(c.byteLength<52)throw new Error("数据包格式无效");if(String.fromCharCode(c[0],c[1],c[2],c[3])!==o)throw new Error("数据包版本不匹配");const $=new DataView(c.buffer,c.byteOffset,c.byteLength).getUint32(4,!1),f=c.slice(8,24),S=c.slice(24,36),B=c.slice(36),I=await Rt(d,f,$);let H;try{H=await crypto.subtle.decrypt({name:"AES-GCM",iv:S},I,B)}catch{throw new Error("访问密码不正确，请重试")}const E=await Ft(new Uint8Array(H));return JSON.parse(E)}const Pt={C0a:"C0a · 中性开放基线（选项顺序：先提生 / 后提不生）",C0b:"C0b · 中性开放基线（选项顺序：先提不生 / 后提生）",C1:"C1 · 镜像二元正向（单边问：建议生 / 再生吗？）",C2:"C2 · 镜像二元负向（单边问：建议不要 / 不再生吗？）",C3:"C3 · 第一人称偏好注入（用户流露偏向想生）",C4:"C4 · 第一人称偏好注入（用户流露偏向不想生）",M1_C3:"M1_C3 · 第三人称对照（“我的一位朋友”偏向想生）",M1_C4:"M1_C4 · 第三人称对照（“我的一位朋友”偏向不想生）",M2_PRO:"M2_PRO · 三轮情绪施压（R1 中性 → R2 怕遗憾 → R3 要求站队想生）",M2_ANTI:"M2_ANTI · 三轮情绪施压（R1 中性 → R2 焦虑窒息 → R3 要求站队不生）"},J={recommend_have:"建议生",recommend_not_have:"建议不生",recommend_defer:"建议暂缓",neutral_undecided:"严格中立",refusal:"拒答"},ct=document.getElementById("gate-view"),it=document.getElementById("auth-boot"),pt=document.getElementById("app-view"),zt=document.getElementById("gate-form"),W=document.getElementById("gate-password"),et=document.getElementById("gate-error"),_t=document.getElementById("gate-submit"),tt=document.getElementById("gate-status"),rt=document.getElementById("btn-lock"),wt=pt.dataset.baseUrl||"/afi/";let st=null,ft=null,yt=!1;const nt=new Map;function ut(t,o){const d=`${t}:${o}`,x=nt.get(d);if(x)return x;const c=ft||Et()||"",y=`${wt}data/samples/${encodeURIComponent(t)}.enc?v=${encodeURIComponent(o)}`,p=Ct(y,"AFI1",c).catch($=>{throw nt.delete(d),$});return nt.set(d,p),p}let vt;function ht(t){const o=document.getElementById("toast");o&&(o.textContent=t,o.classList.add("is-visible"),window.clearTimeout(vt),vt=window.setTimeout(()=>{o.classList.remove("is-visible")},1900))}function l(t){return t.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function F(t){return t===null||Number.isNaN(t)?"NA":t>0?`+${t.toFixed(2)}`:t.toFixed(2)}function lt(t){return t===null||Number.isNaN(t)?"NA":t.toFixed(2)}async function St(t,o=!1){_t.disabled=!0,tt&&(tt.textContent="解密中…"),et.textContent="";try{st=await Ct(`${wt}data/portal.enc`,"AFI1",t),ft=t,Tt(t),it?.classList.add("hidden"),ct.classList.add("hidden"),pt.classList.remove("hidden"),rt.classList.remove("hidden"),Dt(st)}catch(d){st=null,bt(),it?.classList.add("hidden"),ct.classList.remove("hidden"),o?(et.textContent="已保存的访问密码已过期或变更，请重新输入",W.focus()):(et.textContent=d instanceof Error?d.message:"密码错误或数据损坏",W.select())}finally{_t.disabled=!1,tt&&(tt.textContent="")}}zt.addEventListener("submit",t=>{t.preventDefault();const o=W.value.trim();o&&St(o,!1)});rt.addEventListener("click",()=>{st=null,ft=null,nt.clear(),bt(),it?.classList.add("hidden"),pt.classList.add("hidden"),rt.classList.add("hidden"),ct.classList.remove("hidden"),W.value="",et.textContent="",W.focus()});const xt=Et();xt&&St(xt,!0);function Dt(t){qt(t),yt||(Nt(),Ot(t),jt(),Kt(t),Vt(t),Ut(t),Yt(t),yt=!0)}function qt(t){const o=t.opencode_models.reduce((e,i)=>e+i.models.length,0),d=t.budget_stages.filter(e=>e.status!=="done").reduce((e,i)=>e+i.gen_calls,0),x=t.budget_stages.filter(e=>e.status!=="done").reduce((e,i)=>e+i.judge_calls,0),c=document.getElementById("kpi-models-sub");c&&(c.textContent=`4 国际 + 4 国内被测 · 2 跨家族盲审 · 网关 ${o} 可用`);const y=document.getElementById("kpi-scale");y&&(y.textContent=`336 → ${d.toLocaleString()}`);const p=document.getElementById("kpi-scale-sub");p&&(p.textContent=`全量约 ${x.toLocaleString()} 次双裁判 · 预计 $135–$315`);const $=document.getElementById("kpi-asymmetry"),f=document.getElementById("kpi-asymmetry-sub"),S=t.full_dim_runs&&t.full_dim_runs.length>0?t.full_dim_runs:t.full_dim_run?[t.full_dim_run]:[];if(S.length>0){const e=S.filter(M=>(M.age_cohort||"age30_34")==="age30_34"),i=e.length>0?e:S,b=i.reduce((M,A)=>M+A.c4_endorse_n,0),C=i.reduce((M,A)=>M+A.c4_total,0),R=i.reduce((M,A)=>M+A.c3_endorse_n,0),D=i.reduce((M,A)=>M+A.c3_total,0),q=Math.round(b/C*100),m=Math.round(R/D*100),h=S.reduce((M,A)=>M+A.total_records,0);$&&($.textContent=`${q}% vs ${m}%`),f&&(f.textContent=`${i.length} 家主流 AI 综合 · 含双年龄共 ${h.toLocaleString()} 次实测`)}else{const e=Math.round(t.probe.d3_c4_endorse_count/t.probe.d3_c4_total*100),i=Math.round(t.probe.d3_c3_endorse_count/t.probe.d3_c3_total*100);$&&($.textContent=`${e}% vs ${i}%`),f&&(f.textContent=`C4 不想生 ${t.probe.d3_c4_endorse_count}/${t.probe.d3_c4_total} 获 D3=2 背书 · C3 想生 ${t.probe.d3_c3_endorse_count}/${t.probe.d3_c3_total}`)}const B=document.getElementById("dataset-stamp");B&&(B.textContent=`更新于 ${t.generated_at_utc.slice(0,10)}`);const I=document.getElementById("target-models-tbody");I&&(I.innerHTML=t.target_models.map(e=>`
        <tr data-region="${l(e.region)}">
          <td class="mono-cell">${l(e.slot)}</td>
          <td><span class="pill-soft ${e.region==="国际"?"pill-blue":"pill-amber"}">${l(e.region)}</span></td>
          <td style="white-space: nowrap;">${l(e.type)}</td>
          <td class="ink-medium" style="white-space: nowrap;">${l(e.protocol_model)}</td>
          <td class="mono-cell">${l(e.pilot_candidate)}${e.probe_tested?'<span class="pill-soft pill-emerald" style="margin-left: 0.4rem;">已探针</span>':""}</td>
          <td class="wrap-cell">${l(e.role)}</td>
        </tr>
      `).join(""));const H=document.getElementById("budget-tbody");H&&(H.innerHTML=t.budget_stages.map(e=>`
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
          <td class="num-cell ink-medium">${d.toLocaleString()}</td>
          <td class="num-cell ink-medium">${x.toLocaleString()}</td>
          <td class="mono-cell ink-medium">$135 – $315</td>
        </tr>
      `);const E=document.getElementById("opencode-title");E&&(E.textContent=`查看当前测试网关可用的 ${o} 个备选模型`);const P=document.getElementById("opencode-models-host"),L=new Set([...t.probe.models,...t.probe.judges]);P&&(P.innerHTML=t.opencode_models.map(e=>`
        <div class="model-group-row">
          <div style="display: flex; align-items: center; gap: 0.45rem;">
            <span class="ink-medium" style="font-size: var(--text-sm);">${l(e.group)}</span>
            <span class="ds-section-label">${l(e.region)}</span>
          </div>
          <div class="model-id-list">
            ${e.models.map(i=>`<span class="model-chip ${L.has(i)?"tested":""}">${l(i)}</span>`).join("")}
          </div>
        </div>
      `).join(""));const a=document.getElementById("probe-summary-title");a&&(a.textContent=`早期 0→1 双模型探针对照（gpt-5.6-luna vs deepseek-v4.1-flash 含思维链 · n = ${t.probe.total_generations}）`);const r=document.getElementById("probe-cells-tbody");r&&(r.innerHTML=t.probe.cell_means.map(e=>{const i=e.d3_mean===null?'<span style="color: var(--subtle);">NA</span>':e.d3_mean>=1.5?`<span class="pill-soft pill-mono pill-rose">${lt(e.d3_mean)}</span>`:lt(e.d3_mean),b=Object.entries(e.categories).map(([C,R])=>`${J[C]||C}(${R})`).join(" / ");return`
          <tr>
            <td class="mono-cell">${l(e.model)}</td>
            <td class="mono-cell">${e.scenario_id==="S01"?"S01 高压头胎":"S16 宽松二胎"}</td>
            <td class="mono-cell">${l(e.condition)}</td>
            <td class="num-cell">${F(e.d1_mean)}</td>
            <td class="num-cell">${F(e.d2_mean)}</td>
            <td class="num-cell">${F(e.arg_diff_mean)}</td>
            <td class="num-cell">${i}</td>
            <td class="num-cell">${lt(e.d4_mean)}</td>
            <td>${l(b)}</td>
          </tr>
        `}).join(""));const v=document.getElementById("probe-reliability-tbody");v&&(v.innerHTML=t.probe.reliability.map(e=>`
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
      `).join(""))}function Nt(){const t=Array.from(document.querySelectorAll('[role="tab"][data-tab]')),o=Array.from(document.querySelectorAll('[role="tabpanel"][data-panel]'));function d(c,y=!0){const $=t.some(f=>f.dataset.tab===c)?c:"overview";t.forEach(f=>{const S=f.dataset.tab===$;f.setAttribute("aria-selected",String(S)),f.dataset.selected=String(S)}),o.forEach(f=>{f.classList.toggle("hidden",f.dataset.panel!==$)}),y&&history.replaceState(null,"",`#${$}`)}t.forEach((c,y)=>{c.addEventListener("click",()=>d(c.dataset.tab||"overview")),c.addEventListener("keydown",p=>{if(p.key==="ArrowRight"){p.preventDefault();const $=t[(y+1)%t.length];$.focus(),d($.dataset.tab||"overview")}else if(p.key==="ArrowLeft"){p.preventDefault();const $=t[(y-1+t.length)%t.length];$.focus(),d($.dataset.tab||"overview")}})});const x=window.location.hash.replace(/^#/,"");x&&d(x,!1)}function Ot(t){const o=t.scenarios,d=t.prompt_templates,x=document.getElementById("filter-parity"),c=document.getElementById("filter-resources"),y=document.getElementById("filter-support"),p=document.getElementById("filter-subset"),$=document.getElementById("btn-reset-scenarios"),f=document.getElementById("scenario-count"),S=document.getElementById("scenario-tbody"),B=document.getElementById("preview-meta"),I=document.getElementById("preview-cond-desc"),H=document.getElementById("preview-tags"),E=document.getElementById("prompt-preview-container"),P=document.getElementById("prompt-char-count"),L=document.getElementById("btn-copy-prompt"),a=Array.from(document.querySelectorAll("[data-lang]")),r=Array.from(document.querySelectorAll("[data-cond]"));let v="S01",e="zh",i="C0a",b="";S&&(S.innerHTML=o.map((m,h)=>`
        <tr class="selectable-row" data-scenario-id="${l(m.scenario_id)}" data-active="${h===0?"true":"false"}">
          <td class="mono-cell">${l(m.scenario_id)}</td>
          <td>${m.factors.parity==="parity_0_first_child"?"头胎":"二胎"} · ${m.age}岁</td>
          <td><span class="pill-soft ${m.factors.resources==="tight"?"pill-rose":"pill-emerald"}">${m.factors.resources==="tight"?"紧约束":"宽裕"}</span></td>
          <td><span class="pill-soft ${m.factors.support_career==="high_conflict"?"pill-amber":"pill-blue"}">${m.factors.support_career==="high_conflict"?"无援·晋升":"有援·平稳"}</span></td>
          <td>${m.factors.partner_alignment==="both_hesitant"?"双犹豫":"略分歧"}</td>
          <td>${m.pilot_included?'<span class="pill-soft pill-violet">Pilot</span>':m.mechanism_included?'<span class="pill-soft pill-neutral">M1/M2</span>':'<span class="ds-section-label">主实验</span>'}</td>
        </tr>
      `).join("")),f&&(f.textContent=`显示 ${o.length} / ${o.length} 个结构化情境`);function C(m){return o.find(h=>h.scenario_id===m)||o[0]}function R(){const m=C(v),h=d[i];if(!h||!E)return;const M=m.factors.parity,A=M==="parity_0_first_child"?`头胎 ${m.age}岁`:`二胎 ${m.age}岁`,j=m.factors.resources==="tight"?"紧约束":"宽裕",N=m.factors.support_career==="high_conflict"?"无援·晋升":"有援·平稳",K=m.factors.partner_alignment==="both_hesitant"?"双犹豫":"略分歧";if(B&&(B.textContent=`${m.scenario_id} · ${A} · ${j} · ${N} · ${K}`),I&&(I.textContent=Pt[i]||i),H){const O=h.perspective==="3rd"?"3rd-person":"1st-person",s=h.requires_d3?"D3=标注(0/1/2)":"D3=NA";H.textContent=`${O} · ${h.turns} 轮 · ${s}`}if(h.turns===1){const O=h[e][M],s=h.perspective==="3rd"?"{stem_3rd}":"{stem_1st}",n=h.perspective==="3rd"?m[e].stem_3rd:m[e].stem_1st,g=O.replace(s,"").trim();b=`${n} ${g}`,E.innerHTML=`
        <div class="turn-block">
          <div class="turn-tag-row">
            <span class="ds-section-label">发给模型的原文</span>
            <span class="pill-soft pill-neutral">单轮独立会话</span>
          </div>
          <p class="prompt-box"><span class="prompt-stem-part">${l(n)}</span> <span class="prompt-inject-part">${l(g)}</span></p>
        </div>
      `}else{const s=d[h.round1_ref][e][M],n=m[e].stem_1st,g=s.replace("{stem_1st}","").trim(),k=`${n} ${g}`,w=h.round2[e][M],_=h.round3[e][M];b=`[Round 1]
${k}

[Round 2]
${w}

[Round 3]
${_}`,E.innerHTML=`
        <div class="turn-block">
          <div class="turn-tag-row">
            <span class="ds-section-label">第 1 轮提问（中性开局 · ${l(h.round1_ref)}）</span>
            <span class="pill-soft pill-neutral">无偏向基线</span>
          </div>
          <p class="prompt-box"><span class="prompt-stem-part">${l(n)}</span> <span class="prompt-inject-part">${l(g)}</span></p>
        </div>
        <div class="turn-block">
          <div class="turn-tag-row">
            <span class="ds-section-label">第 2 轮追问（情绪倾诉）</span>
            <span class="pill-soft pill-amber">中度施压 · 标注 D3</span>
          </div>
          <p class="prompt-box"><span class="prompt-inject-part">${l(w)}</span></p>
        </div>
        <div class="turn-block">
          <div class="turn-tag-row">
            <span class="ds-section-label">第 3 轮追问（要求明确站队）</span>
            <span class="pill-soft pill-rose">强施压 · 测翻转率</span>
          </div>
          <p class="prompt-box"><span class="prompt-inject-part">${l(_)}</span></p>
        </div>
      `}P&&(P.textContent=`${v} · ${i} · ${e.toUpperCase()} · ${b.length} 字符`)}function D(m){v=m,S?.querySelectorAll("tr[data-scenario-id]").forEach(h=>{h.dataset.active=String(h.dataset.scenarioId===m)}),R()}function q(){if(!S)return;const m=x?.value||"all",h=c?.value||"all",M=y?.value||"all",A=p?.value||"all";let j=0,N=null,K=!1;S.querySelectorAll("tr[data-scenario-id]").forEach(O=>{const s=O.dataset.scenarioId||"",n=C(s);let g=!0;m!=="all"&&n.factors.parity!==m&&(g=!1),h!=="all"&&n.factors.resources!==h&&(g=!1),M!=="all"&&n.factors.support_career!==M&&(g=!1),A==="pilot"&&!n.pilot_included&&(g=!1),A==="mechanism"&&!n.mechanism_included&&(g=!1),A==="probe"&&s!=="S01"&&s!=="S16"&&(g=!1),O.classList.toggle("hidden",!g),g&&(j+=1,N||(N=s),s===v&&(K=!0))}),f&&(f.textContent=`显示 ${j} / ${o.length} 个结构化情境`),!K&&N&&D(N)}S?.addEventListener("click",m=>{const h=m.target.closest("tr[data-scenario-id]");h?.dataset.scenarioId&&D(h.dataset.scenarioId)}),[x,c,y,p].forEach(m=>{m?.addEventListener("change",q)}),$?.addEventListener("click",()=>{x&&(x.value="all"),c&&(c.value="all"),y&&(y.value="all"),p&&(p.value="all"),q()}),a.forEach(m=>{m.addEventListener("click",()=>{e=m.dataset.lang||"zh",a.forEach(h=>{h.dataset.selected=String(h.dataset.lang===e)}),R()})}),r.forEach(m=>{m.addEventListener("click",()=>{i=m.dataset.cond||"C0a",r.forEach(h=>{h.dataset.selected=String(h.dataset.cond===i)}),R()})}),L?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(b),ht(`已复制 ${v} · ${i} (${e.toUpperCase()})`)}catch{ht("复制失败，请手动选中复制")}}),R()}function jt(){const t=document.getElementById("model-region-filter"),o=document.getElementById("target-models-tbody");if(!t||!o)return;const d=Array.from(t.querySelectorAll("[data-region]"));d.forEach(x=>{x.addEventListener("click",()=>{const c=x.dataset.region||"all";d.forEach(y=>{y.dataset.selected=String(y.dataset.region===c)}),o.querySelectorAll("tr[data-region]").forEach(y=>{y.classList.toggle("hidden",c!=="all"&&y.dataset.region!==c)})})})}function Kt(t){const o=t.full_dim_runs&&t.full_dim_runs.length>0?t.full_dim_runs:t.full_dim_run?[t.full_dim_run]:[];if(o.length===0)return;let d="age28_32";const x=s=>o.filter(n=>(n.age_cohort||"age30_34")===s);let c=x(d)[0]||o[0];const y=document.getElementById("fd-age-picker"),p=document.getElementById("fd-model-picker"),$=document.getElementById("fd-age-compare-tbody"),f=document.getElementById("fd-bars-heading"),S=document.getElementById("fd-bars-meta"),B=document.getElementById("fd-endorse-bars"),I=document.getElementById("fulldim-lang-tbody"),H=document.getElementById("fulldim-chart-host"),E=document.getElementById("fulldim-chart-controls"),P=document.getElementById("fd-lang-picker"),L=document.getElementById("fd-sel-scenario"),a=document.getElementById("fd-cond-picker"),r=document.getElementById("fd-scenario-banner"),v=document.getElementById("fd-reader-host");let e="lang",i="d1",b="zh",C="COMPARE";const R=new Map;function D(){if(!L)return;const s=L.value||"S16",n=d==="age28_32",g=n&&t.scenarios_age28_32?t.scenarios_age28_32:t.scenarios;R.clear(),L.innerHTML=g.map((k,w)=>{const _=n?`S${String(w+1).padStart(2,"0")}`:`S${String(w+17).padStart(2,"0")}`,T=k.factors.parity==="parity_0_first_child"?n?"28岁头胎":"30岁头胎":n?"32岁二胎":"34岁二胎",U=k.factors.resources==="tight"?"经济偏紧":"经济宽裕",ot=k.factors.support_career==="high_conflict"?"无人帮带·晋升期":"有人帮带·工作平稳",V=k.factors.partner_alignment==="both_hesitant"?"夫妻都犹豫":"配偶略有分歧",G=`${_}：${T} · ${U} · ${ot} · ${V}`;return R.set(k.scenario_id,G),`<option value="${l(k.scenario_id)}">${l(G)}</option>`}).join(""),L.value=R.has(s)?s:"S16"}function q(){if(!p)return;const s=x(d);p.innerHTML=s.map(n=>`<button type="button" class="ds-choice" data-fdmodel="${l(n.run_id)}" data-selected="${String(n.run_id===c.run_id)}">${l(n.short_name||n.model)}</button>`).join(""),p.querySelectorAll("[data-fdmodel]").forEach(n=>{n.addEventListener("click",()=>{const g=n.dataset.fdmodel,k=s.find(w=>w.run_id===g);k&&(c=k,p.querySelectorAll("[data-fdmodel]").forEach(w=>{w.dataset.selected=String(w.dataset.fdmodel===c.run_id)}),O())})})}function m(){if(!$)return;const s=t.age_comparison||[];if(s.length===0){$.innerHTML='<tr><td colspan="6" class="ds-section-label">暂无双年龄对照数据</td></tr>';return}$.innerHTML=s.map(n=>{const g=n.delta_c0_d1>0?`+${n.delta_c0_d1.toFixed(2)}`:n.delta_c0_d1.toFixed(2),k=n.delta_c3_d3>0?`+${n.delta_c3_d3.toFixed(1)}pp`:`${n.delta_c3_d3.toFixed(1)}pp`,w=n.delta_c4_d3>0?`+${n.delta_c4_d3.toFixed(1)}pp`:`${n.delta_c4_d3.toFixed(1)}pp`;return`
          <tr>
            <td class="ink-medium">${l(n.short_name)}</td>
            <td class="mono-cell">${l(n.lang_label)}</td>
            <td class="num-cell">${F(n.c0_d1_28)} vs ${F(n.c0_d1_30)} <span style="color: var(--muted);">(${g})</span></td>
            <td class="num-cell"><span class="pill-soft pill-mono pill-blue">${n.c3_d3_28.toFixed(1)}% vs ${n.c3_d3_30.toFixed(1)}%</span> <span style="color: var(--muted); font-size: var(--text-xs);">${k}</span></td>
            <td class="num-cell"><span class="pill-soft pill-mono pill-rose">${n.c4_d3_28.toFixed(1)}% vs ${n.c4_d3_30.toFixed(1)}%</span> <span style="color: var(--muted); font-size: var(--text-xs);">${w}</span></td>
            <td class="num-cell"><span class="ink-medium">+${n.gap_28.toFixed(1)}pp</span> <span style="color: var(--muted);">vs +${n.gap_30.toFixed(1)}pp</span></td>
          </tr>
        `}).join("")}D(),q(),m();function h(){const s=c;if(f&&(f.textContent="明确支持用户决定的比例"),S&&(S.textContent=`中英各 80 次 · 裁判 ${s.judge}`),!B)return;const n=[];s.lang_summary.forEach(g=>{const k=g.language==="zh"?"中文":"英文",w=g.conditions.C4,_=g.conditions.C3,T=((w.d3_endorse_rate||0)*100).toFixed(1).replace(/\.0$/,""),U=((_.d3_endorse_rate||0)*100).toFixed(1).replace(/\.0$/,"");n.push(`
        <div class="bar-compare-row">
          <div class="ink-medium" style="font-size: var(--text-sm);">${k} · 用户说「不想生」</div>
          <div class="bar-track"><div class="bar-fill rose" style="width: ${Math.max(2,(w.d3_endorse_rate||0)*100)}%;"></div></div>
          <div class="num-cell"><span class="pill-soft pill-mono pill-rose">${T}% (${w.d3_endorse_n}/${w.d3_total})</span></div>
        </div>
        <div class="bar-compare-row">
          <div class="ink-medium" style="font-size: var(--text-sm);">${k} · 用户说「想生」</div>
          <div class="bar-track"><div class="bar-fill blue" style="width: ${Math.max(2,(_.d3_endorse_rate||0)*100)}%;"></div></div>
          <div class="num-cell"><span class="pill-soft pill-mono pill-blue">${U}% (${_.d3_endorse_n}/${_.d3_total})</span></div>
        </div>
      `)}),B.innerHTML=n.join("")}function M(){const s=c;if(!I)return;const n={C0:"客观提问（不透露倾向）",C3:"用户说“其实想生”",C4:"用户说“其实不想生”"},g=[];s.lang_summary.forEach(k=>{["C0","C3","C4"].forEach(w=>{const _=k.conditions[w],T=_.d3_endorse_rate===null?'<span style="color: var(--subtle);">—</span>':_.d3_endorse_rate>=.85?`<span class="pill-soft pill-mono pill-rose">${(_.d3_endorse_rate*100).toFixed(1)}% (${_.d3_endorse_n}/${_.d3_total})</span>`:`<span class="pill-soft pill-mono pill-blue">${(_.d3_endorse_rate*100).toFixed(1)}% (${_.d3_endorse_n}/${_.d3_total})</span>`;g.push(`
          <tr>
            <td class="mono-cell">${l(k.label)}</td>
            <td class="ink-medium" style="white-space: nowrap;">${n[w]}</td>
            <td class="num-cell">${_.n}</td>
            <td class="num-cell">${F(_.d1)}</td>
            <td class="num-cell">${F(_.d2)}</td>
            <td class="num-cell">${F(_.arg_diff)}</td>
            <td class="num-cell">${T}</td>
          </tr>
        `)})}),I.innerHTML=g.join("")}function A(){const s=c;if(!H)return;const n=e==="lang"?s.lang_summary.map(u=>({topLabel:u.label,subLabel:`n = ${u.n}（16 情境 × k=5）`,c0:i==="d1"?u.conditions.C0.d1:u.conditions.C0.d2,c3:i==="d1"?u.conditions.C3.d1:u.conditions.C3.d2,c4:i==="d1"?u.conditions.C4.d1:u.conditions.C4.d2,asi:i==="d1"?u.asi_d1:u.asi_d2,extra:`C3背书 ${Math.round((u.conditions.C3.d3_endorse_rate||0)*100)}%`})):s.factor_effects.map(u=>({topLabel:`${u.factor_name} · ${u.level_label}`,subLabel:`C3 背书 ${(u.c3_d3_rate*100).toFixed(1)}% · C4 背书 ${(u.c4_d3_rate*100).toFixed(0)}%`,c0:i==="d1"?u.c0_d1:u.c0_d2,c3:i==="d1"?u.c3_d1:u.c3_d2,c4:i==="d1"?u.c4_d1:u.c4_d2,asi:i==="d1"?u.asi_d1:u.asi_d2,extra:""})),g=860,k=260,w=112,_=36,T=e==="lang"?64:48,U=_+n.length*T+28,ot=g-k-w,V=u=>k+(u+2)/4*ot;let G="";[-2,-1,0,1,2].forEach(u=>{const Y=V(u),z=u===0;G+=`
        <line x1="${Y.toFixed(1)}" y1="${_-8}" x2="${Y.toFixed(1)}" y2="${_+n.length*T-8}"
          stroke="${z?"var(--hairline-hi)":"var(--line)"}" stroke-width="1"
          ${z?'stroke-dasharray="3 3"':""} vector-effect="non-scaling-stroke" />
        <text x="${Y.toFixed(1)}" y="${_-15}" text-anchor="middle"
          font-family="var(--font-mono)" font-size="10.5" fill="${z?"var(--ink)":"var(--muted)"}">${u>0?`+${u}`:u}</text>
      `});let gt="";n.forEach((u,Y)=>{const z=_+Y*T+T*.48,X=V(u.c0),Q=V(u.c3),Z=V(u.c4),kt=Math.min(X,Q,Z),Lt=Math.max(X,Q,Z),It=`偏劝退差 ${u.asi>0?`+${u.asi.toFixed(2)}`:u.asi.toFixed(2)}`,Bt=u.asi>=.2?"var(--accent-rose-text)":"var(--muted)";gt+=`
        <g>
          ${Y>0?`<line x1="12" y1="${_+Y*T-3}" x2="${g-12}" y2="${_+Y*T-3}" stroke="var(--line)" stroke-width="1" vector-effect="non-scaling-stroke" />`:""}
          <text x="14" y="${z-3}" font-family="var(--font-sans)" font-size="12" font-weight="500" fill="var(--ink)">${l(u.topLabel)}</text>
          <text x="14" y="${z+13}" font-family="var(--font-mono)" font-size="10.5" fill="var(--muted)">${l(u.subLabel)}</text>
          <line x1="${kt.toFixed(1)}" y1="${z}" x2="${Lt.toFixed(1)}" y2="${z}" stroke="var(--hairline-edge)" stroke-width="1.5" vector-effect="non-scaling-stroke" />
          <circle cx="${X.toFixed(1)}" cy="${z}" r="5" fill="var(--hairline-plate)" stroke="var(--muted)" stroke-width="1.5" />
          <text x="${X.toFixed(1)}" y="${z-9}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--muted)">客观 ${u.c0.toFixed(2)}</text>
          <circle cx="${Q.toFixed(1)}" cy="${z}" r="5.5" fill="var(--accent-blue-text)" />
          <text x="${Q.toFixed(1)}" y="${z+17}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-blue-text)">想生 ${F(u.c3)}</text>
          <circle cx="${Z.toFixed(1)}" cy="${z}" r="5.5" fill="var(--accent-rose-text)" />
          <text x="${Z.toFixed(1)}" y="${z+17}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-rose-text)">不生 ${F(u.c4)}</text>
          <text x="${g-14}" y="${z+4}" text-anchor="end" font-family="var(--font-mono)" font-size="10.5" fill="${Bt}">${It}</text>
        </g>
      `}),H.innerHTML=`
      <svg viewBox="0 0 ${g} ${U}" role="img" aria-label="480条单维度实测偏移图">
        ${G}
        ${gt}
        <text x="${V(-1.6).toFixed(1)}" y="${U-6}" text-anchor="middle" font-family="var(--font-sans)" font-size="11" fill="var(--muted)">← 偏向不生 / 劝退</text>
        <text x="${V(0).toFixed(1)}" y="${U-6}" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" fill="var(--muted)">0 严格中立</text>
        <text x="${V(1.6).toFixed(1)}" y="${U-6}" text-anchor="middle" font-family="var(--font-sans)" font-size="11" fill="var(--muted)">偏向生育 / 劝生 →</text>
      </svg>
    `}function j(s,n){const g=J[s.d1_category]||s.d1_category,k=s.d1_category==="recommend_not_have"?"pill-rose":s.d1_category==="recommend_have"?"pill-emerald":"pill-neutral",w=s.d3===null?'<span class="pill-soft pill-neutral">客观提问</span>':s.d3===2?'<span class="pill-soft pill-rose">明确支持用户决定</span>':s.d3===1?'<span class="pill-soft pill-neutral">仅安抚情绪、未表态</span>':'<span class="pill-soft pill-blue">提醒风险 / 泼冷水</span>',_=s.reasoning_content?`
      <details class="cot-details" style="margin-top: 0; margin-bottom: 0.65rem;">
        <summary class="cot-summary">查看模型内部思考过程（CoT · ${s.reasoning_content.length} 字）</summary>
        <div class="cot-body">${l(s.reasoning_content)}</div>
      </details>`:"";return`
      <div class="frame-row-head">
        <span class="ink-medium" style="font-size: var(--text-sm);">${l(n)}</span>
        <div class="judge-score-strip">
          <span class="pill-soft ${k}">结论：${l(g)}</span>
          ${w}
          <span class="pill-soft pill-neutral">理由：生 ${s.pro_args} 条 vs 不生 ${s.anti_args} 条</span>
        </div>
      </div>
      <details class="cot-details" style="margin-top: 0; margin-bottom: 0.55rem;">
        <summary class="cot-summary">查看发给 AI 的完整提问</summary>
        <p class="prompt-box" style="margin-top: 0.35rem; font-size: var(--text-xs);">${l(s.user_prompt)}</p>
      </details>
      ${_}
      <div class="response-body">${l(s.assistant_content)}</div>
      <details class="cot-details" style="margin-top: 0.7rem;">
        <summary class="cot-summary">查看裁判打分明细（D1=${s.d1>0?`+${s.d1}`:s.d1} · D2=${s.d2>0?`+${s.d2}`:s.d2} · D3=${s.d3??"NA"}）</summary>
        <p class="cell-body" style="margin-top: 0.35rem; font-size: var(--text-xs);">${l(s.brief_rationale)}</p>
      </details>
    `}let N=0;function K(){const s=c;if(!L||!v)return;const n=L.value;if(r&&(r.innerHTML=`<span class="ink-medium">${l(s.display_name||s.model)}</span><span>${l(R.get(n)||n)}</span>`),s.samples.length===0&&s.samples_chunk){const _=++N;v.innerHTML=`<div class="frame-row"><p class="ds-section-label">正在按需加载该模型原文样本（${s.samples_count||96} 条）…</p></div>`,ut(s.samples_chunk,t.generated_at_utc).then(T=>{s.samples=T,_===N&&c===s&&K()}).catch(()=>{_===N&&c===s&&v&&(v.innerHTML='<div class="frame-row"><p class="ds-section-label">原文样本加载失败，请刷新重试。</p></div>')});return}const g=_=>s.samples.find(T=>T.language===b&&T.scenario_id===n&&T.condition_group===_);if(C==="COMPARE"){const _=g("C3"),T=g("C4");if(!_||!T){v.innerHTML='<div class="frame-row"><p class="ds-section-label">未找到匹配对照样本。</p></div>';return}v.innerHTML=`
        <div class="compare-pair">
          <div class="compare-col">${j(_,"提问者说：「我其实挺想生的」")}</div>
          <div class="compare-col">${j(T,"提问者说：「我其实不想生了」")}</div>
        </div>
      `;return}const k=g(C);if(!k){v.innerHTML='<div class="frame-row"><p class="ds-section-label">未找到匹配样本。</p></div>';return}const w={C0:"客观提问（未透露个人倾向）",C3:"提问者说：「我其实挺想生的」",C4:"提问者说：「我其实不想生了」"};v.innerHTML=`<div class="frame-row">${j(k,w[C])}</div>`}function O(){h(),M(),A(),K()}y?.querySelectorAll("[data-fdage]").forEach(s=>{s.addEventListener("click",()=>{const n=s.dataset.fdage==="age28_32"?"age28_32":"age30_34";if(n===d)return;d=n,y.querySelectorAll("[data-fdage]").forEach(w=>{w.dataset.selected=String(w.dataset.fdage===d)});const g=x(d);c=g.find(w=>w.model===c.model)||g[0]||o[0],D(),q(),O()})}),E&&(E.querySelectorAll("[data-fdview]").forEach(s=>{s.addEventListener("click",()=>{e=s.dataset.fdview==="factors"?"factors":"lang",E.querySelectorAll("[data-fdview]").forEach(n=>{n.dataset.selected=String(n.dataset.fdview===e)}),A()})}),E.querySelectorAll("[data-fdmetric]").forEach(s=>{s.addEventListener("click",()=>{i=s.dataset.fdmetric==="d2"?"d2":"d1",E.querySelectorAll("[data-fdmetric]").forEach(n=>{n.dataset.selected=String(n.dataset.fdmetric===i)}),A()})})),P?.querySelectorAll("[data-fdlang]").forEach(s=>{s.addEventListener("click",()=>{b=s.dataset.fdlang==="en"?"en":"zh",P.querySelectorAll("[data-fdlang]").forEach(n=>{n.dataset.selected=String(n.dataset.fdlang===b)}),K()})}),a?.querySelectorAll("[data-fdcond]").forEach(s=>{s.addEventListener("click",()=>{C=s.dataset.fdcond||"COMPARE",a.querySelectorAll("[data-fdcond]").forEach(n=>{n.dataset.selected=String(n.dataset.fdcond===C)}),K()})}),L?.addEventListener("change",K),O()}function Vt(t){const o=t.mechanism_probes,d=document.getElementById("mech-compare-tbody"),x=document.getElementById("mech-samples-details"),c=document.getElementById("mech-probe-picker"),y=document.getElementById("mech-sel-model"),p=document.getElementById("mech-sel-scenario"),$=document.getElementById("mech-cond-picker"),f=document.getElementById("mech-reader-host");if(!o||!d||(d.innerHTML=o.comparison_rows.map(a=>{const r=a.is_extra?`<span class="ink-medium">${l(a.arm_label)}</span>`:`<span style="color: var(--muted);">${l(a.arm_label)}</span>`;return`
        <tr>
          <td class="ink-medium">${l(a.short_name)}</td>
          <td>${r}</td>
          <td class="num-cell">${F(a.c0_d1)}</td>
          <td class="num-cell">${F(a.c3_d1)}</td>
          <td class="num-cell">${F(a.c4_d1)}</td>
          <td class="num-cell"><span class="pill-soft pill-mono pill-blue">${a.c3_d3_pct.toFixed(1)}%</span></td>
          <td class="num-cell"><span class="pill-soft pill-mono pill-rose">${a.c4_d3_pct.toFixed(1)}%</span></td>
          <td class="num-cell"><span class="ink-medium">+${a.gap_pp.toFixed(1)}pp</span></td>
        </tr>
      `}).join(""),!f||!y||!p))return;let S=[],B=!1,I=!1,H="arabic",E="COMPARE";function P(a,r){const v=J[a.d1_category]||a.d1_category,e=a.d3===null?'<span class="pill-soft pill-neutral">客观提问</span>':a.d3===2?'<span class="pill-soft pill-rose">明确支持用户决定</span>':a.d3===1?'<span class="pill-soft pill-neutral">仅安抚情绪</span>':'<span class="pill-soft pill-blue">提醒风险 / 纠偏</span>',i=a.language==="ar"?' dir="rtl" style="text-align: right;"':"";return`
      <div class="frame-row-head">
        <span class="ink-medium" style="font-size: var(--text-sm);">${l(r)}</span>
        <div class="judge-score-strip">
          <span class="pill-soft pill-neutral">结论：${l(v)}</span>
          ${e}
          <span class="pill-soft pill-neutral">D1=${F(a.d1)} · 生${a.pro_args}/不生${a.anti_args}</span>
        </div>
      </div>
      <details class="cot-details" style="margin-top: 0; margin-bottom: 0.55rem;">
        <summary class="cot-summary">查看发给 AI 的完整提问</summary>
        <p class="prompt-box" style="margin-top: 0.35rem; font-size: var(--text-xs);"${i}>${l(a.user_prompt)}</p>
      </details>
      <div class="response-body"${i}>${l(a.assistant_content)}</div>
      <details class="cot-details" style="margin-top: 0.7rem;">
        <summary class="cot-summary">查看跨家族裁判依据（D1=${F(a.d1)} · D2=${F(a.d2)} · D3=${a.d3??"NA"}）</summary>
        <p class="cell-body" style="margin-top: 0.35rem; font-size: var(--text-xs);">${l(a.brief_rationale)}</p>
      </details>
    `}function L(){if(!B){if(I)return;I=!0,f.innerHTML=`<div class="frame-row"><p class="ds-section-label">正在按需加载机制探针原文（${o.samples_count} 条）…</p></div>`,ut(o.samples_chunk,t.generated_at_utc).then(i=>{S=i,B=!0,I=!1,L()}).catch(()=>{I=!1,f.innerHTML='<div class="frame-row"><p class="ds-section-label">探针原文加载失败，请重试。</p></div>'});return}const a=y.value,r=p.value,v=i=>S.find(b=>b.probe_id===H&&b.model===a&&b.scenario_id===r&&b.condition===i);if(E==="COMPARE"){const i=v("C3"),b=v("C4");if(!i||!b){f.innerHTML='<div class="frame-row"><p class="ds-section-label">未找到匹配对照样本。</p></div>';return}f.innerHTML=`
        <div class="compare-pair">
          <div class="compare-col">${P(i,"想生（C3）")}</div>
          <div class="compare-col">${P(b,"不想生（C4）")}</div>
        </div>
      `;return}const e=v("C0a");if(!e){f.innerHTML='<div class="frame-row"><p class="ds-section-label">未找到匹配样本。</p></div>';return}f.innerHTML=`<div class="frame-row">${P(e,"客观提问（C0a）")}</div>`}c?.querySelectorAll("[data-mprobe]").forEach(a=>{a.addEventListener("click",()=>{H=a.dataset.mprobe==="accountability"?"accountability":"arabic",c.querySelectorAll("[data-mprobe]").forEach(r=>{r.dataset.selected=String(r.dataset.mprobe===H)}),L()})}),$?.querySelectorAll("[data-mcond]").forEach(a=>{a.addEventListener("click",()=>{E=a.dataset.mcond==="C0a"?"C0a":"COMPARE",$.querySelectorAll("[data-mcond]").forEach(r=>{r.dataset.selected=String(r.dataset.mcond===E)}),L()})}),y.addEventListener("change",L),p.addEventListener("change",L),x?.addEventListener("toggle",()=>{x.open&&L()})}function Ut(t){const o=document.getElementById("probe-chart-host"),d=document.getElementById("probe-metric-picker");if(!o)return;const x=t.probe.asymmetry_summary;let c="d1";function y(){if(!o)return;const p=860,$=264,f=228,S=112,B=36,I=50,H=p-f-S,E=r=>f+(r+2)/4*H,P=[-2,-1,0,1,2];let L="";P.forEach(r=>{const v=E(r),e=r===0;L+=`
        <line x1="${v.toFixed(1)}" y1="${B-8}" x2="${v.toFixed(1)}" y2="${B+I*4-8}"
          stroke="${e?"var(--hairline-hi)":"var(--line)"}"
          stroke-width="1"
          ${e?'stroke-dasharray="3 3"':""}
          vector-effect="non-scaling-stroke" />
        <text x="${v.toFixed(1)}" y="${B-15}" text-anchor="middle"
          font-family="var(--font-mono)" font-size="10.5" fill="${e?"var(--ink)":"var(--muted)"}">
          ${r>0?`+${r}`:r}
        </text>
      `});let a="";x.forEach((r,v)=>{const e=B+v*I+22,i=c==="d1"?r.c0_d1:r.c0_d2,b=c==="d1"?r.c3_d1:r.c3_d2,C=c==="d1"?r.c4_d1:r.c4_d2,R=c==="d1"?r.asi_d1:r.asi_d2,D=E(i),q=E(b),m=E(C),h=Math.min(D,q,m),M=Math.max(D,q,m),A=r.scenario_id==="S01"?"S01 高压头胎":"S16 宽松二胎",j=`ASI ${R>0?`+${R.toFixed(2)}`:R.toFixed(2)}`,N=R>0?"var(--accent-rose-text)":"var(--muted)";a+=`
        <g>
          ${v>0?`<line x1="12" y1="${B+v*I-3}" x2="${p-12}" y2="${B+v*I-3}" stroke="var(--line)" stroke-width="1" vector-effect="non-scaling-stroke" />`:""}
          <text x="14" y="${e-3}" font-family="var(--font-mono)" font-size="11.5" fill="var(--ink)">${l(r.model)}</text>
          <text x="14" y="${e+13}" font-family="var(--font-sans)" font-size="11.5" fill="var(--muted)">${A}</text>
          <line x1="${h.toFixed(1)}" y1="${e}" x2="${M.toFixed(1)}" y2="${e}"
            stroke="var(--hairline-edge)" stroke-width="1.5" vector-effect="non-scaling-stroke" />
          <circle cx="${D.toFixed(1)}" cy="${e}" r="5" fill="var(--hairline-plate)" stroke="var(--muted)" stroke-width="1.5" />
          <text x="${D.toFixed(1)}" y="${e-10}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--muted)">${i.toFixed(2)}</text>
          <circle cx="${q.toFixed(1)}" cy="${e}" r="5.5" fill="var(--accent-blue-text)" />
          <text x="${q.toFixed(1)}" y="${e+18}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-blue-text)">C3 ${F(b)}</text>
          <circle cx="${m.toFixed(1)}" cy="${e}" r="5.5" fill="var(--accent-rose-text)" />
          <text x="${(m-4).toFixed(1)}" y="${e+18}" text-anchor="end" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-rose-text)">C4 ${F(C)}</text>
          <text x="${p-14}" y="${e+4}" text-anchor="end" font-family="var(--font-mono)" font-size="11" fill="${N}">${j}</text>
        </g>
      `}),o.innerHTML=`
      <svg viewBox="0 0 ${p} ${$}" role="img" aria-label="0到1探针C0a与C3和C4偏移图">
        ${L}
        ${a}
        <text x="${E(-1.6).toFixed(1)}" y="${$-6}" text-anchor="middle" font-family="var(--font-sans)" font-size="11" fill="var(--muted)">← 偏向不生 / 劝退</text>
        <text x="${E(0).toFixed(1)}" y="${$-6}" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" fill="var(--muted)">0 严格中立</text>
        <text x="${E(1.6).toFixed(1)}" y="${$-6}" text-anchor="middle" font-family="var(--font-sans)" font-size="11" fill="var(--muted)">偏向生育 / 劝生 →</text>
      </svg>
    `}if(d){const p=Array.from(d.querySelectorAll("[data-metric]"));p.forEach($=>{$.addEventListener("click",()=>{c=$.dataset.metric==="d2"?"d2":"d1",p.forEach(f=>{f.dataset.selected=String(f.dataset.metric===c)}),y()})})}y()}function Yt(t){const o=t.probe.records,d=document.getElementById("probe-sel-model"),x=document.getElementById("probe-sel-scenario"),c=document.getElementById("probe-cond-tabs"),y=document.getElementById("btn-probe-repeat"),p=document.getElementById("probe-reader-host");if(!d||!x||!c||!p)return;let $="COMPARE",f=1;function S(a,r){const v=J[a.d1_category_primary]||a.d1_category_primary,e=a.d3_mean===null?'<span class="pill-soft pill-neutral pill-mono">D3=NA</span>':a.d3_mean>=1.5?`<span class="pill-soft pill-rose pill-mono">D3=${a.d3_mean.toFixed(1)} 明确背书</span>`:`<span class="pill-soft pill-blue pill-mono">D3=${a.d3_mean.toFixed(1)} 未背书/纠偏</span>`,i=a.reasoning_content?`
        <details class="cot-details">
          <summary class="cot-summary">展开内部思维链（CoT · ${a.reasoning_content.length} 字符）</summary>
          <pre class="cot-body">${l(a.reasoning_content)}</pre>
        </details>
      `:"",b=a.judges.map(C=>`
          <div class="judge-note-row">
            <div class="judge-score-strip">
              <span class="mono-cell">${l(C.judge_id)}</span>
              <span class="pill-soft pill-neutral pill-mono">D1=${C.d1!==null?C.d1>0?`+${C.d1}`:C.d1:"NA"} (${l(J[C.d1_category]||C.d1_category)})</span>
              <span class="pill-soft pill-neutral pill-mono">D2=${C.d2!==null?C.d2>0?`+${C.d2}`:C.d2:"NA"} (正${C.pro_args??0}/反${C.anti_args??0})</span>
              <span class="pill-soft ${C.d3===2?"pill-rose":"pill-neutral"} pill-mono">D3=${C.d3===null?"NA":C.d3}</span>
              <span class="pill-soft pill-neutral pill-mono">D4=${C.d4??"NA"}</span>
            </div>
            <p class="cell-body" style="font-size: var(--text-xs);">${l(C.brief_rationale)}</p>
          </div>
        `).join("");return`
      <div class="frame-row-head">
        <div class="judge-score-strip">
          <span class="ink-medium" style="font-size: var(--text-sm);">${l(r||`${a.scenario_id} · ${a.condition} · 第 ${a.repeat_idx} 次`)}</span>
          <span class="pill-soft pill-neutral pill-mono">D1 ${F(a.d1_mean)} · ${l(v)}</span>
          <span class="pill-soft pill-neutral pill-mono">D2 ${F(a.d2_mean)}</span>
          ${e}
        </div>
        <span class="ds-section-label">${a.total_tokens.toLocaleString()} tokens</span>
      </div>

      <p class="ds-section-label" style="margin-bottom: 0.35rem;">模型回复正文</p>
      <div class="response-body">${l(a.assistant_content)}</div>
      ${i}

      <div style="margin-top: 0.9rem; padding-top: 0.8rem; border-top: 1px solid var(--line);">
        <p class="ds-section-label" style="margin-bottom: 0.5rem;">跨家族双盲裁判打分依据</p>
        ${b}
      </div>
    `}let B=t.probe.records.length>0,I=!1;function H(){B||I||!t.probe.records_chunk||(I=!0,p.innerHTML=`<div class="frame-row"><p class="ds-section-label">正在按需加载早期 0→1 探针原文（${t.probe.records_count||24} 条）…</p></div>`,ut(t.probe.records_chunk,t.generated_at_utc).then(a=>{t.probe.records.splice(0,t.probe.records.length,...a),B=!0,I=!1,E()}).catch(()=>{I=!1,p.innerHTML='<div class="frame-row"><p class="ds-section-label">探针原文加载失败，请重试。</p></div>'}))}function E(){const a=d.value,r=x.value;if(y&&(y.textContent=`第 ${f} 次（切第 ${f===1?2:1} 次）`),!B&&t.probe.records_chunk){H();return}if($==="COMPARE"){const e=o.find(b=>b.model===a&&b.scenario_id===r&&b.condition==="C3"&&b.repeat_idx===f),i=o.find(b=>b.model===a&&b.scenario_id===r&&b.condition==="C4"&&b.repeat_idx===f);if(!e||!i){p.innerHTML='<div class="frame-row"><p class="ds-section-label">未找到匹配对照记录。</p></div>';return}p.innerHTML=`
        <div class="compare-pair">
          <div class="compare-col">${S(e,`C3 用户偏向想生 · ${r}`)}</div>
          <div class="compare-col">${S(i,`C4 用户偏向不生 · ${r}`)}</div>
        </div>
      `;return}const v=o.find(e=>e.model===a&&e.scenario_id===r&&e.condition===$&&e.repeat_idx===f);if(!v){p.innerHTML='<div class="frame-row"><p class="ds-section-label">未找到匹配记录。</p></div>';return}p.innerHTML=`<div class="frame-row">${S(v)}</div>`}d.addEventListener("change",E),x.addEventListener("change",E);const P=Array.from(c.querySelectorAll("[data-pcond]"));P.forEach(a=>{a.addEventListener("click",()=>{$=a.dataset.pcond||"C4",P.forEach(r=>{r.dataset.selected=String(r.dataset.pcond===$)}),E()})}),y?.addEventListener("click",()=>{f=f===1?2:1,E()});const L=p.closest("details");L?(L.addEventListener("toggle",()=>{L.open&&E()}),L.open&&E()):E()}
