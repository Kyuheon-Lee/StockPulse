export const formatNumber = (value?: number, decimals = 2) => {
    if (value === undefined || Number.isNaN(value)) {
        return '--';
    }
    return value.toLocaleString('en-US', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
    });
};

export const formatCurrency = (value?: number, decimals = 2) => {
    if (value === undefined || Number.isNaN(value)) {
        return '--';
    }
    return value.toLocaleString('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
    });
};

export const formatPercent = (value?: number, decimals = 2) => {
    if (value === undefined || Number.isNaN(value)) {
        return '--';
    }
    return `${value.toFixed(decimals)}%`;
};

export const formatSignedCurrency = (value?: number, decimals = 2) => {
    if (value === undefined || Number.isNaN(value)) {
        return '--';
    }
    return `${value >= 0 ? '+' : ''}${formatCurrency(value, decimals)}`;
};

export const formatSignedPercent = (value?: number, decimals = 2) => {
    if (value === undefined || Number.isNaN(value)) {
        return '--';
    }
    return `${value >= 0 ? '+' : ''}${formatPercent(value, decimals)}`;
};

export type ChangeTone = 'up' | 'down' | 'neutral';

/** 등락 금액/비율을 카드에 표시할 라벨과 색상 톤으로 변환합니다. */
export const getChangeDisplay = (
    change?: number,
    changePercent?: number,
): { label: string; tone: ChangeTone } => {
    const label =
        change === undefined || changePercent === undefined
            ? '--'
            : `${formatSignedCurrency(change)} (${formatSignedPercent(changePercent)})`;
    const tone: ChangeTone =
        change === undefined ? 'neutral' : change >= 0 ? 'up' : 'down';

    return { label, tone };
};
