import { useEffect, useState, type FormEvent } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useSettingsStore } from '../../stores/settingsStore';
import { validateFinnhubKey } from '../../utils/api';
import styles from './settings.module.scss';

type Status = {
    tone: 'success' | 'warning' | 'error';
    message: string;
};

const STATUS_HIDE_DELAY = 3000;

function SettingsPage() {
    const storedKey = useSettingsStore((state) => state.finnhubApiKey);
    const setFinnhubApiKey = useSettingsStore(
        (state) => state.setFinnhubApiKey,
    );
    const clearFinnhubApiKey = useSettingsStore(
        (state) => state.clearFinnhubApiKey,
    );
    const queryClient = useQueryClient();
    const [apiKey, setApiKey] = useState(storedKey);
    const [isKeyVisible, setIsKeyVisible] = useState(false);
    const [status, setStatus] = useState<Status | null>(null);

    // 성공 메시지만 잠시 후 자동으로 숨깁니다. (경고/에러는 사용자가 확인하도록 유지)
    useEffect(() => {
        if (status?.tone !== 'success') {
            return undefined;
        }
        const timeoutId = window.setTimeout(
            () => setStatus(null),
            STATUS_HIDE_DELAY,
        );
        return () => window.clearTimeout(timeoutId);
    }, [status]);

    const saveKey = (key: string) => {
        setFinnhubApiKey(key);
        // 이전 키로 받아온 데이터/에러 캐시를 버리고 새 키로 다시 조회합니다.
        void queryClient.resetQueries();
    };

    const validation = useMutation({
        mutationFn: validateFinnhubKey,
        onSuccess: (result, key) => {
            if (result === 'invalid') {
                setStatus({
                    tone: 'error',
                    message:
                        '유효하지 않은 API 키입니다. 키를 다시 확인해 주세요.',
                });
                return;
            }
            saveKey(key);
            setStatus(
                result === 'valid'
                    ? { tone: 'success', message: 'API 키가 저장되었습니다.' }
                    : {
                          tone: 'warning',
                          message:
                              '키를 확인하지 못했지만 저장했습니다. 데이터가 보이지 않으면 키를 다시 확인해 주세요.',
                      },
            );
        },
    });

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const trimmed = apiKey.trim();
        if (!trimmed) {
            setStatus({ tone: 'error', message: 'API 키를 입력해 주세요.' });
            return;
        }
        validation.mutate(trimmed);
    };

    const handleClear = () => {
        clearFinnhubApiKey();
        // 실제 데이터 캐시를 버리고 데모 데이터로 다시 조회합니다.
        void queryClient.resetQueries();
        setApiKey('');
        setStatus({
            tone: 'success',
            message: 'API 키가 삭제되었습니다. 데모 모드로 전환됩니다.',
        });
    };

    return (
        <section className={styles.settings}>
            <div className={styles.header}>
                <h2>설정</h2>
                <p>
                    개인 Finnhub API 키를 설정하면 실제 시세를 불러와요. 키가
                    없으면 샘플 데이터로 동작하는 데모 모드로 실행됩니다.
                </p>
            </div>

            <form className={styles.card} onSubmit={handleSubmit}>
                <h3>Finnhub API 키</h3>
                <p>
                    아직 키가 없다면{' '}
                    <a
                        href="https://finnhub.io/register"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Finnhub에서 발급받기
                    </a>
                </p>
                <label className={styles.field}>
                    <span>API 키</span>
                    <div className={styles.inputRow}>
                        <input
                            type={isKeyVisible ? 'text' : 'password'}
                            value={apiKey}
                            placeholder="여기에 API 키를 붙여 넣으세요"
                            autoComplete="off"
                            spellCheck={false}
                            onChange={(event) => {
                                setApiKey(event.target.value);
                                setStatus(null);
                            }}
                        />
                        <button
                            type="button"
                            className={styles.toggle}
                            onClick={() => setIsKeyVisible((prev) => !prev)}
                            aria-pressed={isKeyVisible}
                        >
                            {isKeyVisible ? '숨기기' : '보기'}
                        </button>
                    </div>
                </label>
                <div className={styles.actions}>
                    <button type="submit" disabled={validation.isPending}>
                        {validation.isPending ? '확인 중...' : '저장'}
                    </button>
                    <button
                        type="button"
                        className={styles.ghost}
                        onClick={handleClear}
                        disabled={validation.isPending}
                    >
                        삭제
                    </button>
                </div>
                {status && (
                    <div
                        className={`${styles.status} ${styles[status.tone]}`}
                        role={status.tone === 'error' ? 'alert' : 'status'}
                    >
                        {status.message}
                    </div>
                )}
            </form>
        </section>
    );
}

export default SettingsPage;
