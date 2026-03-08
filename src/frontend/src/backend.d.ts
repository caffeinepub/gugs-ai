import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Message {
    content: string;
    sender: string;
    timestamp: Time;
}
export type Time = bigint;
export interface backendInterface {
    addMessage(sender: string, content: string): Promise<void>;
    clearMessages(): Promise<void>;
    getMessages(): Promise<Array<Message>>;
    getTopics(): Promise<Array<string>>;
}
