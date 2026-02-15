export const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat('ru-RU').format(value);
};

export const formatPercent = (value: number): string => {
    return `${value > 0 ? '+' : ''}${value}%`;
};

export const getPercentClass = (value: number): string => {
    if (value > 0) return 'positive';
    if (value < 0) return 'negative';
    return 'zero';
};