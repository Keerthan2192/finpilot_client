import dayjs from 'dayjs';

export const formatCurrency = (amount) => {
  const num = parseFloat(amount) || 0;
  const formatter = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
  return formatter.format(num);
};

export const formatCurrencyFull = (amount) => {
  const num = parseFloat(amount) || 0;
  const formatter = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
  return formatter.format(num);
};

export const formatDate = (date) => dayjs(date).format('MMM D, YYYY');
export const formatMonth = (month) => dayjs(month + '-01').format('MMMM YYYY');
export const getCurrentMonth = () => dayjs().format('YYYY-MM');
export const getMonthsArray = (count = 12) => {
  const months = [];
  for (let i = count - 1; i >= 0; i--) {
    months.push(dayjs().subtract(i, 'month').format('YYYY-MM'));
  }
  return months;
};

export const calculateHealthScore = (income, expense) => {
  if (!income) return 50;
  const ratio = (income - expense) / income;
  return Math.min(100, Math.max(0, Math.round(ratio * 100 + 50)));
};

export const getStatusColor = (percent) => {
  if (percent >= 100) return 'error';
  if (percent >= 80) return 'warning';
  return 'success';
};
