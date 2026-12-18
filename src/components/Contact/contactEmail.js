export const contactEmail = "info@inzajeano.com";

const emailPattern = /(\binzajeano@gmail\.com\b|\binfo@inzajeano\.com\b)/i;
const emailMark = "public-contact-email";

export function linkContactEmail(content) {
  return content?.map((block) => {
    if (block._type !== "block") return block;

    const definitions = block.markDefs ?? [];
    const linkMarks = new Set(definitions.filter(({ _type }) => _type === "link").map(({ _key }) => _key));
    let hasEmail = false;
    const children = block.children?.flatMap((span) => {
      if (span._type !== "span" || !emailPattern.test(span.text)) return [span];

      hasEmail = true;
      return span.text.split(emailPattern).flatMap((text, index) => {
        if (!text) return [];
        return [{
          ...span,
          _key: `${span._key}-${index}`,
          text: index % 2 ? contactEmail : text,
          marks: index % 2
            ? [...(span.marks ?? []).filter((mark) => !linkMarks.has(mark)), emailMark]
            : span.marks,
        }];
      });
    });

    const markDefs = definitions.map((mark) => (
      mark._type === "link" && /^mailto:/i.test(mark.href) && emailPattern.test(mark.href)
        ? { ...mark, href: `mailto:${contactEmail}`, _type: emailMark }
        : mark
    ));

    if (hasEmail) markDefs.push({ _key: emailMark, _type: emailMark, href: `mailto:${contactEmail}` });
    return { ...block, children, markDefs };
  });
}
