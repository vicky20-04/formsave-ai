import {
  Alert,
  Snackbar,
} from '@mui/material';
import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

type Severity = 'success' | 'info' | 'warning' | 'error';

export type AnalysisResult = {
  directSale: boolean;
  directSaleNote: string;
  processingOptions: string[];
  urgencyLevel: 'medium' | 'high' | 'critical';
  estimatedValue: {
    min: number;
    max: number;
    currency: string;
  };
  recommendedSteps: string[];
  safetyNotes: string;
  aiAnalysis: {
    overview: string;
    actionWindow: string;
    bestChannel: string;
    profitFocus: string;
    liveReport: string;
  };
};

type UserLocation = {
  lat: number;
  lng: number;
  label: string;
};

type AppContextValue = {
  analysisResult: AnalysisResult | null;
  setAnalysisResult: (value: AnalysisResult | null) => void;
  selectedProduct: string;
  setSelectedProduct: (value: string) => void;
  userLocation: UserLocation | null;
  setUserLocation: (value: UserLocation | null) => void;
  showSnackbar: (severity: Severity, message: string) => void;
};

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [selectedProduct, setSelectedProduct] = useState('Fresh Produce');
  const [userLocation, setUserLocation] = useState<UserLocation | null>(null);
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    severity: Severity;
    message: string;
  }>({
    open: false,
    severity: 'info',
    message: '',
  });

  const showSnackbar = (severity: Severity, message: string) => {
    setSnackbar({ open: true, severity, message });
  };

  const value = useMemo<AppContextValue>(
    () => ({
      analysisResult,
      setAnalysisResult,
      selectedProduct,
      setSelectedProduct,
      userLocation,
      setUserLocation,
      showSnackbar,
    }),
    [analysisResult, selectedProduct, userLocation],
  );

  return (
    <AppContext.Provider value={value}>
      {children}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
          severity={snackbar.severity}
          variant="filled"
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }

  return context;
}
