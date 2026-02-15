import React from 'react';
import styles from './Table.module.css';
import type { HeaderConfig } from '../../types';

interface TableHeaderProps {
    headers: HeaderConfig[];
}

const TableHeader: React.FC<TableHeaderProps> = ({ headers }) => {
    return (
        <thead className={styles.header}>
            <tr>
                {headers.map((header) => (
                    <th key={header.key} className={styles.headerCell}>
                        {header.label}
                    </th>
                ))}
            </tr>
        </thead>
    );
};

export default TableHeader;