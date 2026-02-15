
import Table from './components/Table/Table';
import Chart from './components/Chart/Chart';
import { useTableData } from './hooks/useTableData';
import styles from './App.module.css';

function App() {
  const { data, loading, error, selectedRow, selectRow } = useTableData();

  if (loading) return <div className={styles.message}>Загрузка...</div>;
  if (error) return <div className={styles.message}>Ошибка: {error}</div>;
  if (!data) return <div className={styles.message}>Нет данных</div>;

  return (
    <div className={styles.app}>
      {selectedRow && (
        <Chart
          data={selectedRow.trend}
          metricName={selectedRow.metric}
        />
      )}

      <Table
        data={data}
        onRowSelect={selectRow}
        selectedRowId={selectedRow?.id}
      />
    </div>
  );
}

export default App;