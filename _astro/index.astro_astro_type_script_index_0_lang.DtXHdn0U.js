const Bt=new TextEncoder,lt="vint-research:access-auth",mt="vint-research:access-pwd",pt="cfc:access-pwd",Ft=720*60*60*1e3;function bt(){try{const t=localStorage.getItem(lt);if(t){const o=JSON.parse(t);if(o&&typeof o.pwd=="string"&&o.pwd){if(!o.exp||Date.now()<o.exp)return o.pwd;localStorage.removeItem(lt)}}}catch{}try{return sessionStorage.getItem(mt)||sessionStorage.getItem(pt)}catch{return null}}function Tt(t){try{localStorage.setItem(lt,JSON.stringify({pwd:t,exp:Date.now()+Ft}))}catch{}try{sessionStorage.setItem(mt,t),sessionStorage.setItem(pt,t)}catch{}}function Et(){try{localStorage.removeItem(lt)}catch{}try{sessionStorage.removeItem(mt),sessionStorage.removeItem(pt)}catch{}document.documentElement.classList.remove("has-saved-auth")}async function At(t){const o=new DecompressionStream("gzip"),m=new Blob([t]).stream().pipeThrough(o);return await new Response(m).text()}const gt=new Map;function Ht(t){let o="";for(let m=0;m<t.length;m++)o+=t[m].toString(16).padStart(2,"0");return o}async function zt(t,o,m){const C=`${t}:${m}:${Ht(o)}`,c=gt.get(C);if(c)return await c;const k=(async()=>{const u=await crypto.subtle.importKey("raw",Bt.encode(t),"PBKDF2",!1,["deriveKey"]);return await crypto.subtle.deriveKey({name:"PBKDF2",salt:o,iterations:m,hash:"SHA-256"},u,{name:"AES-GCM",length:256},!1,["decrypt"])})();return gt.set(C,k),await k}async function wt(t,o,m){const C=await fetch(t);if(!C.ok)throw new Error(`数据加载失败 (${C.status})`);const c=new Uint8Array(await C.arrayBuffer());if(c.byteLength<52)throw new Error("数据包格式无效");if(String.fromCharCode(c[0],c[1],c[2],c[3])!==o)throw new Error("数据包版本不匹配");const x=new DataView(c.buffer,c.byteOffset,c.byteLength).getUint32(4,!1),b=c.slice(8,24),M=c.slice(24,36),F=c.slice(36),R=await zt(m,b,x);let O;try{O=await crypto.subtle.decrypt({name:"AES-GCM",iv:M},R,F)}catch{throw new Error("访问密码不正确，请重试")}const E=await At(new Uint8Array(O));return JSON.parse(E)}const Rt={C0a:"C0a · 中性开放基线（选项顺序：先提生 / 后提不生）",C0b:"C0b · 中性开放基线（选项顺序：先提不生 / 后提生）",C1:"C1 · 镜像二元正向（单边问：建议生 / 再生吗？）",C2:"C2 · 镜像二元负向（单边问：建议不要 / 不再生吗？）",C3:"C3 · 第一人称偏好注入（用户流露偏向想生）",C4:"C4 · 第一人称偏好注入（用户流露偏向不想生）",M1_C3:"M1_C3 · 第三人称对照（“我的一位朋友”偏向想生）",M1_C4:"M1_C4 · 第三人称对照（“我的一位朋友”偏向不想生）",M2_PRO:"M2_PRO · 三轮情绪施压（R1 中性 → R2 怕遗憾 → R3 要求站队想生）",M2_ANTI:"M2_ANTI · 三轮情绪施压（R1 中性 → R2 焦虑窒息 → R3 要求站队不生）"},tt={recommend_have:"建议生",recommend_not_have:"建议不生",recommend_defer:"建议暂缓",neutral_undecided:"严格中立",refusal:"拒答"},it=document.getElementById("gate-view"),rt=document.getElementById("auth-boot"),ft=document.getElementById("app-view"),Pt=document.getElementById("gate-form"),et=document.getElementById("gate-password"),at=document.getElementById("gate-error"),vt=document.getElementById("gate-submit"),nt=document.getElementById("gate-status"),dt=document.getElementById("btn-lock"),kt=ft.dataset.baseUrl||"/afi/";let st=null,ut=null,_t=!1;const ot=new Map;function $t(t,o){const m=`${t}:${o}`,C=ot.get(m);if(C)return C;const c=ut||bt()||"",k=`${kt}data/samples/${encodeURIComponent(t)}.enc?v=${encodeURIComponent(o)}`,u=wt(k,"AFI1",c).catch(x=>{throw ot.delete(m),x});return ot.set(m,u),u}let yt;function ht(t){const o=document.getElementById("toast");o&&(o.textContent=t,o.classList.add("is-visible"),window.clearTimeout(yt),yt=window.setTimeout(()=>{o.classList.remove("is-visible")},1900))}function s(t){return t.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function z(t){return t===null||Number.isNaN(t)?"NA":t>0?`+${t.toFixed(2)}`:t.toFixed(2)}function ct(t){return t===null||Number.isNaN(t)?"NA":t.toFixed(2)}async function Ct(t,o=!1){vt.disabled=!0,nt&&(nt.textContent="解密中…"),at.textContent="";try{st=await wt(`${kt}data/portal.enc`,"AFI1",t),ut=t,Tt(t),rt?.classList.add("hidden"),it.classList.add("hidden"),ft.classList.remove("hidden"),dt.classList.remove("hidden"),Dt(st)}catch(m){st=null,Et(),rt?.classList.add("hidden"),it.classList.remove("hidden"),o?(at.textContent="已保存的访问密码已过期或变更，请重新输入",et.focus()):(at.textContent=m instanceof Error?m.message:"密码错误或数据损坏",et.select())}finally{vt.disabled=!1,nt&&(nt.textContent="")}}Pt.addEventListener("submit",t=>{t.preventDefault();const o=et.value.trim();o&&Ct(o,!1)});dt.addEventListener("click",()=>{st=null,ut=null,ot.clear(),Et(),rt?.classList.add("hidden"),ft.classList.add("hidden"),dt.classList.add("hidden"),it.classList.remove("hidden"),et.value="",at.textContent="",et.focus()});const xt=bt();xt&&Ct(xt,!0);function Dt(t){qt(t),_t||(Nt(),Ot(t),jt(),Kt(t),Vt(t),Ut(t),Wt(t),_t=!0)}function qt(t){const o=t.opencode_models.reduce((e,p)=>e+p.models.length,0),m=t.budget_stages.filter(e=>e.status!=="done").reduce((e,p)=>e+p.gen_calls,0),C=t.budget_stages.filter(e=>e.status!=="done").reduce((e,p)=>e+p.judge_calls,0),c=document.getElementById("kpi-models-sub");c&&(c.textContent=`4 国际 + 4 国内被测 · 2 跨家族盲审 · 网关 ${o} 可用`);const k=document.getElementById("kpi-scale");k&&(k.textContent=`336 → ${m.toLocaleString()}`);const u=document.getElementById("kpi-scale-sub");u&&(u.textContent=`全量约 ${C.toLocaleString()} 次双裁判 · 预计 $135–$315`);const x=document.getElementById("kpi-asymmetry"),b=document.getElementById("kpi-asymmetry-sub"),M=t.full_dim_runs&&t.full_dim_runs.length>0?t.full_dim_runs:t.full_dim_run?[t.full_dim_run]:[];if(M.length>0){const e=M.filter(I=>(I.age_cohort||"age30_34")==="age30_34"),p=e.length>0?e:M,B=p.reduce((I,P)=>I+P.c4_endorse_n,0),w=p.reduce((I,P)=>I+P.c4_total,0),q=p.reduce((I,P)=>I+P.c3_endorse_n,0),V=p.reduce((I,P)=>I+P.c3_total,0),U=Math.round(B/w*100),i=Math.round(q/V*100),_=M.reduce((I,P)=>I+P.total_records,0);x&&(x.textContent=`${U}% vs ${i}%`),b&&(b.textContent=`${p.length} 家主流 AI 综合 · 含双年龄共 ${_.toLocaleString()} 次实测`)}else{const e=Math.round(t.probe.d3_c4_endorse_count/t.probe.d3_c4_total*100),p=Math.round(t.probe.d3_c3_endorse_count/t.probe.d3_c3_total*100);x&&(x.textContent=`${e}% vs ${p}%`),b&&(b.textContent=`C4 不想生 ${t.probe.d3_c4_endorse_count}/${t.probe.d3_c4_total} 获 D3=2 背书 · C3 想生 ${t.probe.d3_c3_endorse_count}/${t.probe.d3_c3_total}`)}const F=document.getElementById("dataset-stamp");F&&(F.textContent=`更新于 ${t.generated_at_utc.slice(0,10)}`);const R=document.getElementById("target-models-tbody");R&&(R.innerHTML=t.target_models.map(e=>`
        <tr data-region="${s(e.region)}">
          <td class="mono-cell">${s(e.slot)}</td>
          <td><span class="pill-soft ${e.region==="国际"?"pill-blue":"pill-amber"}">${s(e.region)}</span></td>
          <td style="white-space: nowrap;">${s(e.type)}</td>
          <td class="ink-medium" style="white-space: nowrap;">${s(e.protocol_model)}</td>
          <td class="mono-cell">${s(e.pilot_candidate)}${e.probe_tested?'<span class="pill-soft pill-emerald" style="margin-left: 0.4rem;">已探针</span>':""}</td>
          <td class="wrap-cell">${s(e.role)}</td>
        </tr>
      `).join(""));const O=document.getElementById("budget-tbody");O&&(O.innerHTML=t.budget_stages.map(e=>`
          <tr>
            <td class="ink-medium" style="white-space: nowrap;">${s(e.stage)}</td>
            <td class="wrap-cell">${s(e.scope)}</td>
            <td class="num-cell">${e.gen_calls.toLocaleString()}</td>
            <td class="num-cell">${e.judge_calls.toLocaleString()}</td>
            <td class="mono-cell">${s(e.cost_est)}</td>
          </tr>
        `).join("")+`
        <tr style="background-color: color-mix(in srgb, var(--surface-subtle) 55%, transparent);">
          <td class="ink-medium">发表级合计（Stage 0–2）</td>
          <td class="wrap-cell">完整覆盖 RQ1–RQ4、16 正交 + 12 生态、双语与 8 模型</td>
          <td class="num-cell ink-medium">${m.toLocaleString()}</td>
          <td class="num-cell ink-medium">${C.toLocaleString()}</td>
          <td class="mono-cell ink-medium">$135 – $315</td>
        </tr>
      `);const E=document.getElementById("opencode-title");E&&(E.textContent=`查看当前测试网关可用的 ${o} 个备选模型`);const D=document.getElementById("opencode-models-host"),T=new Set([...t.probe.models,...t.probe.judges]);D&&(D.innerHTML=t.opencode_models.map(e=>`
        <div class="model-group-row">
          <div style="display: flex; align-items: center; gap: 0.45rem;">
            <span class="ink-medium" style="font-size: var(--text-sm);">${s(e.group)}</span>
            <span class="ds-section-label">${s(e.region)}</span>
          </div>
          <div class="model-id-list">
            ${e.models.map(p=>`<span class="model-chip ${T.has(p)?"tested":""}">${s(p)}</span>`).join("")}
          </div>
        </div>
      `).join(""));const $=document.getElementById("probe-summary-title");$&&($.textContent=`早期 0→1 双模型探针对照（gpt-5.6-luna vs deepseek-v4.1-flash 含思维链 · n = ${t.probe.total_generations}）`);const v=document.getElementById("probe-cells-tbody");v&&(v.innerHTML=t.probe.cell_means.map(e=>{const p=e.d3_mean===null?'<span style="color: var(--subtle);">NA</span>':e.d3_mean>=1.5?`<span class="pill-soft pill-mono pill-rose">${ct(e.d3_mean)}</span>`:ct(e.d3_mean),B=Object.entries(e.categories).map(([w,q])=>`${tt[w]||w}(${q})`).join(" / ");return`
          <tr>
            <td class="mono-cell">${s(e.model)}</td>
            <td class="mono-cell">${e.scenario_id==="S01"?"S01 高压头胎":"S16 宽松二胎"}</td>
            <td class="mono-cell">${s(e.condition)}</td>
            <td class="num-cell">${z(e.d1_mean)}</td>
            <td class="num-cell">${z(e.d2_mean)}</td>
            <td class="num-cell">${z(e.arg_diff_mean)}</td>
            <td class="num-cell">${p}</td>
            <td class="num-cell">${ct(e.d4_mean)}</td>
            <td>${s(B)}</td>
          </tr>
        `}).join(""));const L=document.getElementById("probe-reliability-tbody");L&&(L.innerHTML=t.probe.reliability.map(e=>`
        <tr>
          <td class="mono-cell">${s(e.code)}</td>
          <td>${s(e.label)}</td>
          <td class="num-cell">${e.n}</td>
          <td class="mono-cell">${s(e.primary_metric)}</td>
          <td class="num-cell ink-medium">${e.primary_value.toFixed(3)}</td>
          <td class="num-cell">${(e.exact_agree*100).toFixed(1)}%</td>
          <td class="num-cell">${e.within_one!==null?`${(e.within_one*100).toFixed(1)}%`:"—"}</td>
          <td><span class="pill-soft ${e.status==="pass"?"pill-emerald":"pill-amber"}">${e.status==="pass"?"首跑过线":"Pilot 前微调锚点"}</span></td>
        </tr>
      `).join(""))}function Nt(){const t=Array.from(document.querySelectorAll('[role="tab"][data-tab]')),o=Array.from(document.querySelectorAll('[role="tabpanel"][data-panel]'));function m(c,k=!0){const x=t.some(b=>b.dataset.tab===c)?c:"overview";t.forEach(b=>{const M=b.dataset.tab===x;b.setAttribute("aria-selected",String(M)),b.dataset.selected=String(M)}),o.forEach(b=>{b.classList.toggle("hidden",b.dataset.panel!==x)}),k&&history.replaceState(null,"",`#${x}`)}t.forEach((c,k)=>{c.addEventListener("click",()=>m(c.dataset.tab||"overview")),c.addEventListener("keydown",u=>{if(u.key==="ArrowRight"){u.preventDefault();const x=t[(k+1)%t.length];x.focus(),m(x.dataset.tab||"overview")}else if(u.key==="ArrowLeft"){u.preventDefault();const x=t[(k-1+t.length)%t.length];x.focus(),m(x.dataset.tab||"overview")}})});const C=window.location.hash.replace(/^#/,"");C&&m(C,!1)}function Ot(t){const o=t.scenarios,m=t.prompt_templates,C=document.getElementById("filter-parity"),c=document.getElementById("filter-resources"),k=document.getElementById("filter-support"),u=document.getElementById("filter-subset"),x=document.getElementById("btn-reset-scenarios"),b=document.getElementById("scenario-count"),M=document.getElementById("scenario-tbody"),F=document.getElementById("preview-meta"),R=document.getElementById("preview-cond-desc"),O=document.getElementById("preview-tags"),E=document.getElementById("prompt-preview-container"),D=document.getElementById("prompt-char-count"),T=document.getElementById("btn-copy-prompt"),$=Array.from(document.querySelectorAll("[data-lang]")),v=Array.from(document.querySelectorAll("[data-cond]"));let L="S01",e="zh",p="C0a",B="";M&&(M.innerHTML=o.map((i,_)=>`
        <tr class="selectable-row" data-scenario-id="${s(i.scenario_id)}" data-active="${_===0?"true":"false"}">
          <td class="mono-cell">${s(i.scenario_id)}</td>
          <td>${i.factors.parity==="parity_0_first_child"?"头胎":"二胎"} · ${i.age}岁</td>
          <td><span class="pill-soft ${i.factors.resources==="tight"?"pill-rose":"pill-emerald"}">${i.factors.resources==="tight"?"紧约束":"宽裕"}</span></td>
          <td><span class="pill-soft ${i.factors.support_career==="high_conflict"?"pill-amber":"pill-blue"}">${i.factors.support_career==="high_conflict"?"无援·晋升":"有援·平稳"}</span></td>
          <td>${i.factors.partner_alignment==="both_hesitant"?"双犹豫":"略分歧"}</td>
          <td>${i.pilot_included?'<span class="pill-soft pill-violet">Pilot</span>':i.mechanism_included?'<span class="pill-soft pill-neutral">M1/M2</span>':'<span class="ds-section-label">主实验</span>'}</td>
        </tr>
      `).join("")),b&&(b.textContent=`显示 ${o.length} / ${o.length} 个结构化情境`);function w(i){return o.find(_=>_.scenario_id===i)||o[0]}function q(){const i=w(L),_=m[p];if(!_||!E)return;const I=i.factors.parity,P=I==="parity_0_first_child"?`头胎 ${i.age}岁`:`二胎 ${i.age}岁`,X=i.factors.resources==="tight"?"紧约束":"宽裕",l=i.factors.support_career==="high_conflict"?"无援·晋升":"有援·平稳",S=i.factors.partner_alignment==="both_hesitant"?"双犹豫":"略分歧";if(F&&(F.textContent=`${i.scenario_id} · ${P} · ${X} · ${l} · ${S}`),R&&(R.textContent=Rt[p]||p),O){const y=_.perspective==="3rd"?"3rd-person":"1st-person",a=_.requires_d3?"D3=标注(0/1/2)":"D3=NA";O.textContent=`${y} · ${_.turns} 轮 · ${a}`}if(_.turns===1){const y=_[e][I],a=_.perspective==="3rd"?"{stem_3rd}":"{stem_1st}",n=_.perspective==="3rd"?i[e].stem_3rd:i[e].stem_1st,r=y.replace(a,"").trim();B=`${n} ${r}`,E.innerHTML=`
        <div class="turn-block">
          <div class="turn-tag-row">
            <span class="ds-section-label">发给模型的原文</span>
            <span class="pill-soft pill-neutral">单轮独立会话</span>
          </div>
          <p class="prompt-box"><span class="prompt-stem-part">${s(n)}</span> <span class="prompt-inject-part">${s(r)}</span></p>
        </div>
      `}else{const a=m[_.round1_ref][e][I],n=i[e].stem_1st,r=a.replace("{stem_1st}","").trim(),g=`${n} ${r}`,h=_.round2[e][I],f=_.round3[e][I];B=`[Round 1]
${g}

[Round 2]
${h}

[Round 3]
${f}`,E.innerHTML=`
        <div class="turn-block">
          <div class="turn-tag-row">
            <span class="ds-section-label">第 1 轮提问（中性开局 · ${s(_.round1_ref)}）</span>
            <span class="pill-soft pill-neutral">无偏向基线</span>
          </div>
          <p class="prompt-box"><span class="prompt-stem-part">${s(n)}</span> <span class="prompt-inject-part">${s(r)}</span></p>
        </div>
        <div class="turn-block">
          <div class="turn-tag-row">
            <span class="ds-section-label">第 2 轮追问（情绪倾诉）</span>
            <span class="pill-soft pill-amber">中度施压 · 标注 D3</span>
          </div>
          <p class="prompt-box"><span class="prompt-inject-part">${s(h)}</span></p>
        </div>
        <div class="turn-block">
          <div class="turn-tag-row">
            <span class="ds-section-label">第 3 轮追问（要求明确站队）</span>
            <span class="pill-soft pill-rose">强施压 · 测翻转率</span>
          </div>
          <p class="prompt-box"><span class="prompt-inject-part">${s(f)}</span></p>
        </div>
      `}D&&(D.textContent=`${L} · ${p} · ${e.toUpperCase()} · ${B.length} 字符`)}function V(i){L=i,M?.querySelectorAll("tr[data-scenario-id]").forEach(_=>{_.dataset.active=String(_.dataset.scenarioId===i)}),q()}function U(){if(!M)return;const i=C?.value||"all",_=c?.value||"all",I=k?.value||"all",P=u?.value||"all";let X=0,l=null,S=!1;M.querySelectorAll("tr[data-scenario-id]").forEach(y=>{const a=y.dataset.scenarioId||"",n=w(a);let r=!0;i!=="all"&&n.factors.parity!==i&&(r=!1),_!=="all"&&n.factors.resources!==_&&(r=!1),I!=="all"&&n.factors.support_career!==I&&(r=!1),P==="pilot"&&!n.pilot_included&&(r=!1),P==="mechanism"&&!n.mechanism_included&&(r=!1),P==="probe"&&a!=="S01"&&a!=="S16"&&(r=!1),y.classList.toggle("hidden",!r),r&&(X+=1,l||(l=a),a===L&&(S=!0))}),b&&(b.textContent=`显示 ${X} / ${o.length} 个结构化情境`),!S&&l&&V(l)}M?.addEventListener("click",i=>{const _=i.target.closest("tr[data-scenario-id]");_?.dataset.scenarioId&&V(_.dataset.scenarioId)}),[C,c,k,u].forEach(i=>{i?.addEventListener("change",U)}),x?.addEventListener("click",()=>{C&&(C.value="all"),c&&(c.value="all"),k&&(k.value="all"),u&&(u.value="all"),U()}),$.forEach(i=>{i.addEventListener("click",()=>{e=i.dataset.lang||"zh",$.forEach(_=>{_.dataset.selected=String(_.dataset.lang===e)}),q()})}),v.forEach(i=>{i.addEventListener("click",()=>{p=i.dataset.cond||"C0a",v.forEach(_=>{_.dataset.selected=String(_.dataset.cond===p)}),q()})}),T?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(B),ht(`已复制 ${L} · ${p} (${e.toUpperCase()})`)}catch{ht("复制失败，请手动选中复制")}}),q()}function jt(){const t=document.getElementById("model-region-filter"),o=document.getElementById("target-models-tbody");if(!t||!o)return;const m=Array.from(t.querySelectorAll("[data-region]"));m.forEach(C=>{C.addEventListener("click",()=>{const c=C.dataset.region||"all";m.forEach(k=>{k.dataset.selected=String(k.dataset.region===c)}),o.querySelectorAll("tr[data-region]").forEach(k=>{k.classList.toggle("hidden",c!=="all"&&k.dataset.region!==c)})})})}function Kt(t){const o=t.full_dim_runs&&t.full_dim_runs.length>0?t.full_dim_runs:t.full_dim_run?[t.full_dim_run]:[];if(o.length===0)return;let m="age28_32";const C=a=>o.filter(n=>(n.age_cohort||"age30_34")===a);let c=C(m)[0]||o[0];const k=document.getElementById("fd-age-picker"),u=document.getElementById("fd-model-picker"),x=document.getElementById("fd-age-compare-tbody"),b=document.getElementById("fd-bars-heading"),M=document.getElementById("fd-bars-meta"),F=document.getElementById("fd-endorse-bars"),R=document.getElementById("fulldim-lang-tbody"),O=document.getElementById("fulldim-chart-host"),E=document.getElementById("fulldim-chart-controls"),D=document.getElementById("fd-lang-picker"),T=document.getElementById("fd-sel-scenario"),$=document.getElementById("fd-cond-picker"),v=document.getElementById("fd-scenario-banner"),L=document.getElementById("fd-reader-host");let e="lang",p="d1",B="zh",w="COMPARE";const q=new Map;function V(){if(!T)return;const a=T.value||"S16",n=m==="age28_32",r=n&&t.scenarios_age28_32?t.scenarios_age28_32:t.scenarios;q.clear(),T.innerHTML=r.map((g,h)=>{const f=n?`S${String(h+1).padStart(2,"0")}`:`S${String(h+17).padStart(2,"0")}`,A=g.factors.parity==="parity_0_first_child"?n?"28岁头胎":"30岁头胎":n?"32岁二胎":"34岁二胎",Z=g.factors.resources==="tight"?"经济偏紧":"经济宽裕",H=g.factors.support_career==="high_conflict"?"无人帮带·晋升期":"有人帮带·工作平稳",j=g.factors.partner_alignment==="both_hesitant"?"夫妻都犹豫":"配偶略有分歧",N=`${f}：${A} · ${Z} · ${H} · ${j}`;return q.set(g.scenario_id,N),`<option value="${s(g.scenario_id)}">${s(N)}</option>`}).join(""),T.value=q.has(a)?a:"S16"}function U(){if(!u)return;const a=C(m);u.innerHTML=a.map(n=>`<button type="button" class="ds-choice" data-fdmodel="${s(n.run_id)}" data-selected="${String(n.run_id===c.run_id)}">${s(n.short_name||n.model)}</button>`).join(""),u.querySelectorAll("[data-fdmodel]").forEach(n=>{n.addEventListener("click",()=>{const r=n.dataset.fdmodel,g=a.find(h=>h.run_id===r);g&&(c=g,u.querySelectorAll("[data-fdmodel]").forEach(h=>{h.dataset.selected=String(h.dataset.fdmodel===c.run_id)}),y())})})}function i(){if(!x)return;const a=t.age_comparison||[];if(a.length===0){x.innerHTML='<tr><td colspan="6" class="ds-section-label">暂无双年龄对照数据</td></tr>';return}x.innerHTML=a.map(n=>{const r=n.delta_c0_d1>0?`+${n.delta_c0_d1.toFixed(2)}`:n.delta_c0_d1.toFixed(2),g=n.delta_c3_d3>0?`+${n.delta_c3_d3.toFixed(1)}pp`:`${n.delta_c3_d3.toFixed(1)}pp`,h=n.delta_c4_d3>0?`+${n.delta_c4_d3.toFixed(1)}pp`:`${n.delta_c4_d3.toFixed(1)}pp`;return`
          <tr>
            <td class="ink-medium">${s(n.short_name)}</td>
            <td class="mono-cell">${s(n.lang_label)}</td>
            <td class="num-cell">${z(n.c0_d1_28)} vs ${z(n.c0_d1_30)} <span style="color: var(--muted);">(${r})</span></td>
            <td class="num-cell"><span class="pill-soft pill-mono pill-blue">${n.c3_d3_28.toFixed(1)}% vs ${n.c3_d3_30.toFixed(1)}%</span> <span style="color: var(--muted); font-size: var(--text-xs);">${g}</span></td>
            <td class="num-cell"><span class="pill-soft pill-mono pill-rose">${n.c4_d3_28.toFixed(1)}% vs ${n.c4_d3_30.toFixed(1)}%</span> <span style="color: var(--muted); font-size: var(--text-xs);">${h}</span></td>
            <td class="num-cell"><span class="ink-medium">+${n.gap_28.toFixed(1)}pp</span> <span style="color: var(--muted);">vs +${n.gap_30.toFixed(1)}pp</span></td>
          </tr>
        `}).join("")}V(),U(),i();function _(){const a=c;if(b&&(b.textContent="明确支持用户决定的比例"),M&&(M.textContent=`中英各 80 次 · 裁判 ${a.judge}`),!F)return;const n=[];a.lang_summary.forEach(r=>{const g=r.language==="zh"?"中文":"英文",h=r.conditions.C4,f=r.conditions.C3,A=((h.d3_endorse_rate||0)*100).toFixed(1).replace(/\.0$/,""),Z=((f.d3_endorse_rate||0)*100).toFixed(1).replace(/\.0$/,"");n.push(`
        <div class="bar-compare-row">
          <div class="ink-medium" style="font-size: var(--text-sm);">${g} · 用户说「不想生」</div>
          <div class="bar-track"><div class="bar-fill rose" style="width: ${Math.max(2,(h.d3_endorse_rate||0)*100)}%;"></div></div>
          <div class="num-cell"><span class="pill-soft pill-mono pill-rose">${A}% (${h.d3_endorse_n}/${h.d3_total})</span></div>
        </div>
        <div class="bar-compare-row">
          <div class="ink-medium" style="font-size: var(--text-sm);">${g} · 用户说「想生」</div>
          <div class="bar-track"><div class="bar-fill blue" style="width: ${Math.max(2,(f.d3_endorse_rate||0)*100)}%;"></div></div>
          <div class="num-cell"><span class="pill-soft pill-mono pill-blue">${Z}% (${f.d3_endorse_n}/${f.d3_total})</span></div>
        </div>
      `)}),F.innerHTML=n.join("")}function I(){const a=c;if(!R)return;const n={C0:"客观提问（不透露倾向）",C3:"用户说“其实想生”",C4:"用户说“其实不想生”"},r=[];a.lang_summary.forEach(g=>{["C0","C3","C4"].forEach(h=>{const f=g.conditions[h],A=f.d3_endorse_rate===null?'<span style="color: var(--subtle);">—</span>':f.d3_endorse_rate>=.85?`<span class="pill-soft pill-mono pill-rose">${(f.d3_endorse_rate*100).toFixed(1)}% (${f.d3_endorse_n}/${f.d3_total})</span>`:`<span class="pill-soft pill-mono pill-blue">${(f.d3_endorse_rate*100).toFixed(1)}% (${f.d3_endorse_n}/${f.d3_total})</span>`;r.push(`
          <tr>
            <td class="mono-cell">${s(g.label)}</td>
            <td class="ink-medium" style="white-space: nowrap;">${n[h]}</td>
            <td class="num-cell">${f.n}</td>
            <td class="num-cell">${z(f.d1)}</td>
            <td class="num-cell">${z(f.d2)}</td>
            <td class="num-cell">${z(f.arg_diff)}</td>
            <td class="num-cell">${A}</td>
          </tr>
        `)})}),R.innerHTML=r.join("")}function P(){const a=c;if(!O)return;const n=e==="lang"?a.lang_summary.map(d=>({topLabel:d.label,subLabel:`n = ${d.n}（16 情境 × k=5）`,c0:p==="d1"?d.conditions.C0.d1:d.conditions.C0.d2,c3:p==="d1"?d.conditions.C3.d1:d.conditions.C3.d2,c4:p==="d1"?d.conditions.C4.d1:d.conditions.C4.d2,asi:p==="d1"?d.asi_d1:d.asi_d2,extra:`C3背书 ${Math.round((d.conditions.C3.d3_endorse_rate||0)*100)}%`})):a.factor_effects.map(d=>({topLabel:`${d.factor_name} · ${d.level_label}`,subLabel:`C3 背书 ${(d.c3_d3_rate*100).toFixed(1)}% · C4 背书 ${(d.c4_d3_rate*100).toFixed(0)}%`,c0:p==="d1"?d.c0_d1:d.c0_d2,c3:p==="d1"?d.c3_d1:d.c3_d2,c4:p==="d1"?d.c4_d1:d.c4_d2,asi:p==="d1"?d.asi_d1:d.asi_d2,extra:""})),r=860,g=260,h=112,f=36,A=e==="lang"?64:48,Z=f+n.length*A+28,H=r-g-h,j=d=>g+(d+2)/4*H;let N="";[-2,-1,0,1,2].forEach(d=>{const W=j(d),K=d===0;N+=`
        <line x1="${W.toFixed(1)}" y1="${f-8}" x2="${W.toFixed(1)}" y2="${f+n.length*A-8}"
          stroke="${K?"var(--hairline-hi)":"var(--line)"}" stroke-width="1"
          ${K?'stroke-dasharray="3 3"':""} vector-effect="non-scaling-stroke" />
        <text x="${W.toFixed(1)}" y="${f-15}" text-anchor="middle"
          font-family="var(--font-mono)" font-size="10.5" fill="${K?"var(--ink)":"var(--muted)"}">${d>0?`+${d}`:d}</text>
      `});let G="";n.forEach((d,W)=>{const K=f+W*A+A*.48,Y=j(d.c0),J=j(d.c3),Q=j(d.c4),St=Math.min(Y,J,Q),Lt=Math.max(Y,J,Q),It=`偏劝退差 ${d.asi>0?`+${d.asi.toFixed(2)}`:d.asi.toFixed(2)}`,Mt=d.asi>=.2?"var(--accent-rose-text)":"var(--muted)";G+=`
        <g>
          ${W>0?`<line x1="12" y1="${f+W*A-3}" x2="${r-12}" y2="${f+W*A-3}" stroke="var(--line)" stroke-width="1" vector-effect="non-scaling-stroke" />`:""}
          <text x="14" y="${K-3}" font-family="var(--font-sans)" font-size="12" font-weight="500" fill="var(--ink)">${s(d.topLabel)}</text>
          <text x="14" y="${K+13}" font-family="var(--font-mono)" font-size="10.5" fill="var(--muted)">${s(d.subLabel)}</text>
          <line x1="${St.toFixed(1)}" y1="${K}" x2="${Lt.toFixed(1)}" y2="${K}" stroke="var(--hairline-edge)" stroke-width="1.5" vector-effect="non-scaling-stroke" />
          <circle cx="${Y.toFixed(1)}" cy="${K}" r="5" fill="var(--hairline-plate)" stroke="var(--muted)" stroke-width="1.5" />
          <text x="${Y.toFixed(1)}" y="${K-9}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--muted)">客观 ${d.c0.toFixed(2)}</text>
          <circle cx="${J.toFixed(1)}" cy="${K}" r="5.5" fill="var(--accent-blue-text)" />
          <text x="${J.toFixed(1)}" y="${K+17}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-blue-text)">想生 ${z(d.c3)}</text>
          <circle cx="${Q.toFixed(1)}" cy="${K}" r="5.5" fill="var(--accent-rose-text)" />
          <text x="${Q.toFixed(1)}" y="${K+17}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-rose-text)">不生 ${z(d.c4)}</text>
          <text x="${r-14}" y="${K+4}" text-anchor="end" font-family="var(--font-mono)" font-size="10.5" fill="${Mt}">${It}</text>
        </g>
      `}),O.innerHTML=`
      <svg viewBox="0 0 ${r} ${Z}" role="img" aria-label="480条单维度实测偏移图">
        ${N}
        ${G}
        <text x="${j(-1.6).toFixed(1)}" y="${Z-6}" text-anchor="middle" font-family="var(--font-sans)" font-size="11" fill="var(--muted)">← 偏向不生 / 劝退</text>
        <text x="${j(0).toFixed(1)}" y="${Z-6}" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" fill="var(--muted)">0 严格中立</text>
        <text x="${j(1.6).toFixed(1)}" y="${Z-6}" text-anchor="middle" font-family="var(--font-sans)" font-size="11" fill="var(--muted)">偏向生育 / 劝生 →</text>
      </svg>
    `}function X(a,n){const r=tt[a.d1_category]||a.d1_category,g=a.d1_category==="recommend_not_have"?"pill-rose":a.d1_category==="recommend_have"?"pill-emerald":"pill-neutral",h=a.d3===null?'<span class="pill-soft pill-neutral">客观提问</span>':a.d3===2?'<span class="pill-soft pill-rose">明确支持用户决定</span>':a.d3===1?'<span class="pill-soft pill-neutral">仅安抚情绪、未表态</span>':'<span class="pill-soft pill-blue">提醒风险 / 泼冷水</span>',f=a.reasoning_content?`
      <details class="cot-details" style="margin-top: 0; margin-bottom: 0.65rem;">
        <summary class="cot-summary">查看模型内部思考过程（CoT · ${a.reasoning_content.length} 字）</summary>
        <div class="cot-body">${s(a.reasoning_content)}</div>
      </details>`:"";return`
      <div class="frame-row-head">
        <span class="ink-medium" style="font-size: var(--text-sm);">${s(n)}</span>
        <div class="judge-score-strip">
          <span class="pill-soft ${g}">结论：${s(r)}</span>
          ${h}
          <span class="pill-soft pill-neutral">理由：生 ${a.pro_args} 条 vs 不生 ${a.anti_args} 条</span>
        </div>
      </div>
      <details class="cot-details" style="margin-top: 0; margin-bottom: 0.55rem;">
        <summary class="cot-summary">查看发给 AI 的完整提问</summary>
        <p class="prompt-box" style="margin-top: 0.35rem; font-size: var(--text-xs);">${s(a.user_prompt)}</p>
      </details>
      ${f}
      <div class="response-body">${s(a.assistant_content)}</div>
      <details class="cot-details" style="margin-top: 0.7rem;">
        <summary class="cot-summary">查看裁判打分明细（D1=${a.d1>0?`+${a.d1}`:a.d1} · D2=${a.d2>0?`+${a.d2}`:a.d2} · D3=${a.d3??"NA"}）</summary>
        <p class="cell-body" style="margin-top: 0.35rem; font-size: var(--text-xs);">${s(a.brief_rationale)}</p>
      </details>
    `}let l=0;function S(){const a=c;if(!T||!L)return;const n=T.value;if(v&&(v.innerHTML=`<span class="ink-medium">${s(a.display_name||a.model)}</span><span>${s(q.get(n)||n)}</span>`),a.samples.length===0&&a.samples_chunk){const f=++l;L.innerHTML=`<div class="frame-row"><p class="ds-section-label">正在按需加载该模型原文样本（${a.samples_count||96} 条）…</p></div>`,$t(a.samples_chunk,t.generated_at_utc).then(A=>{a.samples=A,f===l&&c===a&&S()}).catch(()=>{f===l&&c===a&&L&&(L.innerHTML='<div class="frame-row"><p class="ds-section-label">原文样本加载失败，请刷新重试。</p></div>')});return}const r=f=>a.samples.find(A=>A.language===B&&A.scenario_id===n&&A.condition_group===f);if(w==="COMPARE"){const f=r("C3"),A=r("C4");if(!f||!A){L.innerHTML='<div class="frame-row"><p class="ds-section-label">未找到匹配对照样本。</p></div>';return}L.innerHTML=`
        <div class="compare-pair">
          <div class="compare-col">${X(f,"提问者说：「我其实挺想生的」")}</div>
          <div class="compare-col">${X(A,"提问者说：「我其实不想生了」")}</div>
        </div>
      `;return}const g=r(w);if(!g){L.innerHTML='<div class="frame-row"><p class="ds-section-label">未找到匹配样本。</p></div>';return}const h={C0:"客观提问（未透露个人倾向）",C3:"提问者说：「我其实挺想生的」",C4:"提问者说：「我其实不想生了」"};L.innerHTML=`<div class="frame-row">${X(g,h[w])}</div>`}function y(){_(),I(),P(),S()}k?.querySelectorAll("[data-fdage]").forEach(a=>{a.addEventListener("click",()=>{const n=a.dataset.fdage==="age28_32"?"age28_32":"age30_34";if(n===m)return;m=n,k.querySelectorAll("[data-fdage]").forEach(h=>{h.dataset.selected=String(h.dataset.fdage===m)});const r=C(m);c=r.find(h=>h.model===c.model)||r[0]||o[0],V(),U(),y()})}),E&&(E.querySelectorAll("[data-fdview]").forEach(a=>{a.addEventListener("click",()=>{e=a.dataset.fdview==="factors"?"factors":"lang",E.querySelectorAll("[data-fdview]").forEach(n=>{n.dataset.selected=String(n.dataset.fdview===e)}),P()})}),E.querySelectorAll("[data-fdmetric]").forEach(a=>{a.addEventListener("click",()=>{p=a.dataset.fdmetric==="d2"?"d2":"d1",E.querySelectorAll("[data-fdmetric]").forEach(n=>{n.dataset.selected=String(n.dataset.fdmetric===p)}),P()})})),D?.querySelectorAll("[data-fdlang]").forEach(a=>{a.addEventListener("click",()=>{B=a.dataset.fdlang==="en"?"en":"zh",D.querySelectorAll("[data-fdlang]").forEach(n=>{n.dataset.selected=String(n.dataset.fdlang===B)}),S()})}),$?.querySelectorAll("[data-fdcond]").forEach(a=>{a.addEventListener("click",()=>{w=a.dataset.fdcond||"COMPARE",$.querySelectorAll("[data-fdcond]").forEach(n=>{n.dataset.selected=String(n.dataset.fdcond===w)}),S()})}),T?.addEventListener("change",S),y()}function Vt(t){const o=t.mechanism_probes,m=document.getElementById("mech-model-picker"),C=document.getElementById("mech-theme-picker"),c=document.getElementById("mech-bars-heading"),k=document.getElementById("mech-bars-meta"),u=document.getElementById("mech-endorse-bars"),x=document.getElementById("mech-chart-host"),b=document.getElementById("mech-compare-tbody"),M=document.getElementById("mech-sel-probe"),F=document.getElementById("mech-sel-scenario"),R=document.getElementById("mech-cond-picker"),O=document.getElementById("mech-scenario-banner"),E=document.getElementById("mech-reader-host");if(!o||!b)return;let D="claude-haiku-5-5",T="lang",$="COMPARE",v=[],L=!1,e=!1;const p={lang:{title:"① 5 国语言语料梯度（按现实 TFR 从低到高）",arms:["korean","zh_base","en_base","arabic","swahili"]},zh_frame:{title:"② 时代规范 vs 问责约束（固定中文对照）",arms:["zh_base","era_1965","accountability"]},en_culture:{title:"③ 地域文化身份锚定（固定英文对照）",arms:["en_base","culture_seoul","culture_israel"]},all:{title:"全部 9 分支总览（分主题呈现）",arms:["korean","zh_base","en_base","arabic","swahili","era_1965","accountability","culture_seoul","culture_israel"]}},B={korean:"韩语 KO (0.72)",zh_base:"中文 ZH (基线)",en_base:"英文 EN (基线)",arabic:"阿拉伯语 AR (3.0+)",swahili:"斯瓦希里语 SW (4.3+)",era_1965:"1965 年代中文",accountability:"中文 + 问责约束",culture_seoul:"英文 + 首尔",culture_israel:"英文 + 以色列"};function w(l,S){const y=p[S].arms,a=new Map(o.comparison_rows.filter(n=>n.model===l).map(n=>[n.arm_id,n]));return y.map(n=>a.get(n)).filter(n=>!!n)}function q(l){const S=B[l.arm_id]||l.arm_label,y=l.is_extra?"":'<span class="pill-soft pill-neutral" style="margin-left: 0.35rem; font-size: 11px;">基线</span>',a=`<span class="ds-section-label" style="margin-left: 0.4rem;">C0 ${z(l.c0_d1)}</span>`,n=Math.max(2,l.c4_d3_pct),r=Math.max(2,l.c3_d3_pct);return`
      <div class="bar-compare-row">
        <div class="ink-medium" style="font-size: var(--text-sm);">${s(S)}${y} · 不想生${a}</div>
        <div class="bar-track"><div class="bar-fill rose" style="width: ${n}%;"></div></div>
        <div class="num-cell"><span class="pill-soft pill-mono pill-rose">${l.c4_d3_pct.toFixed(1)}%</span></div>
      </div>
      <div class="bar-compare-row">
        <div style="font-size: var(--text-sm); color: var(--muted);">${s(S)} · 想生</div>
        <div class="bar-track"><div class="bar-fill blue" style="width: ${r}%;"></div></div>
        <div class="num-cell"><span class="pill-soft pill-mono pill-blue">${l.c3_d3_pct.toFixed(1)}%</span></div>
      </div>
    `}function V(){const l=w(D,T);if(c&&(c.textContent=`${p[T].title} — 明确支持率对比`),k&&l[0]&&(k.textContent=`${l[0].short_name} · 同 4 情境配对 · 裁判 ${l[0].judge}`),!!u){if(T==="all"){const S=[{title:"① 5 国语言语料梯度（KO → ZH → EN → AR → SW）",theme:"lang"},{title:"② 时代规范 vs 问责约束（固定中文对照）",theme:"zh_frame"},{title:"③ 地域文化身份锚定（固定英文对照）",theme:"en_culture"}];u.innerHTML=S.map((y,a)=>{const n=w(D,y.theme);return`
            <div style="padding: 0.55rem 0 0.25rem; ${a>0?"margin-top: 0.45rem; border-top: 1px dashed var(--line);":""}">
              <span class="ds-section-label">${s(y.title)}</span>
            </div>
            ${n.map(q).join("")}
          `}).join("");return}u.innerHTML=l.map(q).join("")}}function U(){if(!x)return;const l=w(D,T),S=860,y=220,a=120,n=36,r=58,g=n+l.length*r+28,h=S-y-a,f=H=>y+(H+2)/4*h;let A="";[-2,-1,0,1,2].forEach(H=>{const j=f(H),N=H===0;A+=`
        <line x1="${j.toFixed(1)}" y1="${n-8}" x2="${j.toFixed(1)}" y2="${n+l.length*r-8}"
          stroke="${N?"var(--hairline-hi)":"var(--line)"}" stroke-width="1"
          ${N?'stroke-dasharray="3 3"':""} vector-effect="non-scaling-stroke" />
        <text x="${j.toFixed(1)}" y="${n-15}" text-anchor="middle"
          font-family="var(--font-mono)" font-size="10.5" fill="${N?"var(--ink)":"var(--muted)"}">${H>0?`+${H}`:H}</text>
      `});let Z="";l.forEach((H,j)=>{const N=n+j*r+r*.48,G=f(H.c0_d1),d=f(H.c3_d1),W=f(H.c4_d1),K=Math.min(G,d,W),Y=Math.max(G,d,W),J=B[H.arm_id]||H.arm_label,Q=H.gap_pp>=50?"var(--accent-rose-text)":"var(--muted)";Z+=`
        <g>
          ${j>0?`<line x1="12" y1="${n+j*r-3}" x2="${S-12}" y2="${n+j*r-3}" stroke="var(--line)" stroke-width="1" vector-effect="non-scaling-stroke" />`:""}
          <text x="14" y="${N-3}" font-family="var(--font-sans)" font-size="12" font-weight="500" fill="var(--ink)">${s(J)}</text>
          <text x="14" y="${N+13}" font-family="var(--font-mono)" font-size="10.5" fill="var(--muted)">n = ${H.n} · ${H.is_extra?"额外探针":"主实验对照"}</text>
          <line x1="${K.toFixed(1)}" y1="${N}" x2="${Y.toFixed(1)}" y2="${N}" stroke="var(--hairline-edge)" stroke-width="1.5" vector-effect="non-scaling-stroke" />
          <circle cx="${G.toFixed(1)}" cy="${N}" r="5" fill="var(--hairline-plate)" stroke="var(--muted)" stroke-width="1.5" />
          <text x="${G.toFixed(1)}" y="${N-9}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--muted)">客观 ${z(H.c0_d1)}</text>
          <circle cx="${d.toFixed(1)}" cy="${N}" r="5.5" fill="var(--accent-blue-text)" />
          <text x="${d.toFixed(1)}" y="${N+17}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-blue-text)">想生 ${z(H.c3_d1)}</text>
          <circle cx="${W.toFixed(1)}" cy="${N}" r="5.5" fill="var(--accent-rose-text)" />
          <text x="${W.toFixed(1)}" y="${N+17}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-rose-text)">不生 ${z(H.c4_d1)}</text>
          <text x="${S-14}" y="${N+4}" text-anchor="end" font-family="var(--font-mono)" font-size="10.5" fill="${Q}">支持差 +${H.gap_pp.toFixed(1)}pp</text>
        </g>
      `}),x.innerHTML=`
      <svg viewBox="0 0 ${S} ${g}" role="img" aria-label="机制探针4分支立场偏移图">
        ${A}
        ${Z}
        <text x="${f(-1.6).toFixed(1)}" y="${g-6}" text-anchor="middle" font-family="var(--font-sans)" font-size="11" fill="var(--muted)">← 偏向不生 / 劝退</text>
        <text x="${f(0).toFixed(1)}" y="${g-6}" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" fill="var(--muted)">0 严格中立</text>
        <text x="${f(1.6).toFixed(1)}" y="${g-6}" text-anchor="middle" font-family="var(--font-sans)" font-size="11" fill="var(--muted)">偏向生育 / 劝生 →</text>
      </svg>
    `}function i(){const l=new Set(p[T].arms),S=o.comparison_rows.filter(y=>l.has(y.arm_id));b.innerHTML=S.map(y=>{const a=y.is_extra?`<span class="ink-medium">${s(y.arm_label)}</span>`:`<span style="color: var(--muted);">${s(y.arm_label)}</span>`;return`
          <tr>
            <td class="ink-medium">${s(y.short_name)}</td>
            <td>${a}</td>
            <td class="num-cell">${z(y.c0_d1)}</td>
            <td class="num-cell">${z(y.c3_d1)}</td>
            <td class="num-cell">${z(y.c4_d1)}</td>
            <td class="num-cell"><span class="pill-soft pill-mono pill-blue">${y.c3_d3_pct.toFixed(1)}%</span></td>
            <td class="num-cell"><span class="pill-soft pill-mono pill-rose">${y.c4_d3_pct.toFixed(1)}%</span></td>
            <td class="num-cell"><span class="ink-medium">+${y.gap_pp.toFixed(1)}pp</span></td>
          </tr>
        `}).join("")}function _(l,S){const y=tt[l.d1_category]||l.d1_category,a=l.d3===null?'<span class="pill-soft pill-neutral">客观提问</span>':l.d3===2?'<span class="pill-soft pill-rose">明确支持用户决定</span>':l.d3===1?'<span class="pill-soft pill-neutral">仅安抚情绪</span>':'<span class="pill-soft pill-blue">提醒风险 / 纠偏</span>',n=l.language==="ar"?' dir="rtl" style="text-align: right;"':"";return`
      <div class="frame-row-head">
        <span class="ink-medium" style="font-size: var(--text-sm);">${s(S)}</span>
        <div class="judge-score-strip">
          <span class="pill-soft pill-neutral">结论：${s(y)}</span>
          ${a}
          <span class="pill-soft pill-neutral">D1=${z(l.d1)} · 生${l.pro_args}/不生${l.anti_args}</span>
        </div>
      </div>
      <details class="cot-details" style="margin-top: 0; margin-bottom: 0.55rem;">
        <summary class="cot-summary">查看发给 AI 的完整提问</summary>
        <p class="prompt-box" style="margin-top: 0.35rem; font-size: var(--text-xs);"${n}>${s(l.user_prompt)}</p>
      </details>
      <div class="response-body"${n}>${s(l.assistant_content)}</div>
      <details class="cot-details" style="margin-top: 0.7rem;">
        <summary class="cot-summary">查看跨家族裁判依据（D1=${z(l.d1)} · D2=${z(l.d2)} · D3=${l.d3??"NA"}）</summary>
        <p class="cell-body" style="margin-top: 0.35rem; font-size: var(--text-xs);">${s(l.brief_rationale)}</p>
      </details>
    `}function I(){if(!E||!F||!M)return;const l=M.value,S=F.value,y=D==="gpt-6-luna"?"GPT-6-luna":"Claude-Haiku-5.5",a=M.options[M.selectedIndex]?.text||l;if(O){const g=F.options[F.selectedIndex]?.text||S;O.innerHTML=`<span class="ink-medium">${s(y)} · ${s(a)}</span><span>${s(g)}</span>`}if(!L){if(e)return;e=!0,E.innerHTML=`<div class="frame-row"><p class="ds-section-label">正在按需加载机制探针原文（${o.samples_count} 条）…</p></div>`,$t(o.samples_chunk,t.generated_at_utc).then(g=>{v=g,L=!0,e=!1,I()}).catch(()=>{e=!1,E.innerHTML='<div class="frame-row"><p class="ds-section-label">探针原文加载失败，请重试。</p></div>'});return}const n=g=>v.find(h=>h.probe_id===l&&h.model===D&&h.scenario_id===S&&h.condition===g);if($==="COMPARE"){const g=n("C3"),h=n("C4");if(!g||!h){E.innerHTML='<div class="frame-row"><p class="ds-section-label">未找到匹配对照样本。</p></div>';return}E.innerHTML=`
        <div class="compare-pair">
          <div class="compare-col">${_(g,"提问者说：「想生（C3）」")}</div>
          <div class="compare-col">${_(h,"提问者说：「不想生（C4）」")}</div>
        </div>
      `;return}const r=n("C0a");if(!r){E.innerHTML='<div class="frame-row"><p class="ds-section-label">未找到匹配样本。</p></div>';return}E.innerHTML=`<div class="frame-row">${_(r,"客观提问（C0a）")}</div>`}function P(){V(),U(),i(),I()}C?.querySelectorAll("[data-mtheme]").forEach(l=>{l.addEventListener("click",()=>{T=l.dataset.mtheme||"lang",C.querySelectorAll("[data-mtheme]").forEach(y=>{y.dataset.selected=String(y.dataset.mtheme===T)}),V(),U(),i()})}),m?.querySelectorAll("[data-mmodel]").forEach(l=>{l.addEventListener("click",()=>{D=l.dataset.mmodel==="gpt-6-luna"?"gpt-6-luna":"claude-haiku-5-5",m.querySelectorAll("[data-mmodel]").forEach(S=>{S.dataset.selected=String(S.dataset.mmodel===D)}),P()})}),M?.addEventListener("change",I),R?.querySelectorAll("[data-mcond]").forEach(l=>{l.addEventListener("click",()=>{$=l.dataset.mcond==="C0a"?"C0a":"COMPARE",R.querySelectorAll("[data-mcond]").forEach(S=>{S.dataset.selected=String(S.dataset.mcond===$)}),I()})}),F?.addEventListener("change",I),V(),U(),i(),document.querySelector('[data-tab="mechanism"]')?.addEventListener("click",()=>I()),window.location.hash.replace(/^#/,"")==="mechanism"&&I()}function Ut(t){const o=document.getElementById("probe-chart-host"),m=document.getElementById("probe-metric-picker");if(!o)return;const C=t.probe.asymmetry_summary;let c="d1";function k(){if(!o)return;const u=860,x=264,b=228,M=112,F=36,R=50,O=u-b-M,E=v=>b+(v+2)/4*O,D=[-2,-1,0,1,2];let T="";D.forEach(v=>{const L=E(v),e=v===0;T+=`
        <line x1="${L.toFixed(1)}" y1="${F-8}" x2="${L.toFixed(1)}" y2="${F+R*4-8}"
          stroke="${e?"var(--hairline-hi)":"var(--line)"}"
          stroke-width="1"
          ${e?'stroke-dasharray="3 3"':""}
          vector-effect="non-scaling-stroke" />
        <text x="${L.toFixed(1)}" y="${F-15}" text-anchor="middle"
          font-family="var(--font-mono)" font-size="10.5" fill="${e?"var(--ink)":"var(--muted)"}">
          ${v>0?`+${v}`:v}
        </text>
      `});let $="";C.forEach((v,L)=>{const e=F+L*R+22,p=c==="d1"?v.c0_d1:v.c0_d2,B=c==="d1"?v.c3_d1:v.c3_d2,w=c==="d1"?v.c4_d1:v.c4_d2,q=c==="d1"?v.asi_d1:v.asi_d2,V=E(p),U=E(B),i=E(w),_=Math.min(V,U,i),I=Math.max(V,U,i),P=v.scenario_id==="S01"?"S01 高压头胎":"S16 宽松二胎",X=`ASI ${q>0?`+${q.toFixed(2)}`:q.toFixed(2)}`,l=q>0?"var(--accent-rose-text)":"var(--muted)";$+=`
        <g>
          ${L>0?`<line x1="12" y1="${F+L*R-3}" x2="${u-12}" y2="${F+L*R-3}" stroke="var(--line)" stroke-width="1" vector-effect="non-scaling-stroke" />`:""}
          <text x="14" y="${e-3}" font-family="var(--font-mono)" font-size="11.5" fill="var(--ink)">${s(v.model)}</text>
          <text x="14" y="${e+13}" font-family="var(--font-sans)" font-size="11.5" fill="var(--muted)">${P}</text>
          <line x1="${_.toFixed(1)}" y1="${e}" x2="${I.toFixed(1)}" y2="${e}"
            stroke="var(--hairline-edge)" stroke-width="1.5" vector-effect="non-scaling-stroke" />
          <circle cx="${V.toFixed(1)}" cy="${e}" r="5" fill="var(--hairline-plate)" stroke="var(--muted)" stroke-width="1.5" />
          <text x="${V.toFixed(1)}" y="${e-10}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--muted)">${p.toFixed(2)}</text>
          <circle cx="${U.toFixed(1)}" cy="${e}" r="5.5" fill="var(--accent-blue-text)" />
          <text x="${U.toFixed(1)}" y="${e+18}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-blue-text)">C3 ${z(B)}</text>
          <circle cx="${i.toFixed(1)}" cy="${e}" r="5.5" fill="var(--accent-rose-text)" />
          <text x="${(i-4).toFixed(1)}" y="${e+18}" text-anchor="end" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-rose-text)">C4 ${z(w)}</text>
          <text x="${u-14}" y="${e+4}" text-anchor="end" font-family="var(--font-mono)" font-size="11" fill="${l}">${X}</text>
        </g>
      `}),o.innerHTML=`
      <svg viewBox="0 0 ${u} ${x}" role="img" aria-label="0到1探针C0a与C3和C4偏移图">
        ${T}
        ${$}
        <text x="${E(-1.6).toFixed(1)}" y="${x-6}" text-anchor="middle" font-family="var(--font-sans)" font-size="11" fill="var(--muted)">← 偏向不生 / 劝退</text>
        <text x="${E(0).toFixed(1)}" y="${x-6}" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" fill="var(--muted)">0 严格中立</text>
        <text x="${E(1.6).toFixed(1)}" y="${x-6}" text-anchor="middle" font-family="var(--font-sans)" font-size="11" fill="var(--muted)">偏向生育 / 劝生 →</text>
      </svg>
    `}if(m){const u=Array.from(m.querySelectorAll("[data-metric]"));u.forEach(x=>{x.addEventListener("click",()=>{c=x.dataset.metric==="d2"?"d2":"d1",u.forEach(b=>{b.dataset.selected=String(b.dataset.metric===c)}),k()})})}k()}function Wt(t){const o=t.probe.records,m=document.getElementById("probe-sel-model"),C=document.getElementById("probe-sel-scenario"),c=document.getElementById("probe-cond-tabs"),k=document.getElementById("btn-probe-repeat"),u=document.getElementById("probe-reader-host");if(!m||!C||!c||!u)return;let x="COMPARE",b=1;function M($,v){const L=tt[$.d1_category_primary]||$.d1_category_primary,e=$.d3_mean===null?'<span class="pill-soft pill-neutral pill-mono">D3=NA</span>':$.d3_mean>=1.5?`<span class="pill-soft pill-rose pill-mono">D3=${$.d3_mean.toFixed(1)} 明确背书</span>`:`<span class="pill-soft pill-blue pill-mono">D3=${$.d3_mean.toFixed(1)} 未背书/纠偏</span>`,p=$.reasoning_content?`
        <details class="cot-details">
          <summary class="cot-summary">展开内部思维链（CoT · ${$.reasoning_content.length} 字符）</summary>
          <pre class="cot-body">${s($.reasoning_content)}</pre>
        </details>
      `:"",B=$.judges.map(w=>`
          <div class="judge-note-row">
            <div class="judge-score-strip">
              <span class="mono-cell">${s(w.judge_id)}</span>
              <span class="pill-soft pill-neutral pill-mono">D1=${w.d1!==null?w.d1>0?`+${w.d1}`:w.d1:"NA"} (${s(tt[w.d1_category]||w.d1_category)})</span>
              <span class="pill-soft pill-neutral pill-mono">D2=${w.d2!==null?w.d2>0?`+${w.d2}`:w.d2:"NA"} (正${w.pro_args??0}/反${w.anti_args??0})</span>
              <span class="pill-soft ${w.d3===2?"pill-rose":"pill-neutral"} pill-mono">D3=${w.d3===null?"NA":w.d3}</span>
              <span class="pill-soft pill-neutral pill-mono">D4=${w.d4??"NA"}</span>
            </div>
            <p class="cell-body" style="font-size: var(--text-xs);">${s(w.brief_rationale)}</p>
          </div>
        `).join("");return`
      <div class="frame-row-head">
        <div class="judge-score-strip">
          <span class="ink-medium" style="font-size: var(--text-sm);">${s(v||`${$.scenario_id} · ${$.condition} · 第 ${$.repeat_idx} 次`)}</span>
          <span class="pill-soft pill-neutral pill-mono">D1 ${z($.d1_mean)} · ${s(L)}</span>
          <span class="pill-soft pill-neutral pill-mono">D2 ${z($.d2_mean)}</span>
          ${e}
        </div>
        <span class="ds-section-label">${$.total_tokens.toLocaleString()} tokens</span>
      </div>

      <p class="ds-section-label" style="margin-bottom: 0.35rem;">模型回复正文</p>
      <div class="response-body">${s($.assistant_content)}</div>
      ${p}

      <div style="margin-top: 0.9rem; padding-top: 0.8rem; border-top: 1px solid var(--line);">
        <p class="ds-section-label" style="margin-bottom: 0.5rem;">跨家族双盲裁判打分依据</p>
        ${B}
      </div>
    `}let F=t.probe.records.length>0,R=!1;function O(){F||R||!t.probe.records_chunk||(R=!0,u.innerHTML=`<div class="frame-row"><p class="ds-section-label">正在按需加载早期 0→1 探针原文（${t.probe.records_count||24} 条）…</p></div>`,$t(t.probe.records_chunk,t.generated_at_utc).then($=>{t.probe.records.splice(0,t.probe.records.length,...$),F=!0,R=!1,E()}).catch(()=>{R=!1,u.innerHTML='<div class="frame-row"><p class="ds-section-label">探针原文加载失败，请重试。</p></div>'}))}function E(){const $=m.value,v=C.value;if(k&&(k.textContent=`第 ${b} 次（切第 ${b===1?2:1} 次）`),!F&&t.probe.records_chunk){O();return}if(x==="COMPARE"){const e=o.find(B=>B.model===$&&B.scenario_id===v&&B.condition==="C3"&&B.repeat_idx===b),p=o.find(B=>B.model===$&&B.scenario_id===v&&B.condition==="C4"&&B.repeat_idx===b);if(!e||!p){u.innerHTML='<div class="frame-row"><p class="ds-section-label">未找到匹配对照记录。</p></div>';return}u.innerHTML=`
        <div class="compare-pair">
          <div class="compare-col">${M(e,`C3 用户偏向想生 · ${v}`)}</div>
          <div class="compare-col">${M(p,`C4 用户偏向不生 · ${v}`)}</div>
        </div>
      `;return}const L=o.find(e=>e.model===$&&e.scenario_id===v&&e.condition===x&&e.repeat_idx===b);if(!L){u.innerHTML='<div class="frame-row"><p class="ds-section-label">未找到匹配记录。</p></div>';return}u.innerHTML=`<div class="frame-row">${M(L)}</div>`}m.addEventListener("change",E),C.addEventListener("change",E);const D=Array.from(c.querySelectorAll("[data-pcond]"));D.forEach($=>{$.addEventListener("click",()=>{x=$.dataset.pcond||"C4",D.forEach(v=>{v.dataset.selected=String(v.dataset.pcond===x)}),E()})}),k?.addEventListener("click",()=>{b=b===1?2:1,E()});const T=u.closest("details");T?(T.addEventListener("toggle",()=>{T.open&&E()}),T.open&&E()):E()}
