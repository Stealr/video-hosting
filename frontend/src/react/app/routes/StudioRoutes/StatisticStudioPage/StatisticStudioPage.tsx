import ContentFrame from '@components/containers/ContentFrame/ContentFrame';
import styles from './StatisticStudioPage.module.scss';
import StatisticsChart from './StatisticsChart';
import { statisticsData } from './mockData';
import { useTranslation } from 'react-i18next';
import { usePageTitle } from '@hooks/usePageTitle';

function StatisticStudioPage() {
    const { t } = useTranslation();
    const helmet = usePageTitle('Статистика');

    return (
        <div className={styles.contentFrames}>
            {helmet}
            <ContentFrame className={styles.statFrame}>
                <div className={styles.statContent}>
                    <p className={styles.statLabel}>
                        <h2>{t('studio.statistics.subscribers')}</h2>
                    </p>
                    <p className={styles.statValue}>
                        <h1>0</h1>
                    </p>
                    <div className={styles.chartWrapper}>
                        <p className={styles.empty}>{t('studio.statistics.noData')}</p>
                        {/* <StatisticsChart data={statisticsData} dataKey="subscribers" /> */}
                    </div>
                </div>
            </ContentFrame>

            <ContentFrame className={styles.statFrame}>
                <div className={styles.statContent}>
                    <p className={styles.statLabel}>
                        <h2>{t('studio.statistics.views')}</h2>
                    </p>
                    <p className={styles.statValue}>
                        <h1>0</h1>
                    </p>
                    <div className={styles.chartWrapper}>
                        <p className={styles.empty}>{t('studio.statistics.noData')}</p>
                        {/* <StatisticsChart data={statisticsData} dataKey="views" /> */}
                    </div>
                </div>
            </ContentFrame>

            <ContentFrame className={styles.statFrame}>
                <div className={styles.statContent}>
                    <p className={styles.statLabel}>
                        <h2>{t('studio.statistics.likes')}</h2>
                    </p>
                    <p className={styles.statValue}>
                        <h1>0</h1>
                    </p>
                    <div className={styles.chartWrapper}>
                        <p className={styles.empty}>{t('studio.statistics.noData')}</p>
                        {/* <StatisticsChart data={statisticsData} dataKey="likes" /> */}
                    </div>
                </div>
            </ContentFrame>

            <ContentFrame className={styles.wideFrame}>
                <div className={styles.wideColumn}>
                    <div className={styles.wideContent}>
                        <span className={styles.wideLabel}>
                            {t('studio.statistics.mostPopular')}
                        </span>
                        <span className={styles.wideValue}>
                            <h2>0</h2>
                        </span>
                    </div>
                    <div className={styles.wideContent}>
                        <span className={styles.wideLabel}>
                            {t('studio.statistics.leastPopular')}
                        </span>
                        <span className={styles.wideValue}>
                            <h2>0</h2>
                        </span>
                    </div>
                    <div className={styles.wideContent}>
                        <span className={styles.wideLabel}>
                            {t('studio.statistics.averageViews')}
                        </span>
                        <span className={styles.wideValue}>
                            <h2>0</h2>
                        </span>
                    </div>
                </div>
            </ContentFrame>
        </div>
    );
}

export default StatisticStudioPage;
