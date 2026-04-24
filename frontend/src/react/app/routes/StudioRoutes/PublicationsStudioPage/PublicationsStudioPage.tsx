import { useMemo } from 'react';
import styles from './PublicationsStudioPage.module.scss'

import type { ColumnDef } from '@tanstack/react-table';

import Table from '@components/lib/Table/Table';
import StatusBadge from './components/StatusBadge';
import SmallActionButton from '@components/buttons/SmallActionButton/SmallActionButton';

import { useTranslation } from 'react-i18next';
import { usePageTitle } from '@hooks/usePageTitle';
import { useDeleteStudioPublication, useStudioPublications } from '@/react/hooks/api/studio/useStudioPublications';

interface Publication {
    id: number;
    title: string;
    type: string;
    date: string;
    status: 'Выложен' | 'Модерируется' | 'Черновик';
    actions?: string;
}

function formatDate(iso: string | null): string {
    if (!iso) {
        return '—';
    }
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) {
        return '—';
    }
    return d.toLocaleDateString();
}

function mapStatus(publishedAt: string | null, status: string): Publication['status'] {
    if (publishedAt) {
        return 'Выложен';
    }
    if (status === 'uploading' || status === 'processing') {
        return 'Модерируется';
    }
    return 'Черновик';
}

function PublicationsStudioPage() {
    const { t } = useTranslation();
    const helmet = usePageTitle('Публикации');
    const { data, isLoading, isError } = useStudioPublications();
    const deleteMutation = useDeleteStudioPublication();

    const publications: Publication[] = useMemo(() => {
        const items = data?.data ?? [];
        return items.map((item) => ({
            id: item.id,
            title: item.title || 'Untitled',
            type: item.type,
            date: formatDate(item.createdAt),
            status: mapStatus(item.publishedAt, item.status),
        }));
    }, [data?.data]);

    const columns = useMemo<ColumnDef<Publication>[]>(
        () => [
            {
                accessorKey: 'title',
                header: t('studio.publications.columns.title'),
            },
            {
                accessorKey: 'type',
                header: t('studio.publications.columns.type'),
            },
            {
                accessorKey: 'date',
                header: t('studio.publications.columns.date'),
            },
            {
                accessorKey: 'status',
                header: t('studio.publications.columns.status'),
                cell: ({ getValue }) => {
                    const status = getValue() as Publication['status'];
                    return <StatusBadge status={status} />;
                },
            },
            {
                id: 'actions',
                header: t('studio.publications.columns.actions'),
                cell: ({ row }) => {
                    const id = row.original.id;
                    const isDeleting = deleteMutation.isPending && deleteMutation.variables === id;
                    return (
                        <SmallActionButton
                            type="button"
                            disabled={isDeleting}
                            onClick={() => {
                                const ok = window.confirm(t('studio.publications.confirmDelete', 'Удалить публикацию?'));
                                if (!ok) {
                                    return;
                                }
                                deleteMutation.mutate(id);
                            }}
                        >
                            {isDeleting ? t('common.deleting', 'Удаление...') : t('common.delete', 'Удалить')}
                        </SmallActionButton>
                    );
                },
            },
        ],
        [deleteMutation, t]
    );

    return (
        <>
            {helmet}
            <div className={styles.publicationPage}>
                <Table columns={columns} data={publications} />
                {!isLoading && !isError && publications.length === 0 && (
                    <p className={styles.empty}>{t('studio.publications.noContent')}</p>
                )}
                {isError && (
                    <p className={styles.empty}>
                        {t('common.error', 'Ошибка загрузки данных. Попробуйте обновить страницу.')}
                    </p>
                )}
            </div>
        </>
    );
}

export default PublicationsStudioPage;
