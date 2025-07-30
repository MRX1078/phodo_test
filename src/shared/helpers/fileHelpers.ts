export const formatFileSize = (bytes: number) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};
// helpers/download.ts
export const handleDownload = (file: { url: string; name: string }) => {
  const link = document.createElement('a');
  link.href = file.url;
  link.download = file.name; // Указываем имя файла при скачивании
  link.target = '_blank'; // Открываем в новой вкладке

  // Добавляем в DOM и эмулируем клик
  document.body.appendChild(link);
  link.click();

  // Убираем ссылку из DOM
  setTimeout(() => {
    document.body.removeChild(link);
  }, 100);
};
