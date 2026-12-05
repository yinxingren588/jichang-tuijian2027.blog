export const SITE_CONFIG = {
  title: '2027 机场推荐与实测指南',
  shortTitle: '机场推荐 2027',
  description:
    '专注 2027 年优质机场推荐、IEPL/IPLC 专线实测、晚高峰 4K 流媒体与 AI 解锁评测、协议科普与避坑指南。',
  url: 'https://jichang-tuijian2027.blog',
  locale: 'zh-CN',
  author: {
    name: '2027 节点测评组',
    bio: '长期追踪晚高峰节点稳定性、专线延迟、流媒体与 AI 解锁表现的独立评测团队。',
  },
  nav: [
    { label: '首页', href: '/' },
    { label: '机场总榜', href: '/airports' },
    { label: '横向对比', href: '/compare' },
    { label: '深度文章', href: '/blog' },
    { label: '新手教程', href: '/tutorials' },
    { label: '客户端', href: '/download' },
    { label: '工具箱', href: '/tools' },
  ],
  categories: [
    '年度榜单',
    '深度评测',
    '避坑指南',
    '协议科普',
    '客户端教程',
  ] as const,
  faqs: [
    {
      q: '2027 年选择机场最应该关注哪几个指标？',
      a: '建议优先看四点：1）晚高峰（20:00-23:00）丢包率与 4K 缓冲速度；2）线路架构（IEPL/IPLC 专线通常比普通中转更稳）；3）对 ChatGPT/Claude、Netflix、Disney+ 的原生解锁情况；4）运营年限与月付支持情况，尽量避免只支持年付的新站。',
    },
    {
      q: 'IEPL 专线机场和普通 BGP 中转机场有什么区别？',
      a: 'IEPL/IPLC 属于内网跨境专线，不过公网防火墙审查，延迟低且晚高峰抗波动能力极强，适合远程办公、游戏与重度 AI 用户；普通 BGP 中转依赖公网入口质量，价格更亲民，日常看视频和网页浏览性价比很高。',
    },
    {
      q: '2027 年主流协议 Trojan、Shadowsocks、Hysteria2 怎么选？',
      a: '在专线场景下，Shadowsocks (AEAD) 和 Trojan 依然是延迟最低、客户端兼容性最好的主力协议；在直连或弱网丢包环境下，基于 QUIC 的 Hysteria2 具有明显的速度优势，但部分校园网或企业网可能对 UDP 限速。',
    },
    {
      q: '为什么你们建议新用户优先选择“月付”或“按量付费”？',
      a: '机场属于动态变化的网络服务，再好的老牌机场也可能因上游线路调整而影响本地体验。先买一个月或小流量包实测本地宽带（电信/联通/移动）晚高峰表现，确认满意后再考虑季度或年度套餐是最稳妥的做法。',
    },
  ],
};
