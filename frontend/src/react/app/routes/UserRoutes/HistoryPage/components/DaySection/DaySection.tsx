import ContentGroup from '../../../components/ContentGroup/ContentGroup';
import styles from './DaySection.module.scss';
import { type DaySection as DaySectionType } from '@/types/HistoryItem';

type DaySectionProps = {
    section: DaySectionType;
};

function DaySection({ section }: DaySectionProps) {
    return (
        <section className={styles.daySection}>
            <h1 className={styles.dayLabel}>{section.label}</h1>
            <div className={styles.content}>
                {section.groups.map((group, index) => (
                    <ContentGroup key={`${section.date}-${group.type}-${index}`} group={group} />
                ))}
            </div>
        </section>
    );
}

export default DaySection;
