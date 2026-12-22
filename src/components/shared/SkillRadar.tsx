"use client";

import { motion } from "framer-motion";

interface SkillRadarProps {
  data: { skill: string; value: number }[];
}

export function SkillRadar({ data }: SkillRadarProps) {
  const size = 280;
  const center = size / 2;
  const maxRadius = size / 2 - 40;
  const levels = 5;
  const angleStep = (2 * Math.PI) / data.length;

  const getPoint = (index: number, value: number) => {
    const angle = angleStep * index - Math.PI / 2;
    const radius = (value / 100) * maxRadius;
    return {
      x: center + radius * Math.cos(angle),
      y: center + radius * Math.sin(angle),
    };
  };

  const dataPoints = data.map((d, i) => getPoint(i, d.value));
  const polygonPoints = dataPoints.map((p) => `${p.x},${p.y}`).join(" ");

  const gridLevels = Array.from({ length: levels }, (_, i) => {
    const r = ((i + 1) / levels) * maxRadius;
    const points = data
      .map((_, idx) => {
        const angle = angleStep * idx - Math.PI / 2;
        return `${center + r * Math.cos(angle)},${center + r * Math.sin(angle)}`;
      })
      .join(" ");
    return points;
  });

  const axes = data.map((d, i) => {
    const angle = angleStep * i - Math.PI / 2;
    const endX = center + maxRadius * Math.cos(angle);
    const endY = center + maxRadius * Math.sin(angle);
    const labelX = center + (maxRadius + 25) * Math.cos(angle);
    const labelY = center + (maxRadius + 25) * Math.sin(angle);
    return { endX, endY, labelX, labelY, skill: d.skill };
  });

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative mx-auto"
    >
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="mx-auto h-auto w-full max-w-[320px]"
      >
        <defs>
          <linearGradient id="radarGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.6" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {gridLevels.map((points, i) => (
          <polygon
            key={i}
            points={points}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="1"
          />
        ))}

        {axes.map((axis, i) => (
          <g key={i}>
            <line
              x1={center}
              y1={center}
              x2={axis.endX}
              y2={axis.endY}
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="1"
            />
            <text
              x={axis.labelX}
              y={axis.labelY}
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-white/60 text-[10px] font-medium"
            >
              {axis.skill}
            </text>
          </g>
        ))}

        <motion.polygon
          points={polygonPoints}
          fill="url(#radarGradient)"
          stroke="#3b82f6"
          strokeWidth="2"
          filter="url(#glow)"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
        />

        {dataPoints.map((point, i) => (
          <motion.circle
            key={i}
            cx={point.x}
            cy={point.y}
            r="4"
            fill="#3b82f6"
            stroke="#fff"
            strokeWidth="1.5"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 0.5 + i * 0.1 }}
          />
        ))}
      </svg>
    </motion.div>
  );
}
