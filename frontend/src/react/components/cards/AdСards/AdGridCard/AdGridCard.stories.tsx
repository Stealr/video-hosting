import type { Meta, StoryObj } from '@storybook/react-vite';
import AdGridCard from './AdGridCard';

const meta = {
    component: AdGridCard,
    tags: ['autodocs'],
    argTypes: {
        thumbnailSrc: { control: 'text' },
        adTitle: { control: 'text' },
        channelAvatarSrc: { control: 'text' },
        channelName: { control: 'text' },
    },
    decorators: [
        (Story, context) => {
            const maxWidth = context.parameters.maxWidth || '43.6rem';

            return (
                <div style={{ width: maxWidth }}>
                    <Story />
                </div>
            );
        },
    ],
} satisfies Meta<typeof AdGridCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        id: 'asdasd',
        thumbnailSrc: 'https://picsum.photos/1600/900?random',
        adTitle: 'Продвигайте свой бизнес с нашей новой платформой',
        channelAvatarSrc: 'https://picsum.photos/200/200?random',
        channelName: 'Креативное Агентство',
    },
};

export const LongTitle: Story = {
    args: {
        id: 'asdasd',
        thumbnailSrc: 'https://picsum.photos/1600/900?random',
        adTitle:
            'Это очень, ОЧЕНЬ длинный заголовок для рекламной карточки, который должен корректно переноситься на несколько строк.',
        channelAvatarSrc: 'https://picsum.photos/200/200?random',
        channelName: 'ООО "Рекламные Решения и Длинные Названия"',
    },
};

export const MinWidthCard: Story = {
    name: 'Узкая карточка (width: 29.8rem)',
    parameters: {
        maxWidth: '29.8rem',
    },
    args: {
        ...Default.args,
        adTitle: 'Короткий, но емкий заголовок',
        thumbnailSrc: 'https://picsum.photos/1600/900?random',
        channelAvatarSrc: 'https://picsum.photos/200/200?random',
    },
};
