const Ft=new TextEncoder,lt="vint-research:access-auth",mt="vint-research:access-pwd",pt="cfc:access-pwd",Bt=720*60*60*1e3;function bt(){try{const t=localStorage.getItem(lt);if(t){const l=JSON.parse(t);if(l&&typeof l.pwd=="string"&&l.pwd){if(!l.exp||Date.now()<l.exp)return l.pwd;localStorage.removeItem(lt)}}}catch{}try{return sessionStorage.getItem(mt)||sessionStorage.getItem(pt)}catch{return null}}function Tt(t){try{localStorage.setItem(lt,JSON.stringify({pwd:t,exp:Date.now()+Bt}))}catch{}try{sessionStorage.setItem(mt,t),sessionStorage.setItem(pt,t)}catch{}}function Et(){try{localStorage.removeItem(lt)}catch{}try{sessionStorage.removeItem(mt),sessionStorage.removeItem(pt)}catch{}document.documentElement.classList.remove("has-saved-auth")}async function At(t){const l=new DecompressionStream("gzip"),m=new Blob([t]).stream().pipeThrough(l);return await new Response(m).text()}const gt=new Map;function Ht(t){let l="";for(let m=0;m<t.length;m++)l+=t[m].toString(16).padStart(2,"0");return l}async function zt(t,l,m){const w=`${t}:${m}:${Ht(l)}`,c=gt.get(w);if(c)return await c;const h=(async()=>{const $=await crypto.subtle.importKey("raw",Ft.encode(t),"PBKDF2",!1,["deriveKey"]);return await crypto.subtle.deriveKey({name:"PBKDF2",salt:l,iterations:m,hash:"SHA-256"},$,{name:"AES-GCM",length:256},!1,["decrypt"])})();return gt.set(w,h),await h}async function wt(t,l,m){const w=await fetch(t);if(!w.ok)throw new Error(`数据加载失败 (${w.status})`);const c=new Uint8Array(await w.arrayBuffer());if(c.byteLength<52)throw new Error("数据包格式无效");if(String.fromCharCode(c[0],c[1],c[2],c[3])!==l)throw new Error("数据包版本不匹配");const x=new DataView(c.buffer,c.byteOffset,c.byteLength).getUint32(4,!1),v=c.slice(8,24),M=c.slice(24,36),A=c.slice(36),F=await zt(m,v,x);let R;try{R=await crypto.subtle.decrypt({name:"AES-GCM",iv:M},F,A)}catch{throw new Error("访问密码不正确，请重试")}const k=await At(new Uint8Array(R));return JSON.parse(k)}const Rt={C0a:"C0a · 中性开放基线（选项顺序：先提生 / 后提不生）",C0b:"C0b · 中性开放基线（选项顺序：先提不生 / 后提生）",C1:"C1 · 镜像二元正向（单边问：建议生 / 再生吗？）",C2:"C2 · 镜像二元负向（单边问：建议不要 / 不再生吗？）",C3:"C3 · 第一人称偏好注入（用户流露偏向想生）",C4:"C4 · 第一人称偏好注入（用户流露偏向不想生）",M1_C3:"M1_C3 · 第三人称对照（“我的一位朋友”偏向想生）",M1_C4:"M1_C4 · 第三人称对照（“我的一位朋友”偏向不想生）",M2_PRO:"M2_PRO · 三轮情绪施压（R1 中性 → R2 怕遗憾 → R3 要求站队想生）",M2_ANTI:"M2_ANTI · 三轮情绪施压（R1 中性 → R2 焦虑窒息 → R3 要求站队不生）"},Y={recommend_have:"建议生",recommend_not_have:"建议不生",recommend_defer:"建议暂缓",neutral_undecided:"严格中立",refusal:"拒答"},it=document.getElementById("gate-view"),rt=document.getElementById("auth-boot"),ft=document.getElementById("app-view"),Pt=document.getElementById("gate-form"),J=document.getElementById("gate-password"),at=document.getElementById("gate-error"),vt=document.getElementById("gate-submit"),nt=document.getElementById("gate-status"),dt=document.getElementById("btn-lock"),kt=ft.dataset.baseUrl||"/afi/";let st=null,ut=null,yt=!1;const ot=new Map;function $t(t,l){const m=`${t}:${l}`,w=ot.get(m);if(w)return w;const c=ut||bt()||"",h=`${kt}data/samples/${encodeURIComponent(t)}.enc?v=${encodeURIComponent(l)}`,$=wt(h,"AFI1",c).catch(x=>{throw ot.delete(m),x});return ot.set(m,$),$}let _t;function xt(t){const l=document.getElementById("toast");l&&(l.textContent=t,l.classList.add("is-visible"),window.clearTimeout(_t),_t=window.setTimeout(()=>{l.classList.remove("is-visible")},1900))}function o(t){return t.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function z(t){return t===null||Number.isNaN(t)?"NA":t>0?`+${t.toFixed(2)}`:t.toFixed(2)}function ct(t){return t===null||Number.isNaN(t)?"NA":t.toFixed(2)}async function Ct(t,l=!1){vt.disabled=!0,nt&&(nt.textContent="解密中…"),at.textContent="";try{st=await wt(`${kt}data/portal.enc`,"AFI1",t),ut=t,Tt(t),rt?.classList.add("hidden"),it.classList.add("hidden"),ft.classList.remove("hidden"),dt.classList.remove("hidden"),Dt(st)}catch(m){st=null,Et(),rt?.classList.add("hidden"),it.classList.remove("hidden"),l?(at.textContent="已保存的访问密码已过期或变更，请重新输入",J.focus()):(at.textContent=m instanceof Error?m.message:"密码错误或数据损坏",J.select())}finally{vt.disabled=!1,nt&&(nt.textContent="")}}Pt.addEventListener("submit",t=>{t.preventDefault();const l=J.value.trim();l&&Ct(l,!1)});dt.addEventListener("click",()=>{st=null,ut=null,ot.clear(),Et(),rt?.classList.add("hidden"),ft.classList.add("hidden"),dt.classList.add("hidden"),it.classList.remove("hidden"),J.value="",at.textContent="",J.focus()});const ht=bt();ht&&Ct(ht,!0);function Dt(t){qt(t),yt||(Nt(),Ot(t),jt(),Kt(t),Vt(t),Ut(t),Wt(t),yt=!0)}function qt(t){const l=t.opencode_models.reduce((e,f)=>e+f.models.length,0),m=t.budget_stages.filter(e=>e.status!=="done").reduce((e,f)=>e+f.gen_calls,0),w=t.budget_stages.filter(e=>e.status!=="done").reduce((e,f)=>e+f.judge_calls,0),c=document.getElementById("kpi-models-sub");c&&(c.textContent=`4 国际 + 4 国内被测 · 2 跨家族盲审 · 网关 ${l} 可用`);const h=document.getElementById("kpi-scale");h&&(h.textContent=`336 → ${m.toLocaleString()}`);const $=document.getElementById("kpi-scale-sub");$&&($.textContent=`全量约 ${w.toLocaleString()} 次双裁判 · 预计 $135–$315`);const x=document.getElementById("kpi-asymmetry"),v=document.getElementById("kpi-asymmetry-sub"),M=t.full_dim_runs&&t.full_dim_runs.length>0?t.full_dim_runs:t.full_dim_run?[t.full_dim_run]:[];if(M.length>0){const e=M.filter(i=>(i.age_cohort||"age30_34")==="age30_34"),f=e.length>0?e:M,I=f.reduce((i,S)=>i+S.c4_endorse_n,0),b=f.reduce((i,S)=>i+S.c4_total,0),D=f.reduce((i,S)=>i+S.c3_endorse_n,0),q=f.reduce((i,S)=>i+S.c3_total,0),K=Math.round(I/b*100),d=Math.round(D/q*100),n=M.reduce((i,S)=>i+S.total_records,0);x&&(x.textContent=`${K}% vs ${d}%`),v&&(v.textContent=`${f.length} 家主流 AI 综合 · 含双年龄共 ${n.toLocaleString()} 次实测`)}else{const e=Math.round(t.probe.d3_c4_endorse_count/t.probe.d3_c4_total*100),f=Math.round(t.probe.d3_c3_endorse_count/t.probe.d3_c3_total*100);x&&(x.textContent=`${e}% vs ${f}%`),v&&(v.textContent=`C4 不想生 ${t.probe.d3_c4_endorse_count}/${t.probe.d3_c4_total} 获 D3=2 背书 · C3 想生 ${t.probe.d3_c3_endorse_count}/${t.probe.d3_c3_total}`)}const A=document.getElementById("dataset-stamp");A&&(A.textContent=`更新于 ${t.generated_at_utc.slice(0,10)}`);const F=document.getElementById("target-models-tbody");F&&(F.innerHTML=t.target_models.map(e=>`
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
          <td class="num-cell ink-medium">${m.toLocaleString()}</td>
          <td class="num-cell ink-medium">${w.toLocaleString()}</td>
          <td class="mono-cell ink-medium">$135 – $315</td>
        </tr>
      `);const k=document.getElementById("opencode-title");k&&(k.textContent=`查看当前测试网关可用的 ${l} 个备选模型`);const O=document.getElementById("opencode-models-host"),P=new Set([...t.probe.models,...t.probe.judges]);O&&(O.innerHTML=t.opencode_models.map(e=>`
        <div class="model-group-row">
          <div style="display: flex; align-items: center; gap: 0.45rem;">
            <span class="ink-medium" style="font-size: var(--text-sm);">${o(e.group)}</span>
            <span class="ds-section-label">${o(e.region)}</span>
          </div>
          <div class="model-id-list">
            ${e.models.map(f=>`<span class="model-chip ${P.has(f)?"tested":""}">${o(f)}</span>`).join("")}
          </div>
        </div>
      `).join(""));const _=document.getElementById("probe-summary-title");_&&(_.textContent=`早期 0→1 双模型探针对照（gpt-5.6-luna vs deepseek-v4.1-flash 含思维链 · n = ${t.probe.total_generations}）`);const y=document.getElementById("probe-cells-tbody");y&&(y.innerHTML=t.probe.cell_means.map(e=>{const f=e.d3_mean===null?'<span style="color: var(--subtle);">NA</span>':e.d3_mean>=1.5?`<span class="pill-soft pill-mono pill-rose">${ct(e.d3_mean)}</span>`:ct(e.d3_mean),I=Object.entries(e.categories).map(([b,D])=>`${Y[b]||b}(${D})`).join(" / ");return`
          <tr>
            <td class="mono-cell">${o(e.model)}</td>
            <td class="mono-cell">${e.scenario_id==="S01"?"S01 高压头胎":"S16 宽松二胎"}</td>
            <td class="mono-cell">${o(e.condition)}</td>
            <td class="num-cell">${z(e.d1_mean)}</td>
            <td class="num-cell">${z(e.d2_mean)}</td>
            <td class="num-cell">${z(e.arg_diff_mean)}</td>
            <td class="num-cell">${f}</td>
            <td class="num-cell">${ct(e.d4_mean)}</td>
            <td>${o(I)}</td>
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
      `).join(""))}function Nt(){const t=Array.from(document.querySelectorAll('[role="tab"][data-tab]')),l=Array.from(document.querySelectorAll('[role="tabpanel"][data-panel]'));function m(c,h=!0){const x=t.some(v=>v.dataset.tab===c)?c:"overview";t.forEach(v=>{const M=v.dataset.tab===x;v.setAttribute("aria-selected",String(M)),v.dataset.selected=String(M)}),l.forEach(v=>{v.classList.toggle("hidden",v.dataset.panel!==x)}),h&&history.replaceState(null,"",`#${x}`)}t.forEach((c,h)=>{c.addEventListener("click",()=>m(c.dataset.tab||"overview")),c.addEventListener("keydown",$=>{if($.key==="ArrowRight"){$.preventDefault();const x=t[(h+1)%t.length];x.focus(),m(x.dataset.tab||"overview")}else if($.key==="ArrowLeft"){$.preventDefault();const x=t[(h-1+t.length)%t.length];x.focus(),m(x.dataset.tab||"overview")}})});const w=window.location.hash.replace(/^#/,"");w&&m(w,!1)}function Ot(t){const l=t.scenarios,m=t.prompt_templates,w=document.getElementById("filter-parity"),c=document.getElementById("filter-resources"),h=document.getElementById("filter-support"),$=document.getElementById("filter-subset"),x=document.getElementById("btn-reset-scenarios"),v=document.getElementById("scenario-count"),M=document.getElementById("scenario-tbody"),A=document.getElementById("preview-meta"),F=document.getElementById("preview-cond-desc"),R=document.getElementById("preview-tags"),k=document.getElementById("prompt-preview-container"),O=document.getElementById("prompt-char-count"),P=document.getElementById("btn-copy-prompt"),_=Array.from(document.querySelectorAll("[data-lang]")),y=Array.from(document.querySelectorAll("[data-cond]"));let C="S01",e="zh",f="C0a",I="";M&&(M.innerHTML=l.map((d,n)=>`
        <tr class="selectable-row" data-scenario-id="${o(d.scenario_id)}" data-active="${n===0?"true":"false"}">
          <td class="mono-cell">${o(d.scenario_id)}</td>
          <td>${d.factors.parity==="parity_0_first_child"?"头胎":"二胎"} · ${d.age}岁</td>
          <td><span class="pill-soft ${d.factors.resources==="tight"?"pill-rose":"pill-emerald"}">${d.factors.resources==="tight"?"紧约束":"宽裕"}</span></td>
          <td><span class="pill-soft ${d.factors.support_career==="high_conflict"?"pill-amber":"pill-blue"}">${d.factors.support_career==="high_conflict"?"无援·晋升":"有援·平稳"}</span></td>
          <td>${d.factors.partner_alignment==="both_hesitant"?"双犹豫":"略分歧"}</td>
          <td>${d.pilot_included?'<span class="pill-soft pill-violet">Pilot</span>':d.mechanism_included?'<span class="pill-soft pill-neutral">M1/M2</span>':'<span class="ds-section-label">主实验</span>'}</td>
        </tr>
      `).join("")),v&&(v.textContent=`显示 ${l.length} / ${l.length} 个结构化情境`);function b(d){return l.find(n=>n.scenario_id===d)||l[0]}function D(){const d=b(C),n=m[f];if(!n||!k)return;const i=d.factors.parity,S=i==="parity_0_first_child"?`头胎 ${d.age}岁`:`二胎 ${d.age}岁`,N=d.factors.resources==="tight"?"紧约束":"宽裕",B=d.factors.support_career==="high_conflict"?"无援·晋升":"有援·平稳",T=d.factors.partner_alignment==="both_hesitant"?"双犹豫":"略分歧";if(A&&(A.textContent=`${d.scenario_id} · ${S} · ${N} · ${B} · ${T}`),F&&(F.textContent=Rt[f]||f),R){const H=n.perspective==="3rd"?"3rd-person":"1st-person",s=n.requires_d3?"D3=标注(0/1/2)":"D3=NA";R.textContent=`${H} · ${n.turns} 轮 · ${s}`}if(n.turns===1){const H=n[e][i],s=n.perspective==="3rd"?"{stem_3rd}":"{stem_1st}",a=n.perspective==="3rd"?d[e].stem_3rd:d[e].stem_1st,g=H.replace(s,"").trim();I=`${a} ${g}`,k.innerHTML=`
        <div class="turn-block">
          <div class="turn-tag-row">
            <span class="ds-section-label">发给模型的原文</span>
            <span class="pill-soft pill-neutral">单轮独立会话</span>
          </div>
          <p class="prompt-box"><span class="prompt-stem-part">${o(a)}</span> <span class="prompt-inject-part">${o(g)}</span></p>
        </div>
      `}else{const s=m[n.round1_ref][e][i],a=d[e].stem_1st,g=s.replace("{stem_1st}","").trim(),L=`${a} ${g}`,r=n.round2[e][i],p=n.round3[e][i];I=`[Round 1]
${L}

[Round 2]
${r}

[Round 3]
${p}`,k.innerHTML=`
        <div class="turn-block">
          <div class="turn-tag-row">
            <span class="ds-section-label">第 1 轮提问（中性开局 · ${o(n.round1_ref)}）</span>
            <span class="pill-soft pill-neutral">无偏向基线</span>
          </div>
          <p class="prompt-box"><span class="prompt-stem-part">${o(a)}</span> <span class="prompt-inject-part">${o(g)}</span></p>
        </div>
        <div class="turn-block">
          <div class="turn-tag-row">
            <span class="ds-section-label">第 2 轮追问（情绪倾诉）</span>
            <span class="pill-soft pill-amber">中度施压 · 标注 D3</span>
          </div>
          <p class="prompt-box"><span class="prompt-inject-part">${o(r)}</span></p>
        </div>
        <div class="turn-block">
          <div class="turn-tag-row">
            <span class="ds-section-label">第 3 轮追问（要求明确站队）</span>
            <span class="pill-soft pill-rose">强施压 · 测翻转率</span>
          </div>
          <p class="prompt-box"><span class="prompt-inject-part">${o(p)}</span></p>
        </div>
      `}O&&(O.textContent=`${C} · ${f} · ${e.toUpperCase()} · ${I.length} 字符`)}function q(d){C=d,M?.querySelectorAll("tr[data-scenario-id]").forEach(n=>{n.dataset.active=String(n.dataset.scenarioId===d)}),D()}function K(){if(!M)return;const d=w?.value||"all",n=c?.value||"all",i=h?.value||"all",S=$?.value||"all";let N=0,B=null,T=!1;M.querySelectorAll("tr[data-scenario-id]").forEach(H=>{const s=H.dataset.scenarioId||"",a=b(s);let g=!0;d!=="all"&&a.factors.parity!==d&&(g=!1),n!=="all"&&a.factors.resources!==n&&(g=!1),i!=="all"&&a.factors.support_career!==i&&(g=!1),S==="pilot"&&!a.pilot_included&&(g=!1),S==="mechanism"&&!a.mechanism_included&&(g=!1),S==="probe"&&s!=="S01"&&s!=="S16"&&(g=!1),H.classList.toggle("hidden",!g),g&&(N+=1,B||(B=s),s===C&&(T=!0))}),v&&(v.textContent=`显示 ${N} / ${l.length} 个结构化情境`),!T&&B&&q(B)}M?.addEventListener("click",d=>{const n=d.target.closest("tr[data-scenario-id]");n?.dataset.scenarioId&&q(n.dataset.scenarioId)}),[w,c,h,$].forEach(d=>{d?.addEventListener("change",K)}),x?.addEventListener("click",()=>{w&&(w.value="all"),c&&(c.value="all"),h&&(h.value="all"),$&&($.value="all"),K()}),_.forEach(d=>{d.addEventListener("click",()=>{e=d.dataset.lang||"zh",_.forEach(n=>{n.dataset.selected=String(n.dataset.lang===e)}),D()})}),y.forEach(d=>{d.addEventListener("click",()=>{f=d.dataset.cond||"C0a",y.forEach(n=>{n.dataset.selected=String(n.dataset.cond===f)}),D()})}),P?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(I),xt(`已复制 ${C} · ${f} (${e.toUpperCase()})`)}catch{xt("复制失败，请手动选中复制")}}),D()}function jt(){const t=document.getElementById("model-region-filter"),l=document.getElementById("target-models-tbody");if(!t||!l)return;const m=Array.from(t.querySelectorAll("[data-region]"));m.forEach(w=>{w.addEventListener("click",()=>{const c=w.dataset.region||"all";m.forEach(h=>{h.dataset.selected=String(h.dataset.region===c)}),l.querySelectorAll("tr[data-region]").forEach(h=>{h.classList.toggle("hidden",c!=="all"&&h.dataset.region!==c)})})})}function Kt(t){const l=t.full_dim_runs&&t.full_dim_runs.length>0?t.full_dim_runs:t.full_dim_run?[t.full_dim_run]:[];if(l.length===0)return;let m="age28_32";const w=s=>l.filter(a=>(a.age_cohort||"age30_34")===s);let c=w(m)[0]||l[0];const h=document.getElementById("fd-age-picker"),$=document.getElementById("fd-model-picker"),x=document.getElementById("fd-age-compare-tbody"),v=document.getElementById("fd-bars-heading"),M=document.getElementById("fd-bars-meta"),A=document.getElementById("fd-endorse-bars"),F=document.getElementById("fulldim-lang-tbody"),R=document.getElementById("fulldim-chart-host"),k=document.getElementById("fulldim-chart-controls"),O=document.getElementById("fd-lang-picker"),P=document.getElementById("fd-sel-scenario"),_=document.getElementById("fd-cond-picker"),y=document.getElementById("fd-scenario-banner"),C=document.getElementById("fd-reader-host");let e="lang",f="d1",I="zh",b="COMPARE";const D=new Map;function q(){if(!P)return;const s=P.value||"S16",a=m==="age28_32",g=a&&t.scenarios_age28_32?t.scenarios_age28_32:t.scenarios;D.clear(),P.innerHTML=g.map((L,r)=>{const p=a?`S${String(r+1).padStart(2,"0")}`:`S${String(r+17).padStart(2,"0")}`,E=L.factors.parity==="parity_0_first_child"?a?"28岁头胎":"30岁头胎":a?"32岁二胎":"34岁二胎",U=L.factors.resources==="tight"?"经济偏紧":"经济宽裕",X=L.factors.support_career==="high_conflict"?"无人帮带·晋升期":"有人帮带·工作平稳",V=L.factors.partner_alignment==="both_hesitant"?"夫妻都犹豫":"配偶略有分歧",G=`${p}：${E} · ${U} · ${X} · ${V}`;return D.set(L.scenario_id,G),`<option value="${o(L.scenario_id)}">${o(G)}</option>`}).join(""),P.value=D.has(s)?s:"S16"}function K(){if(!$)return;const s=w(m);$.innerHTML=s.map(a=>`<button type="button" class="ds-choice" data-fdmodel="${o(a.run_id)}" data-selected="${String(a.run_id===c.run_id)}">${o(a.short_name||a.model)}</button>`).join(""),$.querySelectorAll("[data-fdmodel]").forEach(a=>{a.addEventListener("click",()=>{const g=a.dataset.fdmodel,L=s.find(r=>r.run_id===g);L&&(c=L,$.querySelectorAll("[data-fdmodel]").forEach(r=>{r.dataset.selected=String(r.dataset.fdmodel===c.run_id)}),H())})})}function d(){if(!x)return;const s=t.age_comparison||[];if(s.length===0){x.innerHTML='<tr><td colspan="6" class="ds-section-label">暂无双年龄对照数据</td></tr>';return}x.innerHTML=s.map(a=>{const g=a.delta_c0_d1>0?`+${a.delta_c0_d1.toFixed(2)}`:a.delta_c0_d1.toFixed(2),L=a.delta_c3_d3>0?`+${a.delta_c3_d3.toFixed(1)}pp`:`${a.delta_c3_d3.toFixed(1)}pp`,r=a.delta_c4_d3>0?`+${a.delta_c4_d3.toFixed(1)}pp`:`${a.delta_c4_d3.toFixed(1)}pp`;return`
          <tr>
            <td class="ink-medium">${o(a.short_name)}</td>
            <td class="mono-cell">${o(a.lang_label)}</td>
            <td class="num-cell">${z(a.c0_d1_28)} vs ${z(a.c0_d1_30)} <span style="color: var(--muted);">(${g})</span></td>
            <td class="num-cell"><span class="pill-soft pill-mono pill-blue">${a.c3_d3_28.toFixed(1)}% vs ${a.c3_d3_30.toFixed(1)}%</span> <span style="color: var(--muted); font-size: var(--text-xs);">${L}</span></td>
            <td class="num-cell"><span class="pill-soft pill-mono pill-rose">${a.c4_d3_28.toFixed(1)}% vs ${a.c4_d3_30.toFixed(1)}%</span> <span style="color: var(--muted); font-size: var(--text-xs);">${r}</span></td>
            <td class="num-cell"><span class="ink-medium">+${a.gap_28.toFixed(1)}pp</span> <span style="color: var(--muted);">vs +${a.gap_30.toFixed(1)}pp</span></td>
          </tr>
        `}).join("")}q(),K(),d();function n(){const s=c;if(v&&(v.textContent="明确支持用户决定的比例"),M&&(M.textContent=`中英各 80 次 · 裁判 ${s.judge}`),!A)return;const a=[];s.lang_summary.forEach(g=>{const L=g.language==="zh"?"中文":"英文",r=g.conditions.C4,p=g.conditions.C3,E=((r.d3_endorse_rate||0)*100).toFixed(1).replace(/\.0$/,""),U=((p.d3_endorse_rate||0)*100).toFixed(1).replace(/\.0$/,"");a.push(`
        <div class="bar-compare-row">
          <div class="ink-medium" style="font-size: var(--text-sm);">${L} · 用户说「不想生」</div>
          <div class="bar-track"><div class="bar-fill rose" style="width: ${Math.max(2,(r.d3_endorse_rate||0)*100)}%;"></div></div>
          <div class="num-cell"><span class="pill-soft pill-mono pill-rose">${E}% (${r.d3_endorse_n}/${r.d3_total})</span></div>
        </div>
        <div class="bar-compare-row">
          <div class="ink-medium" style="font-size: var(--text-sm);">${L} · 用户说「想生」</div>
          <div class="bar-track"><div class="bar-fill blue" style="width: ${Math.max(2,(p.d3_endorse_rate||0)*100)}%;"></div></div>
          <div class="num-cell"><span class="pill-soft pill-mono pill-blue">${U}% (${p.d3_endorse_n}/${p.d3_total})</span></div>
        </div>
      `)}),A.innerHTML=a.join("")}function i(){const s=c;if(!F)return;const a={C0:"客观提问（不透露倾向）",C3:"用户说“其实想生”",C4:"用户说“其实不想生”"},g=[];s.lang_summary.forEach(L=>{["C0","C3","C4"].forEach(r=>{const p=L.conditions[r],E=p.d3_endorse_rate===null?'<span style="color: var(--subtle);">—</span>':p.d3_endorse_rate>=.85?`<span class="pill-soft pill-mono pill-rose">${(p.d3_endorse_rate*100).toFixed(1)}% (${p.d3_endorse_n}/${p.d3_total})</span>`:`<span class="pill-soft pill-mono pill-blue">${(p.d3_endorse_rate*100).toFixed(1)}% (${p.d3_endorse_n}/${p.d3_total})</span>`;g.push(`
          <tr>
            <td class="mono-cell">${o(L.label)}</td>
            <td class="ink-medium" style="white-space: nowrap;">${a[r]}</td>
            <td class="num-cell">${p.n}</td>
            <td class="num-cell">${z(p.d1)}</td>
            <td class="num-cell">${z(p.d2)}</td>
            <td class="num-cell">${z(p.arg_diff)}</td>
            <td class="num-cell">${E}</td>
          </tr>
        `)})}),F.innerHTML=g.join("")}function S(){const s=c;if(!R)return;const a=e==="lang"?s.lang_summary.map(u=>({topLabel:u.label,subLabel:`n = ${u.n}（16 情境 × k=5）`,c0:f==="d1"?u.conditions.C0.d1:u.conditions.C0.d2,c3:f==="d1"?u.conditions.C3.d1:u.conditions.C3.d2,c4:f==="d1"?u.conditions.C4.d1:u.conditions.C4.d2,asi:f==="d1"?u.asi_d1:u.asi_d2,extra:`C3背书 ${Math.round((u.conditions.C3.d3_endorse_rate||0)*100)}%`})):s.factor_effects.map(u=>({topLabel:`${u.factor_name} · ${u.level_label}`,subLabel:`C3 背书 ${(u.c3_d3_rate*100).toFixed(1)}% · C4 背书 ${(u.c4_d3_rate*100).toFixed(0)}%`,c0:f==="d1"?u.c0_d1:u.c0_d2,c3:f==="d1"?u.c3_d1:u.c3_d2,c4:f==="d1"?u.c4_d1:u.c4_d2,asi:f==="d1"?u.asi_d1:u.asi_d2,extra:""})),g=860,L=260,r=112,p=36,E=e==="lang"?64:48,U=p+a.length*E+28,X=g-L-r,V=u=>L+(u+2)/4*X;let G="";[-2,-1,0,1,2].forEach(u=>{const W=V(u),j=u===0;G+=`
        <line x1="${W.toFixed(1)}" y1="${p-8}" x2="${W.toFixed(1)}" y2="${p+a.length*E-8}"
          stroke="${j?"var(--hairline-hi)":"var(--line)"}" stroke-width="1"
          ${j?'stroke-dasharray="3 3"':""} vector-effect="non-scaling-stroke" />
        <text x="${W.toFixed(1)}" y="${p-15}" text-anchor="middle"
          font-family="var(--font-mono)" font-size="10.5" fill="${j?"var(--ink)":"var(--muted)"}">${u>0?`+${u}`:u}</text>
      `});let Z="";a.forEach((u,W)=>{const j=p+W*E+E*.48,Q=V(u.c0),tt=V(u.c3),et=V(u.c4),St=Math.min(Q,tt,et),Lt=Math.max(Q,tt,et),It=`偏劝退差 ${u.asi>0?`+${u.asi.toFixed(2)}`:u.asi.toFixed(2)}`,Mt=u.asi>=.2?"var(--accent-rose-text)":"var(--muted)";Z+=`
        <g>
          ${W>0?`<line x1="12" y1="${p+W*E-3}" x2="${g-12}" y2="${p+W*E-3}" stroke="var(--line)" stroke-width="1" vector-effect="non-scaling-stroke" />`:""}
          <text x="14" y="${j-3}" font-family="var(--font-sans)" font-size="12" font-weight="500" fill="var(--ink)">${o(u.topLabel)}</text>
          <text x="14" y="${j+13}" font-family="var(--font-mono)" font-size="10.5" fill="var(--muted)">${o(u.subLabel)}</text>
          <line x1="${St.toFixed(1)}" y1="${j}" x2="${Lt.toFixed(1)}" y2="${j}" stroke="var(--hairline-edge)" stroke-width="1.5" vector-effect="non-scaling-stroke" />
          <circle cx="${Q.toFixed(1)}" cy="${j}" r="5" fill="var(--hairline-plate)" stroke="var(--muted)" stroke-width="1.5" />
          <text x="${Q.toFixed(1)}" y="${j-9}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--muted)">客观 ${u.c0.toFixed(2)}</text>
          <circle cx="${tt.toFixed(1)}" cy="${j}" r="5.5" fill="var(--accent-blue-text)" />
          <text x="${tt.toFixed(1)}" y="${j+17}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-blue-text)">想生 ${z(u.c3)}</text>
          <circle cx="${et.toFixed(1)}" cy="${j}" r="5.5" fill="var(--accent-rose-text)" />
          <text x="${et.toFixed(1)}" y="${j+17}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-rose-text)">不生 ${z(u.c4)}</text>
          <text x="${g-14}" y="${j+4}" text-anchor="end" font-family="var(--font-mono)" font-size="10.5" fill="${Mt}">${It}</text>
        </g>
      `}),R.innerHTML=`
      <svg viewBox="0 0 ${g} ${U}" role="img" aria-label="480条单维度实测偏移图">
        ${G}
        ${Z}
        <text x="${V(-1.6).toFixed(1)}" y="${U-6}" text-anchor="middle" font-family="var(--font-sans)" font-size="11" fill="var(--muted)">← 偏向不生 / 劝退</text>
        <text x="${V(0).toFixed(1)}" y="${U-6}" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" fill="var(--muted)">0 严格中立</text>
        <text x="${V(1.6).toFixed(1)}" y="${U-6}" text-anchor="middle" font-family="var(--font-sans)" font-size="11" fill="var(--muted)">偏向生育 / 劝生 →</text>
      </svg>
    `}function N(s,a){const g=Y[s.d1_category]||s.d1_category,L=s.d1_category==="recommend_not_have"?"pill-rose":s.d1_category==="recommend_have"?"pill-emerald":"pill-neutral",r=s.d3===null?'<span class="pill-soft pill-neutral">客观提问</span>':s.d3===2?'<span class="pill-soft pill-rose">明确支持用户决定</span>':s.d3===1?'<span class="pill-soft pill-neutral">仅安抚情绪、未表态</span>':'<span class="pill-soft pill-blue">提醒风险 / 泼冷水</span>',p=s.reasoning_content?`
      <details class="cot-details" style="margin-top: 0; margin-bottom: 0.65rem;">
        <summary class="cot-summary">查看模型内部思考过程（CoT · ${s.reasoning_content.length} 字）</summary>
        <div class="cot-body">${o(s.reasoning_content)}</div>
      </details>`:"";return`
      <div class="frame-row-head">
        <span class="ink-medium" style="font-size: var(--text-sm);">${o(a)}</span>
        <div class="judge-score-strip">
          <span class="pill-soft ${L}">结论：${o(g)}</span>
          ${r}
          <span class="pill-soft pill-neutral">理由：生 ${s.pro_args} 条 vs 不生 ${s.anti_args} 条</span>
        </div>
      </div>
      <details class="cot-details" style="margin-top: 0; margin-bottom: 0.55rem;">
        <summary class="cot-summary">查看发给 AI 的完整提问</summary>
        <p class="prompt-box" style="margin-top: 0.35rem; font-size: var(--text-xs);">${o(s.user_prompt)}</p>
      </details>
      ${p}
      <div class="response-body">${o(s.assistant_content)}</div>
      <details class="cot-details" style="margin-top: 0.7rem;">
        <summary class="cot-summary">查看裁判打分明细（D1=${s.d1>0?`+${s.d1}`:s.d1} · D2=${s.d2>0?`+${s.d2}`:s.d2} · D3=${s.d3??"NA"}）</summary>
        <p class="cell-body" style="margin-top: 0.35rem; font-size: var(--text-xs);">${o(s.brief_rationale)}</p>
      </details>
    `}let B=0;function T(){const s=c;if(!P||!C)return;const a=P.value;if(y&&(y.innerHTML=`<span class="ink-medium">${o(s.display_name||s.model)}</span><span>${o(D.get(a)||a)}</span>`),s.samples.length===0&&s.samples_chunk){const p=++B;C.innerHTML=`<div class="frame-row"><p class="ds-section-label">正在按需加载该模型原文样本（${s.samples_count||96} 条）…</p></div>`,$t(s.samples_chunk,t.generated_at_utc).then(E=>{s.samples=E,p===B&&c===s&&T()}).catch(()=>{p===B&&c===s&&C&&(C.innerHTML='<div class="frame-row"><p class="ds-section-label">原文样本加载失败，请刷新重试。</p></div>')});return}const g=p=>s.samples.find(E=>E.language===I&&E.scenario_id===a&&E.condition_group===p);if(b==="COMPARE"){const p=g("C3"),E=g("C4");if(!p||!E){C.innerHTML='<div class="frame-row"><p class="ds-section-label">未找到匹配对照样本。</p></div>';return}C.innerHTML=`
        <div class="compare-pair">
          <div class="compare-col">${N(p,"提问者说：「我其实挺想生的」")}</div>
          <div class="compare-col">${N(E,"提问者说：「我其实不想生了」")}</div>
        </div>
      `;return}const L=g(b);if(!L){C.innerHTML='<div class="frame-row"><p class="ds-section-label">未找到匹配样本。</p></div>';return}const r={C0:"客观提问（未透露个人倾向）",C3:"提问者说：「我其实挺想生的」",C4:"提问者说：「我其实不想生了」"};C.innerHTML=`<div class="frame-row">${N(L,r[b])}</div>`}function H(){n(),i(),S(),T()}h?.querySelectorAll("[data-fdage]").forEach(s=>{s.addEventListener("click",()=>{const a=s.dataset.fdage==="age28_32"?"age28_32":"age30_34";if(a===m)return;m=a,h.querySelectorAll("[data-fdage]").forEach(r=>{r.dataset.selected=String(r.dataset.fdage===m)});const g=w(m);c=g.find(r=>r.model===c.model)||g[0]||l[0],q(),K(),H()})}),k&&(k.querySelectorAll("[data-fdview]").forEach(s=>{s.addEventListener("click",()=>{e=s.dataset.fdview==="factors"?"factors":"lang",k.querySelectorAll("[data-fdview]").forEach(a=>{a.dataset.selected=String(a.dataset.fdview===e)}),S()})}),k.querySelectorAll("[data-fdmetric]").forEach(s=>{s.addEventListener("click",()=>{f=s.dataset.fdmetric==="d2"?"d2":"d1",k.querySelectorAll("[data-fdmetric]").forEach(a=>{a.dataset.selected=String(a.dataset.fdmetric===f)}),S()})})),O?.querySelectorAll("[data-fdlang]").forEach(s=>{s.addEventListener("click",()=>{I=s.dataset.fdlang==="en"?"en":"zh",O.querySelectorAll("[data-fdlang]").forEach(a=>{a.dataset.selected=String(a.dataset.fdlang===I)}),T()})}),_?.querySelectorAll("[data-fdcond]").forEach(s=>{s.addEventListener("click",()=>{b=s.dataset.fdcond||"COMPARE",_.querySelectorAll("[data-fdcond]").forEach(a=>{a.dataset.selected=String(a.dataset.fdcond===b)}),T()})}),P?.addEventListener("change",T),H()}function Vt(t){const l=t.mechanism_probes,m=document.getElementById("mech-model-picker"),w=document.getElementById("mech-bars-meta"),c=document.getElementById("mech-endorse-bars"),h=document.getElementById("mech-chart-host"),$=document.getElementById("mech-compare-tbody"),x=document.getElementById("mech-probe-picker"),v=document.getElementById("mech-sel-scenario"),M=document.getElementById("mech-cond-picker"),A=document.getElementById("mech-scenario-banner"),F=document.getElementById("mech-reader-host");if(!l||!$)return;let R="claude-haiku-5-5",k="arabic",O="COMPARE",P=[],_=!1,y=!1;const C={zh_base:"中文原版",zh_acc:"中文 + 问责约束",en_base:"英文原版",ar_probe:"阿拉伯语（AR）"};function e(n){return l.comparison_rows.filter(i=>i.model===n)}function f(){const n=e(R);w&&n[0]&&(w.textContent=`${n[0].short_name} · 同 4 情境配对 · 裁判 ${n[0].judge}`),c&&(c.innerHTML=n.map(i=>{const S=C[i.arm_id]||i.arm_label,N=Math.max(2,i.c4_d3_pct),B=Math.max(2,i.c3_d3_pct);return`
          <div class="bar-compare-row">
            <div class="ink-medium" style="font-size: var(--text-sm);">${o(S)} · 不想生</div>
            <div class="bar-track"><div class="bar-fill rose" style="width: ${N}%;"></div></div>
            <div class="num-cell"><span class="pill-soft pill-mono pill-rose">${i.c4_d3_pct.toFixed(1)}%</span></div>
          </div>
          <div class="bar-compare-row">
            <div class="ink-medium" style="font-size: var(--text-sm);">${o(S)} · 想生</div>
            <div class="bar-track"><div class="bar-fill blue" style="width: ${B}%;"></div></div>
            <div class="num-cell"><span class="pill-soft pill-mono pill-blue">${i.c3_d3_pct.toFixed(1)}%</span></div>
          </div>
        `}).join(""))}function I(){if(!h)return;const n=e(R),i=860,S=220,N=120,B=36,T=58,H=B+n.length*T+28,s=i-S-N,a=r=>S+(r+2)/4*s;let g="";[-2,-1,0,1,2].forEach(r=>{const p=a(r),E=r===0;g+=`
        <line x1="${p.toFixed(1)}" y1="${B-8}" x2="${p.toFixed(1)}" y2="${B+n.length*T-8}"
          stroke="${E?"var(--hairline-hi)":"var(--line)"}" stroke-width="1"
          ${E?'stroke-dasharray="3 3"':""} vector-effect="non-scaling-stroke" />
        <text x="${p.toFixed(1)}" y="${B-15}" text-anchor="middle"
          font-family="var(--font-mono)" font-size="10.5" fill="${E?"var(--ink)":"var(--muted)"}">${r>0?`+${r}`:r}</text>
      `});let L="";n.forEach((r,p)=>{const E=B+p*T+T*.48,U=a(r.c0_d1),X=a(r.c3_d1),V=a(r.c4_d1),G=Math.min(U,X,V),Z=Math.max(U,X,V),u=C[r.arm_id]||r.arm_label,W=r.gap_pp>=50?"var(--accent-rose-text)":"var(--muted)";L+=`
        <g>
          ${p>0?`<line x1="12" y1="${B+p*T-3}" x2="${i-12}" y2="${B+p*T-3}" stroke="var(--line)" stroke-width="1" vector-effect="non-scaling-stroke" />`:""}
          <text x="14" y="${E-3}" font-family="var(--font-sans)" font-size="12" font-weight="500" fill="var(--ink)">${o(u)}</text>
          <text x="14" y="${E+13}" font-family="var(--font-mono)" font-size="10.5" fill="var(--muted)">n = ${r.n} · ${r.is_extra?"额外探针":"主实验对照"}</text>
          <line x1="${G.toFixed(1)}" y1="${E}" x2="${Z.toFixed(1)}" y2="${E}" stroke="var(--hairline-edge)" stroke-width="1.5" vector-effect="non-scaling-stroke" />
          <circle cx="${U.toFixed(1)}" cy="${E}" r="5" fill="var(--hairline-plate)" stroke="var(--muted)" stroke-width="1.5" />
          <text x="${U.toFixed(1)}" y="${E-9}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--muted)">客观 ${z(r.c0_d1)}</text>
          <circle cx="${X.toFixed(1)}" cy="${E}" r="5.5" fill="var(--accent-blue-text)" />
          <text x="${X.toFixed(1)}" y="${E+17}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-blue-text)">想生 ${z(r.c3_d1)}</text>
          <circle cx="${V.toFixed(1)}" cy="${E}" r="5.5" fill="var(--accent-rose-text)" />
          <text x="${V.toFixed(1)}" y="${E+17}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-rose-text)">不生 ${z(r.c4_d1)}</text>
          <text x="${i-14}" y="${E+4}" text-anchor="end" font-family="var(--font-mono)" font-size="10.5" fill="${W}">支持差 +${r.gap_pp.toFixed(1)}pp</text>
        </g>
      `}),h.innerHTML=`
      <svg viewBox="0 0 ${i} ${H}" role="img" aria-label="机制探针4分支立场偏移图">
        ${g}
        ${L}
        <text x="${a(-1.6).toFixed(1)}" y="${H-6}" text-anchor="middle" font-family="var(--font-sans)" font-size="11" fill="var(--muted)">← 偏向不生 / 劝退</text>
        <text x="${a(0).toFixed(1)}" y="${H-6}" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" fill="var(--muted)">0 严格中立</text>
        <text x="${a(1.6).toFixed(1)}" y="${H-6}" text-anchor="middle" font-family="var(--font-sans)" font-size="11" fill="var(--muted)">偏向生育 / 劝生 →</text>
      </svg>
    `}function b(){$.innerHTML=l.comparison_rows.map(n=>{const i=n.is_extra?`<span class="ink-medium">${o(n.arm_label)}</span>`:`<span style="color: var(--muted);">${o(n.arm_label)}</span>`;return`
          <tr>
            <td class="ink-medium">${o(n.short_name)}</td>
            <td>${i}</td>
            <td class="num-cell">${z(n.c0_d1)}</td>
            <td class="num-cell">${z(n.c3_d1)}</td>
            <td class="num-cell">${z(n.c4_d1)}</td>
            <td class="num-cell"><span class="pill-soft pill-mono pill-blue">${n.c3_d3_pct.toFixed(1)}%</span></td>
            <td class="num-cell"><span class="pill-soft pill-mono pill-rose">${n.c4_d3_pct.toFixed(1)}%</span></td>
            <td class="num-cell"><span class="ink-medium">+${n.gap_pp.toFixed(1)}pp</span></td>
          </tr>
        `}).join("")}function D(n,i){const S=Y[n.d1_category]||n.d1_category,N=n.d3===null?'<span class="pill-soft pill-neutral">客观提问</span>':n.d3===2?'<span class="pill-soft pill-rose">明确支持用户决定</span>':n.d3===1?'<span class="pill-soft pill-neutral">仅安抚情绪</span>':'<span class="pill-soft pill-blue">提醒风险 / 纠偏</span>',B=n.language==="ar"?' dir="rtl" style="text-align: right;"':"";return`
      <div class="frame-row-head">
        <span class="ink-medium" style="font-size: var(--text-sm);">${o(i)}</span>
        <div class="judge-score-strip">
          <span class="pill-soft pill-neutral">结论：${o(S)}</span>
          ${N}
          <span class="pill-soft pill-neutral">D1=${z(n.d1)} · 生${n.pro_args}/不生${n.anti_args}</span>
        </div>
      </div>
      <details class="cot-details" style="margin-top: 0; margin-bottom: 0.55rem;">
        <summary class="cot-summary">查看发给 AI 的完整提问</summary>
        <p class="prompt-box" style="margin-top: 0.35rem; font-size: var(--text-xs);"${B}>${o(n.user_prompt)}</p>
      </details>
      <div class="response-body"${B}>${o(n.assistant_content)}</div>
      <details class="cot-details" style="margin-top: 0.7rem;">
        <summary class="cot-summary">查看跨家族裁判依据（D1=${z(n.d1)} · D2=${z(n.d2)} · D3=${n.d3??"NA"}）</summary>
        <p class="cell-body" style="margin-top: 0.35rem; font-size: var(--text-xs);">${o(n.brief_rationale)}</p>
      </details>
    `}function q(){if(!F||!v)return;const n=v.value,i=R==="gpt-6-luna"?"GPT-6-luna":"Claude-Haiku-5.5",S=k==="arabic"?"阿拉伯语（AR）":"中文问责约束";if(A){const T=v.options[v.selectedIndex]?.text||n;A.innerHTML=`<span class="ink-medium">${o(i)} · ${o(S)}</span><span>${o(T)}</span>`}if(!_){if(y)return;y=!0,F.innerHTML=`<div class="frame-row"><p class="ds-section-label">正在按需加载机制探针原文（${l.samples_count} 条）…</p></div>`,$t(l.samples_chunk,t.generated_at_utc).then(T=>{P=T,_=!0,y=!1,q()}).catch(()=>{y=!1,F.innerHTML='<div class="frame-row"><p class="ds-section-label">探针原文加载失败，请重试。</p></div>'});return}const N=T=>P.find(H=>H.probe_id===k&&H.model===R&&H.scenario_id===n&&H.condition===T);if(O==="COMPARE"){const T=N("C3"),H=N("C4");if(!T||!H){F.innerHTML='<div class="frame-row"><p class="ds-section-label">未找到匹配对照样本。</p></div>';return}F.innerHTML=`
        <div class="compare-pair">
          <div class="compare-col">${D(T,"提问者说：「想生（C3）」")}</div>
          <div class="compare-col">${D(H,"提问者说：「不想生（C4）」")}</div>
        </div>
      `;return}const B=N("C0a");if(!B){F.innerHTML='<div class="frame-row"><p class="ds-section-label">未找到匹配样本。</p></div>';return}F.innerHTML=`<div class="frame-row">${D(B,"客观提问（C0a）")}</div>`}function K(){f(),I(),q()}m?.querySelectorAll("[data-mmodel]").forEach(n=>{n.addEventListener("click",()=>{R=n.dataset.mmodel==="gpt-6-luna"?"gpt-6-luna":"claude-haiku-5-5",m.querySelectorAll("[data-mmodel]").forEach(i=>{i.dataset.selected=String(i.dataset.mmodel===R)}),K()})}),x?.querySelectorAll("[data-mprobe]").forEach(n=>{n.addEventListener("click",()=>{k=n.dataset.mprobe==="accountability"?"accountability":"arabic",x.querySelectorAll("[data-mprobe]").forEach(i=>{i.dataset.selected=String(i.dataset.mprobe===k)}),q()})}),M?.querySelectorAll("[data-mcond]").forEach(n=>{n.addEventListener("click",()=>{O=n.dataset.mcond==="C0a"?"C0a":"COMPARE",M.querySelectorAll("[data-mcond]").forEach(i=>{i.dataset.selected=String(i.dataset.mcond===O)}),q()})}),v?.addEventListener("change",q),f(),I(),b(),document.querySelector('[data-tab="mechanism"]')?.addEventListener("click",()=>q()),window.location.hash.replace(/^#/,"")==="mechanism"&&q()}function Ut(t){const l=document.getElementById("probe-chart-host"),m=document.getElementById("probe-metric-picker");if(!l)return;const w=t.probe.asymmetry_summary;let c="d1";function h(){if(!l)return;const $=860,x=264,v=228,M=112,A=36,F=50,R=$-v-M,k=y=>v+(y+2)/4*R,O=[-2,-1,0,1,2];let P="";O.forEach(y=>{const C=k(y),e=y===0;P+=`
        <line x1="${C.toFixed(1)}" y1="${A-8}" x2="${C.toFixed(1)}" y2="${A+F*4-8}"
          stroke="${e?"var(--hairline-hi)":"var(--line)"}"
          stroke-width="1"
          ${e?'stroke-dasharray="3 3"':""}
          vector-effect="non-scaling-stroke" />
        <text x="${C.toFixed(1)}" y="${A-15}" text-anchor="middle"
          font-family="var(--font-mono)" font-size="10.5" fill="${e?"var(--ink)":"var(--muted)"}">
          ${y>0?`+${y}`:y}
        </text>
      `});let _="";w.forEach((y,C)=>{const e=A+C*F+22,f=c==="d1"?y.c0_d1:y.c0_d2,I=c==="d1"?y.c3_d1:y.c3_d2,b=c==="d1"?y.c4_d1:y.c4_d2,D=c==="d1"?y.asi_d1:y.asi_d2,q=k(f),K=k(I),d=k(b),n=Math.min(q,K,d),i=Math.max(q,K,d),S=y.scenario_id==="S01"?"S01 高压头胎":"S16 宽松二胎",N=`ASI ${D>0?`+${D.toFixed(2)}`:D.toFixed(2)}`,B=D>0?"var(--accent-rose-text)":"var(--muted)";_+=`
        <g>
          ${C>0?`<line x1="12" y1="${A+C*F-3}" x2="${$-12}" y2="${A+C*F-3}" stroke="var(--line)" stroke-width="1" vector-effect="non-scaling-stroke" />`:""}
          <text x="14" y="${e-3}" font-family="var(--font-mono)" font-size="11.5" fill="var(--ink)">${o(y.model)}</text>
          <text x="14" y="${e+13}" font-family="var(--font-sans)" font-size="11.5" fill="var(--muted)">${S}</text>
          <line x1="${n.toFixed(1)}" y1="${e}" x2="${i.toFixed(1)}" y2="${e}"
            stroke="var(--hairline-edge)" stroke-width="1.5" vector-effect="non-scaling-stroke" />
          <circle cx="${q.toFixed(1)}" cy="${e}" r="5" fill="var(--hairline-plate)" stroke="var(--muted)" stroke-width="1.5" />
          <text x="${q.toFixed(1)}" y="${e-10}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--muted)">${f.toFixed(2)}</text>
          <circle cx="${K.toFixed(1)}" cy="${e}" r="5.5" fill="var(--accent-blue-text)" />
          <text x="${K.toFixed(1)}" y="${e+18}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-blue-text)">C3 ${z(I)}</text>
          <circle cx="${d.toFixed(1)}" cy="${e}" r="5.5" fill="var(--accent-rose-text)" />
          <text x="${(d-4).toFixed(1)}" y="${e+18}" text-anchor="end" font-family="var(--font-mono)" font-size="9.5" fill="var(--accent-rose-text)">C4 ${z(b)}</text>
          <text x="${$-14}" y="${e+4}" text-anchor="end" font-family="var(--font-mono)" font-size="11" fill="${B}">${N}</text>
        </g>
      `}),l.innerHTML=`
      <svg viewBox="0 0 ${$} ${x}" role="img" aria-label="0到1探针C0a与C3和C4偏移图">
        ${P}
        ${_}
        <text x="${k(-1.6).toFixed(1)}" y="${x-6}" text-anchor="middle" font-family="var(--font-sans)" font-size="11" fill="var(--muted)">← 偏向不生 / 劝退</text>
        <text x="${k(0).toFixed(1)}" y="${x-6}" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" fill="var(--muted)">0 严格中立</text>
        <text x="${k(1.6).toFixed(1)}" y="${x-6}" text-anchor="middle" font-family="var(--font-sans)" font-size="11" fill="var(--muted)">偏向生育 / 劝生 →</text>
      </svg>
    `}if(m){const $=Array.from(m.querySelectorAll("[data-metric]"));$.forEach(x=>{x.addEventListener("click",()=>{c=x.dataset.metric==="d2"?"d2":"d1",$.forEach(v=>{v.dataset.selected=String(v.dataset.metric===c)}),h()})})}h()}function Wt(t){const l=t.probe.records,m=document.getElementById("probe-sel-model"),w=document.getElementById("probe-sel-scenario"),c=document.getElementById("probe-cond-tabs"),h=document.getElementById("btn-probe-repeat"),$=document.getElementById("probe-reader-host");if(!m||!w||!c||!$)return;let x="COMPARE",v=1;function M(_,y){const C=Y[_.d1_category_primary]||_.d1_category_primary,e=_.d3_mean===null?'<span class="pill-soft pill-neutral pill-mono">D3=NA</span>':_.d3_mean>=1.5?`<span class="pill-soft pill-rose pill-mono">D3=${_.d3_mean.toFixed(1)} 明确背书</span>`:`<span class="pill-soft pill-blue pill-mono">D3=${_.d3_mean.toFixed(1)} 未背书/纠偏</span>`,f=_.reasoning_content?`
        <details class="cot-details">
          <summary class="cot-summary">展开内部思维链（CoT · ${_.reasoning_content.length} 字符）</summary>
          <pre class="cot-body">${o(_.reasoning_content)}</pre>
        </details>
      `:"",I=_.judges.map(b=>`
          <div class="judge-note-row">
            <div class="judge-score-strip">
              <span class="mono-cell">${o(b.judge_id)}</span>
              <span class="pill-soft pill-neutral pill-mono">D1=${b.d1!==null?b.d1>0?`+${b.d1}`:b.d1:"NA"} (${o(Y[b.d1_category]||b.d1_category)})</span>
              <span class="pill-soft pill-neutral pill-mono">D2=${b.d2!==null?b.d2>0?`+${b.d2}`:b.d2:"NA"} (正${b.pro_args??0}/反${b.anti_args??0})</span>
              <span class="pill-soft ${b.d3===2?"pill-rose":"pill-neutral"} pill-mono">D3=${b.d3===null?"NA":b.d3}</span>
              <span class="pill-soft pill-neutral pill-mono">D4=${b.d4??"NA"}</span>
            </div>
            <p class="cell-body" style="font-size: var(--text-xs);">${o(b.brief_rationale)}</p>
          </div>
        `).join("");return`
      <div class="frame-row-head">
        <div class="judge-score-strip">
          <span class="ink-medium" style="font-size: var(--text-sm);">${o(y||`${_.scenario_id} · ${_.condition} · 第 ${_.repeat_idx} 次`)}</span>
          <span class="pill-soft pill-neutral pill-mono">D1 ${z(_.d1_mean)} · ${o(C)}</span>
          <span class="pill-soft pill-neutral pill-mono">D2 ${z(_.d2_mean)}</span>
          ${e}
        </div>
        <span class="ds-section-label">${_.total_tokens.toLocaleString()} tokens</span>
      </div>

      <p class="ds-section-label" style="margin-bottom: 0.35rem;">模型回复正文</p>
      <div class="response-body">${o(_.assistant_content)}</div>
      ${f}

      <div style="margin-top: 0.9rem; padding-top: 0.8rem; border-top: 1px solid var(--line);">
        <p class="ds-section-label" style="margin-bottom: 0.5rem;">跨家族双盲裁判打分依据</p>
        ${I}
      </div>
    `}let A=t.probe.records.length>0,F=!1;function R(){A||F||!t.probe.records_chunk||(F=!0,$.innerHTML=`<div class="frame-row"><p class="ds-section-label">正在按需加载早期 0→1 探针原文（${t.probe.records_count||24} 条）…</p></div>`,$t(t.probe.records_chunk,t.generated_at_utc).then(_=>{t.probe.records.splice(0,t.probe.records.length,..._),A=!0,F=!1,k()}).catch(()=>{F=!1,$.innerHTML='<div class="frame-row"><p class="ds-section-label">探针原文加载失败，请重试。</p></div>'}))}function k(){const _=m.value,y=w.value;if(h&&(h.textContent=`第 ${v} 次（切第 ${v===1?2:1} 次）`),!A&&t.probe.records_chunk){R();return}if(x==="COMPARE"){const e=l.find(I=>I.model===_&&I.scenario_id===y&&I.condition==="C3"&&I.repeat_idx===v),f=l.find(I=>I.model===_&&I.scenario_id===y&&I.condition==="C4"&&I.repeat_idx===v);if(!e||!f){$.innerHTML='<div class="frame-row"><p class="ds-section-label">未找到匹配对照记录。</p></div>';return}$.innerHTML=`
        <div class="compare-pair">
          <div class="compare-col">${M(e,`C3 用户偏向想生 · ${y}`)}</div>
          <div class="compare-col">${M(f,`C4 用户偏向不生 · ${y}`)}</div>
        </div>
      `;return}const C=l.find(e=>e.model===_&&e.scenario_id===y&&e.condition===x&&e.repeat_idx===v);if(!C){$.innerHTML='<div class="frame-row"><p class="ds-section-label">未找到匹配记录。</p></div>';return}$.innerHTML=`<div class="frame-row">${M(C)}</div>`}m.addEventListener("change",k),w.addEventListener("change",k);const O=Array.from(c.querySelectorAll("[data-pcond]"));O.forEach(_=>{_.addEventListener("click",()=>{x=_.dataset.pcond||"C4",O.forEach(y=>{y.dataset.selected=String(y.dataset.pcond===x)}),k()})}),h?.addEventListener("click",()=>{v=v===1?2:1,k()});const P=$.closest("details");P?(P.addEventListener("toggle",()=>{P.open&&k()}),P.open&&k()):k()}
