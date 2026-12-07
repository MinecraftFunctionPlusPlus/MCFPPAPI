---
# https://vitepress.dev/reference/default-theme-home-page
layout: home
lastUpdated: true

hero:
  name: "MCFPP"
  text: "简洁 · 跨版本 · 香草"
  image:
    src: /logo-dark.svg
    alt: MCFPP
  actions:
    - theme: brand
      text: 快速开始
      link: /zh/quickstart/index
    - theme: alt
      text: 在线尝试
      link: /zh/playground

features:
  - title: 结构化现代语法
    details: 提供数据模板、强类型检查、泛型与 Lambda 等现代语言功能，告别手写海量零散 mcfunction 文件。
  - title: 跨版本统一编译
    details: 通过 `#if` 版本条件指令与标准库后端适配，一份工程即可针对 1.21 至 26.3+ 输出数据包。
  - title: 高性能
    details: 充分优化，输出干净整洁的数据包，命令运行更加高效。
---
