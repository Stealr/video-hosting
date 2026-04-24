import {
    useFloating,
    useClick,
    useDismiss,
    useRole,
    useInteractions,
    FloatingPortal,
    offset,
    flip,
    shift,
    size,
    autoUpdate,
    type Placement,
} from '@floating-ui/react';
import { type ReactNode, type ReactElement, cloneElement, isValidElement } from 'react';
import { useLockScroll } from '../../../../hooks/useLockScroll';
import styles from './popup.module.scss';

export interface PopoverProps {
    /** Element that triggers the popover (must accept ref and onClick) */
    trigger: ReactElement;
    /** Content to display in the popover */
    content: ReactNode;
    /** Whether the popover is open (controlled) */
    isOpen: boolean;
    /** Callback when open state changes */
    onOpenChange: (open: boolean) => void;
    /** Placement of the popover relative to trigger */
    placement?: Placement;
    /** Disable click to open/close popover */
    disableClick?: boolean;
    /** Match popover width to trigger element width */
    matchReferenceWidth?: boolean;
}

/**
 * @example
 * ```tsx
 * const [isOpen, setIsOpen] = useState(false);
 * 
 * <Popover
 *   trigger={<button>Click me</button>}
 *   content={<div>Popover content</div>}
 *   isOpen={isOpen}
 *   onOpenChange={setIsOpen}
 *   placement="bottom-end"
 * />
 * ```
 */
export function Popover({
    trigger,
    content,
    isOpen,
    onOpenChange,
    placement = 'bottom-end',
    disableClick = false,
    matchReferenceWidth = false,
}: PopoverProps) {
    // useLockScroll(isOpen);

    const { refs, floatingStyles, context } = useFloating({
        open: isOpen,
        onOpenChange,
        placement,
        middleware: [
            offset(12),
            flip(),
            shift({ padding: 8 }),
            ...(matchReferenceWidth
                ? [
                      size({
                          apply({ rects, elements }) {
                              Object.assign(elements.floating.style, {
                                  width: `${rects.reference.width}px`,
                              });
                          },
                      }),
                  ]
                : []),
        ],
        whileElementsMounted: autoUpdate,
    });

    const click = useClick(context, { enabled: !disableClick });
    const dismiss = useDismiss(context);
    const role = useRole(context);

    const { getReferenceProps, getFloatingProps } = useInteractions([
        click,
        dismiss,
        role,
    ]);

    return (
        <>
            {isValidElement(trigger) &&
                cloneElement(trigger, getReferenceProps({ ref: refs.setReference }))}
            {isOpen && (
                <FloatingPortal>
                    <div
                        ref={refs.setFloating}
                        style={floatingStyles}
                        className={styles.portalPopover}
                        {...getFloatingProps()}
                    >
                        {content}
                    </div>
                </FloatingPortal>
            )}
        </>
    );
}
