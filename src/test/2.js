// 你是公司的运维工程师，现在有一笔预算 W 元，需要采购云服务器。市面上有 n 款实例，每款最多只能买 1 台（第 i 款价格为 cost[i]，性能分为 score[i]）。
// 财务要求：预算必须恰好花完，一分不能剩，也不能超。
// 请你计算：在恰好花完预算的前提下，能买到的性能分总和最大是多少？如果无论怎么组合都无法恰好花完预算，输出 -1。


// 这明显是一个0-1背包问题
function main(w, cost, score) {
    // dp数组：dp[j]表示j元买到的性能分最高的
    const dp = new Array(w + 1).fill(-Infinity);
    // 处理边界
    dp[0] = 0;



    // 遍历服务器，尝试买每个服务器
    for (let i = 0; i < cost.length; i += 1) {
        const price = cost[i]; // 每台服务器的价格
        const sc = score[i]; // 每台服务器的性能跑分
        
        for (let j = price; j <= w; j += 1) {
 
        }
    }
}
