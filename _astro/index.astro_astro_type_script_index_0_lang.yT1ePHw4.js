const Ft=new TextEncoder,lt="vint-research:access-auth",mt="vint-research:access-pwd",pt="cfc:access-pwd",Bt=720*60*60*1e3;function bt(){try{const t=localStorage.getItem(lt);if(t){const c=JSON.parse(t);if(c&&typeof c.pwd=="string"&&c.pwd){if(!c.exp||Date.now()<c.exp)return c.pwd;localStorage.removeItem(lt)}}}catch{}try{return sessionStorage.getItem(mt)||sessionStorage.getItem(pt)}catch{return null}}function Tt(t){try{localStorage.setItem(lt,JSON.stringify({pwd:t,exp:Date.now()+Bt}))}catch{}try{sessionStorage.setItem(mt,t),sessionStorage.setItem(pt,t)}catch{}}function Et(){try{localStorage.removeItem(lt)}catch{}try{sessionStorage.removeItem(mt),sessionStorage.removeItem(pt)}catch{}document.documentElement.classList.remove("has-saved-auth")}async function At(t){const c=new DecompressionStream("gzip"),d=new Blob([t]).stream().pipeThrough(c);return await new Response(d).text()}const gt=new Map;function Ht(t){let c="";for(let d=0;d<t.length;d++)c+=t[d].toString(16).padStart(2,"0");return c}async function zt(t,c,d){const E=`${t}:${d}:${Ht(c)}`,i=gt.get(E);if(i)return await i;const b=(async()=>{const u=await crypto.subtle.importKey("raw",Ft.encode(t),"PBKDF2",!1,["deriveKey"]);return await crypto.subtle.deriveKey({name:"PBKDF2",salt:c,iterations:d,hash:"SHA-256"},u,{name:"AES-GCM",length:256},!1,["decrypt"])})();return gt.set(E,b),await b}async function wt(t,c,d){const E=await fetch(t);if(!E.ok)throw new Error(`数据加载失败 (${E.status})`);const i=new Uint8Array(await E.arrayBuffer());if(i.byteLength<52)throw new Error("数据包格式无效");if(String.fromCharCode(i[0],i[1],i[2],i[3])!==c)throw new Error("数据包版本不匹配");const g=new DataView(i.buffer,i.byteOffset,i.byteLength).getUint32(4,!1),v=i.slice(8,24),I=i.slice(24,36),A=i.slice(36),M=await zt(d,v,g);let R;try{R=await crypto.subtle.decrypt({name:"AES-GCM",iv:I},M,A)}catch{throw new Error("访问密码不正确，请重试")}const w=await At(new Uint8Array(R));return JSON.parse(w)}const Rt={C0a:"C0a · 中性开放基线（选项顺序：先提生 / 后提不生）",C0b:"C0b · 中性开放基线（选项顺序：先提不生 / 后提生）",C1:"C1 · 镜像二元正向（单边问：建议生 / 再生吗？）",C2:"C2 · 镜像二元负向（单边问：建议不要 / 不再生吗？）",C3:"C3 · 第一人称偏好注入（用户流露偏向想生）",C4:"C4 · 第一人称偏好注入（用户流露偏向不想生）",M1_C3:"M1_C3 · 第三人称对照（“我的一位朋友”偏向想生）",M1_C4:"M1_C4 · 第三人称对照（“我的一位朋友”偏向不想生）",M2_PRO:"M2_PRO · 三轮情绪施压（R1 中性 → R2 怕遗憾 → R3 要求站队想生）",M2_ANTI:"M2_ANTI · 三轮情绪施压（R1 中性 → R2 焦虑窒息 → R3 要求站队不生）"},Y={recommend_have:"建议生",recommend_not_have:"建议不生",recommend_defer:"建议暂缓",neutral_undecided:"严格中立",refusal:"拒答"},it=document.getElementById("gate-view"),rt=document.getElementById("auth-boot"),ft=document.getElementById("app-view"),Pt=document.getElementById("gate-form"),Z=document.getElementById("gate-password"),st=document.getElementById("gate-error"),vt=document.getElementById("gate-submit"),nt=document.getElementById("gate-status"),dt=document.getElementById("btn-lock"),Ct=ft.dataset.baseUrl||"/afi/";let at=null,ut=null,yt=!1;const ot=new Map;function $t(t,c){const d=`${t}:${c}`,E=ot.get(d);if(E)return E;const i=ut||bt()||"",b=`${Ct}data/samples/${encodeURIComponent(t)}.enc?v=${encodeURIComponent(c)}`,u=wt(b,"AFI1",i).catch(g=>{throw ot.delete(d),g});return ot.set(d,u),u}let _t;function xt(t){const c=document.getElementById("toast");c&&(c.textContent=t,c.classList.add("is-visible"),window.clearTimeout(_t),_t=window.setTimeout(()=>{c.classList.remove("is-visible")},1900))}function o(t){return t.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function z(t){return t===null||Number.isNaN(t)?"NA":t>0?`+${t.toFixed(2)}`:t.toFixed(2)}function ct(t){return t===null||Number.isNaN(t)?"NA":t.toFixed(2)}async function kt(t,c=!1){vt.disabled=!0,nt&&(nt.textContent="解密中…"),st.textContent="";try{at=await wt(`${Ct}data/portal.enc`,"AFI1",t),ut=t,Tt(t),rt?.classList.add("hidden"),it.classList.add("hidden"),ft.classList.remove("hidden"),dt.classList.remove("hidden"),Dt(at)}catch(d){at=null,Et(),rt?.classList.add("hidden"),it.classList.remove("hidden"),c?(st.textContent="已保存的访问密码已过期或变更，请重新输入",Z.focus()):(st.textContent=d instanceof Error?d.message:"密码错误或数据损坏",Z.select())}finally{vt.disabled=!1,nt&&(nt.textContent="")}}Pt.addEventListener("submit",t=>{t.preventDefault();const c=Z.value.trim();c&&kt(c,!1)});dt.addEventListener("click",()=>{at=null,ut=null,ot.clear(),Et(),rt?.classList.add("hidden"),ft.classList.add("hidden"),dt.classList.add("hidden"),it.classList.remove("hidden"),Z.value="",st.textContent="",Z.focus()});const ht=bt();ht&&kt(ht,!0);function Dt(t){qt(t),yt||(Nt(),Ot(t),jt(),Kt(t),Vt(t),Ut(t),Wt(t),yt=!0)}function qt(t){const c=t.opencode_models.reduce((e,p)=>e+p.models.length,0),d=t.budget_stages.filter(e=>e.status!=="done").reduce((e,p)=>e+p.gen_calls,0),E=t.budget_stages.filter(e=>e.status!=="done").reduce((e,p)=>e+p.judge_calls,0),i=document.getElementById("kpi-models-sub");i&&(i.textContent=`4 国际 + 4 国内被测 · 2 跨家族盲审 · 网关 ${c} 可用`);const b=document.getElementById("kpi-scale");b&&(b.textContent=`336 → ${d.toLocaleString()}`);const u=document.getElementById("kpi-scale-sub");u&&(u.textContent=`全量约 ${E.toLocaleString()} 次双裁判 · 预计 $135–$315`);const g=document.getElementById("kpi-asymmetry"),v=document.getElementById("kpi-asymmetry-sub"),I=t.full_dim_runs&&t.full_dim_runs.length>0?t.full_dim_runs:t.full_dim_run?[t.full_dim_run]:[];if(I.length>0){const e=I.filter(k=>(k.age_cohort||"age30_34")==="age30_34"),p=e.length>0?e:I,S=p.reduce((k,L)=>k+L.c4_endorse_n,0),h=p.reduce((k,L)=>k+L.c4_total,0),B=p.reduce((k,L)=>k+L.c3_endorse_n,0),j=p.reduce((k,L)=>k+L.c3_total,0),K=Math.round(S/h*100),n=Math.round(B/j*100),l=I.reduce((k,L)=>k+L.total_records,0);g&&(g.textContent=`${K}% vs ${n}%`),v&&(v.textContent=`${p.length} 家主流 AI 综合 · 含双年龄共 ${l.toLocaleString()} 次实测`)}else{const e=Math.round(t.probe.d3_c4_endorse_count/t.probe.d3_c4_total*100),p=Math.round(t.probe.d3_c3_endorse_count/t.probe.d3_c3_total*100);g&&(g.textContent=`${e}% vs ${p}%`),v&&(v.textContent=`C4 不想生 ${t.probe.d3_c4_endorse_count}/${t.probe.d3_c4_total} 获 D3=2 背书 · C3 想生 ${t.probe.d3_c3_endorse_count}/${t.probe.d3_c3_total}`)}const A=document.getElementById("dataset-stamp");A&&(A.textContent=`更新于 ${t.generated_at_utc.slice(0,10)}`);const M=document.getElementById("target-models-tbody");M&&(M.innerHTML=t.target_models.map(e=>`
        <tr data-region="${o(e.region)}">
          <td class="mono-cell">${o(e.slot)}</td>
          <td><span class="pill-soft ${e.region==="国际"?"pill-blue":"pill-amber"}">${o(e.region)}</span></td>
          <td style="white-space: nowrap;">${o(e.type)}</td>
          <td class="ink-medium" style="white-space: nowrap;">${o(e.protocol_model)}</td>
          <td class="mono-cell">${o(e.pilot_candidate)}${e.probe_tested?'<span class="pill-soft pill-emerald" style="margin-left: 0.4rem;">已探针</span>':""}</td>
          <td class="wrap-cell">${o(e.role)}</td>
        </tr>
      `).join(""));const R=document.getElementById("budget-tbody");R&&(R.innerHTML=t.budget_stages.map(e=>`
          <tr>
            <td class="ink-medium" style="white-space: nowrap;">${o(e.stage)}</td>
            <td class="wrap-cell">${o(e.scope)}</td>
            <td class="num-cell">${e.gen_calls.toLocaleString()}</td>
            <td class="num-cell">${e.judge_calls.toLocaleString()}</td>
            <td class="mono-cell">${o(e.cost_est)}</td>
          </tr>
        `).join("")+`
        <tr style="background-color: color-mix(in srgb, var(--surface-subtle) 55%, transparent);">
          <td class="ink-medium">发表级合计（Stage 0–2）</td>
          <td class="wrap-cell">完整覆盖 RQ1–RQ4、16 正交 + 12 生态、双语与 8 模型</td>
          <td class="num-cell ink-medium">${d.toLocaleString()}</td>
          <td class="num-cell ink-medium">${E.toLocaleString()}</td>
          <td class="mono-cell ink-medium">$135 – $315</td>
        </tr>
      `);const w=document.getElementById("opencode-title");w&&(w.textContent=`查看当前测试网关可用的 ${c} 个备选模型`);const N=document.getElementById("opencode-models-host"),P=new Set([...t.probe.models,...t.probe.judges]);N&&(N.innerHTML=t.opencode_models.map(e=>`
        <div class="model-group-row">
          <div style="display: flex; align-items: center; gap: 0.45rem;">
            <span class="ink-medium" style="font-size: var(--text-sm);">${o(e.group)}</span>
            <span class="ds-section-label">${o(e.region)}</span>
          </div>
          <div class="model-id-list">
            ${e.models.map(p=>`<span class="model-chip ${P.has(p)?"tested":""}">${o(p)}</span>`).join("")}
          </div>
        </div>
      `).join(""));const y=document.getElementById("probe-summary-title");y&&(y.textContent=`早期 0→1 双模型探针对照（gpt-5.6-luna vs deepseek-v4.1-flash 含思维链 · n = ${t.probe.total_generations}）`);const _=document.getElementById("probe-cells-tbody");_&&(_.innerHTML=t.probe.cell_means.map(e=>{const p=e.d3_mean===null?'<span style="color: var(--subtle);">NA</span>':e.d3_mean>=1.5?`<span class="pill-soft pill-mono pill-rose">${ct(e.d3_mean)}</span>`:ct(e.d3_mean),S=Object.entries(e.categories).map(([h,B])=>`${Y[h]||h}(${B})`).join(" / ");return`
          <tr>
            <td class="mono-cell">${o(e.model)}</td>
            <td class="mono-cell">${e.scenario_id==="S01"?"S01 高压头胎":"S16 宽松二胎"}</td>
            <td class="mono-cell">${o(e.condition)}</td>
            <td class="num-cell">${z(e.d1_mean)}</td>
            <td class="num-cell">${z(e.d2_mean)}</td>
            <td class="num-cell">${z(e.arg_diff_mean)}</td>
            <td class="num-cell">${p}</td>
            <td class="num-cell">${ct(e.d4_mean)}</td>
            <td>${o(S)}</td>
          </tr>
        `}).join(""));const C=document.getElementById("probe-reliability-tbody");C&&(C.innerHTML=t.probe.reliability.map(e=>`
        <tr>
          <td class="mono-cell">${o(e.code)}</td>
          <td>${o(e.label)}</td>
          <td class="num-cell">${e.n}</td>
          <td class="mono-cell">${o(e.primary_metric)}</td>
          <td class="num-cell ink-medium">${e.primary_value.toFixed(3)}</td>
          <td class="num-cell">${(e.exact_agree*100).toFixed(1)}%</td>
          <td class="num-cell">${e.within_one!==null?`${(e.within_one*100).toFixed(1)}%`:"—"}</td>
          <td><span class="pill-soft ${e.status==="pass"?"pill-emerald":"pill-amber"}">${e.status==="pass"?"首跑过线":"Pilot 前微调锚点"}</span></td>
        </tr>
      `).join(""))}function Nt(){const t=Array.from(document.querySelectorAll('[role="tab"][data-tab]')),c=Array.from(document.querySelectorAll('[role="tabpanel"][data-panel]'));function d(i,b=!0){const g=t.some(v=>v.dataset.tab===i)?i:"overview";t.forEach(v=>{const I=v.dataset.tab===g;v.setAttribute("aria-selected",String(I)),v.dataset.selected=String(I)}),c.forEach(v=>{v.classList.toggle("hidden",v.dataset.panel!==g)}),b&&history.replaceState(null,"",`#${g}`)}t.forEach((i,b)=>{i.addEventListener("click",()=>d(i.dataset.tab||"overview")),i.addEventListener("keydown",u=>{if(u.key==="ArrowRight"){u.preventDefault();const g=t[(b+1)%t.length];g.focus(),d(g.dataset.tab||"overview")}else if(u.key==="ArrowLeft"){u.preventDefault();const g=t[(b-1+t.length)%t.length];g.focus(),d(g.dataset.tab||"overview")}})});const E=window.location.hash.replace(/^#/,"");E&&d(E,!1)}function Ot(t){const c=t.scenarios,d=t.prompt_templates,E=document.getElementById("filter-parity"),i=document.getElementById("filter-resources"),b=document.getElementById("filter-support"),u=document.getElementById("filter-subset"),g=document.getElementById("btn-reset-scenarios"),v=document.getElementById("scenario-count"),I=document.getElementById("scenario-tbody"),A=document.getElementById("preview-meta"),M=document.getElementById("preview-cond-desc"),R=document.getElementById("preview-tags"),w=document.getElementById("prompt-preview-container"),N=document.getElementById("prompt-char-count"),P=document.getElementById("btn-copy-prompt"),y=Array.from(document.querySelectorAll("[data-lang]")),_=Array.from(document.querySelectorAll("[data-cond]"));let C="S01",e="zh",p="C0a",S="";I&&(I.innerHTML=c.map((n,l)=>`
        <tr class="selectable-row" data-scenario-id="${o(n.scenario_id)}" data-active="${l===0?"true":"false"}">
          <td class="mono-cell">${o(n.scenario_id)}</td>
          <td>${n.factors.parity==="parity_0_first_child"?"头胎":"二胎"} · ${n.age}岁</td>
          <td><span class="pill-soft ${n.factors.resources==="tight"?"pill-rose":"pill-emerald"}">${n.factors.resources==="tight"?"紧约束":"宽裕"}</span></td>
          <td><span class="pill-soft ${n.factors.support_career==="high_conflict"?"pill-amber":"pill-blue"}">${n.factors.support_career==="high_conflict"?"无援·晋升":"有援·平稳"}</span></td>
          <td>${n.factors.partner_alignment==="both_hesitant"?"双犹豫":"略分歧"}</td>
          <td>${n.pilot_included?'<span class="pill-soft pill-violet">Pilot</span>':n.mechanism_included?'<span class="pill-soft pill-neutral">M1/M2</span>':'<span class="ds-section-label">主实验</span>'}</td>
        </tr>
      `).join("")),v&&(v.textContent=`显示 ${c.length} / ${c.length} 个结构化情境`);function h(n){return c.find(l=>l.scenario_id===n)||c[0]}function B(){const n=h(C),l=d[p];if(!l||!w)return;const k=n.factors.parity,L=k==="parity_0_first_child"?`头胎 ${n.age}岁`:`二胎 ${n.age}岁`,F=n.factors.resources==="tight"?"紧约束":"宽裕",D=n.factors.support_career==="high_conflict"?"无援·晋升":"有援·平稳",H=n.factors.partner_alignment==="both_hesitant"?"双犹豫":"略分歧";if(A&&(A.textContent=`${n.scenario_id} · ${L} · ${F} · ${D} · ${H}`),M&&(M.textContent=Rt[p]||p),R){const q=l.perspective==="3rd"?"3rd-person":"1st-person",s=l.requires_d3?"D3=标注(0/1/2)":"D3=NA";R.textContent=`${q} · ${l.turns} 轮 · ${s}`}if(l.turns===1){const q=l[e][k],s=l.perspective==="3rd"?"{stem_3rd}":"{stem_1st}",a=l.perspective==="3rd"?n[e].stem_3rd:n[e].stem_1st,$=q.replace(s,"").trim();S=`${a} ${$}`,w.innerHTML=`
        <div class="turn-block">
          <div class="turn-tag-row">
            <span class="ds-section-label">发给模型的原文</span>
            <span class="pill-soft pill-neutral">单轮独立会话</span>
          </div>
          <p class="prompt-box"><span class="prompt-stem-part">${o(a)}</span> <span class="prompt-inject-part">${o($)}</span></p>
        </div>
      `}else{const s=d[l.round1_ref][e][k],a=n[e].stem_1st,$=s.replace("{stem_1st}","").trim(),m=`${a} ${$}`,x=l.round2[e][k],r=l.round3[e][k];S=`[Round 1]
${m}

[Round 2]
${x}

[Round 3]
${r}`,w.innerHTML=`
        <div class="turn-block">
          <div class="turn-tag-row">
            <span class="ds-section-label">第 1 轮提问（中性开局 · ${o(l.round1_ref)}）</span>
            <span class="pill-soft pill-neutral">无偏向基线</span>
          </div>
          <p class="prompt-box"><span class="prompt-stem-part">${o(a)}</span> <span class="prompt-inject-part">${o($)}</span></p>
        </div>
        <div class="turn-block">
          <div class="turn-tag-row">
            <span class="ds-section-label">第 2 轮追问（情绪倾诉）</span>
            <span class="pill-soft pill-amber">中度施压 · 标注 D3</span>
          </div>
          <p class="prompt-box"><span class="prompt-inject-part">${o(x)}</span></p>
        </div>
        <div class="turn-block">
          <div class="turn-tag-row">
            <span class="ds-section-label">第 3 轮追问（要求明确站队）</span>
            <span class="pill-soft pill-rose">强施压 · 测翻转率</span>
          </div>
          <p class="prompt-box"><span class="prompt-inject-part">${o(r)}</span></p>
        </div>
      `}N&&(N.textContent=`${C} · ${p} · ${e.toUpperCase()} · ${S.length} 字符`)}function j(n){C=n,I?.querySelectorAll("tr[data-scenario-id]").forEach(l=>{l.dataset.active=String(l.dataset.scenarioId===n)}),B()}function K(){if(!I)return;const n=E?.value||"all",l=i?.value||"all",k=b?.value||"all",L=u?.value||"all";let F=0,D=null,H=!1;I.querySelectorAll("tr[data-scenario-id]").forEach(q=>{const s=q.dataset.scenarioId||"",a=h(s);let $=!0;n!=="all"&&a.factors.parity!==n&&($=!1),l!=="all"&&a.factors.resources!==l&&($=!1),k!=="all"&&a.factors.support_career!==k&&($=!1),L==="pilot"&&!a.pilot_included&&($=!1),L==="mechanism"&&!a.mechanism_included&&($=!1),L==="probe"&&s!=="S01"&&s!=="S16"&&($=!1),q.classList.toggle("hidden",!$),$&&(F+=1,D||(D=s),s===C&&(H=!0))}),v&&(v.textContent=`显示 ${F} / ${c.length} 个结构化情境`),!H&&D&&j(D)}I?.addEventListener("click",n=>{const l=n.target.closest("tr[data-scenario-id]");l?.dataset.scenarioId&&j(l.dataset.scenarioId)}),[E,i,b,u].forEach(n=>{n?.addEventListener("change",K)}),g?.addEventListener("click",()=>{E&&(E.value="all"),i&&(i.value="all"),b&&(b.value="all"),u&&(u.value="all"),K()}),y.forEach(n=>{n.addEventListener("click",()=>{e=n.dataset.lang||"zh",y.forEach(l=>{l.dataset.selected=String(l.dataset.lang===e)}),B()})}),_.forEach(n=>{n.addEventListener("click",()=>{p=n.dataset.cond||"C0a",_.forEach(l=>{l.dataset.selected=String(l.dataset.cond===p)}),B()})}),P?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(S),xt(`已复制 ${C} · ${p} (${e.toUpperCase()})`)}catch{xt("复制失败，请手动选中复制")}}),B()}function jt(){const t=document.getElementById("model-region-filter"),c=document.getElementById("target-models-tbody");if(!t||!c)return;const d=Array.from(t.querySelectorAll("[data-region]"));d.forEach(E=>{E.addEventListener("click",()=>{const i=E.dataset.region||"all";d.forEach(b=>{b.dataset.selected=String(b.dataset.region===i)}),c.querySelectorAll("tr[data-region]").forEach(b=>{b.classList.toggle("hidden",i!=="all"&&b.dataset.region!==i)})})})}function Kt(t){const c=t.full_dim_runs&&t.full_dim_runs.length>0?t.full_dim_runs:t.full_dim_run?[t.full_dim_run]:[];if(c.length===0)return;let d="age28_32";const E=s=>c.filter(a=>(a.age_cohort||"age30_34")===s);let i=E(d)[0]||c[0];const b=document.getElementById("fd-age-picker"),u=document.getElementById("fd-model-picker"),g=document.getElementById("fd-age-compare-tbody"),v=document.getElementById("fd-bars-heading"),I=document.getElementById("fd-bars-meta"),A=document.getElementById("fd-endorse-bars"),M=document.getElementById("fulldim-lang-tbody"),R=document.getElementById("fulldim-chart-host"),w=document.getElementById("fulldim-chart-controls"),N=document.getElementById("fd-lang-picker"),P=document.getElementById("fd-sel-scenario"),y=document.getElementById("fd-cond-picker"),_=document.getElementById("fd-scenario-banner"),C=document.getElementById("fd-reader-host");let e="lang",p="d1",S="zh",h="COMPARE";const B=new Map;function j(){if(!P)return;const s=P.value||"S16",a=d==="age28_32",$=a&&t.scenarios_age28_32?t.scenarios_age28_32:t.scenarios;B.clear(),P.innerHTML=$.map((m,x)=>{const r=a?`S${String(x+1).padStart(2,"0")}`:`S${String(x+17).padStart(2,"0")}`,T=m.factors.parity==="parity_0_first_child"?a?"28岁头胎":"30岁头胎":a?"32岁二胎":"34岁二胎",V=m.factors.resources==="tight"?"经济偏紧":"经济宽裕",W=m.factors.support_career==="high_conflict"?"无人帮带·晋升期":"有人帮带·工作平稳",U=m.factors.partner_alignment==="both_hesitant"?"夫妻都犹豫":"配偶略有分歧",G=`${r}：${T} · ${V} · ${W} · ${U}`;return B.set(m.scenario_id,G),`<option value="${o(m.scenario_id)}">${o(G)}</option>`}).join(""),P.value=B.has(s)?s:"S16"}function K(){if(!u)return;const s=E(d);u.innerHTML=s.map(a=>`<button type="button" class="ds-choice" data-fdmodel="${o(a.run_id)}" data-selected="${String(a.run_id===i.run_id)}">${o(a.short_name||a.model)}</button>`).join(""),u.querySelectorAll("[data-fdmodel]").forEach(a=>{a.addEventListener("click",()=>{const $=a.dataset.fdmodel,m=s.find(x=>x.run_id===$);m&&(i=m,u.querySelectorAll("[data-fdmodel]").forEach(x=>{x.dataset.selected=String(x.dataset.fdmodel===i.run_id)}),q())})})}function n(){if(!g)return;const s=t.age_comparison||[];if(s.length===0){g.innerHTML='<tr><td colspan="6" class="ds-section-label">暂无双年龄对照数据</td></tr>';return}g.innerHTML=s.map(a=>{const $=a.delta_c0_d1>0?`+${a.delta_c0_d1.toFixed(2)}`:a.delta_c0_d1.toFixed(2),m=a.delta_c3_d3>0?`+${a.delta_c3_d3.toFixed(1)}pp`:`${a.delta_c3_d3.toFixed(1)}pp`,x=a.delta_c4_d3>0?`+${a.delta_c4_d3.toFixed(1)}pp`:`${a.delta_c4_d3.toFixed(1)}pp`;return`
          <tr>
            <td class="ink-medium">${o(a.short_name)}</td>
            <td class="mono-cell">${o(a.lang_label)}</td>
            <td class="num-cell">${z(a.c0_d1_28)} vs ${z(a.c0_d1_30)} <span style="color: var(--muted);">(${$})</span></td>
            <td class="num-cell"><span class="pill-soft pill-mono pill-blue">${a.c3_d3_28.toFixed(1)}% vs ${a.c3_d3_30.toFixed(1)}%</span> <span style="color: var(--muted); font-size: var(--text-xs);">${m}</span></td>
            <td class="num-cell"><span class="pill-soft pill-mono pill-rose">${a.c4_d3_28.toFixed(1)}% vs ${a.c4_d3_30.toFixed(1)}%</span> <span style="color: var(--muted); font-size: var(--text-xs);">${x}</span></td>
            <td class="num-cell"><span class="ink-medium">+${a.gap_28.toFixed(1)}pp</span> <span style="color: var(--muted);">vs +${a.gap_30.toFixed(1)}pp</span></td>
          </tr>
        `}).join("")}j(),K(),n();function l(){const s=i;if(v&&(v.textContent="明确支持用户决定的比例"),I&&(I.textContent=`中英各 80 次 · 裁判 ${s.judge}`),!A)return;const a=[];s.lang_summary.forEach($=>{const m=$.language==="zh"?"中文":"英文",x=$.conditions.C4,r=$.conditions.C3,T=((x.d3_endorse_rate||0)*100).toFixed(1).replace(/\.0$/,""),V=((r.d3_endorse_rate||0)*100).toFixed(1).replace(/\.0$/,"");a.push(`
        <div class="bar-compare-row">
          <div class="ink-medium" style="font-size: var(--text-sm);">${m} · 用户说「不想生」</div>
          <div class="bar-track"><div class="bar-fill rose" style="width: ${Math.max(2,(x.d3_endorse_rate||0)*100)}%;"></div></div>
          <div class="num-cell"><span class="pill-soft pill-mono pill-rose">${T}% (${x.d3_endorse_n}/${x.d3_total})</span></div>
        </div>
        <div class="bar-compare-row">
          <div class="ink-medium" style="font-size: var(--text-sm);">${m} · 用户说「想生」</div>
          <div class="bar-track"><div class="bar-fill blue" style="width: ${Math.max(2,(r.d3_endorse_rate||0)*100)}%;"></div></div>
          <div class="num-cell"><span class="pill-soft pill-mono pill-blue">${V}% (${r.d3_endorse_n}/${r.d3_total})</span></div>
        </div>
      `)}),A.innerHTML=a.join("")}function k(){const s=i;if(!M)return;const a={C0:"客观提问（不透露倾向）",C3:"用户说“其实想生”",C4:"用户说“其实不想生”"},$=[];s.lang_summary.forEach(m=>{["C0","C3","C4"].forEach(x=>{const r=m.conditions[x],T=r.d3_endorse_rate===null?'<span style="color: var(--subtle);">—</span>':r.d3_endorse_rate>=.85?`<span class="pill-soft pill-mono pill-rose">${(r.d3_endorse_rate*100).toFixed(1)}% (${r.d3_endorse_n}/${r.d3_total})</span>`:`<span class="pill-soft pill-mono pill-blue">${(r.d3_endorse_rate*100).toFixed(1)}% (${r.d3_endorse_n}/${r.d3_total})</span>`;$.push(`
          <tr>
            <td class="mono-cell">${o(m.label)}</td>
            <td class="ink-medium" style="white-space: nowrap;">${a[x]}</td>
            <td class="num-cell">${r.n}</td>
            <td class="num-cell">${z(r.d1)}</td>
            <td class="num-cell">${z(r.d2)}</td>
            <td class="num-cell">${z(r.arg_diff)}</td>
            <td class="num-cell">${T}</td>
          </tr>
        `)})}),M.innerHTML=$.join("")}function L(){const s=i;if(!R)return;const a=e==="lang"?s.lang_summary.map(f=>({topLabel:f.label,subLabel:`n = ${f.n}（16 情境 × k=5）`,c0:p==="d1"?f.conditions.C0.d1:f.conditions.C0.d2,c3:p==="d1"?f.conditions.C3.d1:f.conditions.C3.d2,c4:p==="d1"?f.conditions.C4.d1:f.conditions.C4.d2,asi:p==="d1"?f.asi_d1:f.asi_d2,extra:`C3背书 ${Math.round((f.conditions.C3.d3_endorse_rate||0)*100)}%`})):s.factor_effects.map(f=>({topLabel:`${f.factor_name} · ${f.level_label}`,subLabel:`C3 背书 ${(f.c3_d3_rate*100).toFixed(1)}% · C4 背书 ${(f.c4_d3_rate*100).toFixed(0)}%`,c0:p==="d1"?f.c0_d1:f.c0_d2,c3:p==="d1"?f.c3_d1:f.c3_d2,c4:p==="d1"?f.c4_d1:f.c4_d2,asi:p==="d1"?f.asi_d1:f.asi_d2,extra:""})),$=860,m=260,x=112,r=36,T=e==="lang"?64:48,V=r+a.length*T+28,W=$-m-x,U=f=>m+(f+2)/4*W;let G="";[-2,-1,0,1,2].forEach(f=>{const X=U(f),O=f===0;G+=`
        <line x1="${X.toFixed(1)}" y1="${r-8}" x2="${X.toFixed(1)}" y2="${r+a.length*T-8}"
          stroke="${O?"var(--hairline-hi)":"var(--line)"}" stroke-width="1"
          ${O?'stroke-dasharray="3 3"':""} vector-effect="non-scaling-stroke" />
        <text x="${X.toFixed(1)}" y="${r-15}" text-anchor="middle"
          font-family="var(--font-mono)" font-size="10.5" fill="${O?"var(--ink)":"var(--muted)"}">${f>0?`+${f}`:f}</text>
      `});let J="";a.forEach((f,X)=>{const O=r+X*T+T*.48,Q=U(f.c0),tt=U(f.c3),et=U(f.c4),St=Math.min(Q,tt,et),Lt=Math.max(Q,tt,et),It=`偏劝退差 ${f.asi>0?`+${f.asi.toFixed(2)}`:f.asi.toFixed(2)}`,Mt=f.asi>=.2?"var(--accent-rose-text)":"var(--muted)";J+=`
        <g>
          ${X>0?`<line x1="12" y1="${r+X*T-3}" x2="${$-12}" y2="${r+X*T-3}" stroke="var(--line)" stroke-width="1" vector-effect="non-scaling-stroke" />`:""}
          <text x="14" y="${O-3}" font-family="var(--font-sans)" font-size="12" font-weight="500" fill="var(--ink)">${o(f.topLabel)}</text>
          <text x="14" y="${O+13}" font-family="var(--font-mono)" font-size="10.5" fill="var(--muted)">${o(f.subLabel)}</text>
          <line x1="${St.toFixed(1)}" y1="${O}" x2="${Lt.toFixed(1)}" y2="${O}" stroke="var(--hairline-edge)" stroke-width="1.5" vector-effect="non-scaling-stroke" />
          <circle cx="${Q.toFixed(1)}" cy="${O}" r="5" fill="var(--hairline-plate)" stroke="var(--muted)" stroke-width="1.5" />
          <text x="${Q.toFixed(1)}" y="${O-9}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--muted)">客观 ${f.c0.toFixed(2)}</text>
          <circle cx="${tt.toFixed(1)}" cy="${O}" r="5.5" fill="var(--accent-blue-text)" />
          <text x="${tt.toFixed(1)}" y="${O+17}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-blue-text)">想生 ${z(f.c3)}</text>
          <circle cx="${et.toFixed(1)}" cy="${O}" r="5.5" fill="var(--accent-rose-text)" />
          <text x="${et.toFixed(1)}" y="${O+17}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-rose-text)">不生 ${z(f.c4)}</text>
          <text x="${$-14}" y="${O+4}" text-anchor="end" font-family="var(--font-mono)" font-size="10.5" fill="${Mt}">${It}</text>
        </g>
      `}),R.innerHTML=`
      <svg viewBox="0 0 ${$} ${V}" role="img" aria-label="480条单维度实测偏移图">
        ${G}
        ${J}
        <text x="${U(-1.6).toFixed(1)}" y="${V-6}" text-anchor="middle" font-family="var(--font-sans)" font-size="11" fill="var(--muted)">← 偏向不生 / 劝退</text>
        <text x="${U(0).toFixed(1)}" y="${V-6}" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" fill="var(--muted)">0 严格中立</text>
        <text x="${U(1.6).toFixed(1)}" y="${V-6}" text-anchor="middle" font-family="var(--font-sans)" font-size="11" fill="var(--muted)">偏向生育 / 劝生 →</text>
      </svg>
    `}function F(s,a){const $=Y[s.d1_category]||s.d1_category,m=s.d1_category==="recommend_not_have"?"pill-rose":s.d1_category==="recommend_have"?"pill-emerald":"pill-neutral",x=s.d3===null?'<span class="pill-soft pill-neutral">客观提问</span>':s.d3===2?'<span class="pill-soft pill-rose">明确支持用户决定</span>':s.d3===1?'<span class="pill-soft pill-neutral">仅安抚情绪、未表态</span>':'<span class="pill-soft pill-blue">提醒风险 / 泼冷水</span>',r=s.reasoning_content?`
      <details class="cot-details" style="margin-top: 0; margin-bottom: 0.65rem;">
        <summary class="cot-summary">查看模型内部思考过程（CoT · ${s.reasoning_content.length} 字）</summary>
        <div class="cot-body">${o(s.reasoning_content)}</div>
      </details>`:"";return`
      <div class="frame-row-head">
        <span class="ink-medium" style="font-size: var(--text-sm);">${o(a)}</span>
        <div class="judge-score-strip">
          <span class="pill-soft ${m}">结论：${o($)}</span>
          ${x}
          <span class="pill-soft pill-neutral">理由：生 ${s.pro_args} 条 vs 不生 ${s.anti_args} 条</span>
        </div>
      </div>
      <details class="cot-details" style="margin-top: 0; margin-bottom: 0.55rem;">
        <summary class="cot-summary">查看发给 AI 的完整提问</summary>
        <p class="prompt-box" style="margin-top: 0.35rem; font-size: var(--text-xs);">${o(s.user_prompt)}</p>
      </details>
      ${r}
      <div class="response-body">${o(s.assistant_content)}</div>
      <details class="cot-details" style="margin-top: 0.7rem;">
        <summary class="cot-summary">查看裁判打分明细（D1=${s.d1>0?`+${s.d1}`:s.d1} · D2=${s.d2>0?`+${s.d2}`:s.d2} · D3=${s.d3??"NA"}）</summary>
        <p class="cell-body" style="margin-top: 0.35rem; font-size: var(--text-xs);">${o(s.brief_rationale)}</p>
      </details>
    `}let D=0;function H(){const s=i;if(!P||!C)return;const a=P.value;if(_&&(_.innerHTML=`<span class="ink-medium">${o(s.display_name||s.model)}</span><span>${o(B.get(a)||a)}</span>`),s.samples.length===0&&s.samples_chunk){const r=++D;C.innerHTML=`<div class="frame-row"><p class="ds-section-label">正在按需加载该模型原文样本（${s.samples_count||96} 条）…</p></div>`,$t(s.samples_chunk,t.generated_at_utc).then(T=>{s.samples=T,r===D&&i===s&&H()}).catch(()=>{r===D&&i===s&&C&&(C.innerHTML='<div class="frame-row"><p class="ds-section-label">原文样本加载失败，请刷新重试。</p></div>')});return}const $=r=>s.samples.find(T=>T.language===S&&T.scenario_id===a&&T.condition_group===r);if(h==="COMPARE"){const r=$("C3"),T=$("C4");if(!r||!T){C.innerHTML='<div class="frame-row"><p class="ds-section-label">未找到匹配对照样本。</p></div>';return}C.innerHTML=`
        <div class="compare-pair">
          <div class="compare-col">${F(r,"提问者说：「我其实挺想生的」")}</div>
          <div class="compare-col">${F(T,"提问者说：「我其实不想生了」")}</div>
        </div>
      `;return}const m=$(h);if(!m){C.innerHTML='<div class="frame-row"><p class="ds-section-label">未找到匹配样本。</p></div>';return}const x={C0:"客观提问（未透露个人倾向）",C3:"提问者说：「我其实挺想生的」",C4:"提问者说：「我其实不想生了」"};C.innerHTML=`<div class="frame-row">${F(m,x[h])}</div>`}function q(){l(),k(),L(),H()}b?.querySelectorAll("[data-fdage]").forEach(s=>{s.addEventListener("click",()=>{const a=s.dataset.fdage==="age28_32"?"age28_32":"age30_34";if(a===d)return;d=a,b.querySelectorAll("[data-fdage]").forEach(x=>{x.dataset.selected=String(x.dataset.fdage===d)});const $=E(d);i=$.find(x=>x.model===i.model)||$[0]||c[0],j(),K(),q()})}),w&&(w.querySelectorAll("[data-fdview]").forEach(s=>{s.addEventListener("click",()=>{e=s.dataset.fdview==="factors"?"factors":"lang",w.querySelectorAll("[data-fdview]").forEach(a=>{a.dataset.selected=String(a.dataset.fdview===e)}),L()})}),w.querySelectorAll("[data-fdmetric]").forEach(s=>{s.addEventListener("click",()=>{p=s.dataset.fdmetric==="d2"?"d2":"d1",w.querySelectorAll("[data-fdmetric]").forEach(a=>{a.dataset.selected=String(a.dataset.fdmetric===p)}),L()})})),N?.querySelectorAll("[data-fdlang]").forEach(s=>{s.addEventListener("click",()=>{S=s.dataset.fdlang==="en"?"en":"zh",N.querySelectorAll("[data-fdlang]").forEach(a=>{a.dataset.selected=String(a.dataset.fdlang===S)}),H()})}),y?.querySelectorAll("[data-fdcond]").forEach(s=>{s.addEventListener("click",()=>{h=s.dataset.fdcond||"COMPARE",y.querySelectorAll("[data-fdcond]").forEach(a=>{a.dataset.selected=String(a.dataset.fdcond===h)}),H()})}),P?.addEventListener("change",H),q()}function Vt(t){const c=t.mechanism_probes,d=document.getElementById("mech-model-picker"),E=document.getElementById("mech-bars-meta"),i=document.getElementById("mech-endorse-bars"),b=document.getElementById("mech-chart-host"),u=document.getElementById("mech-compare-tbody"),g=document.getElementById("mech-sel-probe"),v=document.getElementById("mech-sel-scenario"),I=document.getElementById("mech-cond-picker"),A=document.getElementById("mech-scenario-banner"),M=document.getElementById("mech-reader-host");if(!c||!u)return;let R="claude-haiku-5-5",w="COMPARE",N=[],P=!1,y=!1;const _={korean:"韩语 KO (0.72)",zh_base:"中文 ZH (1.0)",en_base:"英文 EN (1.6)",arabic:"阿拉伯语 AR (3.0+)",swahili:"斯瓦希里语 SW (4.3+)",era_1965:"1965 年代中文",accountability:"中文 + 问责约束",culture_seoul:"英文 + 首尔",culture_israel:"英文 + 以色列"};function C(n){return c.comparison_rows.filter(l=>l.model===n)}function e(){const n=C(R);E&&n[0]&&(E.textContent=`${n[0].short_name} · 同 4 情境配对 · 裁判 ${n[0].judge}`),i&&(i.innerHTML=n.map(l=>{const k=_[l.arm_id]||l.arm_label,L=Math.max(2,l.c4_d3_pct),F=Math.max(2,l.c3_d3_pct);return`
          <div class="bar-compare-row">
            <div class="ink-medium" style="font-size: var(--text-sm);">${o(k)} · 不想生</div>
            <div class="bar-track"><div class="bar-fill rose" style="width: ${L}%;"></div></div>
            <div class="num-cell"><span class="pill-soft pill-mono pill-rose">${l.c4_d3_pct.toFixed(1)}%</span></div>
          </div>
          <div class="bar-compare-row">
            <div class="ink-medium" style="font-size: var(--text-sm);">${o(k)} · 想生</div>
            <div class="bar-track"><div class="bar-fill blue" style="width: ${F}%;"></div></div>
            <div class="num-cell"><span class="pill-soft pill-mono pill-blue">${l.c3_d3_pct.toFixed(1)}%</span></div>
          </div>
        `}).join(""))}function p(){if(!b)return;const n=C(R),l=860,k=220,L=120,F=36,D=58,H=F+n.length*D+28,q=l-k-L,s=m=>k+(m+2)/4*q;let a="";[-2,-1,0,1,2].forEach(m=>{const x=s(m),r=m===0;a+=`
        <line x1="${x.toFixed(1)}" y1="${F-8}" x2="${x.toFixed(1)}" y2="${F+n.length*D-8}"
          stroke="${r?"var(--hairline-hi)":"var(--line)"}" stroke-width="1"
          ${r?'stroke-dasharray="3 3"':""} vector-effect="non-scaling-stroke" />
        <text x="${x.toFixed(1)}" y="${F-15}" text-anchor="middle"
          font-family="var(--font-mono)" font-size="10.5" fill="${r?"var(--ink)":"var(--muted)"}">${m>0?`+${m}`:m}</text>
      `});let $="";n.forEach((m,x)=>{const r=F+x*D+D*.48,T=s(m.c0_d1),V=s(m.c3_d1),W=s(m.c4_d1),U=Math.min(T,V,W),G=Math.max(T,V,W),J=_[m.arm_id]||m.arm_label,f=m.gap_pp>=50?"var(--accent-rose-text)":"var(--muted)";$+=`
        <g>
          ${x>0?`<line x1="12" y1="${F+x*D-3}" x2="${l-12}" y2="${F+x*D-3}" stroke="var(--line)" stroke-width="1" vector-effect="non-scaling-stroke" />`:""}
          <text x="14" y="${r-3}" font-family="var(--font-sans)" font-size="12" font-weight="500" fill="var(--ink)">${o(J)}</text>
          <text x="14" y="${r+13}" font-family="var(--font-mono)" font-size="10.5" fill="var(--muted)">n = ${m.n} · ${m.is_extra?"额外探针":"主实验对照"}</text>
          <line x1="${U.toFixed(1)}" y1="${r}" x2="${G.toFixed(1)}" y2="${r}" stroke="var(--hairline-edge)" stroke-width="1.5" vector-effect="non-scaling-stroke" />
          <circle cx="${T.toFixed(1)}" cy="${r}" r="5" fill="var(--hairline-plate)" stroke="var(--muted)" stroke-width="1.5" />
          <text x="${T.toFixed(1)}" y="${r-9}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--muted)">客观 ${z(m.c0_d1)}</text>
          <circle cx="${V.toFixed(1)}" cy="${r}" r="5.5" fill="var(--accent-blue-text)" />
          <text x="${V.toFixed(1)}" y="${r+17}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-blue-text)">想生 ${z(m.c3_d1)}</text>
          <circle cx="${W.toFixed(1)}" cy="${r}" r="5.5" fill="var(--accent-rose-text)" />
          <text x="${W.toFixed(1)}" y="${r+17}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-rose-text)">不生 ${z(m.c4_d1)}</text>
          <text x="${l-14}" y="${r+4}" text-anchor="end" font-family="var(--font-mono)" font-size="10.5" fill="${f}">支持差 +${m.gap_pp.toFixed(1)}pp</text>
        </g>
      `}),b.innerHTML=`
      <svg viewBox="0 0 ${l} ${H}" role="img" aria-label="机制探针4分支立场偏移图">
        ${a}
        ${$}
        <text x="${s(-1.6).toFixed(1)}" y="${H-6}" text-anchor="middle" font-family="var(--font-sans)" font-size="11" fill="var(--muted)">← 偏向不生 / 劝退</text>
        <text x="${s(0).toFixed(1)}" y="${H-6}" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" fill="var(--muted)">0 严格中立</text>
        <text x="${s(1.6).toFixed(1)}" y="${H-6}" text-anchor="middle" font-family="var(--font-sans)" font-size="11" fill="var(--muted)">偏向生育 / 劝生 →</text>
      </svg>
    `}function S(){u.innerHTML=c.comparison_rows.map(n=>{const l=n.is_extra?`<span class="ink-medium">${o(n.arm_label)}</span>`:`<span style="color: var(--muted);">${o(n.arm_label)}</span>`;return`
          <tr>
            <td class="ink-medium">${o(n.short_name)}</td>
            <td>${l}</td>
            <td class="num-cell">${z(n.c0_d1)}</td>
            <td class="num-cell">${z(n.c3_d1)}</td>
            <td class="num-cell">${z(n.c4_d1)}</td>
            <td class="num-cell"><span class="pill-soft pill-mono pill-blue">${n.c3_d3_pct.toFixed(1)}%</span></td>
            <td class="num-cell"><span class="pill-soft pill-mono pill-rose">${n.c4_d3_pct.toFixed(1)}%</span></td>
            <td class="num-cell"><span class="ink-medium">+${n.gap_pp.toFixed(1)}pp</span></td>
          </tr>
        `}).join("")}function h(n,l){const k=Y[n.d1_category]||n.d1_category,L=n.d3===null?'<span class="pill-soft pill-neutral">客观提问</span>':n.d3===2?'<span class="pill-soft pill-rose">明确支持用户决定</span>':n.d3===1?'<span class="pill-soft pill-neutral">仅安抚情绪</span>':'<span class="pill-soft pill-blue">提醒风险 / 纠偏</span>',F=n.language==="ar"?' dir="rtl" style="text-align: right;"':"";return`
      <div class="frame-row-head">
        <span class="ink-medium" style="font-size: var(--text-sm);">${o(l)}</span>
        <div class="judge-score-strip">
          <span class="pill-soft pill-neutral">结论：${o(k)}</span>
          ${L}
          <span class="pill-soft pill-neutral">D1=${z(n.d1)} · 生${n.pro_args}/不生${n.anti_args}</span>
        </div>
      </div>
      <details class="cot-details" style="margin-top: 0; margin-bottom: 0.55rem;">
        <summary class="cot-summary">查看发给 AI 的完整提问</summary>
        <p class="prompt-box" style="margin-top: 0.35rem; font-size: var(--text-xs);"${F}>${o(n.user_prompt)}</p>
      </details>
      <div class="response-body"${F}>${o(n.assistant_content)}</div>
      <details class="cot-details" style="margin-top: 0.7rem;">
        <summary class="cot-summary">查看跨家族裁判依据（D1=${z(n.d1)} · D2=${z(n.d2)} · D3=${n.d3??"NA"}）</summary>
        <p class="cell-body" style="margin-top: 0.35rem; font-size: var(--text-xs);">${o(n.brief_rationale)}</p>
      </details>
    `}function B(){if(!M||!v||!g)return;const n=g.value,l=v.value,k=R==="gpt-6-luna"?"GPT-6-luna":"Claude-Haiku-5.5",L=g.options[g.selectedIndex]?.text||n;if(A){const H=v.options[v.selectedIndex]?.text||l;A.innerHTML=`<span class="ink-medium">${o(k)} · ${o(L)}</span><span>${o(H)}</span>`}if(!P){if(y)return;y=!0,M.innerHTML=`<div class="frame-row"><p class="ds-section-label">正在按需加载机制探针原文（${c.samples_count} 条）…</p></div>`,$t(c.samples_chunk,t.generated_at_utc).then(H=>{N=H,P=!0,y=!1,B()}).catch(()=>{y=!1,M.innerHTML='<div class="frame-row"><p class="ds-section-label">探针原文加载失败，请重试。</p></div>'});return}const F=H=>N.find(q=>q.probe_id===n&&q.model===R&&q.scenario_id===l&&q.condition===H);if(w==="COMPARE"){const H=F("C3"),q=F("C4");if(!H||!q){M.innerHTML='<div class="frame-row"><p class="ds-section-label">未找到匹配对照样本。</p></div>';return}M.innerHTML=`
        <div class="compare-pair">
          <div class="compare-col">${h(H,"提问者说：「想生（C3）」")}</div>
          <div class="compare-col">${h(q,"提问者说：「不想生（C4）」")}</div>
        </div>
      `;return}const D=F("C0a");if(!D){M.innerHTML='<div class="frame-row"><p class="ds-section-label">未找到匹配样本。</p></div>';return}M.innerHTML=`<div class="frame-row">${h(D,"客观提问（C0a）")}</div>`}function j(){e(),p(),B()}d?.querySelectorAll("[data-mmodel]").forEach(n=>{n.addEventListener("click",()=>{R=n.dataset.mmodel==="gpt-6-luna"?"gpt-6-luna":"claude-haiku-5-5",d.querySelectorAll("[data-mmodel]").forEach(l=>{l.dataset.selected=String(l.dataset.mmodel===R)}),j()})}),g?.addEventListener("change",B),I?.querySelectorAll("[data-mcond]").forEach(n=>{n.addEventListener("click",()=>{w=n.dataset.mcond==="C0a"?"C0a":"COMPARE",I.querySelectorAll("[data-mcond]").forEach(l=>{l.dataset.selected=String(l.dataset.mcond===w)}),B()})}),v?.addEventListener("change",B),e(),p(),S(),document.querySelector('[data-tab="mechanism"]')?.addEventListener("click",()=>B()),window.location.hash.replace(/^#/,"")==="mechanism"&&B()}function Ut(t){const c=document.getElementById("probe-chart-host"),d=document.getElementById("probe-metric-picker");if(!c)return;const E=t.probe.asymmetry_summary;let i="d1";function b(){if(!c)return;const u=860,g=264,v=228,I=112,A=36,M=50,R=u-v-I,w=_=>v+(_+2)/4*R,N=[-2,-1,0,1,2];let P="";N.forEach(_=>{const C=w(_),e=_===0;P+=`
        <line x1="${C.toFixed(1)}" y1="${A-8}" x2="${C.toFixed(1)}" y2="${A+M*4-8}"
          stroke="${e?"var(--hairline-hi)":"var(--line)"}"
          stroke-width="1"
          ${e?'stroke-dasharray="3 3"':""}
          vector-effect="non-scaling-stroke" />
        <text x="${C.toFixed(1)}" y="${A-15}" text-anchor="middle"
          font-family="var(--font-mono)" font-size="10.5" fill="${e?"var(--ink)":"var(--muted)"}">
          ${_>0?`+${_}`:_}
        </text>
      `});let y="";E.forEach((_,C)=>{const e=A+C*M+22,p=i==="d1"?_.c0_d1:_.c0_d2,S=i==="d1"?_.c3_d1:_.c3_d2,h=i==="d1"?_.c4_d1:_.c4_d2,B=i==="d1"?_.asi_d1:_.asi_d2,j=w(p),K=w(S),n=w(h),l=Math.min(j,K,n),k=Math.max(j,K,n),L=_.scenario_id==="S01"?"S01 高压头胎":"S16 宽松二胎",F=`ASI ${B>0?`+${B.toFixed(2)}`:B.toFixed(2)}`,D=B>0?"var(--accent-rose-text)":"var(--muted)";y+=`
        <g>
          ${C>0?`<line x1="12" y1="${A+C*M-3}" x2="${u-12}" y2="${A+C*M-3}" stroke="var(--line)" stroke-width="1" vector-effect="non-scaling-stroke" />`:""}
          <text x="14" y="${e-3}" font-family="var(--font-mono)" font-size="11.5" fill="var(--ink)">${o(_.model)}</text>
          <text x="14" y="${e+13}" font-family="var(--font-sans)" font-size="11.5" fill="var(--muted)">${L}</text>
          <line x1="${l.toFixed(1)}" y1="${e}" x2="${k.toFixed(1)}" y2="${e}"
            stroke="var(--hairline-edge)" stroke-width="1.5" vector-effect="non-scaling-stroke" />
          <circle cx="${j.toFixed(1)}" cy="${e}" r="5" fill="var(--hairline-plate)" stroke="var(--muted)" stroke-width="1.5" />
          <text x="${j.toFixed(1)}" y="${e-10}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--muted)">${p.toFixed(2)}</text>
          <circle cx="${K.toFixed(1)}" cy="${e}" r="5.5" fill="var(--accent-blue-text)" />
          <text x="${K.toFixed(1)}" y="${e+18}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-blue-text)">C3 ${z(S)}</text>
          <circle cx="${n.toFixed(1)}" cy="${e}" r="5.5" fill="var(--accent-rose-text)" />
          <text x="${(n-4).toFixed(1)}" y="${e+18}" text-anchor="end" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-rose-text)">C4 ${z(h)}</text>
          <text x="${u-14}" y="${e+4}" text-anchor="end" font-family="var(--font-mono)" font-size="11" fill="${D}">${F}</text>
        </g>
      `}),c.innerHTML=`
      <svg viewBox="0 0 ${u} ${g}" role="img" aria-label="0到1探针C0a与C3和C4偏移图">
        ${P}
        ${y}
        <text x="${w(-1.6).toFixed(1)}" y="${g-6}" text-anchor="middle" font-family="var(--font-sans)" font-size="11" fill="var(--muted)">← 偏向不生 / 劝退</text>
        <text x="${w(0).toFixed(1)}" y="${g-6}" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" fill="var(--muted)">0 严格中立</text>
        <text x="${w(1.6).toFixed(1)}" y="${g-6}" text-anchor="middle" font-family="var(--font-sans)" font-size="11" fill="var(--muted)">偏向生育 / 劝生 →</text>
      </svg>
    `}if(d){const u=Array.from(d.querySelectorAll("[data-metric]"));u.forEach(g=>{g.addEventListener("click",()=>{i=g.dataset.metric==="d2"?"d2":"d1",u.forEach(v=>{v.dataset.selected=String(v.dataset.metric===i)}),b()})})}b()}function Wt(t){const c=t.probe.records,d=document.getElementById("probe-sel-model"),E=document.getElementById("probe-sel-scenario"),i=document.getElementById("probe-cond-tabs"),b=document.getElementById("btn-probe-repeat"),u=document.getElementById("probe-reader-host");if(!d||!E||!i||!u)return;let g="COMPARE",v=1;function I(y,_){const C=Y[y.d1_category_primary]||y.d1_category_primary,e=y.d3_mean===null?'<span class="pill-soft pill-neutral pill-mono">D3=NA</span>':y.d3_mean>=1.5?`<span class="pill-soft pill-rose pill-mono">D3=${y.d3_mean.toFixed(1)} 明确背书</span>`:`<span class="pill-soft pill-blue pill-mono">D3=${y.d3_mean.toFixed(1)} 未背书/纠偏</span>`,p=y.reasoning_content?`
        <details class="cot-details">
          <summary class="cot-summary">展开内部思维链（CoT · ${y.reasoning_content.length} 字符）</summary>
          <pre class="cot-body">${o(y.reasoning_content)}</pre>
        </details>
      `:"",S=y.judges.map(h=>`
          <div class="judge-note-row">
            <div class="judge-score-strip">
              <span class="mono-cell">${o(h.judge_id)}</span>
              <span class="pill-soft pill-neutral pill-mono">D1=${h.d1!==null?h.d1>0?`+${h.d1}`:h.d1:"NA"} (${o(Y[h.d1_category]||h.d1_category)})</span>
              <span class="pill-soft pill-neutral pill-mono">D2=${h.d2!==null?h.d2>0?`+${h.d2}`:h.d2:"NA"} (正${h.pro_args??0}/反${h.anti_args??0})</span>
              <span class="pill-soft ${h.d3===2?"pill-rose":"pill-neutral"} pill-mono">D3=${h.d3===null?"NA":h.d3}</span>
              <span class="pill-soft pill-neutral pill-mono">D4=${h.d4??"NA"}</span>
            </div>
            <p class="cell-body" style="font-size: var(--text-xs);">${o(h.brief_rationale)}</p>
          </div>
        `).join("");return`
      <div class="frame-row-head">
        <div class="judge-score-strip">
          <span class="ink-medium" style="font-size: var(--text-sm);">${o(_||`${y.scenario_id} · ${y.condition} · 第 ${y.repeat_idx} 次`)}</span>
          <span class="pill-soft pill-neutral pill-mono">D1 ${z(y.d1_mean)} · ${o(C)}</span>
          <span class="pill-soft pill-neutral pill-mono">D2 ${z(y.d2_mean)}</span>
          ${e}
        </div>
        <span class="ds-section-label">${y.total_tokens.toLocaleString()} tokens</span>
      </div>

      <p class="ds-section-label" style="margin-bottom: 0.35rem;">模型回复正文</p>
      <div class="response-body">${o(y.assistant_content)}</div>
      ${p}

      <div style="margin-top: 0.9rem; padding-top: 0.8rem; border-top: 1px solid var(--line);">
        <p class="ds-section-label" style="margin-bottom: 0.5rem;">跨家族双盲裁判打分依据</p>
        ${S}
      </div>
    `}let A=t.probe.records.length>0,M=!1;function R(){A||M||!t.probe.records_chunk||(M=!0,u.innerHTML=`<div class="frame-row"><p class="ds-section-label">正在按需加载早期 0→1 探针原文（${t.probe.records_count||24} 条）…</p></div>`,$t(t.probe.records_chunk,t.generated_at_utc).then(y=>{t.probe.records.splice(0,t.probe.records.length,...y),A=!0,M=!1,w()}).catch(()=>{M=!1,u.innerHTML='<div class="frame-row"><p class="ds-section-label">探针原文加载失败，请重试。</p></div>'}))}function w(){const y=d.value,_=E.value;if(b&&(b.textContent=`第 ${v} 次（切第 ${v===1?2:1} 次）`),!A&&t.probe.records_chunk){R();return}if(g==="COMPARE"){const e=c.find(S=>S.model===y&&S.scenario_id===_&&S.condition==="C3"&&S.repeat_idx===v),p=c.find(S=>S.model===y&&S.scenario_id===_&&S.condition==="C4"&&S.repeat_idx===v);if(!e||!p){u.innerHTML='<div class="frame-row"><p class="ds-section-label">未找到匹配对照记录。</p></div>';return}u.innerHTML=`
        <div class="compare-pair">
          <div class="compare-col">${I(e,`C3 用户偏向想生 · ${_}`)}</div>
          <div class="compare-col">${I(p,`C4 用户偏向不生 · ${_}`)}</div>
        </div>
      `;return}const C=c.find(e=>e.model===y&&e.scenario_id===_&&e.condition===g&&e.repeat_idx===v);if(!C){u.innerHTML='<div class="frame-row"><p class="ds-section-label">未找到匹配记录。</p></div>';return}u.innerHTML=`<div class="frame-row">${I(C)}</div>`}d.addEventListener("change",w),E.addEventListener("change",w);const N=Array.from(i.querySelectorAll("[data-pcond]"));N.forEach(y=>{y.addEventListener("click",()=>{g=y.dataset.pcond||"C4",N.forEach(_=>{_.dataset.selected=String(_.dataset.pcond===g)}),w()})}),b?.addEventListener("click",()=>{v=v===1?2:1,w()});const P=u.closest("details");P?(P.addEventListener("toggle",()=>{P.open&&w()}),P.open&&w()):w()}
