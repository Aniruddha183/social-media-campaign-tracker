"use client";

import { useEffect, useState } from "react";
import { Campaign } from "@/types";
import { Loader2, DollarSign, LayoutList, Activity } from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { motion, Variants } from "framer-motion";

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item: Variants = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { type: "spring", bounce: 0.4 } },
};

export default function DashboardPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCampaigns = async () => {
      try {
        const res = await fetch("/api/campaigns");
        if (res.ok) {
          const data = await res.json();
          setCampaigns(data);
        } else {
          console.error("Failed to fetch");
        }
      } catch (error) {
        console.error(error);
      } finally {
        // Ensure loading is set to false regardless of success/failure
        // Added a small artificial delay so the user sees the 'loading' spinner for a split second
        // which prevents a jarring flash if data loads instantly
        setTimeout(() => setLoading(false), 500);
      }
    };
    fetchCampaigns();
  }, []);

  const totalBudget = campaigns.reduce((acc, curr) => acc + curr.budget, 0);
  const activeCampaigns = campaigns.filter((c) => c.status === "Active").length;
  const totalCampaigns = campaigns.length;

  const statusCounts = campaigns.reduce(
    (acc, curr) => {
      acc[curr.status] = (acc[curr.status] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>,
  );

  const pieData = Object.keys(statusCounts).map((key) => ({
    name: key,
    value: statusCounts[key],
  }));

  const platformCounts = campaigns.reduce(
    (acc, curr) => {
      acc[curr.platform] = (acc[curr.platform] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>,
  );

  const barData = Object.keys(platformCounts).map((key) => ({
    name: key,
    count: platformCounts[key],
  }));

  const CHART_COLORS = ["#2563eb", "#16a34a", "#d97706", "#dc2626"];

  if (loading) {
    return (
      <div className="flex h-[50vh] w-full items-center justify-center text-muted-foreground">
        <Loader2 className="h-6 w-6 animate-spin" />
      </div>
    );
  }

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-6 px-4 py-8"
    >
      <motion.div variants={item}>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of your campaign metrics.
        </p>
      </motion.div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <motion.div
          variants={item}
          whileHover={{ y: -5 }}
          className="rounded-xl border border-border bg-card p-6 shadow-sm transition-colors hover:border-primary/50"
        >
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <h3 className="tracking-tight text-sm font-medium text-muted-foreground">
              Total Campaigns
            </h3>
            <LayoutList className="h-4 w-4 text-muted-foreground" />
          </div>
          <div className="text-2xl font-bold">{totalCampaigns}</div>
        </motion.div>

        <motion.div
          variants={item}
          whileHover={{ y: -5 }}
          className="rounded-xl border border-border bg-card p-6 shadow-sm transition-colors hover:border-emerald-500/50"
        >
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <h3 className="tracking-tight text-sm font-medium text-muted-foreground">
              Active Campaigns
            </h3>
            <Activity className="h-4 w-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-bold">{activeCampaigns}</div>
        </motion.div>

        <motion.div
          variants={item}
          whileHover={{ y: -5 }}
          className="rounded-xl border border-border bg-card p-6 shadow-sm transition-colors hover:border-amber-500/50"
        >
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <h3 className="tracking-tight text-sm font-medium text-muted-foreground">
              Total Budget
            </h3>
            <DollarSign className="h-4 w-4 text-amber-500" />
          </div>
          <div className="text-2xl font-bold">
            ${totalBudget.toLocaleString()}
          </div>
        </motion.div>
      </div>

      {/* Charts */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <motion.div
          variants={item}
          className="col-span-4 rounded-xl border border-border bg-card p-6 shadow-sm"
        >
          <h3 className="mb-4 text-lg font-semibold leading-none tracking-tight">
            Campaigns by Platform
          </h3>
          <div className="h-[300px] w-full">
            {barData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#e4e4e7"
                    opacity={0.5}
                  />
                  <XAxis
                    dataKey="name"
                    stroke="#888888"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="#888888"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => `${value}`}
                    allowDecimals={false}
                  />
                  <Tooltip
                    cursor={{ fill: "transparent" }}
                    contentStyle={{
                      backgroundColor: "var(--card)",
                      border: "1px solid var(--border)",
                      borderRadius: "6px",
                      color: "var(--foreground)",
                    }}
                  />
                  <Bar
                    dataKey="count"
                    fill="currentColor"
                    radius={[4, 4, 0, 0]}
                    className="fill-primary"
                    animationDuration={1500}
                  />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center text-muted-foreground text-sm">
                No data available
              </div>
            )}
          </div>
        </motion.div>

        <motion.div
          variants={item}
          className="col-span-3 rounded-xl border border-border bg-card p-6 shadow-sm"
        >
          <h3 className="mb-4 text-lg font-semibold leading-none tracking-tight">
            Status Distribution
          </h3>
          <div className="h-[300px] w-full">
            {pieData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                    animationDuration={1500}
                  >
                    {pieData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={CHART_COLORS[index % CHART_COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--card)",
                      border: "1px solid var(--border)",
                      borderRadius: "6px",
                      color: "var(--foreground)",
                    }}
                    itemStyle={{ color: "var(--foreground)" }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center text-muted-foreground text-sm">
                No data available
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
