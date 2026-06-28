import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, TablePagination, TableSortLabel, Box } from '@mui/material';
import { useState } from 'react';

export default function GlassTable({ columns, rows, pagination, onSort, order, orderBy, actions }) {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const handleSort = (field) => {
    if (onSort) {
      const isAsc = orderBy === field && order === 'ASC';
      onSort(field, isAsc ? 'DESC' : 'ASC');
    }
  };

  const displayRows = pagination ? rows : rows.slice(page * rowsPerPage, (page + 1) * rowsPerPage);

  return (
    <TableContainer
      component={Paper}
      sx={{
        borderRadius: 2,
        boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
        border: '1px solid rgba(226,232,240,0.6)',
        overflow: 'hidden',
      }}
    >
      <Table size="small">
        <TableHead>
          <TableRow>
            {columns.map((col) => (
              <TableCell key={col.field} sx={{ fontWeight: 600, color: '#64748B', fontSize: '0.75rem', letterSpacing: '0.04em', whiteSpace: 'nowrap' }}>
                {col.sortable ? (
                  <TableSortLabel
                    active={orderBy === col.field}
                    direction={orderBy === col.field ? order.toLowerCase() : 'asc'}
                    onClick={() => handleSort(col.field)}
                  >
                    {col.label}
                  </TableSortLabel>
                ) : col.label}
              </TableCell>
            ))}
            {actions && <TableCell sx={{ width: 80 }}>Actions</TableCell>}
          </TableRow>
        </TableHead>
        <TableBody>
          {displayRows.length > 0 ? displayRows.map((row, idx) => (
            <TableRow key={row.id || idx} hover sx={{ '&:last-child td': { border: 0 } }}>
              {columns.map((col) => (
                <TableCell key={col.field}>
                  {col.render ? col.render(row[col.field], row) : row[col.field] ?? '-'}
                </TableCell>
              ))}
              {actions && (
                <TableCell>
                  <Box sx={{ display: 'flex', gap: 0.25 }}>{actions(row)}</Box>
                </TableCell>
              )}
            </TableRow>
          )) : (
            <TableRow>
              <TableCell colSpan={columns.length + (actions ? 1 : 0)} align="center" sx={{ py: 6, color: '#94A3B8', fontSize: '0.875rem' }}>
                No data found
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      {!pagination && rows.length > 10 && (
        <TablePagination
          component="div"
          count={rows.length}
          page={page}
          onPageChange={(e, p) => setPage(p)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(e) => { setRowsPerPage(parseInt(e.target.value, 10)); setPage(0); }}
          rowsPerPageOptions={[5, 10, 25, 50]}
          sx={{ borderTop: '1px solid #F1F5F9' }}
        />
      )}
    </TableContainer>
  );
}
