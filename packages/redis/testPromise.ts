const pendingRequests = new Map<string, (response: string) => void>();

const promise = new Promise<string>((resolve) => {
    pendingRequests.set("atik123", resolve);
});

console.log("Waiting for engine response...");

setTimeout(() => {
    const callback = pendingRequests.get("atik123");

    if (callback) {
        callback("Order placed successfully");

        pendingRequests.delete("atik123");
    }
}, 2000);

const result = await promise;

console.log(result);
console.log("Pending requests:", pendingRequests.size);