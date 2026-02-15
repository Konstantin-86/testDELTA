import React from 'react';
import { formatCurrency, formatPercent, getPercentClass } from '../../utils/formatters';
import styles from './Table.module.css';
import type { HeaderConfig, MetricRow } from '../../types';

interface TableRowProps {
    row: MetricRow;
    headers: HeaderConfig[];
    isSelected: boolean;
    onClick: () => void;
}

const TableRow: React.FC<TableRowProps> = ({ row, headers, isSelected, onClick }) => {
    const renderCell = (header: HeaderConfig): React.ReactNode => {
        const value = row[header.key as keyof MetricRow];

        if (typeof value === 'string') {
            return value;
        }

        if (typeof value === 'number') {
            switch (header.type) {
                case 'currency':
                    return formatCurrency(value);
                case 'percent':
                    return (
                        <span className={`${styles.percent} ${styles[getPercentClass(value)]}`}>
                            {formatPercent(value)}
                        </span>
                    );
                default:
                    return formatCurrency(value);
            }
        }

        return null;
    };

    return (
        <tr
            className={`${styles.row} ${isSelected ? styles.selected : ''}`}
            onClick={onClick}
        >
            {headers.map((header) => (
                <td key={header.key} className={styles.cell}>
                    {renderCell(header)}
                </td>
            ))}
        </tr>
    );
};

export default TableRow;