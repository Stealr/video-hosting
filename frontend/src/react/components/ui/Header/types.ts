import { type MouseEvent, type ReactElement } from 'react';

export type CreatePopoverFn = (
    event: MouseEvent<HTMLElement | SVGSVGElement>,
    element: ReactElement
) => void;