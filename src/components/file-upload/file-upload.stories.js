import { FileUpload, FileItem } from './file-upload.js';
export default {
  title: 'Components/Pickers/File upload', render: (args) => FileUpload(args),
  tags: ['!autodocs'],
  argTypes: {
    label: { description: 'Text above the drop zone.', table: { defaultValue: { summary: "'Attachments'" } } },
    helper: { description: 'Allowed types and size limit, shown in the drop zone.', table: { defaultValue: { summary: "'PDF, JPG, PNG, XLSX up to 10 MB each'" } } },
    accept: { description: 'Allowed file types, as extensions.', table: { defaultValue: { summary: "'.pdf,.jpg,.jpeg,.png,.xlsx'" } } },
    maxBytes: { description: 'Size limit per file, in bytes.', table: { defaultValue: { summary: '10485760 (10 MB)' } } },
    multiple: { description: 'Allow more than one file.', table: { defaultValue: { summary: 'true' } } },
    state: { description: 'Drop zone state.', control: 'inline-radio', options: ['default', 'error', 'disabled'], table: { type: { summary: "'default' | 'error' | 'disabled'" }, defaultValue: { summary: "'default'" } } },
    error: { description: 'Message shown in the drop zone when state is error.', table: { defaultValue: { summary: "''" } } },
    files: { description: 'Files to show in the list: { name, bytes, state, progress, error }.', control: 'object' },
    onFiles: { description: 'Called with the files people picked or dropped. Upload them here.', control: false, table: { type: { summary: '(files: File[]) => void' } } },
  },
  args: { label: 'Attachments', helper: 'PDF, JPG, PNG, XLSX up to 10 MB each', state: 'default', error: '' },
};
export const Default = {};
export const WithFiles = { name: 'With files', args: { files: [{ name: 'Rahman_invoice_Nov.pdf', bytes: 2097152, progress: 50, state: 'uploading' }, { name: 'Fabric_swatch_front.jpg', bytes: 842000, state: 'uploaded' }, { name: 'Packing_list.xlsx', bytes: 120000, state: 'error' }] } };
export const Error = { args: { state: 'error', error: 'Attach at least one invoice' } };
export const Disabled = { args: { state: 'disabled' } };
export const Item = { render: () => { const ul = document.createElement('ul'); ul.className = 'o-file-upload__list'; ul.style.width = '480px'; ['uploading', 'uploaded', 'error'].forEach((s) => ul.append(FileItem({ state: s }))); return ul; } };

/* ---------- Docs-page examples (hidden from the sidebar) ---------- */
const docOnly = { tags: ['!dev'], parameters: { controls: { disable: true } } };
const list = (...items) => { const ul = document.createElement('ul'); ul.className = 'o-file-upload__list'; ul.style.width = '100%'; ul.style.maxWidth = '480px'; ul.append(...items); return ul; };
export const Rejected = { ...docOnly, tags: ['!dev'], name: 'Rejected files', render: () => list(
  FileItem({ name: 'Setup_tool.exe', bytes: 5200000, state: 'error', retry: false, error: 'EXE files aren’t allowed' }),
  FileItem({ name: 'Factory_video.mp4', bytes: 48000000, state: 'error', retry: false, error: 'Larger than 10 MB' })) };
export const Single = { ...docOnly, tags: ['!dev'], name: 'Single file', render: () => FileUpload({ label: 'Signed PO', helper: 'One PDF up to 5 MB', accept: '.pdf', maxBytes: 5242880, multiple: false }) };
const fit = (el) => { el.style.width = '100%'; el.style.minWidth = '0'; return el; };
export const DoHelper = { ...docOnly, tags: ['!dev'], render: () => fit(FileUpload({ label: 'Attachments', helper: 'PDF or JPG, up to 10 MB each' })) };
export const DontHelper = { ...docOnly, tags: ['!dev'], render: () => fit(FileUpload({ label: 'Attachments', helper: '' })) };
export const DoSpecificError = { ...docOnly, tags: ['!dev'], render: () => list(FileItem({ name: 'Packing_list.xlsx', bytes: 120000, state: 'error', error: 'Upload failed. Check your connection and try again.' })) };
export const DontVagueError = { ...docOnly, tags: ['!dev'], render: () => list(FileItem({ name: 'Packing_list.xlsx', bytes: 120000, state: 'error', error: 'Error' })) };
