import {
  Area,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { DemandData } from "./DemandPage";
import "./demand.css";

type DemandResult = Exclude<DemandData["result"], null>;

const dateLabel = (value: string) =>
  new Intl.DateTimeFormat("es-PE", {
    timeZone: "America/Lima",
    day: "2-digit",
    month: "short",
  }).format(new Date(value + "T12:00:00-05:00"));

export default function DemandChart({ data }: { data: DemandResult }) {
  const observed = data.observed
      .slice(-42)
      .map((point) => ({ date: point.date, observed: point.count })),
    forecast = data.forecast.map((point) => ({
      date: point.date,
      predicted: point.value,
      band: point.lower === null ? undefined : [point.lower, point.upper],
    }));
  return (
    <div
      className="demand-chart"
      role="img"
      aria-label="Demanda observada y pronóstico en tickets por día"
    >
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart
          data={[...observed, ...forecast]}
          margin={{ top: 20, right: 20, bottom: 8, left: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="date" tickFormatter={dateLabel} minTickGap={42} />
          <YAxis width={42} />
          <Tooltip labelFormatter={(value) => dateLabel(String(value))} />
          <Legend />
          <ReferenceLine
            x={data.origin}
            stroke="#657686"
            label={{ value: "Pronóstico", position: "insideTopRight" }}
          />
          <Area
            isAnimationActive={false}
            dataKey="band"
            name="Intervalo del modelo (95 %)"
            fill="#b9edda"
            stroke="none"
            connectNulls={false}
          />
          <Line
            isAnimationActive={false}
            dataKey="observed"
            name="Observado"
            stroke="#008b55"
            dot={false}
            strokeWidth={2}
          />
          <Line
            isAnimationActive={false}
            dataKey="predicted"
            name="Pronóstico"
            stroke="#0584a8"
            strokeWidth={2}
            strokeDasharray="5 4"
            dot={false}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
