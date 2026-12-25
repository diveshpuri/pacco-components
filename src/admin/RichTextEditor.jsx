import React, { useEffect, useRef } from "react";

// A deliberately small rich-text editor: a contentEditable div plus a
// toolbar driven by document.execCommand. execCommand is a long-deprecated
// browser API with no fully supported replacement yet for this exact use
// case; it still works in current Chrome, Edge, Firefox and Safari, which
// is good enough for an internal admin tool, but keep an eye on browser
// support if this needs to last for years.
const BUTTONS = [
  { cmd: "bold", label: "B", title: "Bold" },
  { cmd: "italic", label: "I", title: "Italic" },
  { cmd: "formatBlock", arg: "H2", label: "H2", title: "Heading" },
  { cmd: "formatBlock", arg: "H3", label: "H3", title: "Subheading" },
  { cmd: "formatBlock", arg: "P", label: "¶", title: "Paragraph" },
  { cmd: "insertUnorderedList", label: "• List", title: "Bullet list" },
  { cmd: "insertOrderedList", label: "1. List", title: "Numbered list" },
];

export default function RichTextEditor({ value, onChange, onUploadImage }) {
  const ref = useRef(null);
  const fileRef = useRef(null);
  const lastValue = useRef(value);

  // Only push external value changes into the DOM (e.g. loading an
  // existing page); otherwise every keystroke would reset the cursor.
  useEffect(() => {
    if (ref.current && value !== lastValue.current && value !== ref.current.innerHTML) {
      ref.current.innerHTML = value || "";
    }
  }, [value]);

  const handleInput = () => {
    const html = ref.current.innerHTML;
    lastValue.current = html;
    onChange(html);
  };

  const exec = (cmd, arg) => {
    ref.current.focus();
    document.execCommand(cmd, false, arg);
    handleInput();
  };

  const addLink = () => {
    const url = window.prompt("Link URL (https://...)");
    if (!url) return;
    exec("createLink", url);
  };

  const triggerImagePick = () => fileRef.current?.click();

  const handleFile = async (e) => {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file || !onUploadImage) return;
    try {
      const url = await onUploadImage(file);
      exec("insertImage", url);
    } catch (err) {
      window.alert(err.message || "Image upload failed.");
    }
  };

  return (
    <div className="border rounded">
      <div className="flex flex-wrap gap-1 border-b bg-gray-50 p-2">
        {BUTTONS.map((b) => (
          <button
            key={b.label}
            type="button"
            title={b.title}
            onClick={() => exec(b.cmd, b.arg)}
            className="px-2 py-1 text-sm border rounded bg-white hover:bg-gray-100"
          >
            {b.label}
          </button>
        ))}
        <button
          type="button"
          title="Link"
          onClick={addLink}
          className="px-2 py-1 text-sm border rounded bg-white hover:bg-gray-100"
        >
          Link
        </button>
        {onUploadImage && (
          <button
            type="button"
            title="Insert image"
            onClick={triggerImagePick}
            className="px-2 py-1 text-sm border rounded bg-white hover:bg-gray-100"
          >
            Insert image
          </button>
        )}
        <input
          ref={fileRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif"
          className="hidden"
          onChange={handleFile}
        />
      </div>
      <div
        ref={ref}
        contentEditable
        suppressContentEditableWarning
        onInput={handleInput}
        onBlur={handleInput}
        className="min-h-[220px] p-4 prose max-w-none focus:outline-none"
      />
    </div>
  );
}
