/* Pure static mock dataset for Creator Bento Studio open-source demo (100% fictional). */
(function () {
  "use strict";

  const makeTrends = () => {
    const days = [];
    const baseImp = [2420, 2890, 3150, 2760, 4120, 4680, 5210, 4890, 5630, 6180, 5940, 6720, 7180, 7840];
    const baseRead = [168, 194, 224, 189, 298, 342, 391, 355, 418, 462, 438, 505, 548, 612];
    for (let i = 0; i < 14; i++) {
      const day = 12 + i;
      const dStr = `12-${String(day).padStart(2, "0")}`;
      days.push({
        date: dStr,
        full_date: `2026-12-${String(day).padStart(2, "0")}`,
        imp: baseImp[i],
        read: baseRead[i],
        fans: i % 3 === 0 ? 2 : 1,
      });
    }
    return days;
  };

  const makeIncome30 = () => {
    const rows = [];
    const vals = [0.2, 0.8, 1.4, 0, 2.6, 3.1, 1.9, 0.5, 4.2, 5.8, 3.4, 2.1, 6.4, 7.2, 3.8, 1.2, 8.6, 5.4, 4.1, 2.9, 6.8, 9.2, 7.5, 4.6, 11.4, 8.3, 6.2, 9.8, 12.6, 14.2];
    for (let i = 0; i < 30; i++) {
      const m = i < 4 ? 11 : 12;
      const d = i < 4 ? 27 + i : i - 3;
      const dayStr = `${m}-${String(d).padStart(2, "0")}`;
      rows.push({
        date: dayStr,
        day: dayStr,
        full_date: `2026-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`,
        income: vals[i],
        total: vals[i],
        pending: i >= 28,
      });
    }
    return rows;
  };

  const demoPricingItems = [
    { name: "Apple Bento 静态看板入门版", competitor_text: "¥19.90", price_text: "¥9.90" },
    { name: "六大微交互离线组件进阶包", competitor_text: "¥39.90", price_text: "¥29.90" },
    { name: "自定义图标脚本与双主题模板", competitor_text: "¥49.00", price_text: "¥39.00" },
  ];

  window.__DEMO_DATA__ = {
    generated_at: "2026-12-26 16:00:00",
    completed_seq: 1,
    refresh_status: {
      toutiao: { state: "ok", elapsed_s: 1.4, exit_code: 0 },
      wechat: { state: "ok", elapsed_s: 1.8, exit_code: 0 },
      douyin: { state: "ok", elapsed_s: 2.1, exit_code: 0 },
      x: { state: "ok", elapsed_s: 1.2, exit_code: 0 },
      bili: { state: "ok", elapsed_s: 0.9, exit_code: 0 },
    },
    manual: {
      totals: {
        x_leads: 28,
        x_revenue_cny: 1280.0,
        douyin_leads: 14,
        douyin_revenue_cny: 690.0,
        wechat_revenue_cny: 420.0,
      },
      records: [
        { id: "demo-1", platform: "x", type: "revenue", value: 399, note: "模板定制包 · 示例订单", time: "12-26 14:20", ts: "2026-12-26 14:20" },
        { id: "demo-2", platform: "wechat", type: "revenue", value: 180, note: "专栏返佣 · 示例入账", time: "12-25 18:10", ts: "2026-12-25 18:10" },
        { id: "demo-3", platform: "x", type: "lead", value: 3, note: "早间干货帖引流", time: "12-25 10:05", ts: "2026-12-25 10:05" },
      ],
    },
    monetization_summary: {
      total_all_time_cny: 2634.50,
      total_active_gain_cny: 245.60,
      toutiao: {
        key: "toutiao", label: "今日头条", main_metric: "¥244.50 / ¥300", sub: "累计阅读 48.2K · 距月末剩 5 天",
        progress_pct: 81.5, badge: "冲刺中", tone: "amber", sync: "ok",
      },
      wechat: {
        key: "wechat", label: "微信公众号", main_metric: "342 / 500 粉", sub: "18 篇原创 · 7 日打开率 14.2%",
        progress_pct: 68.4, badge: "稳步涨", tone: "green", sync: "ok",
      },
      douyin: {
        key: "douyin", label: "抖音 & 小站", main_metric: "3,420 粉 · 小站已通", sub: "近 7 日 18.6K 播 · 作品 42",
        progress_pct: 92.0, badge: "已放行", tone: "green", sync: "ok",
      },
      x: {
        key: "x", label: "X @creator_demo", main_metric: "28 / 100 私域粉", sub: "1,120 粉 · 成交 ¥1,280",
        progress_pct: 28.0, badge: "转化中", tone: "blue", sync: "ok",
      },
      xianyu: {
        key: "xianyu", label: "闲鱼 · 数字书房", main_metric: "2 件在售", sub: "入门包 ¥9.9 / 全集 ¥29.9",
        progress_pct: 74.0, badge: "热卖中", tone: "green", sync: "ok",
      },
      xhs: {
        key: "xhs", label: "小红书 · 灵感小铺", main_metric: "486 / 500 粉", sub: "24 篇笔记 · 3 小工具已过审",
        progress_pct: 97.2, badge: "临门一脚", tone: "amber", sync: "pending",
      },
      bili: {
        key: "bili", label: "B站 · 动效工坊", main_metric: "612 粉 · 12.4K 播", sub: "19 已发 · 2 条周末定时",
        progress_pct: 61.2, badge: "定时待发", tone: "blue", sync: "ok",
      },
    },
    command_center: {
      today_idx: 5,
      today_label: "周六",
      revenue_breakdown: [
        { key: "x", label: "X 私域成交", amount: 1280.0, pct: 48.6, ledger: true },
        { key: "douyin", label: "抖音后端分成", amount: 690.0, pct: 26.2, ledger: true },
        { key: "wechat", label: "公众号返佣", amount: 420.0, pct: 15.9, ledger: true },
        { key: "toutiao", label: "今日头条", amount: 244.5, pct: 9.3, ledger: true },
        { key: "xianyu", label: "闲鱼", amount: 0, pct: 0, ledger: false },
        { key: "xhs", label: "小红书", amount: 0, pct: 0, ledger: false },
        { key: "bili", label: "B站", amount: 0, pct: 0, ledger: false },
      ],
      action_queue: [
        { priority: "P0", platform: "xhs", platform_label: "小红书", title: "距 500 粉商业合作门槛仅差 14 粉", detail: "今晚发出「苹果风组件清单」笔记，预计破线。", action_tab: "xhs", metric_tag: "97%" },
        { priority: "P1", platform: "toutiao", platform_label: "今日头条", title: "本周长文 CTR 冲破 4.8%，可追爆", detail: "同题拆成 2 条对比图微头条扩大展现。", action_tab: "toutiao", metric_tag: "4.8%" },
        { priority: "P1", platform: "wechat", platform_label: "公众号", title: "11:40 定时贴图与关键词回复已就位", detail: "4 张极简对比卡核验通过，扫码即发。", action_tab: "wechat", metric_tag: "342粉" },
        { priority: "P1", platform: "douyin", platform_label: "抖音", title: "新互动剧首屏 2s 跳出率降至 31%", detail: "继续沿用悬念 3 选 1 开场模板。", action_tab: "douyin", metric_tag: "31%" },
        { priority: "P2", platform: "bili", platform_label: "B站", title: "周末 2 条动效教程已排入定时", detail: "记得补充评论区置顶源码仓库链接。", action_tab: "bili", metric_tag: "2定时" },
        { priority: "P2", platform: "xianyu", platform_label: "闲鱼", title: "数字书房周末上新 2 套模板合集", detail: "同步更新自动发货网盘说明。", action_tab: "xianyu", metric_tag: "2在售" },
      ],
      weekly_schedule: [
        { day: "周一", toutiao: "微头条 18:30", wechat: "复盘 14:40", douyin: "选题筹备", x: "互动 6 条" },
        { day: "周二", toutiao: "长文 10:30", wechat: "备稿 11:40", douyin: "发布 18:00", x: "双语帖" },
        { day: "周三", toutiao: "微头条 18:30", wechat: "备稿 11:40", douyin: "剪辑打磨", x: "互动 6 条" },
        { day: "周四", toutiao: "长文 10:30", wechat: "备稿 11:40", douyin: "发布 18:00", x: "案例帖" },
        { day: "周五", toutiao: "选题复盘", wechat: "备稿 11:40", douyin: "小站打包", x: "互动 6 条" },
        { day: "周六", toutiao: "微头条 18:30", wechat: "备稿 11:40", douyin: "黄金档 20:30", x: "周末精选" },
        { day: "周日", toutiao: "长文 10:30", wechat: "周报复盘", douyin: "下周排班", x: "周复盘" },
      ],
      pending_lines: [],
      funnel_matrix: [
        { key: "toutiao", name: "今日头条", stage1: "286K 展", stage2: "48.2K 读", stage3: "¥244.50", pct: 81.5 },
        { key: "wechat", name: "公众号", stage1: "18.4K 阅", stage2: "342 粉", stage3: "¥420.00", pct: 68.4 },
        { key: "douyin", name: "抖音", stage1: "18.6K 播", stage2: "3,420 粉", stage3: "¥690.00", pct: 92.0 },
        { key: "x", name: "X", stage1: "92K 曝", stage2: "28 线索", stage3: "¥1,280", pct: 28.0 },
        { key: "xianyu", name: "闲鱼", stage1: "4.2K 览", stage2: "68 想要", stage3: "2 在售", pct: 74.0 },
        { key: "xhs", name: "小红书", stage1: "14.1K 曝", stage2: "486 粉", stage3: "3 工具", pct: 97.2 },
        { key: "bili", name: "B站", stage1: "12.4K 播", stage2: "612 粉", stage3: "2 定时", pct: 61.2 },
      ],
    },
    sync_delta: {
      changed_count: 6,
      base_id: "demo-prev",
      base_label: "昨日 18:00 快照（示例）",
      available_bases: [{ id: "demo-prev", label: "昨日 18:00 快照（示例）" }],
      summary: { total_revenue_delta: 42.8, total_fans_delta: 19, total_imp_delta: 8420, changed_platforms: 4 },
      platforms: [
        {
          key: "toutiao", name: "今日头条", changed_count: 2, time_changed: true,
          prev_collected_at: "12-25 18:00", curr_collected_at: "12-26 16:00",
          rows: [
            { label: "累计展现", fmt_prev: "280,140", fmt_curr: "286,420", delta: 6280, fmt_delta: "+6,280", changed: true },
            { label: "累计收益", fmt_prev: "¥232.10", fmt_curr: "¥244.50", delta: 12.4, fmt_delta: "+¥12.40", changed: true },
          ],
        },
        {
          key: "douyin", name: "抖音", changed_count: 2, time_changed: true,
          prev_collected_at: "12-25 18:00", curr_collected_at: "12-26 16:00",
          rows: [
            { label: "账号粉丝", fmt_prev: "3,408", fmt_curr: "3,420", delta: 12, fmt_delta: "+12", changed: true },
            { label: "近 7 日播放", fmt_prev: "16,460", fmt_curr: "18,600", delta: 2140, fmt_delta: "+2,140", changed: true },
          ],
        },
      ],
    },
    platforms: {
      toutiao: {
        key: "toutiao", name: "今日头条 · 极客观察", portal_url: "https://mp.toutiao.com",
        collected_at: "2026-12-26 16:00", rule_version: "demo-2.0", schedule: "长文周二/四/日 10:30 · 微头条周一/三/六 18:30",
        login_required: false, source: "demo", articles_count: 28, total_art_income: 244.50, sum_30d_income: 162.80,
        total_imp: 286420, total_read: 48210, yesterday: { imp: 7840, read: 612, fans: 4 },
        sprint: { baseline_total: 0, target_total: 300, net_gain: 244.5, progress_pct: 81.5, days_left: 5, pending_days: [] },
        health_5d: {
          window_size: 5,
          avg_imp: 6420, avg_imp_status: "green", weighted_ctr: 4.82, ctr_status: "green",
          median_dur: 138, dur_status: "green", likes: 42, comments: 16, fans: 11, interact_status: "green",
          rpm_10k: 52.4, rpm_status: "green", recent5_income: 38.6,
        },
        trends_14d: makeTrends(),
        income_30d: makeIncome30(),
        recent_articles: [
          { title: "零依赖原生 JS 搭出苹果 Bento 看板：比 React 快 10 倍？", time: "12-24 10:30", imp: 18420, read: 1640, ctr: 8.9, duration_s: 164, income: 24.8, rpm_10k: 151.2, likes: 46, comments: 19, fans: 8, has_ad: true, diag: "爆款潜质", diag_tone: "green" },
          { title: "6 个让前端秒变高级的微交互开源库实测", time: "12-22 10:30", imp: 12180, read: 980, ctr: 8.05, duration_s: 142, income: 16.4, rpm_10k: 167.3, likes: 31, comments: 12, fans: 5, has_ad: true, diag: "优先扩写", diag_tone: "green" },
          { title: "创作者多平台复盘仪表盘怎么设计最省心？", time: "12-19 10:30", imp: 7420, read: 420, ctr: 5.82, duration_s: 118, income: 8.2, rpm_10k: 195.2, likes: 18, comments: 7, fans: 3, has_ad: true, diag: "正常观察", diag_tone: "amber" },
        ],
        recent_wt: [
          { title: "刚用原生 CSS + Embla 复刻了苹果滑轨，打包不到 60KB", time: "12-25 18:30", imp: 6420, read: 334, ctr: 5.2, likes: 24, comments: 8, diag: "优先扩写", diag_tone: "green" },
          { title: "别再让 AI 每次都从零手搓弹窗和日历了", time: "12-23 18:30", imp: 4280, read: 167, ctr: 3.9, likes: 15, comments: 4, diag: "正常观察", diag_tone: "amber" },
        ],
        themes: [
          { tier: "S", name: "零构建高颜值开源工具实测", weight: 46, boost: true, benchmark: "篇均展 12K+ / CTR 7%+" },
          { tier: "A", name: "AI 工作流与效率组件拆解", weight: 34, boost: true, benchmark: "篇均展 6K+ / CTR 4.5%+" },
          { tier: "B", name: "独立开发者复盘日记", weight: 20, boost: false, benchmark: "稳健涨粉" },
        ],
        ab_test: {
          next_recommended: "A 组 · 极简卡片",
          recommendation: "A_minimal_card",
          groups: {
            A_q_cute: { label: "极简卡片", avg_ctr: 5.8, count: 10, sum_imp: 64200, sum_rd: 3720 },
            B_scene_bold: { label: "大字对比", avg_ctr: 4.9, count: 8, sum_imp: 41800, sum_rd: 2048 },
          },
        },
        blacklisted_genes: ["标题党套路", "情绪贩卖"],
        hot_radar: {
          updated_at: "2026-12-26 15:40",
          p0_topics: ["#开源效率工具#", "#AI编程实战#", "#前端设计系统#"],
          avoid_topics: ["#八卦杂谈#"],
          radar_items: [{ source: "热榜", title: "轻量级无构建 Web 应用重新走红（示例雷达）" }],
        },
      },
      wechat: {
        key: "wechat", name: "微信公众号 · 硅基笔记", portal_url: "https://mp.weixin.qq.com",
        collected_at: "2026-12-26 16:00",
        schedule: "每日 11:40 贴图备稿 · 14:40 数据复盘",
        note: "演示数据：以 3:4 极简对比贴图为主、高热长文为辅",
        next_post: "3:4 对比卡：原生 vs React 包体积（12-27 11:40）",
        pivot_alert: false,
        monetization_status: "已过 100 粉 · 冲刺 500 粉流量主",
        fans: 342, net_user_7d: 48, target_100: 100, target_500: 500,
        pct_100: 100, pct_500: 68, valid_posts_count: 18, valid_long_count: 6, valid_sticker_count: 12,
        live_read_total: 2102, live_share_total: 134, other_revenue_cny: 120.0,
        manual: { revenue_cny: 420.0 },
        algo_gates: [
          { label: "打开率", weight: "35%", value: "14.2%", target: "≥10%", redline: "<6%", status: "green" },
          { label: "完读率", weight: "30%", value: "61.5%", target: "≥50%", redline: "<30%", status: "green" },
          { label: "分享率", weight: "25%", value: "4.8%", target: "≥3%", redline: "<1.5%", status: "green" },
          { label: "取关率", weight: "10%", value: "0.9%", target: "≤2%", redline: ">4%", status: "green" },
        ],
        themes: [
          { label: "一痛点一玩法 + 模板领取", weight: 45, path: "3:4 对比贴图 → 关键词领源码" },
          { label: "新工具上手实测横评", weight: 35, path: "实测截图 + 性能数字表" },
          { label: "前端避坑与效率心得", weight: 20, path: "短平快清单卡" },
        ],
        topic_pool: [
          { title: "3:4 极简对比卡：原生 vs React 包体积", format: "贴图", source: "选题池", status: "排队中" },
          { title: "一键复用开源组件的提示词模板", format: "贴图", source: "读者提问", status: "待撰写" },
          { title: "离线看板 60KB 实现丝滑滚数字复盘", format: "长文", source: "热点雷达", status: "已排期" },
        ],
        highlights: [
          "近 7 日贴图转发率高于长文 1.6 倍，适合拉新涨粉。",
          "文末固定放一个可复制模板口令，互动率提升显著。",
        ],
        posts: [
          { post_type: "贴图", title: "6 个顶级开源 UI 零件，给原生 HTML 注入灵魂", copyright: true, published_at: "12-25 11:45", read_num: 842, share_num: 46, finish_rate: 64.2, data_status: "实时初见", is_deleted: false, link: "https://mp.weixin.qq.com", appmsgid: "demo-wx-01" },
          { post_type: "长文", title: "零 React 构建一个会滚动的苹果风数据看板", copyright: true, published_at: "12-23 11:50", read_num: 1260, share_num: 88, finish_rate: 58.9, data_status: "已出数", is_deleted: false, link: "https://mp.weixin.qq.com", appmsgid: "demo-wx-02" },
        ],
      },
      douyin: {
        key: "douyin", name: "抖音 · 光影实验室", portal_url: "https://creator.douyin.com",
        doubridge_url: "https://creator.douyin.com", collected_at: "2026-12-26 16:00",
        account: {
          nickname: "光影实验室", fans: 3420, likes: 18420, works_count: 42,
          metrics_7d: {
            play: { val: 18600, diff: "+4280" }, net_fans: { val: 86, diff: "+24" },
            digg: { val: 940, diff: "+210" }, comment: { val: 78, diff: "+18" },
            share: { val: 124, diff: "+36" }, profile_visit: { val: 512, diff: "+118" },
          },
        },
        avg_bounce_2s: 31.4, avg_complete_rate: 46.8,
        manual: { revenue_cny: 690.0, consult_leads: 14 },
        doubridge: {
          eligible: true,
          status: "approved",
          label: "已开通（演示状态）",
          status_text: "已开通（演示状态）",
          publish_gate_url: "creator.douyin.com",
          publish_gate_text: "演示模式：互动内容发布权限已开启，支持上传预览与定时排期。",
        },
        recent_works: [
          { title: "30 秒看懂苹果风 Bento 动效是怎么做出来的", created_at: "12-24 18:15", status: "推荐池", play_num: 8420, digg_num: 486, collect_num: 214, comment_num: 42, share_num: 68, duration: "00:34", fans_gain: 38, complete_rate: "52.1%", bounce_2s: "28.5%", bounce_num: 28.5, bounce_tone: "green" },
          { title: "不用任何框架，也能写出丝滑翻牌数字动画", created_at: "12-21 18:15", status: "已发布", play_num: 6180, digg_num: 312, collect_num: 148, comment_num: 26, share_num: 39, duration: "00:29", fans_gain: 24, complete_rate: "44.6%", bounce_2s: "33.2%", bounce_num: 33.2, bounce_tone: "green" },
        ],
        local_episodes: [
          { ep: "EP-12", title: "苹果滑轨与磁吸指示条拆解", critic_score: 91, duration_sec: 34, status: "published" },
          { ep: "EP-13", title: "Sonner 扑克堆叠通知原理", critic_score: 88, duration_sec: 31, status: "scheduled" },
        ],
        pipeline: { spec: "1080P 60fps", schedule: "每周二/四/六 18:15 黄金档", version: "Demo Pipeline v2.0", manifest_count: 13 },
        highlights: ["悬念 3 选 1 开场跳出率降低 18%"],
      },
      x: {
        key: "x", name: "X · @creator_demo", portal_url: "https://x.com",
        wechat_id: "creator_demo_contact",
        collected_at: "2026-12-26 16:00", followers: 1120, following: 168, leads: 28, leads_target: 100, leads_pct: 28,
        avg_views: 4280,
        revenue_cny: 1280.0, washed_unfollowed: 34, safe_followed: 62, engage_count: 14, engage_target_views_sum: 246000,
        dm: { unread: 0, convs: 12, alert: false },
        funnel: { exposure_current: 92000, exposure_pct: 61, leads_current: 28, leads_pct: 28 },
        stages: [
          { idx: 1, name: "定位建号", window: "第 1–2 周", status: "done", goal: "统一头像/简介/置顶作品" },
          { idx: 2, name: "内容破冰", window: "第 3–4 周", status: "done", goal: "连发开源动效短片" },
          { idx: 3, name: "私域承接", window: "第 5–8 周", status: "active", goal: "引导至咨询入口" },
          { idx: 4, name: "百粉达成", window: "第 9–12 周", status: "pending", goal: "累计 ≥ 100 精准线索" },
        ],
        engage_replies: [
          { target_handle: "design_daily_demo", topic: "Zero-dependency dashboard patterns", target_views: 142000, reply_views: 6840, reply_likes: 124, date: "2026-12-25", reply_url: "https://x.com", reply_text: "Just shipped a zero-React Apple Bento dashboard with 6 offline micro-interactions under 60KB gzipped." },
          { target_handle: "frontend_lab_demo", topic: "Best vanilla JS tooltip positioning", target_views: 104000, reply_views: 4120, reply_likes: 76, date: "2026-12-23", reply_url: "https://x.com", reply_text: "Bundled Floating UI DOM offline + high-contrast pill styling. Works even on static HTML files." },
        ],
        latest_posts: [
          { id: "100000101", text_head: "Built a pure HTML/CSS Apple Bento studio dashboard — 0 frameworks, 100% offline.", time_cst: "12-25 20:10", views: 5420, likes: 168, replies: 19, bookmarks: 242, deleted_after_patrol: false, url: "https://x.com" },
          { id: "100000102", text_head: "6 kinetic micro-interactions that instantly make plain dashboards feel alive.", time_cst: "12-22 19:40", views: 3140, likes: 96, replies: 11, bookmarks: 158, deleted_after_patrol: false, url: "https://x.com" },
        ],
        scoreboard: [
          { label: "第 6 周（示例）", following: 168, followers: 1120, dm: 12, total_leads: 28, note: "双语演示视频带来 6 条高意向私域线索", is_pending: false },
          { label: "第 5 周（示例）", following: 174, followers: 1048, dm: 9, total_leads: 22, note: "蓝 V 互动帖单条曝光破 6K", is_pending: false },
        ],
      },
      xianyu: {
        key: "xianyu", name: "闲鱼 · 数字书房", portal_url: "https://www.goofish.com", manage_url: "https://www.goofish.com",
        collected_at: "2026-12-26 16:00",
        sync_note: "演示快照 · 零真实店铺数据",
        portal_label: "闲鱼首页",
        manage_label: "我的在售",
        account: { shop_name: "数字书房", old_name: "旧店名示例", username: "demo_shop" },
        online_count: 2,
        cleared_old_count: 0,
        delivery_dir: "./demo-bundles",
        archive_root: "./demo-archive",
        summary: {
          total_books: 48,
          qa_ok_count: 48,
          pages_total: 1280,
          pdf_in_products: 48,
          pdf_in_parent: 0,
          pdf_parent_names: [],
          pdf_mb_total: 12.6,
        },
        cleanup_plan: { exists: true, path: "./demo-cleanup-plan.json" },
        views_source: { kind: "none", label: "演示快照" },
        category_counts: [
          { key: "ui", label: "UI 模板", count: 24 },
          { key: "motion", label: "动效组件", count: 24 },
        ],
        online_items: [
          { item_id: "DEMO-1001", title: "苹果风 Bento 仪表盘纯静态模板（MIT 魔改版）", bundle: "入门包", price: 9.9, price_text: "¥9.90", views: 412, wants: 38, status: "在售", url: "https://www.goofish.com" },
          { item_id: "DEMO-1002", title: "原生 JS 六大交互组件离线包合集", bundle: "全集包", price: 29.9, price_text: "¥29.90", views: 284, wants: 26, status: "在售", url: "https://www.goofish.com" },
        ],
        bundles: [
          { short: "入门尝鲜包", name: "入门尝鲜包", online: true, item_id: "DEMO-1001", price: 9.9, price_text: "¥9.90", competitor_low: 19.9, competitor_text: "¥19.90", title: "纯 HTML/CSS Bento 双主题模板 + 本地一键启动", deliver: "网盘直发（示例）", title_clean: true, url: "https://www.goofish.com" },
          { short: "全套进阶包", name: "全套进阶包", online: true, item_id: "DEMO-1002", price: 29.9, price_text: "¥29.90", competitor_low: 39.9, competitor_text: "¥39.90", title: "含 7 平台演示数据 + 自定义图标脚本 + 图解指南", deliver: "网盘直发（示例）", title_clean: true, url: "https://www.goofish.com" },
        ],
        pricing: {
          sheet_updated_at: "2026-12-26 16:00",
          sheet_path: "demo_pricing.json",
          rule: "示例分层定价策略",
          items: demoPricingItems,
        },
        books: [
          { name: "苹果风 Bento 首页模板", cat: "ui", cat_label: "UI 模板", pages: 24, pdf_state: "in_dir", pdf_label: "成品内", sensitive_hits: [], views: 412, in_trial20: true, has_view: true, suggestion_label: "保留", qa_ok: true, current_title: "苹果风 Bento 首页静态模板", new_title: "苹果风 Bento 首页静态模板（双主题）" },
          { name: "Sonner 3D 扑克堆叠通知组件", cat: "motion", cat_label: "动效组件", pages: 18, pdf_state: "in_dir", pdf_label: "成品内", sensitive_hits: [], views: 284, in_trial20: true, has_view: true, suggestion_label: "保留", qa_ok: true, current_title: "3D 扑克通知组件源码", new_title: "Sonner 风格 3D 扑克通知组件源码" },
          { name: "cmdk 毛玻璃快捷搜索面板", cat: "motion", cat_label: "动效组件", pages: 22, pdf_state: "in_dir", pdf_label: "成品内", sensitive_hits: [], views: 196, in_trial20: false, has_view: true, suggestion_label: "保留", qa_ok: true, current_title: "毛玻璃命令面板源码", new_title: "cmdk 风格毛玻璃快捷指令面板源码" },
        ],
        tasks: [{ status: "ready", title: "周末更新 2 套新配色演示", detail: "新增森林绿与落日橙两套 CSS 变量包", tag: "P2" }],
      },
      xhs: {
        key: "xhs", name: "小红书 · 灵感小铺", portal_url: "https://creator.xiaohongshu.com", red_app_url: "https://creator.xiaohongshu.com",
        tool_url: "https://creator.xiaohongshu.com",
        collected_at: "2026-12-26 16:00",
        sync_note: "演示快照 · 零真实账号数据",
        portal_label: "创作服务平台",
        red_app_label: "Builder Hub 小工具",
        tool_label: "开发文档",
        xhs_id: "demo_xhs_001",
        account: { nickname: "灵感小铺" },
        metrics: { fans: 486, following: 18, fans_target: 500, notes: 24, likes: 1640, recent_7d_views: 14120, recent_7d_period: "12-19 ~ 12-25", tools_submitted: 3, tools_packed: 6, tools_approved: 3 },
        kb_item: { price_text: "¥39" },
        kit: {
          state: "ready",
          zip_count: 6,
          file_count: 6,
          total_mb: 4.8,
          dir: "./demo-minitools",
          zips: ["demo_tool_01.zip", "demo_tool_02.zip", "demo_tool_03.zip", "demo_tool_04.zip", "demo_tool_05.zip", "demo_tool_06.zip"],
          files: [],
        },
        minitools: [
          { name: "极简番茄计时器（示例）", version: "V1.0.0", app_id: "demo-app-01", size_kb: 420, audit_check: "通过", price: "免费", permissions: "无", status: "已上线" },
          { name: "配色对比度检查卡（示例）", version: "V1.0.0", app_id: "demo-app-02", size_kb: 380, audit_check: "审验中", price: "免费", permissions: "无", status: "审核中" },
        ],
        notes_list: [
          { title: "零框架做了一个苹果风 Bento 仪表盘", published_at: "2026-12-24 19:20", duration: "00:36", imp: 8420, views: 1120, ctr: 13.3, likes: 268 },
          { title: "6 个让网页质感飙升的微交互组件", published_at: "2026-12-21 18:50", duration: "00:42", imp: 5700, views: 740, ctr: 12.9, likes: 184 },
        ],
        pack_checklist: [
          "本地静态打包，零外链 CDN 依赖。",
          "双端主题切换与移动端安全区适配完成。",
        ],
        pricing: {
          sheet_updated_at: "2026-12-26 16:00",
          sheet_path: "demo_pricing.json",
          items: demoPricingItems,
        },
        tasks: [{ status: "doing", title: "发布苹果风看板拆解图集", detail: "冲击 500 粉解锁官方合作工具", tag: "P0" }],
      },
      bili: {
        key: "bili", name: "B站 · 动效工坊", portal_url: "https://member.bilibili.com", manage_url: "https://member.bilibili.com", space_url: "https://www.bilibili.com", tool_url: "https://www.bilibili.com",
        collected_at: "2026-12-26 16:00",
        sync_note: "演示快照 · 公开数据示例",
        portal_label: "创作中心",
        manage_label: "稿件管理",
        space_label: "个人空间",
        tool_label: "互动工具文档",
        games_dir: "./demo-games",
        uid: "demo_uid",
        account: { uname: "动效工坊", vip: "UP主", up_days: 120 },
        metrics: { fans: 612, following: 36, views: 12420, likes: 486, favs: 312, videos: 19, videos_scheduled: 2, drafts: 2, toys_live: 2 },
        cleanup_done: { total: 0, renamed_cn: 0, hidden_self_only: 0 },
        toy_status: { state: "已开通", approved: true, review_cycle: "演示状态" },
        scheduled_videos: [
          { bvid: "BV1demo0001", title: "零框架复刻苹果 Bento 看板全流程", schedule_at: "12-27 18:30", duration: "04:12", status: "定时发布", ai_declared: true },
          { bvid: "BV1demo0002", title: "NumberFlow 滚数字原理 3 分钟讲透", schedule_at: "12-29 18:30", duration: "03:08", status: "定时发布", ai_declared: true },
        ],
        published_videos: [
          { bvid: "BV1demo0003", title: "Embla Carousel 惯性滑轨源码解读", date: "12-22", play: 5420, like: 268, fav: 186, status: "已发布" },
          { bvid: "BV1demo0004", title: "Floating UI 边界防遮挡定位实战", date: "12-18", play: 4180, like: 194, fav: 126, status: "已发布" },
        ],
        games: [
          { name: "bento-demo-kit", file_count: 14, size_mb: 0.4, uses_douyin_sdk: false, has_index: true },
          { name: "sonner-stack-lab", file_count: 8, size_mb: 0.2, uses_douyin_sdk: false, has_index: true },
        ],
        animation: {
          series_name: "前端微交互动画系列",
          episode_total: 12,
          published: 8,
          bili_published: 8,
          bili_scheduled: 2,
          status_counts: { published: 8, scheduled: 2, planned: 2 },
        },
        pricing: {
          sheet_updated_at: "2026-12-26 16:00",
          sheet_path: "demo_pricing.json",
          items: demoPricingItems,
        },
        tasks: [{ status: "ready", title: "补充源码仓库置顶评论", detail: "上线后引导观众体验 GitHub Pages 演示", tag: "P2" }],
      },
    },
  };
})();
