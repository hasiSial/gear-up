import dayjs from 'dayjs';

export const BASE_URL = 'https://d2sqm65ghqrxbu.cloudfront.net/';

export function truncateText(text: string, maxLength = 100) {
  if (!text) return '';
  if (text?.length <= maxLength) {
    return text;
  }
  return text.slice(0, maxLength) + '...';
}

export function getInitials(name: string) {
  if (!name) return '';
  const words = name.split(' ');
  if (words.length === 1) return words[0].charAt(0).toUpperCase();
  return words.map((word) => word.charAt(0).toUpperCase()).join('');
}

export function capitalizeFirstLetter(string: string) {
  if (!string) return '';
  return string.charAt(0).toUpperCase() + string.slice(1).toLowerCase();
}

export function capitalizeLastLetter(string: string) {
  if (!string) return '';
  return string.charAt(0).toLowerCase() + string.slice(1).toLowerCase();
}

export const getDateRangeFilter = (filter: string, customStart?: string, customEnd?: string) => {
  const today = dayjs();

  switch (filter) {
    case 'today':
      return {
        start: today.startOf('day').format('YYYY-MM-DD'),
        end: today.endOf('day').format('YYYY-MM-DD'),
      };

    case 'month':
      return {
        start: today.startOf('month').format('YYYY-MM-DD'),
        end: today.endOf('month').format('YYYY-MM-DD'),
      };

    case 'year':
      return {
        start: today.startOf('year').format('YYYY-MM-DD'),
        end: today.endOf('year').format('YYYY-MM-DD'),
      };

    case 'custom':
      return {
        start: customStart || '',
        end: customEnd || '',
      };

    default:
      return { start: '', end: '' };
  }
};

export const formatTo12Hour = (time: string) => {
  if (!time) return '';
  const [hour, minute] = time.split(':');
  const h = parseInt(hour);
  const ampm = h >= 12 ? 'PM' : 'AM';
  const formattedHour = h % 12 || 12;
  return `${formattedHour.toString().padStart(2, '0')}:${minute} ${ampm}`;
};

export const formatSeparate = (status: any) => {
  return status.replace(/([A-Z])/g, ' $1').trim();
};

export const downloadBase64CSV = (base64Data: string, filename: string) => {
  const decodedData = atob(base64Data);
  const blob = new Blob([decodedData], { type: 'text/csv;charset=utf-8;' });

  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);

  document.body.appendChild(link);
  link.click();

  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
};
