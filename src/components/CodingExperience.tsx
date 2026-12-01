"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Code, Terminal, ArrowUpRight } from "lucide-react";

const codingStats = [
  { label: "Problems Solved", value: "150+" },
  { label: "Platforms", value: "2" },
  { label: "Topics Mastered", value: "9" },
  { label: "Languages Used", value: "3" },
];

const platforms = [
  {
    name: "LeetCode",
    icon: Code,
    gradient: ["#f97316", "#ea580c"],
    problems: "100+",
    url: "https://leetcode.com/gnvv-vikas", // Placeholder
  },
  {
    name: "HackerRank",
    icon: Terminal,
    gradient: ["#22c55e", "#059669"],
    problems: "50+",
    url: "https://hackerrank.com/gnvv-vikas", // Placeholder
  },
];

const topics = [
  { name: "Arrays", icon: "[]", color: "text-accent-primary", problems: "30+" },
  { name: "Strings", icon: '""', color: "text-accent-secondary", problems: "25+" },
  { name: "Linked Lists", icon: "→", color: "text-electric-cyan", problems: "20+" },
  { name: "Trees", icon: "⌲", color: "text-electric-green", problems: "18+" },
  { name: "HashMaps", icon: "{ }", color: "text-electric-pink", problems: "22+" },
  { name: "Sliding Window", icon: "◻◻", color: "text-electric-orange", problems: "15+" },
  { name: "Two Pointers", icon: "← →", color: "text-electric-yellow", problems: "12+" },
  { name: "Recursion", icon: "ƒ(x)", color: "text-electric-red", problems: "18+" },
  { name: "Binary Search", icon: "log₂", color: "text-electric-indigo", problems: "10+" },
];

