export interface TrendPoint {
    date: string;
    value: number;
}

export interface MetricRow {
    id: string;
    metric: string;
    current: number;
    yesterday: number;
    dailyChange: number;
    weeklyChange: number;
    trend: TrendPoint[];
}

export interface HeaderConfig {
    key: string;
    label: string;
    type?: 'currency' | 'percent' | 'number';
}

export interface TableData {
    meta: {
        date: string;
        previousDate: string;
        weekAgoDate: string;
    };
    headers: HeaderConfig[];
    rows: MetricRow[];
}

export interface ApiResponse {
    success: boolean;
    data: TableData;
}