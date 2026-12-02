// https://leetcode.cn/problems/coin-change/description/?listId=sql&page=1
// 给你一个整数数组 coins ，表示不同面额的硬币；以及一个整数 amount，表示总金额。
// 计算并返回可以凑成总金额所需的 最少 的硬币个数。如果没有任何一种硬币组合能组成总金额，返回 -1 。
// 你可以认为每种硬币的数量是无限的。

function coinChange(coins, amount) {
    const n = coins.length;
    // dp数组： dp[i] 金额为i时候需要的最小纸币数量
    const dp = Array.from({ length: n + 1 }, () => new Array(amount + 1).fill(Infinity));
    // 总金额为0时，需要的最小纸币数量是 0
    for (let i = 0; i <= coins.length; i +=1 ) {
        dp[i][0] = 0;
    }

    for (let i = 1; i <= coins.length; i += 1) {
        const v = coins[i - 1];
        for (let j = 1; j <= amount; j +=1 ) {
            dp[i][j] = dp[i - 1][j];
            if (j >= v) {
                dp[i][j] = Math.min(dp[i][j], dp[i][j - v] + 1);
            }
        }
    }


    console.table(dp);
}

coinChange([1, 2, 5], 11);
/**
 * @param {number[]} coins
 * @param {number} amount
 * @return {number}
 */
function coinChange1(coins, amount) {
    // dp[i] 凑够 i 所需的最少硬币
    const dp = new Array(amount + 1).fill(Infinity);
    // 初始边界
    dp[0] = 0;

    for (let i = 0; i < coins.length; i += 1) {
        const coin = coins[i];
        for (let j = 1; j <= amount; j += 1) {
            if (j >= coin) {
                dp[j] = Math.min(dp[j], dp[j - coin] + 1);
            }
        }
    }



    return dp[amount] === Infinity ? -1 : dp[amount];
};


