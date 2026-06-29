export type ChartPoint = {
  x: string | number;
  y: number;
};

export type ChartSeries = {
  id: string;
  label: string;
  data: ChartPoint[];
};

export type ChartData = {
  title?: string;
  series?: ChartSeries[];
  categories?: string[];
  values?: number[];
  value?: number;
  min?: number;
  max?: number;
  unit?: string;
};

export type ValidationResult =
  | {
      valid: true;
    }
  | {
      valid: false;
      message: string;
    };

export type ChartComponentProps = {
  data: ChartData;
  height?: number;
};
