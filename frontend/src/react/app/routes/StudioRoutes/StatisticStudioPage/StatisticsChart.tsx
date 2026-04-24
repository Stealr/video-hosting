import React from 'react';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
} from 'recharts';
import type { StatisticEntry } from './mockData';
import { useTranslation } from 'react-i18next';
import styles from './StatisticStudioPage.module.scss'

interface StatisticsChartProps {
    data: StatisticEntry[];
    dataKey: keyof StatisticEntry;
}

const StatisticsChart: React.FC<StatisticsChartProps> = ({ data, dataKey }) => {
    const { t } = useTranslation();

    const values = data.map(d => d[dataKey] as number);
    const minValue = Math.min(...values);
    const maxValue = Math.max(...values);
    const step = (maxValue - minValue) / 4;

    const yTicks = Array.from({ length: 5 }, (_, i) => Math.round(minValue + step * i));

    const xTicks = data
        .map(d => d.date)
        .filter((_, i) => i % Math.ceil(data.length / 4) === 0);


    const formatDate = (dateStr: string) => {
        const date = new Date(dateStr);
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        return `${day}.${month}`;
    };

    const labelsMap: Record<string, string> = {
        subscribers: t('studio.statistics.subscribers'),
        likes: t('studio.statistics.likes'),
        views: t('studio.statistics.views'),
    };

    const AxisTickY = ({ x, y, payload }: { x: number; y: number; payload: { value: string } }) => {
        return (
            <text
                x={x + 35}
                y={y - 12}
                textAnchor="start"
                dominantBaseline="middle"
                fill="#BEBEBE"
                fontSize={14}
                fontWeight={500}
                className={styles.axisText}
            >
                {payload.value}
            </text>
        );
    };

    const AxisTickX = ({ x, y, payload }: { x: number; y: number; payload: { value: string } }) => {
        return (
            <text
                x={x + 14}
                y={y + 10}
                textAnchor="middle"
                dominantBaseline="hanging"
                fill="#BEBEBE"
                fontSize={14}
                fontWeight={500}
                className={styles.axisText}
            >
                {formatDate(payload.value)}
            </text>
        );
    };

    return (
        <ResponsiveContainer width="100%" height={260}>
            <LineChart data={data} margin={{ top: 20, right: 20, left: -48, bottom: 0 }}>
                <CartesianGrid stroke="#626262" horizontal={true} vertical={false} />

                <XAxis 
                    dataKey="date" 
                    tick={AxisTickX}
                    axisLine={false}
                    tickLine={false} 
                    tickFormatter={formatDate}
                    ticks={xTicks}
                />

                <YAxis 
                    tick={AxisTickY}
                    axisLine={false}
                    tickLine={false}
                    type="number" 
                    domain={[minValue, maxValue]}
                    ticks={yTicks}
                    tickMargin={30}
                />

                <Tooltip
                    contentStyle={{
                        backgroundColor: '#37373A',
                        border: '1px solid #2b2b2dff',
                        borderRadius: 8,
                    }}
                    labelStyle={{ color: '#BEBEBE' }}
                    itemStyle={{ color: '#FF7E81' }}
                    labelFormatter={(label: string) => formatDate(label)}
                    formatter={(value?: number, name?: string) => [
                        value ?? 0, 
                        name ? labelsMap[name] || name : name
                    ]}
                />

                <Line 
                    type="monotone" 
                    dataKey={dataKey} 
                    stroke="#FF7E81" 
                    strokeWidth={2} 
                    dot={false}
                />
            </LineChart>
        </ResponsiveContainer>
    );
};

export default StatisticsChart;
