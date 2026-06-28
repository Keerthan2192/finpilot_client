import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  IconButton,
  Chip,
  Avatar,
  AppBar,
  Toolbar,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Card,
  CardContent,
  Rating,
  LinearProgress,
} from "@mui/material";
import {
  FiTrendingUp,
  FiPieChart,
  FiBarChart2,
  FiCpu,
  FiStar,
  FiCheck,
  FiArrowRight,
  FiMenu,
  FiX,
  FiGithub,
  FiLinkedin,
  FiTwitter,
  FiMail,
  FiChevronDown,
  FiDollarSign,
  FiTarget,
  FiShield,
  FiCreditCard,
  FiActivity,
  FiAward,
  FiUsers,
  FiZap,
} from "react-icons/fi";
import { motion, useInView } from "framer-motion";
import { useAuth } from "../../context/AuthContext";
import logo from "../../assets/fp.jpg";

const SectionWrapper = ({ children, id, sx = {} }) => (
  <Box id={id} sx={{ py: { xs: 10, md: 14 }, position: "relative", ...sx }}>
    {children}
  </Box>
);

const FadeIn = ({ children, delay = 0, direction = "up" }) => {
  const variants = {
    up: { y: 40 },
    down: { y: -40 },
    left: { x: -40 },
    right: { x: 40 },
  };
  return (
    <motion.div
      initial={{ opacity: 0, ...variants[direction] }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {children}
    </motion.div>
  );
};

const CountUp = ({ end, suffix = "", decimals = 0 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const startTime = Date.now();
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(eased * end);
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [isInView, end]);

  return (
    <span ref={ref}>
      {count.toFixed(decimals)}
      {suffix}
    </span>
  );
};

const GlowCard = ({ children, sx = {} }) => (
  <Box
    sx={{
      p: 3,
      borderRadius: 3,
      height: "100%",
      background: "rgba(255,255,255,0.75)",
      backdropFilter: "blur(16px)",
      border: "1px solid rgba(226,232,240,0.5)",
      boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
      transition: "all 0.3s ease",
      "&:hover": {
        boxShadow: "0 8px 30px rgba(37,99,235,0.08)",
        transform: "translateY(-2px)",
        borderColor: "rgba(37,99,235,0.2)",
      },
      ...sx,
    }}
  >
    {children}
  </Box>
);

const SectionHeading = ({ title, subtitle, align = "center" }) => (
  <Box sx={{ mb: { xs: 8, md: 10 }, textAlign: align }}>
    <Typography
      variant="h2"
      sx={{
        fontSize: { xs: "1.75rem", md: "2.5rem" },
        fontWeight: 800,
        color: "#0F172A",
        letterSpacing: "-0.02em",
        lineHeight: 1.2,
        mb: 2,
      }}
    >
      {title}
    </Typography>
    {subtitle && (
      <Typography
        sx={{
          fontSize: { xs: "1rem", md: "1.125rem" },
          color: "#64748B",
          maxWidth: 600,
          mx: align === "center" ? "auto" : 0,
          lineHeight: 1.7,
        }}
      >
        {subtitle}
      </Typography>
    )}
  </Box>
);

export default function Landing() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [faqExpanded, setFaqExpanded] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const faqs = [
    {
      q: "How does FinPilot AI work?",
      a: "FinPilot AI connects to your financial data, analyzes your spending patterns using AI, and provides personalized recommendations to help you save money, reduce expenses, and achieve your financial goals.",
    },
    {
      q: "Is my financial data secure?",
      a: "Absolutely. We use bank-grade encryption (256-bit), secure JWT authentication, and follow industry best practices. Your data is stored in secure databases and never shared with third parties.",
    },
    {
      q: "Can I track multiple income sources?",
      a: "Yes. You can add unlimited income sources including salary, freelance, investments, rental income, and any other revenue streams. Each source is tracked separately with detailed analytics.",
    },
    {
      q: "How does the AI Advisor work?",
      a: "Our AI analyzes your income, expenses, budgets, and savings patterns to generate personalized financial advice, including spending summaries, savings opportunities, budget suggestions, and investment recommendations.",
    },
    {
      q: "Is there a mobile app?",
      a: "FinPilot AI is fully responsive and works seamlessly on desktop, tablet, and mobile browsers. A native mobile app is coming soon.",
    },
    {
      q: "Can I export my financial reports?",
      a: "Yes. You can download reports as CSV files and print them directly from the dashboard. We support custom date ranges for all reports.",
    },
  ];

  const NavLinks = ({ onClick }) => (
    <>
      {["Features", "How It Works", "AI", "FAQ"].map((item) => (
        <Box
          key={item}
          component="a"
          href={`#${item.toLowerCase().replace(/\s/g, "-")}`}
          onClick={onClick}
          sx={{
            color: "#475569",
            fontWeight: 500,
            fontSize: "0.9rem",
            textDecoration: "none",
            cursor: "pointer",
            transition: "color 0.2s",
            "&:hover": { color: "#2563EB" },
          }}
        >
          {item}
        </Box>
      ))}
    </>
  );

  return (
    <Box sx={{ bgcolor: "#F8FAFC", overflow: "hidden", position: "relative" }}>
      {/* ─── NAVBAR ─── */}
      <AppBar
        elevation={0}
        position="fixed"
        sx={{
          background: scrolled ? "rgba(248,250,252,0.85)" : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled
            ? "1px solid rgba(226,232,240,0.5)"
            : "1px solid transparent",
          transition: "all 0.3s ease",
        }}
      >
        <Toolbar
          sx={{
            maxWidth: 1280,
            width: "100%",
            mx: "auto",
            px: { xs: 2, md: 4 },
            height: 72,
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          {/* Logo Section - Left */}
          <Box
            component="a"
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              cursor: "pointer",
              textDecoration: "none",
              flexShrink: 0,
            }}
          >
            <Box
              component="img"
              src={logo}
              alt="FinPilot AI"
              sx={{
                width: 36,
                height: 36,
                borderRadius: 1.5,
                objectFit: "cover",
              }}
            />
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
              <Typography
                sx={{
                  fontWeight: 800,
                  fontSize: "1.05rem",
                  color: "#0F172A",
                  lineHeight: 1,
                }}
              >
                FinPilot
              </Typography>
              <Typography
                sx={{
                  fontSize: "0.6rem",
                  color: "#2563EB",
                  fontWeight: 700,
                  letterSpacing: "0.03em",
                  bgcolor: "rgba(37,99,235,0.1)",
                  px: 0.75,
                  py: 0.35,
                  borderRadius: 0.5,
                  lineHeight: 1,
                  marginTop: "-2px", // Fine-tune vertical alignment
                }}
              >
                AI
              </Typography>
            </Box>
          </Box>

          {/* Navigation Links - Center */}
          <Box
            sx={{
              display: { xs: "none", md: "flex" },
              alignItems: "center",
              gap: 4,
              position: "absolute",
              left: "50%",
              transform: "translateX(-50%)",
            }}
          >
            <NavLinks />
          </Box>

          {/* Auth Buttons - Right */}
          <Box
            sx={{
              display: { xs: "none", md: "flex" },
              alignItems: "center",
              gap: 2,
              flexShrink: 0,
            }}
          >
            {user ? (
              <Button
                variant="contained"
                onClick={() => navigate("/dashboard")}
                sx={{ borderRadius: 2, px: 3.5, py: 1.2, fontSize: "0.85rem" }}
              >
                Dashboard <FiArrowRight style={{ marginLeft: 8 }} size={16} />
              </Button>
            ) : (
              <>
                <Button
                  variant="text"
                  onClick={() => navigate("/login")}
                  sx={{
                    color: "#475569",
                    fontWeight: 600,
                    fontSize: "0.85rem",
                    "&:hover": { color: "#2563EB" },
                  }}
                >
                  Sign In
                </Button>
                <Button
                  variant="contained"
                  onClick={() => navigate("/register")}
                  sx={{
                    borderRadius: 2,
                    px: 3.5,
                    py: 1.2,
                    fontSize: "0.85rem",
                  }}
                >
                  Get Started Free
                </Button>
              </>
            )}
          </Box>

          {/* Mobile Menu Button */}
          <IconButton
            sx={{ display: { md: "none" } }}
            onClick={() => setMobileMenu(!mobileMenu)}
          >
            {mobileMenu ? <FiX size={22} /> : <FiMenu size={22} />}
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Mobile Menu */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={
          mobileMenu
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: -20, pointerEvents: "none" }
        }
        transition={{ duration: 0.2 }}
        style={{ position: "fixed", top: 72, left: 0, right: 0, zIndex: 1100 }}
      >
        <Box
          sx={{
            bgcolor: "rgba(255,255,255,0.98)",
            backdropFilter: "blur(20px)",
            borderBottom: "1px solid #E2E8F0",
            p: 3,
            boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
          }}
        >
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <NavLinks onClick={() => setMobileMenu(false)} />
            <Box sx={{ display: "flex", gap: 1.5, mt: 1 }}>
              {user ? (
                <Button
                  variant="contained"
                  fullWidth
                  onClick={() => {
                    setMobileMenu(false);
                    navigate("/dashboard");
                  }}
                  sx={{ borderRadius: 2 }}
                >
                  Dashboard
                </Button>
              ) : (
                <>
                  <Button
                    variant="outlined"
                    fullWidth
                    onClick={() => {
                      setMobileMenu(false);
                      navigate("/login");
                    }}
                    sx={{ borderRadius: 2 }}
                  >
                    Sign In
                  </Button>
                  <Button
                    variant="contained"
                    fullWidth
                    onClick={() => {
                      setMobileMenu(false);
                      navigate("/register");
                    }}
                    sx={{ borderRadius: 2 }}
                  >
                    Get Started
                  </Button>
                </>
              )}
            </Box>
          </Box>
        </Box>
      </motion.div>

      {/* ─── HERO ─── */}
      <Box
        sx={{
          pt: { xs: 20, md: 18 },
          pb: { xs: 10, md: 16 },
          position: "relative",
          overflow: "hidden",
          minHeight: { md: "100vh" },
          display: "flex",
          alignItems: "center",
          background: "linear-gradient(180deg, #EFF6FF 0%, #F8FAFC 100%)",
        }}
      >
        {/* Background decoration */}
        <Box
          sx={{
            position: "absolute",
            top: "-20%",
            right: "-10%",
            width: "60%",
            height: "80%",
            background:
              "radial-gradient(circle, rgba(37,99,235,0.06) 0%, transparent 70%)",
            borderRadius: "50%",
            pointerEvents: "none",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            bottom: "-10%",
            left: "-5%",
            width: "40%",
            height: "50%",
            background:
              "radial-gradient(circle, rgba(96,165,250,0.06) 0%, transparent 70%)",
            borderRadius: "50%",
            pointerEvents: "none",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            top: "15%",
            left: "5%",
            width: 300,
            height: 300,
            border: "1px solid rgba(37,99,235,0.06)",
            borderRadius: "50%",
            pointerEvents: "none",
          }}
        />

        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
          <Grid container spacing={{ xs: 8, md: 6 }} alignItems="center">
            {/* Left */}
            <Grid item xs={12} md={6}>
              <FadeIn delay={0.1}>
                <Chip
                  label="🚀 AI-Powered Personal Finance"
                  sx={{
                    bgcolor: "rgba(37,99,235,0.08)",
                    color: "#2563EB",
                    fontWeight: 600,
                    borderRadius: 1.5,
                    fontSize: "0.8rem",
                    px: 1,
                    mb: 3,
                    height: 32,
                  }}
                />
                <Typography
                  variant="h1"
                  sx={{
                    fontSize: { xs: "2.5rem", md: "3.5rem", lg: "4rem" },
                    fontWeight: 800,
                    color: "#0F172A",
                    letterSpacing: "-0.03em",
                    lineHeight: 1.1,
                    mb: 3,
                  }}
                >
                  Take Control of Your{" "}
                  <Box
                    component="span"
                    sx={{
                      background: "linear-gradient(135deg, #2563EB, #60A5FA)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    Financial Future
                  </Box>
                </Typography>
                <Typography
                  sx={{
                    fontSize: { xs: "1rem", md: "1.125rem" },
                    color: "#64748B",
                    lineHeight: 1.7,
                    mb: 5,
                    maxWidth: 520,
                  }}
                >
                  Track expenses, manage budgets, and get AI-powered financial
                  advice — all in one beautiful dashboard. Your personal finance
                  copilot.
                </Typography>

                <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", mb: 6 }}>
                  <Button
                    variant="contained"
                    size="large"
                    onClick={() => navigate("/register")}
                    sx={{
                      px: 5,
                      py: 1.8,
                      fontSize: "1rem",
                      borderRadius: 2,
                      background: "linear-gradient(135deg, #2563EB, #3B82F6)",
                      boxShadow: "0 4px 20px rgba(37,99,235,0.3)",
                      "&:hover": {
                        boxShadow: "0 8px 30px rgba(37,99,235,0.4)",
                        transform: "translateY(-1px)",
                      },
                    }}
                  >
                    Get Started Free <FiArrowRight style={{ marginLeft: 8 }} />
                  </Button>
                  {!user && (
                    <Button
                      variant="outlined"
                      size="large"
                      onClick={() => navigate("/login")}
                      sx={{
                        px: 5,
                        py: 1.8,
                        fontSize: "1rem",
                        borderRadius: 2,
                        borderWidth: 2,
                        "&:hover": { borderWidth: 2 },
                      }}
                    >
                      Sign In
                    </Button>
                  )}
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    gap: { xs: 3, md: 5 },
                    flexWrap: "wrap",
                  }}
                >
                  {[
                    { value: "10K+", label: "Active Users" },
                    { value: "₹50Cr+", label: "Transactions" },
                    { value: "4.9", label: "Rating", suffix: "★" },
                  ].map((s) => (
                    <Box key={s.label}>
                      <Typography
                        sx={{
                          fontWeight: 800,
                          fontSize: "1.5rem",
                          color: "#0F172A",
                        }}
                      >
                        {s.value}
                        <Box component="span" sx={{ color: "#F59E0B" }}>
                          {s.suffix}
                        </Box>
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: "0.85rem",
                          color: "#94A3B8",
                          fontWeight: 500,
                        }}
                      >
                        {s.label}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </FadeIn>
            </Grid>

            {/* Right - Dashboard Mockup */}
            <Grid item xs={12} md={6}>
              <FadeIn delay={0.3} direction="right">
                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: { xs: "1fr", lg: "1fr 1fr" },
                    gap: 2.5,
                    alignItems: "start",
                    position: "relative",
                  }}
                >
                  <Box
                    sx={{
                      position: "absolute",
                      top: "5%",
                      left: "5%",
                      width: "90%",
                      height: "90%",
                      background:
                        "radial-gradient(circle, rgba(37,99,235,0.1) 0%, transparent 70%)",
                      borderRadius: "50%",
                      filter: "blur(40px)",
                      pointerEvents: "none",
                    }}
                  />

                  {/* Column 1: Main Dashboard Card */}
                  <Box>
                    <Box sx={{ position: "relative" }}>
                      <Box
                        sx={{
                          p: 3,
                          borderRadius: 3,
                          background: "rgba(255,255,255,0.9)",
                          backdropFilter: "blur(20px)",
                          border: "1px solid rgba(226,232,240,0.5)",
                          boxShadow: "0 20px 60px rgba(37,99,235,0.08)",
                        }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            mb: 3,
                          }}
                        >
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 1.5,
                            }}
                          >
                            <Box
                              sx={{
                                width: 32,
                                height: 32,
                                borderRadius: 1.5,
                                background:
                                  "linear-gradient(135deg, #2563EB, #60A5FA)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                color: "white",
                                fontWeight: 800,
                                fontSize: 14,
                              }}
                            >
                              F
                            </Box>
                            <Box>
                              <Typography
                                sx={{
                                  fontWeight: 700,
                                  fontSize: "0.85rem",
                                  color: "#0F172A",
                                }}
                              >
                                Dashboard
                              </Typography>
                              <Typography
                                sx={{ fontSize: "0.65rem", color: "#94A3B8" }}
                              >
                                Welcome back, User
                              </Typography>
                            </Box>
                          </Box>
                          <Chip
                            label="Live"
                            size="small"
                            sx={{
                              bgcolor: "#DCFCE7",
                              color: "#16A34A",
                              fontWeight: 700,
                              borderRadius: 1.5,
                              fontSize: "0.6rem",
                              height: 22,
                            }}
                          />
                        </Box>

                        <Grid container spacing={1.5} sx={{ mb: 3 }}>
                          {[
                            {
                              label: "Income",
                              value: "₹1,25,000",
                              color: "#10B981",
                              change: "+12%",
                            },
                            {
                              label: "Expenses",
                              value: "₹82,000",
                              color: "#EF4444",
                              change: "-5%",
                            },
                            {
                              label: "Savings",
                              value: "₹43,000",
                              color: "#2563EB",
                              change: "+18%",
                            },
                          ].map((s) => (
                            <Grid item xs={4} key={s.label}>
                              <Box
                                sx={{
                                  p: 1.5,
                                  borderRadius: 2,
                                  bgcolor: "#F8FAFC",
                                  border: "1px solid #F1F5F9",
                                }}
                              >
                                <Typography
                                  sx={{
                                    fontSize: "0.6rem",
                                    color: "#94A3B8",
                                    fontWeight: 500,
                                    mb: 0.5,
                                  }}
                                >
                                  {s.label}
                                </Typography>
                                <Typography
                                  sx={{
                                    fontWeight: 700,
                                    fontSize: "0.85rem",
                                    color: "#0F172A",
                                  }}
                                >
                                  {s.value}
                                </Typography>
                                <Typography
                                  sx={{
                                    fontSize: "0.6rem",
                                    color: s.color,
                                    fontWeight: 600,
                                  }}
                                >
                                  {s.change}
                                </Typography>
                              </Box>
                            </Grid>
                          ))}
                        </Grid>

                        <Box sx={{ mb: 3 }}>
                          <Typography
                            sx={{
                              fontSize: "0.7rem",
                              color: "#94A3B8",
                              fontWeight: 600,
                              mb: 1,
                            }}
                          >
                            Income vs Expenses
                          </Typography>
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "flex-end",
                              gap: 0.75,
                              height: 60,
                            }}
                          >
                            {[
                              45, 65, 40, 80, 55, 70, 60, 85, 50, 75, 65, 90,
                            ].map((h, i) => (
                              <Box
                                key={i}
                                sx={{
                                  flex: 1,
                                  display: "flex",
                                  flexDirection: "column",
                                  alignItems: "center",
                                  gap: 0.25,
                                }}
                              >
                                <Box
                                  sx={{
                                    width: "100%",
                                    height: `${h * 0.5}%`,
                                    borderRadius: "4px 4px 0 0",
                                    background:
                                      i % 2 === 0
                                        ? "linear-gradient(180deg, #2563EB, #60A5FA)"
                                        : "linear-gradient(180deg, #10B981, #34D399)",
                                    opacity: 0.7 + i / 20,
                                  }}
                                />
                              </Box>
                            ))}
                          </Box>
                        </Box>

                        <Box sx={{ mb: 2 }}>
                          <Typography
                            sx={{
                              fontSize: "0.7rem",
                              color: "#94A3B8",
                              fontWeight: 600,
                              mb: 1.5,
                            }}
                          >
                            Budget Overview
                          </Typography>
                          {[
                            {
                              label: "Food & Dining",
                              current: 68,
                              color: "#FF6B6B",
                            },
                            {
                              label: "Rent & Housing",
                              current: 45,
                              color: "#60A5FA",
                            },
                            {
                              label: "Transportation",
                              current: 30,
                              color: "#F59E0B",
                            },
                          ].map((b) => (
                            <Box key={b.label} sx={{ mb: 1 }}>
                              <Box
                                sx={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  mb: 0.25,
                                }}
                              >
                                <Typography
                                  sx={{
                                    fontSize: "0.65rem",
                                    color: "#64748B",
                                    fontWeight: 500,
                                  }}
                                >
                                  {b.label}
                                </Typography>
                                <Typography
                                  sx={{
                                    fontSize: "0.65rem",
                                    color: "#64748B",
                                    fontWeight: 600,
                                  }}
                                >
                                  {b.current}%
                                </Typography>
                              </Box>
                              <LinearProgress
                                variant="determinate"
                                value={b.current}
                                sx={{
                                  height: 4,
                                  borderRadius: 2,
                                  bgcolor: "#F1F5F9",
                                  "& .MuiLinearProgress-bar": {
                                    bgcolor: b.color,
                                    borderRadius: 2,
                                  },
                                }}
                              />
                            </Box>
                          ))}
                        </Box>

                        <Box
                          sx={{
                            p: 1.5,
                            borderRadius: 2,
                            background:
                              "linear-gradient(135deg, rgba(37,99,235,0.05), rgba(96,165,250,0.05))",
                            border: "1px solid rgba(37,99,235,0.1)",
                            display: "flex",
                            alignItems: "center",
                            gap: 1.5,
                          }}
                        >
                          <Box
                            sx={{
                              width: 32,
                              height: 32,
                              borderRadius: 1.5,
                              background:
                                "linear-gradient(135deg, #2563EB, #60A5FA)",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              color: "white",
                              flexShrink: 0,
                            }}
                          >
                            <FiCpu size={16} />
                          </Box>
                          <Box>
                            <Typography
                              sx={{
                                fontWeight: 600,
                                fontSize: "0.7rem",
                                color: "#2563EB",
                              }}
                            >
                              AI Insight
                            </Typography>
                            <Typography
                              sx={{ fontSize: "0.7rem", color: "#64748B" }}
                            >
                              You could save ₹8,500 this month by optimizing
                              dining expenses
                            </Typography>
                          </Box>
                        </Box>
                      </Box>

                      <Box
                        sx={{
                          position: "absolute",
                          top: "-4%",
                          right: "-6%",
                          p: 2,
                          borderRadius: 2.5,
                          background: "rgba(255,255,255,0.95)",
                          backdropFilter: "blur(16px)",
                          border: "1px solid rgba(226,232,240,0.5)",
                          boxShadow: "0 8px 24px rgba(0,0,0,0.06)",
                          display: { xs: "none", xl: "block" },
                        }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1.5,
                          }}
                        >
                          <Avatar
                            sx={{
                              width: 32,
                              height: 32,
                              bgcolor: "#DCFCE7",
                              color: "#16A34A",
                            }}
                          >
                            <FiTrendingUp size={16} />
                          </Avatar>
                          <Box>
                            <Typography
                              sx={{ fontSize: "0.6rem", color: "#94A3B8" }}
                            >
                              Monthly Savings
                            </Typography>
                            <Typography
                              sx={{
                                fontWeight: 700,
                                fontSize: "0.9rem",
                                color: "#16A34A",
                              }}
                            >
                              +₹43,000
                            </Typography>
                          </Box>
                        </Box>
                      </Box>

                      <Box
                        sx={{
                          position: "absolute",
                          bottom: "4%",
                          left: "-8%",
                          p: 2,
                          borderRadius: 2.5,
                          background: "rgba(255,255,255,0.95)",
                          backdropFilter: "blur(16px)",
                          border: "1px solid rgba(226,232,240,0.5)",
                          boxShadow: "0 8px 24px rgba(0,0,0,0.06)",
                          display: { xs: "none", xl: "block" },
                        }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1.5,
                          }}
                        >
                          <Avatar
                            sx={{
                              width: 32,
                              height: 32,
                              bgcolor: "#FFE4E6",
                              color: "#EF4444",
                            }}
                          >
                            <FiPieChart size={16} />
                          </Avatar>
                          <Box>
                            <Typography
                              sx={{ fontSize: "0.6rem", color: "#94A3B8" }}
                            >
                              Top Category
                            </Typography>
                            <Typography
                              sx={{
                                fontWeight: 700,
                                fontSize: "0.85rem",
                                color: "#0F172A",
                              }}
                            >
                              Food 32%
                            </Typography>
                          </Box>
                        </Box>
                      </Box>
                    </Box>
                  </Box>

                  {/* Column 2: Transactions + Insights + Stats */}
                  <Box
                    sx={{ display: "flex", flexDirection: "column", gap: 2 }}
                  >
                    {/* Recent Transactions and Spending Insights side by side */}
                    <Box
                      sx={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: 2,
                      }}
                    >
                      <Box
                        sx={{
                          p: 2.5,
                          borderRadius: 3,
                          background: "rgba(255,255,255,0.9)",
                          backdropFilter: "blur(20px)",
                          border: "1px solid rgba(226,232,240,0.5)",
                          boxShadow: "0 12px 40px rgba(37,99,235,0.06)",
                        }}
                      >
                        <Typography
                          sx={{
                            fontWeight: 700,
                            fontSize: "0.8rem",
                            color: "#0F172A",
                            mb: 2,
                          }}
                        >
                          Recent Transactions
                        </Typography>
                        {[
                          {
                            name: "Salary Deposit",
                            amount: "+₹85,000",
                            type: "credit",
                          },
                          {
                            name: "Rent Payment",
                            amount: "-₹25,000",
                            type: "debit",
                          },
                          {
                            name: "Grocery Store",
                            amount: "-₹4,200",
                            type: "debit",
                          },
                          {
                            name: "Freelance Income",
                            amount: "+₹15,000",
                            type: "credit",
                          },
                        ].map((tx, idx) => (
                          <Box
                            key={idx}
                            sx={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              py: 1,
                              borderBottom:
                                idx < 3 ? "1px solid #F1F5F9" : "none",
                            }}
                          >
                            <Typography
                              sx={{
                                fontSize: "0.72rem",
                                color: "#64748B",
                                fontWeight: 500,
                              }}
                            >
                              {tx.name}
                            </Typography>
                            <Typography
                              sx={{
                                fontSize: "0.75rem",
                                fontWeight: 700,
                                color:
                                  tx.type === "credit" ? "#10B981" : "#EF4444",
                              }}
                            >
                              {tx.amount}
                            </Typography>
                          </Box>
                        ))}
                      </Box>

                      {/* Spending Insights Card — right side next to Recent Transactions */}
                      <Box
                        sx={{
                          p: 2.5,
                          borderRadius: 3,
                          background: "#fefeff",
                          backdropFilter: "blur(20px)",
                          border: "1px solid rgba(37,99,235,0.12)",
                          boxShadow: "0 12px 40px rgba(37,99,235,0.06)",
                        }}
                      >
                        <Typography
                          sx={{
                            fontWeight: 700,
                            fontSize: "0.8rem",
                            color: "#0F172A",
                            mb: 2,
                          }}
                        >
                          Spending Insights
                        </Typography>
                        <Box
                          sx={{
                            display: "flex",
                            flexDirection: "column",
                            gap: 2,
                          }}
                        >
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 1.5,
                            }}
                          >
                            <Box
                              sx={{
                                width: 28,
                                height: 28,
                                borderRadius: 1,
                                bgcolor: "#FEF3C7",
                                color: "#F59E0B",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                flexShrink: 0,
                              }}
                            >
                              <FiTarget size={14} />
                            </Box>
                            <Box sx={{ flex: 1 }}>
                              <Typography
                                sx={{
                                  fontSize: "0.65rem",
                                  color: "#64748B",
                                  fontWeight: 500,
                                }}
                              >
                                Highest Spending
                              </Typography>
                              <Typography
                                sx={{
                                  fontSize: "0.8rem",
                                  fontWeight: 700,
                                  color: "#0F172A",
                                }}
                              >
                                Food & Dining
                              </Typography>
                            </Box>
                            <Typography
                              sx={{
                                fontSize: "0.8rem",
                                fontWeight: 700,
                                color: "#EF4444",
                              }}
                            >
                              ₹26,240
                            </Typography>
                          </Box>
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 1.5,
                            }}
                          >
                            <Box
                              sx={{
                                width: 28,
                                height: 28,
                                borderRadius: 1,
                                bgcolor: "#DCFCE7",
                                color: "#10B981",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                flexShrink: 0,
                              }}
                            >
                              <FiTrendingUp size={14} />
                            </Box>
                            <Box sx={{ flex: 1 }}>
                              <Typography
                                sx={{
                                  fontSize: "0.65rem",
                                  color: "#64748B",
                                  fontWeight: 500,
                                }}
                              >
                                Best Savings Month
                              </Typography>
                              <Typography
                                sx={{
                                  fontSize: "0.8rem",
                                  fontWeight: 700,
                                  color: "#0F172A",
                                }}
                              >
                                March 2026
                              </Typography>
                            </Box>
                            <Typography
                              sx={{
                                fontSize: "0.8rem",
                                fontWeight: 700,
                                color: "#10B981",
                              }}
                            >
                              ₹38,500
                            </Typography>
                          </Box>
                        </Box>
                      </Box>
                    </Box>

                    <Box
                      sx={{
                        p: 2.5,
                        borderRadius: 3,
                        background: "rgba(255,255,255,0.9)",
                        backdropFilter: "blur(20px)",
                        border: "1px solid rgba(226,232,240,0.5)",
                        boxShadow: "0 12px 40px rgba(37,99,235,0.06)",
                      }}
                    >
                      <Typography
                        sx={{
                          fontWeight: 700,
                          fontSize: "0.8rem",
                          color: "#0F172A",
                          mb: 2,
                        }}
                      >
                        Quick Stats
                      </Typography>
                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: "column",
                          gap: 1.5,
                        }}
                      >
                        <Box>
                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "space-between",
                              mb: 0.25,
                            }}
                          >
                            <Typography
                              sx={{
                                fontSize: "0.65rem",
                                color: "#64748B",
                                fontWeight: 500,
                              }}
                            >
                              Budget Used
                            </Typography>
                            <Typography
                              sx={{
                                fontSize: "0.65rem",
                                color: "#64748B",
                                fontWeight: 600,
                              }}
                            >
                              68%
                            </Typography>
                          </Box>
                          <LinearProgress
                            variant="determinate"
                            value={68}
                            sx={{
                              height: 4,
                              borderRadius: 2,
                              bgcolor: "#F1F5F9",
                              "& .MuiLinearProgress-bar": {
                                bgcolor: "#2563EB",
                                borderRadius: 2,
                              },
                            }}
                          />
                        </Box>
                        <Box>
                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "space-between",
                              mb: 0.25,
                            }}
                          >
                            <Typography
                              sx={{
                                fontSize: "0.65rem",
                                color: "#64748B",
                                fontWeight: 500,
                              }}
                            >
                              Savings Goal
                            </Typography>
                            <Typography
                              sx={{
                                fontSize: "0.65rem",
                                color: "#64748B",
                                fontWeight: 600,
                              }}
                            >
                              45%
                            </Typography>
                          </Box>
                          <LinearProgress
                            variant="determinate"
                            value={45}
                            sx={{
                              height: 4,
                              borderRadius: 2,
                              bgcolor: "#F1F5F9",
                              "& .MuiLinearProgress-bar": {
                                bgcolor: "#10B981",
                                borderRadius: 2,
                              },
                            }}
                          />
                        </Box>
                        <Box sx={{ textAlign: "center", mt: 0.5 }}>
                          <Typography
                            sx={{
                              fontSize: "1.5rem",
                              fontWeight: 800,
                              color: "#2563EB",
                            }}
                          >
                            85
                          </Typography>
                          <Typography
                            sx={{
                              fontSize: "0.65rem",
                              color: "#94A3B8",
                              fontWeight: 500,
                            }}
                          >
                            Financial Health Score
                          </Typography>
                        </Box>
                      </Box>
                    </Box>
                  </Box>
                </Box>
              </FadeIn>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ─── FEATURES ─── */}
      <SectionWrapper id="features" sx={{ bgcolor: "white" }}>
        <Container maxWidth="lg">
          <FadeIn>
            <SectionHeading
              title="Everything You Need to Manage Your Money"
              subtitle="Powerful tools to help you track, analyze, and grow your finances — all in one place."
            />
          </FadeIn>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr", // 1 column on mobile
                sm: "1fr 1fr", // 2 columns on tablets
                md: "1fr 1fr", // 2 columns on medium screens
                lg: "1fr 1fr 1fr", // 3 columns on large screens
                xl: "1fr 1fr 1fr", // 3 columns on extra large screens
              },
              gap: 3,
            }}
          >
            {[
              {
                icon: <FiDollarSign size={24} />,
                color: "#10B981",
                bg: "#DCFCE7",
                title: "Income Tracking",
                desc: "Track all income sources with detailed analytics, monthly comparisons, and smart categorization.",
              },
              {
                icon: <FiPieChart size={24} />,
                color: "#EF4444",
                bg: "#FEE2E2",
                title: "Expense Management",
                desc: "Categorize and visualize every expense with beautiful charts and real-time insights.",
              },
              {
                icon: <FiTarget size={24} />,
                color: "#F59E0B",
                bg: "#FEF3C7",
                title: "Budget Planning",
                desc: "Set monthly budgets per category, track progress, and get alerts when you're overspending.",
              },
              {
                icon: <FiCpu size={24} />,
                color: "#8B5CF6",
                bg: "#EDE9FE",
                title: "AI Financial Advisor",
                desc: "Get personalized financial advice, spending analysis, and actionable recommendations powered by AI.",
              },
              {
                icon: <FiBarChart2 size={24} />,
                color: "#2563EB",
                bg: "#DBEAFE",
                title: "Advanced Analytics",
                desc: "Deep insights into spending patterns, savings trends, and financial health metrics.",
              },
              {
                icon: <FiShield size={24} />,
                color: "#06B6D4",
                bg: "#CFFAFE",
                title: "Bank-Grade Security",
                desc: "Your data is protected with enterprise-grade encryption and secure authentication.",
              },
            ].map((feat, idx) => (
              <FadeIn key={idx} delay={idx * 0.05}>
                <GlowCard>
                  <Box
                    sx={{
                      width: 52,
                      height: 52,
                      borderRadius: 2,
                      mb: 2.5,
                      bgcolor: feat.bg,
                      color: feat.color,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {feat.icon}
                  </Box>
                  <Typography
                    sx={{
                      fontWeight: 700,
                      fontSize: "1.1rem",
                      color: "#0F172A",
                      mb: 1,
                    }}
                  >
                    {feat.title}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "0.9rem",
                      color: "#64748B",
                      lineHeight: 1.7,
                    }}
                  >
                    {feat.desc}
                  </Typography>
                </GlowCard>
              </FadeIn>
            ))}
          </Box>
        </Container>
      </SectionWrapper>

      {/* ─── HOW IT WORKS ─── */}
      <SectionWrapper id="how-it-works">
        <Container maxWidth="lg">
          <FadeIn>
            <SectionHeading
              title="Get Started in 4 Simple Steps"
              subtitle="From signup to financial mastery — faster than you think."
            />
          </FadeIn>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "repeat(4, 1fr)" },
              gap: { xs: 6, md: 4 },
              position: "relative",
            }}
          >
            {/* Connecting line (desktop) */}
            <Box
              sx={{
                display: { xs: "none", md: "block" },
                position: "absolute",
                top: 56,
                left: "12.5%",
                right: "12.5%",
                height: 2,
                bgcolor: "#E2E8F0",
                "&::before": {
                  content: '""',
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  background:
                    "linear-gradient(90deg, #2563EB, #60A5FA, transparent)",
                  opacity: 0.3,
                },
              }}
            />

            {[
              {
                step: "01",
                icon: <FiUsers size={28} />,
                title: "Create Account",
                desc: "Sign up free in under 30 seconds. No credit card required.",
              },
              {
                step: "02",
                icon: <FiDollarSign size={28} />,
                title: "Add Transactions",
                desc: "Log your income and expenses with our intuitive interface.",
              },
              {
                step: "03",
                icon: <FiCpu size={28} />,
                title: "AI Analysis",
                desc: "Our AI analyzes your spending patterns and provides insights.",
              },
              {
                step: "04",
                icon: <FiAward size={28} />,
                title: "Save & Grow",
                desc: "Track progress, optimize spending, and achieve your financial goals.",
              },
            ].map((item, idx) => (
              <FadeIn key={idx} delay={idx * 0.1}>
                <Box sx={{ textAlign: "center", position: "relative" }}>
                  <Box
                    sx={{
                      width: 64,
                      height: 64,
                      borderRadius: "50%",
                      mx: "auto",
                      mb: 3,
                      background: "linear-gradient(135deg, #2563EB, #60A5FA)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "white",
                      position: "relative",
                      zIndex: 1,
                      boxShadow: "0 4px 16px rgba(37,99,235,0.25)",
                    }}
                  >
                    {item.icon}
                  </Box>
                  <Box
                    sx={{
                      width: 32,
                      height: 32,
                      borderRadius: "50%",
                      mx: "auto",
                      mb: 1.5,
                      bgcolor: "#DBEAFE",
                      color: "#2563EB",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 800,
                      fontSize: "0.75rem",
                    }}
                  >
                    {item.step}
                  </Box>
                  <Typography
                    sx={{
                      fontWeight: 700,
                      fontSize: "1rem",
                      color: "#0F172A",
                      mb: 0.75,
                    }}
                  >
                    {item.title}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "0.85rem",
                      color: "#64748B",
                      lineHeight: 1.6,
                      maxWidth: 260,
                      mx: "auto",
                    }}
                  >
                    {item.desc}
                  </Typography>
                </Box>
              </FadeIn>
            ))}
          </Box>

          <Box sx={{ textAlign: "center", mt: 8 }}>
            <FadeIn>
              <Button
                variant="contained"
                size="large"
                onClick={() => navigate("/register")}
                sx={{ px: 5, py: 1.8, fontSize: "1rem", borderRadius: 2 }}
              >
                Start Your Journey <FiArrowRight style={{ marginLeft: 8 }} />
              </Button>
            </FadeIn>
          </Box>
        </Container>
      </SectionWrapper>

      {/* ─── AI SECTION ─── */}
      <SectionWrapper
        id="ai"
        sx={{
          background: "linear-gradient(180deg, #0F172A 0%, #1E293B 100%)",
          color: "white",
        }}
      >
        <Container maxWidth="lg">
          <FadeIn>
            <Box sx={{ textAlign: "center", mb: { xs: 8, md: 10 } }}>
              <Chip
                label="AI-POWERED INSIGHTS"
                sx={{
                  bgcolor: "rgba(37,99,235,0.2)",
                  color: "#60A5FA",
                  fontWeight: 700,
                  borderRadius: 1.5,
                  fontSize: "0.75rem",
                  mb: 3,
                  height: 28,
                }}
              />
              <Typography
                variant="h2"
                sx={{
                  fontSize: { xs: "1.75rem", md: "2.5rem" },
                  fontWeight: 800,
                  mb: 2,
                  letterSpacing: "-0.02em",
                }}
              >
                Your Personal AI Financial Advisor
              </Typography>
              <Typography
                sx={{
                  fontSize: { xs: "1rem", md: "1.125rem" },
                  color: "#94A3B8",
                  maxWidth: 600,
                  mx: "auto",
                  lineHeight: 1.7,
                }}
              >
                Get intelligent recommendations, spending analysis, and
                personalized advice — all powered by advanced AI.
              </Typography>
            </Box>
          </FadeIn>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1fr 1.4fr" },
              gap: 4,
              alignItems: "stretch",
            }}
          >
            <Box>
              <FadeIn direction="left">
                <Box
                  sx={{
                    p: 3,
                    borderRadius: 3,
                    height: "100%",
                    background: "rgba(255,255,255,0.05)",
                    backdropFilter: "blur(16px)",
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  <Box
                    sx={{
                      width: 64,
                      height: 64,
                      borderRadius: 2,
                      mb: 3,
                      background: "linear-gradient(135deg, #2563EB, #60A5FA)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: "0 4px 16px rgba(37,99,235,0.3)",
                    }}
                  >
                    <FiCpu size={28} color="white" />
                  </Box>
                  <Typography
                    sx={{ fontWeight: 700, fontSize: "1.25rem", mb: 2 }}
                  >
                    AI Features
                  </Typography>
                  {[
                    {
                      icon: <FiBarChart2 size={18} />,
                      title: "Spending Analysis",
                      desc: "Understand where your money goes",
                    },
                    {
                      icon: <FiTarget size={18} />,
                      title: "Savings Opportunities",
                      desc: "Discover hidden ways to save",
                    },
                    {
                      icon: <FiActivity size={18} />,
                      title: "Financial Health Score",
                      desc: "Track your financial wellness",
                    },
                    {
                      icon: <FiZap size={18} />,
                      title: "Smart Recommendations",
                      desc: "Personalized action plan",
                    },
                  ].map((f, idx) => (
                    <Box
                      key={idx}
                      sx={{
                        display: "flex",
                        gap: 2,
                        mb: 2.5,
                        "&:last-child": { mb: 0 },
                      }}
                    >
                      <Box
                        sx={{
                          width: 40,
                          height: 40,
                          borderRadius: 1.5,
                          background: "rgba(37,99,235,0.15)",
                          color: "#60A5FA",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        {f.icon}
                      </Box>
                      <Box>
                        <Typography
                          sx={{ fontWeight: 600, fontSize: "0.9rem", mb: 0.25 }}
                        >
                          {f.title}
                        </Typography>
                        <Typography
                          sx={{ fontSize: "0.8rem", color: "#94A3B8" }}
                        >
                          {f.desc}
                        </Typography>
                      </Box>
                    </Box>
                  ))}
                </Box>
              </FadeIn>
            </Box>

            <Box>
              <FadeIn direction="right">
                <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  {/* Score + Advice row */}
                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                      gap: 2,
                    }}
                  >
                    <Box
                      sx={{
                        p: 3,
                        borderRadius: 3,
                        background: "rgba(255,255,255,0.05)",
                        backdropFilter: "blur(16px)",
                        border: "1px solid rgba(255,255,255,0.08)",
                        textAlign: "center",
                      }}
                    >
                      <Typography
                        sx={{
                          fontSize: "0.75rem",
                          color: "#94A3B8",
                          fontWeight: 600,
                          mb: 1,
                        }}
                      >
                        Financial Health Score
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: "3rem",
                          fontWeight: 800,
                          color: "#10B981",
                        }}
                      >
                        85
                      </Typography>
                      <Typography sx={{ fontSize: "0.8rem", color: "#64748B" }}>
                        Excellent
                      </Typography>
                    </Box>
                    <Box
                      sx={{
                        p: 3,
                        borderRadius: 3,
                        background: "rgba(255,255,255,0.05)",
                        backdropFilter: "blur(16px)",
                        border: "1px solid rgba(255,255,255,0.08)",
                      }}
                    >
                      <Typography
                        sx={{
                          fontSize: "0.75rem",
                          color: "#94A3B8",
                          fontWeight: 600,
                          mb: 1.5,
                        }}
                      >
                        Quick Recommendation
                      </Typography>
                      <Box sx={{ display: "flex", gap: 1.5, mb: 1.5 }}>
                        <Box
                          sx={{
                            width: 32,
                            height: 32,
                            borderRadius: 1.5,
                            bgcolor: "rgba(16,185,129,0.15)",
                            color: "#10B981",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                          }}
                        >
                          <FiTrendingUp size={16} />
                        </Box>
                        <Typography
                          sx={{
                            fontSize: "0.85rem",
                            color: "#CBD5E1",
                            lineHeight: 1.6,
                          }}
                        >
                          Reduce dining expenses by 20% to save ₹4,200 this
                          month
                        </Typography>
                      </Box>
                      <Box sx={{ display: "flex", gap: 1.5 }}>
                        <Box
                          sx={{
                            width: 32,
                            height: 32,
                            borderRadius: 1.5,
                            bgcolor: "rgba(96,165,250,0.15)",
                            color: "#60A5FA",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                          }}
                        >
                          <FiTarget size={16} />
                        </Box>
                        <Typography
                          sx={{
                            fontSize: "0.85rem",
                            color: "#CBD5E1",
                            lineHeight: 1.6,
                          }}
                        >
                          Set aside 20% of your income for investments each
                          month
                        </Typography>
                      </Box>
                    </Box>
                  </Box>

                  {/* Categories */}
                  <Box
                    sx={{
                      p: 3,
                      borderRadius: 3,
                      background: "rgba(255,255,255,0.05)",
                      backdropFilter: "blur(16px)",
                      border: "1px solid rgba(255,255,255,0.08)",
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: "0.75rem",
                        color: "#94A3B8",
                        fontWeight: 600,
                        mb: 2,
                      }}
                    >
                      Spending Categories
                    </Typography>
                    <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
                      {[
                        { label: "Food", pct: 32, color: "#FF6B6B" },
                        { label: "Rent", pct: 28, color: "#2563EB" },
                        { label: "Transport", pct: 15, color: "#F59E0B" },
                        { label: "Shopping", pct: 12, color: "#8B5CF6" },
                        { label: "Other", pct: 13, color: "#94A3B8" },
                      ].map((c) => (
                        <Box key={c.label} sx={{ textAlign: "center" }}>
                          <Box
                            sx={{
                              width: 56,
                              height: 56,
                              borderRadius: "50%",
                              mb: 0.75,
                              mx: "auto",
                              background: `conic-gradient(${c.color} ${c.pct * 3.6}deg, rgba(255,255,255,0.05) 0deg)`,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              border: "2px solid rgba(255,255,255,0.1)",
                            }}
                          >
                            <Typography
                              sx={{
                                fontWeight: 700,
                                fontSize: "0.75rem",
                                color: "white",
                              }}
                            >
                              {c.pct}%
                            </Typography>
                          </Box>
                          <Typography
                            sx={{
                              fontSize: "0.7rem",
                              color: "#94A3B8",
                              fontWeight: 500,
                            }}
                          >
                            {c.label}
                          </Typography>
                        </Box>
                      ))}
                    </Box>
                  </Box>
                </Box>
              </FadeIn>
            </Box>
          </Box>
        </Container>
      </SectionWrapper>

      {/* ─── STATISTICS ─── */}
      <SectionWrapper
        sx={{
          bgcolor: "white",
          borderTop: "1px solid #E2E8F0",
          borderBottom: "1px solid #E2E8F0",
          textAlign: "center",
        }}
      >
        <Container maxWidth="lg" sx={{ textAlign: "center" }}>
          <Grid
            container
            spacing={4}
            sx={{ justifyContent: "center", textAlign: "center" }}
          >
            {[
              {
                icon: <FiUsers size={28} />,
                end: 10,
                suffix: "K+",
                label: "Active Users",
                color: "#2563EB",
              },
              {
                icon: <FiDollarSign size={28} />,
                end: 50,
                suffix: "Cr+",
                label: "Transactions Managed",
                color: "#10B981",
              },
              {
                icon: <FiAward size={28} />,
                end: 500,
                suffix: "K+",
                label: "Transactions Tracked",
                color: "#8B5CF6",
              },
              {
                icon: <FiShield size={28} />,
                end: 99.9,
                suffix: "%",
                label: "Uptime & Reliability",
                color: "#F59E0B",
                decimals: 1,
              },
            ].map((stat, idx) => (
              <Grid item xs={6} md={3} key={idx}>
                <FadeIn delay={idx * 0.1}>
                  <Box sx={{ textAlign: "center" }}>
                    <Box
                      sx={{
                        width: 56,
                        height: 56,
                        borderRadius: 2,
                        mx: "auto",
                        mb: 2,
                        bgcolor: `${stat.color}10`,
                        color: stat.color,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {stat.icon}
                    </Box>
                    <Typography
                      sx={{
                        fontWeight: 800,
                        fontSize: "2rem",
                        color: "#0F172A",
                        mb: 0.5,
                      }}
                    >
                      <CountUp
                        end={stat.end}
                        suffix={stat.suffix}
                        decimals={stat.decimals || 0}
                      />
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: "0.9rem",
                        color: "#64748B",
                        fontWeight: 500,
                      }}
                    >
                      {stat.label}
                    </Typography>
                  </Box>
                </FadeIn>
              </Grid>
            ))}
          </Grid>
        </Container>
      </SectionWrapper>

      {/* ─── TESTIMONIALS ─── */}
      <SectionWrapper sx={{ bgcolor: "white" }}>
        <Container maxWidth="lg">
          <FadeIn>
            <SectionHeading
              title="Loved by Thousands of Users"
              subtitle="Here's what our users say about FinPilot AI."
            />
          </FadeIn>

          <Grid container spacing={3}>
            {[
              {
                name: "Rahul Sharma",
                role: "Software Engineer, Bangalore",
                rating: 5,
                review:
                  "FinPilot AI completely transformed how I manage my finances. The AI insights are incredibly accurate and have helped me save over ₹50,000 in just 3 months.",
                avatar: null,
              },
              {
                name: "Priya Patel",
                role: "Product Manager, Mumbai",
                rating: 5,
                review:
                  "Finally, a finance app that actually understands my spending habits. The budget tracking features are amazing, and the dashboard is beautiful.",
                avatar: null,
              },
              {
                name: "Amit Verma",
                role: "Business Owner, Delhi",
                rating: 4,
                review:
                  "Managing multiple income streams used to be a nightmare. FinPilot AI makes it effortless. The investment suggestions are particularly helpful.",
                avatar: null,
              },
            ].map((t, idx) => (
              <Grid item xs={12} sm={6} md={4} key={idx}>
                <FadeIn delay={idx * 0.1}>
                  <GlowCard>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 2,
                        mb: 2,
                      }}
                    >
                      <Avatar
                        sx={{
                          width: 44,
                          height: 44,
                          background: `linear-gradient(135deg, ${["#2563EB", "#10B981", "#8B5CF6"][idx]}, ${["#60A5FA", "#34D399", "#A78BFA"][idx]})`,
                          fontWeight: 700,
                          fontSize: "1rem",
                        }}
                      >
                        {t.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </Avatar>
                      <Box>
                        <Typography
                          sx={{
                            fontWeight: 600,
                            fontSize: "0.9rem",
                            color: "#0F172A",
                          }}
                        >
                          {t.name}
                        </Typography>
                        <Typography
                          sx={{ fontSize: "0.75rem", color: "#94A3B8" }}
                        >
                          {t.role}
                        </Typography>
                      </Box>
                    </Box>
                    <Rating
                      value={t.rating}
                      readOnly
                      size="small"
                      sx={{ mb: 1.5, color: "#F59E0B" }}
                    />
                    <Typography
                      sx={{
                        fontSize: "0.875rem",
                        color: "#64748B",
                        lineHeight: 1.7,
                        fontStyle: "italic",
                      }}
                    >
                      "{t.review}"
                    </Typography>
                  </GlowCard>
                </FadeIn>
              </Grid>
            ))}
          </Grid>
        </Container>
      </SectionWrapper>

      {/* ─── FAQ ─── */}
      <SectionWrapper id="faq" sx={{ bgcolor: "white" }}>
        <Container maxWidth="md">
          <FadeIn>
            <SectionHeading
              title="Frequently Asked Questions"
              subtitle="Everything you need to know about FinPilot AI."
            />
          </FadeIn>

          <FadeIn delay={0.1}>
            <Box>
              {faqs.map((faq, idx) => (
                <Accordion
                  key={idx}
                  expanded={faqExpanded === idx}
                  onChange={() =>
                    setFaqExpanded(faqExpanded === idx ? false : idx)
                  }
                  sx={{
                    mb: 1.5,
                    borderRadius: "12px !important",
                    "&:before": { display: "none" },
                    border: "1px solid #E2E8F0",
                    boxShadow: "none",
                    "&.Mui-expanded": {
                      borderColor: "rgba(37,99,235,0.2)",
                      boxShadow: "0 4px 16px rgba(37,99,235,0.06)",
                    },
                    overflow: "hidden",
                  }}
                >
                  <AccordionSummary
                    expandIcon={<FiChevronDown size={18} />}
                    sx={{
                      px: 3,
                      py: 1,
                      "&.Mui-expanded": { bgcolor: "#F8FAFC" },
                    }}
                  >
                    <Typography
                      sx={{
                        fontWeight: 600,
                        fontSize: "0.95rem",
                        color: "#0F172A",
                      }}
                    >
                      {faq.q}
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails sx={{ px: 3, pb: 3 }}>
                    <Typography
                      sx={{
                        fontSize: "0.9rem",
                        color: "#64748B",
                        lineHeight: 1.7,
                      }}
                    >
                      {faq.a}
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              ))}
            </Box>
          </FadeIn>
        </Container>
      </SectionWrapper>

      {/* ─── CTA ─── */}
      <SectionWrapper
        sx={{
          background: "linear-gradient(135deg, #0F172A 0%, #1E293B 100%)",
          textAlign: "center",
        }}
      >
        <Container maxWidth="md">
          <FadeIn>
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: "1.75rem", md: "2.5rem" },
                fontWeight: 800,
                color: "white",
                mb: 2,
                letterSpacing: "-0.02em",
              }}
            >
              Ready to Take Control of Your Finances?
            </Typography>
            <Typography
              sx={{
                fontSize: { xs: "1rem", md: "1.125rem" },
                color: "#94A3B8",
                mb: 5,
                maxWidth: 600,
                mx: "auto",
              }}
            >
              Join thousands of users who are already managing their finances
              with FinPilot AI. Start your journey today.
            </Typography>
            <Box
              sx={{
                display: "flex",
                gap: 2,
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              <Button
                variant="contained"
                size="large"
                onClick={() => navigate("/register")}
                sx={{
                  px: 6,
                  py: 1.8,
                  fontSize: "1.05rem",
                  borderRadius: 2,
                  background: "linear-gradient(135deg, #2563EB, #3B82F6)",
                  boxShadow: "0 4px 20px rgba(37,99,235,0.3)",
                }}
              >
                Get Started Free <FiArrowRight style={{ marginLeft: 8 }} />
              </Button>
              <Button
                variant="outlined"
                size="large"
                onClick={() => navigate("/login")}
                sx={{
                  px: 6,
                  py: 1.8,
                  fontSize: "1.05rem",
                  borderRadius: 2,
                  borderColor: "rgba(255,255,255,0.15)",
                  color: "white",
                  "&:hover": {
                    borderColor: "rgba(255,255,255,0.3)",
                    bgcolor: "rgba(255,255,255,0.05)",
                  },
                }}
              >
                Sign In
              </Button>
            </Box>
          </FadeIn>
        </Container>
      </SectionWrapper>

      {/* ─── FOOTER ─── */}
      <Box sx={{ bgcolor: "#0F172A", pt: 10, pb: 6 }}>
        <Container maxWidth="lg">
          <Grid container spacing={6}>
            <Grid item xs={12} md={4}>
              <Box
                sx={{ display: "flex", alignItems: "center", gap: 2, mb: 3 }}
              >
                <Box
                  component="img"
                  src={logo}
                  alt="FinPilot AI"
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: 1.5,
                    objectFit: "cover",
                  }}
                />
                <Box>
                  <Typography
                    sx={{ fontWeight: 800, fontSize: "1.1rem", color: "white" }}
                  >
                    FinPilot AI
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "0.65rem",
                      color: "#64748B",
                      fontWeight: 500,
                    }}
                  >
                    Smart Personal Finance Manager
                  </Typography>
                </Box>
              </Box>
              <Typography
                sx={{
                  fontSize: "0.85rem",
                  color: "#94A3B8",
                  lineHeight: 1.7,
                  mb: 4,
                  maxWidth: 320,
                }}
              >
                Smart Personal Finance Manager powered by AI. Track, analyze,
                save, and grow your wealth.
              </Typography>
              <Box sx={{ display: "flex", gap: 1 }}>
                {[
                  { icon: <FiGithub size={18} />, href: "#" },
                  { icon: <FiTwitter size={18} />, href: "#" },
                  { icon: <FiLinkedin size={18} />, href: "#" },
                  { icon: <FiMail size={18} />, href: "#" },
                ].map((s, idx) => (
                  <IconButton
                    key={idx}
                    component="a"
                    href={s.href}
                    size="small"
                    sx={{
                      bgcolor: "rgba(255,255,255,0.05)",
                      color: "#64748B",
                      "&:hover": {
                        bgcolor: "rgba(255,255,255,0.1)",
                        color: "white",
                      },
                    }}
                  >
                    {s.icon}
                  </IconButton>
                ))}
              </Box>
            </Grid>

            {[
              {
                title: "Product",
                links: [
                  "Dashboard",
                  "AI Advisor",
                  "Analytics",
                  "Budget",
                  "Reports",
                ],
              },
              {
                title: "Company",
                links: ["About", "Careers", "Blog", "Contact", "Press"],
              },
              {
                title: "Resources",
                links: [
                  "Documentation",
                  "Privacy Policy",
                  "Terms of Service",
                  "Security",
                  "FAQ",
                ],
              },
            ].map((col, idx) => (
              <Grid item xs={6} md={2} key={idx}>
                <Typography
                  sx={{
                    fontWeight: 700,
                    fontSize: "0.8rem",
                    color: "white",
                    mb: 2,
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}
                >
                  {col.title}
                </Typography>
                {col.links.map((link) => (
                  <Typography
                    key={link}
                    sx={{
                      fontSize: "0.85rem",
                      color: "#94A3B8",
                      mb: 1.25,
                      cursor: "pointer",
                      transition: "color 0.2s",
                      "&:hover": { color: "white" },
                    }}
                  >
                    {link}
                  </Typography>
                ))}
              </Grid>
            ))}
          </Grid>

          <Box
            sx={{
              mt: 6,
              pt: 4,
              borderTop: "1px solid rgba(255,255,255,0.06)",
              textAlign: "center",
            }}
          >
            <Typography sx={{ fontSize: "0.8rem", color: "#64748B" }}>
              © {new Date().getFullYear()} FinPilot AI. All rights reserved.
              Made with ❤️ for smarter finances.
            </Typography>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
