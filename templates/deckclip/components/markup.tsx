import { createElement, type ReactElement, type ReactNode } from "react"
import parse, { attributesToProps, domToReact, Element, type DOMNode, type HTMLReactParserOptions } from "html-react-parser"

export type MarkupOptions = HTMLReactParserOptions
export type MarkupElement = Element

export function renderChildren(node: Element, options: MarkupOptions) {
  return domToReact(node.children as DOMNode[], options)
}

export function renderElement(node: Element, options: MarkupOptions, props: Record<string, unknown> = {}, children?: ReactNode) {
  const attrs = { ...attributesToProps(node.attribs, node.name), ...props }
  if (["input", "img", "br", "hr", "source", "wbr", "area", "col", "meta", "link", "embed", "param", "track"].includes(node.name)) return createElement(node.name, attrs)
  return createElement(node.name, attrs, children === undefined ? renderChildren(node, options) : children)
}

export function hasClass(node: Element, name: string) {
  return (node.attribs.class ?? "").split(/\s+/).includes(name)
}

export function nodeText(node: DOMNode): string {
  if (node.type === "text") return node.data
  return node instanceof Element ? node.children.map(child => nodeText(child as DOMNode)).join("") : ""
}

export function renderMarkup(html: string | Element, rewrite: (href: string) => string,
  customize?: (node: Element, options: MarkupOptions) => ReactElement | undefined) {
  const options: MarkupOptions = {
    replace(node) {
      if (!(node instanceof Element)) return
      const custom = customize?.(node, options)
      if (custom !== undefined) return custom
      if (node.name === "a" && node.attribs.href) {
        return renderElement(node, options, { href: rewrite(node.attribs.href) })
      }
    },
  }
  return typeof html === "string" ? parse(html, options) : domToReact([html], options)
}
