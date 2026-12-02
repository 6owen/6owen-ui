/*
[INPUT]: 旧站数据来源/品牌/联系链接、主题 DOM 状态、Consent 偏好打开动作与 DistortionTextPanel；资源浏览路由是否装配由上层 App 壳决定。
[OUTPUT]: 旧版三列信息、隐私偏好、版权，以及位于页面内容层下方的桌面交互 shader/移动端静态品牌条收尾 Footer。
[POS]: 位于 `/_app/-components/layout/footer`，作为大学校徽 Web 公共 Footer。

[PROTOCOL]:
1. 一旦本文件逻辑变化，必须同步更新 Header 与所属 `.folder.md`。
2. 更新后必须检查外链、Consent、主题和资源页显示策略。
*/

import { useEffect, useState } from 'react'
import { DistortionTextPanel } from './distortion-text-panel'

type FooterProps = {
  onOpenConsentPreferences: () => void
}

const sourceLinks = [
  {
    href: 'http://www.moe.gov.cn/jyb_xxgk/s5743/s5744/A03/202506/t20250627_1195683.html',
    label: '全国高等学校名单',
  },
  {
    href: 'http://www.moe.gov.cn/srcsite/A22/s7065/200512/t20051223_82762.html',
    label: '“211工程”学校名单',
  },
  {
    href: 'http://www.moe.gov.cn/srcsite/A22/s7065/200612/t20061206_128833.html',
    label: '“985工程”学校名单',
  },
  {
    href: 'http://www.moe.gov.cn/srcsite/A22/s7065/202202/t20220211_598710.html',
    label: '第二轮“双一流”通知',
  },
]

const footerShaderPalette = {
  dark: { background: '#181818', text: '#ffffff' },
  light: { background: '#fcfcf9', text: '#111827' },
} as const

export function Footer({ onOpenConsentPreferences }: FooterProps) {
  const [isDark, setIsDark] = useState(false)
  const [isDesktop, setIsDesktop] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    const updateTheme = () => setIsDark(root.classList.contains('dark'))
    const desktopMedia = window.matchMedia('(min-width: 768px)')
    const updateViewport = () => setIsDesktop(desktopMedia.matches)
    const observer = new MutationObserver(updateTheme)

    updateTheme()
    updateViewport()
    observer.observe(root, { attributeFilter: ['class'], attributes: true })
    desktopMedia.addEventListener('change', updateViewport)
    return () => {
      observer.disconnect()
      desktopMedia.removeEventListener('change', updateViewport)
    }
  }, [])

  return (
    <div className="bg-background relative -mt-16 w-full pb-[16.25rem] md:mt-0">
      <footer id="footer" className="bg-background relative z-30 w-full py-16">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-12 px-8 md:px-10 lg:px-12">
          <div className="flex w-full flex-col items-start justify-between gap-10 lg:flex-row">
            <div className="max-w-lg space-y-4 lg:max-w-[400px]">
              <p className="text-lg font-semibold">中国大学校徽下载</p>
              <p className="text-muted-foreground text-sm leading-6">
                覆盖全国高校校徽资源，支持按学校快速检索与下载，提供 JPG 预览与
                SVG 资源。
              </p>
            </div>
            <div className="grid w-full grid-cols-1 gap-8 sm:grid-cols-3 lg:max-w-3xl lg:justify-items-end lg:gap-10">
              <FooterColumn title="数据来源">
                {sourceLinks.map((link) => (
                  <a
                    className="hover:text-foreground transition-colors"
                    href={link.href}
                    key={link.label}
                    rel="noreferrer"
                    target="_blank"
                  >
                    {link.label}
                  </a>
                ))}
              </FooterColumn>
              <FooterColumn title="了解更多">
                <a href="/china-badges">所有大学校徽</a>
                <a href="/svg-resources">SVG 资源</a>
                <button
                  className="w-fit text-left"
                  onClick={onOpenConsentPreferences}
                  type="button"
                >
                  隐私偏好
                </button>
              </FooterColumn>
              <FooterColumn title="联系我们">
                <a href="mailto:hello@daxue.space">邮箱</a>
                <a href="#">哔哩哔哩</a>
                <a href="#">小红书</a>
                <a href="#">抖音</a>
              </FooterColumn>
            </div>
          </div>
          <div className="border-border text-muted-foreground flex flex-col items-start justify-between gap-4 border-t pt-6 text-xs md:flex-row md:items-center">
            <span>© 2026 DaXue. All rights reserved.</span>
            <span>Privacy · Terms · Security</span>
          </div>
        </div>
      </footer>

      {isDesktop ? (
        <div className="fixed bottom-0 left-0 z-0 h-70 w-full">
          <DistortionTextPanel
            key={isDark ? 'footer-logo-dark' : 'footer-logo-light'}
            canvasBackground={
              footerShaderPalette[isDark ? 'dark' : 'light'].background
            }
            text="DAXUESPACE"
            textColor={footerShaderPalette[isDark ? 'dark' : 'light'].text}
          />
        </div>
      ) : null}

      <div className="border-border bg-background/95 fixed bottom-0 left-0 z-0 flex h-24 w-full items-center justify-center border-t backdrop-blur md:hidden">
        <p className="text-foreground text-2xl font-semibold tracking-[0.08em]">
          DAXUESPACE
        </p>
      </div>
    </div>
  )
}

function FooterColumn({
  children,
  title,
}: {
  children: React.ReactNode
  title: string
}) {
  return (
    <div className="flex min-w-0 flex-col gap-3 text-left">
      <p className="text-muted-foreground text-xs font-semibold tracking-[0.3em] uppercase">
        {title}
      </p>
      <div className="text-muted-foreground flex flex-col items-start gap-2 text-sm leading-6">
        {children}
      </div>
    </div>
  )
}
