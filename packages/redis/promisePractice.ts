function checkBalance(
    balance: number,
    requiredBalance: number
): Promise<string> {

    return new Promise((resolve, reject) => {

        setTimeout(() => {

            if(balance >= requiredBalance){
                resolve("Sufficient balance")
            } else {
                reject(new Error("Insufficient balance"));
            }
            // If sufficient balance, resolve
            // Otherwise, reject

        }, 2000)

    });
}
try {
    const result = await checkBalance(1000, 500);
    console.log(result);
} catch (error) {
    console.log(error);
}