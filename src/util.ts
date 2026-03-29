export const template_to_string = (strings: TemplateStringsArray, ...values: unknown[]): string =>
    strings.map((str, i) => values.length > i ? str.concat(String(values[i])) : str).join("");

export const encoder = new TextEncoder;
export const decoder = new TextDecoder;
