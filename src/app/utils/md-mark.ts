const insertMark = (input: string, ranges: { s: number; e: number }[]) => {
  // 这里 我希望 把 input 切分成 若干数组 例如 ["前缀", "标记内容", "后缀"]
  // 切分的方法 是 根据 ranges 来切分
  const result: string[] = [];
  let lastIndex = 0;

  ranges.forEach(({ s, e }) => {
    // 添加前缀
    if (s > lastIndex) {
      result.push(input.slice(lastIndex, s));
    }
    // 添加标记内容
    result.push(`<mark>${input.slice(s, e)}</mark>`);
    lastIndex = e;
  });

  // 添加剩余的后缀
  if (lastIndex < input.length) {
    result.push(input.slice(lastIndex));
  }

  return result.join("");
};

export const mdMark = async (
  input: string,
  ranges: { s: number; e: number }[]
) => {
  return insertMark(input, ranges);
};
