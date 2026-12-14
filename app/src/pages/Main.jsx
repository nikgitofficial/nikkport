import { useEffect, useMemo, useState } from "react";
import {
  AppBar, Avatar, Box, Button, Container, CssBaseline, Drawer, GlobalStyles, Grid, IconButton,
  List, ListItemButton, ListItemText, Stack, ThemeProvider, Toolbar, Typography, createTheme,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import { MotionConfig, motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { education, experience, projects, sections, skillGroups, stats } from "./data";

const EMAIL = "nickforjobacc@gmail.com";
const BLOG = "https://personalblog-ffpe.vercel.app/";
const external = { target: "_blank", rel: "noopener noreferrer" };

const contacts = [
  { icon: <EmailOutlinedIcon />, title: "Email", label: EMAIL, href: `mailto:${EMAIL}` },
  { icon: <PhoneOutlinedIcon />, title: "Phone", label: "+63 951 419 0949", href: "tel:+639514190949" },
  { icon: <GitHubIcon />, title: "GitHub", label: "nikgitofficial", href: "https://github.com/nikgitofficial" },
  { icon: <LinkedInIcon />, title: "LinkedIn", label: "View profile", href: "https://www.linkedin.com/in/nikko-mp-undefined-458682298/" },
  { icon: <LocationOnOutlinedIcon />, title: "Location", label: "Davao City, Philippines" },
];

const savedMode = () => {
  try { return localStorage.getItem("mode") === "light" ? "light" : "dark"; } catch { return "dark"; }
};

const makeTheme = (mode) => {
  const dark = mode === "dark";
  return createTheme({
    palette: {
      mode,
      primary: { main: dark ? "#5eead4" : "#0f766e", contrastText: dark ? "#04110f" : "#ffffff" },
      background: { default: dark ? "#0a0b0f" : "#fafaf9", paper: dark ? "#111319" : "#ffffff" },
      text: { primary: dark ? "#f4f4f5" : "#18181b", secondary: dark ? "#a1a1aa" : "#52525b" },
      divider: dark ? "rgba(255,255,255,0.09)" : "rgba(24,24,27,0.1)",
    },
    shape: { borderRadius: 12 },
    typography: {
      fontFamily: "'Geist', system-ui, -apple-system, 'Segoe UI', sans-serif",
      button: { textTransform: "none", fontWeight: 600 },
    },
    components: { MuiButton: { defaultProps: { disableElevation: true }, styleOverrides: { root: { borderRadius: 999 } } } },
  });
};

const Reveal = ({ children, delay = 0, style }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    style={style}
  >
    {children}
  </motion.div>
);

const Section = ({ id, eyebrow, title, intro, children }) => (
  <Box component="section" id={id} sx={{ py: { xs: 9, md: 13 }, borderTop: 1, borderColor: "divider", scrollMarginTop: 64 }}>
    <Container maxWidth="lg">
      <Reveal>
        <Typography variant="overline" sx={{ color: "primary.main", fontWeight: 600, letterSpacing: 2.5 }}>{eyebrow}</Typography>
        <Typography variant="h2" sx={{ fontSize: { xs: "2rem", md: "2.75rem" }, fontWeight: 700, letterSpacing: "-0.03em" }}>{title}</Typography>
        {intro && <Typography sx={{ color: "text.secondary", mt: 1.5, maxWidth: 560, lineHeight: 1.7 }}>{intro}</Typography>}
      </Reveal>
      <Box sx={{ mt: { xs: 5, md: 7 } }}>{children}</Box>
    </Container>
  </Box>
);

const card = {
  height: "100%", bgcolor: "background.paper", border: 1, borderColor: "divider", borderRadius: "20px",
  transition: "border-color .25s, transform .25s",
};

const ProjectCard = ({ project }) => (
  <Box sx={{ ...card, display: "flex", flexDirection: "column", overflow: "hidden", "&:hover": { borderColor: "primary.main", transform: "translateY(-4px)" }, "&:hover img": { transform: "scale(1.04)" } }}>
    <Box sx={{ aspectRatio: "16 / 10", overflow: "hidden", borderBottom: 1, borderColor: "divider" }}>
      <Box component="img" src={project.img} alt={`${project.title} screenshot`} loading="lazy"
        sx={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform .5s" }} />
    </Box>
    <Box sx={{ p: 2.5, display: "flex", flexDirection: "column", flexGrow: 1 }}>
      <Typography variant="h3" sx={{ fontSize: "1.1rem", fontWeight: 600, mb: 0.75 }}>{project.title}</Typography>
      <Typography sx={{ color: "text.secondary", fontSize: "0.9rem", lineHeight: 1.65, flexGrow: 1 }}>{project.desc}</Typography>
      <Stack direction="row" spacing={1} sx={{ mt: 2.5 }}>
        <Button href={project.live} {...external} size="small" variant="contained" endIcon={<ArrowOutwardIcon />} aria-label={`${project.title} live demo`}>Live demo</Button>
        <Button href={project.github} {...external} size="small" color="inherit" startIcon={<GitHubIcon />} aria-label={`${project.title} source code`}>Code</Button>
      </Stack>
    </Box>
  </Box>
);

const Main = () => {
  const [mode, setMode] = useState(savedMode);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const theme = useMemo(() => makeTheme(mode), [mode]);
  const dark = mode === "dark";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    try { localStorage.setItem("mode", mode); } catch { /* storage blocked */ }
  }, [mode]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <GlobalStyles styles={{
        html: { scrollBehavior: "smooth" },
        "@media (prefers-reduced-motion: reduce)": { html: { scrollBehavior: "auto" } },
        "::selection": { background: "rgba(45,212,191,.3)" },
      }} />
      <MotionConfig reducedMotion="user">
        <AppBar position="fixed" color="transparent" elevation={0} sx={{
          borderBottom: 1, borderColor: scrolled ? "divider" : "transparent",
          bgcolor: scrolled ? (dark ? "rgba(10,11,15,.8)" : "rgba(250,250,249,.82)") : "transparent",
          backdropFilter: scrolled ? "blur(16px)" : "none", transition: "background-color .3s, border-color .3s",
        }}>
          <Container maxWidth="lg">
            <Toolbar disableGutters sx={{ justifyContent: "space-between" }}>
              <Box component="a" href="#top" sx={{ display: "flex", alignItems: "center", gap: 1.25, color: "inherit", textDecoration: "none" }}>
                <Avatar src="/pic1.png" alt="" sx={{ width: 34, height: 34 }} />
                <Typography sx={{ fontWeight: 700, letterSpacing: "-0.02em" }}>Nikk.dev</Typography>
              </Box>
              <Box component="nav" sx={{ display: { xs: "none", md: "flex" }, gap: 0.5 }}>
                {sections.map((s) => (
                  <Button key={s.id} href={`#${s.id}`} color="inherit" sx={{ color: "text.secondary", "&:hover": { color: "text.primary" } }}>{s.title}</Button>
                ))}
                <Button href={BLOG} {...external} color="inherit" sx={{ color: "text.secondary" }}>Blog</Button>
              </Box>
              <Box>
                <IconButton onClick={() => setMode(dark ? "light" : "dark")} aria-label={`Switch to ${dark ? "light" : "dark"} mode`}>
                  {dark ? <LightModeOutlinedIcon fontSize="small" /> : <DarkModeOutlinedIcon fontSize="small" />}
                </IconButton>
                <IconButton sx={{ display: { md: "none" } }} onClick={() => setDrawerOpen(true)} aria-label="Open menu">
                  <MenuIcon fontSize="small" />
                </IconButton>
              </Box>
            </Toolbar>
          </Container>
        </AppBar>

        <Drawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)} slotProps={{ paper: { sx: { width: 260, p: 2 } } }}>
          <List>
            {sections.map((s) => (
              <ListItemButton key={s.id} component="a" href={`#${s.id}`} onClick={() => setDrawerOpen(false)}>
                <ListItemText primary={s.title} />
              </ListItemButton>
            ))}
            <ListItemButton component="a" href={BLOG} {...external}><ListItemText primary="Blog" /></ListItemButton>
          </List>
          <Button variant="contained" href="/resume.pdf" {...external} startIcon={<DescriptionOutlinedIcon />}>Resume</Button>
        </Drawer>

        <Box component="main" id="top">
          {/* Hero */}
          <Box sx={{
            minHeight: { md: "92vh" }, display: "flex", alignItems: "center", pt: { xs: 14, md: 10 }, pb: { xs: 9, md: 8 },
            background: `radial-gradient(60% 55% at 80% 20%, ${dark ? "rgba(45,212,191,.14)" : "rgba(20,184,166,.14)"}, transparent 70%)`,
          }}>
            <Container maxWidth="lg">
              <Grid container spacing={{ xs: 6, md: 8 }} sx={{ alignItems: "center" }}>
                <Grid size={{ xs: 12, md: 8 }}>
                  <Reveal>
                    <Box sx={{ display: "inline-flex", alignItems: "center", gap: 1, px: 1.75, py: 0.6, border: 1, borderColor: "divider", borderRadius: 99, mb: 3 }}>
                      <Box sx={{ width: 7, height: 7, borderRadius: "50%", bgcolor: "#22c55e" }} />
                      <Typography sx={{ fontSize: "0.82rem", color: "text.secondary" }}>Available for work · Davao City, Philippines</Typography>
                    </Box>
                    <Typography variant="h1" sx={{ fontSize: { xs: "2.7rem", sm: "4rem", md: "4.75rem" }, fontWeight: 700, letterSpacing: "-0.045em", lineHeight: 1.05 }}>
                      Hi, I’m Nikko.
                      <Box component="span" sx={{ display: "block", color: "primary.main", minHeight: "1.1em" }}>
                        <TypeAnimation sequence={["Web Developer.", 2500, "Mobile Developer.", 2500, "UI/UX Builder.", 2500]} speed={55} repeat={Infinity} />
                      </Box>
                    </Typography>
                    <Typography sx={{ mt: 3, maxWidth: 540, color: "text.secondary", fontSize: { xs: "1rem", md: "1.15rem" }, lineHeight: 1.75 }}>
                      I craft modern, performant web and mobile applications — clean architecture, sharp UI, and seamless UX that users actually enjoy.
                    </Typography>
                    <Stack direction="row" useFlexGap spacing={1.5} sx={{ mt: 4.5, flexWrap: "wrap" }}>
                      <Button href="#projects" variant="contained" size="large">View my work</Button>
                      <Button href="/resume.pdf" {...external} variant="outlined" color="inherit" size="large" startIcon={<DescriptionOutlinedIcon />}>Resume</Button>
                    </Stack>
                  </Reveal>
                </Grid>
                <Grid size={{ xs: 12, md: 4 }} sx={{ display: "flex", justifyContent: "center" }}>
                  <Reveal delay={0.1}>
                    <Box component="img" src="/pic2.png" alt="Nikko Paceño" sx={{
                      width: { xs: 220, md: 300 }, aspectRatio: "4 / 5", objectFit: "cover", borderRadius: "28px",
                      border: 1, borderColor: "divider", boxShadow: "0 40px 80px -40px rgba(0,0,0,.5)",
                    }} />
                  </Reveal>
                </Grid>
              </Grid>
            </Container>
          </Box>

          <Section id="about" eyebrow="WHO I AM" title="About me" intro="Passionate about building things that live on the internet — from robust backends to polished interfaces.">
            <Grid container spacing={{ xs: 5, md: 8 }}>
              <Grid size={{ xs: 12, md: 7 }}>
                <Reveal>
                  <Stack spacing={2.5} sx={{ color: "text.secondary", fontSize: "1.05rem", lineHeight: 1.85, "& strong": { color: "text.primary", fontWeight: 600 } }}>
                    <Box>I’m a <strong>Full-Stack Web Developer</strong> with a strong foundation in building modern, scalable, and responsive web applications, plus mobile apps with <strong>React Native and Expo</strong>.</Box>
                    <Box>My core stack is the <strong>MERN stack</strong> paired with <strong>Next.js</strong> and TypeScript, Tailwind CSS on the frontend, and <strong>Node.js, NestJS and Django (Python)</strong> for backend services when needed.</Box>
                    <Box>I care deeply about clean code, thoughtful UI design, and delivering experiences that are both functional and delightful to use.</Box>
                  </Stack>
                </Reveal>
              </Grid>
              <Grid size={{ xs: 12, md: 5 }}>
                <Stack spacing={2}>
                  {stats.map(([value, label], i) => (
                    <Reveal key={label} delay={i * 0.08}>
                      <Box sx={{ ...card, p: 3, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 2 }}>
                        <Typography sx={{ color: "text.secondary" }}>{label}</Typography>
                        <Typography sx={{ fontSize: "1.5rem", fontWeight: 700, color: "primary.main", textAlign: "right" }}>{value}</Typography>
                      </Box>
                    </Reveal>
                  ))}
                </Stack>
              </Grid>
            </Grid>
          </Section>

          <Section id="experience" eyebrow="WHERE I’VE WORKED" title="Experience">
            <Stack spacing={2.5}>
              {experience.map((job) => (
                <Reveal key={job.company}>
                  <Box sx={{ ...card, p: { xs: 2.5, md: 3.5 } }}>
                    <Grid container spacing={2}>
                      <Grid size={{ xs: 12, md: 4 }}>
                        <Typography variant="h3" sx={{ fontSize: "1.15rem", fontWeight: 600 }}>{job.role}</Typography>
                        <Typography sx={{ color: "primary.main", fontWeight: 500 }}>{job.company}</Typography>
                        <Typography sx={{ color: "text.secondary", fontSize: "0.85rem", mt: 0.5 }}>{job.dates}<br />{job.place}</Typography>
                      </Grid>
                      <Grid size={{ xs: 12, md: 8 }}>
                        <Box component="ul" sx={{ m: 0, pl: 2.5, color: "text.secondary", lineHeight: 1.75, "& li + li": { mt: 0.75 } }}>
                          {job.points.map((point) => <li key={point}>{point}</li>)}
                        </Box>
                      </Grid>
                    </Grid>
                  </Box>
                </Reveal>
              ))}
              <Typography sx={{ color: "text.secondary", pt: 1 }}>
                <Box component="strong" sx={{ color: "text.primary" }}>{education.degree}</Box> · {education.school} · {education.dates}
              </Typography>
            </Stack>
          </Section>

          <Section id="skills" eyebrow="WHAT I KNOW" title="Skills & tech stack" intro="Full-stack capabilities across web, mobile, backend, and cloud — from pixel-perfect UIs to scalable APIs.">
            <Grid container spacing={3}>
              {skillGroups.map((g, i) => (
                <Grid key={g.label} size={{ xs: 12, md: 6 }}>
                  <Reveal delay={i * 0.06} style={{ height: "100%" }}>
                    <Box sx={{ ...card, p: 3 }}>
                      <Typography variant="h3" sx={{ fontSize: "1rem", fontWeight: 600, mb: 2 }}>{g.label}</Typography>
                      <Stack direction="row" useFlexGap spacing={1} sx={{ flexWrap: "wrap" }}>
                        {g.skills.map((s) => (
                          <Box key={s} sx={{ px: 1.5, py: 0.6, border: 1, borderColor: "divider", borderRadius: 99, fontSize: "0.85rem", color: "text.secondary" }}>{s}</Box>
                        ))}
                      </Stack>
                    </Box>
                  </Reveal>
                </Grid>
              ))}
            </Grid>
          </Section>

          <Section id="projects" eyebrow="WHAT I’VE BUILT" title="Featured projects">
            <Grid container spacing={3}>
              {projects.map((p, i) => (
                <Grid key={p.title} size={{ xs: 12, sm: 6, md: 4 }}>
                  <Reveal delay={(i % 3) * 0.08} style={{ height: "100%" }}><ProjectCard project={p} /></Reveal>
                </Grid>
              ))}
            </Grid>
          </Section>

          <Section id="contact" eyebrow="LET’S TALK" title="Get in touch" intro="Open to collaboration, freelance work, and full-time roles. Let’s build something great together.">
            <Grid container spacing={2}>
              {contacts.map((c) => (
                <Grid key={c.title} size={{ xs: 12, sm: 6, md: 4 }}>
                  <Box
                    {...(c.href ? { component: "a", href: c.href, ...(c.href.startsWith("http") ? external : {}) } : {})}
                    sx={{ ...card, p: 2.5, display: "flex", alignItems: "center", gap: 2, color: "inherit", textDecoration: "none", ...(c.href && { "&:hover": { borderColor: "primary.main" } }) }}
                  >
                    <Box sx={{ color: "primary.main", display: "flex" }}>{c.icon}</Box>
                    <Box sx={{ minWidth: 0 }}>
                      <Typography sx={{ fontSize: "0.75rem", color: "text.secondary" }}>{c.title}</Typography>
                      <Typography sx={{ fontWeight: 500, overflowWrap: "anywhere" }}>{c.label}</Typography>
                    </Box>
                  </Box>
                </Grid>
              ))}
              <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                <Button href={`mailto:${EMAIL}`} variant="contained" fullWidth sx={{ height: "100%", minHeight: 76, borderRadius: "20px", fontSize: "1rem" }}>
                  Send a message
                </Button>
              </Grid>
            </Grid>
          </Section>
        </Box>

        <Box component="footer" sx={{ borderTop: 1, borderColor: "divider", py: 4, textAlign: "center", color: "text.secondary", fontSize: "0.85rem" }}>
          © {new Date().getFullYear()} Nikko Paceño · Based in Davao, Philippines · Open to remote & on-site roles
        </Box>

        {scrolled && (
          <IconButton onClick={() => window.scrollTo({ top: 0 })} aria-label="Back to top"
            sx={{ position: "fixed", right: 20, bottom: 20, bgcolor: "background.paper", border: 1, borderColor: "divider", "&:hover": { bgcolor: "background.paper" } }}>
            <KeyboardArrowUpIcon fontSize="small" />
          </IconButton>
        )}
      </MotionConfig>
    </ThemeProvider>
  );
};

export default Main;
