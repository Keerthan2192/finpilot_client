import { Box, Typography, Button, Tooltip } from '@mui/material';
import { motion } from 'framer-motion';

export default function PageHeader({
  title, subtitle, action, actionText, actionIcon, onAction,
  secondaryAction, secondaryActionText, secondaryActionIcon, onSecondaryAction,
  secondaryDisabled, secondaryTooltip,
}) {
  return (
    <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'center' }, flexDirection: { xs: 'column', sm: 'row' }, gap: 1.5, mb: 3 }}>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 700, color: '#1E293B', fontSize: '1.25rem' }}>
            {title}
          </Typography>
          {subtitle && (
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.25, fontSize: '0.8125rem' }}>
              {subtitle}
            </Typography>
          )}
        </Box>
        <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
          {secondaryAction && (
            <Tooltip title={secondaryTooltip || ''} arrow disableHoverListener={!secondaryDisabled}>
              <span>
                <Button
                  variant="outlined"
                  startIcon={secondaryActionIcon}
                  onClick={onSecondaryAction}
                  disabled={secondaryDisabled}
                  sx={{ borderRadius: 2, px: 3, py: 1, whiteSpace: 'nowrap', fontSize: '0.8125rem' }}
                >
                  {secondaryActionText}
                </Button>
              </span>
            </Tooltip>
          )}
          {action && (
            <Button variant="contained" startIcon={actionIcon} onClick={onAction} sx={{ borderRadius: 2, px: 3, py: 1, whiteSpace: 'nowrap', fontSize: '0.8125rem' }}>
              {actionText}
            </Button>
          )}
        </Box>
      </Box>
    </motion.div>
  );
}
