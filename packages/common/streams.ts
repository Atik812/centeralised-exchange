export const ORDER_ENGINE_STREAM_CONFIGS = {
    stream: "cex:stream:engine",
    groupName: "engine-group"
} as const;

export const ENGINE_EVENT_STREAM_CONFIGS = {
    stream: "cex:stream:events",
    httpGroup: "http-group",
    dbGroup: "db-worker-group",
    websocketGroup: "websocket-group"
} as const;