import { FileUpload, FileItem } from './file-upload.js';
export default {
  title: 'Components/File upload', render: (args) => FileUpload(args),
  argTypes: { state: { control: 'inline-radio', options: ['default', 'error', 'disabled'] } },
  args: { label: 'Attachments', helper: 'PDF, JPG, PNG, XLSX up to 10 MB each', state: 'default', error: '' },
  parameters: { docs: { description: { component: 'Drop files or click to browse. Each file shows as an item with progress, size, or an error with Retry. Wrong types and files over the limit are caught at once with a clear reason.' } } },
};
export const Default = {};
export const WithFiles = { name: 'With files', args: { files: [{ name: 'Rahman_invoice_Nov.pdf', bytes: 2097152, progress: 50, state: 'uploading' }, { name: 'Fabric_swatch_front.jpg', bytes: 842000, state: 'uploaded' }, { name: 'Packing_list.xlsx', bytes: 120000, state: 'error' }] } };
export const Error = { args: { state: 'error', error: 'Attach at least one invoice' } };
export const Disabled = { args: { state: 'disabled' } };
export const Item = { render: () => { const ul = document.createElement('ul'); ul.className = 'o-file-upload__list'; ul.style.width = '480px'; ['uploading', 'uploaded', 'error'].forEach((s) => ul.append(FileItem({ state: s }))); return ul; } };
