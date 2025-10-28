import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkStringify from "remark-stringify";
import { visit } from "unist-util-visit";
import type { Node } from "unist";

// 定义节点类型
interface TextNode extends Node {
  type: "text";
  value: string;
}

interface HtmlNode extends Node {
  type: "html";
  value: string;
}

interface ParentNode extends Node {
  children?: Node[];
}

// 自定义插件：给所有文本节点添加 <mark> 标签
function remarkAddMark() {
  return (tree: Node) => {
    visit(tree, (node: Node) => {
      console.log("Processing node type:", node.type, "node:", node);

      if (node.type === "text") {
        const textNode = node as TextNode;
        const markedHtml: HtmlNode = {
          type: "html",
          value: `<mark>${textNode.value}</mark>`,
        };

        // 替换文本节点为 HTML 节点
        Object.assign(node, markedHtml);
      } else if (node.type === "parent") {
        const parentNode = node as ParentNode;
        if (parentNode.children && Array.isArray(parentNode.children)) {
          // 递归处理子节点
          parentNode.children = parentNode.children.map((child) => {
            if (child.type === "text") {
              const textChild = child as TextNode;
              return {
                type: "html",
                value: `<mark>${textChild.value}</mark>`,
              } as HtmlNode;
            }
            return child;
          });
        }
      }
    });
  };
}

// 使用
const processor = unified()
  .use(remarkParse)
  .use(remarkAddMark)
  .use(remarkStringify, {
    handlers: {
      html: (node) => node.value, // 保留 HTML
    },
  });

export const mdMark = async (input: string) => {
  const output = await processor.process(input);

  console.log("Markdown output:", output);

  return output;
};
