# Chips Official Theme: Macaron Premium

薯片生态官方主题包，定位为「马卡龙 + 高级质感」的亮色主题，覆盖 24 组件接口合同。

## 主题信息

- 主题 ID：`chips-official.macaron-premium-theme`
- 继承基线：`chips-official.default-theme`
- 主题模式：`darkMode: false`（仅亮色）
- Manifest 入口：`tokens/global.css` + `theme.css`
- 合同范围：`contracts/theme-interface.contract.json`（24 组件）

## 开发与验证

按“先生态契约后仓库细则”的顺序执行：

```bash
# 1) 优先执行生态校验
chipsd validate

# 2) 再执行仓库级构建与测试
pnpm build
pnpm test
pnpm validate

# 3) 打包交付
chipsd pack
```

## 目录说明

- `tokens/`：8 类设计 Token（颜色、排版、间距、圆角、阴影、动效、层级、断点）
- `components/`：24 组件样式实现（状态完整）
- `icons/`：语义图标映射与 SVG 资源
- `animations/`：过渡与关键帧动画
- `contracts/`：组件覆盖合同与门禁输入

## 许可证

MIT
