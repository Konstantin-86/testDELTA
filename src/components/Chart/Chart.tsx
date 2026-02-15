import React from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import styles from './Chart.module.css';
import type { TrendPoint } from '../../types';

interface ChartProps {
    data: TrendPoint[];
    metricName: string;
}

const Chart: React.FC<ChartProps> = ({ data, metricName }) => {
    const sortedData = [...data].sort((a, b) =>
        new Date(a.date).getTime() - new Date(b.date).getTime()
    );

    const options: Highcharts.Options = {
        chart: {
            type: 'line',
            height: 300,
            backgroundColor: 'white',
            borderRadius: 12,
            spacing: [20, 15, 15, 15]
        },
        title: {
            text: metricName,
            style: { fontSize: '16px', fontWeight: '600' }
        },
        xAxis: {
            type: 'datetime',
            labels: {
                format: '{value:%d.%m}'
            },
            lineColor: '#e2e8f0'
        },
        yAxis: {
            title: {
                text: undefined
            },
            labels: {
                format: '{value:,.0f}'
            },
            gridLineColor: '#e2e8f0'
        },
        tooltip: {
            pointFormat: '{point.y:,.0f} ₽',
            xDateFormat: '%d.%m.%Y'
        },
        series: [{
            name: metricName,
            type: 'line',
            data: sortedData.map(point => [
                new Date(point.date).getTime(),
                point.value
            ]),
            color: '#667eea',
            lineWidth: 2,
            marker: {
                enabled: true,
                radius: 3
            }
        }],
        credits: {
            enabled: false
        },
        legend: {
            enabled: false
        }
    };

    return (
        <div className={styles.chart}>
            <HighchartsReact highcharts={Highcharts} options={options} />
        </div>
    );
};

export default Chart;