import Tag from '@components/lib/Tag/Tag';
import styles from './SelectTypeContent.module.scss';

import { type ContentType } from '@/types/ContentTypeOption';
import { useTranslation } from 'react-i18next';

type SelectTypeContentProps = {
    activeType: ContentType;
    onTypeChange: (type: ContentType) => void;
};

function SelectTypeContent({ activeType, onTypeChange }: SelectTypeContentProps) {
    const { t } = useTranslation();

    return (
        <div className={styles.selectTypeContent}>
            <Tag variant='selector' active={activeType === 'all'} onClick={() => onTypeChange('all')}>{t('selectTypeContent.all')}</Tag>
            <Tag variant='selector' active={activeType === 'video'} onClick={() => onTypeChange('video')}>{t('selectTypeContent.video')}</Tag>
            <Tag variant='selector' active={activeType === 'clips'} onClick={() => onTypeChange('clips')}>{t('selectTypeContent.clips')}</Tag>
            <Tag variant='selector' active={activeType === 'articles'} onClick={() => onTypeChange('articles')}>{t('selectTypeContent.articles')}</Tag>
            <Tag variant='selector' active={activeType === 'music'} onClick={() => onTypeChange('music')}>{t('selectTypeContent.music')}</Tag>
        </div>
    );
}

export default SelectTypeContent;
