import * as React from 'react';
import Box from '@mui/material/Box';
import CssBaseline from '@mui/material/CssBaseline';
import Typography from '@mui/material/Typography';
import TopBar from "./componants/TopBar";
// استيراد المكونين معاً
import SidBar, { DrawerHeader } from "./componants/SidBar"; 
import { Outlet } from "react-router-dom";

// 🚀 استيراد أدوات الثيم من Material-UI
import { ThemeProvider, createTheme } from '@mui/material/styles';

export default function MiniDrawer() {
  const [open, setOpen] = React.useState(false);
  
  // 🚀 عمل الـ State الخاص بالـ Mode (بشكل افتراضي 'light')
  const [mode, setMode] = React.useState('light');

  const handleDrawerOpen = () => setOpen(true);
  const handleDrawerClose = () => setOpen(false);

  // 🚀 بناء الثيم ديناميكياً بناءً على المود الحالي
  const theme = createTheme({
    palette: {
      mode: mode, // هيقرا تلقائياً 'light' أو 'dark'
    },
  });

  // 🚀 دالة التبديل السحرية بين المودين
  const toggleTheme = () => {
    setMode((prevMode) => (prevMode === 'light' ? 'dark' : 'light'));
  };

  return (
    // 🚀 تغليف الـ Layout كله بالـ ThemeProvider وتمرير الثيم
    <ThemeProvider theme={theme}>
      <Box sx={{ display: 'flex' }}>
        
        {/* الـ CssBaseline عشان يقلب لون خلفية الشاشة كلها تلقائياً */}
        <CssBaseline />

        {/* 🚀 مررنا الـ mode والـ toggleTheme للـ TopBar */}
        <TopBar 
          open={open} 
          handleDrawerOpen={handleDrawerOpen} 
          mode={mode} 
          toggleTheme={toggleTheme} 
        />
        
        <SidBar open={open} handleDrawerClose={handleDrawerClose}/>
        
        <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
          <DrawerHeader /> 
          <Typography sx={{ marginBottom: 2 }}>
            
          </Typography>
          <Outlet/>
        </Box>
      </Box>
    </ThemeProvider>
  );
} 