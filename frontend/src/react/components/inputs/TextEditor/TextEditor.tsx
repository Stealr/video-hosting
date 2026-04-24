import { useEditor, EditorContent } from '@tiptap/react';
import { Placeholder } from '@tiptap/extensions';
import { TextStyle } from '@tiptap/extension-text-style';
import { Underline } from '@tiptap/extension-underline';
import Image from '@tiptap/extension-image';
import StarterKit from '@tiptap/starter-kit';
import { Node } from '@tiptap/core';
import { useTranslation } from 'react-i18next';

import EditorMenuBar from './components/EditorMenuBar/EditorMenuBar';

import styles from './TextEditor.module.scss';

const CustomImage = Image.extend({
    renderHTML({ HTMLAttributes }) {
        return [
            'div',
            { class: 'article-image-container' },
            ['img', HTMLAttributes],
        ];
    },
});

const CustomVideo = Node.create({
    name: 'video',
    group: 'block',
    atom: true,

    addAttributes() {
        return {
            src: {
                default: null,
            },
        };
    },

    parseHTML() {
        return [
            {
                tag: 'div[data-type="video"]',
            },
        ];
    },

    renderHTML({ HTMLAttributes }) {
        return [
            'div',
            { class: 'article-video-container', 'data-type': 'video' },
            [
                'video',
                {
                    ...HTMLAttributes,
                    class: 'article-video',
                    controls: 'true',
                },
            ],
        ];
    },
});

function TextEditor() {
    const { t } = useTranslation();

    const extensions = [
        TextStyle,
        StarterKit,
        Underline,
        CustomImage.configure({
            inline: false,
            HTMLAttributes: {
                class: 'article-image',
            },
        }),
        CustomVideo,
        Placeholder.configure({
            placeholder: t('createArticle.descriptionPlaceholder'),
        }),
    ];

    const editor = useEditor({
        extensions: extensions,
        content: undefined,
        editorProps: {
            handleKeyDown: (view, event) => {
                if (event.key === 'Tab') {
                    event.preventDefault();
                    const { state, dispatch } = view;
                    dispatch(state.tr.insertText('\t'));
                    return true;
                }
                return false;
            },
        },
    });

    return (
        <div className={styles.textEditor}>
            <EditorMenuBar editor={editor} />
            <EditorContent editor={editor} />
        </div>
    );
}

export default TextEditor;
