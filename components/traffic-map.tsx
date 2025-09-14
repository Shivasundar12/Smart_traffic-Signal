"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"

interface TrafficNode {
  id: string
  x: number
  y: number
  status: "green" | "yellow" | "red"
  flow: number
  vehicles: number
}

export function TrafficMap() {
  const [nodes, setNodes] = useState<TrafficNode[]>([
    { id: "1", x: 20, y: 30, status: "green", flow: 85, vehicles: 12 },
    { id: "2", x: 60, y: 25, status: "yellow", flow: 65, vehicles: 8 },
    { id: "3", x: 40, y: 60, status: "red", flow: 30, vehicles: 25 },
    { id: "4", x: 80, y: 70, status: "green", flow: 90, vehicles: 6 },
    { id: "5", x: 15, y: 80, status: "green", flow: 75, vehicles: 10 },
  ])

  const [selectedNode, setSelectedNode] = useState<TrafficNode | null>(null)

  useEffect(() => {
    const interval = setInterval(() => {
      setNodes((prev) =>
        prev.map((node) => ({
          ...node,
          status: Math.random() > 0.7 ? (Math.random() > 0.5 ? "yellow" : "red") : "green",
          flow: Math.floor(Math.random() * 40) + 60,
          vehicles: Math.floor(Math.random() * 20) + 5,
        })),
      )
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <Card className="p-6 bg-gradient-to-br from-slate-900 to-slate-800 border-slate-700">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white font-semibold">Live Traffic Map</h3>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-green-400 text-sm">Live</span>
          </div>
        </div>

        <div className="relative h-64 bg-slate-800 rounded-lg overflow-hidden border border-slate-600">
          {/* Grid background */}
          <div className="absolute inset-0 opacity-20">
            <svg width="100%" height="100%">
              <defs>
                <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#475569" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>

          {/* Roads */}
          <svg className="absolute inset-0 w-full h-full">
            <line x1="0" y1="30%" x2="100%" y2="30%" stroke="#64748b" strokeWidth="3" />
            <line x1="0" y1="70%" x2="100%" y2="70%" stroke="#64748b" strokeWidth="3" />
            <line x1="20%" y1="0" x2="20%" y2="100%" stroke="#64748b" strokeWidth="3" />
            <line x1="60%" y1="0" x2="60%" y2="100%" stroke="#64748b" strokeWidth="3" />
            <line x1="80%" y1="0" x2="80%" y2="100%" stroke="#64748b" strokeWidth="3" />
          </svg>

          {/* Traffic nodes */}
          {nodes.map((node) => (
            <div
              key={node.id}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
              onClick={() => setSelectedNode(node)}
            >
              <div
                className={`w-4 h-4 rounded-full border-2 border-white shadow-lg transition-all duration-300 hover:scale-125 ${
                  node.status === "green" ? "bg-green-500" : node.status === "yellow" ? "bg-yellow-500" : "bg-red-500"
                }`}
              >
                <div
                  className={`absolute inset-0 rounded-full animate-ping ${
                    node.status === "green" ? "bg-green-500" : node.status === "yellow" ? "bg-yellow-500" : "bg-red-500"
                  }`}
                  style={{ animationDuration: "2s" }}
                ></div>
              </div>
            </div>
          ))}

          {/* Moving vehicles */}
          <div
            className="absolute top-[28%] left-0 w-2 h-1 bg-blue-400 rounded animate-pulse"
            style={{ animation: "moveRight 4s linear infinite" }}
          ></div>
          <div
            className="absolute top-[68%] right-0 w-2 h-1 bg-blue-400 rounded animate-pulse"
            style={{ animation: "moveLeft 3s linear infinite" }}
          ></div>
        </div>

        {selectedNode && (
          <div className="mt-4 p-3 bg-slate-700 rounded-lg border border-slate-600">
            <div className="flex items-center justify-between mb-2">
              <span className="text-white font-medium">Intersection {selectedNode.id}</span>
              <div
                className={`w-3 h-3 rounded-full ${
                  selectedNode.status === "green"
                    ? "bg-green-500"
                    : selectedNode.status === "yellow"
                      ? "bg-yellow-500"
                      : "bg-red-500"
                }`}
              ></div>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-slate-400">Flow Rate:</span>
                <span className="text-white ml-2">{selectedNode.flow}%</span>
              </div>
              <div>
                <span className="text-slate-400">Vehicles:</span>
                <span className="text-white ml-2">{selectedNode.vehicles}</span>
              </div>
            </div>
          </div>
        )}
      </Card>

      <style jsx>{`
        @keyframes moveRight {
          from { left: 0; }
          to { left: 100%; }
        }
        @keyframes moveLeft {
          from { right: 0; }
          to { right: 100%; }
        }
      `}</style>
    </div>
  )
}
