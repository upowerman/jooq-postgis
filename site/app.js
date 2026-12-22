(() => {
  "use strict";

  const I18N = {
    zh: {
      "meta.title": "jooq-postgis — 轻量、生产级的 jOOQ PostGIS 空间类型绑定",
      "nav.features": "核心特性",
      "nav.quickstart": "快速开始",
      "nav.compatibility": "兼容性",
      "nav.semantics": "边界语义",
      "hero.eyebrow": "Maven Central · Apache 2.0 · 纯粹 JTS 零 GeoTools",
      "hero.title": "让 jOOQ 与 PostGIS<br /><span class=\"hero-title-accent\">自然、精准地对话</span>",
      "hero.subtitle":
        "轻量级、生产级的 PostgreSQL / PostGIS 空间类型 jOOQ Binding，直接映射为 JTS Geometry。独立区分平面 geometry 与球面 geography 语义，无损承载 2D / 3D / 3DM / 4D 全维度坐标。",
      "hero.ctaPrimary": "快速开始",
      "hero.ctaSecondary": "Maven Central",
      "common.copyXml": "复制 XML",
      "common.copy": "复制",
      "common.copied": "已复制",
      "metrics.m1": "仅依赖轻量 jts-core，无 OSGeo 仓库与臃肿传递依赖",
      "metrics.m2": "全维度 EWKB Hex 序列化，完整保留 Z 高程与 M 测量值",
      "metrics.m3": "双独立 Binding，原生支持球面 ST_Distance 与 ST_DWithin",
      "metrics.m4": "Java 8 字节码构建，兼容 jOOQ 3.14 – 3.20+ 与虚拟线程",
      "features.kicker": "Core Architecture",
      "features.title": "克制而扎实的空间数据绑定层",
      "features.desc":
        "专为使用 jooq-codegen-maven 生成强类型记录的工程团队打造，剔除一切不必要的抽象与重型依赖，只把编解码与类型传输做到严谨可靠。",
      "features.f1.title": "纯粹 JTS，零 GeoTools 负担",
      "features.f1.desc":
        "彻底告别 gt-main 与非标准的 OSGeo 仓库。仅直接引入 jts-core，启动迅速、包体小巧，100% 符合 Maven Central 规范。",
      "features.f2.title": "geometry / geography 语义隔离",
      "features.f2.desc":
        "<code>PostgisGeometryBinding</code> 渲染 <code>?::geometry</code>，<code>PostgisGeographyBinding</code> 渲染 <code>?::geography</code>，避免平面与球面混淆，无需手写 SQL 强转。",
      "features.f3.title": "2D / 3D / 3DM / 4D 全维度支持",
      "features.f3.desc":
        "从常规平面 XY 到高程 XYZ、轨迹时间戳 XYM 与卫星 4D 足迹 XYZM，统一通过大端 EWKB Hex 无损往返，并保留 SRID。",
      "features.f4.title": "原生 JDBC PGobject 安全绑定",
      "features.f4.desc":
        "显式通过 PGobject 声明空间类型而非 setString()，彻底消除 pgjdbc 驱动的类型推断歧义；兼容 EWKB Hex、EWKT、标准 WKT 与 byte[]。",
      "features.f5.title": "PreparedStatement 与批处理友好",
      "features.f5.desc":
        "严谨处理 <code>NULL</code> 值（使用 <code>Types.OTHER</code> 与对应空间类型名）以及内联 SQL 字面量渲染（<code>ParamType.INLINED</code>），批量写入稳定可靠。",
      "features.f6.title": "独立 PostgisCodec 编解码器",
      "features.f6.desc":
        "即便在 jOOQ 之外的原生 JDBC、REST 接口或消息队列消费中，也可直接调用 <code>PostgisCodec</code> 完成高质量空间对象编解码。",
      "quickstart.kicker": "Quick Start",
      "quickstart.title": "几分钟完成接入",
      "quickstart.desc":
        "添加 Maven 依赖并配置 jOOQ 代码生成器的 forcedTypes，生成的表记录即可自动拥有强类型的 JTS Geometry 字段。",
      "tabs.maven": "1. Maven 依赖",
      "tabs.codegen": "2. Codegen 配置",
      "tabs.crud": "3. 读写 2D / 4D",
      "tabs.geog": "4. 球面距离查询",
      "tabs.codec": "5. 独立 Codec",
      "panels.maven.intro":
        "在 <code>pom.xml</code> 中引入依赖。<code>org.jooq:jooq</code> 与 <code>org.postgresql:postgresql</code> 为 <code>provided</code> 作用域，由您的应用掌控版本；<code>jts-core</code> 会自动作为运行时依赖引入。",
      "panels.codegen.intro":
        "在 <code>jooq-codegen-maven</code> 插件依赖中加入本库，并为 <code>geometry</code> 与 <code>geography</code> 分别声明 <code>&lt;forcedType&gt;</code>：",
      "panels.codegen.note":
        "<strong>jOOQ 3.15+ 提示：</strong>jOOQ 3.15 起内置空间类型解析，请为两个 <code>&lt;forcedType&gt;</code> 都保留 <code>&lt;genericBinding&gt;true&lt;/genericBinding&gt;</code>；若使用 jOOQ 3.14，则必须省略该标签。",
      "panels.crud.intro":
        "代码生成后，实体表记录中的空间列将直接呈现为 JTS Geometry 类型，开箱即用地读写 2D 与 4D 坐标：",
      "panels.geog.intro":
        "借助 <code>PostgisGeographyBinding</code>，球面空间函数直接以米为单位计算，无需在 SQL 中反复执行 <code>::geography</code> 强转：",
      "panels.codec.intro":
        "在原生 JDBC、REST 控制器或消息队列消费者中，可以直接脱离 jOOQ 独立调用 <code>PostgisCodec</code>：",
      "compat.kicker": "Compatibility Matrix",
      "compat.title": "JDK 与 jOOQ 兼容性矩阵",
      "compat.desc":
        "工件采用 --release 8 编译（字节码 52.0，附带 JPMS Automatic-Module-Name），每次提交均在 GitHub Actions 中通过 5 路真实 PostGIS 16 集成测试矩阵验证。",
      "compat.colJdk": "JDK 版本",
      "compat.colJooq": "适配 jOOQ 版本",
      "compat.colStatus": "支持情况",
      "compat.colNotes": "说明",
      "compat.full": "完美支持",
      "compat.r1": "jOOQ 3.14 是支持 Java 8 的最后一个开源版本系列。",
      "compat.r2": "同时支持 raw 构造与 genericBinding 协议。",
      "compat.r3": "jOOQ 自 3.16 起运行时基线提升至 Java 17+。",
      "compat.r4": "兼容虚拟线程（可配合 <code>SpatialWkbPool.clear()</code>）。jOOQ 3.20 自身需 Java 21。",
      "compat.pgjdbcNote":
        "<strong>代码生成驱动版本提示：</strong>在 jOOQ 3.14–3.19 上执行代码生成时，需保持 <code>pgjdbc ≤ 42.7.4</code>（<a href=\"https://github.com/jOOQ/jOOQ/issues/17873\" target=\"_blank\" rel=\"noopener noreferrer\">jOOQ #17873</a>，该问题在 jOOQ 3.20.0 中修复）。本库的运行时读写行为不受 pgjdbc 版本影响。",
      "semantics.kicker": "Engineering Rigor",
      "semantics.title": "向 PostGIS 对齐的正确性与边界语义",
      "semantics.desc":
        "空间数据的复杂性往往藏在边界条件里。jooq-postgis 在维度判定、NaN 处理、SRID 校验与外来 WKB 解码上均遵循可预测的严格契约。",
      "semantics.s1.title": "NaN 是合法坐标值，而非维度缺失信号",
      "semantics.s1.desc":
        "<code>LINESTRING Z(0 0 NaN, 1 1 5)</code> 等包含局部 NaN 的几何可无损往返：同一几何内任一坐标携带非 NaN 值即判定该维度存在。",
      "semantics.s2.title": "类型化 JTS 序列优先",
      "semantics.s2.desc":
        "通过 <code>CoordinateXYM</code> / <code>CoordinateXYZM</code> 或带 measure 的 packed 序列构建的几何，即使 M 值全为 NaN 仍保留其声明维度。",
      "semantics.s3.title": "集合维度与 SRID 严格校验",
      "semantics.s3.desc":
        "混合维度集合或非空子元素声明冲突的非零 SRID 时，均抛出 <code>IllegalArgumentException</code> 主动拒绝，避免静默丢失坐标语义。",
      "semantics.s4.title": "外来 WKB 按叶子标志精准解码",
      "semantics.s4.desc":
        "针对部分 ISO WKB 写出器在集合头少写维度标志的情况，<code>fromWkb</code> 会对叶子几何的 Z/M 标志建档，防止 <code>POINT M</code> 被静默误读为 Z。",
      "semantics.s5.title": "EMPTY 几何与显式维度重载",
      "semantics.s5.desc":
        "JTS 空几何默认按 2D 序列化；若需写入带 Z/M/ZM 约束的 typmod 列，可调用 <code>toSpatialRepresentation(geom, CoordinateDimension)</code> 显式声明维度。",
      "semantics.s6.title": "聚焦 OGC 简单几何与 PostgreSQL 方言",
      "semantics.s6.desc":
        "完整覆盖 Point、LineString、Polygon、Multi* 与 GeometryCollection（WKB 类型 1–7）；对于 JTS 无法表示的曲线/曲面列，可在 codegen 中按列名排除。",
      "footer.note": "基于 Apache License 2.0 开源 · 为 PostgreSQL / PostGIS 与 JTS 工程实践而建",
    },
    en: {
      "meta.title": "jooq-postgis — Lightweight, Production-Grade jOOQ Spatial Bindings",
      "nav.features": "Features",
      "nav.quickstart": "Quick Start",
      "nav.compatibility": "Compatibility",
      "nav.semantics": "Semantics",
      "hero.eyebrow": "Maven Central · Apache 2.0 · Pure JTS, Zero GeoTools",
      "hero.title": "Speak PostGIS from jOOQ,<br /><span class=\"hero-title-accent\">naturally and safely.</span>",
      "hero.subtitle":
        "Lightweight, production-grade jOOQ spatial bindings for PostgreSQL / PostGIS mapping directly to JTS Geometry. Dedicated geometry & geography semantics with lossless 2D / 3D / 3DM / 4D coordinate support.",
      "hero.ctaPrimary": "Get Started",
      "hero.ctaSecondary": "Maven Central",
      "common.copyXml": "Copy XML",
      "common.copy": "Copy",
      "common.copied": "Copied",
      "metrics.m1": "Pure jts-core only — no OSGeo repositories or bloated transitive dependencies",
      "metrics.m2": "Big-endian EWKB Hex serialization preserving Z elevation & M measures",
      "metrics.m3": "Dedicated bindings for native ST_Distance & ST_DWithin without casting",
      "metrics.m4": "Java 8 bytecode with full jOOQ 3.14 – 3.20+ and virtual thread support",
      "features.kicker": "Core Architecture",
      "features.title": "Focused, dependable spatial bindings",
      "features.desc":
        "Built for teams using jooq-codegen-maven to generate type-safe JTS fields without pulling in heavy geospatial frameworks.",
      "features.f1.title": "Pure JTS, Zero GeoTools",
      "features.f1.desc":
        "No bloated gt-main or custom OSGeo repositories. Depends directly on jts-core for fast startup, small footprint, and 100% Maven Central compatibility.",
      "features.f2.title": "Dedicated geometry & geography",
      "features.f2.desc":
        "<code>PostgisGeometryBinding</code> renders <code>?::geometry</code> and <code>PostgisGeographyBinding</code> renders <code>?::geography</code> — preventing planar/geodetic confusion.",
      "features.f3.title": "Full 2D / 3D / 3DM / 4D Dimensions",
      "features.f3.desc":
        "From planar XY to elevation XYZ, GPS measure XYM, and 4D satellite footprints XYZM, all round-trip via EWKB Hex with SRID intact.",
      "features.f4.title": "Safe Native JDBC PGobject",
      "features.f4.desc":
        "Uses explicit PGobject typing instead of setString() to avoid pgjdbc casting ambiguity. Decodes EWKB Hex, EWKT, standard WKT, and binary byte[] streams.",
      "features.f5.title": "PreparedStatement & Batch Ready",
      "features.f5.desc":
        "Properly handles <code>NULL</code> parameters via <code>Types.OTHER</code> and inlined SQL literals (<code>ParamType.INLINED</code>) for reliable batch writes.",
      "features.f6.title": "Standalone PostgisCodec",
      "features.f6.desc":
        "Use <code>PostgisCodec</code> directly outside jOOQ in plain JDBC queries, REST controllers, or queue consumers.",
      "quickstart.kicker": "Quick Start",
      "quickstart.title": "Up and running in minutes",
      "quickstart.desc":
        "Add the Maven dependency and configure jOOQ codegen forcedTypes — your generated table records immediately expose strongly-typed JTS Geometry fields.",
      "tabs.maven": "1. Maven",
      "tabs.codegen": "2. Codegen",
      "tabs.crud": "3. Read & Write",
      "tabs.geog": "4. Geography",
      "tabs.codec": "5. Standalone Codec",
      "panels.maven.intro":
        "Add <code>jooq-postgis</code> to your <code>pom.xml</code>. <code>org.jooq:jooq</code> and <code>org.postgresql:postgresql</code> are <code>provided</code> so your app controls their versions; <code>jts-core</code> is included automatically.",
      "panels.codegen.intro":
        "Add <code>jooq-postgis</code> to your <code>jooq-codegen-maven</code> plugin dependencies and register both <code>&lt;forcedType&gt;</code> entries:",
      "panels.codegen.note":
        "<strong>jOOQ 3.15+ note:</strong> jOOQ 3.15 introduced native spatial support. Keep <code>&lt;genericBinding&gt;true&lt;/genericBinding&gt;</code> on both entries for jOOQ 3.15+; omit it on jOOQ 3.14.",
      "panels.crud.intro":
        "Generated table records expose spatial columns directly as JTS Geometry for effortless 2D and 4D persistence:",
      "panels.geog.intro":
        "With <code>PostgisGeographyBinding</code>, geodetic spherical queries run natively in meters without manual casts:",
      "panels.codec.intro":
        "Need PostGIS encoding/decoding outside jOOQ? Call <code>PostgisCodec</code> directly:",
      "compat.kicker": "Compatibility Matrix",
      "compat.title": "JDK & jOOQ Compatibility Matrix",
      "compat.desc":
        "Compiled with --release 8 (bytecode 52.0, with JPMS Automatic-Module-Name) and verified on every push across a 5-leg live PostGIS 16 CI matrix.",
      "compat.colJdk": "JDK Version",
      "compat.colJooq": "Compatible jOOQ Line",
      "compat.colStatus": "Support",
      "compat.colNotes": "Notes",
      "compat.full": "Full Support",
      "compat.r1": "jOOQ 3.14 is the final open-source line supporting Java 8.",
      "compat.r2": "Supports both raw and genericBinding constructor protocols.",
      "compat.r3": "jOOQ 3.16+ requires Java 17+ at runtime.",
      "compat.r4": "Supports virtual threads (with <code>SpatialWkbPool.clear()</code>). jOOQ 3.20 requires Java 21+.",
      "compat.pgjdbcNote":
        "<strong>Codegen driver note:</strong> Code generation on jOOQ 3.14–3.19 requires <code>pgjdbc ≤ 42.7.4</code> (<a href=\"https://github.com/jOOQ/jOOQ/issues/17873\" target=\"_blank\" rel=\"noopener noreferrer\">jOOQ #17873</a>, fixed in jOOQ 3.20.0). Runtime usage is unaffected by driver version.",
      "semantics.kicker": "Engineering Rigor",
      "semantics.title": "PostGIS-aligned correctness & edge-case semantics",
      "semantics.desc":
        "Spatial edge cases matter in production. jooq-postgis enforces clear, predictable contracts for dimensions, NaN ordinates, SRIDs, and foreign WKB streams.",
      "semantics.s1.title": "NaN is a legal ordinate, not a dimension signal",
      "semantics.s1.desc":
        "<code>LINESTRING Z(0 0 NaN, 1 1 5)</code> round-trips losslessly: a Z or M dimension counts as present when any coordinate carries a non-NaN value.",
      "semantics.s2.title": "Typed JTS sequences win",
      "semantics.s2.desc":
        "Geometries built with <code>CoordinateXYM</code> / <code>CoordinateXYZM</code> or packed measure sequences keep their declared dimension even when all M values are NaN.",
      "semantics.s3.title": "Strict collection dimension & SRID checks",
      "semantics.s3.desc":
        "Mixed-dimension collections or components with conflicting non-zero SRIDs throw <code>IllegalArgumentException</code> instead of silently dropping metadata.",
      "semantics.s4.title": "Foreign WKB decoded by leaf flags",
      "semantics.s4.desc":
        "When non-PostGIS ISO WKB writers under-declare collection headers, <code>fromWkb</code> profiles leaf Z/M flags so <code>POINT M</code> is never misread as Z.",
      "semantics.s5.title": "EMPTY geometries & explicit dimension overload",
      "semantics.s5.desc":
        "Empty JTS geometries serialize as 2D by default; for Z/M/ZM typmod columns, pass an explicit dimension via <code>toSpatialRepresentation(geom, CoordinateDimension)</code>.",
      "semantics.s6.title": "Simple OGC geometries & PostgreSQL dialect",
      "semantics.s6.desc":
        "Supports Point, LineString, Polygon, Multi*, and GeometryCollection (WKB types 1–7). Exclude curve/surface columns unsupported by JTS in codegen.",
      "footer.note": "Open-sourced under Apache License 2.0 · Crafted for PostgreSQL / PostGIS & JTS",
    },
  };

  let currentLang = "zh";

  function applyLanguage(lang) {
    currentLang = I18N[lang] ? lang : "zh";
    const dict = I18N[currentLang];
    document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";
    document.title = dict["meta.title"];

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === currentLang);
    });

    try {
      localStorage.setItem("jooq-postgis-lang", currentLang);
    } catch (_) {
      // Ignore storage restrictions
    }
  }

  // Initialize language preference
  let initialLang = "zh";
  try {
    const saved = localStorage.getItem("jooq-postgis-lang");
    if (saved === "zh" || saved === "en") {
      initialLang = saved;
    } else if (navigator.language && !navigator.language.toLowerCase().startsWith("zh")) {
      initialLang = "en";
    }
  } catch (_) {
    // Fallback to zh
  }
  applyLanguage(initialLang);

  // Language switcher listeners
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.getAttribute("data-lang"));
    });
  });

  // Quickstart tabs
  const tabBtns = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-tab");
      tabBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      tabPanels.forEach((panel) => {
        panel.classList.toggle("active", panel.getAttribute("data-panel") === target);
      });
    });
  });

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
  }

  // Copy to clipboard buttons
  document.querySelectorAll("[data-copy-target]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const targetId = btn.getAttribute("data-copy-target");
      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;

      const text = (targetEl.content ? targetEl.content.textContent : targetEl.textContent).trim();
      try {
        await copyText(text);
        const origKey = btn.getAttribute("data-i18n");
        btn.classList.add("copied");
        btn.textContent = I18N[currentLang]["common.copied"];
        window.setTimeout(() => {
          btn.classList.remove("copied");
          if (origKey && I18N[currentLang][origKey]) {
            btn.textContent = I18N[currentLang][origKey];
          }
        }, 1600);
      } catch (_) {
        // Clipboard permission denied fallback ignored gracefully
      }
    });
  });

  // Mobile menu toggle
  const menuBtn = document.getElementById("menuBtn");
  const navLinks = document.getElementById("navLinks");
  if (menuBtn && navLinks) {
    const closeMenu = () => {
      navLinks.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    };

    menuBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", (e) => {
      if (navLinks.classList.contains("open") && !navLinks.contains(e.target) && !menuBtn.contains(e.target)) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && navLinks.classList.contains("open")) {
        closeMenu();
      }
    });
  }
})();
