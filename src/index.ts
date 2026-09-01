import { APIMap } from "./publicApiList.js";
import type { ProtocolPrefixType, URI } from "./types.js";
import { exists } from "./utils.js";


interface ResolverPublicPropertiesInterface {
    alias: {
        "set": (key: string, value: string) => void;
        "get": (key: string) => string;
        "delete": (key: string) => void;
        "list": ()=> Record<string, string>;
    };
    resolve: (host: string, path: string) => URI;
    toggleSecurity: (newVal?: boolean) => void;
};

export default class Resolver implements ResolverPublicPropertiesInterface {
    #registry: Record<string, string> = {};
    #aliases: Record<string, string> = {};
    #protocolPrefix: ProtocolPrefixType;
    #rawProtocol: "http" | "ftp" | "data";
    #secure: boolean;

    constructor (registry: Record<string, string> | "default", protocol: "http" | "ftp" | "data", secure = true) {
        this.#registry = (typeof registry === "string" ? APIMap : registry) as Record<string, string>;
        this.#secure = secure;
        this.#rawProtocol = protocol;
        if(!secure) {
            this.#protocolPrefix = protocol === "ftp" ? "ftp://" : protocol === "http" ? "http://" : "data:";
        }
        else {
            this.#protocolPrefix = protocol === "http" ? "https://" : protocol === "ftp" ? "sftp://" : "data:";
        };
    };

    alias = {
        "set": (key: string, value: string) => {
            this.#registry[key] = value;
            this.#aliases[key] = value;
        },
        "get": (key: string)=>{
            return(this.#aliases[key] ?? `Error: uri-resolver couldn't find an alias with key "${key}"; Please double check the name.`) as string;
        },
        "delete": (key: string)=> {
            delete this.#registry[key];
            delete this.#aliases[key];
        },
        "list": ()=>{
            return this.#aliases as Record<string, string>;
        }
    };
    /**
     * A resolution function turning your hostname and path into a fully fledged URI.
     * @param {string} host A registered key from your chosen registry or a direct hostname like "api.mywebsite.com"
     * @param {string} path A path, e.g. "/v1/users/17"
     * @returns {URI}
     */
    resolve = (host: string, path: string): URI => {
        const isHostRegistered: boolean = exists(this.#registry[host]);
        const trimSlash: (s: string, point: "start" | "end") => string = (s: string, point: "start" | "end"): string =>
            point === "start"
              ? (s.startsWith("/") ? s.slice(1) : s)
              : (s.endsWith("/") ? s.slice(0, -1) : s);

    return `${this.#protocolPrefix}${trimSlash(isHostRegistered ? this.#registry[host] as string : host as string, "end")}${path.startsWith("/") ? "" : "/"}${path}` as URI;
    };

    toggleSecurity = (newVal?: boolean): void => {
        this.#secure = newVal ?? !this.#secure;

        const secure = this.#secure;
        const protocol = this.#rawProtocol;

        if(!secure) {
            this.#protocolPrefix = protocol === "ftp" ? "ftp://" : protocol === "http" ? "http://" : "data:";
        }
        else {
            this.#protocolPrefix = protocol === "http" ? "https://" : protocol === "ftp" ? "sftp://" : "data:";
        };
    };
};