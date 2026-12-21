window.PROJECTS = [
  {
    id: "01",
    title: "车辆零部件表面缺陷视觉检测",
    meta: "2025 / 团队项目",
    roles: ["ai"],
    fit: "AI 算法 / CV / 工业视觉",
    tech: "YOLOv11 · PyTorch · Ultralytics · OpenCV · Flask",
    points: [
      "面向车身零部件表面微小缺陷，做一套基于 YOLOv11 的检测流程，输入图像直接输出缺陷类别、位置和数量。",
      "网络部分用 C3k2_ContextGuidedBlock 改进检测结构，加入上下文引导模块强化缺陷特征，做了轻量化；训练用了多复合损失和动态样本匹配。",
      "我做数据集预处理、训练调参、性能测试和推理速度优化；结果误检漏检率控制在 10% 内，单图检测低于 100ms。",
      "检测服务通过接口和前端页面连接，页面上能看结果，后端能存检测记录。"
    ],
    source: "D:/文档/服创（车辆缺陷检测项目）",
    result: "完成了从数据到模型到接口的联调；主要指标以项目报告里的测试为准。"
  },
  {
    id: "02",
    title: "基于帧间差分编码的车路协同语义通信",
    meta: "2026 / 科研项目",
    roles: ["ai"],
    fit: "AI 算法 / 边缘计算 / 多媒体通信",
    tech: "Python · YOLOv8n · UDP · Jetson Xavier NX · BDD100K · PyQt5",
    points: [
      "针对车路协同视频带宽大、延迟高、丢包后检测失效的问题，做物体级语义传输：只传检测到的目标和变化信息，不传整帧视频。",
      "用 YOLOv8n 做目标检测，按帧间差分做增量编码；在 Jetson Xavier NX 上搭仿真平台，用 UDP 做传输，加了帧间恢复策略处理丢包。",
      "在 BDD100K 上和 H.264、JPEG 做对比，比较带宽、延迟和检测效果；用 PyQt5 做可视化界面，能调参数、看实时数据、导出 CSV。"
    ],
    source: "本地项目文件夹，暂时没有公网地址",
    result: "仿真链路和可视化界面都跑通，整理了一份可复现的代码和数据。"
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
      "任务是把 H&amp;E 染色病理图像里的细胞核分割出来。数据只有 37 张 Training 图，按 29 张训练、8 张验证划分，Test 14 张只做最终推理。",
      "先用标准 UNet 做二值语义分割，损失是 BCE+Dice；试了旋转、翻转、颜色扰动，发现精度没涨，但训练集和验证集的差距从 0.0146 降到 0.0037，过拟合轻了。",
      "把 BCE 换成 Focal Loss 后，Dice 从 0.7512 到 0.7528；再用距离变换和分水岭分离黏连细胞核，AJI 从 0.2703 提到 0.4389，涨了 62%。"
    ],
    repo: "https://github.com/Liusi00312/portfolio-projects/tree/main/nuclei-segmentation",
    source: "D:/nuclei_seg",
    result: "基础 UNet 验证集 Dice 0.7512、IoU 0.6899；最终把二值分割、损失函数和实例分离都做了消融/对比，报告和可视化在本地。"
  },
  {
    id: "04",
    title: "物联网设备监控与远程控制平台",
    meta: "2026 / 个人项目",
    roles: ["front", "backend", "full"],
    fit: "前端 / 后端 / 全栈 / 物联网",
    tech: "Vue 3 · ECharts · 原生小程序 · Node.js · Flask · WebSocket · OneNET",
    points: [
      "做了一套设备监控系统：Web 端看设备卡片、历史表格和告警状态，能远程控制风扇、舵机、LED；小程序端做成 5 个页面，底部 tabBar，能看实时数据、历史、远程控制和个人信息。",
      "Web 用 Vue 3 + ECharts，5 秒轮询 OneNET 设备属性，温度、烟雾、水位超过阈值就标红；小程序用 wx.request 拉数据，wx.connectSocket 接 WebSocket 视频帧和检测结果，登录状态和检测记录存在本地。",
      "后端分两块：Node.js 用 http/https 模块做 OneNET 接口代理，处理 Authorization、OPTIONS 和 CORS，顺便托管前端静态文件；Flask 提供监控启动、停止、状态查询三个接口，用 asyncio 和 websockets 在 8765 端口推帧，FFmpeg 拉 HTTP-FLV，按 640×360 读帧，约 25fps。"
    ],
    repo: "https://github.com/Liusi00312/portfolio-projects/tree/main/iot-monitor",
    source: "D:/D前端/test5/test5 - 7",
    result: "设备数据、远程控制、历史记录和视频监控都串起来了，Web 和小程序共用一套后端。"
  },
  {
    id: "05",
    title: "车辆缺陷检测 Web 系统",
    meta: "2025 / 团队项目",
    roles: ["front", "backend", "full"],
    fit: "前端 / 全栈 / 后端",
    tech: "React · Ant Design · Flask · Flask-SQLAlchemy · SQLite · YOLO",
    points: [
      "前端用 React + Ant Design 做登录、注册、图片上传、检测结果和上传历史；用 hooks 管状态，Upload 组件支持拖拽，校验 JPG/PNG/GIF 和 10MB。",
      "上传走后端 /predict，FormData 带文件和 userId；后端用 Flask + Flask-SQLAlchemy，用户表和检测记录表分开，UUID 做主要键，记录原图、结果图、缺陷位置、数量、置信度和时间。",
      "历史接口 /records 按 userId 和 type 过滤，支持 page/pageSize 分页，按时间倒序；前端用 Table 展示，能分页、预览图片。"
    ],
    repo: "https://github.com/Liusi00312/portfolio-projects/tree/main/vehicle-defect-web",
    source: "D:/文档/服创（web 界面代码）",
    result: "从登录到上传到结果到历史，前后端完整走通；接口返回统一 JSON，异常会记堆栈并返回 500。"
  },
  {
    id: "06",
    title: "家庭管账微信小程序",
    meta: "2026 / 个人项目",
    roles: ["front", "backend", "full"],
    fit: "小程序 / 全栈 / 后端",
    tech: "微信云开发 · 云函数 · 云数据库 · 原生小程序",
    points: [
      "5 个页面：登录、首页、欠款、存款、设置；底部用自定义 tabBar 切换。",
      "用云函数 login 拿 openid，按 _openid 查 users 集合自动登录；users 和 families 两个集合存用户和家庭数据，saveFamilyData 更新后重新拉取。",
      "首页算工资分配、还款比例和转入存款；欠款页算预期欠款、实际欠款、额外还款和流水；存款页算月初结转、本月转入、支出和月末结余；admin、dad、mom 三个角色看到的操作不一样。"
    ],
    repo: "https://github.com/Liusi00312/portfolio-projects/tree/main/family-account",
    source: "D:/family-account",
    result: "云函数、云数据库、角色和家庭数据都跑通，页面里能直接记一笔。"
  },
  {
    id: "07",
    title: "智能垃圾桶微信小程序",
    meta: "2025 / 个人项目",
    roles: ["front"],
    fit: "小程序 / 前端 / 物联网",
    tech: "原生小程序 · OneNET · Canvas 2D",
    points: [
      "5 个页面：登录、实时数据、远程控制、历史数据、我的；底部 tabBar 切换。",
      "实时页 5 秒调一次 OneNET 设备属性，用 Canvas 2D 画温湿度、姿态曲线；超过 5 分钟没上报就显示离线。",
      "远程页通过 OneNET setProperty 发前进、后退、左转、右转，操作日志最多留 15 条；历史页按日期和传感器类型筛选，算最大值、最小值和平均值。"
    ],
    repo: "https://github.com/Liusi00312/portfolio-projects/tree/main/smart-trash",
    source: "D:/D前端/test5/test5 - 2 功能完整",
    result: "设备数据、远程控制和历史记录都能用，用真实 OneNET 接口驱动，不是纯前端假数据。"
  }
];;
