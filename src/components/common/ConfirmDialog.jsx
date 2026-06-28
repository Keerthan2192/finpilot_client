import { Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Button } from '@mui/material';

export default function ConfirmDialog({ open, onClose, onConfirm, title, message, confirmText = 'Delete', cancelText = 'Cancel', severity = 'error' }) {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: 3, p: 0.5 } }}>
      <DialogTitle sx={{ fontWeight: 700, fontSize: '1rem' }}>{title}</DialogTitle>
      <DialogContent sx={{ pb: 1 }}>
        <DialogContentText color="text.secondary" sx={{ fontSize: '0.875rem' }}>{message}</DialogContentText>
      </DialogContent>
      <DialogActions sx={{ px: 2, pb: 2, gap: 0.5 }}>
        <Button onClick={onClose} variant="outlined" color="inherit" size="small" sx={{ borderRadius: 2, px: 2.5 }}>{cancelText}</Button>
        <Button onClick={onConfirm} variant="contained" color={severity} size="small" sx={{ borderRadius: 2, px: 2.5 }} autoFocus>{confirmText}</Button>
      </DialogActions>
    </Dialog>
  );
}
