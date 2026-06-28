import { useState, useEffect, useCallback } from "react";
import { Box, TextField, MenuItem, IconButton, Chip } from "@mui/material";
import {
  FiPlus,
  FiEdit2,
  FiTrash2,
  FiDollarSign,
  FiSearch,
} from "react-icons/fi";
import { motion } from "framer-motion";
import api from "../../services/api";
import {
  formatCurrency,
  formatDate,
  getCurrentMonth,
} from "../../utils/helpers";
import { useSnackbar } from "../../context/SnackbarContext";
import PageHeader from "../../components/common/PageHeader";
import StatCard from "../../components/common/StatCard";
import GlassCard from "../../components/common/GlassCard";
import GlassTable from "../../components/common/GlassTable";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import EmptyState from "../../components/common/EmptyState";
import IncomeForm from "./IncomeForm";
import { CardSkeleton } from "../../components/common/LoadingSkeleton";
import dayjs from "dayjs";

export default function Income() {
  const [data, setData] = useState([]);
  const [summary, setSummary] = useState(null);
  const [months, setMonths] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState(getCurrentMonth());
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [orderBy, setOrderBy] = useState("date");
  const [order, setOrder] = useState("DESC");
  const [formOpen, setFormOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const { showSnackbar } = useSnackbar();

  const fetchIncome = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get("/income", {
        params: {
          month: selectedMonth,
          search,
          sortBy: orderBy,
          sortOrder: order,
        },
      });
      setData(res.data.data);
      setSummary(res.data.summary);
      if (res.data.months) setMonths(res.data.months);
    } catch (err) {
      showSnackbar("Failed to load income", "error");
    } finally {
      setLoading(false);
    }
  }, [selectedMonth, search, orderBy, order]);

  useEffect(() => {
    fetchIncome();
  }, [fetchIncome]);

  const handleDelete = async () => {
    try {
      await api.delete(`/income/${deleteId}`);
      showSnackbar("Income deleted", "success");
      setDeleteId(null);
      fetchIncome();
    } catch {
      showSnackbar("Delete failed", "error");
    }
  };

  const columns = [
    { field: "source", label: "Source", sortable: true },
    {
      field: "amount",
      label: "Amount",
      sortable: true,
      render: (v) => (
        <Chip
          label={formatCurrency(v)}
          color="success"
          size="small"
          variant="outlined"
          sx={{ fontWeight: 600, borderRadius: 1.5 }}
        />
      ),
    },
    {
      field: "date",
      label: "Date",
      sortable: true,
      render: (v) => formatDate(v),
    },
    { field: "description", label: "Description", render: (v) => v || "-" },
  ];

  return (
    <Box sx={{ maxWidth: 1200, mx: "auto" }}>
      <PageHeader
        title="Income"
        subtitle="Manage your income sources"
        action
        actionText="Add Income"
        actionIcon={<FiPlus size={16} />}
        onAction={() => setFormOpen(true)}
      />

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr 1fr", md: "1fr 1fr 1fr 1fr" },
          gap: 2.5,
          mb: 3,
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
        >
          <StatCard
            icon={<FiDollarSign size={20} />}
            label="Total Income"
            value={summary?.total || 0}
            color="#10B981"
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <StatCard
            icon={<FiDollarSign size={20} />}
            label="Highest"
            value={summary?.highest || 0}
            color="#2563EB"
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          <StatCard
            icon={<FiDollarSign size={20} />}
            label="Average"
            value={summary?.average || 0}
            color="#8B5CF6"
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <StatCard
            icon={<FiDollarSign size={20} />}
            label="Transactions"
            value={summary?.count || 0}
            subtext="This month"
            color="#F59E0B"
            disableCurrency
          />
        </motion.div>
      </Box>

      <GlassCard sx={{ mb: 3 }}>
        <Box
          sx={{
            display: "flex",
            gap: 2,
            mb: 2.5,
            flexWrap: "wrap",
            alignItems: "center",
          }}
        >
          <TextField
            select
            label="Month"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            size="small"
            sx={{ minWidth: 160 }}
          >
            {months.map((m) => (
              <MenuItem key={m} value={m}>
                {dayjs(m + "-01").format("MMMM YYYY")}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            placeholder="Search income..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            size="small"
            sx={{ minWidth: 200 }}
            InputProps={{
              startAdornment: (
                <FiSearch
                  size={14}
                  style={{ marginRight: 8, color: "#94A3B8" }}
                />
              ),
            }}
          />
        </Box>
        {loading ? (
          <CardSkeleton count={3} />
        ) : data.length === 0 ? (
          <EmptyState
            type="income"
            actionText="Add Income"
            onAction={() => setFormOpen(true)}
          />
        ) : (
          <GlassTable
            columns={columns}
            rows={data}
            order={order}
            orderBy={orderBy}
            onSort={(field, dir) => {
              setOrderBy(field);
              setOrder(dir);
            }}
            actions={(row) => (
              <Box>
                <IconButton
                  size="small"
                  onClick={() => {
                    setEditItem(row);
                    setFormOpen(true);
                  }}
                  sx={{ color: "#2563EB" }}
                >
                  <FiEdit2 size={15} />
                </IconButton>
                <IconButton
                  size="small"
                  onClick={() => setDeleteId(row.id)}
                  sx={{ color: "#EF4444" }}
                >
                  <FiTrash2 size={15} />
                </IconButton>
              </Box>
            )}
          />
        )}
      </GlassCard>

      {formOpen && (
        <IncomeForm
          open={formOpen}
          onClose={(refetch) => {
            setFormOpen(false);
            setEditItem(null);
            if (refetch) fetchIncome();
          }}
          editItem={editItem}
        />
      )}
      <ConfirmDialog
        open={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        title="Delete Income"
        message="Are you sure you want to delete this income entry?"
      />
    </Box>
  );
}
