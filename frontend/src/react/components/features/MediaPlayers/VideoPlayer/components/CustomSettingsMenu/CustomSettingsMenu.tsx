import {
    Menu,
    Tooltip,
    useMediaStore,
    useVideoQualityOptions,
    usePlaybackRateOptions,
    useCaptionOptions,
    type MenuInstance,
} from '@vidstack/react';
import { SettingsIcon, ChevronRightIcon, CheckIcon } from '@vidstack/react/icons';
import './CustomSettingsMenu.scss';

import { useRef } from 'react';

export const CustomSettingsMenu = () => {
    const parentMenuRef = useRef<MenuInstance>(null);

    const { canSetQuality, canSetPlaybackRate } = useMediaStore();

    const qualityOptions = useVideoQualityOptions({ auto: true, sort: 'descending' }),
        currentQualityHeight = qualityOptions.selectedQuality?.height,
        qualityHint =
            qualityOptions.selectedValue !== 'auto' && currentQualityHeight
                ? `${currentQualityHeight}p`
                : `Авто ${currentQualityHeight ? ` (${currentQualityHeight}p)` : ''}`;

    const rateOptions = usePlaybackRateOptions(),
        rateHint = rateOptions.selectedValue === '1' ? 'Обычная' : rateOptions.selectedValue + 'x';

    const captionOptions = useCaptionOptions(),
        currentCaption = captionOptions.selectedTrack,
        captionHint = currentCaption
            ? currentCaption.label || currentCaption.language || 'Субтитры'
            : 'Выкл';

    return (
        <Menu.Root className="vds-menu" ref={parentMenuRef}>
            <Tooltip.Root>
                <Tooltip.Trigger asChild>
                    <Menu.Button className="vds-menu-button vds-button" aria-label="Settings">
                        <SettingsIcon className="vds-rotate-icon vds-icon" />
                    </Menu.Button>
                </Tooltip.Trigger>
                <Tooltip.Content className="vds-tooltip-content">Настройки</Tooltip.Content>
            </Tooltip.Root>

            <Menu.Content className="vds-menu-items" placement="top end" offset={10}>
                {canSetQuality && (
                    <Menu.Root>
                        <Menu.Button className="vds-menu-item">
                            <span className="vds-menu-item-label">Качество</span>
                            <div className="vds-menu-item-right">
                                <span className="vds-menu-item-hint">{qualityHint}</span>
                                <ChevronRightIcon className="vds-menu-item-arrow" />
                            </div>
                        </Menu.Button>

                        <Menu.Content className="vds-menu-items">
                            <Menu.RadioGroup value={qualityOptions.selectedValue}>
                                {qualityOptions.map(({ label, value, select }) => (
                                    <Menu.Radio
                                        value={value}
                                        onSelect={(event) => {
                                            select(event);
                                            parentMenuRef.current?.close();
                                        }}
                                        key={value}
                                        className="vds-menu-item"
                                    >
                                        {label === 'Auto' ? 'Авто' : label}
                                        {qualityOptions.selectedValue === value && (
                                            <CheckIcon className="vds-icon-check" />
                                        )}
                                    </Menu.Radio>
                                ))}
                            </Menu.RadioGroup>
                        </Menu.Content>
                    </Menu.Root>
                )}

                {captionOptions.length > 0 && (
                    <Menu.Root>
                        <Menu.Button className="vds-menu-item">
                            <span className="vds-menu-item-label">Субтитры</span>
                            <div className="vds-menu-item-right">
                                <span className="vds-menu-item-hint">{captionHint}</span>
                                <ChevronRightIcon className="vds-menu-item-arrow" />
                            </div>
                        </Menu.Button>

                        <Menu.Content className="vds-menu-items">
                            <Menu.RadioGroup value={captionOptions.selectedValue}>
                                {captionOptions.map(({ label, value, select }) => (
                                    <Menu.Radio
                                        value={value}
                                        onSelect={(event) => {
                                            select(event);
                                            parentMenuRef.current?.close();
                                        }}
                                        key={value}
                                        className="vds-menu-item"
                                    >
                                        {value === 'off' ? 'Выключены' : label}
                                        {captionOptions.selectedValue === value && (
                                            <CheckIcon className="vds-icon-check" />
                                        )}
                                    </Menu.Radio>
                                ))}
                            </Menu.RadioGroup>
                        </Menu.Content>
                    </Menu.Root>
                )}

                {canSetPlaybackRate && (
                    <Menu.Root>
                        <Menu.Button className="vds-menu-item">
                            <span>Скорость</span>
                            <div className="vds-menu-item-right">
                                <span className="vds-menu-item-hint">{rateHint}</span>
                                <ChevronRightIcon className="vds-menu-item-arrow" />
                            </div>
                        </Menu.Button>
                        <Menu.Content className="vds-menu-items">
                            <Menu.RadioGroup
                                value={rateOptions.selectedValue}
                                className="vds-radio-group"
                            >
                                {rateOptions.map(({ label, value, select }) => (
                                    <Menu.Radio
                                        value={value}
                                        onSelect={(event) => {
                                            select(event);
                                            parentMenuRef.current?.close();
                                        }}
                                        key={value}
                                        className="vds-menu-item"
                                    >
                                        {label === 'Normal' ? 'Обычная' : label}
                                        {rateOptions.selectedValue === value && (
                                            <CheckIcon className="vds-icon-check" />
                                        )}
                                    </Menu.Radio>
                                ))}
                            </Menu.RadioGroup>
                        </Menu.Content>
                    </Menu.Root>
                )}
            </Menu.Content>
        </Menu.Root>
    );
};
