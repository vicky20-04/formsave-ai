import {
  AppBar,
  BottomNavigation,
  BottomNavigationAction,
  Box,
  CircularProgress,
  Container,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Paper,
  Toolbar,
  Typography,
  useMediaQuery,
} from '@mui/material';
import AutoAwesomeIcon from '@mui/icons-material/esm/AutoAwesome';
import ArrowForwardIcon from '@mui/icons-material/esm/ArrowForward';
import RecyclingIcon from '@mui/icons-material/esm/Recycling';
import AddShoppingCartIcon from '@mui/icons-material/esm/AddShoppingCart';
import {
  lazy,
  Suspense,
  useMemo,
} from 'react';
import {
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from 'react-router-dom';
import { BrowserRouter } from 'react-router-dom';

const WelcomePage = lazy(() => import('./pages/WelcomePage'));
const AnalyzePage = lazy(() => import('./pages/AnalyzePage'));
const AssistantPage = lazy(() => import('./pages/AssistantPage'));
const SellPage = lazy(() => import('./pages/SellPage'));

const navItems = [
  { label: 'Analyze', path: '/analyze', icon: <RecyclingIcon /> },
  { label: 'AI Assistant', path: '/assistant', icon: <AutoAwesomeIcon /> },
  { label: 'Find Buyers', path: '/sell', icon: <AddShoppingCartIcon /> },
];

const sidebarItems = [
  { label: 'Home', path: '/welcome', icon: <ArrowForwardIcon /> },
  ...navItems,
];

function AppShell() {
  const navigate = useNavigate();
  const location = useLocation();
  const isMobile = useMediaQuery('(max-width:900px)');

  const activePath = useMemo(
    () => navItems.find((item) => location.pathname.startsWith(item.path))?.path || false,
    [location.pathname],
  );

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', pb: isMobile ? 9 : 0 }}>
      <AppBar position="sticky">
        <Toolbar sx={{ gap: 2 }}>
          <Typography
            variant="h6"
            sx={{ fontFamily: '"DM Serif Display", serif', color: '#D8F3DC', flexShrink: 0 }}
          >
            FoodSave AI
          </Typography>
          <Typography
            variant="body2"
            sx={{ ml: 'auto', color: 'rgba(216,243,220,0.88)', display: { xs: 'none', md: 'block' } }}
          >
            Turn extra produce into recovery value.
          </Typography>
        </Toolbar>
      </AppBar>

      <Box
        sx={{
          display: 'flex',
          gap: { md: 3, lg: 4 },
          px: { xs: 0, md: 3, lg: 4 },
          py: { xs: 0, md: 3, lg: 4 },
        }}
      >
        {!isMobile && (
          <Paper
            component="aside"
            elevation={0}
            sx={{
              width: 260,
              p: 2,
              ml: 0,
              alignSelf: 'flex-start',
              position: 'sticky',
              top: 88,
              borderRadius: 4,
              border: '1px solid #E7E0D8',
              bgcolor: 'rgba(255,255,255,0.9)',
            }}
          >
            <Typography variant="overline" sx={{ color: '#2D6A4F', letterSpacing: '0.14em' }}>
              Menu
            </Typography>
            <Typography variant="h6" sx={{ mt: 0.5, mb: 2 }}>
              Explore FoodSave AI
            </Typography>
            <List sx={{ p: 0 }}>
              {sidebarItems.map((item) => {
                const selected = item.path === '/welcome'
                  ? location.pathname === '/' || location.pathname === '/welcome'
                  : location.pathname.startsWith(item.path);

                return (
                  <ListItemButton
                    key={item.path}
                    selected={selected}
                    onClick={() => navigate(item.path)}
                    sx={{
                      mb: 0.75,
                      borderRadius: 3,
                      '&.Mui-selected': {
                        bgcolor: '#D8F3DC',
                        color: '#1B4332',
                      },
                      '&.Mui-selected:hover': {
                        bgcolor: '#CAEBD1',
                      },
                    }}
                  >
                    <ListItemIcon
                      sx={{
                        minWidth: 40,
                        color: selected ? '#1B4332' : '#40916C',
                      }}
                    >
                      {item.icon}
                    </ListItemIcon>
                    <ListItemText primary={item.label} />
                  </ListItemButton>
                );
              })}
            </List>
          </Paper>
        )}

        <Container component="main" maxWidth="lg" sx={{ py: 0, px: { xs: 0, md: 0 }, flex: 1 }}>
          <Suspense
            fallback={
              <Box sx={{ minHeight: '40vh', display: 'grid', placeItems: 'center' }}>
                <CircularProgress />
              </Box>
            }
          >
            <Routes>
              <Route path="/" element={<Navigate to="/welcome" replace />} />
              <Route path="/welcome" element={<WelcomePage />} />
              <Route path="/analyze" element={<AnalyzePage />} />
              <Route path="/assistant" element={<AssistantPage />} />
              <Route path="/sell" element={<SellPage />} />
              <Route path="*" element={<Navigate to="/welcome" replace />} />
            </Routes>
          </Suspense>
        </Container>
      </Box>

      {isMobile && (
        <BottomNavigation
          value={activePath}
          onChange={(_, value) => navigate(value)}
          showLabels
          sx={{ position: 'fixed', left: 0, right: 0, bottom: 0, zIndex: 1200 }}
        >
          {navItems.map((item) => (
            <BottomNavigationAction
              key={item.path}
              label={item.label}
              value={item.path}
              icon={item.icon}
            />
          ))}
        </BottomNavigation>
      )}
    </Box>
  );
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/*" element={<AppShell />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
