import React, { useState, useEffect } from 'react' // 1. أضفنا الـ hooks دي
import Row1 from './Row1'
import Row2 from './Row2'
import Row3 from './Row3'
import { Button, Fab, Zoom } from '@mui/material' // 2. أضفنا Fab و Zoom للحركة
import { GridDownloadIcon } from '@mui/x-data-grid'
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp' // 3. أيقونة السهم لفوق
import { Box, Stack, Typography, useTheme } from '@mui/material';

const Dashboard = () => {
  const theme = useTheme();
  const [showButton, setShowButton] = useState(false); // حالة لظهور وإخفاء الزرار

  // مراقبة السكرول الخاص بالصفحة
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) { // لو المستخدم نزل أكتر من 300 بكسل يظهر الزرار
        setShowButton(true);
      } else {
        setShowButton(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll); // تنظيف الـ listener عند الخروج
  }, []);

  // دالة الطلوع لأعلى الصفحة بنعومة (Smooth)
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <div>
      <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
        <Stack>
          <Typography sx={{ fontSize: "23px", color: theme.palette.secondary.main }}>
            Dashboard
          </Typography>
          <Typography>
            Welcome to your Dashboard {/* تصحيح إملائي بسيط هنا لـ Welcome */}
          </Typography>
        </Stack>
        
        <Button sx={{ padding: "6px 8px", marginBottom: "10px" }} variant='contained' color='primary'>
          <GridDownloadIcon />
          Download Reports
        </Button>
      </Box >
      
      <Row1 />
      <Row2 />
      <Row3 />

      {/* زرار السكرول لفوق مع تأثير ظهور ناعم (Zoom) */}
      <Zoom in={showButton}>
        <Fab
          color="primary"
          size="medium"
          onClick={scrollToTop}
          sx={{
            position: 'fixed',
            bottom: 20,
            right: 20,
            zIndex: 1000 // لضمان إنه يظهر فوق كل العناصر
          }}
          aria-label="scroll back to top"
        >
          <KeyboardArrowUpIcon />
        </Fab>
      </Zoom>
    </div>
  )
}

export default Dashboard;
