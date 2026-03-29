import { createUResponse, UResponseMap, type UResponse } from "./response";
import type { Underbar } from "./types";
import { createUltimate } from "./ultimate";
import { decoder, encoder, template_to_string } from "./util";

export const _: Underbar = createUltimate({
    template(strings, ...values) {
        return createUltimate({
            value() {
                console.log(template_to_string(strings, ...values));
                return 0;
            },
            then(onfulfilled, onrejected) {
                return fetch(template_to_string(strings, ...values))
                    .then(createUResponse)
                    .then(onfulfilled, onrejected);
            },
            iterable() {
                return encoder.encode(template_to_string(strings, ...values)).values();
            },
        })
    },

    call(arg: UResponse | ArrayBuffer | ArrayBufferView) {
        const res = UResponseMap.get(arg as any);
        if (res) {
            return createUltimate({
                string() {
                    return res.statusText
                },
                call() {
                    return res;
                },
                iterable: res.headers.keys.bind(res.headers),
            });
        } else { // text decoding
            return createUltimate({
                string() {
                    return decoder.decode(arg as any);
                }
            })
        }
    },
});
