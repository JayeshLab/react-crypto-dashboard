import React, { useState, useEffect } from "react";

interface Props {
  width?: number;
  height?: number;
  preserveAspectRatio?: string;
  cdata?: number;
  limit?: number;
  margin?: number;
  smooth?: number;
}

interface Point {
  x: number;
  y: number;
}

const SparkLine: React.FC<Props> = ({ width = 170, height = 60, preserveAspectRatio = "none", cdata = 0, limit = 20, margin = 4, smooth = 0.2 }) => {
  const [lineData, setLineData] = useState<number[]>([]);
  const [linePath, setLinePath] = useState<string>("");
  const [endPath, setEndPath] = useState<string>("");
  const [pt, setPt] = useState<Point[]>([]);

  useEffect(() => {
    setLineData((prevData) => {
      const newData = [...prevData];
      if (newData.length === 0) {
        newData.push(0);
      } else {
        if (newData.length === 1 && newData[0] === 0) {
          newData.pop();
        }
        newData.push(cdata);
        if (newData.length > limit - 1) {
          newData.shift();
        }
      }
      return newData;
    });
  }, [cdata, limit]);

  useEffect(() => {
    if (lineData.length > 1) {
      let prev: Point | null = null;
      const curve = (p: Point) => {
        let res;
        if (!prev) {
          res = [p.x, p.y];
        } else {
          const len = (p.x - prev.x) * smooth;
          res = ["C", prev.x + len, prev.y, p.x - len, p.y, p.x, p.y];
        }
        prev = p;
        return res;
      };

      const len = lineData.length;
      const max = Math.max(...lineData);
      const min = Math.min(...lineData);
      const vfactor = (height - margin * 2) / (max - min || 2);
      const hfactor = (width - margin * 2) / ((limit || len) - (len > 1 ? 1 : 0));

      const points = lineData.map((d, i) => ({
        x: i * hfactor,
        y: max === min ? 1 : (max - d) * vfactor + margin,
      }));
      setPt(points);

      const path = `M${points
        .map((p) => curve(p))
        .reduce((a, b) => a.concat(b))
        .join(" ")}`;
      setLinePath(path);

      const ePath = ` L${points[points.length - 1].x} ${height - 0} 0 ${height - 0} 0 ${points[0].y}`;
      setEndPath(ePath);
    }
  }, [lineData, height, width, margin, limit, smooth]);

  return (
    <div>
      <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio={preserveAspectRatio}>
        <defs>
          <filter id="glow" x="-100%" y="-100%" width="350%" height="350%" colorInterpolationFilters="sRGB">
            <feGaussianBlur stdDeviation="1.8" result="coloredBlur" />
            <feOffset dx="-1" dy="-1" result="offsetblur"></feOffset>
            <feFlood id="glowAlpha" floodColor="#666" floodOpacity="0.8"></feFlood>
            <feComposite in2="offsetblur" operator="in"></feComposite>
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic"></feMergeNode>
            </feMerge>
          </filter>
        </defs>
        <g>
          <path
            d={`${linePath} ${endPath}`}
            style={{
              stroke: "none",
              strokeWidth: 0,
              fillOpacity: 0.2,
              fill: "#007fff",
              pointerEvents: "auto",
            }}
          />
          <path
            d={linePath}
            style={{
              stroke: "slategray",
              strokeWidth: 2,
              strokeLinejoin: "round",
              strokeLinecap: "round",
              fill: "none",
            }}
          />
        </g>
        {pt.length > 0 && (
          <g>
            <circle cx={pt[pt.length - 1].x - 2} cy={pt[pt.length - 1].y} r={3} style={{ fill: "red" }} />
          </g>
        )}
      </svg>
    </div>
  );
};

export default SparkLine;
