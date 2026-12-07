---
title: Markdown 写作速查
date: 2026-12-07
tags:
  - Markdown
  - 速查
---

# Markdown 写作速查

本站已开启 **代码行号**、**图片懒加载**、**提示容器** 与 **LaTeX 数学公式**（基于 `markdown-it-mathjax3`）。

## 1. 提示容器

::: info 信息
适合放背景说明。
:::

::: tip 技巧
适合放实用建议或快捷键。
:::

::: warning 注意
适合提示容易踩坑的地方。
:::

::: details 点击展开折叠内容
这里可以放较长的补充说明、参考答案或报错日志。
:::

## 2. 代码块（支持高亮指定行）

```ts{2}
export function greet(name: string): string {
  return `Hello, ${name}!`
}
```

## 3. 数学公式

行内公式：质能方程 $E = mc^2$，欧拉公式 $e^{i\pi} + 1 = 0$。

块级公式：

$$
\int_{-\infty}^{+\infty} e^{-x^2} \, \mathrm{d}x = \sqrt{\pi}
$$

## 4. 表格

| 快捷键 | 功能 |
| :--- | :--- |
| `Ctrl + K` / `Cmd + K` | 打开站内全文搜索 |
| `ESC` | 关闭搜索弹窗 |

## 5. 插入图片

- 将普通配图放进 `docs/public/images/`，在 Markdown 中写 `![说明](/images/demo.png)` 即可（VitePress 会自动处理子路径 `base`）。
- 也可以把图片放在当前 `.md` 同级目录，使用相对路径 `![说明](./demo.png)`。
