import { _ } from "./src";

const res = await _`https://example.com`;
+_`${+res} ${_(res)}
${[..._(res)].map(k=>`${k}: ${res`${k}`}`).join("\n")}

${res}`;

