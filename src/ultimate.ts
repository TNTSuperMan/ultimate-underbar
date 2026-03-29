export const createUltimate = (funcs: {
    template?: (strings: TemplateStringsArray, ...values: any[]) => any;
    call?: (...args: any[]) => any;
    then?: (onfulfilled?: ((value: any) => any) | undefined | null, onrejected?: ((reason: any) => any) | undefined | null) => PromiseLike<any>;
    value?: () => number;
    string?: () => string;
    iterable?: () => Iterator<any>;
    asyncIterable?: () => AsyncIterator<any>;
    dispose?: () => void;
    asyncDispose?: () => Promise<void>;
}): any => {
    let obj: any = (...args: any[]) => {
        if (funcs.template && args.length >= 1 && Array.isArray(args[0]) && "raw" in args[0]) {
            //@ts-ignore
            return funcs.template(...args);
        } else if (funcs.call) {
            return funcs.call(...args);
        } else {
            throw new Error("This ultimate value isn't callable");
        }
    }
    if (funcs.then) {
        obj["then"] = funcs.then;
    }
    if (funcs.value) {
        obj["valueOf"] = funcs.value;
    }
    if (funcs.string) {
        obj["toString"] = funcs.string;
    }
    if (funcs.iterable) {
        obj[Symbol.iterator] = funcs.iterable;
    }
    if (funcs.asyncIterable) {
        obj[Symbol.asyncIterator] = funcs.asyncIterable;
    }
    if (funcs.dispose) {
        obj[Symbol.dispose] = funcs.dispose;
    }
    if (funcs.asyncDispose) {
        obj[Symbol.asyncDispose] = funcs.asyncDispose;
    }
    return obj;
}
