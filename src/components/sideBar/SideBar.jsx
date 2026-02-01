import styles from './sideBar.module.css';
import { StatisticEmptyState, Statistic} from '@/components';

export const SideBar = () => {
    const statisticList = []; // Это не не используемый код. Это загрушка !!!!
    return (
        <aside className={styles.sideBar}>{statisticList.length === 0 ? <StatisticEmptyState /> : <Statistic />}</aside>
    );
};
