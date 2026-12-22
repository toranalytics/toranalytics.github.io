---
emoji: ''
title: 'Pado #2. 我把专注计时器的时钟遮住了'
date: '2026-12-18'
category: projects
tags: Pado 交互设计 动画 UX
description: '画面从身后跟着一个游泳的人。我用手遮住还剩 4 分 44 秒的时钟，就分不清她是刚出发还是快到了。这篇记录了我怎样画一个在地图上要待在原处、游泳时又要一直看得见的浮标。'
lang: zh
translationKey: pado-focus-timer-buoy
cover: /img/pado-02/og.jpg
---

> 这是[韩文原文](/pado-focus-timer-buoy/)的中文版。两者有出入时以韩文为准。截图里是韩文界面。

在日程管理应用 Pado 里，选好一件要做的事，就会在设定的时间里游过一片海。看开发版画面时，我用手遮住了还剩 4 分 44 秒的时钟。脚蹼在动，鱼群游过，可我看不出这个人是刚下水，还是快到了。

![左边是 3D 潜水草稿，中间和右边是游泳画面里还剩 4 分 56 秒和 26 秒时的黄色浮标。](/img/pado-02/progress.png)

左边是当时做的潜水画面。中间和右边是同一条 5 分钟路线，分别在刚出发和快到终点时截的图。遮住时钟来回看这两张，就能看出黄色浮标近了多少。

## 我选的浅海到底在哪里

![填了“打磨首页草稿”这件事的两个画面。左边显示海域名称，右边显示水深。](/img/pado-02/start.png)

在潜水草稿里，5 分钟叫浅海，10 分钟叫远海，15 分钟叫深海。后来还试过显示水深。为了有潜水的感觉，我把镜头贴在人身后，画了水面和水母。镜头跟得越近，脚蹼看得越清楚，可到了浅海会看到什么，我一直没想好。

辛辛苦苦做成 3D，回头一看，3D 味太重了。于是我试过退潮时露出沙滩，也试过在泳池里画泳道。5 分钟就画五条泳道，每过 1 分钟有一条颜色变浅。变浅了两条，就是还剩 3 分钟。可是做别的事时抬头看一眼，还要去数变浅了几条吗？

泳池的出发场景参考了大卫·霍克尼的 [A Bigger Splash](https://www.tate.org.uk/art/artworks/hockney-a-bigger-splash-t03254)。跳板尽头的白色水花散开后，才看到游泳的人。至于终点，我想，如果出发前选好的地方一路都在眼前，会怎么样。选 5 分钟，地图上就会画出一条通往黄色浮标的路。

![从跳板入水、水花散开后朝目的地游去的草稿。](/img/pado-02/splash.png)

## 在地图上没问题，一开始游就不见了

在地图上，出发台和浮标都在一个画面里。为了跟住游泳的人把画面放大，几分钟外的浮标就跑到画面上方很远的地方去了。好不容易画好了目的地，游的时候眼前又只剩下海。

所以路线的计算不动，只改浮标画在哪里、画多大。镜头近距离跟着人时，如果选好的浮标跑出画面上方，就把它小小地画在时钟下面。离得远时是原来大小的 55%。越游越近，它会慢慢变回原来的大小；从实际位置到达那个点的那一刻起，它就和水面上的其他东西一样移动。

我最在意的是两个位置重合的那一帧。就算位置对上了，如果前一刻还画得很小，下一刻就会突然变大。所以我把位置和大小放在一起检查。

- 在地图上，即使传入屏幕外的坐标，位置和大小也保持不变。
- 游泳时，把远的浮标和近的浮标画在同一高度，近的那个更大。
- 在边界外 1 像素时，大小超过原来的 99.9%；进入边界后，坐标和大小都是原来的值。

## 瞥一眼，两只手臂都张开着

浮标看得见以后，游泳的动作开始让我在意。暂停视频会发现，一只手臂出水时，另一只手臂也向旁边张开着。连续播放时只是一闪而过的姿势，可对工作中抬头看一眼的人来说，那一帧可能就是全部。

<video controls playsinline muted preload="none" poster="/img/pado-02/arms.png" style="display:block;width:100%;max-width:720px;margin:1.5rem auto" aria-label="修改前后的自由泳手臂动作"><source src="/img/pado-02/arms.mp4" type="video/mp4"></video>

[打开手臂动作对比视频](/img/pado-02/arms.mp4) · 左边是修改前，右边是修改后。

现在出水的手臂先抬手肘，指尖跟在后面。另一只手臂贴近身体划水。我把一次划臂拆成很多小段，检查有没有两只手同时离开身体的瞬间。

<video controls playsinline muted preload="metadata" style="display:block;width:100%;max-width:320px;margin:1.5rem auto" aria-label="开发中的画面：选择写一行标题后游向黄色浮标"><source src="/img/pado-02/swim.mp4" type="video/mp4"></video>

[打开 5 分钟路线视频](/img/pado-02/swim.mp4) · 录的是开发中的画面，中间跳过了一段。

这次确认的是，暂停画面时也看得出在游泳，刚出发和快到终点时的浮标也分得清。第一次用的人能不能看出这个差别，我还不知道。下次给别人看这个画面时，我不想先提浮标，而是想问问对方：遮住时钟的这两张，哪一张在前。

## 用 Pado 专注 5 分钟

如果有一直拖着没做的事，就像“写报告标题”那样，只写下现在能做的那一小步，然后开一个 5 分钟的计时器。文中的游泳画面从 1.7.11 版开始提供。

[iPhone · 在 App Store 下载](https://apps.apple.com/app/apple-store/id6761519194?pt=128733673&ct=github_zh_20261222&mt=8)

[Android · 在 Google Play 下载](https://play.google.com/store/apps/details?id=com.toranalytics.pado&utm_source=github&utm_medium=blog&utm_campaign=github_zh_20261222&referrer=utm_source%3Dgithub%26utm_medium%3Dblog%26utm_campaign%3Dgithub_zh_20261222)
