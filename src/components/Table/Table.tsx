import React from 'react';
import styles from './Table.module.css';
import type { MetricRow, TableData } from '../../types';
import TableRow from './TableRow';
import TableHeader from './TableHeader';

interface TableProps {
    data: TableData;
    onRowSelect: (row: MetricRow) => void;
    selectedRowId?: string | null;
}

const Table: React.FC<TableProps> = ({ data, onRowSelect, selectedRowId }) => {
    return (
        <div className={styles.tableContainer}>
            <table className={styles.table}>
                <TableHeader headers={data.headers} />
                <tbody>
                    {data.rows.map((row) => (
                        <TableRow
                            key={row.id}
                            row={row}
                            headers={data.headers}
                            isSelected={row.id === selectedRowId}
                            onClick={() => onRowSelect(row)}
                        />
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Table;