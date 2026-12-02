// 有 n 件物品，第 i 件重量 w[i]、价值 v[i]。背包最大承重 C。
// 每件物品要么拿一个，要么不拿（这就是"0-1"的含义，不能拿半个）。
// 求背包能装下的最大总价值。

// 二位数组解法
function knapsack(c, weights, values) {
    // dp数组： dp[i][j] 代表有前i件商品在j容量下的最大价值
    const dp = Array.from({ length: weights.length + 1 }, () => new Array(c + 1).fill(-Infinity));
    // 初始化数组，0件商品在0个容量下最大价值是0
    for (let i = 0; i <= weights.length; i += 1) {
        dp[i][0] = 0;
    }

    const n = weights.length;
    for (let i = 1; i <= n; i += 1) {
        const w = weights[i - 1];
        const v = values[i - 1];
        for (let j = 1; j <= c; j +=1 ) {
            dp[i][j] = dp[i - 1][j];
            if (j >= w) {
                dp[i][j] = Math.max(dp[i][j], dp[i - 1][j - w] + v);
            }
        }
    }

    console.table(dp);
    return dp[n][c] === -Infinity ? -1 : dp[n][c];
}

knapsack(6, [4, 2, 5, 1], [5, 3, 7, 6]);

function knapsack1(c, weights, values) {
    // dp数组：dp[i]表示容量为C下能获取到的最大价值
    const dp = new Array(c + 1).fill(-Infinity);
    dp[0] = 0;

    for (let i = 0; i < weights.length; i += 1) {
        const w = weights[i];
        const v = values[i];
        for (let j = c; j >= w; j -= 1) {
            dp[j] = Math.max(dp[j], dp[j - w] + v);
        }
    }
    console.table(dp);
}

knapsack1(6, [4, 2, 5, 1], [5, 3, 7, 6]);