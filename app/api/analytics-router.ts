import { z } from "zod";
import { createRouter, authedQuery, moderatorQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { userAnalytics, expenses, localUsers, users } from "../db/schema";
import { eq, and, gte, sql, desc } from "drizzle-orm";

export const analyticsRouter = createRouter({
  trackSession: authedQuery
    .input(z.object({
      duration: z.number().default(0),
      pageViews: z.number().default(0),
      feature: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const db = getDb();
      const userId = ctx.user!.id;
      const userType = ctx.user!.userType;

      const existing = await db
        .select()
        .from(userAnalytics)
        .where(and(eq(userAnalytics.userId, userId), eq(userAnalytics.userType, userType)))
        .limit(1);

      if (existing.length > 0) {
        const current = existing[0];
        const featureUsage = (current.featureUsage as Record<string, number>) || {};
        if (input.feature) featureUsage[input.feature] = (featureUsage[input.feature] || 0) + 1;

        await db.update(userAnalytics).set({
          sessionDuration: (current.sessionDuration || 0) + input.duration,
          pageViews: (current.pageViews || 0) + input.pageViews,
          lastActive: new Date(),
          featureUsage,
        }).where(eq(userAnalytics.id, current.id));
      } else {
        await db.insert(userAnalytics).values({
          userId,
          userType,
          sessionDuration: input.duration,
          pageViews: input.pageViews,
          lastActive: new Date(),
          featureUsage: input.feature ? { [input.feature]: 1 } : {},
        });
      }
      return { success: true };
    }),

  getMyAnalytics: authedQuery.query(async ({ ctx }) => {
    const db = getDb();
    const result = await db
      .select()
      .from(userAnalytics)
      .where(and(eq(userAnalytics.userId, ctx.user!.id), eq(userAnalytics.userType, ctx.user!.userType)))
      .limit(1);
    return result[0] || null;
  }),

  getAllUserStats: moderatorQuery.query(async () => {
    const db = getDb();

    const local = await db.select({
      id: localUsers.id, name: localUsers.name, email: localUsers.email,
      role: localUsers.role, plan: localUsers.plan,
      createdAt: localUsers.createdAt, lastSignInAt: localUsers.lastSignInAt,
    }).from(localUsers);

    const oauth = await db.select({
      id: users.id, name: users.name, email: users.email,
      role: users.role, plan: users.plan,
      createdAt: users.createdAt, lastSignInAt: users.lastSignInAt,
    }).from(users);

    const allUsers = [
      ...local.map(u => ({ ...u, userType: "local" as const })),
      ...oauth.map(u => ({ ...u, userType: "oauth" as const })),
    ];

    return Promise.all(allUsers.map(async (user) => {
      const expenseCount = await db.select({ count: sql`count(*)` })
        .from(expenses).where(and(eq(expenses.userId, user.id), eq(expenses.userType, user.userType)));

      const totalSpent = await db.select({ total: sql`COALESCE(SUM(${expenses.amount}), 0)` })
        .from(expenses).where(and(eq(expenses.userId, user.id), eq(expenses.userType, user.userType), eq(expenses.type, "expense")));

      const totalIncome = await db.select({ total: sql`COALESCE(SUM(${expenses.amount}), 0)` })
        .from(expenses).where(and(eq(expenses.userId, user.id), eq(expenses.userType, user.userType), eq(expenses.type, "income")));

      const analytics = await db.select()
        .from(userAnalytics)
        .where(and(eq(userAnalytics.userId, user.id), eq(userAnalytics.userType, user.userType)))
        .limit(1);

      return {
        ...user,
        expenseCount: expenseCount[0]?.count || 0,
        totalSpent: totalSpent[0]?.total || 0,
        totalIncome: totalIncome[0]?.total || 0,
        sessionDuration: analytics[0]?.sessionDuration || 0,
        pageViews: analytics[0]?.pageViews || 0,
        lastActive: analytics[0]?.lastActive,
      };
    }));
  }),

  getDashboardStats: moderatorQuery.query(async () => {
    const db = getDb();

    const totalLocalUsers = await db.select({ count: sql`count(*)` }).from(localUsers);
    const totalOAuthUsers = await db.select({ count: sql`count(*)` }).from(users);
    const totalExpenses = await db.select({ count: sql`count(*)` }).from(expenses);
    const totalAmount = await db.select({ total: sql`COALESCE(SUM(${expenses.amount}), 0)` }).from(expenses).where(eq(expenses.type, "expense"));
    const totalIncome = await db.select({ total: sql`COALESCE(SUM(${expenses.amount}), 0)` }).from(expenses).where(eq(expenses.type, "income"));

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayExpenses = await db.select({ count: sql`count(*)` }).from(expenses).where(and(gte(expenses.createdAt, today), eq(expenses.type, "expense")));

    const adminCount = await db.select({ count: sql`count(*)` }).from(localUsers).where(eq(localUsers.role, "admin"));
    const moderatorCount = await db.select({ count: sql`count(*)` }).from(localUsers).where(eq(localUsers.role, "moderator"));
    const proCount = await db.select({ count: sql`count(*)` }).from(localUsers).where(eq(localUsers.plan, "pro"));

    const totalSessionTime = await db.select({ total: sql`COALESCE(SUM(${userAnalytics.sessionDuration}), 0)` }).from(userAnalytics);

    return {
      totalUsers: (totalLocalUsers[0]?.count || 0) + (totalOAuthUsers[0]?.count || 0),
      totalLocalUsers: totalLocalUsers[0]?.count || 0,
      totalOAuthUsers: totalOAuthUsers[0]?.count || 0,
      totalExpenses: totalExpenses[0]?.count || 0,
      totalAmount: totalAmount[0]?.total || 0,
      totalIncome: totalIncome[0]?.total || 0,
      todayExpenses: todayExpenses[0]?.count || 0,
      adminCount: adminCount[0]?.count || 0,
      moderatorCount: moderatorCount[0]?.count || 0,
      proCount: proCount[0]?.count || 0,
      totalSessionTime: totalSessionTime[0]?.total || 0,
    };
  }),
});
