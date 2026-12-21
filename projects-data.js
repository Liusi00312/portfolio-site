window.PROJECTS = [
  {
    id: "01",
    title: "车辆零部件表面缺陷视觉检测",
    meta: "2025 / 团队项目",
    roles: ["ai"],
    fit: "AI 算法 / CV / 工业视觉",
    tech: "YOLOv11 · PyTorch · Ultralytics · OpenCV · Flask",
    points: [
      "面向车身零部件表面微小缺陷，搭建基于 YOLOv11 的检测流程，输入图像后输出缺陷类别、位置与数量。",
      "使用 C3k2_ContextGuidedBlock 改进检测结构，引入上下文引导模块强化缺陷特征，并进行轻量化；训练采用多复合损失与动态样本匹配策略。",
      "负责数据集预处理、训练调参、性能测试与推理速度优化；误检漏检率控制在 10% 以内，单图检测耗时低于 100ms。",
      "检测服务通过接口与前端页面连接，支持结果展示与检测记录存储。"
    ],
    source: "D:/文档/服创（车辆缺陷检测项目）",
    result: "完成从数据、模型到接口的联调；指标以项目测试记录为准。"
  },
  {
    id: "02",
    title: "基于帧间差分编码的车路协同语义通信",
    meta: "2026 / 课程项目",
    roles: ["ai"],
    fit: "AI 算法 / 多媒体通信",
    tech: "Python · YOLOv8n · BDD100K · PyQt5 · PC 仿真",
    points: [
      "针对车路协同视频带宽占用较大的问题，采用物体级语义传输，仅传输检测目标与变化信息。",
      "使用 YOLOv8n 进行目标检测，按帧间差分做增量编码；在 PC 上使用 PyQt5 做仿真展示。",
      "基于 BDD100K 与 H.264、JPEG 对比带宽和延迟；PyQt5 界面支持参数调节、结果查看与 CSV 导出。"
    ],
    source: "D:/qq存储/多媒体课程/刘思彤20233801/多媒体py",
    repo: "https://github.com/Liusi00312/portfolio-projects/tree/main/car-road-semantic",
    result: "完成 PC 仿真与 PyQt5 界面验证，整理可复现代码与数据。"
  },
  {
    id: "03",
    title: "H&amp;E 病理图像细胞核分割",
    meta: "2026 / 课程项目",
    roles: ["ai"],
    fit: "AI 算法 / 医学图像 / 数据实验",
    tech: "UNet · PyTorch · Focal Loss · 距离变换 · 分水岭 · AJI",
    image: "assets/nuclei.png",
    imageAlt: "分离黏连细胞核前后的 AJI 对比",
    points: [
      "面向 H&amp;E 染色病理图像细胞核分割任务。训练集共 37 张图像，按 29 张训练、8 张验证划分，测试集 14 张仅用于最终推理。",
      "采用标准 UNet 进行二值语义分割，损失函数为 BCE+Dice；使用旋转、翻转、颜色扰动等增强方式，精度未提升，但训练集与验证集差距由 0.0146 降至 0.0037，过拟合有所缓解。",
      "将 BCE 替换为 Focal Loss 后，Dice 由 0.7512 提升至 0.7528；使用距离变换与分水岭分离黏连细胞核，AJI 由 0.2703 提升至 0.4389，提升 62%。"
    ],
    repo: "https://github.com/Liusi00312/portfolio-projects/tree/main/nuclei-segmentation",
    source: "D:/nuclei_seg",
    result: "基础 UNet 验证集 Dice 0.7512、IoU 0.6899；完成二值分割、损失函数与实例分离的消融对比，报告与可视化结果已整理。"
  },
  {
    id: "04",
    title: "物联网设备监控与远程控制平台",
    meta: "2026 / 个人项目",
    roles: ["front", "backend", "full"],
    fit: "前端 / 后端 / 全栈 / 物联网",
    tech: "Vue 3 · ECharts · 原生小程序 · Node.js · Flask · WebSocket · OneNET",
    points: [
      "实现设备监控系统：Web 端展示设备卡片、历史表格与告警状态，支持远程控制风扇、舵机与 LED；小程序端包含 5 个页面与底部 tabBar，支持实时数据、历史记录、远程控制与个人信息。",
      "Web 端基于 Vue 3 + ECharts，按 5 秒轮询 OneNET 设备属性，温度、烟雾、水位超过阈值时标红；小程序端通过 wx.request 获取数据、wx.connectSocket 接收 WebSocket 视频帧与检测结果，并以本地存储保存登录状态与检测记录。",
      "后端分为两部分：Node.js 使用 http/https 模块实现 OneNET 接口代理，处理 Authorization、OPTIONS 与 CORS，并托管前端静态文件；Flask 提供监控启动、停止、状态查询三个接口，使用 asyncio 与 websockets 在 8765 端口推送帧，FFmpeg 拉取 HTTP-FLV，按 640×360 读帧，约 25fps。"
    ],
    repo: "https://github.com/Liusi00312/portfolio-projects/tree/main/iot-monitor",
    source: "D:/D前端/test5/test5 - 7",
    result: "完成设备数据、远程控制、历史记录与视频监控的联通，Web 与小程序共用同一后端。"
  },
  {
    id: "05",
    title: "车辆缺陷检测 Web 系统",
    meta: "2025 / 团队项目",
    roles: ["front", "backend", "full"],
    fit: "前端 / 全栈 / 后端",
    tech: "React · Ant Design · Flask · Flask-SQLAlchemy · SQLite · YOLO",
    points: [
      "前端基于 React + Ant Design 实现登录、注册、图片上传、检测结果与上传历史；使用 hooks 管理状态，Upload 组件支持拖拽，并校验 JPG/PNG/GIF 格式与 10MB 大小限制。",
      "上传请求提交至后端 /predict，使用 FormData 传递文件与 userId；后端基于 Flask + Flask-SQLAlchemy，用户表与检测记录表分离，使用 UUID 主键，记录原图、结果图、缺陷位置、数量、置信度与时间。",
      "历史接口 /records 支持按 userId 与 type 过滤、按 page/pageSize 分页，并按时间倒序返回；前端使用 Table 展示，支持分页与图片预览。"
    ],
    repo: "https://github.com/Liusi00312/portfolio-projects/tree/main/vehicle-defect-web",
    source: "D:/文档/服创（web 界面代码）",
    result: "完成登录、上传、检测结果与历史记录的前后端联调；接口统一返回 JSON，异常记录堆栈并返回 500。"
  },
  {
    id: "06",
    title: "家庭管账微信小程序",
    meta: "2026 / 个人项目",
    roles: ["front", "backend", "full"],
    fit: "小程序 / 全栈 / 后端",
    tech: "微信云开发 · 云函数 · 云数据库 · 原生小程序",
    points: [
      "包含登录、首页、欠款、存款、设置 5 个页面，底部使用自定义 tabBar 切换。",
      "通过云函数 login 获取 openid，按 _openid 查询 users 集合实现自动登录；users 与 families 两个集合存储用户与家庭数据，saveFamilyData 更新后重新拉取。",
      "首页计算工资分配、还款比例与转入存款；欠款页计算预期欠款、实际欠款、额外还款与流水；存款页计算月初结转、本月转入、支出与月末结余；admin、dad、mom 三种角色具有不同操作权限。"
    ],
    repo: "https://github.com/Liusi00312/portfolio-projects/tree/main/family-account",
    source: "D:/family-account",
    result: "完成云函数、云数据库、角色与家庭数据验证，支持页面记账。"
  },
  {
    id: "07",
    title: "智能垃圾桶微信小程序",
    meta: "2025 / 个人项目",
    roles: ["front"],
    fit: "小程序 / 前端 / 物联网",
    tech: "原生小程序 · OneNET · Canvas 2D",
    points: [
      "包含登录、实时数据、远程控制、历史数据、我的 5 个页面，底部使用 tabBar 切换。",
      "实时页按 5 秒轮询 OneNET 设备属性，使用 Canvas 2D 绘制温湿度与姿态曲线；超过 5 分钟未上报时显示离线。",
      "远程页通过 OneNET setProperty 发送前进、后退、左转、右转指令，操作日志最多保留 15 条；历史页按日期与传感器类型筛选，计算最大值、最小值与平均值。"
    ],
    repo: "https://github.com/Liusi00312/portfolio-projects/tree/main/smart-trash",
    source: "D:/D前端/test5/test5 - 2 功能完整",
    result: "设备数据、远程控制与历史记录均可使用，由 OneNET 真实设备接口驱动。"
  }
];;
