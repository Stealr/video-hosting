import { Popover } from '@components/ui/Popups/Popover';
import { useState } from 'react';
import MenuOptionsContent from '@components/ui/Popups/Popover/popoverContent/MenuOptionsContent/MenuOptionsContent';
import type { MenuOption } from '@components/ui/Popups/Popover/popoverContent/MenuOptionsContent/MenuOptionsContent'; 
import ElipsisIcon from '@assets/svg/ellipsisVer.svg?react';
import './ellipsis_btn.scss';

function EllipsisBtn({options}: {options: MenuOption[]}) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <Popover
            trigger={
                <button className="elipsis-btn" >
                    <ElipsisIcon className="icon" />
                </button>
            }
            content={<MenuOptionsContent options={options} sizeOptionIcon='lg'/>}

            isOpen={isOpen}
            onOpenChange={setIsOpen}
            placement="bottom-end"
        />
    );
}

export default EllipsisBtn;
