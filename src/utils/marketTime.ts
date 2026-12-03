/** 미국 정규장 (동부 시간 기준, 자정부터의 분) */
export const SESSION_OPEN_MINUTE = 9 * 60 + 30;
export const SESSION_CLOSE_MINUTE = 16 * 60;
export const PRE_MARKET_OPEN_MINUTE = 4 * 60;

const EASTERN_TIME_ZONE = 'America/New_York';

type EasternClock = {
    /** 자정부터 지난 분 */
    minutes: number;
    isWeekday: boolean;
    /** YYYY-MM-DD (동부 시간 기준 날짜) */
    dateKey: string;
};

export const getEasternClock = (now: Date): EasternClock => {
    const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: EASTERN_TIME_ZONE,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        weekday: 'short',
        hour: '2-digit',
        minute: '2-digit',
        hourCycle: 'h23',
    }).formatToParts(now);
    const get = (type: string) =>
        parts.find((part) => part.type === type)?.value ?? '';

    return {
        minutes: Number(get('hour')) * 60 + Number(get('minute')),
        isWeekday: !['Sat', 'Sun'].includes(get('weekday')),
        dateKey: `${get('year')}-${get('month')}-${get('day')}`,
    };
};

/** 분(0~1439)을 'HH:MM'으로 */
export const formatMinute = (minute: number) =>
    `${String(Math.floor(minute / 60)).padStart(2, '0')}:${String(minute % 60).padStart(2, '0')}`;

/** 타임스탬프(ms)를 동부 시간 'HH:MM:SS'로 */
export const formatEasternTime = (timestamp: number) =>
    new Intl.DateTimeFormat('en-US', {
        timeZone: EASTERN_TIME_ZONE,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hourCycle: 'h23',
    }).format(timestamp);
