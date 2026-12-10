# 核心 20 家机场数据溯源与 SHA-256 审计报告（`core-20-airport-data-audit.md`）

- **审计目标**：只读核查 `2027kexueshangwang.homes`、`tiziznz2027.mom`、`tizizhijia2027.click` 与 `jichangtu2027.top` 的真实数据文件，锁定自有 20 家核心品牌、61 款套餐、闪跃 4 款官方套餐与最新 AFF、光速云优惠码 `AMM` 及其他优惠码真实状态，并记录原始 SHA-256。
- **合规红线**：严禁修改任何历史 JSON，严禁引入 B 组候选（`云图机场`、`鲲鹏加速`、`瞬云`）或任何第三方同行机场（如机场妈妈等）。

---

## 1. 跨快照历史文件 SHA-256 校验链

经 Node.js `crypto.createHash('sha256')` 对本机四个历史目录实际读取计算，结果如下：

### A. 源头快照：`D:\公司赞助\2027kexueshangwang.homes\src\data`
| 文件名 | 字节数 | SHA-256 |
| :--- | ---: | :--- |
| `providers.json` | 29,714 | `4748ce022b1e9c4b799e42d95a7a5c123d6d82b539dfb334cb9b88b941638902` |
| `plans.json` | 19,711 | `addffa1d64d38b7c321551cf62c60c93243069facf10fdc1753bb17971d1e57a` |
| `aff-links.json` | 12,443 | `e8874ed7b520bcb6f99d225478d72b0f0550d11d7f9b16e260fb602a132e107b` |
| `raw-aff-links.json` | 27,412 | `ec889b8f51d95075d44b7a612da729d10909292bdf76cd8897856ecb8f745f8e` |
| `data-issues-ledger.json` | 22,763 | `7bbdce5ba9125b84ee7554878910a9699d44a02f5583faff5b22312c4c154dbe` |

### B. 第一站：`D:\公司赞助\tiziznz2027.mom\src\data\group-a`
| 文件名 | 字节数 | SHA-256 | 相对上游变化 |
| :--- | ---: | :--- | :--- |
| `providers.json` | 29,719 | `ade3e3fd798b8539f2dd29444d300b8350244b9298cb873b71298bf151e75e5f` | 补充闪跃官网截图 4 套餐摘要 |
| `plans.json` | 21,450 | `cf72bdaee894476cb9eca2879a3502976185156f4e5243441ededd051a42c56c` | 写入闪跃 4 款官方套餐，总计 61 条 |
| `aff-links.json` | 12,443 | `e8874ed7b520bcb6f99d225478d72b0f0550d11d7f9b16e260fb602a132e107b` | 与上游一致 |
| `raw-aff-links.json` | 27,412 | `ec889b8f51d95075d44b7a612da729d10909292bdf76cd8897856ecb8f745f8e` | 与上游一致（含 3 条非核心排除记录） |
| `data-issues-ledger.json` | 22,845 | `b93997d3d38f23166b8e5b8a9c057a88b2721188a1d1197fda6f5ad511199f83` | 差异台账更新 |

### C. 第二站与第三站：`tizizhijia2027.click\src\data\core` 与 `jichangtu2027.top\src\data\core`（两站 6 个核心 JSON 哈希完全一致）
| 文件名 | 字节数 | SHA-256 | 相对 `tiziznz2027.mom` 变化 |
| :--- | ---: | :--- | :--- |
| `providers.json` | 31,552 | `fa387276268a4f435086bef9517301ecb4ac2a27de9f3dded9e76e8deabe0eb1` | 更新光速云 `AMM`（`recorded_pending_checkout`）与闪跃最新 AFF `pps123.flashleapaff.com` |
| `plans.json` | 21,450 | `cf72bdaee894476cb9eca2879a3502976185156f4e5243441ededd051a42c56c` | 与 `tiziznz2027.mom` 完全一致（61 条） |
| `aff-links.json` | 16,713 | `c0c93c8a7cc6f8457f297b6b1beb4f14ad1f4af71f9a70b6d4b4dcd49d722a60` | 锁定闪跃最新 AFF 与 20 家正式 AFF |
| `raw-aff-links.json` | 27,412 | `ec889b8f51d95075d44b7a612da729d10909292bdf76cd8897856ecb8f745f8e` | 四站完全一致，保持原始追溯 |
| `coupons.json` | 11,737 | `582500954bc57512926e3dcb264a911318529362b52860bcd10194abf7624598` | 独立抽出 20 家优惠码与三态核验台账 |
| `data-issues-ledger.json` | 8,679 | `88b19bdb7c8b507159a8a20e5065b7e170a07dd7389fb2500406b2a9305471f1` | 精简并固化结构性异常标记 |

**结论**：`2027jichangku.homes` 将以 `jichangtu2027.top\src\data\core`（与 `tizizhijia2027.click\src\data\core` 字节级一致）作为唯一只读核定基线导入，并用上述 6 个 SHA-256 写入 `sync-manifest.json` 与构建前强制校验锁。