export const CodingExperience = () => {
  return (
    <section id="coding" className="relative py-24 md:py-32 lg:py-40 bg-main">
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10 radial-glow-blue" style={{ top: "0%", left: "50%" }} />
      <div className="absolute inset-0 -z-10 grid-pattern opacity-30" />
      <div className="absolute inset-0 -z-10 noise-overlay" />

      {/* Code Rain Effect */}
      <CodeRain />

      <div className="relative z-10 section-container">
        {/* Section Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="section-subtitle text-center">ALGORITHMIC THINKING</p>
          <h2 className="section-title text-center">Consistency Builds Engineers.</h2>
          <p className="section-description mx-auto mt-6">
            Daily practice sharpening problem-solving skills. 150+ problems solved across multiple platforms, covering fundamental algorithms and data structures.
          </p>
        </motion.div>

        {/* Stats Overview */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {codingStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="glass-card rounded-2xl p-6 text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <p className="font-display text-4xl font-bold text-gradient-warm">{stat.value}</p>
              <p className="text-sm text-white/50 uppercase tracking-wider mt-2">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Platforms */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="font-display text-heading-md font-semibold text-white mb-8 flex items-center gap-3">
            <Terminal className="w-6 h-6 text-accent-primary" />
            Platforms
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {platforms.map((platform, index) => (
              <motion.a
                key={platform.name}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative glass-card rounded-2xl p-6 overflow-hidden"
                initial={{ opacity: 0, x: index === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
              >
                <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: `linear-gradient(135deg, ${platform.gradient[0]}, ${platform.gradient[1]})` }} />
                <div className="absolute inset-[1px] bg-main" />

                <div className="relative z-10 flex items-start justify-between">
                  <div>
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl" style={{ background: `linear-gradient(135deg, ${platform.gradient[0]}, ${platform.gradient[1]})` }}>
                      <platform.icon className="w-7 h-7 text-white" />
                    </div>
                    <h4 className="font-semibold text-white mb-1">{platform.name}</h4>
                    <p className="text-white/50 text-sm">{platform.problems} problems solved</p>
                  </div>
                  <motion.div
                    className="w-12 h-12 rounded-xl flex items-center justify-center bg-white/5 group-hover:bg-accent-primary/20 transition-colors"
                    whileHover={{ rotate: 45, scale: 1.1 }}
                  >
                    <ArrowUpRight className="w-6 h-6 text-white/60 group-hover:text-white" />
                  </motion.div>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Topics Grid */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="font-display text-heading-md font-semibold text-white mb-8 flex items-center gap-3">
            <Code className="w-6 h-6 text-accent-secondary" />
            Topics Covered
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {topics.map((topic, index) => (
              <motion.div
                key={topic.name}
                className="group glass-card rounded-xl p-5 text-center"
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -6, scale: 1.05 }}
              >
                <div className="w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-3 bg-white/5 group-hover:bg-white/10 transition-colors">
                  <span className="text-xl font-mono font-bold" style={{ color: topic.color }}>{topic.icon}</span>
                </div>
                <h4 className="font-medium text-white mb-1">{topic.name}</h4>
                <p className="text-xs text-white/50">{topic.problems} problems</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Recent Problems - Code Editor Style */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-display text-heading-md font-semibold text-white flex items-center gap-3">
              <Terminal className="w-6 h-6 text-electric-cyan" />
              Recent Solutions
            </h3>
            <span className="text-sm text-white/40">Last updated: November 2024</span>
          </div>

          {/* Code Editor Mock */}
          <div className="glass-lg rounded-2xl overflow-hidden border border-white/10">
            {/* Editor Header */}
            <div className="flex items-center gap-3 px-4 py-3 bg-white/5 border-b border-white/10">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <div className="flex-1 text-center">
                <span className="text-xs text-white/50 font-mono">LeetCode_Solutions.java</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-1 rounded text-xs font-mono text-white/50 bg-white/5">Java</span>
                <span className="px-2 py-1 rounded text-xs font-mono text-electric-green bg-green-500/10">●</span>
              </div>
            </div>

            {/* Editor Content */}
            <div className="p-4 font-mono text-sm leading-relaxed overflow-x-auto">
              <pre className="text-white/80"><code>{`// Two Sum - O(n) HashMap Solution
class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> map = new HashMap<>();

        for (int i = 0; i < nums.length; i++) {
            int complement = target - nums[i];
            if (map.containsKey(complement)) {
                return new int[] { map.get(complement), i };
            }
            map.put(nums[i], i);
        }
        return new int[] {};
    }
}

// Binary Tree Level Order Traversal
class Solution {
    public List<List<Integer>> levelOrder(TreeNode root) {
        List<List<Integer>> result = new ArrayList<>();
        if (root == null) return result;

        Queue<TreeNode> queue = new LinkedList<>();
        queue.offer(root);

        while (!queue.isEmpty()) {
            int levelSize = queue.size();
            List<Integer> currentLevel = new ArrayList<>();

            for (int i = 0; i < levelSize; i++) {
                TreeNode node = queue.poll();
                currentLevel.add(node.val);

                if (node.left != null) queue.offer(node.left);
                if (node.right != null) queue.offer(node.right);
            }
            result.add(currentLevel);
        }
        return result;
    }
}`}
</code></pre>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Code Rain Background Effect
const CHARS = "01{}[]();<>=+-/\\|&^%$#@!~`";
const COLUMNS = 30;

const CodeRain = () => {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
      {Array.from({ length: COLUMNS }).map((_, i) => (
        <CodeColumn key={i} index={i} chars={CHARS} />
      ))}
    </div>
  );
};

const CodeColumn = ({ index, chars }: { index: number; chars: string }) => {
  const [offset, setOffset] = useState(Math.random() * 100);
  const speed = 0.3 + Math.random() * 0.5;
  const length = 10 + Math.floor(Math.random() * 15);

  useEffect(() => {
    const interval = setInterval(() => {
      setOffset((prev: number) => (prev + speed) % 100);
    }, 50);
    return () => clearInterval(interval);
  }, [speed]);

  return (
    <div
      className="absolute top-0 font-mono text-xs leading-none"
      style={{
        left: `${(index / COLUMNS) * 100}%`,
        opacity: 0.05 + Math.random() * 0.1,
        color: ["#9274FF", "#65B8FF", "#06b6d4", "#ec4899"][Math.floor(Math.random() * 4)],
        animationDelay: `${Math.random() * 5}s`,
      }}
      aria-hidden="true"
    >
      {Array.from({ length: length }).map((_, j) => (
        <div
          key={j}
          className="h-5"
          style={{
            transform: `translateY(${(offset - j * 5) * 1.5}vh)`,
            opacity: j < 3 ? 1 : 1 - j * 0.06,
          }}
        >
          {chars[Math.floor(Math.random() * chars.length)]}
        </div>
      ))}
    </div>
  );
};