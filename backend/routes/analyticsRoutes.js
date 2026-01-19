const express = require("express");
const Sales = require("../models/Sales");

const router = express.Router();

/* =======================
   ANALYTICS DASHBOARD API
======================= */
router.get("/", async (req, res) => {
  try {
    const now = new Date();
    const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const firstDayLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);

    /* ================= 1. REVENUE & ORDER METRICS ================= */
    const revenueStats = await Sales.aggregate([
      {
        $facet: {
          currentMonth: [
            {
              $match: {
                transactionDate: { $gte: firstDayOfMonth },
                totalAmount: { $type: "number" }
              }
            },
            {
              $group: {
                _id: null,
                revenue: { $sum: "$totalAmount" },
                count: { $sum: 1 }
              }
            }
          ],
          previousMonth: [
            {
              $match: {
                transactionDate: { $gte: firstDayLastMonth, $lt: firstDayOfMonth },
                totalAmount: { $type: "number" }
              }
            },
            {
              $group: {
                _id: null,
                revenue: { $sum: "$totalAmount" },
                count: { $sum: 1 }
              }
            }
          ],
          allTime: [
            { $match: { totalAmount: { $type: "number" } } },
            {
              $group: {
                _id: null,
                totalRevenue: { $sum: "$totalAmount" },
                totalOrders: { $sum: 1 }
              }
            }
          ]
        }
      }
    ]);

    const allTime = revenueStats[0]?.allTime[0] || { totalRevenue: 0, totalOrders: 0 };
    const curMonth = revenueStats[0]?.currentMonth[0] || { revenue: 0 };
    const prevMonth = revenueStats[0]?.previousMonth[0] || { revenue: 0 };

    const revenueGrowth =
      prevMonth.revenue > 0
        ? Number(((curMonth.revenue - prevMonth.revenue) / prevMonth.revenue) * 100).toFixed(1)
        : 0;

    /* ================= 2. TOP PRODUCTS ================= */
    const topProducts = await Sales.aggregate([
      {
        $group: {
          _id: "$productName",
          salesCount: { $sum: 1 },
          revenue: { $sum: "$totalAmount" }
        }
      },
      { $sort: { revenue: -1 } },
      { $limit: 5 }
    ]);

    /* ================= 3. CATEGORY PIE DATA ================= */
    const categorySales = await Sales.aggregate([
      { $match: { category: { $exists: true, $ne: "" } } },
      { $group: { _id: "$category", value: { $sum: "$totalAmount" } } },
      { $project: { name: "$_id", value: 1, _id: 0 } },
      { $sort: { value: -1 } }
    ]);

    /* ================= 4. MONTHLY REVENUE ================= */
    const rawMonthly = await Sales.aggregate([
      { $match: { transactionDate: { $type: "date" } } },
      {
        $group: {
          _id: { $month: "$transactionDate" },
          total: { $sum: "$totalAmount" }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    const monthlyRevenue = Array.from({ length: 12 }, (_, i) => {
      const match = rawMonthly.find(m => m._id === i + 1);
      return {
        month: new Date(2026, i).toLocaleString("en-US", { month: "short" }),
        revenue: Number(match?.total || 0)
      };
    });

    /* ================= 5. RECENT TRANSACTIONS ================= */
    const recentTransactions = await Sales.find()
      .sort({ transactionDate: -1 })
      .limit(5)
      .select("customerId productName totalAmount status transactionDate");

    /* ================= 6. CUSTOMER COUNT ================= */
    const totalCustomers = (await Sales.distinct("customerId")).length;

    /* ================= RESPONSE ================= */
    res.status(200).json({
      summary: {
        totalRevenue: Number(allTime.totalRevenue),
        revenueGrowth: Number(revenueGrowth),
        totalOrders: Number(allTime.totalOrders),
        avgOrderValue:
          allTime.totalOrders > 0
            ? Number((allTime.totalRevenue / allTime.totalOrders).toFixed(2))
            : 0,
        totalCustomers
      },
      charts: {
        monthlyRevenue,
        categoryBreakdown: categorySales,
        topProducts
      },
      liveFeed: recentTransactions,
      metadata: {
        lastUpdated: new Date(),
        engineVersion: "2.0.0-MERN"
      }
    });

  } catch (error) {
    console.error("❌ Analytics Engine Error:", error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
