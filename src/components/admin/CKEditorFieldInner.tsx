"use client";

import React, { useMemo } from "react";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import {
  ClassicEditor,
  Bold,
  Italic,
  Underline,
  Strikethrough,
  Essentials,
  Paragraph,
  Heading,
  Link,
  List,
  BlockQuote,
  Table,
  TableToolbar,
  HorizontalLine,
  GeneralHtmlSupport,
  SourceEditing,
  Alignment,
  RemoveFormat,
  Image,
  ImageToolbar,
  ImageCaption,
  ImageStyle,
  ImageResize,
  LinkImage,
  AutoImage,
  ImageInsertViaUrl,
  type EditorConfig,
} from "ckeditor5";

import "ckeditor5/ckeditor5.css";

export interface CKEditorFieldProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  minHeight?: string;
  id?: string;
}

export default function CKEditorFieldInner({
  value,
  onChange,
  placeholder = "Write editorial content here...",
  minHeight = "200px",
  id,
}: CKEditorFieldProps) {
  const config: EditorConfig = useMemo(
    () => ({
      licenseKey: "GPL",
      placeholder,
      plugins: [
        Essentials,
        Paragraph,
        Heading,
        Bold,
        Italic,
        Underline,
        Strikethrough,
        Alignment,
        List,
        Link,
        BlockQuote,
        Table,
        TableToolbar,
        HorizontalLine,
        RemoveFormat,
        SourceEditing,
        GeneralHtmlSupport,
        Image,
        ImageToolbar,
        ImageCaption,
        ImageStyle,
        ImageResize,
        LinkImage,
        AutoImage,
        ImageInsertViaUrl,
      ],
      toolbar: {
        items: [
          "heading",
          "|",
          "bold",
          "italic",
          "underline",
          "strikethrough",
          "|",
          "alignment",
          "|",
          "bulletedList",
          "numberedList",
          "|",
          "link",
          "insertImage",
          "blockQuote",
          "insertTable",
          "horizontalLine",
          "|",
          "removeFormat",
          "sourceEditing",
          "|",
          "undo",
          "redo",
        ],
        shouldNotGroupWhenFull: true,
      },
      image: {
        toolbar: [
          "imageStyle:inline",
          "imageStyle:block",
          "imageStyle:side",
          "|",
          "toggleImageCaption",
          "imageTextAlternative",
          "|",
          "linkImage",
        ],
      },
      heading: {
        options: [
          { model: "paragraph", title: "Paragraph", class: "ck-heading_paragraph" },
          { model: "heading2", view: "h2", title: "Heading 2", class: "ck-heading_heading2" },
          { model: "heading3", view: "h3", title: "Heading 3", class: "ck-heading_heading3" },
          { model: "heading4", view: "h4", title: "Heading 4", class: "ck-heading_heading4" },
        ],
      },
      table: {
        contentToolbar: ["tableColumn", "tableRow", "mergeTableCells"],
      },
      htmlSupport: {
        allow: [
          {
            name: /.*/,
            attributes: true,
            classes: true,
            styles: true,
          },
        ],
      },
    }),
    [placeholder]
  );

  return (
    <div
      className="ckeditor-field-wrapper relative w-full overflow-hidden rounded-md border border-border bg-card transition-colors focus-within:border-bronze focus-within:ring-1 focus-within:ring-bronze"
      style={{ ["--editor-min-height" as string]: minHeight }}
    >
      <CKEditor
        id={id}
        editor={ClassicEditor}
        data={value || ""}
        config={config}
        onChange={(_, editor) => {
          const data = editor.getData();
          onChange(data);
        }}
      />
      <style jsx global>{`
        .ckeditor-field-wrapper .ck.ck-editor__top .ck-sticky-panel .ck-toolbar {
          background-color: var(--sand, #f6f3ee);
          border: none;
          border-bottom: 1px solid var(--border, #e5e0d8);
          border-radius: 0;
          padding: 0.35rem 0.5rem;
        }
        .ckeditor-field-wrapper .ck.ck-editor__main > .ck-editor__editable {
          background-color: var(--background, #fff);
          color: var(--ink, #1a1a1a);
          min-height: var(--editor-min-height, 200px);
          max-height: 480px;
          overflow-y: auto;
          font-family: inherit;
          font-size: 0.925rem;
          line-height: 1.65;
          padding: 1rem 1.25rem;
          border: none;
          box-shadow: none !important;
        }
        .ckeditor-field-wrapper .ck.ck-editor__editable:not(.ck-editor__nested-editable).ck-focused {
          border: none !important;
          box-shadow: none !important;
        }
        .ckeditor-field-wrapper .ck.ck-button {
          color: var(--ink, #3d3229);
        }
        .ckeditor-field-wrapper .ck.ck-button:hover:not(.ck-disabled) {
          background: rgba(0, 0, 0, 0.06);
        }
        .ckeditor-field-wrapper .ck.ck-button.ck-on {
          background: rgba(184, 132, 92, 0.18);
          color: #b8845c;
        }
      `}</style>
    </div>
  );
}
