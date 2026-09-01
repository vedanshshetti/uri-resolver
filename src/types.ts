export type ProtocolPrefixType = "http://" | "https://" | "ftp://" | "sftp://" | "data:";

const URI_SYMBOL: symbol = Symbol("[npm:@typescript-utils/uri-resolver] resolved this URI.");
export type URI = `${ProtocolPrefixType}${string}` & {
    readonly _brand: "URI resolved by [npm:@typescript-utils/uri-resolver}";
    readonly [URI_SYMBOL]: true;
};