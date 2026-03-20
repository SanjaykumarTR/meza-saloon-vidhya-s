import { useEffect, useState } from "react";

interface Flake {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  colorClass: string;
}

const Snowfall = () => {
  const [flakes, setFlakes] = useState<Flake[]>([]);

  useEffect(() => {
    const generated: Flake[] = Array.from({ length: 35 }, (_, i) => {
      const colorRand = Math.random();
      let colorClass = "golden";
      if (colorRand > 0.6) colorClass = "golden-light";
      if (colorRand > 0.85) colorClass = "golden-sparkle";
      
      return {
        id: i,
        left: Math.random() * 100,
        size: Math.random() * 12 + 8, // Larger snowflakes (8-20px)
        duration: Math.random() * 12 + 10, // Slower fall (10-22s)
        delay: Math.random() * 15,
        colorClass,
      };
    });
    setFlakes(generated);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden">
      {flakes.map((f) => (
        <div
          key={f.id}
          className={`snowflake ${f.colorClass}`}
          style={{
            left: `${f.left}%`,
            fontSize: `${f.size}px`,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
          }}
        >
          ✦
        </div>
      ))}
    </div>
  );
};

export default Snowfall;
