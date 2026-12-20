This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
# kaisie-portfolio

## Playground 动画海报

在 `src/lib/playground.ts` 的 `animations` 数组开头加入新作品，填写详情页路径、中英文标题和简介、年份、片长，以及 4:5 竖版的海报、栏目封面和悬停预览。图片放在 `public` 下，`stills` 可选，按希望露出的顺序放角色稿或分镜。作品详情页需对应 `href`。

- Playground 保持黑底，摄影用胶片，动画用一小叠错位的纸张。最新海报居前，其他作品的海报依次放到右、左、下方。最多四张，空位由过程图补齐，按图片路径去重。
- 悬停时纸张略微散开，指向的那一张浮到前面。整叠共用一个动画栏目入口，手机轻点即可进入。动画栏目按同一份清单列出所有作品。
- 纸张位置、角度和动效在 `src/components/photography/animationStack.module.css` 中维护。增加作品时无需调整布局。
