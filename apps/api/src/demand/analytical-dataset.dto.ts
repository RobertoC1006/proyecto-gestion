import { ApiProperty } from "@nestjs/swagger";

export class AnalyticalDayDto {
  @ApiProperty({ type: String, format: "date" })
  date!: string;
  @ApiProperty({ type: Number, minimum: 0 })
  count!: number;
}

export class AnalyticalDatasetDto {
  @ApiProperty({ enum: ["operational"] })
  source!: "operational";
  @ApiProperty({ enum: ["America/Lima"] })
  timezone!: string;
  @ApiProperty({ enum: ["tickets/day"] })
  unit!: string;
  @ApiProperty({ type: String, format: "date-time" })
  generatedAt!: string;
  @ApiProperty({ enum: ["available", "unavailable"] })
  status!: "available" | "unavailable";
  @ApiProperty({ type: String, nullable: true })
  reason!: string | null;
  @ApiProperty({ type: String, format: "date-time", nullable: true })
  observedFrom!: Date | null;
  @ApiProperty({ type: String, format: "date", nullable: true })
  through!: string | null;
  @ApiProperty({ type: [String], enum: ["date", "count"] })
  columns!: string[];
  @ApiProperty({ type: [AnalyticalDayDto] })
  rows!: AnalyticalDayDto[];
}
