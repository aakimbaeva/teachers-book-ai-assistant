
const downloadFile = (content: string, mimeType: string, filename: string) => {
  const blob = new Blob([content], { type: mimeType });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(link.href);
};

export const exportToJson = (data: any, filename: string) => {
  const jsonString = JSON.stringify(data, null, 2);
  downloadFile(jsonString, "application/json", filename);
};

export const exportToCsv = (data: Record<string, any>[], filename: string) => {
  if (data.length === 0) return;

  const headers = Object.keys(data[0]);
  const replacer = (key: string, value: any) => value === null ? '' : value;

  const csv = [
    headers.join(','),
    ...data.map(row => headers.map(fieldName => JSON.stringify(row[fieldName], replacer)).join(','))
  ].join('\r\n');

  downloadFile(csv, "text/csv;charset=utf-8;", filename);
};
