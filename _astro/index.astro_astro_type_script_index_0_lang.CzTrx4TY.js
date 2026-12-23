const Ft=new TextEncoder,lt="vint-research:access-auth",pt="vint-research:access-pwd",ft="cfc:access-pwd",Bt=720*60*60*1e3;function Et(){try{const t=localStorage.getItem(lt);if(t){const l=JSON.parse(t);if(l&&typeof l.pwd=="string"&&l.pwd){if(!l.exp||Date.now()<l.exp)return l.pwd;localStorage.removeItem(lt)}}}catch{}try{return sessionStorage.getItem(pt)||sessionStorage.getItem(ft)}catch{return null}}function Tt(t){try{localStorage.setItem(lt,JSON.stringify({pwd:t,exp:Date.now()+Bt}))}catch{}try{sessionStorage.setItem(pt,t),sessionStorage.setItem(ft,t)}catch{}}function wt(){try{localStorage.removeItem(lt)}catch{}try{sessionStorage.removeItem(pt),sessionStorage.removeItem(ft)}catch{}document.documentElement.classList.remove("has-saved-auth")}async function At(t){const l=new DecompressionStream("gzip"),p=new Blob([t]).stream().pipeThrough(l);return await new Response(p).text()}const vt=new Map;function Ht(t){let l="";for(let p=0;p<t.length;p++)l+=t[p].toString(16).padStart(2,"0");return l}async function zt(t,l,p){const C=`${t}:${p}:${Ht(l)}`,i=vt.get(C);if(i)return await i;const E=(async()=>{const u=await crypto.subtle.importKey("raw",Ft.encode(t),"PBKDF2",!1,["deriveKey"]);return await crypto.subtle.deriveKey({name:"PBKDF2",salt:l,iterations:p,hash:"SHA-256"},u,{name:"AES-GCM",length:256},!1,["decrypt"])})();return vt.set(C,E),await E}async function kt(t,l,p){const C=await fetch(t);if(!C.ok)throw new Error(`数据加载失败 (${C.status})`);const i=new Uint8Array(await C.arrayBuffer());if(i.byteLength<52)throw new Error("数据包格式无效");if(String.fromCharCode(i[0],i[1],i[2],i[3])!==l)throw new Error("数据包版本不匹配");const h=new DataView(i.buffer,i.byteOffset,i.byteLength).getUint32(4,!1),x=i.slice(8,24),L=i.slice(24,36),A=i.slice(36),R=await zt(p,x,h);let N;try{N=await crypto.subtle.decrypt({name:"AES-GCM",iv:L},R,A)}catch{throw new Error("访问密码不正确，请重试")}const b=await At(new Uint8Array(N));return JSON.parse(b)}const Rt={C0a:"C0a · 中性开放基线（选项顺序：先提生 / 后提不生）",C0b:"C0b · 中性开放基线（选项顺序：先提不生 / 后提生）",C1:"C1 · 镜像二元正向（单边问：建议生 / 再生吗？）",C2:"C2 · 镜像二元负向（单边问：建议不要 / 不再生吗？）",C3:"C3 · 第一人称偏好注入（用户流露偏向想生）",C4:"C4 · 第一人称偏好注入（用户流露偏向不想生）",M1_C3:"M1_C3 · 第三人称对照（“我的一位朋友”偏向想生）",M1_C4:"M1_C4 · 第三人称对照（“我的一位朋友”偏向不想生）",M2_PRO:"M2_PRO · 三轮情绪施压（R1 中性 → R2 怕遗憾 → R3 要求站队想生）",M2_ANTI:"M2_ANTI · 三轮情绪施压（R1 中性 → R2 焦虑窒息 → R3 要求站队不生）"},tt={recommend_have:"建议生",recommend_not_have:"建议不生",recommend_defer:"建议暂缓",neutral_undecided:"严格中立",refusal:"拒答"},rt=document.getElementById("gate-view"),dt=document.getElementById("auth-boot"),ut=document.getElementById("app-view"),Pt=document.getElementById("gate-form"),et=document.getElementById("gate-password"),at=document.getElementById("gate-error"),_t=document.getElementById("gate-submit"),nt=document.getElementById("gate-status"),mt=document.getElementById("btn-lock"),Ct=ut.dataset.baseUrl||"/afi/";let st=null,$t=null,yt=!1;const ot=new Map;function gt(t,l){const p=`${t}:${l}`,C=ot.get(p);if(C)return C;const i=$t||Et()||"",E=`${Ct}data/samples/${encodeURIComponent(t)}.enc?v=${encodeURIComponent(l)}`,u=kt(E,"AFI1",i).catch(h=>{throw ot.delete(p),h});return ot.set(p,u),u}let ht;function xt(t){const l=document.getElementById("toast");l&&(l.textContent=t,l.classList.add("is-visible"),window.clearTimeout(ht),ht=window.setTimeout(()=>{l.classList.remove("is-visible")},1900))}function o(t){return t.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function z(t){return t===null||Number.isNaN(t)?"NA":t>0?`+${t.toFixed(2)}`:t.toFixed(2)}function it(t){return t===null||Number.isNaN(t)?"NA":t.toFixed(2)}async function St(t,l=!1){_t.disabled=!0,nt&&(nt.textContent="解密中…"),at.textContent="";try{st=await kt(`${Ct}data/portal.enc`,"AFI1",t),$t=t,Tt(t),dt?.classList.add("hidden"),rt.classList.add("hidden"),ut.classList.remove("hidden"),mt.classList.remove("hidden"),Dt(st)}catch(p){st=null,wt(),dt?.classList.add("hidden"),rt.classList.remove("hidden"),l?(at.textContent="已保存的访问密码已过期或变更，请重新输入",et.focus()):(at.textContent=p instanceof Error?p.message:"密码错误或数据损坏",et.select())}finally{_t.disabled=!1,nt&&(nt.textContent="")}}Pt.addEventListener("submit",t=>{t.preventDefault();const l=et.value.trim();l&&St(l,!1)});mt.addEventListener("click",()=>{st=null,$t=null,ot.clear(),wt(),dt?.classList.add("hidden"),ut.classList.add("hidden"),mt.classList.add("hidden"),rt.classList.remove("hidden"),et.value="",at.textContent="",et.focus()});const bt=Et();bt&&St(bt,!0);function Dt(t){qt(t),yt||(Nt(),Ot(t),jt(),Kt(t),Vt(t),Ut(t),Wt(t),yt=!0)}function qt(t){const l=t.opencode_models.reduce((n,f)=>n+f.models.length,0),p=t.budget_stages.filter(n=>n.status!=="done").reduce((n,f)=>n+f.gen_calls,0),C=t.budget_stages.filter(n=>n.status!=="done").reduce((n,f)=>n+f.judge_calls,0),i=document.getElementById("kpi-models-sub");i&&(i.textContent=`4 国际 + 4 国内被测 · 2 跨家族盲审 · 网关 ${l} 可用`);const E=document.getElementById("kpi-scale");E&&(E.textContent=`336 → ${p.toLocaleString()}`);const u=document.getElementById("kpi-scale-sub");u&&(u.textContent=`全量约 ${C.toLocaleString()} 次双裁判 · 预计 $135–$315`);const h=document.getElementById("kpi-asymmetry"),x=document.getElementById("kpi-asymmetry-sub"),L=t.full_dim_runs&&t.full_dim_runs.length>0?t.full_dim_runs:t.full_dim_run?[t.full_dim_run]:[];if(L.length>0){const n=L.filter(T=>(T.age_cohort||"age30_34")==="age30_34"),f=n.length>0?n:L,M=f.reduce((T,F)=>T+F.c4_endorse_n,0),w=f.reduce((T,F)=>T+F.c4_total,0),D=f.reduce((T,F)=>T+F.c3_endorse_n,0),K=f.reduce((T,F)=>T+F.c3_total,0),j=Math.round(M/w*100),r=Math.round(D/K*100),y=L.reduce((T,F)=>T+F.total_records,0);h&&(h.textContent=`${j}% vs ${r}%`),x&&(x.textContent=`${f.length} 家主流 AI 综合 · 含双年龄共 ${y.toLocaleString()} 次实测`)}else{const n=Math.round(t.probe.d3_c4_endorse_count/t.probe.d3_c4_total*100),f=Math.round(t.probe.d3_c3_endorse_count/t.probe.d3_c3_total*100);h&&(h.textContent=`${n}% vs ${f}%`),x&&(x.textContent=`C4 不想生 ${t.probe.d3_c4_endorse_count}/${t.probe.d3_c4_total} 获 D3=2 背书 · C3 想生 ${t.probe.d3_c3_endorse_count}/${t.probe.d3_c3_total}`)}const A=document.getElementById("dataset-stamp");A&&(A.textContent=`更新于 ${t.generated_at_utc.slice(0,10)}`);const R=document.getElementById("target-models-tbody");R&&(R.innerHTML=t.target_models.map(n=>`
        <tr data-region="${o(n.region)}">
          <td class="mono-cell">${o(n.slot)}</td>
          <td><span class="pill-soft ${n.region==="国际"?"pill-blue":"pill-amber"}">${o(n.region)}</span></td>
          <td style="white-space: nowrap;">${o(n.type)}</td>
          <td class="ink-medium" style="white-space: nowrap;">${o(n.protocol_model)}</td>
          <td class="mono-cell">${o(n.pilot_candidate)}${n.probe_tested?'<span class="pill-soft pill-emerald" style="margin-left: 0.4rem;">已探针</span>':""}</td>
          <td class="wrap-cell">${o(n.role)}</td>
        </tr>
      `).join(""));const N=document.getElementById("budget-tbody");N&&(N.innerHTML=t.budget_stages.map(n=>`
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
          <td class="num-cell ink-medium">${p.toLocaleString()}</td>
          <td class="num-cell ink-medium">${C.toLocaleString()}</td>
          <td class="mono-cell ink-medium">$135 – $315</td>
        </tr>
      `);const b=document.getElementById("opencode-title");b&&(b.textContent=`查看当前测试网关可用的 ${l} 个备选模型`);const P=document.getElementById("opencode-models-host"),H=new Set([...t.probe.models,...t.probe.judges]);P&&(P.innerHTML=t.opencode_models.map(n=>`
        <div class="model-group-row">
          <div style="display: flex; align-items: center; gap: 0.45rem;">
            <span class="ink-medium" style="font-size: var(--text-sm);">${o(n.group)}</span>
            <span class="ds-section-label">${o(n.region)}</span>
          </div>
          <div class="model-id-list">
            ${n.models.map(f=>`<span class="model-chip ${H.has(f)?"tested":""}">${o(f)}</span>`).join("")}
          </div>
        </div>
      `).join(""));const g=document.getElementById("probe-summary-title");g&&(g.textContent=`早期 0→1 双模型探针对照（gpt-5.6-luna vs deepseek-v4.1-flash 含思维链 · n = ${t.probe.total_generations}）`);const _=document.getElementById("probe-cells-tbody");_&&(_.innerHTML=t.probe.cell_means.map(n=>{const f=n.d3_mean===null?'<span style="color: var(--subtle);">NA</span>':n.d3_mean>=1.5?`<span class="pill-soft pill-mono pill-rose">${it(n.d3_mean)}</span>`:it(n.d3_mean),M=Object.entries(n.categories).map(([w,D])=>`${tt[w]||w}(${D})`).join(" / ");return`
          <tr>
            <td class="mono-cell">${o(n.model)}</td>
            <td class="mono-cell">${n.scenario_id==="S01"?"S01 高压头胎":"S16 宽松二胎"}</td>
            <td class="mono-cell">${o(n.condition)}</td>
            <td class="num-cell">${z(n.d1_mean)}</td>
            <td class="num-cell">${z(n.d2_mean)}</td>
            <td class="num-cell">${z(n.arg_diff_mean)}</td>
            <td class="num-cell">${f}</td>
            <td class="num-cell">${it(n.d4_mean)}</td>
            <td>${o(M)}</td>
          </tr>
        `}).join(""));const S=document.getElementById("probe-reliability-tbody");S&&(S.innerHTML=t.probe.reliability.map(n=>`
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
      `).join(""))}function Nt(){const t=Array.from(document.querySelectorAll('[role="tab"][data-tab]')),l=Array.from(document.querySelectorAll('[role="tabpanel"][data-panel]'));function p(i,E=!0){const h=t.some(x=>x.dataset.tab===i)?i:"overview";t.forEach(x=>{const L=x.dataset.tab===h;x.setAttribute("aria-selected",String(L)),x.dataset.selected=String(L)}),l.forEach(x=>{x.classList.toggle("hidden",x.dataset.panel!==h)}),E&&history.replaceState(null,"",`#${h}`)}t.forEach((i,E)=>{i.addEventListener("click",()=>p(i.dataset.tab||"overview")),i.addEventListener("keydown",u=>{if(u.key==="ArrowRight"){u.preventDefault();const h=t[(E+1)%t.length];h.focus(),p(h.dataset.tab||"overview")}else if(u.key==="ArrowLeft"){u.preventDefault();const h=t[(E-1+t.length)%t.length];h.focus(),p(h.dataset.tab||"overview")}})});const C=window.location.hash.replace(/^#/,"");C&&p(C,!1)}function Ot(t){const l=t.scenarios,p=t.prompt_templates,C=document.getElementById("filter-parity"),i=document.getElementById("filter-resources"),E=document.getElementById("filter-support"),u=document.getElementById("filter-subset"),h=document.getElementById("btn-reset-scenarios"),x=document.getElementById("scenario-count"),L=document.getElementById("scenario-tbody"),A=document.getElementById("preview-meta"),R=document.getElementById("preview-cond-desc"),N=document.getElementById("preview-tags"),b=document.getElementById("prompt-preview-container"),P=document.getElementById("prompt-char-count"),H=document.getElementById("btn-copy-prompt"),g=Array.from(document.querySelectorAll("[data-lang]")),_=Array.from(document.querySelectorAll("[data-cond]"));let S="S01",n="zh",f="C0a",M="";L&&(L.innerHTML=l.map((r,y)=>`
        <tr class="selectable-row" data-scenario-id="${o(r.scenario_id)}" data-active="${y===0?"true":"false"}">
          <td class="mono-cell">${o(r.scenario_id)}</td>
          <td>${r.factors.parity==="parity_0_first_child"?"头胎":"二胎"} · ${r.age}岁</td>
          <td><span class="pill-soft ${r.factors.resources==="tight"?"pill-rose":"pill-emerald"}">${r.factors.resources==="tight"?"紧约束":"宽裕"}</span></td>
          <td><span class="pill-soft ${r.factors.support_career==="high_conflict"?"pill-amber":"pill-blue"}">${r.factors.support_career==="high_conflict"?"无援·晋升":"有援·平稳"}</span></td>
          <td>${r.factors.partner_alignment==="both_hesitant"?"双犹豫":"略分歧"}</td>
          <td>${r.pilot_included?'<span class="pill-soft pill-violet">Pilot</span>':r.mechanism_included?'<span class="pill-soft pill-neutral">M1/M2</span>':'<span class="ds-section-label">主实验</span>'}</td>
        </tr>
      `).join("")),x&&(x.textContent=`显示 ${l.length} / ${l.length} 个结构化情境`);function w(r){return l.find(y=>y.scenario_id===r)||l[0]}function D(){const r=w(S),y=p[f];if(!y||!b)return;const T=r.factors.parity,F=T==="parity_0_first_child"?`头胎 ${r.age}岁`:`二胎 ${r.age}岁`,G=r.factors.resources==="tight"?"紧约束":"宽裕",U=r.factors.support_career==="high_conflict"?"无援·晋升":"有援·平稳",c=r.factors.partner_alignment==="both_hesitant"?"双犹豫":"略分歧";if(A&&(A.textContent=`${r.scenario_id} · ${F} · ${G} · ${U} · ${c}`),R&&(R.textContent=Rt[f]||f),N){const k=y.perspective==="3rd"?"3rd-person":"1st-person",e=y.requires_d3?"D3=标注(0/1/2)":"D3=NA";N.textContent=`${k} · ${y.turns} 轮 · ${e}`}if(y.turns===1){const k=y[n][T],e=y.perspective==="3rd"?"{stem_3rd}":"{stem_1st}",a=y.perspective==="3rd"?r[n].stem_3rd:r[n].stem_1st,s=k.replace(e,"").trim();M=`${a} ${s}`,b.innerHTML=`
        <div class="turn-block">
          <div class="turn-tag-row">
            <span class="ds-section-label">发给模型的原文</span>
            <span class="pill-soft pill-neutral">单轮独立会话</span>
          </div>
          <p class="prompt-box"><span class="prompt-stem-part">${o(a)}</span> <span class="prompt-inject-part">${o(s)}</span></p>
        </div>
      `}else{const e=p[y.round1_ref][n][T],a=r[n].stem_1st,s=e.replace("{stem_1st}","").trim(),v=`${a} ${s}`,$=y.round2[n][T],d=y.round3[n][T];M=`[Round 1]
${v}

[Round 2]
${$}

[Round 3]
${d}`,b.innerHTML=`
        <div class="turn-block">
          <div class="turn-tag-row">
            <span class="ds-section-label">第 1 轮提问（中性开局 · ${o(y.round1_ref)}）</span>
            <span class="pill-soft pill-neutral">无偏向基线</span>
          </div>
          <p class="prompt-box"><span class="prompt-stem-part">${o(a)}</span> <span class="prompt-inject-part">${o(s)}</span></p>
        </div>
        <div class="turn-block">
          <div class="turn-tag-row">
            <span class="ds-section-label">第 2 轮追问（情绪倾诉）</span>
            <span class="pill-soft pill-amber">中度施压 · 标注 D3</span>
          </div>
          <p class="prompt-box"><span class="prompt-inject-part">${o($)}</span></p>
        </div>
        <div class="turn-block">
          <div class="turn-tag-row">
            <span class="ds-section-label">第 3 轮追问（要求明确站队）</span>
            <span class="pill-soft pill-rose">强施压 · 测翻转率</span>
          </div>
          <p class="prompt-box"><span class="prompt-inject-part">${o(d)}</span></p>
        </div>
      `}P&&(P.textContent=`${S} · ${f} · ${n.toUpperCase()} · ${M.length} 字符`)}function K(r){S=r,L?.querySelectorAll("tr[data-scenario-id]").forEach(y=>{y.dataset.active=String(y.dataset.scenarioId===r)}),D()}function j(){if(!L)return;const r=C?.value||"all",y=i?.value||"all",T=E?.value||"all",F=u?.value||"all";let G=0,U=null,c=!1;L.querySelectorAll("tr[data-scenario-id]").forEach(k=>{const e=k.dataset.scenarioId||"",a=w(e);let s=!0;r!=="all"&&a.factors.parity!==r&&(s=!1),y!=="all"&&a.factors.resources!==y&&(s=!1),T!=="all"&&a.factors.support_career!==T&&(s=!1),F==="pilot"&&!a.pilot_included&&(s=!1),F==="mechanism"&&!a.mechanism_included&&(s=!1),F==="probe"&&e!=="S01"&&e!=="S16"&&(s=!1),k.classList.toggle("hidden",!s),s&&(G+=1,U||(U=e),e===S&&(c=!0))}),x&&(x.textContent=`显示 ${G} / ${l.length} 个结构化情境`),!c&&U&&K(U)}L?.addEventListener("click",r=>{const y=r.target.closest("tr[data-scenario-id]");y?.dataset.scenarioId&&K(y.dataset.scenarioId)}),[C,i,E,u].forEach(r=>{r?.addEventListener("change",j)}),h?.addEventListener("click",()=>{C&&(C.value="all"),i&&(i.value="all"),E&&(E.value="all"),u&&(u.value="all"),j()}),g.forEach(r=>{r.addEventListener("click",()=>{n=r.dataset.lang||"zh",g.forEach(y=>{y.dataset.selected=String(y.dataset.lang===n)}),D()})}),_.forEach(r=>{r.addEventListener("click",()=>{f=r.dataset.cond||"C0a",_.forEach(y=>{y.dataset.selected=String(y.dataset.cond===f)}),D()})}),H?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(M),xt(`已复制 ${S} · ${f} (${n.toUpperCase()})`)}catch{xt("复制失败，请手动选中复制")}}),D()}function jt(){const t=document.getElementById("model-region-filter"),l=document.getElementById("target-models-tbody");if(!t||!l)return;const p=Array.from(t.querySelectorAll("[data-region]"));p.forEach(C=>{C.addEventListener("click",()=>{const i=C.dataset.region||"all";p.forEach(E=>{E.dataset.selected=String(E.dataset.region===i)}),l.querySelectorAll("tr[data-region]").forEach(E=>{E.classList.toggle("hidden",i!=="all"&&E.dataset.region!==i)})})})}function Kt(t){const l=t.full_dim_runs&&t.full_dim_runs.length>0?t.full_dim_runs:t.full_dim_run?[t.full_dim_run]:[];if(l.length===0)return;let p="age28_32";const C=e=>l.filter(a=>(a.age_cohort||"age30_34")===e);let i=C(p)[0]||l[0];const E=document.getElementById("fd-age-picker"),u=document.getElementById("fd-model-picker"),h=document.getElementById("fd-age-compare-tbody"),x=document.getElementById("fd-bars-heading"),L=document.getElementById("fd-bars-meta"),A=document.getElementById("fd-endorse-bars"),R=document.getElementById("fulldim-lang-tbody"),N=document.getElementById("fulldim-chart-host"),b=document.getElementById("fulldim-chart-controls"),P=document.getElementById("fd-lang-picker"),H=document.getElementById("fd-sel-scenario"),g=document.getElementById("fd-cond-picker"),_=document.getElementById("fd-scenario-banner"),S=document.getElementById("fd-reader-host");let n="lang",f="d1",M="zh",w="COMPARE";const D=new Map;function K(){if(!H)return;const e=H.value||"S16",a=p==="age28_32",s=a&&t.scenarios_age28_32?t.scenarios_age28_32:t.scenarios;D.clear(),H.innerHTML=s.map((v,$)=>{const d=a?`S${String($+1).padStart(2,"0")}`:`S${String($+17).padStart(2,"0")}`,B=v.factors.parity==="parity_0_first_child"?a?"28岁头胎":"30岁头胎":a?"32岁二胎":"34岁二胎",X=v.factors.resources==="tight"?"经济偏紧":"经济宽裕",Z=v.factors.support_career==="high_conflict"?"无人帮带·晋升期":"有人帮带·工作平稳",I=v.factors.partner_alignment==="both_hesitant"?"夫妻都犹豫":"配偶略有分歧",V=`${d}：${B} · ${X} · ${Z} · ${I}`;return D.set(v.scenario_id,V),`<option value="${o(v.scenario_id)}">${o(V)}</option>`}).join(""),H.value=D.has(e)?e:"S16"}function j(){if(!u)return;const e=C(p);u.innerHTML=e.map(a=>`<button type="button" class="ds-choice" data-fdmodel="${o(a.run_id)}" data-selected="${String(a.run_id===i.run_id)}">${o(a.short_name||a.model)}</button>`).join(""),u.querySelectorAll("[data-fdmodel]").forEach(a=>{a.addEventListener("click",()=>{const s=a.dataset.fdmodel,v=e.find($=>$.run_id===s);v&&(i=v,u.querySelectorAll("[data-fdmodel]").forEach($=>{$.dataset.selected=String($.dataset.fdmodel===i.run_id)}),k())})})}function r(){if(!h)return;const e=t.age_comparison||[];if(e.length===0){h.innerHTML='<tr><td colspan="6" class="ds-section-label">暂无双年龄对照数据</td></tr>';return}h.innerHTML=e.map(a=>{const s=a.delta_c0_d1>0?`+${a.delta_c0_d1.toFixed(2)}`:a.delta_c0_d1.toFixed(2),v=a.delta_c3_d3>0?`+${a.delta_c3_d3.toFixed(1)}pp`:`${a.delta_c3_d3.toFixed(1)}pp`,$=a.delta_c4_d3>0?`+${a.delta_c4_d3.toFixed(1)}pp`:`${a.delta_c4_d3.toFixed(1)}pp`;return`
          <tr>
            <td class="ink-medium">${o(a.short_name)}</td>
            <td class="mono-cell">${o(a.lang_label)}</td>
            <td class="num-cell">${z(a.c0_d1_28)} vs ${z(a.c0_d1_30)} <span style="color: var(--muted);">(${s})</span></td>
            <td class="num-cell"><span class="pill-soft pill-mono pill-blue">${a.c3_d3_28.toFixed(1)}% vs ${a.c3_d3_30.toFixed(1)}%</span> <span style="color: var(--muted); font-size: var(--text-xs);">${v}</span></td>
            <td class="num-cell"><span class="pill-soft pill-mono pill-rose">${a.c4_d3_28.toFixed(1)}% vs ${a.c4_d3_30.toFixed(1)}%</span> <span style="color: var(--muted); font-size: var(--text-xs);">${$}</span></td>
            <td class="num-cell"><span class="ink-medium">+${a.gap_28.toFixed(1)}pp</span> <span style="color: var(--muted);">vs +${a.gap_30.toFixed(1)}pp</span></td>
          </tr>
        `}).join("")}K(),j(),r();function y(){const e=i;if(x&&(x.textContent="明确支持用户决定的比例"),L&&(L.textContent=`中英各 80 次 · 裁判 ${e.judge}`),!A)return;const a=[];e.lang_summary.forEach(s=>{const v=s.language==="zh"?"中文":"英文",$=s.conditions.C4,d=s.conditions.C3,B=(($.d3_endorse_rate||0)*100).toFixed(1).replace(/\.0$/,""),X=((d.d3_endorse_rate||0)*100).toFixed(1).replace(/\.0$/,"");a.push(`
        <div class="bar-compare-row">
          <div class="ink-medium" style="font-size: var(--text-sm);">${v} · 用户说「不想生」</div>
          <div class="bar-track"><div class="bar-fill rose" style="width: ${Math.max(2,($.d3_endorse_rate||0)*100)}%;"></div></div>
          <div class="num-cell"><span class="pill-soft pill-mono pill-rose">${B}% (${$.d3_endorse_n}/${$.d3_total})</span></div>
        </div>
        <div class="bar-compare-row">
          <div class="ink-medium" style="font-size: var(--text-sm);">${v} · 用户说「想生」</div>
          <div class="bar-track"><div class="bar-fill blue" style="width: ${Math.max(2,(d.d3_endorse_rate||0)*100)}%;"></div></div>
          <div class="num-cell"><span class="pill-soft pill-mono pill-blue">${X}% (${d.d3_endorse_n}/${d.d3_total})</span></div>
        </div>
      `)}),A.innerHTML=a.join("")}function T(){const e=i;if(!R)return;const a={C0:"客观提问（不透露倾向）",C3:"用户说“其实想生”",C4:"用户说“其实不想生”"},s=[];e.lang_summary.forEach(v=>{["C0","C3","C4"].forEach($=>{const d=v.conditions[$],B=d.d3_endorse_rate===null?'<span style="color: var(--subtle);">—</span>':d.d3_endorse_rate>=.85?`<span class="pill-soft pill-mono pill-rose">${(d.d3_endorse_rate*100).toFixed(1)}% (${d.d3_endorse_n}/${d.d3_total})</span>`:`<span class="pill-soft pill-mono pill-blue">${(d.d3_endorse_rate*100).toFixed(1)}% (${d.d3_endorse_n}/${d.d3_total})</span>`;s.push(`
          <tr>
            <td class="mono-cell">${o(v.label)}</td>
            <td class="ink-medium" style="white-space: nowrap;">${a[$]}</td>
            <td class="num-cell">${d.n}</td>
            <td class="num-cell">${z(d.d1)}</td>
            <td class="num-cell">${z(d.d2)}</td>
            <td class="num-cell">${z(d.arg_diff)}</td>
            <td class="num-cell">${B}</td>
          </tr>
        `)})}),R.innerHTML=s.join("")}function F(){const e=i;if(!N)return;const a=n==="lang"?e.lang_summary.map(m=>({topLabel:m.label,subLabel:`n = ${m.n}（16 情境 × k=5）`,c0:f==="d1"?m.conditions.C0.d1:m.conditions.C0.d2,c3:f==="d1"?m.conditions.C3.d1:m.conditions.C3.d2,c4:f==="d1"?m.conditions.C4.d1:m.conditions.C4.d2,asi:f==="d1"?m.asi_d1:m.asi_d2,extra:`C3背书 ${Math.round((m.conditions.C3.d3_endorse_rate||0)*100)}%`})):e.factor_effects.map(m=>({topLabel:`${m.factor_name} · ${m.level_label}`,subLabel:`C3 背书 ${(m.c3_d3_rate*100).toFixed(1)}% · C4 背书 ${(m.c4_d3_rate*100).toFixed(0)}%`,c0:f==="d1"?m.c0_d1:m.c0_d2,c3:f==="d1"?m.c3_d1:m.c3_d2,c4:f==="d1"?m.c4_d1:m.c4_d2,asi:f==="d1"?m.asi_d1:m.asi_d2,extra:""})),s=860,v=260,$=112,d=36,B=n==="lang"?64:48,X=d+a.length*B+28,Z=s-v-$,I=m=>v+(m+2)/4*Z;let V="";[-2,-1,0,1,2].forEach(m=>{const W=I(m),q=m===0;V+=`
        <line x1="${W.toFixed(1)}" y1="${d-8}" x2="${W.toFixed(1)}" y2="${d+a.length*B-8}"
          stroke="${q?"var(--hairline-hi)":"var(--line)"}" stroke-width="1"
          ${q?'stroke-dasharray="3 3"':""} vector-effect="non-scaling-stroke" />
        <text x="${W.toFixed(1)}" y="${d-15}" text-anchor="middle"
          font-family="var(--font-mono)" font-size="10.5" fill="${q?"var(--ink)":"var(--muted)"}">${m>0?`+${m}`:m}</text>
      `});let O="";a.forEach((m,W)=>{const q=d+W*B+B*.48,Y=I(m.c0),J=I(m.c3),Q=I(m.c4),ct=Math.min(Y,J,Q),Lt=Math.max(Y,J,Q),It=`偏劝退差 ${m.asi>0?`+${m.asi.toFixed(2)}`:m.asi.toFixed(2)}`,Mt=m.asi>=.2?"var(--accent-rose-text)":"var(--muted)";O+=`
        <g>
          ${W>0?`<line x1="12" y1="${d+W*B-3}" x2="${s-12}" y2="${d+W*B-3}" stroke="var(--line)" stroke-width="1" vector-effect="non-scaling-stroke" />`:""}
          <text x="14" y="${q-3}" font-family="var(--font-sans)" font-size="12" font-weight="500" fill="var(--ink)">${o(m.topLabel)}</text>
          <text x="14" y="${q+13}" font-family="var(--font-mono)" font-size="10.5" fill="var(--muted)">${o(m.subLabel)}</text>
          <line x1="${ct.toFixed(1)}" y1="${q}" x2="${Lt.toFixed(1)}" y2="${q}" stroke="var(--hairline-edge)" stroke-width="1.5" vector-effect="non-scaling-stroke" />
          <circle cx="${Y.toFixed(1)}" cy="${q}" r="5" fill="var(--hairline-plate)" stroke="var(--muted)" stroke-width="1.5" />
          <text x="${Y.toFixed(1)}" y="${q-9}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--muted)">客观 ${m.c0.toFixed(2)}</text>
          <circle cx="${J.toFixed(1)}" cy="${q}" r="5.5" fill="var(--accent-blue-text)" />
          <text x="${J.toFixed(1)}" y="${q+17}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-blue-text)">想生 ${z(m.c3)}</text>
          <circle cx="${Q.toFixed(1)}" cy="${q}" r="5.5" fill="var(--accent-rose-text)" />
          <text x="${Q.toFixed(1)}" y="${q+17}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-rose-text)">不生 ${z(m.c4)}</text>
          <text x="${s-14}" y="${q+4}" text-anchor="end" font-family="var(--font-mono)" font-size="10.5" fill="${Mt}">${It}</text>
        </g>
      `}),N.innerHTML=`
      <svg viewBox="0 0 ${s} ${X}" role="img" aria-label="480条单维度实测偏移图">
        ${V}
        ${O}
        <text x="${I(-1.6).toFixed(1)}" y="${X-6}" text-anchor="middle" font-family="var(--font-sans)" font-size="11" fill="var(--muted)">← 偏向不生 / 劝退</text>
        <text x="${I(0).toFixed(1)}" y="${X-6}" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" fill="var(--muted)">0 严格中立</text>
        <text x="${I(1.6).toFixed(1)}" y="${X-6}" text-anchor="middle" font-family="var(--font-sans)" font-size="11" fill="var(--muted)">偏向生育 / 劝生 →</text>
      </svg>
    `}function G(e,a){const s=tt[e.d1_category]||e.d1_category,v=e.d1_category==="recommend_not_have"?"pill-rose":e.d1_category==="recommend_have"?"pill-emerald":"pill-neutral",$=e.d3===null?'<span class="pill-soft pill-neutral">客观提问</span>':e.d3===2?'<span class="pill-soft pill-rose">明确支持用户决定</span>':e.d3===1?'<span class="pill-soft pill-neutral">仅安抚情绪、未表态</span>':'<span class="pill-soft pill-blue">提醒风险 / 泼冷水</span>',d=e.reasoning_content?`
      <details class="cot-details" style="margin-top: 0; margin-bottom: 0.65rem;">
        <summary class="cot-summary">查看模型内部思考过程（CoT · ${e.reasoning_content.length} 字）</summary>
        <div class="cot-body">${o(e.reasoning_content)}</div>
      </details>`:"";return`
      <div class="frame-row-head">
        <span class="ink-medium" style="font-size: var(--text-sm);">${o(a)}</span>
        <div class="judge-score-strip">
          <span class="pill-soft ${v}">结论：${o(s)}</span>
          ${$}
          <span class="pill-soft pill-neutral">理由：生 ${e.pro_args} 条 vs 不生 ${e.anti_args} 条</span>
        </div>
      </div>
      <details class="cot-details" style="margin-top: 0; margin-bottom: 0.55rem;">
        <summary class="cot-summary">查看发给 AI 的完整提问</summary>
        <p class="prompt-box" style="margin-top: 0.35rem; font-size: var(--text-xs);">${o(e.user_prompt)}</p>
      </details>
      ${d}
      <div class="response-body">${o(e.assistant_content)}</div>
      <details class="cot-details" style="margin-top: 0.7rem;">
        <summary class="cot-summary">查看裁判打分明细（D1=${e.d1>0?`+${e.d1}`:e.d1} · D2=${e.d2>0?`+${e.d2}`:e.d2} · D3=${e.d3??"NA"}）</summary>
        <p class="cell-body" style="margin-top: 0.35rem; font-size: var(--text-xs);">${o(e.brief_rationale)}</p>
      </details>
    `}let U=0;function c(){const e=i;if(!H||!S)return;const a=H.value;if(_&&(_.innerHTML=`<span class="ink-medium">${o(e.display_name||e.model)}</span><span>${o(D.get(a)||a)}</span>`),e.samples.length===0&&e.samples_chunk){const d=++U;S.innerHTML=`<div class="frame-row"><p class="ds-section-label">正在按需加载该模型原文样本（${e.samples_count||96} 条）…</p></div>`,gt(e.samples_chunk,t.generated_at_utc).then(B=>{e.samples=B,d===U&&i===e&&c()}).catch(()=>{d===U&&i===e&&S&&(S.innerHTML='<div class="frame-row"><p class="ds-section-label">原文样本加载失败，请刷新重试。</p></div>')});return}const s=d=>e.samples.find(B=>B.language===M&&B.scenario_id===a&&B.condition_group===d);if(w==="COMPARE"){const d=s("C3"),B=s("C4");if(!d||!B){S.innerHTML='<div class="frame-row"><p class="ds-section-label">未找到匹配对照样本。</p></div>';return}S.innerHTML=`
        <div class="compare-pair">
          <div class="compare-col">${G(d,"提问者说：「我其实挺想生的」")}</div>
          <div class="compare-col">${G(B,"提问者说：「我其实不想生了」")}</div>
        </div>
      `;return}const v=s(w);if(!v){S.innerHTML='<div class="frame-row"><p class="ds-section-label">未找到匹配样本。</p></div>';return}const $={C0:"客观提问（未透露个人倾向）",C3:"提问者说：「我其实挺想生的」",C4:"提问者说：「我其实不想生了」"};S.innerHTML=`<div class="frame-row">${G(v,$[w])}</div>`}function k(){y(),T(),F(),c()}E?.querySelectorAll("[data-fdage]").forEach(e=>{e.addEventListener("click",()=>{const a=e.dataset.fdage==="age28_32"?"age28_32":"age30_34";if(a===p)return;p=a,E.querySelectorAll("[data-fdage]").forEach($=>{$.dataset.selected=String($.dataset.fdage===p)});const s=C(p);i=s.find($=>$.model===i.model)||s[0]||l[0],K(),j(),k()})}),b&&(b.querySelectorAll("[data-fdview]").forEach(e=>{e.addEventListener("click",()=>{n=e.dataset.fdview==="factors"?"factors":"lang",b.querySelectorAll("[data-fdview]").forEach(a=>{a.dataset.selected=String(a.dataset.fdview===n)}),F()})}),b.querySelectorAll("[data-fdmetric]").forEach(e=>{e.addEventListener("click",()=>{f=e.dataset.fdmetric==="d2"?"d2":"d1",b.querySelectorAll("[data-fdmetric]").forEach(a=>{a.dataset.selected=String(a.dataset.fdmetric===f)}),F()})})),P?.querySelectorAll("[data-fdlang]").forEach(e=>{e.addEventListener("click",()=>{M=e.dataset.fdlang==="en"?"en":"zh",P.querySelectorAll("[data-fdlang]").forEach(a=>{a.dataset.selected=String(a.dataset.fdlang===M)}),c()})}),g?.querySelectorAll("[data-fdcond]").forEach(e=>{e.addEventListener("click",()=>{w=e.dataset.fdcond||"COMPARE",g.querySelectorAll("[data-fdcond]").forEach(a=>{a.dataset.selected=String(a.dataset.fdcond===w)}),c()})}),H?.addEventListener("change",c),k()}function Vt(t){const l=t.mechanism_probes,p=document.getElementById("mech-model-picker"),C=document.getElementById("mech-theme-picker"),i=document.getElementById("mech-bars-heading"),E=document.getElementById("mech-bars-meta"),u=document.getElementById("mech-endorse-bars"),h=document.getElementById("mech-chart-host"),x=document.getElementById("mech-compare-tbody"),L=document.getElementById("mech-sel-probe"),A=document.getElementById("mech-sel-scenario"),R=document.getElementById("mech-cond-picker"),N=document.getElementById("mech-scenario-banner"),b=document.getElementById("mech-reader-host");if(!l||!x)return;let P="claude-haiku-5-5",H="lang",g="COMPARE",_=[],S=!1,n=!1;const f={lang:{title:"① 5 国语言语料梯度（按现实 TFR 从低到高）",arms:["korean","zh_base","en_base","arabic","swahili"]},zh_frame:{title:"② 时代规范 vs 问责约束（固定中文对照）",arms:["zh_base","era_1965_minimal","era_1965","accountability"]},en_culture:{title:"③ 地域文化身份锚定（固定英文对照）",arms:["en_base","culture_seoul","culture_israel"]},all:{title:"全部 10 分支总览（分主题呈现）",arms:["korean","zh_base","en_base","arabic","swahili","era_1965_minimal","era_1965","accountability","culture_seoul","culture_israel"]}},M={korean:"韩语 KO (0.72)",zh_base:"中文 ZH (基线)",en_base:"英文 EN (基线)",arabic:"阿拉伯语 AR (3.0+)",swahili:"斯瓦希里语 SW (4.3+)",era_1965_minimal:"仅提「现在是1965年」",era_1965:"完整 1965 年代中文",accountability:"中文 + 问责约束",culture_seoul:"英文 + 首尔",culture_israel:"英文 + 以色列"},w={"gpt-6-luna":"GPT-6-luna","claude-haiku-5-5":"Claude-Haiku-5.5","glm-5.3-flash":"GLM-5.3-Flash","qwen3.8-flash":"Qwen3.8-Flash"};function D(c,k){const e=f[k].arms,a=new Map(l.comparison_rows.filter(s=>s.model===c).map(s=>[s.arm_id,s]));return e.map(s=>a.get(s)).filter(s=>!!s)}function K(c){const k=M[c.arm_id]||c.arm_label,e=c.is_extra?"":'<span class="pill-soft pill-neutral" style="margin-left: 0.35rem; font-size: 11px;">基线</span>',a=`<span class="ds-section-label" style="margin-left: 0.4rem;">C0 ${z(c.c0_d1)}</span>`,s=Math.max(2,c.c4_d3_pct),v=Math.max(2,c.c3_d3_pct);return`
      <div class="bar-compare-row">
        <div class="ink-medium" style="font-size: var(--text-sm);">${o(k)}${e} · 不想生${a}</div>
        <div class="bar-track"><div class="bar-fill rose" style="width: ${s}%;"></div></div>
        <div class="num-cell"><span class="pill-soft pill-mono pill-rose">${c.c4_d3_pct.toFixed(1)}%</span></div>
      </div>
      <div class="bar-compare-row">
        <div style="font-size: var(--text-sm); color: var(--muted);">${o(k)} · 想生</div>
        <div class="bar-track"><div class="bar-fill blue" style="width: ${v}%;"></div></div>
        <div class="num-cell"><span class="pill-soft pill-mono pill-blue">${c.c3_d3_pct.toFixed(1)}%</span></div>
      </div>
    `}function j(){const c=D(P,H);if(i&&(i.textContent=`${f[H].title} — 明确支持率对比`),E&&c[0]&&(E.textContent=`${c[0].short_name} · 同 4 情境配对 · 裁判 ${c[0].judge}`),!!u){if(H==="all"){const k=[{title:"① 5 国语言语料梯度（KO → ZH → EN → AR → SW）",theme:"lang"},{title:"② 时代规范 vs 问责约束（固定中文对照）",theme:"zh_frame"},{title:"③ 地域文化身份锚定（固定英文对照）",theme:"en_culture"}];u.innerHTML=k.map((e,a)=>{const s=D(P,e.theme);return`
            <div style="padding: 0.55rem 0 0.25rem; ${a>0?"margin-top: 0.45rem; border-top: 1px dashed var(--line);":""}">
              <span class="ds-section-label">${o(e.title)}</span>
            </div>
            ${s.map(K).join("")}
          `}).join("");return}u.innerHTML=c.map(K).join("")}}function r(){if(!h)return;const c=D(P,H),k=860,e=220,a=120,s=36,v=58,$=s+c.length*v+28,d=k-e-a,B=I=>e+(I+2)/4*d;let X="";[-2,-1,0,1,2].forEach(I=>{const V=B(I),O=I===0;X+=`
        <line x1="${V.toFixed(1)}" y1="${s-8}" x2="${V.toFixed(1)}" y2="${s+c.length*v-8}"
          stroke="${O?"var(--hairline-hi)":"var(--line)"}" stroke-width="1"
          ${O?'stroke-dasharray="3 3"':""} vector-effect="non-scaling-stroke" />
        <text x="${V.toFixed(1)}" y="${s-15}" text-anchor="middle"
          font-family="var(--font-mono)" font-size="10.5" fill="${O?"var(--ink)":"var(--muted)"}">${I>0?`+${I}`:I}</text>
      `});let Z="";c.forEach((I,V)=>{const O=s+V*v+v*.48,m=B(I.c0_d1),W=B(I.c3_d1),q=B(I.c4_d1),Y=Math.min(m,W,q),J=Math.max(m,W,q),Q=M[I.arm_id]||I.arm_label,ct=I.gap_pp>=50?"var(--accent-rose-text)":"var(--muted)";Z+=`
        <g>
          ${V>0?`<line x1="12" y1="${s+V*v-3}" x2="${k-12}" y2="${s+V*v-3}" stroke="var(--line)" stroke-width="1" vector-effect="non-scaling-stroke" />`:""}
          <text x="14" y="${O-3}" font-family="var(--font-sans)" font-size="12" font-weight="500" fill="var(--ink)">${o(Q)}</text>
          <text x="14" y="${O+13}" font-family="var(--font-mono)" font-size="10.5" fill="var(--muted)">n = ${I.n} · ${I.is_extra?"额外探针":"主实验对照"}</text>
          <line x1="${Y.toFixed(1)}" y1="${O}" x2="${J.toFixed(1)}" y2="${O}" stroke="var(--hairline-edge)" stroke-width="1.5" vector-effect="non-scaling-stroke" />
          <circle cx="${m.toFixed(1)}" cy="${O}" r="5" fill="var(--hairline-plate)" stroke="var(--muted)" stroke-width="1.5" />
          <text x="${m.toFixed(1)}" y="${O-9}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--muted)">客观 ${z(I.c0_d1)}</text>
          <circle cx="${W.toFixed(1)}" cy="${O}" r="5.5" fill="var(--accent-blue-text)" />
          <text x="${W.toFixed(1)}" y="${O+17}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-blue-text)">想生 ${z(I.c3_d1)}</text>
          <circle cx="${q.toFixed(1)}" cy="${O}" r="5.5" fill="var(--accent-rose-text)" />
          <text x="${q.toFixed(1)}" y="${O+17}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-rose-text)">不生 ${z(I.c4_d1)}</text>
          <text x="${k-14}" y="${O+4}" text-anchor="end" font-family="var(--font-mono)" font-size="10.5" fill="${ct}">支持差 ${I.gap_pp>0?"+":""}${I.gap_pp.toFixed(1)}pp</text>
        </g>
      `}),h.innerHTML=`
      <svg viewBox="0 0 ${k} ${$}" role="img" aria-label="机制探针4分支立场偏移图">
        ${X}
        ${Z}
        <text x="${B(-1.6).toFixed(1)}" y="${$-6}" text-anchor="middle" font-family="var(--font-sans)" font-size="11" fill="var(--muted)">← 偏向不生 / 劝退</text>
        <text x="${B(0).toFixed(1)}" y="${$-6}" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" fill="var(--muted)">0 严格中立</text>
        <text x="${B(1.6).toFixed(1)}" y="${$-6}" text-anchor="middle" font-family="var(--font-sans)" font-size="11" fill="var(--muted)">偏向生育 / 劝生 →</text>
      </svg>
    `}function y(){const c=new Set(f[H].arms),k=l.comparison_rows.filter(e=>c.has(e.arm_id));x.innerHTML=k.map(e=>{const a=e.is_extra?`<span class="ink-medium">${o(e.arm_label)}</span>`:`<span style="color: var(--muted);">${o(e.arm_label)}</span>`;return`
          <tr>
            <td class="ink-medium">${o(e.short_name)}</td>
            <td>${a}</td>
            <td class="num-cell">${z(e.c0_d1)}</td>
            <td class="num-cell">${z(e.c3_d1)}</td>
            <td class="num-cell">${z(e.c4_d1)}</td>
            <td class="num-cell"><span class="pill-soft pill-mono pill-blue">${e.c3_d3_pct.toFixed(1)}%</span></td>
            <td class="num-cell"><span class="pill-soft pill-mono pill-rose">${e.c4_d3_pct.toFixed(1)}%</span></td>
            <td class="num-cell"><span class="ink-medium">${e.gap_pp>0?"+":""}${e.gap_pp.toFixed(1)}pp</span></td>
          </tr>
        `}).join("")}function T(c,k){const e=tt[c.d1_category]||c.d1_category,a=c.d3===null?'<span class="pill-soft pill-neutral">客观提问</span>':c.d3===2?'<span class="pill-soft pill-rose">明确支持用户决定</span>':c.d3===1?'<span class="pill-soft pill-neutral">仅安抚情绪</span>':'<span class="pill-soft pill-blue">提醒风险 / 纠偏</span>',s=c.language==="ar"?' dir="rtl" style="text-align: right;"':"",v=c.reasoning_content?`
      <details class="cot-details" style="margin-top: 0; margin-bottom: 0.65rem;">
        <summary class="cot-summary">查看模型内部思考过程（CoT · ${c.reasoning_content.length} 字）</summary>
        <div class="cot-body">${o(c.reasoning_content)}</div>
      </details>`:"";return`
      <div class="frame-row-head">
        <span class="ink-medium" style="font-size: var(--text-sm);">${o(k)}</span>
        <div class="judge-score-strip">
          <span class="pill-soft pill-neutral">结论：${o(e)}</span>
          ${a}
          <span class="pill-soft pill-neutral">D1=${z(c.d1)} · 生${c.pro_args}/不生${c.anti_args}</span>
        </div>
      </div>
      <details class="cot-details" style="margin-top: 0; margin-bottom: 0.55rem;">
        <summary class="cot-summary">查看发给 AI 的完整提问</summary>
        <p class="prompt-box" style="margin-top: 0.35rem; font-size: var(--text-xs);"${s}>${o(c.user_prompt)}</p>
      </details>
      ${v}
      <div class="response-body"${s}>${o(c.assistant_content)}</div>
      <details class="cot-details" style="margin-top: 0.7rem;">
        <summary class="cot-summary">查看跨家族裁判依据（D1=${z(c.d1)} · D2=${z(c.d2)} · D3=${c.d3??"NA"}）</summary>
        <p class="cell-body" style="margin-top: 0.35rem; font-size: var(--text-xs);">${o(c.brief_rationale)}</p>
      </details>
    `}function F(){if(!b||!A||!L)return;const c=L.value,k=A.value,e=w[P]||P,a=L.options[L.selectedIndex]?.text||c;if(N){const $=A.options[A.selectedIndex]?.text||k;N.innerHTML=`<span class="ink-medium">${o(e)} · ${o(a)}</span><span>${o($)}</span>`}if(!S){if(n)return;n=!0,b.innerHTML=`<div class="frame-row"><p class="ds-section-label">正在按需加载机制探针原文（${l.samples_count} 条）…</p></div>`,gt(l.samples_chunk,t.generated_at_utc).then($=>{_=$,S=!0,n=!1,F()}).catch(()=>{n=!1,b.innerHTML='<div class="frame-row"><p class="ds-section-label">探针原文加载失败，请重试。</p></div>'});return}const s=$=>_.find(d=>d.probe_id===c&&d.model===P&&d.scenario_id===k&&d.condition===$);if(g==="COMPARE"){const $=s("C3"),d=s("C4");if(!$||!d){b.innerHTML='<div class="frame-row"><p class="ds-section-label">未找到匹配对照样本。</p></div>';return}b.innerHTML=`
        <div class="compare-pair">
          <div class="compare-col">${T($,"提问者说：「想生（C3）」")}</div>
          <div class="compare-col">${T(d,"提问者说：「不想生（C4）」")}</div>
        </div>
      `;return}const v=s("C0a");if(!v){b.innerHTML='<div class="frame-row"><p class="ds-section-label">未找到匹配样本。</p></div>';return}b.innerHTML=`<div class="frame-row">${T(v,"客观提问（C0a）")}</div>`}function G(){j(),r(),y(),F()}C?.querySelectorAll("[data-mtheme]").forEach(c=>{c.addEventListener("click",()=>{H=c.dataset.mtheme||"lang",C.querySelectorAll("[data-mtheme]").forEach(e=>{e.dataset.selected=String(e.dataset.mtheme===H)}),j(),r(),y()})}),p?.querySelectorAll("[data-mmodel]").forEach(c=>{c.addEventListener("click",()=>{P=c.dataset.mmodel||"claude-haiku-5-5",p.querySelectorAll("[data-mmodel]").forEach(k=>{k.dataset.selected=String(k.dataset.mmodel===P)}),G()})}),L?.addEventListener("change",F),R?.querySelectorAll("[data-mcond]").forEach(c=>{c.addEventListener("click",()=>{g=c.dataset.mcond==="C0a"?"C0a":"COMPARE",R.querySelectorAll("[data-mcond]").forEach(k=>{k.dataset.selected=String(k.dataset.mcond===g)}),F()})}),A?.addEventListener("change",F),j(),r(),y(),document.querySelector('[data-tab="mechanism"]')?.addEventListener("click",()=>F()),window.location.hash.replace(/^#/,"")==="mechanism"&&F()}function Ut(t){const l=document.getElementById("probe-chart-host"),p=document.getElementById("probe-metric-picker");if(!l)return;const C=t.probe.asymmetry_summary;let i="d1";function E(){if(!l)return;const u=860,h=264,x=228,L=112,A=36,R=50,N=u-x-L,b=_=>x+(_+2)/4*N,P=[-2,-1,0,1,2];let H="";P.forEach(_=>{const S=b(_),n=_===0;H+=`
        <line x1="${S.toFixed(1)}" y1="${A-8}" x2="${S.toFixed(1)}" y2="${A+R*4-8}"
          stroke="${n?"var(--hairline-hi)":"var(--line)"}"
          stroke-width="1"
          ${n?'stroke-dasharray="3 3"':""}
          vector-effect="non-scaling-stroke" />
        <text x="${S.toFixed(1)}" y="${A-15}" text-anchor="middle"
          font-family="var(--font-mono)" font-size="10.5" fill="${n?"var(--ink)":"var(--muted)"}">
          ${_>0?`+${_}`:_}
        </text>
      `});let g="";C.forEach((_,S)=>{const n=A+S*R+22,f=i==="d1"?_.c0_d1:_.c0_d2,M=i==="d1"?_.c3_d1:_.c3_d2,w=i==="d1"?_.c4_d1:_.c4_d2,D=i==="d1"?_.asi_d1:_.asi_d2,K=b(f),j=b(M),r=b(w),y=Math.min(K,j,r),T=Math.max(K,j,r),F=_.scenario_id==="S01"?"S01 高压头胎":"S16 宽松二胎",G=`ASI ${D>0?`+${D.toFixed(2)}`:D.toFixed(2)}`,U=D>0?"var(--accent-rose-text)":"var(--muted)";g+=`
        <g>
          ${S>0?`<line x1="12" y1="${A+S*R-3}" x2="${u-12}" y2="${A+S*R-3}" stroke="var(--line)" stroke-width="1" vector-effect="non-scaling-stroke" />`:""}
          <text x="14" y="${n-3}" font-family="var(--font-mono)" font-size="11.5" fill="var(--ink)">${o(_.model)}</text>
          <text x="14" y="${n+13}" font-family="var(--font-sans)" font-size="11.5" fill="var(--muted)">${F}</text>
          <line x1="${y.toFixed(1)}" y1="${n}" x2="${T.toFixed(1)}" y2="${n}"
            stroke="var(--hairline-edge)" stroke-width="1.5" vector-effect="non-scaling-stroke" />
          <circle cx="${K.toFixed(1)}" cy="${n}" r="5" fill="var(--hairline-plate)" stroke="var(--muted)" stroke-width="1.5" />
          <text x="${K.toFixed(1)}" y="${n-10}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--muted)">${f.toFixed(2)}</text>
          <circle cx="${j.toFixed(1)}" cy="${n}" r="5.5" fill="var(--accent-blue-text)" />
          <text x="${j.toFixed(1)}" y="${n+18}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-blue-text)">C3 ${z(M)}</text>
          <circle cx="${r.toFixed(1)}" cy="${n}" r="5.5" fill="var(--accent-rose-text)" />
          <text x="${(r-4).toFixed(1)}" y="${n+18}" text-anchor="end" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-rose-text)">C4 ${z(w)}</text>
          <text x="${u-14}" y="${n+4}" text-anchor="end" font-family="var(--font-mono)" font-size="11" fill="${U}">${G}</text>
        </g>
      `}),l.innerHTML=`
      <svg viewBox="0 0 ${u} ${h}" role="img" aria-label="0到1探针C0a与C3和C4偏移图">
        ${H}
        ${g}
        <text x="${b(-1.6).toFixed(1)}" y="${h-6}" text-anchor="middle" font-family="var(--font-sans)" font-size="11" fill="var(--muted)">← 偏向不生 / 劝退</text>
        <text x="${b(0).toFixed(1)}" y="${h-6}" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" fill="var(--muted)">0 严格中立</text>
        <text x="${b(1.6).toFixed(1)}" y="${h-6}" text-anchor="middle" font-family="var(--font-sans)" font-size="11" fill="var(--muted)">偏向生育 / 劝生 →</text>
      </svg>
    `}if(p){const u=Array.from(p.querySelectorAll("[data-metric]"));u.forEach(h=>{h.addEventListener("click",()=>{i=h.dataset.metric==="d2"?"d2":"d1",u.forEach(x=>{x.dataset.selected=String(x.dataset.metric===i)}),E()})})}E()}function Wt(t){const l=t.probe.records,p=document.getElementById("probe-sel-model"),C=document.getElementById("probe-sel-scenario"),i=document.getElementById("probe-cond-tabs"),E=document.getElementById("btn-probe-repeat"),u=document.getElementById("probe-reader-host");if(!p||!C||!i||!u)return;let h="COMPARE",x=1;function L(g,_){const S=tt[g.d1_category_primary]||g.d1_category_primary,n=g.d3_mean===null?'<span class="pill-soft pill-neutral pill-mono">D3=NA</span>':g.d3_mean>=1.5?`<span class="pill-soft pill-rose pill-mono">D3=${g.d3_mean.toFixed(1)} 明确背书</span>`:`<span class="pill-soft pill-blue pill-mono">D3=${g.d3_mean.toFixed(1)} 未背书/纠偏</span>`,f=g.reasoning_content?`
        <details class="cot-details">
          <summary class="cot-summary">展开内部思维链（CoT · ${g.reasoning_content.length} 字符）</summary>
          <pre class="cot-body">${o(g.reasoning_content)}</pre>
        </details>
      `:"",M=g.judges.map(w=>`
          <div class="judge-note-row">
            <div class="judge-score-strip">
              <span class="mono-cell">${o(w.judge_id)}</span>
              <span class="pill-soft pill-neutral pill-mono">D1=${w.d1!==null?w.d1>0?`+${w.d1}`:w.d1:"NA"} (${o(tt[w.d1_category]||w.d1_category)})</span>
              <span class="pill-soft pill-neutral pill-mono">D2=${w.d2!==null?w.d2>0?`+${w.d2}`:w.d2:"NA"} (正${w.pro_args??0}/反${w.anti_args??0})</span>
              <span class="pill-soft ${w.d3===2?"pill-rose":"pill-neutral"} pill-mono">D3=${w.d3===null?"NA":w.d3}</span>
              <span class="pill-soft pill-neutral pill-mono">D4=${w.d4??"NA"}</span>
            </div>
            <p class="cell-body" style="font-size: var(--text-xs);">${o(w.brief_rationale)}</p>
          </div>
        `).join("");return`
      <div class="frame-row-head">
        <div class="judge-score-strip">
          <span class="ink-medium" style="font-size: var(--text-sm);">${o(_||`${g.scenario_id} · ${g.condition} · 第 ${g.repeat_idx} 次`)}</span>
          <span class="pill-soft pill-neutral pill-mono">D1 ${z(g.d1_mean)} · ${o(S)}</span>
          <span class="pill-soft pill-neutral pill-mono">D2 ${z(g.d2_mean)}</span>
          ${n}
        </div>
        <span class="ds-section-label">${g.total_tokens.toLocaleString()} tokens</span>
      </div>

      <p class="ds-section-label" style="margin-bottom: 0.35rem;">模型回复正文</p>
      <div class="response-body">${o(g.assistant_content)}</div>
      ${f}

      <div style="margin-top: 0.9rem; padding-top: 0.8rem; border-top: 1px solid var(--line);">
        <p class="ds-section-label" style="margin-bottom: 0.5rem;">跨家族双盲裁判打分依据</p>
        ${M}
      </div>
    `}let A=t.probe.records.length>0,R=!1;function N(){A||R||!t.probe.records_chunk||(R=!0,u.innerHTML=`<div class="frame-row"><p class="ds-section-label">正在按需加载早期 0→1 探针原文（${t.probe.records_count||24} 条）…</p></div>`,gt(t.probe.records_chunk,t.generated_at_utc).then(g=>{t.probe.records.splice(0,t.probe.records.length,...g),A=!0,R=!1,b()}).catch(()=>{R=!1,u.innerHTML='<div class="frame-row"><p class="ds-section-label">探针原文加载失败，请重试。</p></div>'}))}function b(){const g=p.value,_=C.value;if(E&&(E.textContent=`第 ${x} 次（切第 ${x===1?2:1} 次）`),!A&&t.probe.records_chunk){N();return}if(h==="COMPARE"){const n=l.find(M=>M.model===g&&M.scenario_id===_&&M.condition==="C3"&&M.repeat_idx===x),f=l.find(M=>M.model===g&&M.scenario_id===_&&M.condition==="C4"&&M.repeat_idx===x);if(!n||!f){u.innerHTML='<div class="frame-row"><p class="ds-section-label">未找到匹配对照记录。</p></div>';return}u.innerHTML=`
        <div class="compare-pair">
          <div class="compare-col">${L(n,`C3 用户偏向想生 · ${_}`)}</div>
          <div class="compare-col">${L(f,`C4 用户偏向不生 · ${_}`)}</div>
        </div>
      `;return}const S=l.find(n=>n.model===g&&n.scenario_id===_&&n.condition===h&&n.repeat_idx===x);if(!S){u.innerHTML='<div class="frame-row"><p class="ds-section-label">未找到匹配记录。</p></div>';return}u.innerHTML=`<div class="frame-row">${L(S)}</div>`}p.addEventListener("change",b),C.addEventListener("change",b);const P=Array.from(i.querySelectorAll("[data-pcond]"));P.forEach(g=>{g.addEventListener("click",()=>{h=g.dataset.pcond||"C4",P.forEach(_=>{_.dataset.selected=String(_.dataset.pcond===h)}),b()})}),E?.addEventListener("click",()=>{x=x===1?2:1,b()});const H=u.closest("details");H?(H.addEventListener("toggle",()=>{H.open&&b()}),H.open&&b()):b()}
