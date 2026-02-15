import { useState, useEffect } from 'react';
import { fetchTableData } from '../services/api';
import type { MetricRow, TableData } from '../types';

export const useTableData = () => {
    const [data, setData] = useState<TableData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [selectedRow, setSelectedRow] = useState<MetricRow | null>(null);

    useEffect(() => {
        const loadData = async () => {
            try {
                setLoading(true);
                const response = await fetchTableData();
                if (response.success) {
                    setData(response.data);
                    if (response.data.rows.length > 0) {
                        setSelectedRow(response.data.rows[0]);
                    }
                } else {
                    setError('Failed to load data');
                }
            } catch (err) {
                setError('Error loading data');
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, []);

    return { data, loading, error, selectedRow, selectRow: setSelectedRow };
};