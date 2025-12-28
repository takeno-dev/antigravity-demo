"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Rocket, Code2, Zap } from "lucide-react";

export default function Home() {
  const [hovered, setHovered] = useState<number | null>(null);

  const features = [
    {
      icon: <Sparkles className="w-6 h-6 text-yellow-400" />,
      title: "魔法のような体験",
      description: "コーディングがこれまでにないほどスムーズに。",
    },
    {
      icon: <Rocket className="w-6 h-6 text-red-400" />,
      title: "爆速開発",
      description: "アイデアを瞬時に形にします。",
    },
    {
      icon: <Code2 className="w-6 h-6 text-blue-400" />,
      title: "高度なインテリジェンス",
      description: "文脈を理解し、最適なコードを提案。",
    },
    {
      icon: <Zap className="w-6 h-6 text-purple-400" />,
      title: "シームレスな統合",
      description: "既存のワークフローに完璧にフィット。",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 sm:p-20 font-[family-name:var(--font-geist-sans)] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-20 -right-20 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute top-1/2 -left-20 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl"
        />
      </div>

      <main className="flex flex-col gap-8 items-center text-center max-w-4xl z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-block px-4 py-1.5 mb-4 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-gray-300 backdrop-blur-sm">
            AI Agentic Coding Assistant
          </div>
          <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-500 mb-6 drop-shadow-2xl">
            Antigravity
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            重力から解き放たれるようなコーディング体験を。<br />
            あなたの想像力を、かつてないスピードで現実のものにします。
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              onHoverStart={() => setHovered(index)}
              onHoverEnd={() => setHovered(null)}
              className="group relative p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors backdrop-blur-md cursor-pointer overflow-hidden"
            >
              <div className="relative z-10 flex flex-col items-start text-left">
                <div className="mb-4 p-3 rounded-lg bg-black/20 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-400">{feature.description}</p>
              </div>
              
              {/* Hover Effect */}
              {hovered === index && (
                <motion.div
                  layoutId="hover-bg"
                  className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                />
              )}
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="flex gap-4 mt-8 flex-col sm:flex-row"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <a
            className="rounded-full bg-white text-black font-semibold h-12 px-8 flex items-center justify-center hover:bg-gray-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)]"
            href="#"
          >
            今すぐ始める
          </a>
          <a
            className="rounded-full border border-white/20 bg-white/5 text-white font-semibold h-12 px-8 flex items-center justify-center hover:bg-white/10 transition-colors backdrop-blur-sm"
            href="#"
          >
            ドキュメントを見る
          </a>
        </motion.div>
      </main>
    </div>
  );
}
