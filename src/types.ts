import type { UResponse } from "./response";

export type Underbar = {
    (strings: TemplateStringsArray, ...values: unknown[]): {
        valueOf(): number; // console.log
    } & PromiseLike<UResponse> // get request
    & Iterable<number>; // text encode
    (res: UResponse): {
        toString(): string; // response status text
        (): Response; // raw response, cloned
    } & Iterable<string>; // header keys
    (bin: ArrayBuffer | ArrayBufferView): {
        toString(): string; // text decode
        //(strings: TemplateStringsArray, ...values: unknown[]): PromiseLike<UResponse>;
    };
};