---

## 2. 自有 20 家核心品牌、锁定排名、AFF 与优惠码完整台账

| 排名 | 品牌 ID | 品牌名 | 成立年 | 最低月付 | 线路与协议 | 最新 AFF URL（代码） | 优惠码 | 优惠码核验状态 |
| :---: | :--- | :--- | :---: | :---: | :--- | :--- | :---: | :--- |
| **1** | `huanqiuti` | **环球梯**（固定第一） | 2024 | ¥19 | IEPL / VLESS | `https://123pps01.huanqiutiaff.com/#/?code=j5VBUvw0` | `HQ66` | `snapshot_recorded` |
| 2 | `dalaoyun` | 大佬云 | 2024 | ¥19.99 | IEPL / VLESS | `https://ppsvip01.dalaoyunaff.com/#/?code=Iz1GlCVa` | `dly88` | `snapshot_recorded` |
| 3 | `yunjixiexian` | 云界线 | 2024 | ¥22 | IEPL / VLESS | `https://pps12.yunjiexianaff.com/#/?code=6Y9vSMcc` | `yjx888` | `snapshot_recorded`（快照记录：年付券后约 ¥5.6/月） |
| 4 | `shenxingjiasu` | 神行加速 | 2024 | ¥23 | IEPL / VLESS | `https://pps123.shenxingaff.com/#/?code=6tQ7zHUc` | `sx0077` | `snapshot_recorded` |
| 5 | `liulianyuan` | 榴莲云 | 2024 | ¥24 | IEPL / VLESS | `https://pps123.liulianyunaff.com/#/?code=MsZP3u7G` | `ll88` | `snapshot_recorded` |
| 6 | `shandianshu` | 闪电鼠 | 2024 | ¥22 | IEPL / VLESS | `https://ppsvip01.shandianshuaff.com/#/?code=QbLF8tjB` | `sds88` | `snapshot_recorded` |
| 7 | `jilian` | 极连云 | 2025 | ¥9.9 | IPLC/IEPL / Trojan | `https://haozevpn.jlyvipaff.com/#/?code=jwCMOvQO` | `JLY888` | `snapshot_recorded` |
| 8 | `guangsuyun` | 光速云 | 2025 | ¥18 | IEPL / VLESS | `https://qscvd.guangzssytt.buzz/#/?code=E0h6nk90` | `AMM` | `recorded_pending_checkout`（新人注册8折） |
| 9 | `yinxingren` | 隐形人 | 2024 | ¥24 | IEPL / VLESS | `https://rfadteb.invisibleattt.sbs/#/?code=eoNgb3g7` | `-` | `no_coupon` |
| 10 | `feiv` | 飞V | 2022 | ¥25 | IEPL/BGP专线 / VLESS | `https://5qf0zkp6ut.flyvttt.sbs/#/?code=gpjPGyNB` | `-` | `no_coupon` |
| **11** | `shanyue` | **闪跃**（4款官方套餐） | 2027 | ¥24 | IPLC / 主流兼容协议 | `https://pps123.flashleapaff.com/#/?code=bXTk7wDp` | `-` | `no_coupon` |
| 12 | `lingdongyun` | 灵动云 | 2025 | ¥20 | IEPL / VLESS/Trojan | `https://eascaa.lingdongyunttt.homes/#/?code=RpGCuoDH` | `-` | `no_coupon` |
| 13 | `tiziyun` | 梯子云 | 2025 | ¥25 | IEPL / VLESS | `https://hbgfko.ladderttt.sbs/#/?code=Sp0UiVhB` | `-` | `no_coupon` |
| 14 | `muguangjiasu` | 暮光加速 | 2025 | ¥20 | IPLC/BGP专线 / VLESS | `https://wfsdaz.twilightttt.sbs/#/?code=JSEqkYiV` | `-` | `no_coupon` |
| 15 | `langwang` | 浪网 | 2025 | ¥30 | BGP多线/专线 / VLESS/Trojan | `https://nasitj.wavenetttt.sbs/#/?code=eX0eW9FH` | `-` | `no_coupon` |
| 16 | `guangnianti` | 光年梯 | 2025 | ¥18 | IEPL / VLESS | `https://gnt001.gntvipaff.cc/#/?code=PQhPFDhO` | `GNT80` | `snapshot_recorded` |
| 17 | `kexin` | 可信云 | 2024 | ¥15 | IPLC/IEPL / VLESS | `https://everett7623.kosingaff.com/#/?code=sFKkfEYs` | `kxy80` | `snapshot_recorded` |
| 18 | `sujie` | 速界 | 2024 | ¥15 | IEPL / VLESS | `https://pygllc.speedworldaff.cc/#/?code=kcoensXG` | `sujie888` | `snapshot_recorded` |
| 19 | `bianyuan` | 边缘节点 | 2027 | ¥15 | IPLC / VLESS | `https://wep.edgenovaaff.com/#/?code=mLLL6h6F` | `xk808` | `snapshot_recorded` |
| 20 | `kuaili` | 快狸 | 2027 | ¥15 | IPLC/专线 / VLESS | `https://fanxiaobin.kuailiaff.com/#/?code=e0cAmK7F` | `kl888` | `snapshot_recorded` |

