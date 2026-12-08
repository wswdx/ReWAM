# ReWAM 项目页预览

双击 `index.html` 可本地预览。也可以在论文项目根目录启动静态服务器，再打开 `http://localhost:8176/`。

```zsh
python3 -m http.server 8176 --bind 127.0.0.1 --directory project-page
```

## 页面大纲

1. **首页**列出论文全名、作者、单位和通讯作者，提供 PDF、代码和演示入口。主图并排展示一个弯道来车交互案例的生成画面、预测轨迹和参考 BEV 地图。点击主图会在原位置播放该案例。首屏列出 9 种表征、60 秒自回归跨度和 59 ms 规划延迟。
2. **Framework**用论文 teaser 和三条短文介绍统一架构、跨任务表征分析、appearance-agnostic 评测和 ETI。
3. **Joint prediction of future world and action**展示转弯、制动和来车交互场景中的联合预测。
4. **Multi-modal future prediction**上下展示同一历史下的多种采样结果，以及不同驾驶指令下的反事实预测。
5. **Long-horizon self rollout**展示一分钟生成结果和与此前方法的比较。视频内计时为仿真时间。
6. **Zero-shot generalization to unseen domains**展示 Bench2Drive 和 nuScenes 的生成画面与轨迹。
7. **Planning results**用双行表对照 IWE 和 ETI-cache 的 NAVSIM v1、v2、navhard 和规划耗时，并给出计时配置。
8. **Citation**提供可复制的 preprint BibTeX。

首屏的论文入口和作者信息布局参考 [3DRAE](https://wswdx.github.io/3DRAE/)。按实验问题组织视频的方式参考 [DreamZero](https://dreamzero0.github.io/)。

## 发布前更新

- `assets/rewam.pdf` 是当前 preprint 的副本。发布时随最终稿替换，或将按钮指向正式论文链接。
- 确定 arXiv 地址后，可在首屏加入口并更新 BibTeX。预览中的 BibTeX 年份暂按 2026 年版。
- 静态文件可以部署在 GitHub Pages 的项目站点子路径。页面引用四段原始 MP4 和一段从联合预测视频裁出的首屏案例。首屏和播放器封面为实验视频截帧，zero-shot 图来自论文附录。发布时按 `index.html` 的引用收集资源。
