import { Box, Typography, Button } from '@mui/material';
import { FiInbox, FiDollarSign, FiTrendingDown, FiFolder, FiCreditCard, FiCpu } from 'react-icons/fi';

const icons = {
  income: <FiDollarSign size={48} />,
  expense: <FiTrendingDown size={48} />,
  category: <FiFolder size={48} />,
  budget: <FiCreditCard size={48} />,
  ai: <FiCpu size={48} />,
};

export default function EmptyState({ type = 'default', title, message, actionText, onAction }) {
  const defaults = {
    default: { title: 'Nothing here yet', message: 'Get started by adding your first item.', icon: <FiInbox size={48} /> },
    income: { title: 'No income added', message: 'Start tracking your earnings by adding your first income source.', icon: icons.income },
    expense: { title: 'No expenses yet', message: 'Track your spending by adding your first expense.', icon: icons.expense },
    category: { title: 'No categories', message: 'Create categories to organize your expenses better.', icon: icons.category },
    budget: { title: 'No budgets set', message: 'Set monthly budgets to keep your spending on track.', icon: icons.budget },
    ai: { title: 'No AI reports', message: 'Generate AI-powered financial advice to optimize your finances.', icon: icons.ai },
  };

  const config = defaults[type] || defaults.default;

  return (
    <Box sx={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      py: 8, px: 3, textAlign: 'center',
    }}>
      <Box sx={{
        width: 96, height: 96, borderRadius: '50%',
        background: 'linear-gradient(135deg, #DBEAFE, #EFF6FF)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: '#2563EB', mb: 3, opacity: 0.8,
      }}>
        {config.icon}
      </Box>
      <Typography variant="h6" sx={{ fontWeight: 600, mb: 1, color: '#1E293B' }}>
        {title || config.title}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3, maxWidth: 360, mx: 'auto', lineHeight: 1.6 }}>
        {message || config.message}
      </Typography>
      {actionText && onAction && (
        <Button variant="contained" onClick={onAction} sx={{ borderRadius: 2, px: 4 }}>
          {actionText}
        </Button>
      )}
    </Box>
  );
}