---

## 3. 闪跃 4 款官方截图套餐与 61 款全量套餐核查摘要

### 闪跃（`shanyue`）4 款锁定官方套餐
1. `shanyue-annual-60g`：**闪跃年付版 60GB/月** — `¥96 / 年`（`monthly_reset`，全 IPLC 专线，x1 倍率，晚高峰不限速）
2. `shanyue-annual-120g`：**闪跃年付版（高）120GB/月** — `¥180 / 年`（`monthly_reset`，全 IPLC 专线，x1 倍率，晚高峰不限速）
3. `shanyue-monthly-150g`：**闪动 (Flicker) 150GB** — `¥24 / 月`（`monthly_reset`，全 IPLC 专线，原生 IP 解锁主流流媒体及 ChatGPT/TikTok，x1 倍率，`isPrimaryMonthly: true`）
4. `shanyue-monthly-300g`：**飞跃 (Leap) 300GB** — `¥44 / 月`（`monthly_reset`，全 IPLC 专线，原生 IP 解锁主流流媒体及 ChatGPT/TikTok，x1 倍率）

### 61 款套餐结构与特殊口径警示（由 `data-issues-ledger.json` 保护）
- **总数**：61 款套餐，严格归属上述 20 个 `brandId`，每个品牌 2–4 款。
- **周期分布**：
  - `monthly_reset`（月付 + 常规年付按月重置）：53 款（含 13 款年付按月重置，如环球梯 ¥96/60GB/月、云界线 ¥96/60GB/月、闪跃 ¥96/¥180 等）。
  - `annual_total`（**整年一次性总量，不按月重置**）：**2 款** — `lingdongyun-annual-70g-year`（灵动云 ¥99/70GB/年）与 `muguangjiasu-annual-70g-year`（暮光加速 ¥109/70GB/年）。UI 与算价器必须强制高亮标注「整年总量（约 5.83GB/月）」，禁止混淆为每月 70GB。
  - `lifetime_quota`（一次性不限时流量包）：**6 款** — 隐形人（¥229/160GB）、飞V（¥189/130GB）、灵动云（¥199/150GB）、梯子云（¥169/120GB）、暮光加速（¥219/150GB）、浪网（¥239/180GB）。
- **模糊区间保守处理**：`kuaili`（快狸）`30~50GB` 区间按保守下限 `30GB` 计入单 GB 核算，页面同步标注官方区间说明。
- **排除名单声明**：`raw-aff-links.json` 中存在 3 条非核心品牌（`云图机场`、`鲲鹏加速`、`瞬云`）及 1 条极连云重复 RAW 记录，以及所有同行品牌（如机场妈妈等），本项目严格排除，绝不录入正式数据库。

---

## 4. 最终核定核心数据修订（2026-12-10 生效）

依据项目最新核定指令完成以下正式数据锁升级（其余 19 家套餐、AFF、优惠码及闪跃 4 款套餐、闪跃 AFF 均保持不变）：
1. **闪跃（`shanyue`）固定排名调整至第 7 位（`rankReference: 7`）**，连续 1–20 顺延如下：
   - `#1` 环球梯 → `#2` 大佬云 → `#3` 云界线 → `#4` 神行加速 → `#5` 榴莲云 → `#6` 闪电鼠 → **`#7` 闪跃** → `#8` 极连云（原 #7） → `#9` 光速云（原 #8） → `#10` 隐形人（原 #9） → `#11` 飞V（原 #10） → `#12`–`#20` 顺位保持不变。
2. **闪跃优惠码更新为 `shanyue`**（状态 `snapshot_recorded`），**保留闪跃现行 AFF 链接 `https://pps123.flashleapaff.com/#/?code=bXTk7wDp`**（AFF 更新暂缓，不擅自替换）。
3. **更新后核心 JSON SHA-256 锁（`sync-manifest.json`）**：
   - `providers.json`：`35367b560471f5e4e500e6ba906b80ce190346cf18d13249c61124a31588a5bd`（31,667 bytes）
   - `aff-links.json`：`e593e35b51b8c0d49b575286a00162cdeca4faad980a0b9ebc33d8c6744881b7`（16,828 bytes）
   - `coupons.json`：`db00209d66a57aa35f92df6075d873e06bd8b554ae87925e265986dcdd656846`（11,852 bytes）
   - `plans.json`（未变动）：`cf72bdaee894476cb9eca2879a3502976185156f4e5243441ededd051a42c56c`（21,450 bytes）
   - `raw-aff-links.json`（未变动）：`ec889b8f51d95075d44b7a612da729d10909292bdf76cd8897856ecb8f745f8e`（27,412 bytes）
   - `data-issues-ledger.json`（未变动）：`88b19bdb7c8b507159a8a20e5065b7e170a07dd7389fb2500406b2a9305471f1`（8,679 bytes）
