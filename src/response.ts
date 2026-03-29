import { createUltimate } from "./ultimate";
import { decoder, template_to_string } from "./util";

export type UResponse = {
    valueOf(): number; // status code
    toString(): string; // body text
    (): any; // json
    (strings: TemplateStringsArray, ...values: unknown[]): string | null; // header
} & Iterable<number>; // binary

export const UResponseMap = new WeakMap<UResponse, Response>();

export const createUResponse = async (response: Response): Promise<UResponse> => {
    const bin = await response.bytes();
    let str_cache, json_cache;
    const ur = createUltimate({
        call: () => json_cache ??= JSON.parse(str_cache ??= decoder.decode(bin)),
        template(strings, ...values): string | null {
            return response.headers.get(template_to_string(strings, ...values));
        },
        value: () => response.status,
        string: () => str_cache ??= decoder.decode(bin),
        iterable: bin.values.bind(bin)
    });
    UResponseMap.set(ur, response);
    return ur;
}
