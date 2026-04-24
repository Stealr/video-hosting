import { useEditorState, type Editor } from '@tiptap/react';
import { useRef } from 'react';
import SelectTextStyle from '../SelectTextStyle/SelectTextStyle';
import EditorMenuButton from './EditorMenuButton';
import styles from './EditorMenuBar.module.scss';

import BoldIcon from '@assets/svg/textEditor/bold.svg?react';
import ItalicIcon from '@assets/svg/textEditor/italic.svg?react';
import UnderlineIcon from '@assets/svg/textEditor/underline.svg?react';
import BulletListIcon from '@assets/svg/textEditor/list_point.svg?react';
import OrderedListIcon from '@assets/svg/textEditor/list_numbers.svg?react';
import BlockquoteIcon from '@assets/svg/textEditor/quote.svg?react';
import H1Icon from '@assets/svg/textEditor/h1.svg?react';
import H2Icon from '@assets/svg/textEditor/h2.svg?react';
import TextIcon from '@assets/svg/textEditor/text.svg?react';
import ImageIcon from '@assets/svg/photo.svg?react';
import VideoIcon from '@assets/svg/sidebar/play.svg?react';

interface EditorMenuBarProps {
    editor: Editor;
}

const TEXT_OPTIONS = [
    { label: 'Заголовок', value: 'heading', icon: <H1Icon /> },
    { label: 'Подзаголовок', value: 'subheading', icon: <H2Icon /> },
    { label: 'Текст', value: 'text', icon: <TextIcon /> },
];

function EditorMenuBar({ editor }: EditorMenuBarProps) {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const videoInputRef = useRef<HTMLInputElement>(null);

    const editorState = useEditorState({
        editor,
        selector: (ctx) => {
            return {
                isBold: ctx.editor.isActive('bold') ?? false,
                canBold: ctx.editor.can().chain().toggleBold().run() ?? false,
                isItalic: ctx.editor.isActive('italic') ?? false,
                canItalic: ctx.editor.can().chain().toggleItalic().run() ?? false,
                isUnderline: ctx.editor.isActive('underline') ?? false,
                canUnderline: ctx.editor.can().chain().toggleUnderline().run() ?? false,
                isHeading1: ctx.editor.isActive('heading', { level: 1 }) ?? false,
                isHeading2: ctx.editor.isActive('heading', { level: 2 }) ?? false,
                isBulletList: ctx.editor.isActive('bulletList') ?? false,
                isOrderedList: ctx.editor.isActive('orderedList') ?? false,
                isBlockquote: ctx.editor.isActive('blockquote') ?? false,
            };
        },
    });

    const getCurrentTextStyle = () => {
        if (editorState.isHeading1) {
            return TEXT_OPTIONS[0];
        }
        if (editorState.isHeading2) {
            return TEXT_OPTIONS[1];
        }
        return TEXT_OPTIONS[2];
    };

    const handleTextStyleChange = (option: { label: string; value: string } | null) => {
        if (!option) return;

        switch (option.value) {
            case 'heading':
                editor.chain().focus().setHeading({ level: 1 }).run();
                break;
            case 'subheading':
                editor.chain().focus().setHeading({ level: 2 }).run();
                break;
            case 'text':
                editor.chain().focus().setParagraph().run();
                break;
        }
    };

    const handleAddImage = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        if (!file.type.startsWith('image/')) {
            alert('Пожалуйста, выберите изображение');
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            const result = e.target?.result;
            if (typeof result === 'string') {
                editor.chain().focus().setImage({ src: result }).run();
            }
        };
        reader.readAsDataURL(file);

        event.target.value = '';
    };

    const handleAddVideo = () => {
        videoInputRef.current?.click();
    };

    const handleVideoChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        if (!file.type.startsWith('video/')) {
            alert('Пожалуйста, выберите видео файл');
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            const result = e.target?.result;
            if (typeof result === 'string') {
                editor
                    .chain()
                    .focus()
                    .insertContent({
                        type: 'video',
                        attrs: {
                            src: result,
                        },
                    })
                    .run();
            }
        };
        reader.readAsDataURL(file);

        event.target.value = '';
    };

    return (
        <div className={styles.editorMenuBar}>
            <div className={styles.controlGroup}>
                <SelectTextStyle
                    options={TEXT_OPTIONS}
                    value={getCurrentTextStyle()}
                    onChange={handleTextStyleChange}
                />
            </div>

            <div className={styles.verDivLine} />

            <div className={styles.controlGroup}>
                <EditorMenuButton
                    onClick={() => editor.chain().focus().toggleBold().run()}
                    disabled={!editorState.canBold}
                    isActive={editorState.isBold}
                    icon={<BoldIcon />}
                />
                <EditorMenuButton
                    onClick={() => editor.chain().focus().toggleItalic().run()}
                    disabled={!editorState.canItalic}
                    isActive={editorState.isItalic}
                    icon={<ItalicIcon />}
                />
                <EditorMenuButton
                    onClick={() => editor.chain().focus().toggleUnderline().run()}
                    disabled={!editorState.canUnderline}
                    isActive={editorState.isUnderline}
                    icon={<UnderlineIcon />}
                />
            </div>

            <div className={styles.verDivLine} />

            <div className={styles.controlGroup}>
                <EditorMenuButton
                    onClick={() => editor.chain().focus().toggleBulletList().run()}
                    isActive={editorState.isBulletList}
                    icon={<BulletListIcon />}
                />
                <EditorMenuButton
                    onClick={() => editor.chain().focus().toggleOrderedList().run()}
                    isActive={editorState.isOrderedList}
                    icon={<OrderedListIcon />}
                />
                <EditorMenuButton
                    onClick={() => editor.chain().focus().toggleBlockquote().run()}
                    isActive={editorState.isBlockquote}
                    icon={<BlockquoteIcon />}
                />
            </div>

            <div className={styles.verDivLine} />

            <div className={styles.controlGroup}>
                <EditorMenuButton onClick={handleAddImage} icon={<ImageIcon />} />
                <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    style={{ display: 'none' }}
                />
                <EditorMenuButton onClick={handleAddVideo} icon={<VideoIcon />} />
                <input
                    ref={videoInputRef}
                    type="file"
                    accept="video/*"
                    onChange={handleVideoChange}
                    style={{ display: 'none' }}
                />
            </div>
        </div>
    );
}

export default EditorMenuBar;
